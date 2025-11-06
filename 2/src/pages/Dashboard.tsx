import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Upload, QrCode, History, Shield, Activity, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import LoadingSpinner from '../components/LoadingSpinner';

interface Stats {
  totalTransfers: number;
  completedTransfers: number;
  blockchainTxs: number;
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { isConnected } = useSocket();
  const [stats, setStats] = useState<Stats>({ totalTransfers: 0, completedTransfers: 0, blockchainTxs: 0 });
  const [blockchainStatus, setBlockchainStatus] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch user statistics
        const token = localStorage.getItem('sharechain_token');
        const statsResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/transfer/history/user`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (statsResponse.ok) {
          const statsData = await statsResponse.json();
          const transfers = statsData.transfers || [];
          
          setStats({
            totalTransfers: transfers.length,
            completedTransfers: transfers.filter((t: any) => t.status === 'completed').length,
            blockchainTxs: transfers.filter((t: any) => t.blockchainTxHash).length
          });
        }

        // Fetch blockchain status
        const blockchainResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/blockchain/status`);
        if (blockchainResponse.ok) {
          const blockchainData = await blockchainResponse.json();
          setBlockchainStatus(blockchainData.blockchain);
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const quickActions = [
    {
      title: 'Send Files',
      description: 'Upload and share files securely',
      icon: Upload,
      link: '/transfer',
      gradient: 'from-blue-500 to-blue-600',
      hover: 'hover:from-blue-600 hover:to-blue-700'
    },
    {
      title: 'Receive Files',
      description: 'Scan QR code to receive files',
      icon: QrCode,
      link: '/receive',
      gradient: 'from-teal-500 to-teal-600',
      hover: 'hover:from-teal-600 hover:to-teal-700'
    },
    {
      title: 'Transfer History',
      description: 'View your transfer records',
      icon: History,
      link: '/history',
      gradient: 'from-purple-500 to-purple-600',
      hover: 'hover:from-purple-600 hover:to-purple-700'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome back!</h1>
        <p className="text-blue-100 text-lg mb-6">
          {user?.email} • Ready to share files securely
        </p>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`} />
            <span className="text-sm">
              WebRTC {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
          
          {/* {blockchainStatus && (
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${blockchainStatus.connected ? 'bg-green-400' : 'bg-red-400'}`} />
              <span className="text-sm">
                Blockchain {blockchainStatus.connected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
          )} */}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Transfers</p>
              <p className="text-3xl font-bold text-gray-800">{stats.totalTransfers}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-xl">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Completed</p>
              <p className="text-3xl font-bold text-gray-800">{stats.completedTransfers}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-xl">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Blockchain Logs</p>
              <p className="text-3xl font-bold text-gray-800">{stats.blockchainTxs}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-xl">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              to={action.link}
              className={`bg-gradient-to-r ${action.gradient} ${action.hover} p-6 rounded-2xl text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200`}
            >
              <div className="flex items-center justify-between mb-4">
                <action.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">{action.title}</h3>
              <p className="text-white/80">{action.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* System Status */}
      {blockchainStatus && (
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4">System Status</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Blockchain Network</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`font-medium ${blockchainStatus.connected ? 'text-green-600' : 'text-red-600'}`}>
                    {blockchainStatus.connected ? 'Connected' : 'Disconnected'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Network ID:</span>
                  <span className="text-gray-800">{blockchainStatus.networkId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Block Number:</span>
                  <span className="text-gray-800">{blockchainStatus.blockNumber}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Smart Contract</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Address:</span>
                  <span className="text-gray-800 font-mono text-xs">
                    {blockchainStatus.contractAddress.length > 20 
                      ? `${blockchainStatus.contractAddress.slice(0, 8)}...${blockchainStatus.contractAddress.slice(-6)}`
                      : blockchainStatus.contractAddress
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Ganache URL:</span>
                  <span className="text-gray-800">{blockchainStatus.ganacheUrl}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;