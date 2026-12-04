import React, { useState, useEffect, useMemo } from 'react';
import {
  Map as MapIcon,
  Sparkles,
  Flame,
  Clock,
  CheckCircle2,
  Circle,
  PlayCircle,
  Plus,
  Trash2,
  ExternalLink,
  FolderGit2,
  Search,
  ChevronDown,
  ChevronUp,
  CalendarDays,
  Loader2,
  Target,
  ArrowRight,
  Send,
  Award,
  Trophy,
  Crown,
  Lock,
  RotateCcw,
} from 'lucide-react';
import {
  fetchRoadmaps,
  createCareerRoadmap,
  updateRoadmapMilestone,
  logRoadmapCheckIn,
  resetCareerRoadmap,
  deleteCareerRoadmap,
  fetchKnowledgeRoles,
} from '../services/api';

const QUICK_CAREER_PATHS = [
  {
    title: 'Full Stack MERN Developer',
    tagline: 'MongoDB, Express, React & Node.js',
    badge: 'MERN',
    gradient: 'from-indigo-500 to-violet-500',
  },
  {
    title: 'Python Full Stack Developer',
    tagline: 'Python, Django / FastAPI, React & SQL',
    badge: 'Python Stack',
    gradient: 'from-sky-500 to-indigo-600',
  },
  {
    title: 'PHP Full Stack Developer',
    tagline: 'PHP 8, Laravel, MySQL & modern frontend',
    badge: 'PHP / Laravel',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    title: 'Java Full Stack Developer',
    tagline: 'Java, Spring Boot, SQL & React / Angular',
    badge: 'Java Spring',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    title: 'Senior Frontend Engineer (React)',
    tagline: 'Design systems, UI architecture & speed',
    badge: 'UI / UX',
    gradient: 'from-sky-500 to-indigo-500',
  },
  {
    title: 'Backend Engineer (Node.js)',
    tagline: 'Scalable APIs, auth, caching & databases',
    badge: 'Systems',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'AI / ML Engineer',
    tagline: 'LLM pipelines, RAG, Python & intelligent apps',
    badge: 'High Growth',
    gradient: 'from-amber-500 to-rose-500',
  },
  {
    title: 'Data Engineer',
    tagline: 'Pipelines, warehousing, SQL & analytics',
    badge: 'Data',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    title: 'DevOps & Cloud Engineer',
    tagline: 'Docker, Kubernetes, CI/CD & cloud scale',
    badge: 'Cloud',
    gradient: 'from-violet-500 to-fuchsia-500',
  },
  {
    title: 'Cybersecurity Analyst',
    tagline: 'AppSec, cloud hardening & threat defense',
    badge: 'Security',
    gradient: 'from-rose-500 to-orange-500',
  },
  {
    title: 'QA / Test Automation Engineer',
    tagline: 'Automated E2E, integration & quality gates',
    badge: 'Quality',
    gradient: 'from-teal-500 to-emerald-500',
  },
];

const MOODS = [
  { id: 'Focused', label: '⚡ Focused' },
  { id: 'Confident', label: '🚀 Confident' },
  { id: 'Learning', label: '🧠 Learning' },
  { id: 'Determined', label: '💪 Pushing' },
];

const STREAK_BADGES = [
  {
    days: 3,
    title: 'Starter Spark',
    subtitle: '3-Day Consistency',
    icon: Flame,
    unlockedStyle:
      'bg-gradient-to-br from-amber-500/15 to-orange-500/10 border-amber-500/40 text-amber-600 dark:text-amber-300',
    iconBg: 'bg-amber-500 text-white shadow-amber-500/30',
  },
  {
    days: 7,
    title: '7-Day Achiever',
    subtitle: '1 Full Week Streak',
    icon: Award,
    unlockedStyle:
      'bg-gradient-to-br from-emerald-500/15 to-teal-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300',
    iconBg: 'bg-emerald-500 text-white shadow-emerald-500/30',
  },
  {
    days: 15,
    title: '15-Day Builder',
    subtitle: 'Fortnight Momentum',
    icon: Trophy,
    unlockedStyle:
      'bg-gradient-to-br from-indigo-500/15 to-violet-500/10 border-indigo-500/40 text-indigo-700 dark:text-indigo-300',
    iconBg: 'bg-indigo-600 text-white shadow-indigo-500/30',
  },
  {
    days: 30,
    title: '30-Day Champion',
    subtitle: 'Mastery Dedication',
    icon: Crown,
    unlockedStyle:
      'bg-gradient-to-br from-amber-400/20 via-yellow-500/15 to-rose-500/10 border-amber-400/50 text-amber-700 dark:text-amber-200',
    iconBg: 'bg-gradient-to-tr from-amber-500 to-yellow-400 text-zinc-950 shadow-amber-500/30',
  },
];

