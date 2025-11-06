import express from 'express';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';
import Transfer from '../models/Transfer.js';
import { authenticateToken } from '../middleware/auth.js';
import { logToBlockchain } from '../services/blockchain.js';

// ✅ NEW: simple in-memory file store (replace with S3/GridFS later)
import multer from 'multer';
const memoryStorage = multer.memoryStorage();
const upload = multer({ storage: memoryStorage });

const router = express.Router();

// --- existing: Create new transfer ---
router.post('/create', authenticateToken, async (req, res) => {
  try {
    const { fileName, fileSize, mimeType } = req.body;

    if (!fileName || !fileSize) {
      return res.status(400).json({ error: 'File name and size are required' });
    }

    // Generate unique transfer ID
    const transferId = uuidv4();

    // Generate file hash (in real app, this would be the actual file hash)
    const fileHash = crypto
      .createHash('sha256')
      .update(`${fileName}-${fileSize}-${Date.now()}`)
      .digest('hex');

    const transfer = new Transfer({
      transferId,
      senderEmail: req.user.email,
      fileName,
      fileSize,
      fileHash,
      metadata: {
        mimeType,
        uploadedAt: new Date()
      }
    });

    await transfer.save();

    res.json({
      success: true,
      transfer: {
        id: transfer.transferId,
        fileName: transfer.fileName,
        fileSize: transfer.fileSize,
        fileHash: transfer.fileHash,
        status: transfer.status
      }
    });
  } catch (error) {
    console.error('Create transfer error:', error);
    res.status(500).json({ error: 'Failed to create transfer' });
  }
});

// --- existing: Get transfer details ---
router.get('/:transferId', async (req, res) => {
  try {
    const { transferId } = req.params;

    const transfer = await Transfer.findOne({ transferId });
    if (!transfer) {
      return res.status(404).json({ error: 'Transfer not found' });
    }

    res.json({
      success: true,
      transfer: {
        id: transfer.transferId,
        senderEmail: transfer.senderEmail,
        fileName: transfer.fileName,
        fileSize: transfer.fileSize,
        fileHash: transfer.fileHash,
        status: transfer.status,
        metadata: transfer.metadata
      }
    });
  } catch (error) {
    console.error('Get transfer error:', error);
    res.status(500).json({ error: 'Failed to get transfer details' });
  }
});

// --- existing: Update transfer status ---
router.patch('/:transferId/status', async (req, res) => {
  try {
    const { transferId } = req.params;
    const { status, receiverEmail } = req.body;

    const transfer = await Transfer.findOne({ transferId });
    if (!transfer) {
      return res.status(404).json({ error: 'Transfer not found' });
    }

    transfer.status = status;
    if (receiverEmail) {
      transfer.receiverEmail = receiverEmail;
    }

    if (status === 'completed') {
      transfer.metadata.completedAt = new Date();

      // Log to blockchain
      try {
        const txHash = await logToBlockchain(
          transfer.transferId,
          transfer.senderEmail,
          transfer.receiverEmail || 'anonymous',
          transfer.fileHash
        );
        transfer.blockchainTxHash = txHash;
      } catch (blockchainError) {
        console.error('Blockchain logging error:', blockchainError);
      }
    }

    await transfer.save();

    // If Socket.IO has been attached to app locals, we can notify clients
    try {
      const io = req.app?.get('io');
      if (io) {
        io.to(transferId).emit('transfer-status', status);
        if (status === 'completed') {
          io.to(transferId).emit('transfer-progress', 100);
        }
      }
    } catch (e) {
      // ignore if io is not set
    }

    res.json({
      success: true,
      message: 'Transfer status updated',
      transfer: {
        id: transfer.transferId,
        status: transfer.status,
        blockchainTxHash: transfer.blockchainTxHash
      }
    });
  } catch (error) {
    console.error('Update transfer status error:', error);
    res.status(500).json({ error: 'Failed to update transfer status' });
  }
});

// --- existing: Get user's transfer history ---
router.get('/history/user', authenticateToken, async (req, res) => {
  try {
    const transfers = await Transfer.find({
      $or: [
        { senderEmail: req.user.email },
        { receiverEmail: req.user.email }
      ]
    }).sort({ createdAt: -1 }).limit(50);

    res.json({
      success: true,
      transfers: transfers.map(t => ({
        id: t.transferId,
        fileName: t.fileName,
        fileSize: t.fileSize,
        status: t.status,
        senderEmail: t.senderEmail,
        receiverEmail: t.receiverEmail,
        createdAt: t.createdAt,
        completedAt: t.metadata.completedAt
      }))
    });
  } catch (error) {
    console.error('Get transfer history error:', error);
    res.status(500).json({ error: 'Failed to get transfer history' });
  }
});

