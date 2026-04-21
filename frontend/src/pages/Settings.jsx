import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { User, Palette, Cpu, Bell, Shield, Trash2 } from 'lucide-react';

export default function Settings() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john.doe@lumina.ai',
    password: '',
    height: user?.height || 182,
    weight: user?.weight || 78.5,
    fitnessGoal: 'Muscle Hypertrophy',
    unitSystem: 'Metric'
  });

  const [theme, setTheme] = useState('light');
  const [coachStyle, setCoachStyle] = useState('Motivational');
  const [alerts, setAlerts] = useState({ workoutReminders: true, aiInsights: true, achievements: false });
  const [aiVerbosity, setAiVerbosity] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('lumina_theme') || 'light';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('lumina_theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleUpgrade = () => {
    navigate('/pricing');
  };

  const handleNotificationTest = () => {
    alert("🔔 Notification system synced! You'll receive real-time biometric alerts.");
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await api.put('/auth/profile', form);
      updateUser(res.data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) {}
    setSaving(false);
  };

  return (
    <div className="max-w-4xl space-y-6 animate-slide-up">
      <h1 className="text-2xl font-bold text-primary font-display">Settings</h1>

      <div className="grid grid-cols-2 gap-5">
        {/* Account Settings */}
        <div className="card">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center">
              <User size={16} className="text-accent" />
            </div>
            <h2 className="font-bold text-primary font-display">Account Settings</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Full Name</label>
              <input className="input-field" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Email Address</label>
              <input type="email" className="input-field" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
          <div className="mb-5">
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">New Password</label>
            <input type="password" className="input-field" placeholder="••••••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          </div>
          <button onClick={handleSave} disabled={saving}
            className="btn-primary w-full flex items-center justify-center gap-2">
            {saving && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
            {saved ? '✓ Saved!' : 'Save Profile Changes'}
          </button>
        </div>

        {/* Appearance */}
        <div className="card">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center">
              <Palette size={16} className="text-accent" />
            </div>
            <div>
              <h2 className="font-bold text-primary font-display">Appearance</h2>
              <p className="text-xs text-text-muted">Customize your visual interface experience. Lumina Analytics adapts to your environment.</p>
            </div>
          </div>
          <div className="space-y-2">
            {[
              { id: 'light', label: 'Luminous Light', icon: '☀️' },
              { id: 'dark', label: 'Midnight Analytics', icon: '🌙' },
            ].map(({ id, label, icon }) => (
              <button key={id} onClick={() => toggleTheme(id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all ${theme === id ? 'border-primary bg-primary/5' : 'border-gray-100 hover:border-primary/20'}`}>
                <div className="flex items-center gap-3">
                  <span>{icon}</span>
                  <span className={`text-sm font-medium ${theme === id ? 'text-primary' : 'text-text-muted'}`}>{label}</span>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 ${theme === id ? 'border-primary bg-primary' : 'border-gray-200'} flex items-center justify-center`}>
                  {theme === id && <div className="w-2 h-2 bg-white rounded-full" />}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Biometric Configuration */}
      <div className="card">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center">
            <span className="text-accent text-sm">⬛</span>
          </div>
          <h2 className="font-bold text-primary font-display">Biometric Configuration</h2>
        </div>
        <div className="grid grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Unit System</label>
            <div className="flex">
              {['Metric', 'Imperial'].map(u => (
                <button key={u} onClick={() => setForm({ ...form, unitSystem: u })}
                  className={`flex-1 py-2 text-xs font-semibold border transition-all first:rounded-l-xl last:rounded-r-xl
                    ${form.unitSystem === u ? 'bg-primary text-white border-primary' : 'bg-white text-text-muted border-gray-100 hover:border-primary/30'}`}>
                  {u}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Height (CM)</label>
            <input type="number" className="input-field" value={form.height} onChange={e => setForm({ ...form, height: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Weight (KG)</label>
            <input type="number" className="input-field" value={form.weight} onChange={e => setForm({ ...form, weight: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Fitness Goal</label>
            <select className="input-field" value={form.fitnessGoal} onChange={e => setForm({ ...form, fitnessGoal: e.target.value })}>
              {['Muscle Hypertrophy', 'Fat Loss', 'Endurance', 'Recovery', 'Athletic Performance'].map(g => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* AI Coach */}
        <div className="card">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center">
              <Cpu size={16} className="text-accent" />
            </div>
            <h2 className="font-bold text-primary font-display">AI Coach Personalization</h2>
          </div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm font-semibold text-primary">AI Verbosity</div>
              <div className="text-xs text-text-muted">Control how often the coach provides real-time feedback.</div>
            </div>
            <button onClick={() => setAiVerbosity(!aiVerbosity)}
              className={`relative w-12 h-6 rounded-full transition-all ${aiVerbosity ? 'bg-accent' : 'bg-gray-200'}`}>
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${aiVerbosity ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
          <div className="mb-4">
            <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Coaching Style</div>
            <div className="flex gap-2">
              {['Motivational', 'Tactical'].map(s => (
                <button key={s} onClick={() => setCoachStyle(s)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${coachStyle === s ? 'border-primary text-primary bg-primary/5' : 'border-gray-100 text-text-muted hover:border-primary/20'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Injury-Prone Focus</div>
            <div className="flex gap-2 flex-wrap">
              {['Knees', 'Lower Back', '+ Add Area'].map((tag, i) => (
                <span key={tag} className={`badge text-xs px-3 py-1.5 ${i < 2 ? 'bg-red-50 text-red-500' : 'bg-surface text-text-muted cursor-pointer hover:bg-accent/10 hover:text-accent'}`}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="card">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center">
              <Bell size={16} className="text-accent" />
            </div>
            <h2 className="font-bold text-primary font-display">Alerts</h2>
          </div>
          <div className="space-y-4">
            {Object.entries(alerts).map(([key, val]) => {
              const labels = { workoutReminders: 'Workout Reminders', aiInsights: 'AI Insights', achievements: 'Achievement Alerts' };
              return (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-primary">{labels[key]}</span>
                  <button onClick={() => setAlerts(prev => ({ ...prev, [key]: !prev[key] }))}
                    className={`relative w-12 h-6 rounded-full transition-all ${val ? 'bg-accent' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${val ? 'left-7' : 'left-1'}`} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Privacy */}
      <div className="bg-primary rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 mb-4">
            <Shield size={18} className="text-accent" />
            <h2 className="font-bold font-display">Privacy & Data Management</h2>
          </div>
          <div className="flex gap-3">
            <button className="bg-white text-primary text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-all">
              Export Health Data
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all">
              Manage Syncing
            </button>
          </div>
        </div>
        <p className="text-sm text-white/70 mb-4">Your biometrics are encrypted end-to-end. Sync with your favorite wearable ecosystems to enhance the accuracy of GymTrack AI analytics.</p>
        <div className="flex gap-3">
          {['🍎 Apple Health Active', '⌚ Garmin Connected'].map(t => (
            <span key={t} className="text-xs bg-white/10 px-3 py-1.5 rounded-lg text-white/80">{t}</span>
          ))}
        </div>
      </div>

      {/* Deactivate */}
      <div className="flex items-center justify-between p-5 border border-red-100 rounded-2xl">
        <div>
          <div className="font-semibold text-primary">Deactivate Account</div>
          <div className="text-xs text-text-muted">Temporarily disable your profile and analytics visibility.</div>
        </div>
        <button className="border border-red-300 text-red-500 hover:bg-red-50 px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2">
          <Trash2 size={14} /> Request Deactivation
        </button>
      </div>
    </div>
  );
}
