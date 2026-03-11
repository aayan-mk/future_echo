import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-aurora-void/80 backdrop-blur-2xl border-b border-white/[0.04]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-aurora-green via-aurora-teal to-aurora-violet" />
              <span className="relative text-aurora-void font-display font-bold text-sm">FE</span>
            </div>
            <span className="font-display font-bold text-lg gradient-text hidden sm:block">FUTURE ECHO</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-aurora-muted hover:text-aurora-green transition-colors text-sm font-medium">Dashboard</Link>
                <Link to="/chat" className="text-aurora-muted hover:text-aurora-green transition-colors text-sm font-medium">Talk to Ada</Link>
                <div className="flex items-center gap-4">
                  <span className="text-aurora-violet/70 text-sm font-mono">{user?.name}</span>
                  <button onClick={handleLogout} className="text-aurora-muted/50 hover:text-aurora-danger transition-colors text-sm">Logout</button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-aurora-muted hover:text-aurora-green transition-colors text-sm font-medium">Login</Link>
                <Link to="/register" className="cyber-button !py-2 !px-5 !text-[10px]">Get Started</Link>
              </>
            )}
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-aurora-green">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="md:hidden pb-4 space-y-2">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block py-2 text-aurora-muted hover:text-aurora-green">Dashboard</Link>
                <Link to="/chat" onClick={() => setMobileOpen(false)} className="block py-2 text-aurora-muted hover:text-aurora-green">Talk to Ada</Link>
                <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="block py-2 text-aurora-muted/50 hover:text-aurora-danger">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)} className="block py-2 text-aurora-muted hover:text-aurora-green">Login</Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="block py-2 text-aurora-green">Get Started</Link>
              </>
            )}
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
