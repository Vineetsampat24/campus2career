import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  Sparkles,
  Target,
  Compass,
  TrendingUp,
  Award,
  BookOpen,
  Mail,
  ArrowRight,
  Flame,
  FileSearch,
  Map as MapIcon,
  ClipboardCheck,
  Layers,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import { submitFeedback } from '../services/api';

export function AboutView({ userName, onNavigate }) {
  const firstName = (userName || 'there').split(' ')[0];

  const stats = [
    { target: 150, suffix: '', label: 'Curated DSA Sheet Problems' },
    { target: 65, suffix: '+', label: 'Questions Per Career Role' },
    { target: 440, suffix: '+', label: 'Aptitude, Grammar & Soft Qs' },
  ];

  const coreHighlights = [
    {
      id: 'checker',
      title: 'ATS Resume Screener',
      desc: 'Instant compatibility score, matched vs missing skills, and actionable resume polish.',
      icon: FileSearch,
      accent: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
      cta: 'Screen Resume',
    },
    {
      id: 'roadmap',
      title: 'AI Career Roadmap',
      desc: 'Select your dream role, follow a phased skill plan, and track daily study streaks.',
      icon: MapIcon,
      accent: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
      cta: 'Open Roadmap',
    },
    {
      id: 'assessment',
      title: 'Skill & Soft Assessments',
      desc: 'Practice role-specific technical quizzes plus Logical Reasoning, Grammar & Behavioral pillars.',
      icon: ClipboardCheck,
      accent: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
      cta: 'Start Practice',
    },
  ];

  const journeySteps = [
    {
      step: '01',
      title: 'Build or Upload Your Resume',
      desc: 'Start from an existing PDF/DOCX or craft a crisp, recruiter-ready profile inside the guided Resume Builder.',
    },
    {
      step: '02',
      title: 'Instant ATS & Skill Diagnosis',
      desc: 'Uncover your compatibility score, pinpoint missing high-priority skills, and fix structural gaps before applying.',
    },
    {
      step: '03',
      title: 'Follow Your Daily AI Roadmap',
      desc: 'Pick the role you want to become, follow structured phases, and check in daily to build unstoppable momentum.',
    },
    {
      step: '04',
      title: 'Assess Readiness & Land Interviews',
      desc: 'Validate technical and soft-skill mastery through interactive assessments and tailored job recommendations.',
    },
  ];

  const pillars = [
    {
      icon: Target,
      title: 'Clarity Over Guesswork',
      desc: 'Instead of wondering what recruiters want, see exact role expectations, skill gaps, and priority improvements.',
      accent: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    },
    {
      icon: Flame,
      title: 'Built for Daily Momentum',
      desc: 'Small daily wins compound. Track study hours, log reflections, and maintain streaks on your personalized roadmap.',
      accent: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    },
    {
      icon: BookOpen,
      title: 'Guided Upskilling Paths',
      desc: 'Every missing skill pairs with structured topics, project ideas, and assessments so you know how to close the gap.',
      accent: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    },
    {
      icon: Award,
      title: 'Whole-Candidate Readiness',
      desc: 'Great careers take more than keywords—sharpen communication, presentation, leadership, and interview confidence.',
      accent: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Classy Blurred-Backdrop Animated Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-900/[0.08] dark:border-white/[0.1] bg-white/90 dark:bg-[#080c18] text-slate-900 dark:text-white p-7 sm:p-11 lg:p-14 shadow-[0_24px_70px_-28px_rgba(15,23,42,0.16)] dark:shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] animate-fade-up">
        <div className="absolute top-0 left-8 right-8 h-px hairline-gradient pointer-events-none z-20" />
        {/* Blurred Atmospheric Hero Image with Slow Continuous Pan */}
        <img
          src="/images/landing-3d-hero.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover blur-[6px] opacity-[0.14] dark:opacity-30 animate-hero-pan pointer-events-none select-none"
        />
        {/* Frosted Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#faf9f6]/92 via-white/82 to-sky-50/75 dark:from-[#060914]/90 dark:via-[#0a1122]/80 dark:to-[#070b18]/90 pointer-events-none" />
        {/* Continuous Aurora Drift Orbs */}
        <div className="absolute -top-28 -right-24 w-[420px] h-[420px] bg-sky-300/20 dark:bg-cyan-500/18 rounded-full blur-3xl animate-aurora pointer-events-none" />
        <div className="absolute -bottom-28 -left-24 w-[380px] h-[380px] bg-blue-300/20 dark:bg-violet-600/15 rounded-full blur-3xl animate-aurora-delayed pointer-events-none" />
        {/* Subtle Slow Rotating Orbital Ring */}
        <div className="absolute -right-24 -bottom-24 w-72 h-72 rounded-full border border-sky-500/15 dark:border-cyan-400/15 border-dashed animate-ring-slow pointer-events-none" />
        <div className="absolute inset-0 bg-dot-grid opacity-25 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            {/* Moving Campus2Career Pill */}
            <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-slate-50 dark:bg-white/[0.08] border border-slate-200 dark:border-white/15 backdrop-blur-md shadow-sm animate-glow-pulse">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 animate-pulse" />
              <span className="text-xs font-extrabold tracking-wide brand-text-moving dark:hidden">
                Campus2Career
              </span>
              <span className="text-xs font-extrabold tracking-wide brand-text-moving-hero hidden dark:inline">
                Campus2Career
              </span>
              <span className="text-[11px] text-slate-600 dark:text-zinc-300 font-medium border-l border-slate-200 dark:border-white/15 pl-2.5">
                Career &amp; Resume Studio
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-300 tracking-wide">
                Welcome, {firstName} 👋
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white">
                Turning ambition into a{' '}
                <span className="brand-text-moving dark:hidden">
                  clear, daily path forward.
                </span>
                <span className="brand-text-moving-hero hidden dark:inline">
                  clear, daily path forward.
                </span>
              </h1>
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
              Campus2Career brings together instant ATS resume screening, personalized daily career roadmaps, 162+ career benchmarks, and interview readiness assessments—so you always know your next best step.
            </p>

            {onNavigate && (
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="relative overflow-hidden inline-flex items-center space-x-2 px-6 py-3 rounded-xl btn-primary-glow text-white text-xs sm:text-sm font-bold tracking-wide group"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer pointer-events-none" />
                  <Layers className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">Explore All Services</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('roadmap')}
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white text-xs sm:text-sm font-semibold transition-all hover:-translate-y-0.5"
                >
                  <Compass className="w-4 h-4 text-amber-600 dark:text-amber-300" />
                  <span>AI Career Roadmap</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('checker')}
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white text-xs sm:text-sm font-semibold transition-all hover:-translate-y-0.5"
                >
                  <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-300" />
                  <span>Screen Resume</span>
                </button>
              </div>
            )}
          </div>

          {/* Floating Animated Career Studio Card */}
          <div className="lg:col-span-5">
            <div className="animate-float-slow rounded-3xl bg-slate-50/90 dark:bg-white/[0.08] backdrop-blur-2xl border border-slate-200 dark:border-white/15 p-6 space-y-5 shadow-xl shadow-slate-200/80 dark:shadow-black/40 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/[0.04] dark:via-white/[0.06] to-transparent animate-shimmer pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-200 block">
                    Live Career Studio
                  </span>
                  <span className="text-lg font-extrabold brand-text-moving dark:hidden">
                    Campus2Career
                  </span>
                  <span className="text-lg font-extrabold brand-text-moving-hero hidden dark:inline">
                    Campus2Career
                  </span>
                </div>
                <span className="inline-flex items-center space-x-1.5 text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 dark:border-emerald-400/30 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
                  <span>Active</span>
                </span>
              </div>

              <div className="relative z-10 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl bg-white dark:bg-black/25 border border-slate-200 dark:border-white/10 py-3 px-2 shadow-sm dark:shadow-none">
                  <div className="text-base font-extrabold text-slate-900 dark:text-white">
                    <AnimatedCounter target={162} suffix="+" />
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-zinc-300 mt-0.5">Role Tracks</div>
                </div>
                <div className="rounded-xl bg-white dark:bg-black/25 border border-slate-200 dark:border-white/10 py-3 px-2 shadow-sm dark:shadow-none">
                  <div className="text-base font-extrabold text-slate-900 dark:text-white">
                    <AnimatedCounter target={65} suffix="+" />
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-zinc-300 mt-0.5">Qs / Role</div>
                </div>
                <div className="rounded-xl bg-white dark:bg-black/25 border border-slate-200 dark:border-white/10 py-3 px-2 shadow-sm dark:shadow-none">
                  <div className="text-base font-extrabold text-slate-900 dark:text-white">
                    <AnimatedCounter target={440} suffix="+" />
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-zinc-300 mt-0.5">Aptitude &amp; Soft</div>
                </div>
              </div>

              <div className="relative z-10 space-y-2.5 text-xs text-slate-700 dark:text-zinc-200">
                {[
                  'Real-time ATS Resume Screening & Guided Builder',
                  'Interactive Daily AI Roadmap with Streak Tracking',
                  'Real-Time AI Career Mentor & Interview Readiness',
                ].map((feat) => (
                  <div key={feat} className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick-Launch Core Workspace Capabilities (Merged from Home) */}
      {onNavigate && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {coreHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                style={{ animationDelay: `${120 + idx * 90}ms` }}
                className="animate-fade-up studio-card rounded-2xl p-6 text-left hover:border-indigo-400/60 dark:hover:border-indigo-500/40 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${item.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </section>
      )}

      {/* Animated Impact Metrics Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {stats.map((st, idx) => (
          <div
            key={st.label}
            style={{ animationDelay: `${220 + idx * 80}ms` }}
            className="animate-fade-up studio-card rounded-2xl p-6 text-center space-y-1.5 hover:-translate-y-1.5 hover:border-indigo-400/50 transition-all duration-300"
          >
            <div className="text-3xl sm:text-4xl font-extrabold brand-text-moving">
              <AnimatedCounter target={st.target} suffix={st.suffix} duration={1500} />
            </div>
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {st.label}
            </div>
          </div>
        ))}
      </section>

      {/* How It Works Journey */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">
            ✨ How <span className="brand-text-moving">Campus2Career</span> Helps You Grow
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            A structured four-step companion from your first resume draft to interview day
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {journeySteps.map((item, idx) => (
            <div
              key={item.step}
              style={{ animationDelay: `${260 + idx * 90}ms` }}
              className="animate-fade-up studio-card rounded-2xl p-5 space-y-3 relative overflow-hidden hover:-translate-y-1 hover:border-indigo-400/40 transition-all duration-300 group"
            >
              <span className="text-3xl font-black text-indigo-500/20 dark:text-indigo-400/20 font-mono group-hover:text-indigo-500/40 transition-colors">
                {item.step}
              </span>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Pillars */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Why Learners Love Career Studio
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                style={{ animationDelay: `${320 + idx * 80}ms` }}
                className="animate-fade-up studio-card rounded-2xl p-6 flex items-start space-x-4 hover:-translate-y-1 hover:border-indigo-400/40 transition-all duration-300 group"
              >
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 ${p.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function ContactView({ user }) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    topic: 'General Feedback',
    message: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    setSubmitting(true);
    try {
      await submitFeedback({
        name: form.name.trim(),
        email: form.email.trim(),
        topic: form.topic,
        message: form.message.trim(),
      });
      setSent(true);
    } catch (err) {
      setError(err.message || 'Could not save your feedback right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="studio-card rounded-2xl p-7 sm:p-8 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-900 dark:text-white">
              Contact & User Feedback
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Share feature requests, report issues, or reach out for support
            </p>
          </div>
        </div>

        {sent ? (
          <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
              Thank you for your feedback!
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-300">
              Your message has been received by our team.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setForm((p) => ({ ...p, message: '' }));
              }}
              className="mt-2 px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-start space-x-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-700 dark:text-rose-300">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className="w-full bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3.5 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  className="w-full bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3.5 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Topic
              </label>
              <select
                value={form.topic}
                onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                className="w-full bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3.5 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
              >
                <option>General Feedback</option>
                <option>Resume Screening Accuracy</option>
                <option>Career Roadmap Suggestion</option>
                <option>Technical Support</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                placeholder="Write your feedback or question here..."
                className="w-full bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3.5 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl btn-primary-glow text-white text-xs font-semibold disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Feedback</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
