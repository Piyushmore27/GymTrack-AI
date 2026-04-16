import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, Eye, EyeOff, Fingerprint } from 'lucide-react';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl p-10 border border-green-50 animate-slide-up">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
              <Zap size={24} className="text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-primary font-display">GymTrack AI</h2>
            <p className="text-text-muted text-sm mt-1">Initiate Access</p>
            <p className="text-xs text-text-muted">Secure biometric identification required</p>
          </div>

          {error && (
            <div className="mb-5 bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-xl text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-accent uppercase tracking-wider mb-2">Operator Email</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted text-sm">@</span>
                <input type="email" className="input-field pl-8" placeholder="name@agency.com"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-accent uppercase tracking-wider mb-2">Security Key</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted">🗝</span>
                <input type={showPass ? 'text' : 'password'} className="input-field pl-9 pr-10" placeholder="••••••••••••"
                  value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary"
                  onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl font-semibold hover:bg-primary-light transition-all disabled:opacity-60 flex items-center justify-center gap-2 mt-2">
              {loading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {loading ? 'Authenticating...' : 'Authenticate Session ›'}
            </button>

            <button type="button"
              className="w-full bg-gray-50 hover:bg-gray-100 text-primary py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all border border-gray-100">
              <Fingerprint size={18} className="text-accent" />
              Biometric Login
            </button>

            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-xs text-text-muted uppercase tracking-wider">External Verification</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button type="button"
                className="flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium text-primary border border-gray-100 transition-all">
                <span className="text-base">🔵</span> Google
              </button>
              <button type="button"
                className="flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium text-primary border border-gray-100 transition-all">
                <span className="text-base">🍎</span> Apple
              </button>
            </div>

            <p className="text-center text-sm text-text-muted pt-2">
              New Athlete?{' '}
              <Link to="/signup" className="text-accent font-bold hover:underline">Join the Mission</Link>
            </p>
          </form>
        </div>

        <div className="flex justify-between text-xs text-text-muted mt-6 px-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="uppercase tracking-wider">System Status: Operational</span>
          </div>
          <span className="uppercase tracking-wider">Encryption: AES-256-GCM</span>
        </div>
      </div>
    </div>
  );
}
