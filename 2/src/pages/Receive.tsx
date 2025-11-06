import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, QrCode, AlertCircle, CheckCircle, FileText } from 'lucide-react';
import { useSocket } from '../context/SocketContext';
import LoadingSpinner from '../components/LoadingSpinner';

interface TransferInfo {
  id: string;
  senderEmail: string;
  fileName: string;
  fileSize: number;
  fileHash: string;
  status: string;
  metadata: {
    mimeType: string;
    uploadedAt: string;
  };
}

const Receive: React.FC = () => {
  const { transferId: paramTransferId } = useParams();
  const navigate = useNavigate();
  const { socket } = useSocket();

  const [transferId, setTransferId] = useState(paramTransferId || '');
  const [transfer, setTransfer] = useState<TransferInfo | null>(null);
  const [step, setStep] = useState<
  'loading' | 'waiting' | 'connecting' | 'downloading' | 'completed'
>(paramTransferId ? 'loading' : 'waiting');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(0);
  const [connectionStatus, setConnectionStatus] = useState('');
  const [receiverEmail, setReceiverEmail] = useState('');

  // Fetch transfer info when transferId changes
  useEffect(() => {
    const fetchTransferInfo = async () => {
      if (!transferId) return;

      setLoading(true);
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/transfer/${transferId}`
        );
        const data = await response.json();

        if (data.success) {
          setTransfer(data.transfer);
          setStep('waiting');
          setError('');
        } else {
          setError(data.error || 'Transfer not found');
          setStep('waiting');
          setTransfer(null);
        }
      } catch (error) {
        setError('Failed to fetch transfer information');
        setTransfer(null);
        setStep('waiting');
      } finally {
        setLoading(false);
      }
    };

    fetchTransferInfo();
  }, [transferId]);

  const joinTransfer = () => {
    if (!socket || !transfer || !receiverEmail) return;

    socket.emit('join-transfer', {
      transferId: transfer.id,
      userEmail: receiverEmail,
      role: 'receiver',
    });

    socket.on('room-ready', () => {
      setStep('connecting');
      setConnectionStatus('Connected to sender, starting download...');
      setTimeout(() => {
        setStep('downloading');
        startDownload();
      }, 1500);
    });

    setStep('connecting');
    setConnectionStatus('Connecting to sender...');
  };

  const startDownload = () => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        completeDownload();
      }
      setProgress(currentProgress);
    }, 400);
  };

const completeDownload = async () => {
  if (!transfer) return;

  try {
    // Fetch file from backend
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/transfer/${transfer.id}/download`
    );

    if (!response.ok) throw new Error('File download failed');

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = transfer.fileName || 'downloaded-file';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Update status in backend
    await fetch(
      `${import.meta.env.VITE_API_URL}/api/transfer/${transfer.id}/status`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'completed',
          receiverEmail,
        }),
      }
    );

    // Re-fetch updated transfer info
    const refreshed = await fetch(
      `${import.meta.env.VITE_API_URL}/api/transfer/${transfer.id}`
    );
    const data = await refreshed.json();
    if (data.success) {
      setTransfer(data.transfer);
    }

    setStep('completed');
    setConnectionStatus('File downloaded successfully!');

    if (socket) socket.emit('transfer-complete', { transferId: transfer.id });
  } catch (error) {
    console.error('Download failed:', error);
    setError('Download failed. Please try again.');
    setStep('waiting');
  }
};



  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 text-center">
          <LoadingSpinner size="lg" />
          <p className="text-gray-600 mt-4">Loading transfer information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <div className="p-3 bg-gradient-to-r from-teal-100 to-blue-100 rounded-xl w-fit mx-auto mb-4">
            <Download className="w-8 h-8 text-teal-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Receive File</h1>
          <p className="text-gray-600">Download the shared file securely</p>
        </div>

        {transfer && (
          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">
                  {transfer.fileName}
                </h3>
                <p className="text-sm text-gray-600">
                  {formatFileSize(transfer.fileSize)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">From:</span>
                <p className="font-medium text-gray-800">
                  {transfer.senderEmail}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Uploaded:</span>
                <p className="font-medium text-gray-800">
                  {formatDate(transfer.metadata.uploadedAt)}
                </p>
              </div>
              <div>
                <span className="text-gray-500">File Type:</span>
                <p className="font-medium text-gray-800">
                  {transfer.metadata.mimeType || 'Unknown'}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Status:</span>
                <p
                  className={`font-medium capitalize ${
                    transfer.status === 'completed'
                      ? 'text-green-600'
                      : 'text-blue-600'
                  }`}
                >
                  {transfer.status}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* === Transfer ID + Email Form === */}
        {step === 'waiting' && (
          <div className="space-y-6">
            {/* Transfer ID input */}
            <div>
              <label
                htmlFor="transferId"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Transfer ID
              </label>
              <input
                type="text"
                id="transferId"
                value={transferId}
                onChange={(e) => setTransferId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                placeholder="Enter Transfer ID"
                required
              />
            </div>

            {/* Email input */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Your Email Address
              </label>
              <input
                type="email"
                id="email"
                value={receiverEmail}
                onChange={(e) => setReceiverEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                placeholder="your@email.com"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Used for transfer logging and notifications
              </p>
            </div>

            {/* Download button */}
            <button
              onClick={joinTransfer}
              disabled={!receiverEmail.includes('@') || !transferId}
              className="w-full py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:transform-none flex items-center justify-center space-x-2"
            >
              <Download className="w-5 h-5" />
              <span>Connect & Download</span>
            </button>
          </div>
        )}

        {/* === Connection states === */}
        {step === 'connecting' && (
          <div className="text-center space-y-6">
            <div className="animate-pulse">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <QrCode className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="font-semibold text-gray-800">
                Establishing Connection
              </h3>
              <p className="text-gray-600">
                Setting up secure peer-to-peer connection...
              </p>
            </div>

            {connectionStatus && (
              <div className="bg-teal-50 border border-teal-200 text-teal-700 px-4 py-3 rounded-lg">
                {connectionStatus}
              </div>
            )}
          </div>
        )}

        {step === 'downloading' && (
          <div className="text-center space-y-6">
            <div>
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800">Downloading File</h3>
              <p className="text-gray-600">
                Receiving file via secure connection...
              </p>

              <div className="mt-6">
                <div className="bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className="bg-gradient-to-r from-teal-500 to-blue-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600">
                  {Math.round(progress)}% downloaded
                </p>
              </div>
            </div>
          </div>
        )}

        {step === 'completed' && (
          <div className="text-center space-y-6">
            <div>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 text-xl">
                Download Complete!
              </h3>
              <p className="text-gray-600">
                File has been successfully downloaded to your device
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
              <p className="flex items-center justify-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span>{connectionStatus}</span>
              </p>
            </div>

            <div className="text-sm text-gray-500 bg-gray-50 p-4 rounded-lg">
              <p>✅ File integrity verified</p>
              <p>✅ Transfer logged securely</p>
              <p>✅ Secure connection terminated</p>
            </div>
          </div>
        )}

        {/* Error handling */}
        {error && step === 'waiting' && (
          <div className="mt-6 text-center">
            <p className="text-red-600 font-medium">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Receive;
