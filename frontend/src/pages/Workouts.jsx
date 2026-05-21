import { useState, useEffect, useRef } from 'react';
import api from '../utils/api';
import { Filter, Clock, Zap, BarChart2, Play, Plus, CheckCircle } from 'lucide-react';

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [filter, setFilter] = useState('All');
  const [activeSession, setActiveSession] = useState(null);
  const [timer, setTimer] = useState(0);
  const [running, setRunning] = useState(false);
  const [completedExercises, setCompletedExercises] = useState({});
  const timerRef = useRef(null);

  useEffect(() => {
    api.get('/workouts').then(r => setWorkouts(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => setTimer(t => t + 1), 1000);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [running]);

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const startSession = (workout) => {
    setActiveSession(workout);
    setTimer(0);
    setRunning(true);
    setCompletedExercises({});
  };

  const endSession = async () => {
    if (!activeSession) return;
    try {
      await api.post('/workouts/session', {
        workoutId: activeSession.id,
        workoutName: activeSession.name,
        exercises: activeSession.exercises,
        duration: Math.round(timer / 60),
        caloriesBurned: activeSession.calories,
        volume: 4250,
        intensity: 82
      });
    } catch (e) {}
    setActiveSession(null);
    setRunning(false);
    setTimer(0);
  };

  const toggleExercise = (name) => {
    setCompletedExercises(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const filteredWorkouts = workouts.filter(w => 
    filter === 'All' || w.category?.toLowerCase() === filter.toLowerCase()
  );
  const featured = filteredWorkouts.find(w => w.isFeatured) || filteredWorkouts[0];
  const rest = filteredWorkouts.filter(w => w.id !== featured?.id);

  const gradients = ['from-green-100 to-green-50', 'from-blue-50 to-indigo-50', 'from-emerald-50 to-teal-50'];

  return (
    <div className="flex gap-6 animate-slide-up">
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-primary font-display">Workout Library</h1>
            <p className="text-text-muted text-sm">Explore 500+ curated movements and elite routines.</p>
          </div>
          <div className="flex gap-2">
            {['All', 'Push', 'Pull', 'Legs'].map(cat => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${filter === cat ? 'bg-primary text-white border-primary' : 'bg-white text-text-muted border-gray-100 hover:border-primary/30 shadow-sm'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured */}
        {featured && (
          <div className={`relative bg-gradient-to-br ${gradients[0]} rounded-2xl overflow-hidden mb-6 h-56 border border-green-100 shadow-sm`}>
            <div className="relative z-10 p-8 h-full flex flex-col justify-between">
              <div>
                <span className="badge bg-green-200 text-primary text-[10px] uppercase tracking-widest mb-3 inline-block">
                  Featured AI Routine
                </span>
                <h2 className="text-3xl font-bold text-primary font-display">{featured.name}</h2>
                <div className="flex items-center gap-4 mt-2 text-[#4a7a6a] text-sm font-medium">
                  <span className="flex items-center gap-1"><Clock size={12} /> {featured.duration} min</span>
                  <span className="flex items-center gap-1"><BarChart2 size={12} /> {featured.level}</span>
                  <span className="flex items-center gap-1"><Zap size={12} /> {featured.calories} kcal</span>
                </div>
              </div>
              <button onClick={() => startSession(featured)}
                className="self-start btn-primary px-8 py-3 rounded-xl font-bold text-sm shadow-xl shadow-primary/20 flex items-center gap-2">
                <Play size={14} fill="currentColor" /> Start Workout
              </button>
            </div>
          </div>
        )}

        {/* Cards */}
        <div className="grid grid-cols-3 gap-4">
          {rest.map((w, i) => (
            <div key={w.id} className={`relative bg-gradient-to-br ${gradients[(i + 1) % gradients.length]} rounded-2xl overflow-hidden h-52 border border-gray-100 shadow-sm hover:shadow-md transition-all group`}>
              <div className="absolute top-3 left-3 z-10">
                <span className="badge bg-white/60 text-primary text-[10px] uppercase backdrop-blur-sm">{w.category}</span>
              </div>
              <div className="relative z-10 p-5 h-full flex flex-col justify-end">
                <h3 className="text-primary font-bold text-lg font-display">{w.name}</h3>
                <p className="text-[#4a7a6a] text-xs mb-3">{w.exercises?.[0]?.muscles?.join(', ')}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[#4a7a6a] text-[10px] uppercase tracking-wider font-semibold">Last Heavy Set</div>
                    <div className="text-accent font-bold text-sm">
                      {w.exercises?.[0]?.name?.includes('Squat') ? '140kg × 5' :
                       w.exercises?.[0]?.name?.includes('Deadlift') ? '180kg × 3' : '85kg × 12'}
                    </div>
                  </div>
                  <button onClick={() => startSession(w)}
                    className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg scale-90 group-hover:scale-100">
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-72 flex-shrink-0 space-y-4">
        {/* Active Session */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-primary text-sm">Active Session</h3>
            {running && <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />}
          </div>

          {activeSession ? (
            <>
              <div className="bg-surface rounded-xl p-3 mb-4">
                <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Rest Timer</div>
                <div className="text-3xl font-bold text-primary font-mono">{formatTime(timer)}</div>
                <div className="w-full bg-white rounded-full h-1 mt-2">
                  <div className="bg-accent h-1 rounded-full transition-all" style={{ width: `${Math.min((timer % 120) / 120 * 100, 100)}%` }} />
                </div>
              </div>

              <div className="space-y-2 mb-4">
                {activeSession.exercises?.slice(0, 3).map((ex, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-xl hover:bg-surface transition-colors">
                    <div>
                      <div className="text-xs font-semibold text-primary">{ex.name}</div>
                      <div className="text-[10px] text-text-muted">Set {i + 1} of {ex.sets}</div>
                    </div>
                    <button onClick={() => toggleExercise(ex.name)}
                      className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold transition-all
                        ${completedExercises[ex.name] ? 'bg-accent/20 text-accent' : 'bg-primary/10 text-primary hover:bg-primary/20'}`}>
                      {completedExercises[ex.name] ? <CheckCircle size={10} /> : null}
                      {completedExercises[ex.name] ? 'Done' : 'LOG'}
                    </button>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4 text-center">
                <div className="bg-surface rounded-xl p-3">
                  <div className="text-[10px] text-text-muted uppercase tracking-wider">Total Volume</div>
                  <div className="font-bold text-primary">4,250 kg</div>
                </div>
                <div className="bg-surface rounded-xl p-3">
                  <div className="text-[10px] text-text-muted uppercase tracking-wider">Intensity</div>
                  <div className="font-bold text-primary">82%</div>
                </div>
              </div>

              <button onClick={endSession}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold text-sm transition-all">
                End Session
              </button>
            </>
          ) : (
            <p className="text-text-muted text-sm text-center py-6">No active session. Start a workout!</p>
          )}
        </div>

        {/* AI Performance Lab */}
        <div className="card bg-primary/5 border-primary/10">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={14} className="text-accent" />
            <h3 className="font-bold text-sm text-primary">AI Performance Lab</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-[#4a7a6a] font-bold mb-1.5">Form Analysis Tip</div>
              <p className="text-xs text-primary/70 leading-relaxed italic">
                "Detected slight forward heel lift on Squat Set 2. Focus on driving weight through the mid-foot to maximize posterior chain engagement."
              </p>
            </div>
            <div className="border-t border-primary/10 pt-3">
              <div className="text-[10px] uppercase tracking-widest text-[#4a7a6a] font-bold mb-1.5">PR Tracker</div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-primary/60 font-medium">Current Deadlift Max</span>
                <span className="font-bold text-accent">215 kg</span>
              </div>
              <div className="text-[10px] text-[#4a7a6a]/40 mt-1 font-medium">Estimated +1kg from last analysis</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
