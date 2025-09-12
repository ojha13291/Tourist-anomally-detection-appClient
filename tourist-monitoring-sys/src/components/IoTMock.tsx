import React, { useState, useEffect } from 'react';
import { ArrowLeft, Battery, Signal, Heart, MapPin, AlertTriangle, Wifi, Bluetooth } from 'lucide-react';

interface IoTMockProps {
  onBack: () => void;
}

const IoTMock: React.FC<IoTMockProps> = ({ onBack }) => {
  const [heartRate, setHeartRate] = useState(78);
  const [batteryLevel, setBatteryLevel] = useState(85);
  const [signalStrength, setSignalStrength] = useState(4);
  const [sosPressed, setSosPressed] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'normal' | 'warning' | 'emergency'>('normal');

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setHeartRate(prev => Math.max(60, Math.min(120, prev + (Math.random() - 0.5) * 8)));
      setBatteryLevel(prev => Math.max(0, prev - 0.01));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleSOSPress = () => {
    setSosPressed(true);
    setConnectionStatus('emergency');
    setTimeout(() => {
      setSosPressed(false);
      setConnectionStatus('normal');
    }, 5000);
  };

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'emergency': return 'bg-red-500';
      case 'warning': return 'bg-yellow-500';
      default: return 'bg-green-500';
    }
  };

  const getStatusText = () => {
    switch (connectionStatus) {
      case 'emergency': return 'EMERGENCY ACTIVE';
      case 'warning': return 'WARNING';
      default: return 'NORMAL';
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </button>
        
        <div className="text-center">
          <h1 className="text-2xl font-bold">Smart Safety Wristband</h1>
          <p className="text-slate-400">Model: SSW-2025</p>
        </div>

        <div className="flex items-center space-x-2">
          <Wifi className="h-5 w-5 text-green-400" />
          <Bluetooth className="h-5 w-5 text-blue-400" />
        </div>
      </div>

      {/* Device Mockup */}
      <div className="max-w-md mx-auto">
        {/* Wristband Display */}
        <div className="relative">
          <div className="w-80 h-80 mx-auto bg-slate-800 rounded-full shadow-2xl border-8 border-slate-700 flex items-center justify-center">
            <div className="w-64 h-64 bg-slate-900 rounded-full border-4 border-slate-600 relative overflow-hidden">
              {/* Status Bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 ${getStatusColor()} transition-colors`}></div>
              
              {/* Main Display */}
              <div className="p-6 text-center h-full flex flex-col justify-center">
                {/* Time */}
                <div className="text-xl font-mono mb-4">
                  {new Date().toLocaleTimeString()}
                </div>

                {/* Heart Rate */}
                <div className="mb-4">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <Heart className={`h-8 w-8 text-red-500 ${heartRate > 90 ? 'animate-pulse' : ''}`} />
                    <span className="text-3xl font-bold">{Math.round(heartRate)}</span>
                  </div>
                  <p className="text-sm text-slate-400">BPM</p>
                </div>

                {/* Status */}
                <div className="mb-4">
                  <p className={`text-sm font-medium ${
                    connectionStatus === 'emergency' ? 'text-red-400 animate-pulse' :
                    connectionStatus === 'warning' ? 'text-yellow-400' : 'text-green-400'
                  }`}>
                    {getStatusText()}
                  </p>
                </div>

                {/* Mini Icons */}
                <div className="flex justify-center space-x-4 text-xs">
                  <div className="flex items-center space-x-1">
                    <Battery className="h-3 w-3" />
                    <span>{Math.round(batteryLevel)}%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Signal className="h-3 w-3" />
                    <span>{'●'.repeat(signalStrength)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>GPS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side Button (SOS) */}
          <button
            onClick={handleSOSPress}
            disabled={sosPressed}
            className={`absolute right-0 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full font-bold text-white transition-all duration-200 ${
              sosPressed 
                ? 'bg-green-500 scale-110 animate-pulse' 
                : 'bg-red-500 hover:bg-red-600 hover:scale-105 shadow-lg'
            }`}
          >
            {sosPressed ? '✓' : 'SOS'}
          </button>
        </div>

        {/* Device Stats */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="bg-slate-800 p-4 rounded-lg text-center">
            <Battery className={`h-6 w-6 mx-auto mb-2 ${
              batteryLevel > 20 ? 'text-green-400' : 'text-red-400'
            }`} />
            <p className="text-sm text-slate-400">Battery</p>
            <p className="font-bold">{Math.round(batteryLevel)}%</p>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg text-center">
            <Signal className="h-6 w-6 text-green-400 mx-auto mb-2" />
            <p className="text-sm text-slate-400">Signal</p>
            <p className="font-bold">Strong</p>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg text-center">
            <MapPin className="h-6 w-6 text-blue-400 mx-auto mb-2" />
            <p className="text-sm text-slate-400">GPS</p>
            <p className="font-bold">Active</p>
          </div>
        </div>

        {/* Emergency Alert */}
        {sosPressed && (
          <div className="mt-6 bg-red-900/50 border border-red-500 rounded-lg p-4 text-center animate-pulse">
            <AlertTriangle className="h-8 w-8 text-red-400 mx-auto mb-2" />
            <h3 className="font-bold text-red-400 mb-1">EMERGENCY SIGNAL SENT</h3>
            <p className="text-sm text-red-300">Emergency services have been notified</p>
            <p className="text-xs text-red-400 mt-2">Location and vitals transmitted</p>
          </div>
        )}

        {/* Device Info */}
        <div className="mt-8 bg-slate-800 rounded-lg p-4">
          <h3 className="font-semibold mb-3">Device Information</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Model:</span>
              <span>Smart Safety Wristband SSW-2025</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Firmware:</span>
              <span>v2.1.3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Last Sync:</span>
              <span>{new Date().toLocaleTimeString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Emergency Mode:</span>
              <span className={connectionStatus === 'emergency' ? 'text-red-400' : 'text-green-400'}>
                {connectionStatus === 'emergency' ? 'ACTIVE' : 'STANDBY'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IoTMock;