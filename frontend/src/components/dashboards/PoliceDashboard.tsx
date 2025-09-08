import React, { useState } from 'react';
import { AlertTriangle, Shield, Search, Map, CheckCircle, Clock, MapPin, Phone, FileText, Siren } from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import { useApp } from '../../context/AppContext';

interface PoliceDashboardProps {
  user: any;
  onLogout: () => void;
}

const PoliceDashboard: React.FC<PoliceDashboardProps> = ({ user, onLogout }) => {
  const { sosAlerts, tourists, acknowledgeAlert } = useApp();
  const [activeTab, setActiveTab] = useState('sos-alerts');

  const menuItems = [
    { id: 'sos-alerts', label: 'SOS Alerts', icon: AlertTriangle },
    { id: 'anomaly', label: 'Anomaly Detection', icon: Shield },
    { id: 'missing', label: 'Missing Cases', icon: Search },
    { id: 'map', label: 'Live Map', icon: Map }
  ];

  const renderSOSAlerts = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Active SOS Alerts ({sosAlerts.filter(alert => !alert.closed).length})
        </h3>
        <div className="flex items-center space-x-2 text-red-600 dark:text-red-400">
          <Siren className="h-5 w-5 animate-pulse" />
          <span className="text-sm font-medium">Emergency Response Active</span>
        </div>
      </div>

      <div className="grid gap-4">
        {sosAlerts.filter(alert => !alert.closed).map((alert) => (
          <div 
            key={alert.id}
            className={`bg-white dark:bg-slate-800 rounded-xl shadow-lg border-l-4 p-6 transition-all duration-300 ${
              !alert.acknowledged 
                ? 'border-red-500 animate-pulse shadow-red-100 dark:shadow-red-900/20' 
                : 'border-green-500'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${
                  !alert.acknowledged ? 'bg-red-100 dark:bg-red-900/20' : 'bg-green-100 dark:bg-green-900/20'
                }`}>
                  <AlertTriangle className={`h-6 w-6 ${
                    !alert.acknowledged ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'
                  }`} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {alert.touristName}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Tourist ID: {alert.touristId}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                  !alert.acknowledged 
                    ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300' 
                    : 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300'
                }`}>
                  {!alert.acknowledged ? 'PENDING' : 'ACKNOWLEDGED'}
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {new Date(alert.timestamp).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium text-slate-900 dark:text-slate-100 mb-2">Medical Information</h5>
                <p className="text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
                  {alert.medicalInfo || 'No medical conditions reported'}
                </p>
              </div>
              <div>
                <h5 className="font-medium text-slate-900 dark:text-slate-100 mb-2">Location</h5>
                <div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
                  <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
                    <MapPin className="h-4 w-4" />
                    <span>Lat: {alert.location.lat.toFixed(4)}, Lng: {alert.location.lng.toFixed(4)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              {!alert.acknowledged && (
                <button
                  onClick={() => acknowledgeAlert(alert.id)}
                  className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Acknowledge Alert</span>
                </button>
              )}
              <button className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                <MapPin className="h-4 w-4" />
                <span>View on Map</span>
              </button>
              <button className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
                <Phone className="h-4 w-4" />
                <span>Call Tourist</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAnomalyDetection = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
        Anomaly Detection System
      </h3>
      
      <div className="grid gap-4">
        {/* Mock anomaly cards */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border-l-4 border-yellow-500 p-6">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-full">
              <Clock className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">
                Prolonged Inactivity Detected
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                Tourist John Doe has been inactive for 4 hours at last known location
              </p>
              <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400">
                <span>Tourist ID: BC001A7F9</span>
                <span>Last Activity: 4 hours ago</span>
                <span>Risk Level: MEDIUM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border-l-4 border-orange-500 p-6">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-full">
              <MapPin className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">
                Route Deviation Alert
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                Tourist has deviated significantly from planned route
              </p>
              <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400">
                <span>Tourist ID: BC002B8G0</span>
                <span>Deviation: 15km from route</span>
                <span>Risk Level: HIGH</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMissingCases = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
        Missing Person Cases
      </h3>
      
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
        <div className="text-center py-8">
          <Search className="h-16 w-16 text-slate-400 mx-auto mb-4" />
          <h4 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
            No Missing Person Cases
          </h4>
          <p className="text-slate-600 dark:text-slate-400">
            All tourists are currently accounted for
          </p>
        </div>
      </div>
    </div>
  );

  const renderLiveMap = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Live Tourist Map
        </h3>
        <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Active ({tourists.filter(t => t.status === 'active').length})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span>SOS ({tourists.filter(t => t.status === 'sos').length})</span>
          </div>
        </div>
      </div>
      
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
        <div className="h-96 bg-gradient-to-br from-blue-50 to-green-50 dark:from-slate-700 dark:to-slate-600 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <Map className="h-16 w-16 text-blue-500 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
              Interactive Map Interface
            </h4>
            <p className="text-slate-600 dark:text-slate-400">
              Real-time GPS tracking of all registered tourists
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500 mt-2">
              {tourists.length} tourists currently being monitored
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <DashboardLayout
      title="Police Command Center"
      subtitle="Emergency response and tourist monitoring"
      user={user}
      menuItems={menuItems}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      color="red"
      onLogout={onLogout}
    >
      {activeTab === 'sos-alerts' && renderSOSAlerts()}
      {activeTab === 'anomaly' && renderAnomalyDetection()}
      {activeTab === 'missing' && renderMissingCases()}
      {activeTab === 'map' && renderLiveMap()}
    </DashboardLayout>
  );
};

export default PoliceDashboard;