import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import api from '../services/api';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) return setError('Passwords do not match');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');

    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/register', { name: form.name, email: form.email, password: form.password });
      login(data.user, data.token);
      navigate('/onboarding');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 particle-bg pt-16">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,232,143,0.06), transparent 60%)' }} />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="glass-card p-8 w-full max-w-md relative">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,232,143,0.5), transparent)' }} />

        <h1 className="text-3xl font-display font-bold gradient-text text-center mb-2">Create Account</h1>
        <p className="text-aurora-muted/50 text-center text-sm mb-8">Begin your journey into the future</p>

        {error && (
          <div className="p-3 mb-4 bg-aurora-danger/10 border border-aurora-danger/20 rounded-xl text-aurora-danger text-sm text-center">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {[
            { label: 'Full Name', key: 'name', type: 'text', placeholder: 'John Doe' },
            { label: 'Email', key: 'email', type: 'email', placeholder: 'you@example.com' },
            { label: 'Password', key: 'password', type: 'password', placeholder: '••••••••' },
            { label: 'Confirm Password', key: 'confirmPassword', type: 'password', placeholder: '••••••••' },
          ].map((field) => (
            <div key={field.key}>
              <label className="block text-aurora-muted text-xs font-mono uppercase tracking-wider mb-2">{field.label}</label>
              <input type={field.type} value={form[field.key]}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                required className="cyber-input" placeholder={field.placeholder} />
            </div>
          ))}
          <button type="submit" disabled={loading}
            className="w-full cyber-button-solid disabled:opacity-50 text-center">
            {loading ? 'Creating...' : 'Register'}
          </button>
        </form>

        <p className="text-center text-aurora-muted/50 text-sm mt-6">
          Already have an account? <Link to="/login" className="text-aurora-green hover:text-aurora-teal">Login</Link>
        </p>
      </motion.div>
    </div>
  );
}
