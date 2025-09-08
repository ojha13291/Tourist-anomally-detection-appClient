import React from 'react';
import { Shield } from 'lucide-react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="text-center">
        <div className="relative">
          <Shield className="h-16 w-16 text-blue-500 animate-pulse mx-auto mb-4" />
          <div className="absolute inset-0 h-16 w-16 border-4 border-blue-200 dark:border-blue-800 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
        </div>
        <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">Loading...</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Please wait while we prepare your dashboard</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;