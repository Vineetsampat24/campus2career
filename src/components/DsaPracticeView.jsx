import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Search,
  ChevronDown,
  ChevronUp,
  Shuffle,
  Check,
  Play,
  Square,
  Youtube,
  FileText,
  Star,
  X,
  Flame,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { DSA_CATEGORIES, ALL_DSA_PROBLEMS, ALL_DSA_COMPANIES } from '../data/dsaQuestions';
import { useAuth } from '../context/AuthContext';

const LEVEL_PILL = {
  Easy: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/35',
  Medium: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/35',
  Hard: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/35',
};

const COMPANY_COLORS = {
  Google: 'bg-white text-blue-600 border-slate-200',
  Amazon: 'bg-white text-amber-600 border-slate-200',
  Microsoft: 'bg-white text-sky-600 border-slate-200',
  Meta: 'bg-white text-indigo-600 border-slate-200',
  Apple: 'bg-white text-zinc-900 border-slate-200',
  Adobe: 'bg-white text-rose-600 border-slate-200',
  Uber: 'bg-white text-zinc-900 border-slate-200',
  Flipkart: 'bg-white text-blue-500 border-slate-200',
  Atlassian: 'bg-white text-blue-700 border-slate-200',
  Walmart: 'bg-white text-amber-500 border-slate-200',
  Goldman: 'bg-white text-slate-800 border-slate-200',
  Bloomberg: 'bg-white text-violet-700 border-slate-200',
  Netflix: 'bg-white text-red-600 border-slate-200',
  Airbnb: 'bg-white text-rose-500 border-slate-200',
  TCS: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Infosys: 'bg-sky-50 text-sky-700 border-sky-200',
  Wipro: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Accenture: 'bg-purple-50 text-purple-700 border-purple-200',
  Cognizant: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  Capgemini: 'bg-blue-50 text-blue-700 border-blue-200',
  HCL: 'bg-teal-50 text-teal-700 border-teal-200',
};

