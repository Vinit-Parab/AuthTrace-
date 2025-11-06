// server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import connectDB from './config/database.js';
import authRoutes from './routes/auth.js';
import transferRoutes from './routes/transfer.js';
import blockchainRoutes from './routes/blockchain.js';
import { setupWebRTC } from './services/webrtc.js';

// ---------------------
// Load environment variables
// ---------------------
dotenv.config();

// Validate required env vars
const requiredEnvs = [
  "PORT",
  "MONGODB_URI",
  "JWT_SECRET",
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "SENDER_EMAIL"
];
requiredEnvs.forEach((key) => {
  if (!process.env[key]) {
    console.error(`❌ Missing environment variable: ${key}`);
  }
});

// ---------------------
// Initialize app + server
// ---------------------
const app = express();
const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    methods: ["GET", "POST"],
    credentials: true
  }
});

// ---------------------
// Connect to MongoDB
// ---------------------
connectDB();

// ---------------------
// Middlewares
// ---------------------
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------------------
// Routes
// ---------------------
app.use("/api/auth", authRoutes);
app.use('/api/transfer', transferRoutes);
app.use('/api/blockchain', blockchainRoutes);

// ---------------------
// WebRTC setup
// ---------------------
setupWebRTC(io);

// ---------------------
// Health check
// ---------------------
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'ShareChain API is running' });
});

// ---------------------
// Start server
// ---------------------
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 ShareChain server running on port ${PORT}`);
  console.log(`📡 Socket.IO server ready for WebRTC connections`);
});
