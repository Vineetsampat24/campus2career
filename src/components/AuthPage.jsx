import React, { useState, useEffect } from 'react';
import {
  FileSearch,
  Mail,
  Lock,
  User,
  Briefcase,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ initialMode = 'login', onBack }) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState(initialMode); // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    setMode(initialMode);
    setError('');
    setSuccessMsg('');
  }, [initialMode]);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    targetRole: '',
  });

  const handleChange = (field) => (e) => {
    setError('');
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (mode === 'signup' && form.name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login({
          email: form.email,
          password: form.password,
        });
      } else {
        await register({
          name: form.name,
          email: form.email,
          password: form.password,
          targetRole: form.targetRole || 'Software Developer',
        });
        setMode('login');
        setForm((prev) => ({
          ...prev,
          name: '',
          targetRole: '',
          password: '',
        }));
        setSuccessMsg('Account created successfully! Please sign in to continue.');
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Check your credentials and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#05070d] text-white overflow-hidden flex items-center justify-center">
      {/* Full-Bleed Animated Background Artwork */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src="/images/auth-hero.jpg"
          alt="Career Studio Backdrop"
          className="w-full h-full object-cover animate-hero-pan opacity-70"
        />
        {/* Layered Gradient Scrim for Crisp Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070d]/95 via-[#060914]/72 to-[#05070d]/88" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070d] via-transparent to-[#05070d]/60" />

        {/* Animated Orbital Glows */}
        <div className="absolute -top-32 left-1/4 w-[420px] h-[420px] rounded-full bg-blue-600/20 blur-[140px] animate-aurora" />
        <div className="absolute -bottom-32 right-1/4 w-[380px] h-[380px] rounded-full bg-cyan-500/18 blur-[140px] animate-aurora-delayed" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Clean Editorial Overlay on Image (Minimal & Refined) */}
        <div className="hidden lg:flex lg:col-span-7 flex-col justify-center space-y-8 pr-10">
          {/* Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-violet-500 p-[1px] shadow-lg shadow-indigo-500/30">
              <div className="w-full h-full rounded-[15px] bg-[#0b0b12] flex items-center justify-center">
                <FileSearch className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight brand-text-moving-hero">
                Campus2Career
              </span>
              <span className="ml-2.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-indigo-200 border border-white/15 backdrop-blur-md">
                CAREER STUDIO
              </span>
            </div>
          </div>

          {/* Bold Hero Typography */}
          <div className="space-y-5 max-w-xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-medium text-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>Your Personal Career Workspace</span>
            </div>

            <h1 className="text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
              Build with clarity.{' '}
              <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-amber-300 bg-clip-text text-transparent">
                Interview with confidence.
              </span>
            </h1>

            <p className="text-base text-zinc-300/90 leading-relaxed max-w-lg">
              Sign in to screen resumes against real ATS criteria, craft classic serif PDFs with AI, track daily skill roadmaps, and practice interview readiness in one calm place.
            </p>
          </div>

          {/* Clean Highlight Strip */}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-2 text-xs text-zinc-200">
            <span className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>AI Resume Builder &amp; ATS Audit</span>
            </span>
            <span className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>157+ Career Role Tracks</span>
            </span>
            <span className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>Free Certifications &amp; Practice</span>
            </span>
          </div>
        </div>

        {/* Right Floating Glass Auth Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative overflow-hidden w-full max-w-md rounded-3xl bg-[#0a0e1a]/80 backdrop-blur-2xl border border-white/[0.12] p-7 sm:p-8 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.12)] space-y-6 animate-fade-in">
            <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent pointer-events-none" />
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Overview</span>
              </button>
            )}

            {/* Mobile Brand */}
            <div className="flex lg:hidden items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center">
                <FileSearch className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-extrabold brand-text-moving-hero">
                Campus2Career
              </span>
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                {mode === 'login' ? 'Welcome back 👋' : 'Start your journey ✨'}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                {mode === 'login'
                  ? 'Sign in to continue to your career workspace.'
                  : 'Create an account to unlock your AI roadmap & ATS tools.'}
              </p>
            </div>

            {/* Segmented Switcher */}
            <div className="grid grid-cols-2 p-1 rounded-xl bg-white/[0.06] border border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                  setSuccessMsg('');
                }}
                className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                  mode === 'login'
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError('');
                  setSuccessMsg('');
                }}
                className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                  mode === 'signup'
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            {successMsg && (
              <div className="flex items-start space-x-2.5 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            {error && (
              <div className="flex items-start space-x-2.5 p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-200">
                <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange('name')}
                        placeholder="Your full name"
                        className="w-full bg-white/[0.06] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/25 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Career Goal (Optional)
                    </label>
                    <div className="relative">
                      <Briefcase className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={form.targetRole}
                        onChange={handleChange('targetRole')}
                        placeholder="e.g. Full Stack Developer, AI Engineer"
                        className="w-full bg-white/[0.06] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/25 transition-all"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    className="w-full bg-white/[0.06] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/25 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    value={form.password}
                    onChange={handleChange('password')}
                    placeholder="At least 8 characters"
                    className="w-full bg-white/[0.06] border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/25 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="relative overflow-hidden w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-600 hover:from-indigo-400 hover:to-violet-500 text-white text-sm font-semibold transition-all flex items-center justify-center space-x-2 shadow-lg shadow-indigo-500/30 disabled:opacity-60 group"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{mode === 'login' ? 'Signing in...' : 'Creating account...'}</span>
                  </>
                ) : (
                  <>
                    <span>{mode === 'login' ? 'Sign In to Workspace' : 'Create Free Account'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
