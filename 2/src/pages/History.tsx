import React, { useState, useEffect } from 'react';
import { Calendar, FileText, User, ExternalLink, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

interface TransferRecord {
  id: string;
  fileName: string;
  fileSize: number;
  status: string;
  senderEmail: string;
  receiverEmail?: string;
  createdAt: string;
  completedAt?: string;
}

const History: React.FC = () => {
  const { user } = useAuth();
  const [transfers, setTransfers] = useState<TransferRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'sent' | 'received'>('all');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTransferHistory = async () => {
      try {
        const token = localStorage.getItem('sharechain_token');
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/transfer/history/user`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        const data = await response.json();
        
        if (data.success) {
          setTransfers(data.transfers);
        } else {
          setError(data.error || 'Failed to fetch transfer history');
        }
      } catch (error) {
        setError('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchTransferHistory();
  }, []);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'failed':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const filteredTransfers = transfers.filter(transfer => {
    if (filter === 'sent') return transfer.senderEmail === user?.email;
    if (filter === 'received') return transfer.receiverEmail === user?.email;
    return true;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Transfer History</h1>
          <p className="text-gray-600">View all your file transfers and their blockchain records</p>
        </div>

        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-500" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as 'all' | 'sent' | 'received')}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Transfers</option>
            <option value="sent">Sent Files</option>
            <option value="received">Received Files</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {filteredTransfers.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-lg border border-gray-100">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No transfers found</h3>
          <p className="text-gray-500">
            {filter === 'all' 
              ? "You haven't made any file transfers yet." 
              : `No ${filter} transfers found.`
            }
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="divide-y divide-gray-100">
            {filteredTransfers.map((transfer) => (
              <div key={transfer.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">
                        {transfer.fileName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {formatFileSize(transfer.fileSize)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 text-xs font-medium border rounded-full ${getStatusColor(transfer.status)}`}>
                      {transfer.status.charAt(0).toUpperCase() + transfer.status.slice(1)}
                    </span>
                    
                    <button
                      onClick={() => {
                        // In a real app, this would open transfer details or blockchain explorer
                        alert(`Transfer ID: ${transfer.id}\nView on blockchain explorer`);
                      }}
                      className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                      title="View on blockchain"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500 flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>From:</span>
                    </span>
                    <p className="font-medium text-gray-800 truncate">{transfer.senderEmail}</p>
                  </div>
                  
                  <div>
                    <span className="text-gray-500 flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>To:</span>
                    </span>
                    <p className="font-medium text-gray-800 truncate">
                      {transfer.receiverEmail || 'Pending'}
                    </p>
                  </div>
                  
                  <div>
                    <span className="text-gray-500 flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>Created:</span>
                    </span>
                    <p className="font-medium text-gray-800">{formatDate(transfer.createdAt)}</p>
                  </div>
                  
                  <div>
                    <span className="text-gray-500 flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>Completed:</span>
                    </span>
                    <p className="font-medium text-gray-800">
                      {transfer.completedAt ? formatDate(transfer.completedAt) : 'Pending'}
                    </p>
                  </div>
                </div>

                <div className="mt-3 text-xs text-gray-500 font-mono bg-gray-100 p-2 rounded">
                  Transfer ID: {transfer.id}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="p-1 bg-blue-100 rounded-full">
            <ExternalLink className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h4 className="font-medium text-blue-800">Blockchain Verification</h4>
            <p className="text-sm text-blue-600 mt-1">
              All completed transfers are permanently logged on the blockchain for transparency and verification. 
              Each transfer generates an immutable record that can be independently verified.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;