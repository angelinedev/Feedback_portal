import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, LogIn, GraduationCap } from 'lucide-react';
import { authenticateUser, saveSession } from '@/utils/auth';
import { GlassCard } from '@/components/GlassCard';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate a brief loading state
    setTimeout(() => {
      const user = authenticateUser(email);
      
      if (user) {
        saveSession(user);
        if (user.role === 'student') {
          navigate('/student/dashboard');
        } else {
          navigate('/faculty/dashboard');
        }
      } else {
        setError('Invalid email. Please use your college email ID.');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(https://images.unsplash.com/photo-1746470427686-4c3551f3d689?crop=entropy&cs=srgb&fm=jpg&q=85)',
        }}
      >
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"></div>
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <div className="w-full max-w-md">
          {/* Logo and Title */}
          <div className="text-center mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 mb-6 shadow-lg shadow-indigo-500/30">
              <GraduationCap size={40} className="text-white" />
            </div>
            <h1 className="text-5xl font-black tracking-tighter text-white mb-3">
              FeedLoop <span className="text-cyan-400">v2</span>
            </h1>
            <p className="text-slate-400 text-base">
              Class-Based College Feedback System
            </p>
          </div>

          {/* Login Card */}
          <GlassCard className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '200ms' }}>
            <div className="p-8">
              <h2 className="text-2xl font-bold text-slate-100 mb-2">Welcome Back</h2>
              <p className="text-slate-400 text-sm mb-6">Sign in with your college email</p>

              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="yourname@college.ac.in"
                      className="w-full bg-slate-950/50 border border-slate-800 text-white placeholder-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 pl-11 pr-4 py-3 outline-none"
                      required
                      data-testid="email-input"
                    />
                  </div>
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm" data-testid="error-message">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg shadow-indigo-500/20 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  data-testid="login-button"
                >
                  {isLoading ? (
                    <span>Signing in...</span>
                  ) : (
                    <>
                      <LogIn size={20} />
                      <span>Sign In</span>
                    </>
                  )}
                </button>
              </form>

              {/* Demo credentials */}
              <div className="mt-6 pt-6 border-t border-slate-800">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Demo Credentials</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Student:</span>
                    <code className="text-cyan-400 text-xs">rahulcs3@college.ac.in</code>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Faculty:</span>
                    <code className="text-cyan-400 text-xs">drsingh@college.ac.in</code>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Footer */}
          <p className="text-center text-slate-500 text-sm mt-8 animate-in fade-in duration-700" style={{ animationDelay: '400ms' }}>
            Secure • Anonymous • Confidential
          </p>
        </div>
      </div>
    </div>
  );
}
