import express from 'express';
import { getBlockchainStatus, getTransactionDetails } from '../services/blockchain.js';

const router = express.Router();

// Get blockchain connection status
router.get('/status', async (req, res) => {
  try {
    const status = await getBlockchainStatus();
    res.json({
      success: true,
      blockchain: status
    });
  } catch (error) {
    console.error('Blockchain status error:', error);
    res.status(500).json({ 
      error: 'Failed to get blockchain status',
      details: error.message 
    });
  }
});

// Get transaction details
router.get('/transaction/:txHash', async (req, res) => {
  try {
    const { txHash } = req.params;
    const transaction = await getTransactionDetails(txHash);
    
    res.json({
      success: true,
      transaction
    });
  } catch (error) {
    console.error('Get transaction error:', error);
    res.status(500).json({ 
      error: 'Failed to get transaction details',
      details: error.message 
    });
  }
});

export default router;