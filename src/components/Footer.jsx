import React from 'react';
import { FileSearch, Sparkles, ArrowUpRight, Compass, CheckCircle2 } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  const workspaceLinks = [
    { id: 'about', label: 'About Studio' },
    { id: 'services', label: 'All Services' },
    { id: 'roadmap', label: 'AI Career Roadmap' },
    { id: 'checker', label: 'ATS Resume Checker' },
  ];

  const practiceLinks = [
    { id: 'builder', label: 'AI Resume Builder' },
    { id: 'courses', label: 'Courses & Certifications' },
    { id: 'assessment', label: 'Role Assessments' },
    { id: 'softskills', label: 'Aptitude & Soft Skills' },
  ];

  const discoverLinks = [
    { id: 'dsa', label: 'DSA Practice Sheet' },
    { id: 'jobs', label: 'Job Matches' },
    { id: 'roles', label: '157+ Role Benchmarks' },
    { id: 'contact', label: 'Contact & Feedback' },
  ];

  return (
    <footer className="mt-16 relative border-t border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#09090f]/95 backdrop-blur-xl">
      {/* Subtle Top Gradient Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand & Summary Column */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('about')}
              className="inline-flex items-center space-x-3 group text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-amber-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 group-hover:rotate-3 transition-transform">
                <FileSearch className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="text-lg font-extrabold tracking-tight brand-text-moving block leading-tight">
                  Campus2Career
                </span>
                <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 tracking-widest uppercase">
                  Career &amp; Resume Studio
                </span>
              </div>
            </button>

            <p className="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-sm">
              Your structured companion for ATS resume screening, AI-assisted resume building, daily career roadmaps, free certifications, and technical + soft-skill mastery.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" />
                <span>Guided Career Intelligence</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-3 h-3" />
                <span>157+ Career Paths</span>
              </span>
            </div>
          </div>

          {/* 3 Balanced Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Workspace
              </div>
              <ul className="space-y-2">
                {workspaceLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate && onNavigate(link.id)}
                      className="group inline-flex items-center space-x-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-white transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Learn &amp; Practice
              </div>
              <ul className="space-y-2">
                {practiceLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate && onNavigate(link.id)}
                      className="group inline-flex items-center space-x-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-white transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Explore &amp; Support
              </div>
              <ul className="space-y-2">
                {discoverLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate && onNavigate(link.id)}
                      className="group inline-flex items-center space-x-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-white transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('roadmap')}
                className="mt-2 inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold shadow-sm transition-colors"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Launch Roadmap</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <p>© {year} Campus2Career. Designed for clarity, daily momentum, and career growth.</p>
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500">
            ATS Resume Audit • AI Career Roadmap • Free Certifications &amp; Assessments
          </p>
        </div>
      </div>
    </footer>
  );
}
