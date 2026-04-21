import { Bell, Zap, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function TopBar() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-green-50 px-6 py-3 flex items-center justify-between transition-all duration-300">
      <div className="relative w-72">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          placeholder="Search analytics..."
          className="w-full bg-surface rounded-xl pl-9 pr-4 py-2 text-sm text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent/30 border border-green-50"
        />
      </div>
 
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-xl text-xs font-medium text-primary border border-green-50 transition-all">
          <Zap size={12} className="text-accent" />
          <span>Calories: {user ? '2,100' : '—'}</span>
        </div>
        <div className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-xl text-xs font-medium text-primary border border-green-50 transition-all">
          <span>⏱</span>
          <span>Active: 45m</span>
        </div>
 
        <button onClick={() => alert("🔔 Biometric analysis complete. No critical alerts found.")} className="relative w-8 h-8 flex items-center justify-center rounded-xl hover:bg-surface transition-colors">
          <Bell size={16} className="text-primary" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
        </button>
 
        <div className="flex items-center gap-2">
          <div className="text-right">
            <div className="text-xs font-bold text-primary">{user?.name || 'Athlete'}</div>
            <div className="text-[10px] text-text-muted">Pro Athlete</div>
          </div>
          <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold ring-2 ring-accent/10">
            {user?.name?.substring(0, 2).toUpperCase() || 'JD'}
          </div>
        </div>
      </div>
    </header>
  );
}
