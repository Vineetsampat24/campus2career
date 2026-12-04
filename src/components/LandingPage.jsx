import React, { useState, useEffect } from 'react';
import {
  FileSearch,
  Sparkles,
  ArrowRight,
  Map as MapIcon,
  ClipboardCheck,
  FileText,
  Compass,
  Briefcase,
  Brain,
  CheckCircle2,
  Flame,
  TrendingUp,
  LogIn,
  UserPlus,
  Layers,
} from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import Footer from './Footer';

const SPOTLIGHT_SLIDES = [
  {
    id: 'checker',
    tag: 'AI ATS Screener',
    headlineTop: 'Screen your resume.',
    headlineAccent: 'See every gap.',
    desc: 'Upload your resume against any role benchmark and uncover matched skills, missing competencies, and instant ATS scoring.',
    cta: 'Try ATS Checker',
    cardTitle: 'ATS Compatibility Score',
    metric: '94%',
    sub: 'Top Tier Candidate Match',
  },
  {
    id: 'roadmap',
    tag: 'Daily AI Roadmap',
    headlineTop: 'Pick your goal.',
    headlineAccent: 'Build daily streaks.',
    desc: 'Choose from 157+ career paths, follow structured learning phases, check in daily, and watch your readiness grow.',
    cta: 'Start Your Roadmap',
    cardTitle: 'Full Stack Developer Path',
    metric: '12 Days',
    sub: 'Active Daily Streak • Phase 2',
  },
  {
    id: 'builder',
    tag: 'Guided Resume Builder',
    headlineTop: 'Write with AI.',
    headlineAccent: 'Export crisp PDF.',
    desc: 'Generate tailored summaries and action-verb project bullets cleanly, preview Classic Serif layouts live, and download PDFs instantly.',
    cta: 'Build Your Resume',
    cardTitle: 'Classic Serif PDF Ready',
    metric: '1-Click',
    sub: 'Clean Selectable Vector Export',
  },
  {
    id: 'assessment',
    tag: 'Role & Soft Assessments',
    headlineTop: 'Practice smarter.',
    headlineAccent: 'Ace the interview.',
    desc: 'Train across 65+ technical questions per career role and 440+ Logical Reasoning, Grammar, Quantitative, and Behavioral scenarios.',
    cta: 'Take Practice Test',
    cardTitle: 'Interview Readiness Hub',
    metric: '157 Roles',
    sub: 'Tech + Aptitude + Workplace Pillars',
  },
];

