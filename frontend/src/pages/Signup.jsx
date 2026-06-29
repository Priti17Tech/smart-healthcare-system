import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, User, UserPlus } from 'lucide-react';
import logoImage from '../assets/logo.png';
import { registerUser } from '../services/api';

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'patient',
    agreeToTerms: false
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await registerUser({
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });
      localStorage.setItem('user', JSON.stringify(data));
      if (data.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex flex-col justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Link to="/" className="flex items-center space-x-3">
            <img src={logoImage} alt="PhysioHub Logo" className="h-12 w-auto object-contain" />
            <span className="text-3xl font-black text-gray-900 tracking-tight">Physio<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Hub</span></span>
          </Link>
        </div>
        <h2 className="mt-8 text-center text-3xl font-black text-gray-900 leading-tight">
          Join <span className="text-purple-600">PhysioHub</span>
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600 font-bold">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-purple-600 hover:text-pink-600 transition-colors">
            Sign in here
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-12 px-8 shadow-[0_32px_64px_-16px_rgba(147,51,234,0.1)] rounded-[2.5rem] sm:px-12 border border-gray-100 animate-fade-in">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl text-sm font-bold">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="fullName" className="block text-sm font-black text-gray-700 mb-2 pl-1">
                Full Name
              </label>
              <div className="relative rounded-md group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                </div>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="block w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 sm:text-sm font-bold transition-all"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-black text-gray-700 mb-2 pl-1">
                Email Address
              </label>
              <div className="relative rounded-md group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 sm:text-sm font-bold transition-all"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-black text-gray-700 mb-2 pl-1">
                I am a
              </label>
              <div className="bg-gray-50 p-1.5 rounded-2xl flex border border-gray-100">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, role: 'patient' }))}
                  className={`flex-1 py-3 px-4 rounded-xl text-sm font-black transition-all ${formData.role === 'patient' ? 'gradient-brand text-white shadow-lg' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  Patient
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, role: 'doctor' }))}
                  className={`flex-1 py-3 px-4 rounded-xl text-sm font-black transition-all ${formData.role === 'doctor' ? 'gradient-brand text-white shadow-lg' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  Doctor
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-black text-gray-700 mb-2 pl-1">
                Password
              </label>
              <div className="relative rounded-md group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full pl-12 pr-12 py-4 border border-gray-200 rounded-2xl bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 sm:text-sm font-bold transition-all"
                  placeholder="••••••••"
                />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-purple-600 focus:outline-none transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="agreeToTerms"
                name="agreeToTerms"
                type="checkbox"
                required
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded cursor-pointer"
              />
              <label htmlFor="agreeToTerms" className="ml-2 block text-sm text-gray-600 font-bold cursor-pointer">
                I agree to the{' '}
                <a href="#" className="font-bold text-purple-600 hover:text-pink-600 transition-colors">
                  Terms
                </a>{' '}
                and{' '}
                <a href="#" className="font-bold text-purple-600 hover:text-pink-600 transition-colors">
                  Policy
                </a>
              </label>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-2xl shadow-xl text-base font-black text-white gradient-brand hover:opacity-90 focus:outline-none transition-all transform hover:-translate-y-1 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating Account...' : 'Create Account'}
                {!loading && <UserPlus className="ml-2 h-5 w-5" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
