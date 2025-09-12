import React, { useState } from 'react';
import { Heart, AlertCircle, FileText, Activity, Phone, MapPin, Ambulance, CheckCircle2 } from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import { useApp } from '../../context/AppContext';

interface DoctorDashboardProps {
  user: any;
  onLogout: () => void;
}

const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ user, onLogout }) => {
  const { sosAlerts, tourists, closeAlert } = useApp();
  const [activeTab, setActiveTab] = useState('medical-records');
  const [closureNotes, setClosureNotes] = useState('');
  const [showClosureForm, setShowClosureForm] = useState<string | null>(null);

  const menuItems = [
    { id: 'medical-records', label: 'Medical Records', icon: FileText },
    { id: 'active-sos', label: 'Active SOS', icon: AlertCircle },
    { id: 'case-closure', label: 'Case Closure', icon: CheckCircle2 }
  ];

  const renderMedicalRecords = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Tourist Medical Records
        </h3>
        <div className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="Search by Blockchain ID..."
            className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      <div className="grid gap-4">
        {tourists.map((tourist) => (
          <div key={tourist.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-full">
                    <Heart className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {tourist.name}
                    </h4>
                    <p className="text-sm font-mono text-slate-600 dark:text-slate-400">
                      ID: {tourist.blockchainId}
                    </p>
                  </div>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full">
                  Privacy Protected
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h5 className="font-medium text-slate-900 dark:text-slate-100 mb-2 flex items-center">
                    <Activity className="h-4 w-4 mr-2 text-green-600 dark:text-green-400" />
                    Medical Conditions
                  </h5>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {tourist.medicalInfo || 'No major conditions reported'}
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h5 className="font-medium text-slate-900 dark:text-slate-100 mb-2 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-2 text-orange-600 dark:text-orange-400" />
                    Allergies
                  </h5>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {tourist.allergies || 'No known allergies'}
                  </p>
                </div>
              </div>

              <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <p className="text-xs text-blue-800 dark:text-blue-300">
                  <strong>Privacy Note:</strong> Only medical information is accessible. Personal details are protected by blockchain encryption.
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderActiveSOS = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Active Medical Emergencies ({sosAlerts.filter(alert => !alert.closed).length})
        </h3>
        <div className="flex items-center space-x-2 text-red-600 dark:text-red-400">
          <Heart className="h-5 w-5 animate-pulse" />
          <span className="text-sm font-medium">Emergency Response Active</span>
        </div>
      </div>

      <div className="grid gap-4">
        {sosAlerts.filter(alert => !alert.closed).map((alert) => (
          <div 
            key={alert.id}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border-l-4 border-red-500 p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-full">
                  <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {alert.touristName}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Emergency Alert • {new Date(alert.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
              <span className="bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300 px-3 py-1 rounded-full text-xs font-medium">
                CRITICAL
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
                <h5 className="font-medium text-slate-900 dark:text-slate-100 mb-2">Medical Info</h5>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {alert.medicalInfo}
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
                <h5 className="font-medium text-slate-900 dark:text-slate-100 mb-2">Location</h5>
                <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
                  <MapPin className="h-4 w-4" />
                  <span>{alert.location.lat.toFixed(4)}, {alert.location.lng.toFixed(4)}</span>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
                <h5 className="font-medium text-slate-900 dark:text-slate-100 mb-2">Vitals (Mock)</h5>
                <div className="flex items-center space-x-2">
                  <Heart className="h-4 w-4 text-red-500 animate-pulse" />
                  <span className="text-sm text-red-600 dark:text-red-400 font-mono">120 BPM</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors animate-pulse">
                <Ambulance className="h-4 w-4" />
                <span>Dispatch Ambulance</span>
              </button>
              <button className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                <Phone className="h-4 w-4" />
                <span>Contact Emergency Services</span>
              </button>
              <button className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                <MapPin className="h-4 w-4" />
                <span>View Location</span>
              </button>
            </div>
          </div>
        ))}

        {sosAlerts.filter(alert => !alert.closed).length === 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 text-center">
            <Heart className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
              No Active Emergencies
            </h4>
            <p className="text-slate-600 dark:text-slate-400">
              All tourists are currently safe
            </p>
          </div>
        )}
      </div>
    </div>
  );

  const renderCaseClosure = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
        Case Closure Management
      </h3>
      
      <div className="grid gap-4">
        {sosAlerts.filter(alert => alert.acknowledged && !alert.closed).map((alert) => (
          <div key={alert.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {alert.touristName}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Case ID: {alert.id} • {new Date(alert.timestamp).toLocaleString()}
                </p>
              </div>
              <span className="bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300 px-3 py-1 rounded-full text-xs font-medium">
                READY FOR CLOSURE
              </span>
            </div>

            {showClosureForm === alert.id ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Case Closure Notes
                  </label>
                  <textarea
                    value={closureNotes}
                    onChange={(e) => setClosureNotes(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                    placeholder="Enter details about the case resolution, treatment provided, and current status..."
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      closeAlert(alert.id, closureNotes);
                      setClosureNotes('');
                      setShowClosureForm(null);
                    }}
                    className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Close Case</span>
                  </button>
                  <button
                    onClick={() => setShowClosureForm(null)}
                    className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowClosureForm(alert.id)}
                  className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  <span>Close Case</span>
                </button>
                <button className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                  <MapPin className="h-4 w-4" />
                  <span>View Details</span>
                </button>
              </div>
            )}
          </div>
        ))}

        {sosAlerts.filter(alert => alert.acknowledged && !alert.closed).length === 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 text-center">
            <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
              No Cases Pending Closure
            </h4>
            <p className="text-slate-600 dark:text-slate-400">
              All emergency cases have been resolved
            </p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <DashboardLayout
      title="Emergency Medical Center"
      subtitle="Medical records and emergency response"
      user={user}
      menuItems={menuItems}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      color="green"
      onLogout={onLogout}
    >
      {activeTab === 'medical-records' && renderMedicalRecords()}
      {activeTab === 'active-sos' && renderActiveSOS()}
      {activeTab === 'case-closure' && renderCaseClosure()}
    </DashboardLayout>
  );
};

export default DoctorDashboard;