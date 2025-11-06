# ShareChain - Secure File Sharing with Blockchain

ShareChain is a full-stack secure file-sharing application that combines React.js, Node.js, MongoDB, and Solidity smart contracts to provide transparent, decentralized file transfers with blockchain logging.

## 🌟 Features

- **Email-based Authentication**: Secure OTP verification (no passwords)
- **Peer-to-Peer File Transfer**: WebRTC-powered direct file transfers
- **Blockchain Security**: All transfers logged on Ethereum blockchain
- **QR Code Sharing**: Easy connection establishment between sender/receiver
- **Real-time Communication**: Socket.IO for live transfer updates
- **Transfer History**: Complete audit trail with blockchain verification
- **Responsive Design**: Modern UI with Tailwind CSS

## 🏗️ Architecture

```
sharechain/
├── frontend/          # React.js + Tailwind CSS
├── backend/           # Node.js + Express + MongoDB
└── blockchain/        # Solidity smart contracts + Truffle
```

## 🛠️ Tech Stack

**Frontend**:
- React 18 + TypeScript
- Tailwind CSS for styling
- Socket.IO client for real-time communication
- React Router for navigation
- QR code generation and scanning

**Backend**:
- Node.js + Express.js
- MongoDB with Mongoose ODM
- Socket.IO for WebRTC signaling
- JWT authentication
- Nodemailer for OTP emails
- Web3.js for blockchain interaction

**Blockchain**:
- Solidity smart contracts
- Truffle development framework
- Ganache local blockchain
- Web3.js integration

## 📋 Prerequisites

Before running the application, ensure you have:

- **Node.js** (v16 or higher)
- **MongoDB** running on `mongodb://localhost:27017`
- **Ganache CLI** or Ganache GUI running on `http://localhost:7545`
- **Email credentials** for OTP sending (Gmail App Password recommended)

## 🚀 Quick Start

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd sharechain

# Install frontend and backend dependencies
npm install

# Install blockchain dependencies
cd blockchain
npm install
cd ..
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```env
# Backend Configuration
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sharechain
JWT_SECRET=your_super_secret_jwt_key_here

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password

# Blockchain Configuration
GANACHE_URL=http://localhost:7545
PRIVATE_KEY=your_ganache_private_key
CONTRACT_ADDRESS=

# Frontend Configuration
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

### 3. Start Required Services

**Start MongoDB** (if not running):
```bash
mongod
```

**Start Ganache**:
```bash
# Option 1: Ganache CLI
ganache-cli -p 7545 -d

# Option 2: Download and run Ganache GUI
# Set port to 7545 and enable deterministic addresses
```

### 4. Deploy Smart Contract

```bash
cd blockchain

# Compile the smart contract
npm run compile

# Deploy to Ganache
npm run migrate

# Copy the contract address from deployment output
# Update CONTRACT_ADDRESS in your .env file
```

### 5. Start the Application

```bash
# Start both frontend and backend
npm run dev

# Or start them separately:
npm run dev:backend  # Backend on http://localhost:5000
npm run dev:frontend # Frontend on http://localhost:5173
```

## 📱 How to Use

### 1. **Sign Up/Login**
- Enter your email address
- Receive a 6-digit OTP via email
- Verify OTP to access your dashboard

### 2. **Send a File**
- Navigate to "Send Files" from dashboard
- Upload your file (drag & drop supported)
- Generate QR code for the receiver
- Wait for receiver to scan and connect

### 3. **Receive a File**
- Scan the sender's QR code or use the direct link
- Enter your email address
- Automatic P2P connection establishment
- File downloads directly to your device

### 4. **View History**
- Check transfer history with blockchain verification
- Filter by sent/received transfers
- View blockchain transaction details

## 🔧 Development

### Project Structure

```
src/
├── components/         # Reusable UI components
├── context/           # React Context providers
├── pages/             # Route components
├── services/          # API and utility services
└── App.tsx           # Main application component

backend/
├── config/           # Database configuration
├── models/           # MongoDB schemas
├── routes/           # API route handlers
├── services/         # Business logic services
├── middleware/       # Express middleware
└── server.js        # Main server file

blockchain/
├── contracts/        # Solidity smart contracts
├── migrations/       # Truffle deployment scripts
└── truffle-config.js # Truffle configuration
```

### Available Scripts

```bash
# Development
npm run dev                 # Start full-stack development
npm run dev:frontend       # Frontend only
npm run dev:backend        # Backend only

# Building
npm run build              # Build frontend for production
npm run preview           # Preview production build

# Blockchain
cd blockchain
npm run compile           # Compile smart contracts
npm run migrate          # Deploy contracts to Ganache
npm run test            # Run contract tests
```

## 🔐 Security Features

- **Email-based Authentication**: No password vulnerabilities
- **JWT Tokens**: Secure session management
- **Blockchain Logging**: Immutable transfer records
- **P2P Transfer**: Direct file transfer without server storage
- **File Hash Verification**: SHA-256 integrity checking
- **CORS Protection**: Configured for security

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to email
- `POST /api/auth/verify-otp` - Verify OTP and login
- `GET /api/auth/me` - Get current user

### Transfers
- `POST /api/transfer/create` - Create new transfer
- `GET /api/transfer/:id` - Get transfer details
- `PATCH /api/transfer/:id/status` - Update transfer status
- `GET /api/transfer/history/user` - Get user's transfer history

### Blockchain
- `GET /api/blockchain/status` - Get blockchain connection status
- `GET /api/blockchain/transaction/:hash` - Get transaction details

## 🧪 Testing

### Manual Testing Flow

1. **Setup Test Environment**:
   - Ensure MongoDB, Ganache, and email service are running
   - Deploy smart contract and update .env

2. **Test Authentication**:
   - Register with a valid email
   - Verify OTP functionality

3. **Test File Transfer**:
   - Upload a file as sender
   - Use different browser/incognito as receiver
   - Scan QR code and complete transfer

4. **Verify Blockchain Logging**:
   - Check transfer history
   - Verify blockchain transaction exists

## 📊 Monitoring

The application provides real-time status monitoring for:
- WebRTC connection status
- Blockchain network connectivity
- Transfer progress and completion
- Smart contract deployment status

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

**"Cannot connect to MongoDB"**
- Ensure MongoDB is running on port 27017
- Check MongoDB connection string in .env

**"Ganache connection failed"**
- Verify Ganache is running on port 7545
- Check if network_id matches in truffle-config.js

**"OTP email not received"**
- Verify email credentials in .env
- Check spam folder
- Ensure Gmail App Password is used (not regular password)

**"Smart contract deployment failed"**
- Ensure Ganache accounts have sufficient ETH
- Check truffle-config.js network configuration
- Verify contract compilation succeeded

### Getting Help

- Check the console for error messages
- Verify all environment variables are set correctly
- Ensure all prerequisite services are running
- Check network connectivity and firewall settings

---

**Built with ❤️ using React, Node.js, and Blockchain Technology**