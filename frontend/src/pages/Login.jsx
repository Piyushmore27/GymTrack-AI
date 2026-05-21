import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, Eye, EyeOff, Fingerprint } from 'lucide-react';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl p-10 border border-green-50 animate-slide-up">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
              <Zap size={24} className="text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-primary font-display">GymTrack AI</h2>
            <p className="text-text-muted text-sm mt-1">Initiate Access</p>
            <p className="text-xs text-text-muted">Secure biometric identification required</p>
          </div>

          {error && (
            <div className="mb-5 bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-xl text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-accent uppercase tracking-wider mb-2">Operator Email</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted text-sm">@</span>
                <input type="email" className="input-field pl-8" placeholder="name@agency.com"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-accent uppercase tracking-wider mb-2">Security Key</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted">🗝</span>
                <input type={showPass ? 'text' : 'password'} className="input-field pl-9 pr-10" placeholder="••••••••••••"
                  value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary"
                  onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl font-semibold hover:bg-primary-light transition-all disabled:opacity-60 flex items-center justify-center gap-2 mt-2">
              {loading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {loading ? 'Authenticating...' : 'Authenticate Session ›'}
            </button>

            <button type="button"
              className="w-full bg-gray-50 hover:bg-gray-100 text-primary py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all border border-gray-100">
              <Fingerprint size={18} className="text-accent" />
              Biometric Login
            </button>

            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-xs text-text-muted uppercase tracking-wider">External Verification</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button type="button"
                className="flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium text-primary border border-gray-100 transition-all">
<<<<<<< HEAD
                <span className="text-base"><svg width="16" height="16  " viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path opacity="0.987" fill-rule="evenodd" clip-rule="evenodd" d="M5.95924 0.06075C6.68424 -0.02025 7.11324 -0.02025 7.89224 0.06075C9.27118 0.264845 10.5495 0.902235 11.5422 1.88075C10.8714 2.51489 10.2093 3.15828 9.55624 3.81075C8.30558 2.75075 6.90958 2.50608 5.36824 3.07675C4.23758 3.59675 3.45024 4.43942 3.00624 5.60475C2.28068 5.06458 1.56457 4.51183 0.858242 3.94675C0.809155 3.92091 0.75309 3.91145 0.698242 3.91975C1.82024 1.75642 3.57358 0.46975 5.95824 0.05975" fill="#F44336"/>
<path opacity="0.997" fill-rule="evenodd" clip-rule="evenodd" d="M0.696252 3.91975C0.752919 3.91109 0.806586 3.92009 0.857252 3.94675C1.56358 4.51183 2.27969 5.06458 3.00525 5.60475C2.89108 6.05881 2.8191 6.52245 2.79025 6.98975C2.81492 7.44175 2.88659 7.88542 3.00525 8.32075L0.750252 10.1158C-0.231748 8.06375 -0.249748 5.99842 0.696252 3.91975Z" fill="#FFC107"/>
<path opacity="0.999" fill-rule="evenodd" clip-rule="evenodd" d="M11.4353 12.2897C10.7331 11.6705 9.99804 11.0897 9.23325 10.5497C9.99992 10.0084 10.4653 9.26574 10.6293 8.32174H6.87225V5.71274C9.03892 5.69474 11.2046 5.71308 13.3693 5.76774C13.7799 7.99774 13.3056 10.0084 11.9463 11.7997C11.7846 11.9716 11.6134 12.1351 11.4353 12.2897Z" fill="#448AFF"/>
<path opacity="0.993" fill-rule="evenodd" clip-rule="evenodd" d="M3.00524 8.32175C3.82524 10.3597 5.32858 11.3111 7.51524 11.1757C8.12908 11.1047 8.71759 10.8902 9.23324 10.5497C9.99858 11.0911 10.7326 11.6711 11.4352 12.2897C10.3219 13.2902 8.90236 13.8838 7.40824 13.9737C7.06879 14.0009 6.7277 14.0009 6.38824 13.9737C3.84291 13.6737 1.96358 12.3877 0.750244 10.1157L3.00524 8.32175Z" fill="#43A047"/>
</svg>
</span> 
              </button>
              <button type="button"
                className="flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium text-primary border border-gray-100 transition-all">
                <span className="text-base"><svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.6371 17.28C11.6571 18.23 10.5871 18.08 9.55708 17.63C8.46708 17.17 7.46708 17.15 6.31708 17.63C4.87708 18.25 4.11708 18.07 3.25708 17.28C-1.62292 12.25 -0.902922 4.59 4.63708 4.31C5.98708 4.38 6.92708 5.05 7.71708 5.11C8.89708 4.87 10.0271 4.18 11.2871 4.27C12.7971 4.39 13.9371 4.99 14.6871 6.07C11.5671 7.94 12.3071 12.05 15.1671 13.2C14.5971 14.7 13.8571 16.19 12.6271 17.29L12.6371 17.28ZM7.61708 4.25C7.46708 2.02 9.27708 0.18 11.3571 0C11.6471 2.58 9.01708 4.5 7.61708 4.25Z" fill="black"/>
</svg>
</span> 
=======
                <span className="text-base"></span> Google
              </button>
              <button type="button"
                className="flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium text-primary border border-gray-100 transition-all">
                <span className="text-base"></span> Apple
>>>>>>> 57f67bcef879ba9e134727a3a9c7ce7df33ce05b
              </button>
            </div>

            <p className="text-center text-sm text-text-muted pt-2">
              New Athlete?{' '}
              <Link to="/signup" className="text-accent font-bold hover:underline">Join the Mission</Link>
            </p>
          </form>
        </div>

        <div className="flex justify-between text-xs text-text-muted mt-6 px-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="uppercase tracking-wider">System Status: Operational</span>
          </div>
          <span className="uppercase tracking-wider">Encryption: AES-256-GCM</span>
        </div>
      </div>
    </div>
  );
}
