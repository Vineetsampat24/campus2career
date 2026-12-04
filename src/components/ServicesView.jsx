import React from 'react';
import {
  FileText,
  FileSearch,
  BookOpen,
  ClipboardCheck,
  Users,
  Briefcase,
  ArrowRight,
  Compass,
  Map as MapIcon,
  Code2,
} from 'lucide-react';

const SERVICES = [
  {
    id: 'roadmap',
    title: 'AI Career Roadmap',
    subtitle: 'Daily Guided Path',
    description:
      'Pick your dream role, get a structured phased skill roadmap, and track daily study streaks and progress.',
    icon: MapIcon,
    color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
  {
    id: 'builder',
    title: 'Resume Building',
    subtitle: 'Create & Export ATS Resumes',
    description:
      'Step-by-step intuitive resume creation with modern templates, live preview, and instant PDF export.',
    icon: FileText,
    color: 'text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20',
  },
  {
    id: 'checker',
    title: 'Resume Checker (ATS)',
    subtitle: 'Real-Time Match Scoring',
    description:
      'Analyze formatting consistency, relevant keywords, and match percentage against your target role.',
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
  {
    id: 'jobs',
    title: 'Job Recommendations',
    subtitle: 'Personalized Role Matching',
    description:
      'Discover job roles matched to your resume skills, assessment results, and career interests.',
    icon: Briefcase,
    color: 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20',
  },
  {
    id: 'roles',
    title: 'Role Benchmarks',
    subtitle: '150+ Career Profiles',
    description:
      'Browse essential skills, market adoption trends, and career fit across 150+ industry tech roles.',
    icon: Compass,
    color: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    id: 'dsa',
    title: 'DSA Practice Sheet',
    subtitle: '150 Number-Wise Problems',
    description:
      'Master 150 curated LeetCode interview problems by pattern or problem number with direct YouTube solutions & notes.',
    icon: Code2,
    color: 'text-teal-600 dark:text-teal-400 bg-teal-500/10 border-teal-500/20',
  },
];

export default function ServicesView({ onOpenService }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto py-2">
        <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20 mb-3">
          ✨ Career Guidance Suite
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
          Our Services
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2">
          Everything you need for resume creation, ATS screening, daily roadmaps, and skill mastery.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SERVICES.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenService(item.id)}
              className="studio-card rounded-2xl p-6 text-left hover:border-indigo-400 dark:hover:border-indigo-500/40 hover:-translate-y-1 transition-all group flex flex-col justify-between"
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
      </div>
    </div>
  );
}
