import React from 'react';
import {
  FileText,
  FileSearch,
  BookOpen,
  ClipboardCheck,
  Users,
  ArrowRight,
  Map as MapIcon,
  Code2,
} from 'lucide-react';

const CORE_SERVICES = [
  {
    id: 'roadmap',
    title: 'AI Career Roadmap',
    subtitle: 'Daily Guided Path',
    description:
      'Pick your dream role, get a structured phased skill roadmap starting fresh at 0%, and track daily study streaks.',
    icon: MapIcon,
    color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
  {
    id: 'builder',
    title: 'Resume Building',
    subtitle: 'Create & Export ATS Resumes',
    description:
      'Step-by-step resume creation with Classic & Modern templates, AI Target-Role summaries, global phone codes, and vector PDF export.',
    icon: FileText,
    color: 'text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20',
  },
  {
    id: 'checker',
    title: 'Resume Checker (ATS)',
    subtitle: 'Real-Time Match Scoring',
    description:
      'Analyze skills, keywords, whitespace consistency, bullet quality, and tech-safe grammar against your target role.',
    icon: FileSearch,
    color: 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20',
  },
  {
    id: 'courses',
    title: 'Courses & Domain',
    subtitle: 'Tailored Learning Resources',
    description:
      'Explore domain-categorized courses, topics, and hands-on portfolio projects to close skill gaps.',
    icon: BookOpen,
    color: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20',
  },
  {
    id: 'assessment',
    title: 'Course Assessment',
    subtitle: 'Online Skill Evaluation',
    description:
      'Evaluate your technical expertise across key domains with instant scores and personalized gap feedback.',
    icon: ClipboardCheck,
    color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    id: 'softskills',
    title: 'Soft Skills',
    subtitle: 'Communication & Leadership',
    description:
      'Evaluate and strengthen communication, presentation, group discussion, teamwork, and conflict resolution.',
    icon: Users,
    color: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20',
  },
];

const FEATURED_DSA = {
  id: 'dsa',
  title: 'DSA Practice Sheet',
  subtitle: '150 Free Problems • Company Tags',
  description:
    'Master 150 free curated LeetCode interview problems organized by pattern with product & service-based company tags, YouTube solution search, built-in timer, notes, and progress tracking.',
  icon: Code2,
  color: 'text-teal-600 dark:text-teal-400 bg-teal-500/10 border-teal-500/20',
};

export default function ServicesView({ onOpenService }) {
  const DsaIcon = FEATURED_DSA.icon;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto py-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
          Our Services
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2">
          Everything you need for resume creation, ATS screening, daily roadmaps, DSA practice, and skill mastery.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CORE_SERVICES.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenService(item.id)}
              className="relative overflow-hidden studio-card service-spotlight rounded-2xl p-6 text-left hover:border-sky-400/60 dark:hover:border-cyan-400/40 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-20px_rgba(34,211,238,0.22)] transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${item.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                  {item.subtitle}
                </p>
                <h2 className="text-base font-bold text-zinc-900 dark:text-white mt-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {item.title}
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <span>Launch</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}

        {/* Balanced Full-Width Featured Card for DSA Practice Sheet */}
        <button
          type="button"
          onClick={() => onOpenService(FEATURED_DSA.id)}
          className="relative overflow-hidden sm:col-span-2 lg:col-span-3 studio-card service-spotlight rounded-2xl p-6 text-left hover:border-teal-400/70 dark:hover:border-teal-400/45 hover:-translate-y-1 hover:shadow-[0_20px_48px_-22px_rgba(20,184,166,0.24)] transition-all duration-300 group flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start space-x-4">
            <div
              className={`w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 ${FEATURED_DSA.color}`}
            >
              <DsaIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                {FEATURED_DSA.subtitle}
              </p>
              <h2 className="text-base font-bold text-zinc-900 dark:text-white mt-0.5 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                {FEATURED_DSA.title}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-3xl leading-relaxed">
                {FEATURED_DSA.description}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs font-semibold text-teal-600 dark:text-teal-400 flex-shrink-0 sm:pl-4">
            <span>Open DSA Sheet</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>
      </div>
    </div>
  );
}