export default function LandingPage({ onOpenAuth }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setSlideIdx((prev) => (prev + 1) % SPOTLIGHT_SLIDES.length);
    }, 4500);
    return () => clearTimeout(timer);
  }, [slideIdx]);

  const currentSlide = SPOTLIGHT_SLIDES[slideIdx];

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10, y: nx * 12 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const features = [
    {
      icon: FileSearch,
      title: 'ATS Resume Screener',
      desc: 'Compare your resume against 157+ industry career benchmarks with instant skill-gap diagnostics.',
      accent: 'text-amber-400 bg-amber-500/10 border-amber-400/25',
    },
    {
      icon: MapIcon,
      title: 'Daily AI Career Roadmap',
      desc: 'Select your dream career, unlock step-by-step skill milestones, and check in daily to keep streaks alive.',
      accent: 'text-indigo-400 bg-indigo-500/10 border-indigo-400/25',
    },
    {
      icon: FileText,
      title: 'AI Resume Builder & PDF',
      desc: 'Craft structured academic serif resumes with AI summaries, bullet polishing, and one-click PDF downloads.',
      accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-400/25',
    },
    {
      icon: ClipboardCheck,
      title: 'Role Technical Quizzes',
      desc: 'Every single one of our 157 roles features 65+ tailored technical interview questions with explanations.',
      accent: 'text-violet-400 bg-violet-500/10 border-violet-400/25',
    },
    {
      icon: Brain,
      title: 'Aptitude, Verbal & Soft Skills',
      desc: '40+ questions per pillar across Logical Reasoning, Grammar, Quant, Leadership, Communication & more.',
      accent: 'text-sky-400 bg-sky-500/10 border-sky-400/25',
    },
    {
      icon: Briefcase,
      title: 'AI Mentor & Role Matching',
      desc: 'Chat in real time for grounded career guidance and discover roles matched to your evolving skillset.',
      accent: 'text-rose-400 bg-rose-500/10 border-rose-400/25',
    },
  ];

  return (
    <div className="min-h-screen bg-[#07070b] text-white flex flex-col selection:bg-amber-400/30 selection:text-amber-100">
      {/* Floating Top Navigation Bar (Clean Pill & Action Style) */}
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-3 pb-2">
        <div className="max-w-7xl mx-auto h-14 px-4 sm:px-5 rounded-full bg-[#101018]/80 backdrop-blur-2xl border border-white/15 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.75)] flex items-center justify-between gap-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => scrollToSection('hero-stage')}
            className="flex items-center space-x-2.5 group text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-amber-400 flex items-center justify-center shadow-md shadow-indigo-500/25 group-hover:scale-105 group-hover:rotate-3 transition-transform">
              <FileSearch className="w-4 h-4 text-white" />
            </div>
            <span className="text-[15px] font-extrabold tracking-tight brand-text-moving-hero">
              Campus2Career
            </span>
          </button>

          {/* Center Nav Links */}
          <nav className="hidden md:flex items-center space-x-6 text-xs font-medium text-zinc-300">
            <button
              type="button"
              onClick={() => scrollToSection('hero-stage')}
              className="hover:text-white transition-colors"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('editorial-intro')}
              className="hover:text-white transition-colors"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('features-grid')}
              className="hover:text-white transition-colors"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="hover:text-white transition-colors"
            >
              How It Works
            </button>
          </nav>

          {/* Right Auth Actions: Login + Sign Up */}
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-zinc-200 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 transition-all"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Log in</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full text-xs font-bold text-zinc-950 bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 shadow-lg shadow-amber-500/25 transition-all hover:scale-[1.03]"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Sign up</span>
            </button>
          </div>
        </div>
      </header>

      {/* SECTION 1: Full-Bleed Continuous 3D Motion Hero Banner (sloosh.ai inspired) */}
      <section id="hero-stage" className="px-4 sm:px-6 pt-3 pb-10">
        <div
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={resetTilt}
          className="max-w-7xl mx-auto relative overflow-hidden rounded-[28px] border border-white/15 bg-[#0c0c14] shadow-[0_30px_90px_-20px_rgba(79,70,229,0.35)] min-h-[560px] lg:min-h-[600px] flex flex-col justify-between p-7 sm:p-12 lg:p-14"
        >
          {/* Animated 3D Studio Backdrop Image */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <img
              src="/images/landing-3d-hero.jpg"
              alt="3D Career Studio Backdrop"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="w-full h-full object-cover opacity-55 animate-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#07070d] via-[#0a0a14]/85 to-[#07070d]/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-transparent to-[#07070d]/40" />
            <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-indigo-500/25 blur-[120px] animate-pulse" />
            <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-amber-500/20 blur-[120px] animate-pulse" />
          </div>

          {/* Main Grid: Copy Left + Interactive 3D Floating Cards Right */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto py-4">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-md text-xs font-semibold text-amber-300">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>{currentSlide.tag}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-black tracking-tight leading-[1.04]">
                <span className="text-white block">{currentSlide.headlineTop}</span>
                <span className="text-amber-400 block mt-1">{currentSlide.headlineAccent}</span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-lg">
                {currentSlide.desc}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="relative overflow-hidden inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-zinc-950 text-xs sm:text-sm font-extrabold shadow-xl shadow-amber-500/25 transition-all hover:scale-[1.03] group"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shimmer pointer-events-none" />
                  <span>{currentSlide.cta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white text-xs sm:text-sm font-semibold backdrop-blur-md transition-all"
                >
                  <span>Already have an account? Log in</span>
                </button>
              </div>
            </div>

            {/* Right Interactive 3D Rotating Glass Showcase Cube */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center py-6">
              <div
                style={{ perspective: '1100px' }}
                className="relative w-[290px] h-[290px] scale-90 sm:scale-100 flex items-center justify-center"
              >
                {/* Ambient Orbit Glow Ring */}
                <div className="absolute -inset-12 rounded-full bg-gradient-to-tr from-indigo-500/20 via-violet-500/15 to-amber-500/20 blur-2xl pointer-events-none animate-pulse" />

                {/* 3D Rotating Cube (290px size -> translateZ = 145px) */}
                <div
                  style={{
                    transform: `rotateX(${tilt.x * 0.6}deg) rotateY(${tilt.y * 0.8}deg)`,
                    transition: 'transform 220ms ease-out',
                  }}
                  className="preserve-3d w-full h-full relative"
                >
                  <div className="animate-cube-3d w-full h-full relative">
                    {/* FRONT FACE: ATS Score */}
                    <div
                      style={{ transform: 'rotateY(0deg) translateZ(145px)' }}
                      onClick={() => onOpenAuth('signup')}
                      className="cube-face cursor-pointer rounded-2xl bg-gradient-to-br from-[#151526]/95 via-[#10101c]/95 to-[#0b0b14]/95 border border-indigo-400/40 p-5 flex flex-col justify-between shadow-[inset_0_0_30px_rgba(99,102,241,0.18)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                          ATS Screener
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[11px] font-extrabold">
                          94% Match
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        <h3 className="text-lg font-extrabold text-white leading-tight">
                          Instant Resume Diagnostics
                        </h3>
                        <p className="text-[11px] text-zinc-300 leading-relaxed">
                          See matched skills, missing keywords &amp; live ATS parseability score.
                        </p>
                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full w-[94%] bg-gradient-to-r from-emerald-400 to-teal-300 rounded-full" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-indigo-300 font-semibold pt-2 border-t border-white/10">
                        <span>162+ Role Benchmarks</span>
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>

                    {/* RIGHT FACE: Daily AI Roadmap */}
                    <div
                      style={{ transform: 'rotateY(90deg) translateZ(145px)' }}
                      onClick={() => onOpenAuth('signup')}
                      className="cube-face cursor-pointer rounded-2xl bg-gradient-to-br from-[#1b152a]/95 via-[#12101f]/95 to-[#0b0b14]/95 border border-amber-400/40 p-5 flex flex-col justify-between shadow-[inset_0_0_30px_rgba(245,158,11,0.18)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                          AI Career Roadmap
                        </span>
                        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/35 text-amber-300 text-[11px] font-extrabold">
                          <Flame className="w-3 h-3" />
                          <span>15d Streak</span>
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        <h3 className="text-lg font-extrabold text-white leading-tight">
                          Daily Learning &amp; Badges
                        </h3>
                        <p className="text-[11px] text-zinc-300 leading-relaxed">
                          Unlock 7-day, 15-day &amp; 30-day milestone badges as you grow.
                        </p>
                        <div className="grid grid-cols-7 gap-1 pt-1">
                          {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                            <span
                              key={d}
                              className="h-2 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300"
                            />
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-amber-300 font-semibold pt-2 border-t border-white/10">
                        <span>MERN • Python • PHP • Java</span>
                        <MapIcon className="w-4 h-4 text-amber-400" />
                      </div>
                    </div>

                    {/* BACK FACE: AI Resume Builder */}
                    <div
                      style={{ transform: 'rotateY(180deg) translateZ(145px)' }}
                      onClick={() => onOpenAuth('signup')}
                      className="cube-face cursor-pointer rounded-2xl bg-gradient-to-br from-[#101c26]/95 via-[#0e141e]/95 to-[#090d14]/95 border border-sky-400/40 p-5 flex flex-col justify-between shadow-[inset_0_0_30px_rgba(56,189,248,0.18)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-sky-300">
                          AI Resume Builder
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/35 text-sky-300 text-[11px] font-extrabold">
                          1-Click PDF
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        <h3 className="text-lg font-extrabold text-white leading-tight">
                          Classic Serif &amp; Modern Pro
                        </h3>
                        <p className="text-[11px] text-zinc-300 leading-relaxed">
                          Generate crisp summaries with AI, customize layout &amp; download vector PDFs.
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-sky-300 font-semibold pt-2 border-t border-white/10">
                        <span>Camera OCR &amp; Auto-Crop</span>
                        <FileText className="w-4 h-4 text-sky-400" />
                      </div>
                    </div>

                    {/* LEFT FACE: Technical & Soft Skill Assessments */}
                    <div
                      style={{ transform: 'rotateY(-90deg) translateZ(145px)' }}
                      onClick={() => onOpenAuth('signup')}
                      className="cube-face cursor-pointer rounded-2xl bg-gradient-to-br from-[#13201b]/95 via-[#0f1715]/95 to-[#090e0d]/95 border border-emerald-400/40 p-5 flex flex-col justify-between shadow-[inset_0_0_30px_rgba(16,185,129,0.18)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                          Readiness Exams
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[11px] font-extrabold">
                          65+ Qs / Role
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        <h3 className="text-lg font-extrabold text-white leading-tight">
                          Tech, Aptitude &amp; Verbal
                        </h3>
                        <p className="text-[11px] text-zinc-300 leading-relaxed">
                          Practice role-specific quizzes plus 440+ Reasoning, Grammar &amp; HR questions.
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-emerald-300 font-semibold pt-2 border-t border-white/10">
                        <span>Free Practice &amp; Certificates</span>
                        <ClipboardCheck className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>

                    {/* TOP FACE: Brand Cap */}
                    <div
                      style={{ transform: 'rotateX(90deg) translateZ(145px)' }}
                      className="cube-face rounded-2xl bg-gradient-to-br from-indigo-950/95 via-[#181434]/95 to-[#0c0c18]/95 border border-indigo-400/35 flex flex-col items-center justify-center text-center p-6"
                    >
                      <Sparkles className="w-8 h-8 text-amber-400 mb-2 animate-pulse" />
                      <span className="text-base font-extrabold brand-text-moving-hero">
                        Campus2Career
                      </span>
                      <span className="text-[10px] text-zinc-400 tracking-widest uppercase mt-1">
                        Career Studio
                      </span>
                    </div>

                    {/* BOTTOM FACE: AI Career Mentor & Job Fit */}
                    <div
                      style={{ transform: 'rotateX(-90deg) translateZ(145px)' }}
                      onClick={() => onOpenAuth('signup')}
                      className="cube-face cursor-pointer rounded-2xl bg-gradient-to-br from-[#1f1325]/95 via-[#140e1c]/95 to-[#0a0810]/95 border border-rose-400/40 p-5 flex flex-col justify-between shadow-[inset_0_0_30px_rgba(244,63,94,0.18)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-rose-300">
                          Career Mentor
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/35 text-rose-300 text-[11px] font-extrabold">
                          Real-Time AI
                        </span>
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-lg font-extrabold text-white leading-tight">
                          Job Role Fit &amp; Guidance
                        </h3>
                        <p className="text-[11px] text-zinc-300 leading-relaxed">
                          Ask grounded career questions and discover top-fit job roles for your skills.
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-rose-300 font-semibold pt-2 border-t border-white/10">
                        <span>MERN • Python • PHP • Java</span>
                        <Briefcase className="w-4 h-4 text-rose-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ground Shadow & Interaction Hint */}
              <div className="w-56 h-4 mt-8 rounded-full bg-indigo-500/25 blur-xl pointer-events-none" />
              <p className="text-[10px] font-medium tracking-wider uppercase text-zinc-400 mt-1">
                Hover cube to pause • Click any face to start
              </p>
            </div>
          </div>

          {/* Bottom Spotlight Progress Switcher */}
          <div className="relative z-10 pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
            {SPOTLIGHT_SLIDES.map((s, idx) => {
              const active = idx === slideIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className="text-left group focus:outline-none"
                >
                  <div className="h-[2px] w-full bg-white/15 rounded-full overflow-hidden mb-2.5">
                    <div
                      key={active ? `active-${slideIdx}` : `idle-${s.id}`}
                      className={`h-full rounded-full bg-amber-400 ${
                        active ? 'animate-spotlight-progress' : 'w-0'
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[11px] font-semibold tracking-wide transition-colors ${
                      active ? 'text-amber-400' : 'text-zinc-500 group-hover:text-zinc-300'
                    }`}
                  >
                    {s.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: Warm Editorial Intro (allhome.in inspired typography contrast!) */}
      <section
        id="editorial-intro"
        className="bg-[#faf7f2] text-zinc-900 py-20 sm:py-28 px-4 sm:px-6 border-b border-zinc-200"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h2
              style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}
              className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.12] text-zinc-900"
            >
              Your complete career{' '}
              <span className="italic text-amber-700 block sm:inline">
                guidance, ATS &amp; skill mastery powerhouse.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
              ONE UNIFIED WORKSPACE
            </div>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              <strong className="text-zinc-900">Campus2Career</strong> helps students, graduates, and working professionals replace guesswork with structure—combining honest resume diagnostics, AI-assisted writing, daily skill roadmaps, and real interview prep in one place.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold transition-all"
              >
                <span>Create Free Account</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="inline-flex items-center space-x-1.5 px-5 py-2.5 rounded-full border border-zinc-300 hover:border-zinc-900 text-zinc-800 text-xs font-semibold transition-all"
              >
                <span>Sign In</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Animated Impact Stats + 3D Hover Feature Bento */}
      <section id="features-grid" className="py-20 px-4 sm:px-6 bg-[#07070b]">
        <div className="max-w-7xl mx-auto space-y-14">
          {/* Animated Impact Counters */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { target: 157, suffix: '+', label: 'Career Role Benchmarks' },
              { target: 1200, suffix: '+', label: 'Mapped Industry Skills' },
              { target: 65, suffix: '+', label: 'Questions Per Career Role' },
              { target: 440, suffix: '+', label: 'Aptitude, Grammar & Soft Qs' },
            ].map((st) => (
              <div
                key={st.label}
                className="rounded-2xl bg-[#101018] border border-white/10 p-6 text-center space-y-1.5 hover:-translate-y-1.5 hover:border-amber-400/40 transition-all duration-300"
              >
                <div className="text-3xl sm:text-4xl font-extrabold brand-text-moving-hero">
                  <AnimatedCounter target={st.target} suffix={st.suffix} duration={1600} />
                </div>
                <div className="text-xs font-medium text-zinc-400">{st.label}</div>
              </div>
            ))}
          </div>

          {/* 3D Interactive Feature Grid */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Everything Included
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
                  Built to take you from resume draft to offer letter
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
              >
                <span>Unlock all tools free</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 perspective-1200">
              {features.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    onClick={() => onOpenAuth('signup')}
                    className="cursor-pointer group rounded-2xl bg-[#101018] border border-white/10 hover:border-indigo-400/50 p-6 space-y-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_-15px_rgba(99,102,241,0.3)]"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${feat.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 5: How It Works + Bottom CTA */}
          <div id="how-it-works" className="space-y-6 pt-4">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                How <span className="brand-text-moving-hero">Campus2Career</span> Works
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1.5">
                Four structured steps designed for measurable daily progress
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  step: '01',
                  title: 'Create Your Profile',
                  desc: 'Sign up free and choose your target career role across 157+ guided tracks.',
                },
                {
                  step: '02',
                  title: 'Build & Screen Resume',
                  desc: 'Use the AI Resume Builder & ATS Screener to spot and close keyword gaps.',
                },
                {
                  step: '03',
                  title: 'Daily AI Roadmap',
                  desc: 'Check off skill milestones and log study reflections daily to build streaks.',
                },
                {
                  step: '04',
                  title: 'Master Assessments',
                  desc: 'Practice 65+ role questions and 440+ aptitude & soft-skill interview scenarios.',
                },
              ].map((st) => (
                <div
                  key={st.step}
                  className="rounded-2xl bg-[#101018] border border-white/10 p-5 space-y-2.5 hover:border-amber-400/35 transition-colors"
                >
                  <span className="text-2xl font-black font-mono text-amber-400/50">
                    {st.step}
                  </span>
                  <h3 className="text-sm font-bold text-white">{st.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Launch Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950/90 via-[#1b1442] to-amber-950/50 border border-white/15 p-8 sm:p-12 text-center space-y-5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-amber-300">
              <Flame className="w-3.5 h-3.5" />
              <span>Start Building Momentum Today</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight max-w-2xl mx-auto">
              Ready to upgrade your resume and career roadmap?
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-zinc-950 text-xs sm:text-sm font-extrabold shadow-lg shadow-amber-500/25 transition-all"
              >
                <span>Create Free Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold transition-all"
              >
                <span>Sign In</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="dark">
        <Footer onNavigate={() => onOpenAuth('signup')} />
      </div>
    </div>
  );
}
