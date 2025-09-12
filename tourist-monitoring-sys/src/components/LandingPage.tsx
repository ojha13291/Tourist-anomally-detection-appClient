import React, { useState } from 'react';
import { Shield, Stethoscope, Users, User } from 'lucide-react';
import PoliceLogin from './auth/PoliceLogin';
import DoctorLogin from './auth/DoctorLogin';
import AuthorityLogin from './auth/AuthorityLogin';
import TouristLogin from './auth/TouristLogin';
import { useApp } from '../context/AppContext';

// Define the possible views the landing page can show
type View = 'main' | 'police' | 'doctor' | 'authority' | 'tourist';

const LandingPage: React.FC = () => {
  // State to manage which login form is visible
  const [view, setView] = useState<View>('main');
  const { error } = useApp();

  const renderContent = () => {
    switch (view) {
      case 'police':
        return <PoliceLogin onBack={() => setView('main')} />;
      case 'doctor':
        return <DoctorLogin onBack={() => setView('main')} />;
      case 'authority':
        return <AuthorityLogin onBack={() => setView('main')} />;
      case 'tourist':
        // Assuming TouristLogin is not for the dashboard, but keeping for completeness
        return <TouristLogin onBack={() => setView('main')} />;
      case 'main':
      default:
        return (
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Smart Tourist Monitoring</h1>
            <p className="text-lg md:text-xl text-slate-400 mb-8">
              Select your role to access the system.
            </p>
            {error && <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-md mb-6">{error}</div>}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <LoginCard
                icon={<Shield size={40} />}
                title="Police / Law Enforcement"
                description="Access real-time tracking and emergency alerts."
                onClick={() => setView('police')}
              />
              <LoginCard
                icon={<Stethoscope size={40} />}
                title="Medical Personnel"
                description="View medical histories and respond to health alerts."
                onClick={() => setView('doctor')}
              />
              <LoginCard
                icon={<Users size={40} />}
                title="Tourism Authority"
                description="Oversee tourist activity and system analytics."
                onClick={() => setView('authority')}
              />
              <LoginCard
                icon={<User size={40} />}
                title="Tourist Portal"
                description="Access your personal journey and safety information."
                onClick={() => setView('tourist')}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto">
        {renderContent()}
      </div>
    </div>
  );
};

interface LoginCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

const LoginCard: React.FC<LoginCardProps> = ({ icon, title, description, onClick }) => (
  <button
    onClick={onClick}
    className="bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700 rounded-lg p-8 text-center transition-all duration-300 transform hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    <div className="flex justify-center items-center mb-6 text-blue-400">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <p className="text-slate-400">{description}</p>
  </button>
);

export default LandingPage;