/* ------------------------------------------------------------------
   ✅ ADDED: Upload endpoint (creates transfer + stores file in memory)
   Form-data: file=<binary>, optional: transferId (to re-upload)
------------------------------------------------------------------- */
global.fileStore = global.fileStore || {}; // { [transferId]: { buffer, mimetype, originalname, size } }

router.post('/upload', authenticateToken, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const transferId = uuidv4();

    const fileHash = crypto.createHash('sha256').update(req.file.buffer).digest('hex');

    const transfer = new Transfer({
      transferId,
      senderEmail: req.user.email,
      fileName: req.file.originalname,
      fileSize: req.file.size,
      fileHash,
      metadata: {
        mimeType: req.file.mimetype,
        uploadedAt: new Date()
      }
    });

    await transfer.save();

    // keep file in RAM for quick POC (move to S3/GridFS for production)
    global.fileStore[transferId] = {
      buffer: req.file.buffer,
      mimetype: req.file.mimetype,
      originalname: req.file.originalname,
      size: req.file.size,
    };

    res.json({
      success: true,
      transfer: {
        id: transfer.transferId,
        fileName: transfer.fileName,
        fileSize: transfer.fileSize,
        fileHash: transfer.fileHash,
        status: transfer.status,
        metadata: transfer.metadata,
      }
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'File upload failed' });
  }
});

/* ------------------------------------------------------------------
   ✅ ADDED: Direct download endpoint
   Used by your Receiver when clicking "Connect & Download" OR after QR join
------------------------------------------------------------------- */
router.get('/:transferId/download', async (req, res) => {
  try {
    const { transferId } = req.params;

    // Ensure transfer exists
    const transfer = await Transfer.findOne({ transferId });
    if (!transfer) {
      return res.status(404).json({ error: 'Transfer not found' });
    }

    // Check in-memory file store
    const file = global.fileStore?.[transferId];
    if (!file) {
      return res.status(404).json({ error: 'File not available for download' });
    }

    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(file.originalname)}"`);
    res.setHeader('Content-Type', file.mimetype || 'application/octet-stream');
    res.setHeader('Content-Length', file.size.toString());
    return res.end(file.buffer);
  } catch (error) {
    console.error('Download error:', error);
    res.status(500).json({ error: 'File download failed' });
  }
});

/* ------------------------------------------------------------------
   ✅ ADDED: (Optional) WebRTC signaling helpers for P2P transfers
   If you prefer server-streaming only, you can ignore these.
------------------------------------------------------------------- */
const peerSignals = {}; // { transferId: { offer, answer } }

router.post('/signal/offer', async (req, res) => {
  try {
    const { transferId, offer } = req.body || {};
    if (!transferId || !offer) {
      return res.status(400).json({ error: 'transferId and offer are required' });
    }
    peerSignals[transferId] = peerSignals[transferId] || {};
    peerSignals[transferId].offer = offer;
    return res.json({ success: true });
  } catch (e) {
    console.error('signal/offer error:', e);
    res.status(500).json({ error: 'Failed to save offer' });
  }
});

router.post('/signal/answer', async (req, res) => {
  try {
    const { transferId, answer } = req.body || {};
    if (!transferId || !answer) {
      return res.status(400).json({ error: 'transferId and answer are required' });
    }
    if (!peerSignals[transferId]?.offer) {
      return res.status(404).json({ error: 'Offer not found for this transferId' });
    }
    peerSignals[transferId].answer = answer;
    return res.json({ success: true });
  } catch (e) {
    console.error('signal/answer error:', e);
    res.status(500).json({ error: 'Failed to save answer' });
  }
});

router.get('/signal/:transferId', async (req, res) => {
  try {
    const { transferId } = req.params;
    return res.json(peerSignals[transferId] || {});
  } catch (e) {
    console.error('signal get error:', e);
    res.status(500).json({ error: 'Failed to get signal' });
  }
});

/* ------------------------------------------------------------------
   ✅ ADDED: (Optional) simple progress/status events via Socket.IO
   If you emit from frontend to mark progress, this can relay to room.
   Requires: in server.js, after creating io => app.set('io', io)
------------------------------------------------------------------- */
router.post('/:transferId/progress', async (req, res) => {
  try {
    const { transferId } = req.params;
    const { progress = 0, status } = req.body || {};

    const io = req.app?.get('io');
    if (io) {
      io.to(transferId).emit('transfer-progress', Number(progress));
      if (status) io.to(transferId).emit('transfer-status', status);
    }

    return res.json({ success: true });
  } catch (e) {
    console.error('progress emit error:', e);
    res.status(500).json({ error: 'Failed to emit progress' });
  }
});

export default router;
