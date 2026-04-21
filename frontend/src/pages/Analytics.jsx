import { useState, useEffect } from 'react';
import api from '../utils/api';
import { Download, Calendar, Zap, BarChart2, RefreshCw, AlertTriangle, Moon, Sun } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ScatterChart, Scatter, ZAxis
} from 'recharts';

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState('6M');
  const [showSecondary, setShowSecondary] = useState(false);

  useEffect(() => {
    api.get('/analytics/performance').then(r => setData(r.data)).finally(() => setLoading(false));
  }, []);

  const exportData = () => {
    if (!chartData || chartData.length === 0) return;
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Month,Strength,Cardio\n"
      + chartData.map(e => `${e.month},${e.strength},${e.cardio}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "gymtrack_analytics.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
    </div>
  );

  const fullData = data?.strengthTrend?.map((item, i) => ({
    month: item.month,
    strength: item.value,
    cardio: data.cardioTrend[i]?.value || 0
  })) || [];

  const chartData = showSecondary 
    ? fullData.slice(0, 3).map(d => ({ ...d, month: d.month + ' (P)' })) // Simulate previous range
    : fullData;

  const radarData = [
    { subject: 'POWER', A: data?.fitnessBalance?.power || 90 },
    { subject: 'AGILITY', A: data?.fitnessBalance?.agility || 65 },
    { subject: 'STRENGTH', A: data?.fitnessBalance?.strength || 85 },
    { subject: 'ENDURANCE', A: data?.fitnessBalance?.endurance || 78 },
    { subject: 'FLEXIBILITY', A: data?.fitnessBalance?.flexibility || 50 },
  ];

  const scatterData = [
    { x: 6, y: 40 }, { x: 7, y: 55 }, { x: 7.5, y: 65 },
    { x: 8, y: 70 }, { x: 5, y: 30 }, { x: 9, y: 80 }, { x: 6.5, y: 50 }
  ];

  const heatmap = Array.from({ length: 5 }, (_, row) =>
    ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => ({
      day, intensity: Math.random()
    }))
  );

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary font-display">Performance Analytics</h1>
          <p className="text-text-muted text-sm mt-0.5">
            Deep dive into your physiological trends and training efficiency. Your biological data, decoded for peak performance.
          </p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowSecondary(!showSecondary)}
            className={`btn-outline text-sm flex items-center gap-2 py-2 ${showSecondary ? 'bg-primary/10 border-primary' : ''}`}>
            <Calendar size={14} /> {showSecondary ? 'Previous 6 Months' : 'Last 6 Months'}
          </button>
          <button onClick={exportData} className="btn-primary text-sm flex items-center gap-2 py-2">
            <Download size={14} /> Export Data
          </button>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Efficiency', value: data?.efficiency || 642, unit: 'kcal/hr', sub: 'Calories/Hour Avg', icon: Zap },
          { label: 'Power Output', value: data?.powerOutput || 285, unit: 'Watts', sub: 'Avg Power per Session', icon: BarChart2 },
          { label: 'Physiological', value: data?.metabolicAge || 24, unit: 'Years', sub: 'Metabolic Age (-2 actual)', icon: RefreshCw },
        ].map(({ label, value, unit, sub, icon: Icon }) => (
          <div key={label} className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold text-text-muted uppercase tracking-widest">{label}</span>
              <Icon size={14} className="text-text-muted" />
            </div>
            <div className="flex items-end gap-1">
              <span className="text-3xl font-bold text-primary font-display">{value}</span>
              <span className="text-sm text-text-muted mb-1">{unit}</span>
            </div>
            <div className="text-xs text-text-muted">{sub}</div>
          </div>
        ))}
      </div>

      {/* Main Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-bold text-primary font-display">Strength Volume vs. Cardio Intensity</h3>
            <p className="text-xs text-text-muted mt-0.5">6-Month Physiological Trend Analysis</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-primary inline-block rounded" /> Strength Vol</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-accent inline-block rounded" /> Cardio Int</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData}>
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8aaba0' }} axisLine={false} tickLine={false} className="dark:!fill-white/60" />
            <YAxis hide />
            <Tooltip contentStyle={{ background: '#0D3B2E', border: 'none', borderRadius: 8, color: '#fff', fontSize: 12 }} />
            <Line type="monotoneX" dataKey="strength" stroke="#0D3B2E" strokeWidth={3} dot={false} activeDot={{ r: 5, fill: '#0D3B2E' }} className="dark:!stroke-accent" />
            <Line type="monotoneX" dataKey="cardio" stroke="#00C896" strokeWidth={3} dot={false} activeDot={{ r: 5, fill: '#00C896' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Biometric Correlation Matrix */}
      <div>
        <h3 className="font-bold text-primary font-display mb-4">Biometric Correlation Matrix</h3>
        <div className="grid grid-cols-3 gap-4">
          {/* Radar */}
          <div className="card">
            <h4 className="text-xs font-semibold text-text-muted mb-3">Holistic Fitness Balance</h4>
            <ResponsiveContainer width="100%" height={180}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e8f2ee" className="dark:opacity-10" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: '#8aaba0' }} className="dark:!fill-white/60" />
                <Radar dataKey="A" stroke="#0D3B2E" fill="#0D3B2E" fillOpacity={0.2} strokeWidth={2} className="dark:!stroke-accent dark:!fill-accent" />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Scatter */}
          <div className="card">
            <h4 className="text-xs font-semibold text-text-muted mb-3">Sleep Quality vs. Workout Intensity</h4>
            <ResponsiveContainer width="100%" height={180}>
              <ScatterChart>
                <XAxis dataKey="x" name="Sleep (hrs)" tick={{ fontSize: 10, fill: '#8aaba0' }} axisLine={false} tickLine={false} label={{ value: 'SLEEP (HRS)', position: 'insideBottom', offset: -2, fontSize: 9, fill: '#8aaba0' }} />
                <YAxis dataKey="y" name="Intensity" tick={{ fontSize: 10, fill: '#8aaba0' }} axisLine={false} tickLine={false}
                  label={{ value: 'INTENSITY', angle: -90, position: 'insideLeft', fontSize: 9, fill: '#8aaba0' }} />
                <ZAxis range={[40, 80]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ background: '#0D3B2E', border: 'none', borderRadius: 8, color: '#fff', fontSize: 11 }} />
                <Scatter data={scatterData} fill="#0D3B2E" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          {/* Heatmap */}
          <div className="card">
            <h4 className="text-xs font-semibold text-text-muted mb-3">Muscle Group Intensity Heatmap</h4>
            <div className="space-y-1">
              {heatmap.map((row, ri) => (
                <div key={ri} className="grid grid-cols-7 gap-1">
                  {row.map(({ day, intensity }, ci) => (
                    <div key={ci} title={day}
                      className="h-7 rounded"
                      style={{ background: `rgba(13,59,46,${0.15 + intensity * 0.85})` }}
                    />
                  ))}
                </div>
              ))}
              <div className="grid grid-cols-7 gap-1 mt-1">
                {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(d => (
                  <div key={d} className="text-[8px] text-text-muted text-center">{d}</div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between mt-2 text-[9px] text-text-muted">
              <span>LOW</span>
              <div className="flex gap-0.5">
                {[0.1, 0.3, 0.5, 0.7, 0.9].map(o => (
                  <div key={o} className="w-5 h-2 rounded" style={{ background: `rgba(13,59,46,${o})` }} />
                ))}
              </div>
              <span>PEAK</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Predictive Trends */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-accent">🧠</span>
          <h3 className="font-bold text-primary font-display">AI-Driven Predictive Trends</h3>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {/* PRs */}
          <div className="card">
            <h4 className="text-[10px] font-semibold text-text-muted uppercase tracking-widest mb-4">Predicted 1RM Projections</h4>
            <div className="space-y-4">
              {[
                { name: 'Squat', value: data?.predictedPRs?.squat?.current || 185, trend: '+4.2%', pct: 80 },
                { name: 'Bench', value: data?.predictedPRs?.bench?.current || 120, trend: '+1.8%', pct: 55 },
                { name: 'Deadlift', value: data?.predictedPRs?.deadlift?.current || 210, trend: '+2.5%', pct: 90 },
              ].map(({ name, value, trend, pct }) => (
                <div key={name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-semibold text-primary">{name}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-primary">{value}kg</span>
                      <span className="text-[10px] text-accent font-semibold">{trend}</span>
                    </div>
                  </div>
                  <div className="w-full bg-surface rounded-full h-1.5">
                    <div className="bg-accent h-1.5 rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Plateau Detection */}
          <div className="card border-accent/20 bg-accent/5">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle size={14} className="text-accent" />
              <span className="text-[10px] uppercase tracking-widest text-[#4a7a6a]">Plateau Detection</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-accent">→</span>
              <h4 className="font-bold text-base text-primary">{data?.plateauDetection?.exercise || 'Bench Press Stalling'}</h4>
            </div>
            <p className="text-xs text-text-muted mb-4">{data?.plateauDetection?.message || 'No progress detected in 21 days.'}</p>
            <div className="bg-white rounded-xl p-3 border border-accent/10 shadow-sm">
              <div className="text-[10px] uppercase tracking-widest text-accent font-bold mb-1.5">Suggested Strategy</div>
              <p className="text-xs text-primary leading-relaxed font-medium">{data?.plateauDetection?.strategy || 'Shift to eccentric-focused loading (80% 1RM) for 2 weeks to reset CNS response.'}</p>
            </div>
          </div>

          {/* Recovery Windows */}
          <div className="card">
            <h4 className="text-[10px] font-semibold text-text-muted uppercase tracking-widest mb-4">Optimal Recovery Windows</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-surface rounded-xl">
                <Sun size={16} className="text-yellow-500 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-primary">Peak Readiness</div>
                  <div className="text-xs text-accent font-medium">{data?.recoveryWindows?.peakReadiness || 'Tomorrow, 08:30 AM'}</div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-surface rounded-xl">
                <Zap size={16} className="text-accent mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-primary">Hard Training Window</div>
                  <div className="text-xs text-accent font-medium">{data?.recoveryWindows?.hardTraining || 'Thurs, 04:00 PM – 07:00 PM'}</div>
                </div>
              </div>
              <p className="text-xs text-text-muted italic leading-relaxed">
                "Your heart rate variability indicates a full neurological recovery state in 14 hours."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
