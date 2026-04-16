import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, Eye, EyeOff, Dumbbell, Flame, Activity, RefreshCw } from 'lucide-react';

const objectives = [
  { id: 'Build Muscle', icon: Dumbbell, label: 'Build Muscle' },
  { id: 'Fat Loss', icon: Flame, label: 'Fat Loss' },
  { id: 'Endurance', icon: Activity, label: 'Endurance' },
  { id: 'Recovery', icon: RefreshCw, label: 'Recovery' },
];

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', primaryObjective: 'Endurance' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="w-96 bg-primary flex flex-col justify-between p-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="absolute bg-accent rounded-full opacity-20"
              style={{ width: `${80 + i * 40}px`, height: `${80 + i * 40}px`, top: `${10 + i * 12}%`, left: `${-20 + i * 5}%` }} />
          ))}
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-16">
            <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center">
              <Zap size={18} className="text-accent" />
            </div>
            <span className="text-white font-bold font-display">The Kinetic Analyst</span>
          </div>
          <h1 className="text-5xl font-bold text-white leading-tight font-display mb-6">
            Elevate<br />your<br />performance.
          </h1>
          <p className="text-white/70 text-sm leading-relaxed">
            Join an elite tier of high-stakes athletes utilizing bio-metric precision and algorithmic training.
          </p>
        </div>
        <div className="relative z-10 bg-white/10 rounded-2xl p-5 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
              <span className="text-accent text-lg">◎</span>
            </div>
            <div>
              <div className="text-white/60 text-xs uppercase tracking-wider">Status</div>
              <div className="text-white font-semibold text-sm">Synchronized</div>
            </div>
          </div>
          <div className="flex justify-between text-xs text-white/50 mb-1">
            <span>NEURAL LOAD</span><span>84% OPTIMAL</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-1.5">
            <div className="bg-accent h-1.5 rounded-full" style={{ width: '84%' }} />
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 bg-white flex items-center justify-center px-12">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">1</div>
            <span className="text-xs font-semibold text-text-muted uppercase tracking-widest">Identity</span>
          </div>

          <h2 className="text-3xl font-bold text-primary font-display mb-1">Establish Connection</h2>
          <p className="text-text-muted text-sm mb-8">Initialize your profile to begin the kinetic integration.</p>

          {error && (
            <div className="mb-4 bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Operator Name</label>
              <input className="input-field" placeholder="e.g. Marcus Thorne" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Email</label>
              <input type="email" className="input-field" placeholder="m.thorne@kinetic.ai" value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Create Security Key</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} className="input-field pr-10" placeholder="••••••••••••"
                  value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary"
                  onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Select Primary Objective</label>
              <div className="grid grid-cols-4 gap-2">
                {objectives.map(({ id, icon: Icon, label }) => (
                  <button key={id} type="button"
                    onClick={() => setForm({ ...form, primaryObjective: id })}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all text-xs font-medium
                      ${form.primaryObjective === id ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 text-text-muted hover:border-primary/30'}`}>
                    <Icon size={18} />
                    <span className="text-center leading-tight">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl font-semibold hover:bg-primary-light transition-all disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : null}
              {loading ? 'Initializing...' : 'Join the Elite →'}
            </button>

            <p className="text-center text-sm text-text-muted">
              Already part of the network?{' '}
              <Link to="/login" className="text-accent font-semibold hover:underline">Authorize Access</Link>
            </p>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-50 flex justify-between text-xs text-text-muted">
            <span>© 2024 GYMTRACK AI • LUMINA SYSTEMS</span>
            <div className="flex gap-4">
              <span className="hover:text-primary cursor-pointer">Privacy Protocol</span>
              <span className="hover:text-primary cursor-pointer">Compliance</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
