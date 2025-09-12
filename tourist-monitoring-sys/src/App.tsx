import { useApp } from './context/AppContext';
import { SocketProvider } from './context/SocketContext';
import DashboardLayout from './components/dashboards/DashboardLayout';
import LandingPage from './components/LandingPage';
import LoadingSpinner from './components/common/LoadingSpinner';

function App() {
  const { user, token, isLoading } = useApp();

  // Show a loading spinner while the app checks for a token in localStorage
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  // If a user is logged in (we have a token), render the secure dashboard
  // and wrap it with the SocketProvider.
  if (token && user) {
    return (
      <SocketProvider>
        <DashboardLayout user={user} />
      </SocketProvider>
    );
  }

  // Otherwise, show the public landing/login page.
  return <LandingPage />;
}

export default App;
