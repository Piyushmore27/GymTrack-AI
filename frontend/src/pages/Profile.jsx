import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Edit2, Share2, Trophy, Sunrise, Rocket, Clock, Waves, Check } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [shared, setShared] = useState(false);

  const handleShare = () => {
    setShared(true);
    setTimeout(() => setShared(false), 3000);
  };

  const radarData = [
    { subject: 'STRENGTH', A: 94 }, { subject: 'CARDIO', A: 78 },
    { subject: 'ENDURANCE', A: 78 }, { subject: 'MOBILITY', A: 60 },
  ];

  const achievements = [
    { icon: Trophy, label: '100 Workouts', sub: 'Reached Oct 2023', color: 'text-yellow-500 bg-yellow-50', unlocked: true },
    { icon: Sunrise, label: 'Early Bird', sub: '30 sessions < 6am', color: 'text-blue-500 bg-blue-50', unlocked: true },
    { icon: Rocket, label: 'PR Crusher', sub: '5 PRs in one week', color: 'text-accent bg-accent/10', unlocked: true },
    { icon: Clock, label: 'Marathon Man', sub: 'Locked', color: 'text-gray-300 bg-gray-50', unlocked: false },
    { icon: Waves, label: 'Aqua Expert', sub: 'Locked', color: 'text-gray-300 bg-gray-50', unlocked: false },
  ];

  const xpPct = ((user?.xp || 14250) / 15000) * 100;

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Hero */}
      <div className="card">
        <div className="flex items-start gap-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-2xl overflow-hidden bg-primary flex items-center justify-center">
              <span className="text-white text-4xl font-bold font-display">
                {user?.name?.substring(0, 2).toUpperCase() || 'AW'}
              </span>
            </div>
            <div className="absolute -bottom-2 -right-2 bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg">
              LVL {user?.level || 24}
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-2xl font-bold text-primary font-display">{user?.name || 'Alex Williamson'}</h2>
              <span className="badge bg-primary text-white text-[10px] uppercase tracking-widest">Elite</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-orange-500 mb-4">
              <span>🔥</span>
              <span className="font-medium">{user?.streak || 18} Day Current Streak</span>
            </div>

            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-text-muted font-semibold uppercase tracking-wider">XP Progress</span>
                <span className="font-bold text-primary">{(user?.xp || 14250).toLocaleString()} / 15,000</span>
              </div>
              <div className="w-full bg-surface rounded-full h-2.5">
                <div className="bg-accent h-2.5 rounded-full transition-all duration-700" style={{ width: `${xpPct}%` }} />
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => navigate('/settings')}
              className="btn-outline text-sm flex items-center gap-2 py-2.5">
              <Edit2 size={14} /> Edit Profile
            </button>
            <button onClick={handleShare}
              className={`btn-primary text-sm flex items-center gap-2 py-2.5 transition-all ${shared ? 'bg-accent' : ''}`}>
              {shared ? <Check size={14} /> : <Share2 size={14} />}
              {shared ? 'Link Copied!' : 'Share Stats'}
            </button>
          </div>
        </div>
      </div>

      {/* Bio Stats */}
      <div className="grid grid-cols-5 gap-3">
        {[
          { label: 'Height', value: user?.height || 185, unit: 'cm' },
          { label: 'Weight', value: user?.weight || 88.4, unit: 'kg' },
          { label: 'Body Fat', value: user?.bodyFat || 12.4, unit: '%' },
          { label: 'Muscle Mass', value: user?.muscleMass || 42.1, unit: 'kg' },
          { label: 'Metabolic Age', value: user?.metabolicAge || 22, unit: 'yrs' },
        ].map(({ label, value, unit }) => (
          <div key={label} className="card text-center">
            <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">{label}</div>
            <div className="text-2xl font-bold text-primary font-display">{value}</div>
            <div className="text-xs text-text-muted">{unit}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Personal Bests */}
        <div className="col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-primary font-display">Personal Bests</h3>
            <button className="text-text-muted hover:text-primary">🏆</button>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Back Squat', value: user?.personalBests?.backSquat || 185, trend: '+5kg PR', sub: 'Last updated: 3 days ago', positive: true },
              { name: 'Bench Press', value: user?.personalBests?.benchPress || 142.5, trend: 'Stable', sub: 'Last updated: 1 week ago', positive: false },
              { name: 'Deadlift', value: user?.personalBests?.deadlift || 220, trend: '+10kg PR', sub: 'Last updated: 2 days ago', positive: true },
            ].map(({ name, value, trend, sub, positive }) => (
              <div key={name} className="flex items-center gap-4 p-3 bg-surface dark:bg-white/5 rounded-xl hover:bg-green-50 dark:hover:bg-white/10 transition-colors border border-transparent dark:border-white/5">
                <div className="w-9 h-9 bg-primary/10 dark:bg-accent/20 rounded-xl flex items-center justify-center text-primary dark:text-accent text-sm">💪</div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-primary">{name}</div>
                  <div className="text-xs text-text-muted">{sub}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-primary text-lg font-display">{value}<span className="text-sm font-normal ml-1">kg</span></div>
                  <div className={`text-xs font-semibold ${positive ? 'text-accent' : 'text-text-muted'}`}>{trend}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Matrix */}
        <div className="card">
          <h3 className="font-bold text-primary text-sm mb-3">Performance Matrix</h3>
          <ResponsiveContainer width="100%" height={180}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e8f2ee" className="dark:opacity-10" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: '#8aaba0' }} className="dark:!fill-white/80" />
              <Radar dataKey="A" stroke="#0D3B2E" fill="#0D3B2E" fillOpacity={0.2} strokeWidth={2} className="dark:!stroke-accent dark:!fill-accent" />
            </RadarChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            <div className="flex justify-between text-xs">
              <span className="text-text-muted">Strength Score</span>
              <span className="font-bold text-primary">94 / 100</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-muted">Endurance</span>
              <span className="font-bold text-primary">78 / 100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-bold text-primary font-display">Achievement Gallery</h3>
            <p className="text-xs text-text-muted">You've unlocked 3 new badges this month</p>
          </div>
          <button className="text-accent text-xs font-semibold hover:underline">View All Achievements</button>
        </div>
        <div className="flex gap-4">
          {achievements.map(({ icon: Icon, label, sub, color, unlocked }) => (
            <div key={label} className={`flex flex-col items-center gap-2 ${!unlocked ? 'opacity-40' : ''}`}>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${color}`}>
                {unlocked ? <Icon size={28} /> : (
                  <div className="flex flex-col items-center">
                    <Icon size={20} />
                    <span className="text-[9px] mt-1 font-bold text-gray-400">UNLOCK</span>
                  </div>
                )}
              </div>
              <div className="text-center">
                <div className="text-xs font-semibold text-primary">{label}</div>
                <div className="text-[10px] text-text-muted">{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Elite Status Toast */}
      <div className="fixed bottom-6 left-64 ml-6 bg-white dark:bg-[#0D3B2E] rounded-2xl shadow-xl border border-green-50 dark:border-white/10 p-4 w-64 ring-1 ring-black/5 dark:ring-white/5">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-8 h-8 bg-accent/20 rounded-xl flex items-center justify-center text-accent text-base">◈</span>
          <div className="font-semibold text-primary text-sm">Elite Status</div>
        </div>
        <p className="text-xs text-text-muted mb-2">You're in the top 2% of athletes this month. Keep pushing!</p>
        <div className="w-full bg-surface rounded-full h-1.5">
          <div className="bg-accent h-1.5 rounded-full" style={{ width: '92%' }} />
        </div>
      </div>
    </div>
  );
}
