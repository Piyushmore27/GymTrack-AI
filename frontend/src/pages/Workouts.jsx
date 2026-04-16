import { useState, useEffect, useRef } from 'react';
import api from '../utils/api';
import { Filter, Clock, Zap, BarChart2, Play, Plus, CheckCircle } from 'lucide-react';

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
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

  const featured = workouts.find(w => w.isFeatured) || workouts[0];
  const rest = workouts.filter(w => !w.isFeatured).slice(0, 3);

  const gradients = ['from-green-900 to-green-700', 'from-slate-800 to-slate-600', 'from-emerald-900 to-teal-700'];

  return (
    <div className="flex gap-6 animate-slide-up">
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-primary font-display">Workout Library</h1>
            <p className="text-text-muted text-sm">Explore 500+ curated movements and elite routines.</p>
          </div>
          <button className="btn-outline text-sm flex items-center gap-2">
            <Filter size={14} /> Filters
          </button>
        </div>

        {/* Featured */}
        {featured && (
          <div className={`relative bg-gradient-to-br ${gradients[0]} rounded-2xl overflow-hidden mb-6 h-56`}>
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10 p-8 h-full flex flex-col justify-between">
              <div>
                <span className="badge bg-accent/20 text-accent text-[10px] uppercase tracking-widest mb-3 inline-block">
                  Featured AI Routine
                </span>
                <h2 className="text-3xl font-bold text-white font-display">{featured.name}</h2>
                <div className="flex items-center gap-4 mt-2 text-white/70 text-sm">
                  <span className="flex items-center gap-1"><Clock size={12} /> {featured.duration} min</span>
                  <span className="flex items-center gap-1"><BarChart2 size={12} /> {featured.level}</span>
                  <span className="flex items-center gap-1"><Zap size={12} /> {featured.calories} kcal</span>
                </div>
              </div>
              <button onClick={() => startSession(featured)}
                className="self-start bg-white text-primary px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-50 transition-all flex items-center gap-2">
                <Play size={14} /> Start Workout
              </button>
            </div>
          </div>
        )}

        {/* Cards */}
        <div className="grid grid-cols-3 gap-4">
          {rest.map((w, i) => (
            <div key={w.id} className={`relative bg-gradient-to-br ${gradients[(i + 1) % gradients.length]} rounded-2xl overflow-hidden h-52`}>
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute top-3 left-3 z-10">
                <span className="badge bg-white/20 text-white text-[10px] uppercase">{w.category}</span>
              </div>
              <div className="relative z-10 p-5 h-full flex flex-col justify-end">
                <h3 className="text-white font-bold text-base font-display">{w.name}</h3>
                <p className="text-white/60 text-xs mb-3">{w.exercises?.[0]?.muscles?.join(', ')}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white/60 text-[10px] uppercase tracking-wider">Last Heavy Set</div>
                    <div className="text-accent font-bold text-sm">
                      {w.exercises?.[0]?.name?.includes('Squat') ? '140kg × 5' :
                       w.exercises?.[0]?.name?.includes('Deadlift') ? '180kg × 3' : '85kg × 12'}
                    </div>
                  </div>
                  <button onClick={() => startSession(w)}
                    className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all">
                    <Plus size={14} />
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
        <div className="bg-primary rounded-2xl p-5 text-white">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={14} className="text-accent" />
            <h3 className="font-semibold text-sm">AI Performance Lab</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-white/50 mb-1.5">Form Analysis Tip</div>
              <p className="text-xs text-white/80 leading-relaxed italic">
                "Detected slight forward heel lift on Squat Set 2. Focus on driving weight through the mid-foot to maximize posterior chain engagement."
              </p>
            </div>
            <div className="border-t border-white/10 pt-3">
              <div className="text-[10px] uppercase tracking-widest text-white/50 mb-1.5">PR Tracker</div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/70">Current Deadlift Max</span>
                <span className="font-bold text-accent">215 kg</span>
              </div>
              <div className="text-[10px] text-white/40 mt-1">Estimated +1kg from last analysis</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
