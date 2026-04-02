import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/NEXUS.png';
import { AuthService } from '../services/auth.service';
import { GoogleLoginButton } from '../components/auth/GoogleLoginButton';
import { PasskeyButton } from '../components/auth/PasskeyButton';

export function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await AuthService.login({ username, password });
      localStorage.setItem('access_token', response.access);
      localStorage.setItem('refresh_token', response.refresh);
      // Optional: Store user info if returned
      // if (response.user) localStorage.setItem('user', JSON.stringify(response.user));
      navigate('/');
    } catch (err: any) {
      console.error('Login Error:', err);
      if (err.response) {
        console.error('Response Status:', err.response.status);
        console.error('Response Data:', err.response.data);
      }
      setError(err.response?.data?.detail || 'Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0F] flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-nexus-green/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-900/10 blur-[120px] rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center mb-6">
            <img src={logo} alt="Nexus Logo" className="w-48 md:w-64 h-auto drop-shadow-[0_0_30px_rgba(34,197,94,0.4)]" />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-2">Welcome Back</h1>
          <p className="text-zinc-500 font-medium">Continue your cinematic journey on Nexus.</p>
        </div>

        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-sm font-bold text-center"
              >
                {error}
              </motion.div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">Username</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-nexus-green transition-colors" size={20} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="cinephile_99"
                  className="w-full bg-zinc-900/50 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-2 focus:ring-nexus-green/20 focus:border-nexus-green/40 transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-black text-zinc-500 uppercase tracking-widest">Password</label>
                <Link to="/forgot-password" className="text-[10px] font-black text-nexus-green uppercase tracking-widest hover:text-white transition-colors">Forgot?</Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-nexus-green transition-colors" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-zinc-900/50 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-2 focus:ring-nexus-green/20 focus:border-nexus-green/40 transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-nexus-green text-black font-black py-4 rounded-2xl shadow-[0_0_20px_rgba(34,197,94,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:hover:scale-100"
            >
              {isLoading ? 'Authenticating...' : 'Sign In'}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 space-y-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
              <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest"><span className="bg-[#0D0D0F] px-4 text-zinc-600">Or continue with</span></div>
            </div>

            <GoogleLoginButton />
            <div className="flex justify-center">
              <PasskeyButton mode="login" className="w-full bg-[#0D0D0F] border border-white/10 text-white hover:bg-white/5" />
            </div>
          </div>
        </div>

        <p className="text-center mt-8 text-zinc-500 font-medium">
          New to Nexus? <Link to="/register" className="text-nexus-green font-bold hover:underline">Create an account</Link>
        </p>
      </motion.div>
    </div>
  );
}
