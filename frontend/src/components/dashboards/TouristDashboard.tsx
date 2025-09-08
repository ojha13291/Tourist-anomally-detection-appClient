import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Shield, AlertTriangle, Smartphone, Clock, Battery, Signal, Heart, Navigation } from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import { useApp } from '../../context/AppContext';

interface TouristDashboardProps {
  user: any;
  onLogout: () => void;
  onNavigate: (page: string) => void;
}

const TouristDashboard: React.FC<TouristDashboardProps> = ({ user, onLogout, onNavigate }) => {
  const { tourists, addSOSAlert } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [sosPressed, setSosPressed] = useState(false);
  const [locationEnabled, setLocationEnabled] = useState(true);
  const [safetyScore] = useState(85);

  const tourist = tourists.find(t => t.blockchainId === user.blockchainId);

  const menuItems = [
    { id: 'overview', label: 'Trip Overview', icon: Calendar },
    { id: 'safety', label: 'Safety Tools', icon: Shield },
    { id: 'location', label: 'Location Services', icon: MapPin },
    { id: 'iot', label: 'IoT Device', icon: Smartphone }
  ];

  const handleSOSPress = () => {
    setSosPressed(true);
    
    // Add SOS alert
    if (tourist) {
      addSOSAlert({
        touristId: tourist.id,
        touristName: tourist.name,
        medicalInfo: `${tourist.medicalInfo}, Allergies: ${tourist.allergies}`,
        location: tourist.location || { lat: 32.2396, lng: 77.1887 },
        timestamp: new Date().toISOString(),
        acknowledged: false,
        closed: false
      });
    }

    // Reset after 3 seconds
    setTimeout(() => setSosPressed(false), 3000);
  };

  const calculateDaysLeft = () => {
    if (!tourist) return 0;
    const endDate = new Date(tourist.tripEnd);
    const today = new Date();
    const diffTime = endDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Trip Details */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-full">
              <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Trip Details</h3>
          </div>
          
          {tourist && (
            <div className="space-y-3">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Destinations</p>
                <p className="font-medium text-slate-900 dark:text-slate-100">
                  {tourist.destinations.join(' → ')}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Start</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100 text-sm">
                    {new Date(tourist.tripStart).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">End</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100 text-sm">
                    {new Date(tourist.tripEnd).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-600">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Days remaining</span>
                  <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                    {calculateDaysLeft()}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Safety Score */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-full">
              <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Safety Score</h3>
          </div>
          
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-4">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-slate-200 dark:text-slate-700"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={`${(safetyScore / 100) * 188.4} 188.4`}
                  className="text-green-500 transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {safetyScore}
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Excellent Safety Rating</p>
          </div>
        </div>

        {/* Current Location */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-full">
              <MapPin className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Location</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600 dark:text-slate-400">GPS Status</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-600 dark:text-green-400 font-medium">Active</span>
              </div>
            </div>
            {tourist && (
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Coordinates</p>
                <p className="font-mono text-sm text-slate-900 dark:text-slate-100">
                  {tourist.location?.lat.toFixed(4)}, {tourist.location?.lng.toFixed(4)}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SOS Button */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 text-center border border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Emergency Services
        </h3>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Press and hold the SOS button in case of emergency
        </p>
        
        <button
          onClick={handleSOSPress}
          disabled={sosPressed}
          className={`relative w-32 h-32 rounded-full font-bold text-xl transition-all duration-200 ${
            sosPressed 
              ? 'bg-green-500 text-white scale-110 animate-pulse' 
              : 'bg-red-500 hover:bg-red-600 text-white hover:scale-105 shadow-lg hover:shadow-xl'
          }`}
        >
          {sosPressed ? (
            <div className="flex flex-col items-center">
              <AlertTriangle className="h-8 w-8 mb-1" />
              <span className="text-sm">SENT</span>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <AlertTriangle className="h-8 w-8 mb-1" />
              <span>SOS</span>
            </div>
          )}
          
          {/* Pulse effect */}
          <div className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-75"></div>
        </button>
        
        {sosPressed && (
          <p className="mt-4 text-green-600 dark:text-green-400 font-medium">
            Emergency alert sent! Help is on the way.
          </p>
        )}
      </div>
    </div>
  );

  const renderSafetyTools = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
        Safety & Security Tools
      </h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
          <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">Location Sharing</h4>
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-600 dark:text-slate-400">Share live location</span>
            <button
              onClick={() => setLocationEnabled(!locationEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                locationEnabled ? 'bg-green-500' : 'bg-slate-300 dark:bg-slate-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  locationEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {locationEnabled ? 'Your location is being shared with emergency services' : 'Location sharing is disabled'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
          <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">Emergency Contacts</h4>
          <div className="space-y-2">
            <button className="w-full text-left p-3 bg-slate-50 dark:bg-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors">
              <p className="font-medium text-slate-900 dark:text-slate-100">Police: 100</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Emergency law enforcement</p>
            </button>
            <button className="w-full text-left p-3 bg-slate-50 dark:bg-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors">
              <p className="font-medium text-slate-900 dark:text-slate-100">Medical: 102</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Ambulance and medical aid</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLocationServices = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
        Location & Navigation
      </h3>
      
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
        <div className="h-64 bg-gradient-to-br from-blue-50 to-green-50 dark:from-slate-700 dark:to-slate-600 rounded-lg flex items-center justify-center mb-4">
          <div className="text-center">
            <Navigation className="h-12 w-12 text-blue-500 mx-auto mb-2" />
            <p className="text-slate-600 dark:text-slate-400">Interactive Map</p>
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Your current location and safe zones
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <button className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
            Find Safe Zones
          </button>
          <button className="p-3 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
            Nearest Hospital
          </button>
        </div>
      </div>
    </div>
  );

  const renderIoTDevice = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
        IoT Safety Device
      </h3>
      
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
        <div className="text-center mb-6">
          <div className="inline-flex p-4 bg-slate-100 dark:bg-slate-700 rounded-full mb-4">
            <Smartphone className="h-12 w-12 text-slate-600 dark:text-slate-400" />
          </div>
          <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
            Smart Safety Wristband
          </h4>
          <p className="text-slate-600 dark:text-slate-400">
            Connect and monitor your wearable safety device
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <Battery className="h-6 w-6 text-green-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">85%</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Battery</p>
          </div>
          <div className="text-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <Signal className="h-6 w-6 text-green-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Strong</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Signal</p>
          </div>
          <div className="text-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <Heart className="h-6 w-6 text-red-500 mx-auto mb-2 animate-pulse" />
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">78</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">BPM</p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('iot-mock')}
          className="w-full bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600 transition-colors font-medium"
        >
          View IoT Device Interface
        </button>
      </div>
    </div>
  );

  return (
    <DashboardLayout
      title={`Welcome, ${tourist?.name || 'Tourist'}`}
      subtitle="Your personal safety and travel companion"
      user={user}
      menuItems={menuItems}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      color="yellow"
      onLogout={onLogout}
    >
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'safety' && renderSafetyTools()}
      {activeTab === 'location' && renderLocationServices()}
      {activeTab === 'iot' && renderIoTDevice()}
    </DashboardLayout>
  );
};

export default TouristDashboard;