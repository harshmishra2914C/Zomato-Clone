import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Phone, Lock, Upload, ArrowRight, Flame, ImageIcon } from 'lucide-react';

interface SignupProps {
  onAuth: (user: any, token: string) => void;
}

function Signup({ onAuth }: SignupProps) {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const loginHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const formData = new FormData();
    formData.append('mobile', mobile);
    formData.append('password', password);
    if (selectedImage) formData.append('image', selectedImage);

    try {
      const response = await fetch('https://zomato-clone-backend-nx0j.onrender.com/api/users/signup', {
        method: 'POST',
        body: formData,
      });
      const ans = await response.json();
      if (!response.ok) throw new Error(ans.error || 'Signup failed');
      onAuth(ans.user, ans.token);
      navigate('/profile');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed. Please try again.');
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
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/80 via-black/60 to-red-900/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-12 text-center">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 animate-float">
            <Flame className="w-8 h-8 text-white fill-white" />
          </div>
          <h2 className="text-4xl font-extrabold mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Join Zomato!
          </h2>
          <p className="text-orange-100 text-lg leading-relaxed">
            Create your account and unlock thousands of restaurants, exclusive deals, and lightning-fast delivery.
          </p>
          <div className="mt-10 flex flex-col gap-3 w-full max-w-xs">
            {['🍕 1,000+ restaurants', '⚡ 30-min avg delivery', '🎁 Exclusive deals', '📦 Real-time tracking'].map((item) => (
              <div key={item} className="glass rounded-xl px-4 py-3 text-white text-sm font-medium text-left">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — Form Panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-gray-50">
        <div className="w-full max-w-md animate-scale-in">
          {/* Logo mobile */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-brand">
              <Flame className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-2xl font-extrabold gradient-text" style={{ fontFamily: 'Poppins, sans-serif' }}>Zomato</span>
          </div>

          <h1 className="text-3xl font-extrabold text-gray-900 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>Create account</h1>
          <p className="text-gray-500 mb-8">Already have an account? <Link to="/login" className="text-red-500 font-semibold hover:text-red-600">Sign in</Link></p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm animate-scale-in">
              {error}
            </div>
          )}

          <form onSubmit={loginHandler} className="space-y-5">
            {/* Avatar upload */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center flex-shrink-0">
                {preview
                  ? <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                  : <ImageIcon className="w-6 h-6 text-gray-400" />
                }
              </div>
              <label className="flex-1 cursor-pointer">
                <div className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-300 rounded-xl hover:border-red-400 hover:bg-red-50 transition-all text-sm text-gray-500 hover:text-red-500 font-medium">
                  <Upload className="w-4 h-4" />
                  {selectedImage ? selectedImage.name : 'Upload profile photo (optional)'}
                </div>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            </div>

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
                  placeholder="Create a password"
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
                <>Create Account <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-8">
            By signing up, you agree to our{' '}
            <a href="#" className="text-red-500 hover:underline">Terms of Service</a> and{' '}
            <a href="#" className="text-red-500 hover:underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
