import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Zap, Lock, Share, Users, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: Shield,
      title: 'Blockchain Security',
      description: 'Every file transfer is logged on the blockchain for complete transparency and immutable records.'
    },
    {
      icon: Zap,
      title: 'Peer-to-Peer Transfer',
      description: 'Direct file transfers using WebRTC technology for maximum speed and privacy.'
    },
    {
      icon: Lock,
      title: 'Email Authentication',
      description: 'Secure OTP-based login system with no password vulnerabilities.'
    },
    {
      icon: Share,
      title: 'QR Code Sharing',
      description: 'Easily connect with recipients by scanning QR codes for instant file sharing.'
    },
    {
      icon: Users,
      title: 'Transfer History',
      description: 'Complete audit trail of all your file transfers with blockchain verification.'
    },
    {
      icon: Globe,
      title: 'Decentralized',
      description: 'Built on decentralized principles for enhanced security and user privacy.'
    }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent mb-6">
            Secure File Sharing
          </h1>
          <h2 className="text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent mb-8">
            Powered by Blockchain
          </h2>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            ShareChain combines cutting-edge blockchain technology with peer-to-peer file transfer 
            to deliver the most secure, transparent, and efficient file sharing experience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {isAuthenticated ? (
              <Link 
                to="/dashboard" 
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  Get Started
                </Link>
                <a 
                  href="#features" 
                  className="px-8 py-4 border-2 border-blue-500 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors duration-200"
                >
                  Learn More
                </a>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            Why Choose ShareChain?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="p-3 bg-gradient-to-r from-blue-100 to-teal-100 rounded-xl w-fit mb-6">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-teal-50 rounded-3xl">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-16 text-gray-800">How It Works</h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Sign In', desc: 'Login with your email using secure OTP verification' },
              { step: '2', title: 'Upload File', desc: 'Select and upload your file to create a secure transfer' },
              { step: '3', title: 'Share QR Code', desc: 'Generate and share a QR code with the recipient' },
              { step: '4', title: 'Transfer Complete', desc: 'File transfers via P2P and logs to blockchain' }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="text-center py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              Ready to Experience Secure File Sharing?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of users who trust ShareChain for their secure file transfer needs.
            </p>
            <Link 
              to="/login" 
              className="px-12 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-xl text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Start Sharing Securely
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;