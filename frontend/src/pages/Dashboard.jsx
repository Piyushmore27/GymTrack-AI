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

  useEffect(() => {
    api.get('/analytics/dashboard').then(r => setData(r.data)).finally(() => setLoading(false));
  }, []);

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
    </div>
  );
}
