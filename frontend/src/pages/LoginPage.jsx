import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import api from '../services/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/login', { email, password });
      login(data.user, data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 particle-bg pt-16">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(139,92,246,0.08), transparent 60%)' }} />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="glass-card p-8 w-full max-w-md relative">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent)' }} />
        
        <h1 className="text-3xl font-display font-bold gradient-text text-center mb-2">Welcome Back</h1>
        <p className="text-aurora-muted/50 text-center text-sm mb-8">Access your future simulation</p>

        {error && (
          <div className="p-3 mb-4 bg-aurora-danger/10 border border-aurora-danger/20 rounded-xl text-aurora-danger text-sm text-center">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-aurora-muted text-xs font-mono uppercase tracking-wider mb-2">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
              className="cyber-input" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-aurora-muted text-xs font-mono uppercase tracking-wider mb-2">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
              className="cyber-input" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={loading}
            className="w-full cyber-button-solid disabled:opacity-50 text-center">
            {loading ? 'Connecting...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-aurora-muted/50 text-sm mt-6">
          Don't have an account? <Link to="/register" className="text-aurora-green hover:text-aurora-teal">Register</Link>
        </p>
      </motion.div>
    </div>
  );
}
