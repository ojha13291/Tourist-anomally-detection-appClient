import React, { useState } from 'react';
import { Smartphone, ArrowLeft, QrCode, Scan } from 'lucide-react';
import LoginLayout from './LoginLayout';

interface TouristLoginProps {
  onNavigate: (page: string, user?: any) => void;
  onBack: () => void;
}

const TouristLogin: React.FC<TouristLoginProps> = ({ onNavigate, onBack }) => {
  const [blockchainId, setBlockchainId] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    const newErrors: { [key: string]: string } = {};
    if (!blockchainId) newErrors.blockchainId = 'Blockchain ID is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      // Mock validation - check if ID exists
      const validIds = ['BC001A7F9', 'BC002B8G0'];
      if (validIds.includes(blockchainId)) {
        onNavigate('tourist-dashboard', { blockchainId, role: 'tourist' });
      } else {
        setErrors({ general: 'Invalid Blockchain ID' });
        setIsLoading(false);
      }
    }, 1500);
  };

  const handleQRScan = () => {
    setShowQRScanner(true);
    // Mock QR scan result after 2 seconds
    setTimeout(() => {
      setBlockchainId('BC001A7F9');
      setShowQRScanner(false);
    }, 2000);
  };

  return (
    <LoginLayout
      title="Tourist Access"
      subtitle="Enter your Blockchain ID to access safety features"
      icon={Smartphone}
      color="yellow"
      onBack={onBack}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {errors.general && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-600 dark:text-red-400 text-center">{errors.general}</p>
          </div>
        )}
        
        <div className="space-y-4">
          <div>
            <label htmlFor="blockchainId" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Blockchain ID
            </label>
            <div className="relative">
              <QrCode className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                id="blockchainId"
                type="text"
                value={blockchainId}
                onChange={(e) => setBlockchainId(e.target.value.toUpperCase())}
                className={`w-full pl-10 pr-16 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-colors duration-200 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 font-mono ${
                  errors.blockchainId ? 'border-red-500 ring-1 ring-red-500' : ''
                }`}
                placeholder="BC001A7F9"
                maxLength={9}
              />
              <button
                type="button"
                onClick={handleQRScan}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-yellow-500 transition-colors duration-200"
                aria-label="Scan QR Code"
              >
                <Scan className="h-5 w-5" />
              </button>
            </div>
            {errors.blockchainId && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.blockchainId}</p>
            )}
          </div>
        </div>

        {showQRScanner && (
          <div className="p-6 border-2 border-dashed border-yellow-300 dark:border-yellow-600 rounded-lg bg-yellow-50 dark:bg-yellow-900/20">
            <div className="text-center">
              <div className="inline-flex p-3 bg-yellow-100 dark:bg-yellow-800 rounded-full mb-4">
                <Scan className="h-8 w-8 text-yellow-600 dark:text-yellow-400 animate-pulse" />
              </div>
              <p className="text-sm text-yellow-800 dark:text-yellow-200 font-medium">
                Scanning QR Code...
              </p>
              <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">
                Point your camera at the QR code
              </p>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 px-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Verifying ID...
            </div>
          ) : (
            'Access Safety Dashboard'
          )}
        </button>

        <div className="text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
            Don't have a Blockchain ID?
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Contact the Tourism Authority to register
          </p>
          <div className="mt-3 p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Demo IDs: <span className="font-mono">BC001A7F9</span> or <span className="font-mono">BC002B8G0</span>
            </p>
          </div>
        </div>
      </form>
    </LoginLayout>
  );
};

export default TouristLogin;