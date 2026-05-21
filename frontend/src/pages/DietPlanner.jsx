import { useState, useEffect } from 'react';
import api from '../utils/api';
import { BarChart2, Plus, Info, ExternalLink } from 'lucide-react';

export default function DietPlanner() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/diet/today').then(r => setData(r.data)).finally(() => setLoading(false));
  }, []);

  const addHydration = async () => {
    try {
      const res = await api.put('/diet/hydration', { amount: 0.25 });
      setData(prev => ({ ...prev, hydration: res.data.hydration }));
    } catch (e) {}
  };

  const logMeal = async (mealType) => {
    try {
      await api.post('/diet/log', { mealType });
      setData(prev => ({ ...prev, logged: { ...prev.logged, [mealType]: true } }));
    } catch (e) {}
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
    </div>
  );

  const hydrationPct = data ? Math.round((data.hydration?.current / data.hydration?.goal) * 100) : 68;

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold text-primary font-display">Diet Planner</h1>
        <p className="text-text-muted text-sm">Fueling your recovery for the next 24 hours.</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Macros + Calorie Balance */}
        <div className="col-span-2 grid grid-cols-2 gap-4">
          {/* Daily Macros */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-primary text-sm">Daily Macros</h3>
              <BarChart2 size={14} className="text-text-muted" />
            </div>
            <div className="flex items-end justify-center gap-6">
              {[
                { label: 'Protein', pct: data?.macros?.protein || 72, color: '#0D3B2E' },
                { label: 'Carbs', pct: data?.macros?.carbs || 62, color: '#00C896', large: true },
                { label: 'Fats', pct: data?.macros?.fats || 34, color: '#7dd3c8' },
              ].map(({ label, pct, color, large }) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <div className={`relative ${large ? 'w-20 h-20' : 'w-14 h-14'}`}>
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 60 60">
                      <circle cx="30" cy="30" r="25" fill="none" stroke="#e8f2ee" strokeWidth="6" className="dark:stroke-white/5" />
                      <circle cx="30" cy="30" r="25" fill="none" stroke={color} strokeWidth="6"
                        strokeDasharray={`${2 * Math.PI * 25 * pct / 100} 999`} strokeLinecap="round" className="dark:!stroke-accent" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className={`font-bold text-primary dark:text-white ${large ? 'text-base' : 'text-sm'}`}>{pct}%</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-text-muted uppercase tracking-wider">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Calorie Balance */}
          <div className="card bg-accent/5 border-accent/20">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-primary opacity-70 uppercase tracking-widest">Calorie Balance</h3>
              <span className="text-accent text-sm">⚡</span>
            </div>
            <div className="text-4xl font-bold font-display mb-1 text-primary">
              {(data?.caloriesConsumed && data?.caloriesBurned)
                ? (data.caloriesBurned - data.caloriesConsumed).toLocaleString()
                : '1,420'}
            </div>
            <p className="text-xs text-text-muted mb-5 font-medium">kcal remaining today</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { label: 'In', value: data?.caloriesConsumed || 840 },
                { label: 'Burned', value: data?.caloriesBurned || 2260 },
                { label: 'Net', value: -(data?.caloriesBurned - data?.caloriesConsumed || 1420) },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="text-[10px] text-text-muted uppercase font-bold tracking-tighter">{label}</div>
                  <div className="font-bold text-sm text-primary">{Math.abs(value).toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hydration */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-primary text-sm">Hydration</h3>
            <span className="text-accent text-sm font-semibold">
              {data?.hydration?.current || 2.4}L / {data?.hydration?.goal || 3.5}L
            </span>
          </div>
          <div className="flex justify-center mb-4">
            <div className="relative w-28 h-28">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e8f2ee" strokeWidth="8" className="dark:stroke-white/5" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="#00C896" strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 42 * hydrationPct / 100} 999`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-primary dark:text-white font-display">{hydrationPct}%</span>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-2 mb-3">
            {[1, 2, 3].map(i => (
              <button key={i} onClick={addHydration}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-accent/20 hover:bg-accent/30 transition-all text-lg">
                💧
              </button>
            ))}
            <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-surface hover:bg-gray-100 transition-all">
              <Plus size={14} className="text-text-muted" />
            </button>
          </div>
          <div className="card bg-primary/5 border-primary/10 p-3 mt-4">
            <div className="flex items-center gap-2">
              <Info size={12} className="text-primary flex-shrink-0" />
              <p className="text-xs text-primary/70 font-medium">You need more protein to recover from yesterday's heavy session.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Daily Schedule */}
        <div className="col-span-2 card">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-primary font-display">Daily Schedule</h3>
            <button className="text-accent text-xs font-semibold hover:underline flex items-center gap-1">
              View Recipes <ExternalLink size={10} />
            </button>
          </div>
          <div className="space-y-4">
            {[
              { type: 'breakfast', time: '08:00 AM', label: 'BREAKFAST', name: data?.meals?.breakfast?.name || 'Protein Oats with Berries', swap: 'Greek Yogurt Bowl for 15g less carbs.', logged: data?.logged?.breakfast },
              { type: 'lunch', time: '01:30 PM', label: 'LUNCH', name: data?.meals?.lunch?.name || 'Grilled Chicken Quinoa Salad', swap: 'Seared Tofu if going plant-based today.', logged: data?.logged?.lunch },
              { type: 'dinner', time: '07:00 PM', label: 'DINNER', name: data?.meals?.dinner?.name || 'Salmon with Roasted Asparagus', swap: null, logged: data?.logged?.dinner },
            ].map(({ type, time, label, name, swap, logged }) => (
              <div key={type} className={`flex items-start gap-4 pb-4 border-b border-gray-50 dark:border-white/5 last:border-0 last:pb-0 ${!logged ? 'opacity-60' : ''}`}>
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className={`w-3 h-3 rounded-full ${logged ? 'bg-accent' : 'border-2 border-gray-200 dark:border-white/10'}`} />
                  <div className="text-[10px] text-text-muted dark:text-white/40 text-right">
                    <div>{time}</div>
                    <div className="font-semibold uppercase text-[9px] tracking-wider">{label}</div>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className={`font-semibold text-sm ${logged ? 'text-primary dark:text-white' : 'text-text-muted dark:text-white/40'}`}>{name}</h4>
                  {swap && (
                    <div className="flex items-center gap-2 mt-2 bg-surface dark:bg-white/5 rounded-xl px-3 py-2">
                      <span className="text-accent text-xs">✦</span>
                      <span className="text-xs text-text-muted dark:text-white/40">Smart Swap: <span className="text-accent font-medium">{swap.split(' for ')[0]}</span> {swap.includes(' for ') ? `for ${swap.split(' for ')[1]}` : ''}</span>
                    </div>
                  )}
                </div>
                {!logged && (
                  <button onClick={() => logMeal(type)}
                    className="btn-primary text-xs py-2 px-4 flex-shrink-0">
                    LOG {label}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Shopping */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-primary text-sm">Weekly Shopping</h3>
            <button className="text-text-muted hover:text-primary">
              <BarChart2 size={14} />
            </button>
          </div>
          <div className="space-y-3 mb-4">
            {[
              { name: 'Organic Chicken Breast', detail: '1.2kg • High Priority', emoji: '🍗' },
              { name: 'Hass Avocado', detail: '3 units • Fats Source', emoji: '🥑' },
              { name: 'Baby Spinach', detail: '500g • Micronutrients', emoji: '🥬' },
            ].map(({ name, detail, emoji }) => (
              <div key={name} className="flex items-center gap-3 p-2 hover:bg-surface rounded-xl transition-colors">
                <span className="text-2xl">{emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-primary truncate">{name}</div>
                  <div className="text-[10px] text-text-muted">{detail}</div>
                </div>
                <div className="w-5 h-5 rounded-full border-2 border-gray-200 hover:border-accent transition-colors cursor-pointer flex-shrink-0" />
              </div>
            ))}
          </div>
          <button className="w-full border border-primary/20 text-primary text-xs font-semibold py-2.5 rounded-xl hover:bg-surface transition-colors uppercase tracking-wider">
            Export List
          </button>
        </div>
      </div>
    </div>
  );
}
