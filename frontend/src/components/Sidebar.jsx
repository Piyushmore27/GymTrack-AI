import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, Dumbbell, BarChart2, TrendingUp, Utensils,
  Brain, History, User, Settings, LogOut, Zap
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/workouts', icon: Dumbbell, label: 'Workouts' },
  { to: '/analytics', icon: BarChart2, label: 'Analytics' },
  { to: '/progress', icon: TrendingUp, label: 'Progress' },
  { to: '/diet', icon: Utensils, label: 'Diet Planner' },
  { to: '/coach', icon: Brain, label: 'AI Coach' },
  { to: '/history', icon: History, label: 'History' },
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-56 min-h-screen bg-white border-r border-green-50 flex flex-col fixed left-0 top-0 bottom-0 z-40 transition-all duration-300">
      {/* Logo */}
      <div className="px-4 py-6 border-b border-green-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <Zap size={20} className="text-accent" />
          </div>
          <div>
            <h1 className="text-base font-bold text-primary font-display leading-tight">GymTrack AI</h1>
            <p className="text-[10px] text-accent font-bold tracking-widest uppercase">Lumina Analytics</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={16} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-green-50">
        {user?.tier !== 'Pro' && (
          <div className="mb-3 bg-primary/5 rounded-2xl p-4 border border-primary/10">
            <div className="text-xs font-bold text-primary mb-1">Upgrade to Pro</div>
            <div className="text-[10px] text-text-muted mb-3">Unlock full biometric analysis</div>
            <button onClick={() => navigate('/pricing')} className="w-full btn-primary py-2 text-xs font-bold rounded-xl shadow-md">
              Upgrade Now
            </button>
          </div>
        )}
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold ring-2 ring-accent/20">
            {user?.name?.substring(0, 2).toUpperCase() || 'JD'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-primary truncate">{user?.name || 'John Doe'}</div>
            <div className="text-[10px] text-text-muted">{user?.tier || 'Standard'} Member</div>
          </div>
          <button onClick={handleLogout} className="text-text-muted hover:text-red-400 transition-all">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
