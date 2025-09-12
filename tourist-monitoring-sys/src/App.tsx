import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';
import LandingPage from './components/LandingPage';
import AuthorityLogin from './components/auth/AuthorityLogin';
import PoliceLogin from './components/auth/PoliceLogin';
import DoctorLogin from './components/auth/DoctorLogin';
import TouristLogin from './components/auth/TouristLogin';
import AuthorityDashboard from './components/dashboards/AuthorityDashboard';
import PoliceDashboard from './components/dashboards/PoliceDashboard';
import DoctorDashboard from './components/dashboards/DoctorDashboard';
import TouristDashboard from './components/dashboards/TouristDashboard';
import IoTMock from './components/IoTMock';
import LoadingSpinner from './components/common/LoadingSpinner';
import { SocketProvider } from './context/SocketContext';

type Page =
  | 'landing'
  | 'authority-login'
  | 'police-login'
  | 'doctor-login'
  | 'tourist-login'
  | 'authority-dashboard'
  | 'police-dashboard'
  | 'doctor-dashboard'
  | 'tourist-dashboard'
  | 'iot-mock';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [loading, setLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const navigateTo = async (page: Page, user?: any) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 300));
    setCurrentPage(page);
    if (user) setCurrentUser(user);
    setLoading(false);
  };

  const logout = () => {
    setCurrentUser(null);
    navigateTo('landing');
  };

  if (loading) return <LoadingSpinner />;

  return (
    <ThemeProvider>
      <AppProvider>
        <SocketProvider>
          <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 transition-colors duration-300">
            {currentPage === 'landing' && <LandingPage onNavigate={navigateTo} />}
            {currentPage === 'authority-login' && <AuthorityLogin onNavigate={navigateTo} onBack={() => navigateTo('landing')} />}
            {currentPage === 'police-login' && <PoliceLogin onNavigate={navigateTo} onBack={() => navigateTo('landing')} />}
            {currentPage === 'doctor-login' && <DoctorLogin onNavigate={navigateTo} onBack={() => navigateTo('landing')} />}
            {currentPage === 'tourist-login' && <TouristLogin onNavigate={navigateTo} onBack={() => navigateTo('landing')} />}
            {currentPage === 'authority-dashboard' && <AuthorityDashboard user={currentUser} onLogout={logout} />}
            {currentPage === 'police-dashboard' && <PoliceDashboard user={currentUser} onLogout={logout} />}
            {currentPage === 'doctor-dashboard' && <DoctorDashboard user={currentUser} onLogout={logout} />}
            {currentPage === 'tourist-dashboard' && <TouristDashboard user={currentUser} onLogout={logout} onNavigate={navigateTo} />}
            {currentPage === 'iot-mock' && <IoTMock onBack={() => navigateTo('tourist-dashboard')} />}
          </div>
        </SocketProvider>
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
