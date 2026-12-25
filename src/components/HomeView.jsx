import React from 'react';
import {
  ArrowRight,
  FileSearch,
  Sparkles,
  CheckCircle2,
  Map as MapIcon,
  ClipboardCheck,
  TrendingUp,
} from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

export default function HomeView({ userName, onExplore, onOpenService, latestScan }) {
  const firstName = (userName || 'there').split(' ')[0];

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
      title: 'Skill Assessments',
      desc: 'Practice 60-question role exams and 40+ soft-skill scenarios per pillar.',
      icon: ClipboardCheck,
      accent: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
      cta: 'Start Practice',
    },
  ];

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Spacious Classy Blurred-Backdrop Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800/80 bg-[#0b1020] text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
        {/* Blurred Atmospheric Backdrop Image */}
        <img
          src="/images/auth-hero.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover blur-[5px] opacity-35 animate-hero-pan pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#060a17]/88 via-[#151230]/78 to-[#071226]/90 pointer-events-none" />
        {/* Continuous Aurora Drift + Orbital Ring */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/25 rounded-full blur-3xl animate-aurora pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-aurora-delayed pointer-events-none" />
        <div className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full border border-indigo-400/20 border-dashed animate-ring-slow pointer-events-none" />
        <div className="absolute inset-0 bg-dot-grid opacity-25 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-indigo-200 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>AI Assisted Career & Resume Studio</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                Welcome, {firstName}!
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-indigo-200/90">
                Build your resume. Master your roadmap.
              </p>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
              Your calm, focused workspace for ATS resume screening, daily career roadmaps, role assessments, and tailored job matching.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onExplore}
                className="relative overflow-hidden inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-400 hover:to-violet-400 text-white text-xs sm:text-sm font-bold tracking-wider uppercase shadow-lg shadow-indigo-500/30 transition-all hover:scale-[1.03] group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer pointer-events-none" />
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => onOpenService('roadmap')}
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold backdrop-blur-sm transition-all hover:-translate-y-0.5"
              >
                <MapIcon className="w-4 h-4 text-amber-300" />
                <span>AI Career Roadmap</span>
              </button>
            </div>
          </div>

          {/* Floating Animated Readiness Card */}
          <div className="lg:col-span-5">
            <div className="animate-float-slow rounded-2xl bg-white/10 backdrop-blur-xl border border-white/15 p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
                  Live Readiness Snapshot
                </span>
                <span className="inline-flex items-center space-x-1 text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-medium">
                  <TrendingUp className="w-3 h-3" />
                  <span>Ready</span>
                </span>
              </div>

              {latestScan ? (
                <div className="p-4 rounded-xl bg-black/30 border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-zinc-300">Latest ATS Score</p>
                    <p className="text-sm font-bold text-white mt-0.5">
                      {latestScan.roleTitle}
                    </p>
                  </div>
                  <div className="text-3xl font-extrabold text-emerald-400">
                    {latestScan.overallScore}%
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-black/30 border border-white/10">
                  <p className="text-xs font-semibold text-white">Start in 60 seconds</p>
                  <p className="text-[11px] text-zinc-300 mt-1">
                    Upload your resume or pick a career goal to unlock personalized insights.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="rounded-xl bg-white/[0.06] border border-white/10 py-2.5 px-2">
                  <div className="text-sm font-extrabold text-white">
                    <AnimatedCounter target={150} suffix="+" />
                  </div>
                  <div className="text-[10px] text-zinc-300">Role Tracks</div>
                </div>
                <div className="rounded-xl bg-white/[0.06] border border-white/10 py-2.5 px-2">
                  <div className="text-sm font-extrabold text-white">
                    <AnimatedCounter target={480} suffix="+" />
                  </div>
                  <div className="text-[10px] text-zinc-300">Tech Quizzes</div>
                </div>
                <div className="rounded-xl bg-white/[0.06] border border-white/10 py-2.5 px-2">
                  <div className="text-sm font-extrabold text-white">
                    <AnimatedCounter target={440} suffix="+" />
                  </div>
                  <div className="text-[10px] text-zinc-300">Aptitude & Soft</div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-zinc-200 pt-1">
                {[
                  'Real-time ATS Resume Screening & Builder',
                  'Daily AI Career Roadmap with Streak Tracking',
                ].map((feat) => (
                  <div key={feat} className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean 3-Card Focus Strip (Uncluttered) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {coreHighlights.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenService(item.id)}
              className="studio-card rounded-2xl p-6 text-left hover:border-indigo-400/60 dark:hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${item.accent}`}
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
    </div>
  );
}
