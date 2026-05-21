import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Zap, Clock, Heart, TrendingUp, Activity, BarChart2, Flame } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPulse, setShowPulse] = useState(false);
  const [pulseData, setPulseData] = useState({ sleep: 7, energy: 5, soreness: 2 });

  useEffect(() => {
    api.get('/analytics/dashboard').then(r => {
      setData(r.data);
      // Show pulse if no session today and not already checked in this browser session
      if (!r.data.todaySession && !sessionStorage.getItem('pulse_checked')) {
        setShowPulse(true);
      }
    }).finally(() => setLoading(false));
  }, []);

  const submitPulse = async () => {
    try {
      await api.post('/analytics/pulse', pulseData);
      sessionStorage.setItem('pulse_checked', 'true');
      setShowPulse(false);
      // Refresh dashboard to show "Readiness"
      api.get('/analytics/dashboard').then(r => setData(r.data));
    } catch (err) {
      setShowPulse(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
    </div>
  );

  const stats = [
    { label: 'Calories Burned', value: data?.caloriesBurned?.toLocaleString() || '1,240', icon: Zap, color: 'text-yellow-500' },
    { label: 'Duration', value: `${data?.duration || 45} min`, sub: '+12% vs last week', icon: Clock, color: 'text-blue-500' },
    { label: 'Heart Rate', value: data?.heartRate || 132, sub: 'Zone 3', icon: Heart, color: 'text-red-500' },
    { label: 'Performance', value: `${data?.performance || 88}/100`, sub: 'Optimal level', icon: TrendingUp, color: 'text-accent' },
    { label: 'Recovery', value: `${data?.recovery || 72}%`, icon: Activity, color: 'text-purple-500' },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary dark:text-white font-display">Dashboard</h1>
          <p className="text-text-muted text-sm mt-0.5">
            Ready for your morning session? 💪
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => navigate('/history')} className="btn-outline text-sm py-2">History</button>
          <button onClick={() => navigate('/workouts')} className="btn-primary text-sm py-2">Start Workout</button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-5 gap-4">
        {stats.map(({ label, value, sub, icon: Icon, color }) => (
          <div key={label} className="card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">{label}</span>
              <Icon size={14} className={color} />
            </div>
            <div className="text-2xl font-bold text-primary dark:text-white font-display">{value}</div>
            {sub && <div className="text-xs text-text-muted mt-1">{sub}</div>}
          </div>
        ))}
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Workout Intensity */}
        <div className="card">
          <h3 className="font-semibold text-primary text-sm mb-4">Workout Intensity</h3>
          <div className="flex flex-col items-center">
            <div className="relative w-32 h-32 mb-4">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e8f2ee" strokeWidth="8" className="dark:stroke-white/5" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="#0D3B2E" strokeWidth="8"
                  className="circle-progress dark:stroke-accent" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-primary dark:text-white font-display">{data?.workoutIntensity || 72}%</span>
                <span className="text-[10px] font-semibold text-text-muted uppercase">Hard Core</span>
              </div>
            </div>
            <p className="text-xs text-text-muted text-center">You are pushing 15% harder than your average session today.</p>
          </div>
        </div>

        {/* Fitness Breakdown */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-primary text-sm">Fitness Breakdown</h3>
            <div className="flex gap-3 text-[10px] text-text-muted">
              <span className="flex items-center gap-1"><span className="w-2 h-2 bg-primary rounded-full inline-block"/>Strength</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 bg-accent rounded-full inline-block"/>Cardio</span>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Strength Focus', value: data?.fitnessBreakdown?.strength || 45.2, color: 'bg-primary' },
              { label: 'Cardio Flow', value: data?.fitnessBreakdown?.cardio || 32.8, color: 'bg-accent' },
              { label: 'Endurance', value: data?.fitnessBreakdown?.endurance || 22.0, color: 'bg-blue-300' },
            ].map(({ label, value, color }) => (
              <div key={label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-text-muted font-medium uppercase tracking-wide text-[10px]">{label}</span>
                  <span className="text-primary dark:text-white font-semibold">{value}%</span>
                </div>
                <div className="w-full bg-surface rounded-full h-2">
                  <div className={`${color} h-2 rounded-full transition-all duration-700`} style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Streak */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-primary text-sm">Activity</h3>
            <span className="badge bg-accent/10 text-accent">{data?.streak || 22} Day Streak</span>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-4">
            {Array.from({ length: 28 }, (_, i) => (
              <div key={i} className={`h-6 rounded-sm ${i > 10 ? (Math.random() > 0.3 ? 'bg-primary' : 'bg-primary/30') : 'bg-surface'}`} />
            ))}
          </div>
          <p className="text-xs text-text-muted italic">"Success is the sum of small efforts repeated day in and day out."</p>
        </div>
      </div>

      {/* Caloric Expenditure Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-semibold text-primary dark:text-white font-display">Caloric Expenditure</h3>
            <p className="text-xs text-text-muted mt-0.5">Real-time metabolic tracking (Daily)</p>
          </div>
          <div className="flex gap-6 text-sm">
            <div className="text-right">
              <div className="text-xs text-text-muted uppercase tracking-wider">Avg Daily</div>
              <div className="font-bold text-primary dark:text-white">2,450 kcal</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-text-muted uppercase tracking-wider">Peak</div>
              <div className="font-bold text-primary dark:text-white">3,120 kcal</div>
            </div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={data?.weeklyCalories || [
            { day: 'Mon', value: 1800 }, { day: 'Tue', value: 2100 }, { day: 'Wed', value: 2450 },
            { day: 'Thu', value: 3120 }, { day: 'Fri', value: 2800 }, { day: 'Sat', value: 2600 }, { day: 'Sun', value: 2450 }
          ]}>
            <defs>
              <linearGradient id="calorieGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0D3B2E" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#0D3B2E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#8aaba0' }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip contentStyle={{ background: '#0D3B2E', border: 'none', borderRadius: 8, color: '#fff', fontSize: 12 }}
              formatter={(v) => [`${v.toLocaleString()} kcal`]} />
            <Area type="monotone" dataKey="value" stroke="#0D3B2E" strokeWidth={2.5} fill="url(#calorieGrad)" dot={false}
              activeDot={{ fill: '#00C896', r: 5 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* AI Insights */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 grid grid-cols-2 gap-4">
          {(data?.insights || [
            { type: 'goal', title: 'Weight goal reached in 14 days at current intensity.', detail: 'Based on your last 7 active sessions and current caloric deficit.' },
            { type: 'recovery', title: 'Early sleep recommended tonight. HRV is slightly low.', detail: 'A 20-minute stretching session will improve muscle elasticity.' }
          ]).map((insight, i) => (
            <div key={i} className="card bg-accent/5 border-accent/20">
              <div className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2">
                {insight.type === 'goal' ? '🚀 Goal Progress' : '🌙 Recovery Advice'}
              </div>
              <p className="text-sm font-bold leading-snug mb-2 text-primary">{insight.title}</p>
              <p className="text-xs text-text-muted leading-relaxed">{insight.detail}</p>
            </div>
          ))}
        </div>

        {/* Burned Equivalents */}
        <div className="card">
          <h3 className="font-semibold text-primary dark:text-white text-sm mb-4">Burned Equivalents</h3>
          <div className="space-y-3">
            {[
              { icon: '🥗', label: '3 bowls of salad', sub: 'Metabolic Value' },
              { icon: '🥚', label: '6 large protein eggs', sub: 'Metabolic Value' },
              { icon: '🍦', label: '2.5 scoops of gelato', sub: 'Metabolic Value' },
            ].map(({ icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface transition-colors">
                <span className="text-xl">{icon}</span>
                <div>
                  <div className="text-xs font-semibold text-primary dark:text-white">{label}</div>
                  <div className="text-[10px] text-text-muted uppercase tracking-wider">{sub}</div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 border border-primary/20 text-primary text-xs font-semibold py-2 rounded-xl hover:bg-surface transition-colors">
            LOG YOUR MEAL
          </button>
        </div>
      </div>
      {/* Quick Sync Floating Card */}
      {!sessionStorage.getItem('sync_done') && (
        <div className={`fixed bottom-8 right-8 z-50 transition-all duration-500 ease-in-out ${showPulse ? 'w-[400px] h-auto' : 'w-48 h-16'}`}>
          {!showPulse ? (
            <button 
              onClick={() => setShowPulse(true)}
              className="w-full h-full bg-primary text-white rounded-2xl shadow-2xl flex items-center justify-between px-4 hover:scale-105 transition-transform border border-accent/20 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center animate-pulse">
                  <Activity size={16} className="text-accent" />
                </div>
                <span className="text-xs font-bold font-display uppercase tracking-wider">Sync Biology</span>
              </div>
              <Zap size={14} className="text-accent group-hover:rotate-12 transition-transform" />
            </button>
          ) : (
            <div className="bg-white/80 backdrop-blur-2xl rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(13,59,46,0.15)] border border-green-50 animate-slide-up overflow-y-auto max-h-[85vh]">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-bold text-primary dark:text-primary font-display">Daily Intelligence</h2>
                  <p className="text-[10px] text-text-muted uppercase font-bold tracking-widest mt-1">Syncing biological data...</p>
                </div>
                <button onClick={() => setShowPulse(false)} className="text-text-muted hover:text-primary">✕</button>
              </div>

              <div className="space-y-5">
                {/* Diet Section */}
                <div>
                  <label className="text-[10px] font-bold text-primary uppercase tracking-widest block mb-2">Nutrition Log</label>
                  <textarea 
                    placeholder="Woke up with black coffee, lunch was grilled chicken and quinoa..."
                    className="w-full bg-surface border border-green-50 rounded-xl p-3 text-xs focus:ring-1 focus:ring-accent outline-none min-h-[60px]"
                    onChange={e => setPulseData({...pulseData, diet: e.target.value})}
                  />
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[10px] text-text-muted">Protein Intake:</span>
                    <input type="number" placeholder="0" className="w-16 bg-surface border border-green-50 rounded-lg px-2 py-1 text-xs outline-none" 
                      onChange={e => setPulseData({...pulseData, protein: e.target.value})}/>
                    <span className="text-[10px] text-text-muted">grams</span>
                  </div>
                </div>

                {/* Gym Section */}
                <div>
                  <label className="text-[10px] font-bold text-primary uppercase tracking-widest block mb-2">Session Intensity</label>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="bg-surface p-3 rounded-xl border border-green-50">
                      <div className="text-[9px] text-text-muted mb-1">Gym Time</div>
                      <input type="number" placeholder="Min" className="w-full bg-transparent text-sm font-bold text-primary outline-none" 
                        onChange={e => setPulseData({...pulseData, gymTime: e.target.value})}/>
                    </div>
                    <div className="bg-surface p-3 rounded-xl border border-green-50">
                      <div className="text-[9px] text-text-muted mb-1">Cardio</div>
                      <input type="number" placeholder="Min" className="w-full bg-transparent text-sm font-bold text-primary outline-none" 
                        onChange={e => setPulseData({...pulseData, cardio: e.target.value})}/>
                    </div>
                  </div>
                  
                  <div className="flex gap-1.5 flex-wrap">
                    {['Chest', 'Back', 'Legs', 'Shoulders', 'Biceps', 'Triceps'].map(muscle => (
                      <button 
                        key={muscle}
                        onClick={() => {
                          const current = pulseData.muscles || [];
                          const updated = current.includes(muscle) ? current.filter(m => m !== muscle) : [...current, muscle];
                          setPulseData({...pulseData, muscles: updated});
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all ${pulseData.muscles?.includes(muscle) ? 'bg-primary text-white border-primary' : 'bg-surface text-text-muted border-green-50'}`}
                      >
                        {muscle}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sleep/Energy (Pulse Data) */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-primary/5 p-3 rounded-xl border border-primary/10">
                    <div className="text-[9px] text-primary font-bold mb-1">Sleep (Hrs)</div>
                    <input type="range" min="3" max="12" step="0.5" className="w-full accent-accent" 
                      onChange={e => setPulseData({...pulseData, sleep: e.target.value})}/>
                  </div>
                  <div className="bg-accent/5 p-3 rounded-xl border border-accent/10">
                    <div className="text-[9px] text-accent font-bold mb-1">Energy Log</div>
                    <input type="range" min="1" max="10" className="w-full accent-primary" 
                      onChange={e => setPulseData({...pulseData, energy: e.target.value})}/>
                  </div>
                </div>

                <button onClick={() => {
                  sessionStorage.setItem('sync_done', 'true');
                  submitPulse();
                }} className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-xs shadow-xl hover:bg-primary/95 hover:scale-[1.02] active:scale-[0.98] transition-all">
                  LOG BIOLOGICAL STATE
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
