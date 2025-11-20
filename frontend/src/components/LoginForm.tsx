import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import DashboardImage from '../images/Dashboard.png';
import { useAuth } from '../lib/AuthContext';

interface LoginFormProps {
  onLogin?: (email: string, password: string) => void;
  isLoading?: boolean;
  error?: string | null;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, isLoading = false, error = null }) => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (onLogin) {
      onLogin(formData.email, formData.password);
    }
  };

  const handleSkipLogin = (role: 'resident' | 'admin') => {
    login(role);
    if (role === 'resident') {
      navigate('/dashboard');
    } else {
      navigate('/admin/review');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 bg-blue-700/20"
      style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}
    >

      <div className="max-w-sm w-full bg-white rounded-lg shadow-lg p-8 border border-gray-100">
        {/* Logo */}
        <div className="text-center mb-6">
          <img
            src={DashboardImage}
            alt="Dashboard Logo"
            className="mx-auto w-32 h-32 object-contain"
          />
        </div>

        {/* Tagline */}
        <div className="-mt-8 mb-8 text-center italic">
          <p className="text-sm text-gray-600" style={{ fontWeight: 600 }}>
            <label className="cursor-default">
              Your Barangay. Simplified.
            </label>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="login-input w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm text-gray-900"
              style={{ backgroundColor: "#ffffff" }}
              placeholder="Enter Email Address"
              required
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="login-input w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm pr-10 text-gray-900"
              style={{ backgroundColor: "#ffffff" }}
              placeholder="Enter Password"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-10 flex items-center"
            >
              {showPassword ? (
                <EyeIcon className="h-5 w-5 text-gray-500" />
              ) : (
                <EyeSlashIcon className="h-5 w-5 text-gray-500" />
              )}
            </button>
          </div>

          {/* Links Row */}
          <div className="flex justify-between text-sm">
            <label className="text-blue-600 hover:text-blue-800 font-medium"></label>
            <Link to="/forgot-password" className="mb-4 text-blue-600 hover:text-blue-800 font-medium italic">
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full text-white py-3 px-4 rounded-md hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 font-semibold transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "#1e40af" }}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>

          {/* Skip Login Buttons (Dev Only) */}
          <div className="flex space-x-2 mt-3">
            <button
              type="button"
              onClick={() => handleSkipLogin('resident')}
              className="w-full text-gray-800 bg-gray-100 py-3 px-4 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 font-semibold transition-all shadow-sm"
            >
              Skip as User
            </button>
            <button
              type="button"
              onClick={() => handleSkipLogin('admin')}
              className="w-full text-white bg-blue-800 py-3 px-4 rounded-md hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 font-semibold transition-all shadow-sm"
            >
              Skip as Admin
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-700 font-medium">{error}</p>
            </div>
          )}

        </form>

        {/* Footer Text */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 hover:text-blue-800 font-semibold">
              Sign up
            </Link>
          </p>
        </div>

        {/* Government Footer */}
        <div className="mt-6 pt-6 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-500">
            {/* A Service of the Philippine Government */}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
