import React, { useState } from 'react';
import { Users, UserPlus, Database, Monitor, LogOut, Plus, Edit, Trash2, Download, MapPin, Calendar, Phone, FileText, Upload, X, Check } from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import { useApp } from '../../context/AppContext';

interface AuthorityDashboardProps {
  user: any;
  onLogout: () => void;
}

const AuthorityDashboard: React.FC<AuthorityDashboardProps> = ({ user, onLogout }) => {
  const { tourists, addTourist, updateTourist, deleteTourist } = useApp();
  const [activeTab, setActiveTab] = useState('registration');
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    aadhaar: '',
    contact: '',
    emergencyContact: '',
    tripStart: '',
    tripEnd: '',
    destinations: [''],
    medicalInfo: '',
    allergies: ''
  });

  const menuItems = [
    { id: 'registration', label: 'Tourist Registration', icon: UserPlus },
    { id: 'records', label: 'Tourist Records', icon: Database },
    { id: 'monitoring', label: 'Monitoring Tools', icon: Monitor }
  ];

  const steps = [
    { title: 'Personal Details', fields: ['name', 'aadhaar', 'contact', 'emergencyContact'] },
    { title: 'Trip Information', fields: ['tripStart', 'tripEnd', 'destinations'] },
    { title: 'Medical Information', fields: ['medicalInfo', 'allergies'] }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDestinationChange = (index: number, value: string) => {
    const newDestinations = [...formData.destinations];
    newDestinations[index] = value;
    setFormData(prev => ({ ...prev, destinations: newDestinations }));
  };

  const addDestination = () => {
    setFormData(prev => ({ ...prev, destinations: [...prev.destinations, ''] }));
  };

  const removeDestination = (index: number) => {
    setFormData(prev => ({ 
      ...prev, 
      destinations: prev.destinations.filter((_, i) => i !== index) 
    }));
  };

  const handleSubmitRegistration = () => {
    const blockchainId = 'BC' + Math.random().toString(36).substr(2, 6).toUpperCase();
    
    addTourist({
      blockchainId,
      ...formData,
      status: 'active' as const,
      location: { lat: 32.2396, lng: 77.1887 },
      lastSeen: new Date().toISOString()
    });

    // Show success with blockchain ID
    alert(`Registration successful!\nBlockchain ID: ${blockchainId}`);
    
    setShowRegistrationForm(false);
    setCurrentStep(1);
    setFormData({
      name: '',
      aadhaar: '',
      contact: '',
      emergencyContact: '',
      tripStart: '',
      tripEnd: '',
      destinations: [''],
      medicalInfo: '',
      allergies: ''
    });
  };

  const renderRegistrationForm = () => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Tourist Registration
        </h3>
        <button
          onClick={() => setShowRegistrationForm(false)}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
        >
          <X className="h-5 w-5 text-slate-500" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                index + 1 <= currentStep 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-slate-200 dark:bg-slate-600 text-slate-500'
              }`}>
                {index + 1 < currentStep ? <Check className="h-4 w-4" /> : index + 1}
              </div>
              {index < steps.length - 1 && (
                <div className={`w-16 h-1 mx-2 ${
                  index + 1 < currentStep ? 'bg-blue-500' : 'bg-slate-200 dark:bg-slate-600'
                }`}></div>
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
          {steps.map((step, index) => (
            <span key={index} className="flex-1 text-center">{step.title}</span>
          ))}
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        {currentStep === 1 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Aadhaar/Passport *
                </label>
                <input
                  type="text"
                  value={formData.aadhaar}
                  onChange={(e) => handleInputChange('aadhaar', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                  placeholder="Enter ID number"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Contact Number *
                </label>
                <input
                  type="tel"
                  value={formData.contact}
                  onChange={(e) => handleInputChange('contact', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                  placeholder="+91-9876543210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Emergency Contact *
                </label>
                <input
                  type="tel"
                  value={formData.emergencyContact}
                  onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                  placeholder="+91-9876543211"
                />
              </div>
            </div>
          </>
        )}

        {currentStep === 2 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Trip Start Date *
                </label>
                <input
                  type="date"
                  value={formData.tripStart}
                  onChange={(e) => handleInputChange('tripStart', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Trip End Date *
                </label>
                <input
                  type="date"
                  value={formData.tripEnd}
                  onChange={(e) => handleInputChange('tripEnd', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Destinations *
              </label>
              {formData.destinations.map((destination, index) => (
                <div key={index} className="flex items-center space-x-2 mb-2">
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => handleDestinationChange(index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                    placeholder="Enter destination"
                  />
                  {formData.destinations.length > 1 && (
                    <button
                      onClick={() => removeDestination(index)}
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addDestination}
                className="flex items-center space-x-2 text-blue-500 hover:text-blue-600 text-sm"
              >
                <Plus className="h-4 w-4" />
                <span>Add Destination</span>
              </button>
            </div>
          </>
        )}

        {currentStep === 3 && (
          <>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Medical Conditions
              </label>
              <textarea
                value={formData.medicalInfo}
                onChange={(e) => handleInputChange('medicalInfo', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                placeholder="Enter any medical conditions or medications"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Allergies
              </label>
              <textarea
                value={formData.allergies}
                onChange={(e) => handleInputChange('allergies', e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                placeholder="Enter any known allergies"
              />
            </div>
          </>
        )}
      </div>

      {/* Form Navigation */}
      <div className="flex justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-600">
        <button
          onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
          className="px-6 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <div className="flex space-x-3">
          {currentStep < 3 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmitRegistration}
              className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              Register Tourist
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const renderTouristRecords = () => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
      <div className="p-6 border-b border-slate-200 dark:border-slate-600">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Tourist Records ({tourists.length})
          </h3>
          <button
            onClick={() => setShowRegistrationForm(true)}
            className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add Tourist</span>
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 dark:bg-slate-700">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-slate-700 dark:text-slate-300">Name</th>
              <th className="text-left p-4 text-sm font-medium text-slate-700 dark:text-slate-300">Blockchain ID</th>
              <th className="text-left p-4 text-sm font-medium text-slate-700 dark:text-slate-300">Trip Duration</th>
              <th className="text-left p-4 text-sm font-medium text-slate-700 dark:text-slate-300">Status</th>
              <th className="text-left p-4 text-sm font-medium text-slate-700 dark:text-slate-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tourists.map((tourist) => (
              <tr key={tourist.id} className="border-b border-slate-200 dark:border-slate-600">
                <td className="p-4 text-sm text-slate-900 dark:text-slate-100 font-medium">
                  {tourist.name}
                </td>
                <td className="p-4 text-sm font-mono text-slate-600 dark:text-slate-400">
                  {tourist.blockchainId}
                </td>
                <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
                  {tourist.tripStart} to {tourist.tripEnd}
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    tourist.status === 'active' 
                      ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400'
                      : tourist.status === 'sos'
                      ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-300'
                  }`}>
                    {tourist.status.toUpperCase()}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <button
                      className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      title="Delete"
                      onClick={() => deleteTourist(tourist.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button
                      className="p-2 text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                      title="Download QR"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderMonitoringTools = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Live Tourist Heatmap
        </h3>
        <div className="h-64 bg-gradient-to-br from-blue-50 to-green-50 dark:from-slate-700 dark:to-slate-600 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-12 w-12 text-blue-500 mx-auto mb-2" />
            <p className="text-slate-600 dark:text-slate-400">Interactive Map View</p>
            <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">
              {tourists.length} tourists currently tracked
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          System Statistics
        </h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <span className="text-slate-700 dark:text-slate-300">Active Tourists</span>
            <span className="font-semibold text-green-600 dark:text-green-400">
              {tourists.filter(t => t.status === 'active').length}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <span className="text-slate-700 dark:text-slate-300">SOS Alerts</span>
            <span className="font-semibold text-red-600 dark:text-red-400">
              {tourists.filter(t => t.status === 'sos').length}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <span className="text-slate-700 dark:text-slate-300">Restricted Zone Alerts</span>
            <span className="font-semibold text-yellow-600 dark:text-yellow-400">0</span>
          </div>
        </div>
        <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors">
          Export Report
        </button>
      </div>
    </div>
  );

  return (
    <DashboardLayout
      title="Tourism Authority Dashboard"
      subtitle="Manage tourist registration and monitoring"
      user={user}
      menuItems={menuItems}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      color="blue"
      onLogout={onLogout}
    >
      {activeTab === 'registration' && (
        <div>
          {showRegistrationForm ? (
            renderRegistrationForm()
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 text-center">
              <UserPlus className="h-16 w-16 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
                Tourist Registration System
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Register new tourists and generate secure blockchain IDs
              </p>
              <button
                onClick={() => setShowRegistrationForm(true)}
                className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Start New Registration
              </button>
            </div>
          )}
        </div>
      )}
      {activeTab === 'records' && renderTouristRecords()}
      {activeTab === 'monitoring' && renderMonitoringTools()}
    </DashboardLayout>
  );
};

export default AuthorityDashboard;