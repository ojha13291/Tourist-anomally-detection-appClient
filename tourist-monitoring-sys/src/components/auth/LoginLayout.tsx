import React from 'react';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import LanguageSelector from '../common/LanguageSelector';

interface LoginLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  color: 'blue' | 'red' | 'green' | 'yellow';
  onBack: () => void;
}

const LoginLayout: React.FC<LoginLayoutProps> = ({ 
  children, 
  title, 
  subtitle, 
  icon: Icon, 
  color, 
  onBack 
}) => {
  const { isDark, toggleTheme } = useTheme();
  
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600 text-blue-600',
    red: 'from-red-500 to-red-600 text-red-600',
    green: 'from-green-500 to-green-600 text-green-600',
    yellow: 'from-yellow-500 to-yellow-600 text-yellow-600'
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800"></div>
      
      {/* Header */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-10">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-800 transition-colors duration-200 shadow-sm"
          aria-label="Go back"
        >
          <ArrowLeft className="h-4 w-4 text-slate-600 dark:text-slate-400" />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Back</span>
        </button>
        
        <div className="flex items-center space-x-4">
          <LanguageSelector />
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-800 transition-colors duration-200 shadow-sm"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-slate-600" />}
          </button>
        </div>
      </div>

      {/* Login Card */}
      <div className="relative w-full max-w-md z-10">
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20 dark:border-slate-700/20">
          {/* Icon and Title */}
          <div className="text-center mb-8">
            <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${colorClasses[color]} mb-6 shadow-lg`}>
              <Icon className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              {title}
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              {subtitle}
            </p>
          </div>

          {/* Form Content */}
          {children}
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-xl"></div>
        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-pink-600/20 rounded-full blur-xl"></div>
      </div>
    </div>
  );
};

export default LoginLayout;