function formatTimer(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function DsaPracticeView() {
  const { user } = useAuth();
  const storageKey = `c2c_dsa_progress_v2_${user?._id || user?.id || user?.email || 'guest'}`;

  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          solved: Array.isArray(parsed.solved) ? parsed.solved : [],
          starred: Array.isArray(parsed.starred) ? parsed.starred : [],
          notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
          streakDays: Array.isArray(parsed.streakDays) ? parsed.streakDays : [],
        };
      }
    } catch {
      // Ignore read errors
    }
    return { solved: [], starred: [], notes: {}, streakDays: [] };
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, storageKey]);

  const solvedSet = useMemo(() => new Set(state.solved), [state.solved]);
  const starredSet = useMemo(() => new Set(state.starred), [state.starred]);

  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [topicFilter, setTopicFilter] = useState('All');
  const [companyFilter, setCompanyFilter] = useState('All');
  const [savedOnly, setSavedOnly] = useState(false);

  const [expandedCats, setExpandedCats] = useState(() => {
    const init = {};
    DSA_CATEGORIES.forEach((c, i) => {
      init[c.id] = i < 2;
    });
    return init;
  });

  const [activeTimerId, setActiveTimerId] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [openCompanyRowId, setOpenCompanyRowId] = useState(null);
  const [hintModalProblem, setHintModalProblem] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [randomHighlightId, setRandomHighlightId] = useState(null);

  useEffect(() => {
    const closePopover = () => setOpenCompanyRowId(null);
    window.addEventListener('click', closePopover);
    return () => window.removeEventListener('click', closePopover);
  }, []);

  useEffect(() => {
    if (!activeTimerId) return undefined;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setActiveTimerId(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [activeTimerId]);

  const startOrToggleTimer = (problem) => {
    if (activeTimerId === problem.id) {
      setActiveTimerId(null);
      setSecondsLeft(0);
    } else {
      setActiveTimerId(problem.id);
      setSecondsLeft((problem.timerMinutes || 30) * 60);
    }
  };

  const toggleSolved = (id) => {
    const todayStr = new Date().toISOString().slice(0, 10);
    setState((prev) => {
      const exists = prev.solved.includes(id);
      const nextSolved = exists ? prev.solved.filter((x) => x !== id) : [...prev.solved, id];
      const nextStreakDays =
        !exists && !prev.streakDays.includes(todayStr)
          ? [...prev.streakDays, todayStr].slice(-30)
          : prev.streakDays;
      return { ...prev, solved: nextSolved, streakDays: nextStreakDays };
    });
  };

  const toggleStarred = (id) => {
    setState((prev) => {
      const exists = prev.starred.includes(id);
      return {
        ...prev,
        starred: exists ? prev.starred.filter((x) => x !== id) : [...prev.starred, id],
      };
    });
  };

  const openHintNotes = (problem) => {
    setHintModalProblem(problem);
    setNoteDraft(state.notes[problem.id] || '');
  };

  const saveNote = () => {
    if (!hintModalProblem) return;
    const trimmed = noteDraft.trim();
    setState((prev) => {
      const nextNotes = { ...prev.notes };
      if (trimmed) nextNotes[hintModalProblem.id] = trimmed;
      else delete nextNotes[hintModalProblem.id];
      return { ...prev, notes: nextNotes };
    });
    setHintModalProblem(null);
  };

  const stats = useMemo(() => {
    const calc = (diff) => {
      const list = diff ? ALL_DSA_PROBLEMS.filter((p) => p.difficulty === diff) : ALL_DSA_PROBLEMS;
      const done = list.filter((p) => solvedSet.has(p.id)).length;
      const total = list.length;
      return { done, total, pct: total > 0 ? Math.round((done / total) * 1000) / 10 : 0 };
    };
    return {
      all: calc(null),
      easy: calc('Easy'),
      medium: calc('Medium'),
      hard: calc('Hard'),
      savedCount: ALL_DSA_PROBLEMS.filter((p) => starredSet.has(p.id)).length,
    };
  }, [solvedSet, starredSet]);

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DSA_CATEGORIES.filter((cat) => topicFilter === 'All' || cat.id === topicFilter)
      .map((cat) => {
        const list = cat.problems.filter((p) => {
          if (savedOnly && !starredSet.has(p.id)) return false;
          if (difficultyFilter !== 'All' && p.difficulty !== difficultyFilter) return false;
          if (companyFilter === 'Product' && !p.companies.some((c) => c.type === 'Product')) return false;
          if (companyFilter === 'Service' && !p.companies.some((c) => c.type === 'Service')) return false;
          if (
            companyFilter !== 'All' &&
            companyFilter !== 'Product' &&
            companyFilter !== 'Service' &&
            !p.companies.some((c) => c.name === companyFilter)
          ) {
            return false;
          }
          if (q) {
            const matchId = String(p.id).includes(q.replace(/^#/, ''));
            const matchTitle = p.title.toLowerCase().includes(q);
            const matchCompany = p.companies.some((c) => c.name.toLowerCase().includes(q));
            if (!matchId && !matchTitle && !matchCompany) return false;
          }
          return true;
        });
        return { ...cat, visibleProblems: list };
      })
      .filter((cat) => cat.visibleProblems.length > 0);
  }, [search, difficultyFilter, topicFilter, companyFilter, savedOnly, starredSet]);

  const totalVisibleCount = useMemo(
    () => filteredCategories.reduce((acc, c) => acc + c.visibleProblems.length, 0),
    [filteredCategories]
  );

  const currentStreakDays = useMemo(() => {
    const set = new Set(state.streakDays);
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      if (set.has(key)) streak += 1;
      else if (i > 0) break;
    }
    return streak;
  }, [state.streakDays]);

  const weekDays = useMemo(() => {
    const labels = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    const set = new Set(state.streakDays);
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() - today.getDay());
    return labels.map((label, idx) => {
      const d = new Date(start);
      d.setDate(start.getDate() + idx);
      const key = d.toISOString().slice(0, 10);
      return {
        label,
        active: set.has(key),
        isToday: d.toDateString() === today.toDateString(),
      };
    });
  }, [state.streakDays]);

  const pickRandomProblem = () => {
    const pool = filteredCategories.flatMap((c) => c.visibleProblems);
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setRandomHighlightId(pick.id);
    setExpandedCats((prev) => ({ ...prev, [pick.categoryId]: true }));
  };

  const resetAllFilters = () => {
    setSearch('');
    setDifficultyFilter('All');
    setTopicFilter('All');
    setCompanyFilter('All');
    setSavedOnly(false);
    setRandomHighlightId(null);
  };

  const ringRadius = 40;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc - (stats.all.pct / 100) * ringCirc;

  const currentMonthLabel = new Date().toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              savedOnly
                ? 'bg-amber-500 text-white border-amber-400 shadow-sm'
                : 'bg-white/80 dark:bg-zinc-900/80 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-amber-400 backdrop-blur-md'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${savedOnly ? 'fill-current' : 'text-amber-500'}`} />
            <span>Saved Questions ({stats.savedCount})</span>
          </button>

          <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            <Check className="w-3.5 h-3.5" />
            <span>{ALL_DSA_PROBLEMS.length} Free Important Problems</span>
          </span>
        </div>

        {(search || difficultyFilter !== 'All' || topicFilter !== 'All' || companyFilter !== 'All' || savedOnly) && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center space-x-1 text-xs font-medium text-zinc-500 hover:text-sky-500"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left Main Area */}
        <div className="xl:col-span-9 space-y-4">
          {/* Sleek Hero Banner */}
          <div className="relative overflow-hidden studio-card rounded-2xl p-6 sm:p-7 border border-zinc-200 dark:border-zinc-800/90">
            <div className="absolute -right-14 -top-14 w-64 h-64 bg-sky-500/15 rounded-full blur-3xl animate-aurora pointer-events-none" />
            <div className="absolute -left-14 -bottom-14 w-56 h-56 bg-indigo-500/15 rounded-full blur-3xl animate-aurora-delayed pointer-events-none" />
            <div className="relative z-10">
              <h1 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
                Your Curated{' '}
                <span className="brand-text-moving">DSA Practice Sheet</span>
              </h1>
              <p className="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 mt-1.5 max-w-2xl">
                Click any problem title to launch directly on LeetCode (free). Hover or click company badges to inspect Product-Based &amp; Service-Based companies.
              </p>
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-white/90 dark:bg-[#13141c]/90 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 backdrop-blur-md focus:outline-none focus:border-sky-500"
              >
                <option value="All">Difficulty: All</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>

              <select
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-white/90 dark:bg-[#13141c]/90 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 backdrop-blur-md focus:outline-none focus:border-sky-500"
              >
                <option value="All">Topics: All ({DSA_CATEGORIES.length})</option>
                {DSA_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <select
                value={companyFilter}
                onChange={(e) => setCompanyFilter(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-white/90 dark:bg-[#13141c]/90 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 backdrop-blur-md focus:outline-none focus:border-sky-500"
              >
                <option value="All">Companies: All</option>
                <option value="Product">Product-Based Only</option>
                <option value="Service">Service-Based Only</option>
                <optgroup label="Specific Companies">
                  {ALL_DSA_COMPANIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name} ({c.type})
                    </option>
                  ))}
                </optgroup>
              </select>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search problem or company..."
                  className="bg-white/90 dark:bg-[#13141c]/90 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-8 pr-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 w-48 backdrop-blur-md focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
                {totalVisibleCount}{' '}
                <span className="font-normal text-zinc-500">problems</span>
              </span>
              <button
                type="button"
                onClick={pickRandomProblem}
                title="Pick a random problem"
                className="p-2 rounded-xl bg-white/90 dark:bg-[#13141c]/90 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-sky-500 transition-colors"
              >
                <Shuffle className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Expandable Topic Accordions */}
          <div className="space-y-3">
            {filteredCategories.map((cat) => {
              const isExpanded = Boolean(expandedCats[cat.id]);
              const catDone = cat.visibleProblems.filter((p) => solvedSet.has(p.id)).length;
              const catTotal = cat.visibleProblems.length;
              const catRatio = catTotal > 0 ? catDone / catTotal : 0;

              return (
                <div
                  key={cat.id}
                  className="studio-card rounded-2xl overflow-visible border border-zinc-200 dark:border-zinc-800/90"
                >
                  {/* Accordion Header */}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCats((prev) => ({ ...prev, [cat.id]: !prev[cat.id] }))
                    }
                    className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50/70 dark:hover:bg-white/[0.025] transition-colors rounded-2xl"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-sky-500" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-zinc-400" />
                        )}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white">
                        Topic {cat.order} : {cat.name}
                      </span>
                    </div>

                    <div className="relative w-10 h-10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                        <circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          strokeWidth="2.8"
                          className="stroke-zinc-200 dark:stroke-zinc-800"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          strokeWidth="2.8"
                          strokeDasharray={`${Math.PI * 30}`}
                          strokeDashoffset={`${Math.PI * 30 * (1 - catRatio)}`}
                          strokeLinecap="round"
                          className="stroke-sky-500 transition-all duration-500"
                        />
                      </svg>
                      <span className="absolute text-[10px] font-bold text-zinc-800 dark:text-zinc-200">
                        {catDone}/{catTotal}
                      </span>
                    </div>
                  </button>

                  {/* Table: Status | Problem (clicks to LeetCode) | YouTube | Level | Timer | Company | Actions (Note + Star) */}
                  {isExpanded && (
                    <div className="border-t border-zinc-200 dark:border-zinc-800/80 overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800/70 bg-slate-50/70 dark:bg-black/25">
                            <th className="py-2.5 pl-5 pr-2 w-10" />
                            <th className="py-2.5 px-3">Problem</th>
                            <th className="py-2.5 px-2 text-center w-16">YouTube</th>
                            <th className="py-2.5 px-2 text-center w-22">Level</th>
                            <th className="py-2.5 px-2 text-center w-24">Timer</th>
                            <th className="py-2.5 px-3 text-center w-40">Company</th>
                            <th className="py-2.5 pl-2 pr-5 text-center w-24">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60 text-xs">
                          {cat.visibleProblems.map((p) => {
                            const isSolved = solvedSet.has(p.id);
                            const isSaved = starredSet.has(p.id);
                            const hasNote = Boolean(state.notes[p.id]);
                            const isTimerRunning = activeTimerId === p.id;
                            const isHighlighted = randomHighlightId === p.id;
                            const isPopoverOpen = openCompanyRowId === p.id;
                            const productCompanies = p.companies.filter((c) => c.type === 'Product');
                            const serviceCompanies = p.companies.filter((c) => c.type === 'Service');

                            return (
                              <tr
                                key={p.id}
                                className={`transition-colors ${
                                  isHighlighted
                                    ? 'bg-sky-500/10'
                                    : isSolved
                                      ? 'bg-emerald-500/[0.03]'
                                      : 'hover:bg-slate-50/80 dark:hover:bg-white/[0.025]'
                                }`}
                              >
                                {/* Green Check Circle */}
                                <td className="py-3.5 pl-5 pr-2">
                                  <button
                                    type="button"
                                    onClick={() => toggleSolved(p.id)}
                                    aria-label={`Toggle solved for ${p.title}`}
                                    className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                                      isSolved
                                        ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/35'
                                        : 'border-2 border-zinc-300 dark:border-zinc-700 hover:border-emerald-500'
                                    }`}
                                  >
                                    {isSolved && <Check className="w-3 h-3 stroke-[3]" />}
                                  </button>
                                </td>

                                {/* Problem Title (opens LeetCode directly) */}
                                <td className="py-3.5 px-3">
                                  <a
                                    href={p.leetcodeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title="Open problem on LeetCode (Free)"
                                    className="font-semibold text-zinc-900 dark:text-zinc-100 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                                  >
                                    <span className="text-[11px] font-mono text-zinc-400 mr-1.5">
                                      #{p.id}
                                    </span>
                                    {p.title}
                                  </a>
                                </td>

                                {/* YouTube Auto-Search */}
                                <td className="py-3.5 px-2 text-center">
                                  <a
                                    href={p.youtubeSearchUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={`Search YouTube for ${p.title}`}
                                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:text-rose-500 hover:border-rose-500/40 transition-colors"
                                  >
                                    <Youtube className="w-3.5 h-3.5" />
                                  </a>
                                </td>

                                {/* Level Pill */}
                                <td className="py-3.5 px-2 text-center">
                                  <span
                                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${LEVEL_PILL[p.difficulty]}`}
                                  >
                                    {p.difficulty}
                                  </span>
                                </td>

                                {/* Timer */}
                                <td className="py-3.5 px-2 text-center">
                                  <div className="flex flex-col items-center space-y-1">
                                    <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
                                      {isTimerRunning
                                        ? formatTimer(secondsLeft)
                                        : `${p.timerMinutes}Min`}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => startOrToggleTimer(p)}
                                      className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-semibold transition-colors ${
                                        isTimerRunning
                                          ? 'bg-rose-500/20 text-rose-500 border border-rose-500/30'
                                          : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25'
                                      }`}
                                    >
                                      {isTimerRunning ? (
                                        <>
                                          <Square className="w-2.5 h-2.5 fill-current" />
                                          <span>Stop</span>
                                        </>
                                      ) : (
                                        <>
                                          <Play className="w-2.5 h-2.5 fill-current" />
                                          <span>Start</span>
                                        </>
                                      )}
                                    </button>
                                  </div>
                                </td>

                                {/* Company Circles with Inline Product / Service Popover (matching attached image) */}
                                <td className="py-3.5 px-3 text-center relative">
                                  <div
                                    className="inline-flex items-center justify-center relative"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setOpenCompanyRowId(isPopoverOpen ? null : p.id);
                                    }}
                                  >
                                    <button
                                      type="button"
                                      title="View Product & Service-based companies"
                                      className="inline-flex items-center -space-x-1.5 hover:scale-105 transition-transform"
                                    >
                                      {p.companies.slice(0, 3).map((c) => (
                                        <span
                                          key={c.name}
                                          className={`w-7 h-7 rounded-full border text-[9px] font-extrabold flex items-center justify-center shadow-sm ${
                                            COMPANY_COLORS[c.name] || 'bg-white text-slate-700 border-slate-200'
                                          }`}
                                        >
                                          {c.short}
                                        </span>
                                      ))}
                                      {p.companies.length > 3 && (
                                        <span className="w-7 h-7 rounded-full bg-zinc-900 text-white border border-zinc-600 text-[9px] font-bold flex items-center justify-center shadow-sm">
                                          +{p.companies.length - 3}
                                        </span>
                                      )}
                                    </button>

                                    {/* Exact Floating Popover matching screenshot (dual-theme) */}
                                    {isPopoverOpen && (
                                      <div
                                        onClick={(e) => e.stopPropagation()}
                                        className="absolute right-0 top-9 z-40 w-72 max-w-[calc(100vw-2rem)] rounded-2xl bg-white/95 dark:bg-[#0d1220]/95 border border-slate-200/90 dark:border-white/[0.12] shadow-2xl p-4 text-left space-y-3 backdrop-blur-xl animate-modal-pop"
                                      >
                                        {productCompanies.length > 0 && (
                                          <div className="space-y-2">
                                            <div className="text-xs font-bold text-slate-900 dark:text-white">
                                              Product:-
                                            </div>
                                            <div className="flex flex-wrap gap-x-3 gap-y-2">
                                              {productCompanies.map((c) => (
                                                <div
                                                  key={c.name}
                                                  className="inline-flex items-center space-x-1.5 text-[11px] font-medium text-slate-700 dark:text-zinc-200"
                                                >
                                                  <span
                                                    className={`w-5 h-5 rounded-full border text-[8px] font-extrabold flex items-center justify-center ${
                                                      COMPANY_COLORS[c.name] || 'bg-white text-zinc-800 border-slate-200'
                                                    }`}
                                                  >
                                                    {c.short}
                                                  </span>
                                                  <span>{c.name}</span>
                                                </div>
                                              ))}
                                            </div>
                                          </div>
                                        )}

                                        {serviceCompanies.length > 0 && (
                                          <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-white/10">
                                            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                                              Service:-
                                            </div>
                                            <div className="flex flex-wrap gap-x-3 gap-y-2">
                                              {serviceCompanies.map((c) => (
                                                <div
                                                  key={c.name}
                                                  className="inline-flex items-center space-x-1.5 text-[11px] font-medium text-slate-700 dark:text-zinc-200"
                                                >
                                                  <span
                                                    className={`w-5 h-5 rounded-full border text-[8px] font-extrabold flex items-center justify-center ${
                                                      COMPANY_COLORS[c.name] || 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                                    }`}
                                                  >
                                                    {c.short}
                                                  </span>
                                                  <span>{c.name}</span>
                                                </div>
                                              ))}
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                </td>

                                {/* Actions: Notes + Star together */}
                                <td className="py-3.5 pl-2 pr-5 text-center">
                                  <div className="inline-flex items-center space-x-1.5">
                                    <button
                                      type="button"
                                      onClick={() => openHintNotes(p)}
                                      title="Pattern hint & personal notes"
                                      className={`w-7 h-7 rounded-lg border inline-flex items-center justify-center transition-colors ${
                                        hasNote
                                          ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-500'
                                          : 'border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 hover:border-indigo-400 hover:text-indigo-500'
                                      }`}
                                    >
                                      <FileText className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => toggleStarred(p.id)}
                                      title="Star / save question"
                                      className={`w-7 h-7 rounded-lg border inline-flex items-center justify-center transition-colors ${
                                        isSaved
                                          ? 'border-amber-500/50 bg-amber-500/15 text-amber-500'
                                          : 'border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 hover:border-amber-400 hover:text-amber-500'
                                      }`}
                                    >
                                      <Star className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })}

            {filteredCategories.length === 0 && (
              <div className="studio-card rounded-2xl p-10 text-center space-y-2">
                <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  No problems match your current filters.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs font-semibold text-sky-500 hover:underline"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Momentum Sidebar (Problem of the Day removed as requested) */}
        <div className="xl:col-span-3 space-y-4">
          <div className="studio-card rounded-2xl p-5 space-y-5">
            <div className="flex items-start space-x-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-sky-500" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white leading-snug">
                  You&apos;re building momentum!
                </h3>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Every solved question sharpens interview speed.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0">
                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                  <circle
                    cx="48"
                    cy="48"
                    r={ringRadius}
                    fill="none"
                    strokeWidth="8"
                    className="stroke-zinc-200 dark:stroke-zinc-800"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r={ringRadius}
                    fill="none"
                    strokeWidth="8"
                    strokeDasharray={ringCirc}
                    strokeDashoffset={ringOffset}
                    strokeLinecap="round"
                    className="stroke-sky-500 transition-all duration-500"
                  />
                </svg>
                <div className="absolute text-center">
                  <div className="text-sm font-extrabold text-zinc-900 dark:text-white">
                    {stats.all.pct}%
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    {stats.all.done}/{stats.all.total}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm font-bold text-zinc-900 dark:text-white">
                  Total progress
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {stats.all.total - stats.all.done} questions to go
                </div>
              </div>
            </div>

            <div className="space-y-3 text-[11px]">
              {[
                { label: 'Easy', data: stats.easy, color: 'text-sky-500', bar: 'bg-sky-500' },
                { label: 'Medium', data: stats.medium, color: 'text-amber-500', bar: 'bg-amber-500' },
                { label: 'Hard', data: stats.hard, color: 'text-rose-500', bar: 'bg-rose-500' },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex items-center justify-between font-semibold">
                    <span className={row.color}>{row.label}</span>
                    <span className="text-zinc-500 font-mono">
                      {row.data.done}/{row.data.total} {Math.round(row.data.pct)}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${row.bar} transition-all duration-500`}
                      style={{ width: `${row.data.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="studio-card rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-sky-500/15 flex items-center justify-center">
                  <Flame className="w-4 h-4 text-sky-500" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-zinc-900 dark:text-white">
                    {currentStreakDays} days
                  </div>
                  <div className="text-[10px] text-zinc-500">streak</div>
                </div>
              </div>
              <span className="text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-500">
                {currentMonthLabel}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {weekDays.map((d) => (
                <div key={d.label} className="space-y-1">
                  <div className="text-[10px] text-zinc-500 font-semibold">{d.label}</div>
                  <div
                    className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center text-[9px] font-bold ${
                      d.active
                        ? 'bg-sky-500 text-white'
                        : d.isToday
                          ? 'border border-sky-500 text-sky-500'
                          : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-500'
                    }`}
                  >
                    {d.active ? '✓' : '·'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pattern Hint & Personal Notes Modal (portaled to body so it always centers in viewport) */}
      {hintModalProblem &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setHintModalProblem(null)}
          >
            <div
              className="w-full max-w-md glass-elevated rounded-3xl p-6 space-y-4 shadow-2xl animate-modal-pop"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                    #{hintModalProblem.id}. {hintModalProblem.title}
                  </h3>
                  <p className="text-[11px] text-zinc-500">{hintModalProblem.categoryName}</p>
                </div>
                <button
                  type="button"
                  aria-label="Close notes modal"
                  onClick={() => setHintModalProblem(null)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-xs text-sky-700 dark:text-sky-300">
                <span className="font-bold">Core Pattern: </span>
                {hintModalProblem.pattern}
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">
                  Personal Notes (saved locally for your account)
                </label>
                <textarea
                  rows={4}
                  autoFocus
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Write time/space complexity or edge cases you want to remember..."
                  className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setHintModalProblem(null)}
                  className="px-3.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-600 dark:text-zinc-400"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={saveNote}
                  className="px-4 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
