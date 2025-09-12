import React, { createContext, useContext, useState } from 'react';

interface Tourist {
  id: string;
  blockchainId: string;
  name: string;
  aadhaar: string;
  contact: string;
  emergencyContact: string;
  tripStart: string;
  tripEnd: string;
  destinations: string[];
  medicalInfo: string;
  allergies: string;
  status: 'active' | 'inactive' | 'sos';
  location?: { lat: number; lng: number };
  lastSeen?: string;
}

interface SOSAlert {
  id: string;
  touristId: string;
  touristName: string;
  medicalInfo: string;
  location: { lat: number; lng: number };
  timestamp: string;
  acknowledged: boolean;
  closed: boolean;
}

interface AppContextType {
  tourists: Tourist[];
  sosAlerts: SOSAlert[];
  language: string;
  setLanguage: (lang: string) => void;
  addTourist: (tourist: Omit<Tourist, 'id'>) => void;
  updateTourist: (id: string, updates: Partial<Tourist>) => void;
  deleteTourist: (id: string) => void;
  addSOSAlert: (alert: Omit<SOSAlert, 'id'>) => void;
  acknowledgeAlert: (id: string) => void;
  closeAlert: (id: string, notes: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tourists, setTourists] = useState<Tourist[]>([
    {
      id: '1',
      blockchainId: 'BC001A7F9',
      name: 'John Doe',
      aadhaar: '1234-5678-9012',
      contact: '+91-9876543210',
      emergencyContact: '+91-9876543211',
      tripStart: '2025-01-15',
      tripEnd: '2025-01-25',
      destinations: ['Manali', 'Shimla', 'Dharamshala'],
      medicalInfo: 'Diabetic, Type 2',
      allergies: 'Peanuts, Shellfish',
      status: 'active',
      location: { lat: 32.2396, lng: 77.1887 },
      lastSeen: new Date().toISOString()
    },
    {
      id: '2',
      blockchainId: 'BC002B8G0',
      name: 'Sarah Wilson',
      aadhaar: '2345-6789-0123',
      contact: '+44-7123456789',
      emergencyContact: '+44-7123456790',
      tripStart: '2025-01-10',
      tripEnd: '2025-01-20',
      destinations: ['Goa', 'Mumbai'],
      medicalInfo: 'No major conditions',
      allergies: 'None',
      status: 'sos',
      location: { lat: 15.2993, lng: 74.1240 },
      lastSeen: new Date(Date.now() - 3600000).toISOString()
    }
  ]);

  const [sosAlerts, setSosAlerts] = useState<SOSAlert[]>([
    {
      id: '1',
      touristId: '2',
      touristName: 'Sarah Wilson',
      medicalInfo: 'No major conditions, No allergies',
      location: { lat: 15.2993, lng: 74.1240 },
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      acknowledged: false,
      closed: false
    }
  ]);

  const [language, setLanguage] = useState('en');

  const addTourist = (tourist: Omit<Tourist, 'id'>) => {
    const newTourist = { ...tourist, id: Date.now().toString() };
    setTourists(prev => [...prev, newTourist]);
  };

  const updateTourist = (id: string, updates: Partial<Tourist>) => {
    setTourists(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTourist = (id: string) => {
    setTourists(prev => prev.filter(t => t.id !== id));
  };

  const addSOSAlert = (alert: Omit<SOSAlert, 'id'>) => {
    const newAlert = { ...alert, id: Date.now().toString() };
    setSosAlerts(prev => [...prev, newAlert]);
  };

  const acknowledgeAlert = (id: string) => {
    setSosAlerts(prev => prev.map(a => a.id === id ? { ...a, acknowledged: true } : a));
  };

  const closeAlert = (id: string, notes: string) => {
    setSosAlerts(prev => prev.map(a => a.id === id ? { ...a, closed: true } : a));
  };

  return (
    <AppContext.Provider value={{
      tourists,
      sosAlerts,
      language,
      setLanguage,
      addTourist,
      updateTourist,
      deleteTourist,
      addSOSAlert,
      acknowledgeAlert,
      closeAlert
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};