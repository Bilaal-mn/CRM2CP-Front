import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Activity, 
  Mail, 
  Lock, 
  User, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';

const Auth = ({ setAuth }) => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock authentication
    setAuth(true);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex font-montserrat">
      {/* Left Side: Hero (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-indigo-600 relative overflow-hidden flex-col justify-between p-12 text-white">
        {/* Background Patterns */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-500 rounded-full blur-[100px] opacity-50"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-indigo-700 rounded-full blur-[80px] opacity-50"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <Activity size={24} className="text-indigo-600" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Reliq</span>
          </div>

          <div className="space-y-6 max-w-lg">
            <h1 className="text-5xl font-bold leading-tight tracking-tight">
              Manage your accounts, contacts, and activities in one place.
            </h1>
            <p className="text-indigo-100 text-lg font-medium leading-relaxed">
              The all-in-one CRM solution designed for modern sales teams. Streamline your workflow and close more deals.
            </p>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-8">
          <div className="space-y-2">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">Secure</p>
          </div>
          <div className="space-y-2">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
              <Zap size={20} />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">Fast</p>
          </div>
          <div className="space-y-2">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
              <Globe size={20} />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">Global</p>
          </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 bg-slate-50 lg:bg-white">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-3xl font-bold text-dark tracking-tight">
              {isLogin ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="text-slate-400 font-medium">
              {isLogin 
                ? 'Please enter your details to sign in.' 
                : 'Get started with our free 14-day trial.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-dark">Full Name</label>
                <div className="relative group">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" />
                  <input 
                    type="text"
                    name="name"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-dark"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-dark">Email Address</label>
              <div className="relative group">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" />
                <input 
                  type="email"
                  name="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-dark"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-dark">Password</label>
                {isLogin && (
                  <a href="#" className="text-xs font-bold text-primary hover:underline">Forgot password?</a>
                )}
              </div>
              <div className="relative group">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" />
                <input 
                  type="password"
                  name="password"
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-dark"
                />
              </div>
            </div>

            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-dark">Confirm Password</label>
                <div className="relative group">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" />
                  <input 
                    type="password"
                    name="confirmPassword"
                    required
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-dark"
                  />
                </div>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 group active:scale-[0.98]"
            >
              <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="text-center pt-4">
            <p className="text-sm font-medium text-slate-400">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 font-bold text-primary hover:underline"
              >
                {isLogin ? 'Sign up free' : 'Log in here'}
              </button>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-8 text-center">
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
            © 2026 Reliq CRM • Privacy • Terms
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
