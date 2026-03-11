import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import ChatPage from './pages/ChatPage';

function ProtectedRoute({ children, requireOnboarding = true }) {
  const { isAuthenticated, loading, user } = useAuth();
  
  // Wait for user profile to load if authenticated
  if (loading || (isAuthenticated && !user)) return (
    <div className="min-h-screen bg-aurora-void flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-aurora-green border-t-transparent rounded-full animate-spin" />
    </div>
  );
  
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  
  // Force onboarding if required and incomplete
  if (requireOnboarding && user && !user.onboarding_complete) {
    return <Navigate to="/onboarding" replace />;
  }
  
  return children;
}

function AppRoutes() {
  const { isAuthenticated, user } = useAuth();
  
  // Determine dashboard redirect based on onboarding status
  const homeRedirect = isAuthenticated 
    ? (user?.onboarding_complete ? "/dashboard" : "/onboarding") 
    : "/login";
  
  return (
    <div className="min-h-screen bg-aurora-void">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={isAuthenticated ? <Navigate to={homeRedirect} replace /> : <LoginPage />} />
        <Route path="/register" element={isAuthenticated ? <Navigate to={homeRedirect} replace /> : <RegisterPage />} />
        
        {/* Onboarding doesn't require onboarding to be complete */}
        <Route path="/onboarding" element={
          <ProtectedRoute requireOnboarding={false}>
            {user?.onboarding_complete ? <Navigate to="/dashboard" replace /> : <OnboardingPage />}
          </ProtectedRoute>
        } />
        
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/chat" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
