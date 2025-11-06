import mongoose from 'mongoose';

const transferSchema = new mongoose.Schema({
  transferId: {
    type: String,
    required: true,
    unique: true
  },
  senderEmail: {
    type: String,
    required: true
  },
  receiverEmail: {
    type: String,
    default: null
  },
  fileName: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number,
    required: true
  },
  fileHash: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'connected', 'transferring', 'completed', 'failed'],
    default: 'pending'
  },
  blockchainTxHash: {
    type: String,
    default: null
  },
  metadata: {
    mimeType: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    },
    completedAt: Date
  }
}, {
  timestamps: true
});

export default mongoose.model('Transfer', transferSchema);