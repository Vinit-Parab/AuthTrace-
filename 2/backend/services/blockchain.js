import Web3 from 'web3';

let web3;
let contract;

// Initialize Web3 connection
const initializeWeb3 = async () => {
  try {
    web3 = new Web3(process.env.GANACHE_URL);
    
    // Test connection
    const isConnected = await web3.eth.net.isListening();
    if (!isConnected) {
      throw new Error('Unable to connect to Ganache');
    }

    // Load contract if address is provided
    if (process.env.CONTRACT_ADDRESS) {
      const contractABI = [
        {
          "inputs": [
            {"internalType": "string", "name": "_transferId", "type": "string"},
            {"internalType": "string", "name": "_sender", "type": "string"},
            {"internalType": "string", "name": "_receiver", "type": "string"},
            {"internalType": "string", "name": "_fileHash", "type": "string"}
          ],
          "name": "logTransfer",
          "outputs": [],
          "stateMutability": "nonpayable",
          "type": "function"
        },
        {
          "inputs": [{"internalType": "string", "name": "", "type": "string"}],
          "name": "transfers",
          "outputs": [
            {"internalType": "string", "name": "transferId", "type": "string"},
            {"internalType": "string", "name": "sender", "type": "string"},
            {"internalType": "string", "name": "receiver", "type": "string"},
            {"internalType": "string", "name": "fileHash", "type": "string"},
            {"internalType": "uint256", "name": "timestamp", "type": "uint256"}
          ],
          "stateMutability": "view",
          "type": "function"
        }
      ];

      contract = new web3.eth.Contract(contractABI, process.env.CONTRACT_ADDRESS);
      console.log('🔗 Smart contract loaded:', process.env.CONTRACT_ADDRESS);
    }

    console.log('⛓️  Web3 connected to Ganache');
    return true;
  } catch (error) {
    console.error('❌ Web3 initialization error:', error.message);
    return false;
  }
};

// Initialize on module load
initializeWeb3();

export const getBlockchainStatus = async () => {
  try {
    if (!web3) {
      await initializeWeb3();
    }

    const isListening = await web3.eth.net.isListening();
    const networkId = await web3.eth.net.getId();
    const blockNumber = await web3.eth.getBlockNumber();

    return {
      connected: isListening,
      networkId: networkId.toString(),
      blockNumber: blockNumber.toString(),
      ganacheUrl: process.env.GANACHE_URL,
      contractAddress: process.env.CONTRACT_ADDRESS || 'Not deployed'
    };
  } catch (error) {
    throw new Error(`Blockchain connection failed: ${error.message}`);
  }
};

export const logToBlockchain = async (transferId, sender, receiver, fileHash) => {
  try {
    if (!contract) {
      console.warn('⚠️  Smart contract not loaded, skipping blockchain logging');
      return null;
    }

    const accounts = await web3.eth.getAccounts();
    if (accounts.length === 0) {
      throw new Error('No Ganache accounts available');
    }

    const result = await contract.methods
      .logTransfer(transferId, sender, receiver, fileHash)
      .send({
        from: accounts[0],
        gas: 300000
      });

    console.log('⛓️  Transfer logged to blockchain:', result.transactionHash);
    return result.transactionHash;
  } catch (error) {
    console.error('Blockchain logging error:', error);
    throw new Error(`Failed to log to blockchain: ${error.message}`);
  }
};

export const getTransactionDetails = async (txHash) => {
  try {
    if (!web3) {
      await initializeWeb3();
    }

    const transaction = await web3.eth.getTransaction(txHash);
    const receipt = await web3.eth.getTransactionReceipt(txHash);

    return {
      hash: transaction.hash,
      blockNumber: transaction.blockNumber?.toString(),
      from: transaction.from,
      to: transaction.to,
      gasUsed: receipt.gasUsed?.toString(),
      status: receipt.status
    };
  } catch (error) {
    throw new Error(`Failed to get transaction details: ${error.message}`);
  }
};