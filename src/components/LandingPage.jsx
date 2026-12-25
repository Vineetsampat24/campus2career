import React, { useState, useEffect } from 'react';
import {
  FileSearch,
  Sparkles,
  ArrowRight,
  Map as MapIcon,
  ClipboardCheck,
  FileText,
  Briefcase,
  Code2,
  Brain,
  Flame,
  TrendingUp,
  LogIn,
  UserPlus,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import Footer from './Footer';
import ScrollProgressBar from './ScrollProgressBar';
import AmbientNetworkSvg from './AmbientNetworkSvg';

const SPOTLIGHT_SLIDES = [
  {
    id: 'checker',
    tag: 'Smart ATS Screener',
    headlineTop: 'Screen your resume.',
    headlineAccent: 'Fix every gap fast.',
    accentClass: 'from-cyan-300 via-sky-400 to-indigo-400',
    badgeClass: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10',
    barClass: 'from-cyan-400 to-indigo-500',
    desc: 'Analyze skills, keywords, layout spacing, bullet impact, and domain-safe grammar in seconds with PDF, DOCX, and Camera OCR.',
    cta: 'Try ATS Checker',
  },
  {
    id: 'dsa',
    tag: 'Guided DSA Practice',
    headlineTop: 'Master patterns.',
    headlineAccent: 'Crack tech rounds.',
    accentClass: 'from-emerald-300 via-teal-300 to-cyan-400',
    badgeClass: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
    barClass: 'from-emerald-400 to-teal-400',
    desc: 'Practice curated coding interview problems organized across core patterns with direct LeetCode links and YouTube walkthrough search.',
    cta: 'Start DSA Practice',
  },
  {
    id: 'builder',
    tag: 'Smart AI Resume Builder',
    headlineTop: 'Write with AI.',
    headlineAccent: 'Export vector PDF.',
    accentClass: 'from-violet-300 via-fuchsia-400 to-pink-400',
    badgeClass: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10',
    barClass: 'from-violet-400 to-fuchsia-400',
    desc: 'Generate fresh, non-repeating Target-Role summaries, edit global phone country codes, and export Classic or Modern vector PDFs.',
    cta: 'Build Your Resume',
  },
  {
    id: 'roadmap',
    tag: 'Fresh 30-Day Roadmap',
    headlineTop: 'Pick your goal.',
    headlineAccent: 'Build daily streaks.',
    accentClass: 'from-amber-300 via-orange-300 to-yellow-400',
    badgeClass: 'text-amber-300 border-amber-400/30 bg-amber-500/10',
    barClass: 'from-amber-400 to-orange-400',
    desc: 'Follow structured four-phase skill plans starting cleanly at 0%, log daily check-ins, and unlock 3, 7, 15, and 30-day streak badges.',
    cta: 'Start Your Roadmap',
  },
];

const MARQUEE_ITEMS = [
  'Smart ATS & Grammar Audit',
  'Pattern-Wise DSA Practice',
  'Smart AI Resume Builder',
  'Classic & Modern Vector PDFs',
  'Fresh 30-Day AI Career Roadmaps',
  'Camera Resume OCR (Tesseract)',
  'Post-ATS Job Recommendations',
  '440+ Aptitude & Soft-Skill Tests',
];

export default function LandingPage({ onOpenAuth }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [spot, setSpot] = useState({ x: 65, y: 45, active: false });

  useEffect(() => {
    const timer = setTimeout(() => {
      setSlideIdx((prev) => (prev + 1) % SPOTLIGHT_SLIDES.length);
    }, 4600);
    return () => clearTimeout(timer);
  }, [slideIdx]);

  const currentSlide = SPOTLIGHT_SLIDES[slideIdx];

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const nx = px - 0.5;
    const ny = py - 0.5;
    setTilt({ x: -ny * 12, y: nx * 14 });
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const resetTilt = () => {
    setTilt({ x: 0, y: 0 });
    setSpot((prev) => ({ ...prev, active: false }));
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const features = [
    {
      icon: FileSearch,
      title: 'Smart ATS & Quality Checker',
      desc: 'Audits skills, keywords, spacing, bullet verbs, and domain-whitelisted grammar via PDF, DOCX, or Camera OCR.',
      accent: 'text-cyan-300 bg-cyan-500/10 border-cyan-400/25',
      glow: 'hover:border-cyan-400/50 hover:shadow-[0_20px_50px_-15px_rgba(34,211,238,0.28)]',
    },
    {
      icon: Code2,
      title: 'Curated DSA Practice Sheet',
      desc: 'Pattern-wise coding interview sheet with direct problem links, YouTube solution search, timers & notes.',
      accent: 'text-emerald-300 bg-emerald-500/10 border-emerald-400/25',
      glow: 'hover:border-emerald-400/50 hover:shadow-[0_20px_50px_-15px_rgba(16,185,129,0.28)]',
    },
    {
      icon: FileText,
      title: 'Smart AI Resume Builder',
      desc: 'Switch between Classic ATS Serif and Modern templates with non-repeating Target-Role summaries & vector PDFs.',
      accent: 'text-fuchsia-300 bg-fuchsia-500/10 border-fuchsia-400/25',
      glow: 'hover:border-fuchsia-400/50 hover:shadow-[0_20px_50px_-15px_rgba(217,70,239,0.28)]',
    },
    {
      icon: MapIcon,
      title: 'Fresh 30-Day AI Roadmap',
      desc: 'Structured 4-phase roadmaps starting fresh at 0% with daily check-in reflections and milestone streak badges.',
      accent: 'text-amber-300 bg-amber-500/10 border-amber-400/25',
      glow: 'hover:border-amber-400/50 hover:shadow-[0_20px_50px_-15px_rgba(251,191,36,0.26)]',
    },
    {
      icon: ClipboardCheck,
      title: 'Role & Soft-Skill Quizzes',
      desc: 'Practice 65+ technical questions per track plus 440+ aptitude, verbal, reasoning, and workplace scenarios.',
      accent: 'text-violet-300 bg-violet-500/10 border-violet-400/25',
      glow: 'hover:border-violet-400/50 hover:shadow-[0_20px_50px_-15px_rgba(139,92,246,0.3)]',
    },
    {
      icon: Briefcase,
      title: 'Post-ATS Job Fit & AI Mentor',
      desc: 'Receive focused role recommendations estimated from your ATS scan and chat with a grounded AI Career Mentor.',
      accent: 'text-rose-300 bg-rose-500/10 border-rose-400/25',
      glow: 'hover:border-rose-400/50 hover:shadow-[0_20px_50px_-15px_rgba(244,63,94,0.28)]',
    },
  ];

  return (
    <div className="min-h-screen bg-[#05050a] text-white flex flex-col selection:bg-cyan-400/30 selection:text-cyan-100 overflow-x-hidden">
      <ScrollProgressBar />
      {/* Global Ambient Aurora Canvas */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full bg-indigo-600/20 blur-[140px] animate-aurora" />
        <div className="absolute top-1/3 -right-28 w-[440px] h-[440px] rounded-full bg-cyan-500/15 blur-[140px] animate-aurora-delayed" />
        <div className="absolute -bottom-32 left-1/3 w-[460px] h-[460px] rounded-full bg-fuchsia-600/15 blur-[150px] animate-aurora" />
      </div>

      {/* Floating Glass Top Navigation */}
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-3 pb-2">
        <div className="max-w-7xl mx-auto h-14 px-4 sm:px-5 rounded-full bg-[#0d0d16]/75 backdrop-blur-2xl border border-white/15 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.85)] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('hero-stage')}
            className="flex items-center space-x-2.5 group text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
              <FileSearch className="w-4 h-4 text-white" />
            </div>
            <span className="text-[15px] font-extrabold tracking-tight brand-text-aurora">
              Campus2Career
            </span>
          </button>

          <nav className="hidden md:flex items-center space-x-7 text-xs font-semibold text-zinc-300">
            {[
              ['hero-stage', 'Overview'],
              ['editorial-intro', 'About'],
              ['features-grid', 'Features'],
              ['how-it-works', 'How It Works'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className="relative py-1 hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-cyan-400 after:to-fuchsia-400 hover:after:w-full after:transition-all after:duration-300"
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-zinc-200 hover:text-white bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 transition-all"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Log in</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="relative overflow-hidden inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-lg shadow-indigo-500/30 transition-all hover:scale-[1.04]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer pointer-events-none" />
              <UserPlus className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">Get Started Free</span>
            </button>
          </div>
        </div>
      </header>

      {/* SECTION 1: Luminous Aurora + 3D Rotating Cube Hero Stage */}
      <section id="hero-stage" className="relative z-10 px-4 sm:px-6 pt-3 pb-8">
        <div
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={resetTilt}
          className="max-w-7xl mx-auto relative overflow-hidden rounded-[30px] border border-white/[0.12] bg-gradient-to-br from-[#070a14] via-[#060912] to-[#050811] shadow-[0_40px_110px_-30px_rgba(34,211,238,0.28)] min-h-[570px] lg:min-h-[615px] flex flex-col justify-between p-7 sm:p-12 lg:p-14"
        >
          {/* Delicate top specular edge */}
          <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent pointer-events-none z-20" />

          {/* Cursor-following subtle radial spotlight (desktop hover) */}
          <div
            className="hidden lg:block absolute inset-0 pointer-events-none z-[1] transition-opacity duration-500"
            style={{
              opacity: spot.active ? 1 : 0.35,
              background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(34, 211, 238, 0.13), rgba(99, 102, 241, 0.06) 40%, transparent 72%)`,
            }}
          />

          {/* Animated Backdrop & Luminous Mesh */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <img
              src="/images/landing-3d-hero.jpg"
              alt="3D Career Studio Backdrop"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="w-full h-full object-cover opacity-35 animate-hero-pan"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#05070e] via-[#060a16]/85 to-[#050914]/55" />
            <div className="absolute inset-0 bg-dot-grid opacity-30" />
            <div className="absolute -top-28 right-1/4 w-[420px] h-[420px] rounded-full bg-violet-600/20 blur-[140px] animate-aurora" />
            <div className="absolute -bottom-28 left-1/4 w-[380px] h-[380px] rounded-full bg-cyan-500/20 blur-[140px] animate-aurora-delayed" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto py-4">
            {/* Left Copy Column with Smooth Transition Per Spotlight Slide */}
            <div key={currentSlide.id} className="lg:col-span-6 space-y-6 animate-fade-up">
              <div
                className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border backdrop-blur-md text-xs font-semibold ${currentSlide.badgeClass}`}
              >
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>{currentSlide.tag}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-black tracking-tight leading-[1.04]">
                <span className="text-white block">{currentSlide.headlineTop}</span>
                <span
                  className={`bg-gradient-to-r ${currentSlide.accentClass} bg-clip-text text-transparent block mt-1`}
                >
                  {currentSlide.headlineAccent}
                </span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-lg">
                {currentSlide.desc}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="relative overflow-hidden inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-600 hover:from-cyan-300 hover:to-violet-500 text-white text-xs sm:text-sm font-extrabold shadow-xl shadow-indigo-500/35 transition-all hover:scale-[1.04] group"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shimmer pointer-events-none" />
                  <span className="relative z-10">{currentSlide.cta}</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.15] border border-white/15 hover:border-cyan-400/40 text-white text-xs sm:text-sm font-semibold backdrop-blur-md transition-all"
                >
                  <span>Already have an account? Log in</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-[11px] text-zinc-400">
                <span className="inline-flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>100% Free for Students</span>
                </span>
                <span className="inline-flex items-center space-x-1.5">
                  <Brain className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Deterministic ATS + Smart AI</span>
                </span>
              </div>
            </div>

            {/* Right Interactive 3D Cube + Orbital Rings + AI Network Visual */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center py-6 relative">
              <AmbientNetworkSvg className="absolute -inset-x-10 -inset-y-6 w-[125%] h-[120%] opacity-65 pointer-events-none" />

              <div
                style={{ perspective: '1150px' }}
                className="relative z-10 w-[290px] h-[290px] scale-90 sm:scale-100 flex items-center justify-center"
              >
                {/* Orbital Dashed Rings */}
                <div className="absolute -inset-10 rounded-full border border-dashed border-cyan-400/25 animate-ring-slow pointer-events-none" />
                <div className="absolute -inset-16 rounded-full border border-fuchsia-400/15 animate-ring-reverse pointer-events-none" />
                <div className="absolute -inset-12 rounded-full bg-gradient-to-tr from-cyan-500/20 via-indigo-500/20 to-fuchsia-500/20 blur-2xl pointer-events-none animate-pulse" />

                <div
                  style={{
                    transform: `rotateX(${tilt.x * 0.7}deg) rotateY(${tilt.y * 0.9}deg)`,
                    transition: 'transform 200ms ease-out',
                  }}
                  className="preserve-3d w-full h-full relative"
                >
                  <div className="animate-cube-3d w-full h-full relative">
                    {/* FRONT FACE: ATS Score */}
                    <div
                      style={{ transform: 'rotateY(0deg) translateZ(145px)' }}
                      onClick={() => onOpenAuth('signup')}
                      className="cube-face cursor-pointer rounded-2xl bg-gradient-to-br from-[#13182e]/95 via-[#0e1222]/95 to-[#090b14]/95 border border-cyan-400/45 p-5 flex flex-col justify-between shadow-[inset_0_0_32px_rgba(34,211,238,0.2)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300">
                          Smart ATS Audit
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
                          See matched skills, layout spacing, bullet impact &amp; tech-safe grammar checks.
                        </p>
                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full w-[94%] bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-cyan-300 font-semibold pt-2 border-t border-white/10">
                        <span>PDF • DOCX • Camera OCR</span>
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>

                    {/* RIGHT FACE: DSA 150 + Daily Roadmap */}
                    <div
                      style={{ transform: 'rotateY(90deg) translateZ(145px)' }}
                      onClick={() => onOpenAuth('signup')}
                      className="cube-face cursor-pointer rounded-2xl bg-gradient-to-br from-[#132622]/95 via-[#0e1b18]/95 to-[#080f0e]/95 border border-emerald-400/45 p-5 flex flex-col justify-between shadow-[inset_0_0_32px_rgba(16,185,129,0.2)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                          DSA Practice
                        </span>
                        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[11px] font-extrabold">
                          <Code2 className="w-3 h-3" />
                          <span>18 Patterns</span>
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        <h3 className="text-lg font-extrabold text-white leading-tight">
                          Number-Wise DSA &amp; Streaks
                        </h3>
                        <p className="text-[11px] text-zinc-300 leading-relaxed">
                          Direct LeetCode problems, auto YouTube solution search &amp; 30-day learning badges.
                        </p>
                        <div className="grid grid-cols-7 gap-1 pt-1">
                          {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                            <span
                              key={d}
                              className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300"
                            />
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-emerald-300 font-semibold pt-2 border-t border-white/10">
                        <span>Easy 28 • Med 101 • Hard 21</span>
                        <MapIcon className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>

                    {/* BACK FACE: AI Resume Builder */}
                    <div
                      style={{ transform: 'rotateY(180deg) translateZ(145px)' }}
                      onClick={() => onOpenAuth('signup')}
                      className="cube-face cursor-pointer rounded-2xl bg-gradient-to-br from-[#23142e]/95 via-[#180e22]/95 to-[#0c0812]/95 border border-fuchsia-400/45 p-5 flex flex-col justify-between shadow-[inset_0_0_32px_rgba(217,70,239,0.2)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-fuchsia-300">
                          AI Resume Builder
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/35 text-fuchsia-300 text-[11px] font-extrabold">
                          1-Click PDF
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        <h3 className="text-lg font-extrabold text-white leading-tight">
                          Classic Serif &amp; Modern Pro
                        </h3>
                        <p className="text-[11px] text-zinc-300 leading-relaxed">
                          Generate non-repeating Target-Role summaries with AI &amp; download vector PDFs.
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-fuchsia-300 font-semibold pt-2 border-t border-white/10">
                        <span>All World Phone Codes</span>
                        <FileText className="w-4 h-4 text-fuchsia-400" />
                      </div>
                    </div>

                    {/* LEFT FACE: Technical & Soft Skill Assessments */}
                    <div
                      style={{ transform: 'rotateY(-90deg) translateZ(145px)' }}
                      onClick={() => onOpenAuth('signup')}
                      className="cube-face cursor-pointer rounded-2xl bg-gradient-to-br from-[#241b12]/95 via-[#19130c]/95 to-[#0d0a08]/95 border border-amber-400/45 p-5 flex flex-col justify-between shadow-[inset_0_0_32px_rgba(251,191,36,0.2)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                          Readiness Exams
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/35 text-amber-300 text-[11px] font-extrabold">
                          440+ Questions
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        <h3 className="text-lg font-extrabold text-white leading-tight">
                          Tech, Aptitude &amp; Verbal
                        </h3>
                        <p className="text-[11px] text-zinc-300 leading-relaxed">
                          Practice role-specific quizzes plus Logical Reasoning, Grammar &amp; HR rounds.
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-amber-300 font-semibold pt-2 border-t border-white/10">
                        <span>Instant Score Reports</span>
                        <ClipboardCheck className="w-4 h-4 text-amber-400" />
                      </div>
                    </div>

                    {/* TOP FACE */}
                    <div
                      style={{ transform: 'rotateX(90deg) translateZ(145px)' }}
                      className="cube-face rounded-2xl bg-gradient-to-br from-indigo-950/95 via-[#181434]/95 to-[#0c0c18]/95 border border-indigo-400/35 flex flex-col items-center justify-center text-center p-6"
                    >
                      <Sparkles className="w-8 h-8 text-cyan-400 mb-2 animate-pulse" />
                      <span className="text-base font-extrabold brand-text-aurora">
                        Campus2Career
                      </span>
                      <span className="text-[10px] text-zinc-400 tracking-widest uppercase mt-1">
                        Career Studio
                      </span>
                    </div>

                    {/* BOTTOM FACE */}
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
                          Ask grounded career questions and inspect post-ATS job fit suggestions.
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-rose-300 font-semibold pt-2 border-t border-white/10">
                        <span>MERN • Python • Java • Cloud</span>
                        <Briefcase className="w-4 h-4 text-rose-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-60 h-4 mt-8 rounded-full bg-cyan-500/25 blur-xl pointer-events-none" />
              <p className="text-[10px] font-medium tracking-wider uppercase text-zinc-400 mt-1">
                Hover cube to pause • Click any face to start
              </p>
            </div>
          </div>

          {/* Bottom Spotlight Switcher with Animated Color Progress */}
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
                  <div className="h-[3px] w-full bg-white/10 rounded-full overflow-hidden mb-2.5">
                    <div
                      key={active ? `active-${slideIdx}` : `idle-${s.id}`}
                      className={`h-full rounded-full bg-gradient-to-r ${s.barClass} ${
                        active ? 'animate-spotlight-progress' : 'w-0'
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[11px] font-semibold tracking-wide transition-colors ${
                      active ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'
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

      {/* Infinite Smooth Scrolling Capabilities Ribbon */}
      <div className="relative z-10 py-3 border-y border-white/10 bg-white/[0.02] backdrop-blur-sm overflow-hidden">
        <div className="animate-marquee items-center space-x-8 text-xs font-semibold text-zinc-300">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={`${item}-${i}`} className="inline-flex items-center space-x-3 whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 2: Cohesive Dark Glass Editorial Showcase (Seamless Color Flow) */}
      <section
        id="editorial-intro"
        className="relative z-10 py-14 sm:py-20 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[28px] border border-white/15 bg-gradient-to-br from-[#0e1226]/95 via-[#0b0e1d]/95 to-[#070a14]/95 shadow-[0_30px_90px_-20px_rgba(56,189,248,0.2)] p-8 sm:p-12 lg:p-14">
          <div className="h-[2px] w-full absolute top-0 left-0 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-indigo-500/15 blur-[95px] pointer-events-none" />
          <div className="absolute -left-24 -bottom-24 w-72 h-72 rounded-full bg-cyan-500/15 blur-[95px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h2
                style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}
                className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.12] text-white"
              >
                Your complete career{' '}
                <span className="italic bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent block sm:inline">
                  ATS, DSA &amp; placement powerhouse.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-300">
                <Layers className="w-3.5 h-3.5" />
                <span>ONE UNIFIED WORKSPACE</span>
              </div>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                <strong className="text-white">Campus2Career</strong> helps students, graduates, and job seekers replace guesswork with structure—uniting accurate resume diagnostics, AI-assisted PDF authoring, fresh daily skill roadmaps, and curated interview practice in one calm workspace.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="relative overflow-hidden inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-600 hover:from-cyan-300 hover:to-violet-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/30 transition-all hover:scale-[1.03]"
                >
                  <span className="relative z-10">Create Free Account</span>
                  <ArrowRight className="w-3.5 h-3.5 relative z-10" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="inline-flex items-center space-x-1.5 px-6 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/20 hover:border-cyan-400/50 text-white text-xs font-semibold backdrop-blur-md transition-all"
                >
                  <span>Sign In</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Animated Impact Stats + Glowing Bento Feature Grid */}
      <section id="features-grid" className="relative z-10 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {[
              { target: 65, suffix: '+', label: 'Questions Per Career Role' },
              { target: 440, suffix: '+', label: 'Aptitude, Grammar & Soft Qs' },
            ].map((st, idx) => (
              <div
                key={st.label}
                style={{ animationDelay: `${idx * 90}ms` }}
                className="animate-fade-up rounded-2xl bg-[#0e0e18]/85 backdrop-blur-md border border-white/10 p-6 text-center space-y-1.5 hover:-translate-y-1.5 hover:border-cyan-400/45 hover:shadow-[0_14px_36px_-14px_rgba(34,211,238,0.3)] transition-all duration-300"
              >
                <div className="text-3xl sm:text-4xl font-extrabold brand-text-aurora">
                  <AnimatedCounter target={st.target} suffix={st.suffix} duration={1500} />
                </div>
                <div className="text-xs font-medium text-zinc-400">{st.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Everything Included
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
                  Built to take you from resume draft to offer letter
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
              >
                <span>Unlock all tools free</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 perspective-1200">
              {features.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    onClick={() => onOpenAuth('signup')}
                    style={{ animationDelay: `${idx * 75}ms` }}
                    className={`animate-fade-up cursor-pointer group rounded-2xl bg-[#0e0e18]/90 backdrop-blur-md border border-white/10 p-6 space-y-4 transition-all duration-300 hover:-translate-y-2 ${feat.glow}`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${feat.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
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

          {/* How It Works */}
          <div id="how-it-works" className="space-y-6 pt-4">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                How <span className="brand-text-aurora">Campus2Career</span> Works
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1.5">
                Four structured steps designed for measurable daily placement progress
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  step: '01',
                  title: 'Screen & Diagnose Resume',
                  desc: 'Upload PDF/DOCX or Camera OCR to audit skills, layout, bullets, and grammar in seconds.',
                },
                {
                  step: '02',
                  title: 'Fix & Export Vector PDF',
                  desc: 'Push missing skills into the AI Resume Builder with global phone codes and instant PDF export.',
                },
                {
                  step: '03',
                  title: 'Build Fresh Daily Streaks',
                  desc: 'Start a fresh 30-day AI Career Roadmap from 0% and log study reflections for milestone badges.',
                },
                {
                  step: '04',
                  title: 'Crack DSA & Quizzes',
                  desc: 'Solve curated LeetCode questions with YouTube walkthroughs and 440+ interview assessments.',
                },
              ].map((st) => (
                <div
                  key={st.step}
                  className="rounded-2xl bg-[#0e0e18]/90 border border-white/10 p-5 space-y-2.5 hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-2xl font-black font-mono bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                    {st.step}
                  </span>
                  <h3 className="text-sm font-bold text-white">{st.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Luminous CTA Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950/90 via-[#151336] to-cyan-950/60 border border-white/15 p-8 sm:p-12 text-center space-y-5 shadow-[0_25px_70px_-20px_rgba(34,211,238,0.28)]">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-cyan-300">
              <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>Start Building Momentum Today</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight max-w-2xl mx-auto">
              Ready to upgrade your resume, DSA skills, and career roadmap?
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="relative overflow-hidden inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-600 hover:from-cyan-300 hover:to-violet-500 text-white text-xs sm:text-sm font-extrabold shadow-lg shadow-indigo-500/30 transition-all hover:scale-[1.03]"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer pointer-events-none" />
                <span className="relative z-10">Create Free Account</span>
                <ArrowRight className="w-4 h-4 relative z-10" />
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

      <div className="relative z-10 dark">
        <Footer onNavigate={() => onOpenAuth('signup')} />
      </div>
    </div>
  );
}
