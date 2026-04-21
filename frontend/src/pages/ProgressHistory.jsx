import { useEffect, useState } from 'react';
import api from '../utils/api';
import { TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export function Progress() {
  const [sessions, setSessions] = useState([]);
  useEffect(() => {
    api.get('/workouts/sessions/history').then(r => setSessions(r.data)).catch(() => {});
  }, []);

  const chartData = sessions.slice(0, 10).map((s, i) => ({
    session: i + 1, volume: s.volume || 0, calories: s.caloriesBurned || 0
  })).reverse();

  return (
    <div className="space-y-6 animate-slide-up">
      <h1 className="text-2xl font-bold text-primary dark:text-white font-display flex items-center gap-2">
        <TrendingUp size={24} className="text-accent" /> Progress
      </h1>
      <div className="card">
        <h3 className="font-bold text-primary dark:text-white font-display mb-4">Training Volume Over Sessions</h3>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <XAxis dataKey="session" tick={{ fontSize: 11, fill: '#8aaba0' }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: '#0D3B2E', border: 'none', borderRadius: 8, color: '#fff', fontSize: 12 }} />
              <Line type="monotone" dataKey="volume" stroke="#0D3B2E" strokeWidth={2.5} dot={{ fill: '#00C896', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex flex-col items-center justify-center h-40 text-text-muted">
            <TrendingUp size={32} className="mb-3 opacity-30" />
            <p className="text-sm">Complete workouts to see progress data</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function History() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('/workouts/sessions/history').then(r => setSessions(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="space-y-5 animate-slide-up">
      <h1 className="text-2xl font-bold text-primary dark:text-white font-display">Session History</h1>
      {sessions.length === 0 ? (
        <div className="card flex flex-col items-center justify-center h-48 text-text-muted">
          <p className="text-sm">No sessions logged yet. Complete a workout to get started!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map((s) => (
            <div key={s.id} className="card flex items-center gap-5 hover:border-accent/30 transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {s.workoutName?.substring(0, 2).toUpperCase() || 'WK'}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-primary dark:text-white text-sm">{s.workoutName}</div>
                <div className="text-xs text-text-muted">{new Date(s.date).toLocaleString()}</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-primary dark:text-white">{s.duration} min</div>
                <div className="text-xs text-text-muted">{s.caloriesBurned} kcal</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-accent">{s.volume?.toLocaleString()} kg</div>
                <div className="text-xs text-text-muted">{s.intensity}% intensity</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
