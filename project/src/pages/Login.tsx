import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Phone, Lock, ArrowRight, Flame } from 'lucide-react';

function Login({ onAuth }: { onAuth: (user: any, token: string) => void }) {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loginHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch('https://zomato-clone-backend-nx0j.onrender.com/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile, password }),
      });
      const ans = await response.json();
      if (!response.ok) throw new Error(ans.error || 'Login failed');
      onAuth(ans.user, ans.token);
      navigate('/profile');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left — Image Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=1280"
          alt="Delicious food"
          className="w-full h-full object-cover scale-105"
          style={{ animation: 'float 8s ease-in-out infinite' }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/80 via-black/60 to-orange-900/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-12 text-center">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 animate-float">
            <Flame className="w-8 h-8 text-white fill-white" />
          </div>
          <h2 className="text-4xl font-extrabold mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Welcome back!
          </h2>
          <p className="text-red-100 text-lg leading-relaxed">
            Your favourite restaurants are just one login away. Order food, track delivery, and explore.
          </p>
          <div className="mt-10 glass rounded-2xl px-6 py-4 w-full max-w-xs">
            <p className="text-white font-semibold mb-1">🔥 Today's special</p>
            <p className="text-red-100 text-sm">Use code <span className="font-bold text-white">ZOMATO100</span> and get ₹100 off!</p>
          </div>
        </div>
      </div>

      {/* Right — Form Panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-gray-50">
        <div className="w-full max-w-md animate-scale-in">
          {/* Logo mobile only */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-brand">
              <Flame className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-2xl font-extrabold gradient-text" style={{ fontFamily: 'Poppins, sans-serif' }}>Zomato</span>
          </div>

          <h1 className="text-3xl font-extrabold text-gray-900 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>Sign in</h1>
          <p className="text-gray-500 mb-8">Don't have an account? <Link to="/signup" className="text-red-500 font-semibold hover:text-red-600">Sign up</Link></p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm animate-scale-in">
              {error}
            </div>
          )}

          <form onSubmit={loginHandler} className="space-y-5">
            {/* Mobile */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Enter your mobile number"
                  required
                  className="input-premium pl-11"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="input-premium pl-11 pr-12"
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-brand py-3.5 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Login <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-8">
            By continuing, you agree to our{' '}
            <a href="#" className="text-red-500 hover:underline">Terms of Service</a> and{' '}
            <a href="#" className="text-red-500 hover:underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