export default function RoadmapView() {
  const [roadmaps, setRoadmaps] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showBuilderModal, setShowBuilderModal] = useState(false);

  // Role Picker state
  const [customRoleInput, setCustomRoleInput] = useState('');
  const [roleMatches, setRoleMatches] = useState([]);

  // Phase accordion state
  const [collapsedPhases, setCollapsedPhases] = useState({});
  const [expandedMilestones, setExpandedMilestones] = useState({});

  // Custom milestone inline form
  const [addingPhase, setAddingPhase] = useState(null);
  const [customMilestoneTitle, setCustomMilestoneTitle] = useState('');

  // Daily Check-in state
  const [checkInSummary, setCheckInSummary] = useState('');
  const [checkInHours, setCheckInHours] = useState(1.5);
  const [checkInMood, setCheckInMood] = useState('Focused');
  const [checkInMilestoneId, setCheckInMilestoneId] = useState('');
  const [checkInMarkDone, setCheckInMarkDone] = useState(false);
  const [submittingCheckIn, setSubmittingCheckIn] = useState(false);
  const [toast, setToast] = useState('');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const loadRoadmaps = async () => {
    setLoading(true);
    try {
      const res = await fetchRoadmaps();
      const list = res.roadmaps || [];
      setRoadmaps(list);
      if (list.length > 0 && !activeId) {
        setActiveId(list[0]._id || list[0].id);
      }
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoadmaps();
  }, []);

  useEffect(() => {
    let active = true;
    const q = customRoleInput.trim();
    if (q.length < 2) {
      setRoleMatches([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetchKnowledgeRoles({ q, limit: 8 });
        if (active) setRoleMatches(res.roles || []);
      } catch {
        // Ignore
      }
    }, 150);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [customRoleInput]);

  const activeRoadmap = useMemo(
    () => roadmaps.find((r) => (r._id || r.id) === activeId) || roadmaps[0] || null,
    [roadmaps, activeId]
  );

  const handleGenerateRoadmap = async (roleName) => {
    const clean = (roleName || customRoleInput).trim();
    if (!clean || creating) return;

    setCreating(true);
    try {
      const res = await createCareerRoadmap(clean);
      if (res.roadmap) {
        setRoadmaps((prev) => [res.roadmap, ...prev]);
        setActiveId(res.roadmap._id || res.roadmap.id);
        setShowBuilderModal(false);
        setCustomRoleInput('');
        notify(`Generated AI Career Roadmap for "${res.roadmap.roleTitle}" ✨`);
      }
    } catch (err) {
      notify(err.message || 'Failed to create roadmap');
    } finally {
      setCreating(false);
    }
  };

  const handleCycleStatus = async (milestone) => {
    if (!activeRoadmap) return;
    const rId = activeRoadmap._id || activeRoadmap.id;
    const nextStatus =
      milestone.status === 'todo'
        ? 'in-progress'
        : milestone.status === 'in-progress'
          ? 'done'
          : 'todo';

    // Optimistic update
    setRoadmaps((prev) =>
      prev.map((rm) => {
        if ((rm._id || rm.id) !== rId) return rm;
        return {
          ...rm,
          milestones: rm.milestones.map((m) =>
            m.id === milestone.id ? { ...m, status: nextStatus } : m
          ),
        };
      })
    );

    try {
      const res = await updateRoadmapMilestone(rId, {
        milestoneId: milestone.id,
        status: nextStatus,
      });
      if (res.roadmap) {
        setRoadmaps((prev) =>
          prev.map((rm) => ((rm._id || rm.id) === rId ? res.roadmap : rm))
        );
      }
    } catch {
      // Revert on failure
      loadRoadmaps();
    }
  };

  const handleAddCustomMilestone = async (phaseIndex) => {
    if (!activeRoadmap || !customMilestoneTitle.trim()) return;
    const rId = activeRoadmap._id || activeRoadmap.id;
    try {
      const res = await updateRoadmapMilestone(rId, {
        newMilestone: {
          phaseIndex,
          title: customMilestoneTitle.trim(),
          priority: 'Custom Goal',
          estimatedHours: 6,
        },
      });
      if (res.roadmap) {
        setRoadmaps((prev) =>
          prev.map((rm) => ((rm._id || rm.id) === rId ? res.roadmap : rm))
        );
        setCustomMilestoneTitle('');
        setAddingPhase(null);
        notify('Added custom milestone');
      }
    } catch {
      notify('Could not add milestone');
    }
  };

  const handleDailyCheckIn = async (e) => {
    e.preventDefault();
    if (!activeRoadmap || submittingCheckIn) return;

    const rId = activeRoadmap._id || activeRoadmap.id;
    setSubmittingCheckIn(true);
    try {
      const res = await logRoadmapCheckIn(rId, {
        summary: checkInSummary.trim(),
        hours: checkInHours,
        mood: checkInMood,
        milestoneId: checkInMilestoneId || undefined,
        markDone: checkInMarkDone,
      });
      if (res.roadmap) {
        const newStreak = res.roadmap.streak || 0;
        const oldStreak = activeRoadmap.streak || 0;
        setRoadmaps((prev) =>
          prev.map((rm) => ((rm._id || rm.id) === rId ? res.roadmap : rm))
        );
        setCheckInSummary('');
        setCheckInMarkDone(false);
        const newlyEarned = STREAK_BADGES.find(
          (b) => newStreak >= b.days && oldStreak < b.days
        );
        if (newlyEarned) {
          notify(`Badge Unlocked: ${newlyEarned.title} (${newlyEarned.days}-Day Streak) 🏆`);
        } else {
          notify('Daily progress logged! Streak updated 🔥');
        }
      }
    } catch (err) {
      notify(err.message || 'Could not save check-in');
    } finally {
      setSubmittingCheckIn(false);
    }
  };

  const handleDeleteRoadmap = async (id) => {
    try {
      await deleteCareerRoadmap(id);
      const remaining = roadmaps.filter((r) => (r._id || r.id) !== id);
      setRoadmaps(remaining);
      setActiveId(remaining[0]?._id || remaining[0]?.id || null);
      notify('Roadmap removed');
    } catch {
      notify('Could not delete roadmap');
    }
  };

  const handleResetRoadmap = async (id) => {
    if (!id) return;
    if (!window.confirm('Start this roadmap fresh from 0% mastered?')) return;
    try {
      const res = await resetCareerRoadmap(id);
      if (res.roadmap) {
        setRoadmaps((prev) => prev.map((r) => ((r._id || r.id) === id ? res.roadmap : r)));
        notify('Roadmap reset to fresh 0% start');
      }
    } catch {
      notify('Could not reset roadmap');
    }
  };

  // Derived Progress Stats
  const stats = useMemo(() => {
    if (!activeRoadmap) {
      return { total: 0, done: 0, inProgress: 0, pct: 0, last7Days: [] };
    }
    const milestones = activeRoadmap.milestones || [];
    const total = milestones.length;
    const done = milestones.filter((m) => m.status === 'done').length;
    const inProgress = milestones.filter((m) => m.status === 'in-progress').length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    const loggedDates = new Set((activeRoadmap.dailyLogs || []).map((l) => l.date));
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      last7Days.push({
        iso,
        label: d.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2),
        active: loggedDates.has(iso),
      });
    }

    return { total, done, inProgress, pct, last7Days };
  }, [activeRoadmap]);

  if (loading) {
    return (
      <div className="studio-card rounded-2xl p-16 flex items-center justify-center space-x-2 text-xs text-zinc-500">
        <Loader2 className="w-5 h-5 animate-spin text-indigo-500" />
        <span>Loading your AI Career Roadmaps...</span>
      </div>
    );
  }

  // Empty / New Goal Selection State
  if (!activeRoadmap || showBuilderModal) {
    return (
      <div className="space-y-8 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>AI Career Roadmap Generator</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              What do you want to become? 🎯
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Select a target career path or search any role — we’ll design a phased skill roadmap with daily progress tracking.
            </p>
          </div>

          {roadmaps.length > 0 && (
            <button
              type="button"
              onClick={() => setShowBuilderModal(false)}
              className="px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 self-start"
            >
              ← Back to My Roadmaps
            </button>
          )}
        </div>

        {/* Custom Searchable Role Generator Bar */}
        <div className="studio-card rounded-2xl p-5 sm:p-6 space-y-3">
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            Search or enter any custom role
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={customRoleInput}
                onChange={(e) => setCustomRoleInput(e.target.value)}
                placeholder="e.g. Full Stack Developer, Machine Learning Engineer, Cloud Architect..."
                className="w-full bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <button
              type="button"
              disabled={!customRoleInput.trim() || creating}
              onClick={() => handleGenerateRoadmap(customRoleInput)}
              className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-indigo-600/25 disabled:opacity-50"
            >
              {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>Generate Roadmap</span>
            </button>
          </div>

          {roleMatches.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {roleMatches.map((r) => (
                <button
                  key={r.slug}
                  type="button"
                  disabled={creating}
                  onClick={() => handleGenerateRoadmap(r.title)}
                  className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200 transition-colors"
                >
                  {r.title} →
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Popular Visual Career Track Cards */}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
            Or pick a curated career track
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QUICK_CAREER_PATHS.map((track) => (
              <button
                key={track.title}
                type="button"
                disabled={creating}
                onClick={() => handleGenerateRoadmap(track.title)}
                className="studio-card rounded-2xl p-5 text-left hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:-translate-y-1 transition-all group flex flex-col justify-between relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${track.gradient}`} />
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800">
                      {track.badge}
                    </span>
                    <Target className="w-4 h-4 text-indigo-500 opacity-70 group-hover:opacity-100" />
                  </div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {track.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
                    {track.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>Build this roadmap</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Active Roadmap Studio View
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (stats.pct / 100) * circumference;

  return (
    <div className="space-y-6 animate-fade-in">
      {toast && (
        <div className="fixed bottom-5 left-5 z-50 flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#141418] border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-800 dark:text-zinc-200 shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Role Tabs + New Roadmap CTA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {roadmaps.map((rm) => {
            const id = rm._id || rm.id;
            const isSelected = id === (activeRoadmap._id || activeRoadmap.id);
            return (
              <div
                key={id}
                className={`inline-flex items-center rounded-xl border text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-indigo-500 shadow-md shadow-indigo-600/20'
                    : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(id)}
                  className="px-3.5 py-2 flex items-center space-x-2"
                >
                  <MapIcon className="w-3.5 h-3.5" />
                  <span>{rm.roleTitle}</span>
                </button>
                {roadmaps.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeleteRoadmap(id)}
                    title="Delete roadmap"
                    className={`pr-2.5 pl-1 py-2 opacity-70 hover:opacity-100 ${
                      isSelected ? 'text-white' : 'text-zinc-400 hover:text-rose-500'
                    }`}
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => handleResetRoadmap(activeRoadmap._id || activeRoadmap.id)}
            title="Reset all milestones in this roadmap to fresh 0%"
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-600 dark:text-zinc-300 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Fresh</span>
          </button>

          <button
            type="button"
            onClick={() => setShowBuilderModal(true)}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-dashed border-zinc-300 dark:border-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-300 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Career Goal</span>
          </button>
        </div>
      </div>

      {/* Hero Stats Bento Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Roadmap Overview + Mastery Gauge */}
        <div className="lg:col-span-7 studio-card rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden">
          <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
              <circle
                cx="48"
                cy="48"
                r={radius}
                strokeWidth="8"
                className="text-zinc-200 dark:text-zinc-800"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="48"
                cy="48"
                r={radius}
                strokeWidth="8"
                stroke="url(#roadmapGrad)"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-700"
              />
              <defs>
                <linearGradient id="roadmapGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-extrabold text-zinc-900 dark:text-white">
                {stats.pct}%
              </span>
              <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-semibold">
                Mastered
              </span>
            </div>
          </div>

          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                {activeRoadmap.category}
              </span>
              <span className="text-xs text-zinc-500 font-medium">
                {stats.done} of {stats.total} milestones completed
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              {activeRoadmap.roleTitle} Roadmap
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed line-clamp-2">
              {activeRoadmap.description}
            </p>
          </div>
        </div>

        {/* Daily Consistency & Streak Bento Card */}
        <div className="lg:col-span-5 studio-card rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-500">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-extrabold text-zinc-900 dark:text-white leading-none">
                  {activeRoadmap.streak || 0} Day Streak
                </div>
                <p className="text-[11px] text-zinc-500 mt-1">
                  {activeRoadmap.totalHours || 0} total hours logged
                </p>
              </div>
            </div>

            <span className="text-[11px] font-medium text-zinc-500 flex items-center space-x-1">
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Last 7 days</span>
            </span>
          </div>

          {/* 7-Day Activity Matrix */}
          <div className="grid grid-cols-7 gap-2 mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800/80">
            {stats.last7Days.map((day) => (
              <div key={day.iso} className="flex flex-col items-center space-y-1.5">
                <div
                  title={day.iso}
                  className={`w-full h-7 rounded-lg border transition-all flex items-center justify-center ${
                    day.active
                      ? 'bg-emerald-500 border-emerald-400 text-white shadow-sm shadow-emerald-500/30'
                      : 'bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-400'
                  }`}
                >
                  {day.active && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
                <span className="text-[10px] font-medium text-zinc-500">{day.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievement Streak Badges Row (3, 7, 15, 30 Days) */}
      <div className="studio-card rounded-2xl p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <Trophy className="w-4 h-4 text-amber-500" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
              Consistency Badges
            </h2>
          </div>
          <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Log daily updates to unlock 7-day, 15-day &amp; 30-day milestone badges
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {STREAK_BADGES.map((badge) => {
            const Icon = badge.icon;
            const currentStreak = activeRoadmap.streak || 0;
            const unlocked = currentStreak >= badge.days;
            const progressPct = Math.min(100, Math.round((currentStreak / badge.days) * 100));

            return (
              <div
                key={badge.days}
                className={`relative overflow-hidden rounded-xl p-3.5 border transition-all ${
                  unlocked
                    ? `${badge.unlockedStyle} shadow-sm`
                    : 'bg-slate-50/80 dark:bg-zinc-950/50 border-zinc-200/90 dark:border-zinc-800/80'
                }`}
              >
                {unlocked && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-shimmer pointer-events-none" />
                )}
                <div className="relative z-10 flex items-center justify-between gap-2.5">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${
                        unlocked
                          ? badge.iconBg
                          : 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500'
                      }`}
                    >
                      {unlocked ? <Icon className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                        {badge.title}
                      </div>
                      <div className="text-[10px] text-zinc-500 dark:text-zinc-400 truncate">
                        {badge.subtitle}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0 ${
                      unlocked
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-zinc-200/70 dark:bg-zinc-800 text-zinc-500 font-mono'
                    }`}
                  >
                    {unlocked ? 'Earned' : `${currentStreak}/${badge.days}d`}
                  </span>
                </div>

                {!unlocked && (
                  <div className="mt-2.5 w-full h-1 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Interactive Timeline + Daily Check-In Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Phased Interactive Skill Timeline */}
        <div className="lg:col-span-8 space-y-5">
          {(activeRoadmap.phases || []).map((phase) => {
            const phaseMilestones = (activeRoadmap.milestones || []).filter(
              (m) => m.phaseIndex === phase.index
            );
            const phaseDone = phaseMilestones.filter((m) => m.status === 'done').length;
            const phasePct =
              phaseMilestones.length > 0
                ? Math.round((phaseDone / phaseMilestones.length) * 100)
                : 0;
            const isCollapsed = Boolean(collapsedPhases[phase.index]);

            return (
              <div
                key={phase.index}
                className="studio-card rounded-2xl overflow-hidden transition-all"
              >
                {/* Phase Header */}
                <button
                  type="button"
                  onClick={() =>
                    setCollapsedPhases((p) => ({ ...p, [phase.index]: !p[phase.index] }))
                  }
                  className="w-full p-5 flex items-center justify-between gap-4 text-left hover:bg-zinc-50/70 dark:hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center space-x-3.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-extrabold flex-shrink-0 border ${
                        phasePct === 100
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                          : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20'
                      }`}
                    >
                      0{phase.index + 1}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-zinc-900 dark:text-white truncate">
                        {phase.title}
                      </h2>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {phase.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 flex-shrink-0">
                    <div className="hidden sm:flex items-center space-x-2">
                      <div className="w-20 h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full transition-all duration-500"
                          style={{ width: `${phasePct}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-mono text-zinc-500">
                        {phaseDone}/{phaseMilestones.length}
                      </span>
                    </div>
                    {isCollapsed ? (
                      <ChevronDown className="w-4 h-4 text-zinc-400" />
                    ) : (
                      <ChevronUp className="w-4 h-4 text-zinc-400" />
                    )}
                  </div>
                </button>

                {/* Phase Milestones */}
                {!isCollapsed && (
                  <div className="px-5 pb-5 pt-1 space-y-3 border-t border-zinc-100 dark:border-zinc-800/80">
                    {phaseMilestones.map((m) => {
                      const isDone = m.status === 'done';
                      const isInProg = m.status === 'in-progress';
                      const isExpanded = Boolean(expandedMilestones[m.id]);

                      return (
                        <div
                          key={m.id}
                          className={`p-3.5 rounded-xl border transition-all ${
                            isDone
                              ? 'bg-emerald-50/70 dark:bg-emerald-500/[0.05] border-emerald-200 dark:border-emerald-500/25'
                              : isInProg
                                ? 'bg-indigo-50/60 dark:bg-indigo-500/[0.06] border-indigo-200 dark:border-indigo-500/30'
                                : 'bg-slate-50/70 dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800/80'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center space-x-3 min-w-0">
                              <button
                                type="button"
                                onClick={() => handleCycleStatus(m)}
                                title="Click to cycle status: To Do → In Progress → Mastered"
                                className="flex-shrink-0 transition-transform hover:scale-110"
                              >
                                {isDone ? (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                ) : isInProg ? (
                                  <PlayCircle className="w-5 h-5 text-indigo-500" />
                                ) : (
                                  <Circle className="w-5 h-5 text-zinc-400 dark:text-zinc-600 hover:text-indigo-400" />
                                )}
                              </button>

                              <div className="flex flex-wrap items-center gap-2 min-w-0">
                                <span
                                  className={`text-xs sm:text-sm font-bold truncate ${
                                    isDone
                                      ? 'text-emerald-900 dark:text-emerald-200 line-through decoration-emerald-500/50'
                                      : 'text-zinc-900 dark:text-white'
                                  }`}
                                >
                                  {m.title}
                                </span>

                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                                    isDone
                                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25'
                                      : isInProg
                                        ? 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/25'
                                        : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800'
                                  }`}
                                >
                                  {isDone ? 'Mastered' : isInProg ? 'In Progress' : m.priority}
                                </span>

                                <span className="inline-flex items-center space-x-1 text-[11px] text-zinc-500">
                                  <Clock className="w-3 h-3" />
                                  <span>~{m.estimatedHours}h</span>
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center space-x-1.5 flex-shrink-0">
                              {(m.topics?.length > 0 || m.projectIdea) && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedMilestones((p) => ({
                                      ...p,
                                      [m.id]: !p[m.id],
                                    }))
                                  }
                                  className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-zinc-600 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-colors"
                                >
                                  {isExpanded ? 'Hide' : 'Details'}
                                </button>
                              )}
                              {m.docsUrl && (
                                <a
                                  href={m.docsUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  title="Open documentation"
                                  className="p-1.5 rounded-lg text-zinc-400 hover:text-indigo-500 hover:bg-white dark:hover:bg-zinc-900 transition-colors"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="mt-3 pl-8 space-y-2 pt-2.5 border-t border-zinc-200/70 dark:border-zinc-800/70">
                              {m.topics?.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                  {m.topics.map((t) => (
                                    <span
                                      key={t}
                                      className="px-2 py-0.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] text-zinc-600 dark:text-zinc-400"
                                    >
                                      {t}
                                    </span>
                                  ))}
                                </div>
                              )}
                              {m.projectIdea && (
                                <div className="flex items-start space-x-2 text-[11px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                  <FolderGit2 className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0 mt-0.5" />
                                  <span>{m.projectIdea}</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {/* Add Custom Milestone Inline */}
                    {addingPhase === phase.index ? (
                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="text"
                          value={customMilestoneTitle}
                          onChange={(e) => setCustomMilestoneTitle(e.target.value)}
                          placeholder="Enter custom skill or topic..."
                          className="flex-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-indigo-500"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddCustomMilestone(phase.index)}
                          className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
                        >
                          Add
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAddingPhase(null);
                            setCustomMilestoneTitle('');
                          }}
                          className="px-3 py-2 rounded-xl text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-white"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setAddingPhase(phase.index)}
                        className="inline-flex items-center space-x-1.5 text-[11px] font-semibold text-zinc-500 hover:text-indigo-500 pt-1 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add custom skill to this phase</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Daily Progress Check-In & History Feed */}
        <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          {/* Daily Check-In Card */}
          <form
            onSubmit={handleDailyCheckIn}
            className="studio-card rounded-2xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                  📅 Daily Check-In
                </h3>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Update today’s learning to keep your streak alive
                </p>
              </div>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                Today
              </span>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Skill / Milestone Worked On
              </label>
              <select
                value={checkInMilestoneId}
                onChange={(e) => setCheckInMilestoneId(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
              >
                <option value="">General Study / Practice</option>
                {(activeRoadmap.milestones || []).map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title} ({m.status === 'done' ? 'Done' : m.status === 'in-progress' ? 'In Progress' : 'To Do'})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Hours Practiced
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {[0.5, 1, 2, 3, 4].map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setCheckInHours(h)}
                    className={`py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      checkInHours === h
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    {h}h
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Today’s Mood
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {MOODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setCheckInMood(m.id)}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-medium border text-center transition-all ${
                      checkInMood === m.id
                        ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-700 dark:text-indigo-300 font-semibold'
                        : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                What did you learn or build today?{' '}
                <span className="text-zinc-400 dark:text-zinc-500 font-normal">(Optional)</span>
              </label>
              <textarea
                rows={2}
                value={checkInSummary}
                onChange={(e) => setCheckInSummary(e.target.value)}
                placeholder="Optional — add a quick note on what you practiced today..."
                className="w-full bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            {checkInMilestoneId && (
              <label className="flex items-center space-x-2 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={checkInMarkDone}
                  onChange={(e) => setCheckInMarkDone(e.target.checked)}
                  className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span>Mark selected milestone as Mastered</span>
              </label>
            )}

            <button
              type="submit"
              disabled={submittingCheckIn}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold flex items-center justify-center space-x-2 shadow-md shadow-indigo-600/20 disabled:opacity-50"
            >
              {submittingCheckIn ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-3.5 h-3.5" />
              )}
              <span>Save Daily Update</span>
            </button>
          </form>

          {/* Daily Journal Feed */}
          <div className="studio-card rounded-2xl p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Daily Progress Log ({(activeRoadmap.dailyLogs || []).length})
            </h3>

            {(activeRoadmap.dailyLogs || []).length === 0 ? (
              <p className="text-xs text-zinc-500 py-2">
                No check-ins logged yet. Submit your first daily update above to start your streak!
              </p>
            ) : (
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {activeRoadmap.dailyLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-mono text-zinc-500">{log.date}</span>
                      <div className="flex items-center space-x-1.5">
                        <span className="px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 font-semibold">
                          {log.hours}h
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400">
                          {log.mood}
                        </span>
                      </div>
                    </div>
                    {log.milestoneTitle && (
                      <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                        {log.milestoneTitle}
                      </div>
                    )}
                    <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {log.summary}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
