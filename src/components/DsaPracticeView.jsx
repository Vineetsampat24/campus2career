import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Filter,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  Eye,
  EyeOff,
  RotateCcw,
  Shuffle,
  Check,
  Code2,
  PlayCircle,
  FileEdit,
  Star,
  ExternalLink,
  Lock,
  Sparkles,
  Trophy,
  X,
  ListOrdered,
  Layers,
  Zap,
  BookmarkCheck,
} from 'lucide-react';
import { DSA_CATEGORIES, ALL_DSA_PROBLEMS } from '../data/dsaQuestions';
import { useAuth } from '../context/AuthContext';

function LeetCodeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 13h7.5" />
      <path d="M9.424 7.268l4.999 -4.999" />
      <path d="M16.633 16.644l-2.402 2.415a3.189 3.189 0 0 1 -4.524 0l-3.77 -3.787a3.223 3.223 0 0 1 0 -4.544l3.77 -3.787a3.189 3.189 0 0 1 4.524 0l2.302 2.313" />
    </svg>
  );
}

const DIFF_ORDER = { Easy: 1, Medium: 2, Hard: 3 };

const DIFF_STYLES = {
  Easy: 'text-emerald-600 dark:text-emerald-400',
  Medium: 'text-amber-600 dark:text-amber-400',
  Hard: 'text-rose-600 dark:text-rose-400',
};

const MODE_TABS = [
  {
    id: 'topics',
    label: 'Pattern Sheet 150',
    sub: '18 Core Patterns',
    icon: Trophy,
  },
  {
    id: 'numberwise',
    label: 'All Number-Wise',
    sub: 'LC #1 → #2013',
    icon: ListOrdered,
  },
  {
    id: 'sprint75',
    label: 'Quick Sprint 75',
    sub: 'High Frequency',
    icon: Zap,
  },
  {
    id: 'starred',
    label: 'Starred & Notes',
    sub: 'Revision Queue',
    icon: BookmarkCheck,
  },
];

export default function DsaPracticeView() {
  const { user } = useAuth();
  const storageKey = `c2c_dsa_progress_v1_${user?._id || user?.id || user?.email || 'guest'}`;

  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          solved: Array.isArray(parsed.solved) ? parsed.solved : [],
          starred: Array.isArray(parsed.starred) ? parsed.starred : [],
          notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
        };
      }
    } catch {
      // Ignore storage read errors
    }
    return { solved: [], starred: [], notes: {} };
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

  const [modeTab, setModeTab] = useState('topics'); // 'topics' | 'numberwise' | 'sprint75' | 'starred'
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All'); // 'All' | 'Easy' | 'Medium' | 'Hard'
  const [statusFilter, setStatusFilter] = useState('All'); // 'All' | 'Unsolved' | 'Solved' | 'Starred'
  const [sortBy, setSortBy] = useState('number-asc'); // 'number-asc' | 'number-desc' | 'sheet' | 'difficulty' | 'frequency'
  const [showFilters, setShowFilters] = useState(false);
  const [hideDifficulty, setHideDifficulty] = useState(false);

  const [expandedCats, setExpandedCats] = useState(() => {
    const init = {};
    DSA_CATEGORIES.forEach((c, i) => {
      init[c.id] = i < 3; // first 3 expanded by default for instant clarity
    });
    return init;
  });

  const [randomPick, setRandomPick] = useState(null);
  const [hintProblem, setHintProblem] = useState(null);
  const [noteModalProblem, setNoteModalProblem] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');

  // High-frequency Top 75 slice for Sprint mode
  const sprint75Ids = useMemo(() => {
    const ranked = [...ALL_DSA_PROBLEMS]
      .sort(
        (a, b) =>
          b.frequency - a.frequency ||
          DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty] ||
          a.id - b.id
      )
      .slice(0, 75);
    return new Set(ranked.map((p) => p.id));
  }, []);

  const scopedPool = useMemo(() => {
    if (modeTab === 'sprint75') return ALL_DSA_PROBLEMS.filter((p) => sprint75Ids.has(p.id));
    if (modeTab === 'starred') return ALL_DSA_PROBLEMS.filter((p) => starredSet.has(p.id) || state.notes[p.id]);
    return ALL_DSA_PROBLEMS;
  }, [modeTab, sprint75Ids, starredSet, state.notes]);

  const stats = useMemo(() => {
    const base = modeTab === 'sprint75' ? scopedPool : ALL_DSA_PROBLEMS;
    const calc = (diff) => {
      const list = diff ? base.filter((p) => p.difficulty === diff) : base;
      const done = list.filter((p) => solvedSet.has(p.id)).length;
      const total = list.length;
      return {
        done,
        total,
        pct: total > 0 ? Math.round((done / total) * 100) : 0,
      };
    };
    return {
      all: calc(null),
      easy: calc('Easy'),
      medium: calc('Medium'),
      hard: calc('Hard'),
      unsolvedCount: base.filter((p) => !solvedSet.has(p.id)).length,
      starredCount: base.filter((p) => starredSet.has(p.id)).length,
    };
  }, [modeTab, scopedPool, solvedSet, starredSet]);

  const filterAndSortProblems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (list) => {
      const filtered = list.filter((p) => {
        if (modeTab === 'sprint75' && !sprint75Ids.has(p.id)) return false;
        if (modeTab === 'starred' && !starredSet.has(p.id) && !state.notes[p.id]) return false;

        if (difficultyFilter !== 'All' && p.difficulty !== difficultyFilter) return false;

        if (statusFilter === 'Solved' && !solvedSet.has(p.id)) return false;
        if (statusFilter === 'Unsolved' && solvedSet.has(p.id)) return false;
        if (statusFilter === 'Starred' && !starredSet.has(p.id)) return false;

        if (q) {
          const matchesId = String(p.id).includes(q.replace(/^#/, ''));
          const matchesTitle = p.title.toLowerCase().includes(q);
          const matchesCat = p.categoryName.toLowerCase().includes(q);
          if (!matchesId && !matchesTitle && !matchesCat) return false;
        }
        return true;
      });

      const sorted = [...filtered];
      sorted.sort((a, b) => {
        if (sortBy === 'number-asc') return a.id - b.id;
        if (sortBy === 'number-desc') return b.id - a.id;
        if (sortBy === 'difficulty') return DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty] || a.id - b.id;
        if (sortBy === 'frequency') return b.frequency - a.frequency || a.id - b.id;
        return a.categoryOrder - b.categoryOrder || a.sheetOrder - b.sheetOrder;
      });
      return sorted;
    };
  }, [
    search,
    difficultyFilter,
    statusFilter,
    sortBy,
    modeTab,
    sprint75Ids,
    starredSet,
    solvedSet,
    state.notes,
  ]);

  const flatProblems = useMemo(
    () => filterAndSortProblems(ALL_DSA_PROBLEMS),
    [filterAndSortProblems]
  );

  const visibleCategories = useMemo(() => {
    return DSA_CATEGORIES.map((cat) => ({
      ...cat,
      visibleProblems: filterAndSortProblems(cat.problems),
    })).filter((cat) => cat.visibleProblems.length > 0);
  }, [filterAndSortProblems]);

  const toggleSolved = (id) => {
    setState((prev) => {
      const exists = prev.solved.includes(id);
      return {
        ...prev,
        solved: exists ? prev.solved.filter((x) => x !== id) : [...prev.solved, id],
      };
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

  const openNoteEditor = (problem) => {
    setNoteModalProblem(problem);
    setNoteDraft(state.notes[problem.id] || '');
  };

  const saveNote = () => {
    if (!noteModalProblem) return;
    const trimmed = noteDraft.trim();
    setState((prev) => {
      const nextNotes = { ...prev.notes };
      if (trimmed) nextNotes[noteModalProblem.id] = trimmed;
      else delete nextNotes[noteModalProblem.id];
      return { ...prev, notes: nextNotes };
    });
    setNoteModalProblem(null);
  };

  const allExpanded = useMemo(
    () => visibleCategories.every((c) => expandedCats[c.id]),
    [visibleCategories, expandedCats]
  );

  const handleToggleAllCategories = () => {
    const nextVal = !allExpanded;
    const next = {};
    DSA_CATEGORIES.forEach((c) => {
      next[c.id] = nextVal;
    });
    setExpandedCats(next);
  };

  const handleReset = () => {
    if (search || difficultyFilter !== 'All' || statusFilter !== 'All') {
      setSearch('');
      setDifficultyFilter('All');
      setStatusFilter('All');
      setSortBy('number-asc');
      setRandomPick(null);
      return;
    }
    if (window.confirm('Reset all solved checkboxes, stars, and notes for your DSA sheet?')) {
      setState({ solved: [], starred: [], notes: {} });
      setRandomPick(null);
    }
  };

  const pickRandom = (kind) => {
    const base = modeTab === 'sprint75' ? scopedPool : ALL_DSA_PROBLEMS;
    let pool = base;
    if (kind === 'unsolved') pool = base.filter((p) => !solvedSet.has(p.id));
    else if (kind === 'starred') pool = base.filter((p) => starredSet.has(p.id));
    if (pool.length === 0) return;

    const chosen = pool[Math.floor(Math.random() * pool.length)];
    setRandomPick(chosen);
    setExpandedCats((prev) => ({ ...prev, [chosen.categoryId]: true }));
  };

  const renderProblemTable = (problems, showCategoryBadge = false) => (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 dark:border-zinc-800/80 text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
            <th className="py-2.5 pl-4 pr-2 w-12">Status</th>
            <th className="py-2.5 px-2 w-14">No.</th>
            <th className="py-2.5 px-3">Problem</th>
            <th className="py-2.5 px-3 w-24 text-center">Difficulty</th>
            <th className="py-2.5 px-3 w-24 text-center">Frequency</th>
            <th className="py-2.5 px-3 w-20 text-center">Leetcode</th>
            <th className="py-2.5 px-3 w-24 text-center">Solution</th>
            <th className="py-2.5 pl-3 pr-4 w-24 text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/60 text-xs">
          {problems.map((p, idx) => {
            const isSolved = solvedSet.has(p.id);
            const isStarred = starredSet.has(p.id);
            const hasNote = Boolean(state.notes[p.id]);
            const isPicked = randomPick?.id === p.id;

            return (
              <tr
                key={p.id}
                className={`transition-colors ${
                  isPicked
                    ? 'bg-indigo-500/10 dark:bg-indigo-500/15'
                    : isSolved
                      ? 'bg-emerald-500/[0.03] dark:bg-emerald-500/[0.04]'
                      : 'hover:bg-slate-50 dark:hover:bg-zinc-900/60'
                }`}
              >
                {/* Status Checkbox */}
                <td className="py-3 pl-4 pr-2">
                  <button
                    type="button"
                    onClick={() => toggleSolved(p.id)}
                    aria-label={`Mark ${p.title} as ${isSolved ? 'unsolved' : 'solved'}`}
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                      isSolved
                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm shadow-emerald-500/30'
                        : 'border-slate-300 dark:border-zinc-700 hover:border-indigo-500 dark:hover:border-indigo-400 bg-white dark:bg-zinc-950'
                    }`}
                  >
                    {isSolved && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                  </button>
                </td>

                {/* Sequential # + LeetCode # */}
                <td className="py-3 px-2 font-mono text-[11px] font-semibold text-slate-400 dark:text-zinc-500">
                  {idx + 1}.
                </td>

                {/* Problem Title (clickable -> LeetCode) */}
                <td className="py-3 px-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={p.leetcodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-semibold hover:underline inline-flex items-center gap-1.5 ${
                        isSolved
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-sky-600 dark:text-sky-400'
                      }`}
                    >
                      <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800/90 text-slate-700 dark:text-zinc-300">
                        #{p.id}
                      </span>
                      <span>{p.title}</span>
                    </a>
                    {p.premium && (
                      <span
                        title="LeetCode Premium Problem"
                        className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                      >
                        <Lock className="w-2.5 h-2.5" />
                        <span>Premium</span>
                      </span>
                    )}
                    {showCategoryBadge && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                        {p.categoryName}
                      </span>
                    )}
                  </div>
                </td>

                {/* Difficulty */}
                <td className="py-3 px-3 text-center">
                  {hideDifficulty ? (
                    <span className="inline-block w-12 h-3 rounded bg-slate-200 dark:bg-zinc-800 align-middle" />
                  ) : (
                    <span className={`font-semibold ${DIFF_STYLES[p.difficulty]}`}>
                      {p.difficulty}
                    </span>
                  )}
                </td>

                {/* Frequency 5-bar indicator */}
                <td className="py-3 px-3">
                  <div
                    className="flex items-center justify-center space-x-0.5"
                    title={`Interview Frequency: ${p.frequency}/5`}
                  >
                    {[1, 2, 3, 4, 5].map((bar) => (
                      <span
                        key={bar}
                        className={`w-1.5 h-3.5 rounded-sm ${
                          bar <= p.frequency
                            ? 'bg-orange-500'
                            : 'bg-slate-200 dark:bg-zinc-800'
                        }`}
                      />
                    ))}
                  </div>
                </td>

                {/* Leetcode Icon Link */}
                <td className="py-3 px-3 text-center">
                  <a
                    href={p.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open #${p.id}. ${p.title} on LeetCode`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 dark:text-zinc-300 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <LeetCodeIcon className="w-4 h-4" />
                  </a>
                </td>

                {/* Solution: Pattern Hint + YouTube Auto-Search */}
                <td className="py-3 px-3">
                  <div className="flex items-center justify-center space-x-1">
                    <button
                      type="button"
                      onClick={() => setHintProblem(hintProblem?.id === p.id ? null : p)}
                      title="View Algorithm Pattern Hint"
                      className={`p-1.5 rounded-lg transition-colors ${
                        hintProblem?.id === p.id
                          ? 'bg-indigo-500/15 text-indigo-500'
                          : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <Code2 className="w-4 h-4" />
                    </button>
                    <a
                      href={p.youtubeSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Search YouTube for "${p.id}. ${p.title} solution"`}
                      className="p-1.5 rounded-lg text-slate-500 dark:text-zinc-300 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    >
                      <PlayCircle className="w-4 h-4" />
                    </a>
                  </div>
                </td>

                {/* Actions: Notes + Star */}
                <td className="py-3 pl-3 pr-4">
                  <div className="flex items-center justify-center space-x-1">
                    <button
                      type="button"
                      onClick={() => openNoteEditor(p)}
                      title={hasNote ? 'Edit saved note' : 'Add personal note'}
                      className={`relative p-1.5 rounded-lg transition-colors ${
                        hasNote
                          ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10'
                          : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <FileEdit className="w-4 h-4" />
                      {hasNote && (
                        <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-indigo-500" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleStarred(p.id)}
                      title={isStarred ? 'Remove star' : 'Star for revision'}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isStarred
                          ? 'text-amber-500 bg-amber-500/10'
                          : 'text-slate-400 dark:text-zinc-500 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Top 4 Mode Tabs (inspired by AlgoMaster header bar) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-white dark:bg-[#111218] border border-slate-200 dark:border-zinc-800 shadow-sm">
        {MODE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = modeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setModeTab(tab.id)}
              className={`flex items-center justify-center space-x-3 py-3 px-4 rounded-xl text-left transition-all ${
                active
                  ? 'bg-emerald-500/10 dark:bg-zinc-900 border-b-2 border-emerald-500 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-900/50'
              }`}
            >
              <Icon
                className={`w-5 h-5 flex-shrink-0 ${
                  active ? 'text-emerald-500' : 'text-slate-400 dark:text-zinc-500'
                }`}
              />
              <div>
                <div className="text-xs sm:text-sm font-bold leading-tight">{tab.label}</div>
                <div className="text-[11px] text-slate-500 dark:text-zinc-400">{tab.sub}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Overview Header + Progress Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Description, Search/Filter Controls & Random Picker */}
        <div className="lg:col-span-8 space-y-3.5">
          <div className="studio-card rounded-2xl p-5 space-y-4">
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Master DSA Patterns:{' '}
                <span className="font-normal text-slate-600 dark:text-zinc-300">
                  Practice 150 curated LeetCode interview questions organized by pattern &amp; problem number. Click any question to open LeetCode or click Play to search its YouTube solution.
                </span>
              </h1>
            </div>

            {/* Search & Action Toolbar */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search problems by # or name..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowFilters((s) => !s)}
                className={`inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                  showFilters || difficultyFilter !== 'All' || statusFilter !== 'All'
                    ? 'bg-indigo-500/10 border-indigo-500/40 text-indigo-600 dark:text-indigo-300'
                    : 'bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800'
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Filters</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              <div className="relative inline-flex items-center">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort problems"
                  className="pl-8 pr-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value="number-asc">Sort: Number-Wise (# Asc)</option>
                  <option value="number-desc">Sort: Number-Wise (# Desc)</option>
                  <option value="sheet">Sort: Sheet Pattern Order</option>
                  <option value="difficulty">Sort: Difficulty</option>
                  <option value="frequency">Sort: Frequency</option>
                </select>
              </div>

              {modeTab !== 'numberwise' && (
                <button
                  type="button"
                  onClick={handleToggleAllCategories}
                  title={allExpanded ? 'Collapse all categories' : 'Expand all categories'}
                  className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800"
                >
                  <ChevronsUpDown className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setHideDifficulty((h) => !h)}
                title={hideDifficulty ? 'Show difficulty labels' : 'Hide difficulty labels'}
                className={`p-2 rounded-xl border transition-colors ${
                  hideDifficulty
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-500'
                    : 'bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800'
                }`}
              >
                {hideDifficulty ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={handleReset}
                title="Reset filters / progress"
                className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:text-rose-500 hover:bg-slate-50 dark:hover:bg-zinc-800"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Expandable Filter Strip */}
            {showFilters && (
              <div className="pt-2 border-t border-slate-200 dark:border-zinc-800 flex flex-wrap items-center gap-4 text-xs">
                <div className="flex items-center space-x-1.5">
                  <span className="text-slate-500 dark:text-zinc-400 font-semibold">Difficulty:</span>
                  {['All', 'Easy', 'Medium', 'Hard'].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDifficultyFilter(d)}
                      className={`px-2.5 py-1 rounded-lg font-semibold ${
                        difficultyFilter === d
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>

                <div className="flex items-center space-x-1.5">
                  <span className="text-slate-500 dark:text-zinc-400 font-semibold">Status:</span>
                  {['All', 'Unsolved', 'Solved', 'Starred'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-2.5 py-1 rounded-lg font-semibold ${
                        statusFilter === st
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Pick Random Problem Strip */}
          <div className="studio-card rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center space-x-1.5 font-semibold text-slate-600 dark:text-zinc-300">
                <Shuffle className="w-3.5 h-3.5 text-indigo-500" />
                <span>Pick Random Problem:</span>
              </span>
              <button
                type="button"
                onClick={() => pickRandom('unsolved')}
                disabled={stats.unsolvedCount === 0}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-900 hover:bg-indigo-500/10 border border-slate-200 dark:border-zinc-800 font-semibold text-slate-800 dark:text-zinc-200 disabled:opacity-40"
              >
                Unsolved ({stats.unsolvedCount})
              </button>
              <button
                type="button"
                onClick={() => pickRandom('starred')}
                disabled={stats.starredCount === 0}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-900 hover:bg-amber-500/10 border border-slate-200 dark:border-zinc-800 font-semibold text-slate-800 dark:text-zinc-200 disabled:opacity-40"
              >
                Starred ({stats.starredCount})
              </button>
              <button
                type="button"
                onClick={() => pickRandom('any')}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-900 hover:bg-emerald-500/10 border border-slate-200 dark:border-zinc-800 font-semibold text-slate-800 dark:text-zinc-200"
              >
                Any ({stats.all.total})
              </button>
            </div>

            <div className="flex items-center space-x-1 text-[11px] text-slate-500 dark:text-zinc-400">
              <Layers className="w-3.5 h-3.5 text-indigo-500" />
              <span>{modeTab === 'numberwise' ? `${flatProblems.length} shown` : `${visibleCategories.length} categories`}</span>
            </div>
          </div>

          {/* Highlighted Random Problem Card */}
          {randomPick && (
            <div className="rounded-2xl p-4 bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-sky-500/10 border border-indigo-500/30 flex flex-wrap items-center justify-between gap-3 animate-fade-in">
              <div className="space-y-0.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Random Pick • {randomPick.categoryName}</span>
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  #{randomPick.id}. {randomPick.title}{' '}
                  <span className={`ml-2 text-xs ${DIFF_STYLES[randomPick.difficulty]}`}>
                    ({randomPick.difficulty})
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <a
                  href={randomPick.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
                >
                  <span>Solve on LeetCode</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={randomPick.youtubeSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold"
                >
                  <PlayCircle className="w-3.5 h-3.5" />
                  <span>YouTube Solution</span>
                </a>
                <button
                  type="button"
                  onClick={() => setRandomPick(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: AlgoMaster-style Progress Summary Card */}
        <div className="lg:col-span-4 studio-card rounded-2xl p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900 dark:text-white">Progress</span>
            <span className="text-sm font-bold text-slate-700 dark:text-zinc-200">
              {stats.all.done} / {stats.all.total}{' '}
              <span className="text-xs font-normal text-slate-500 dark:text-zinc-400">solved</span>
            </span>
          </div>

          <div className="space-y-3">
            {[
              { label: 'Easy', data: stats.easy, barClass: 'bg-emerald-500' },
              { label: 'Medium', data: stats.medium, barClass: 'bg-amber-400' },
              { label: 'Hard', data: stats.hard, barClass: 'bg-rose-500' },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-zinc-200">
                    {row.label}
                  </span>
                  <span className="text-slate-500 dark:text-zinc-400 font-medium">
                    {row.data.done}/{row.data.total} ({row.data.pct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${row.barClass}`}
                    style={{ width: `${row.data.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-zinc-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-zinc-400">
            <span>Overall Completion</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">
              {stats.all.pct}% Done
            </span>
          </div>
        </div>
      </div>

      {/* Algorithm Hint Banner (when user clicks </> icon on any row) */}
      {hintProblem && (
        <div className="studio-card rounded-2xl p-4 border-indigo-500/30 bg-indigo-500/5 flex flex-wrap items-center justify-between gap-3 animate-fade-in">
          <div className="space-y-0.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Algorithm Hint • #{hintProblem.id}. {hintProblem.title}
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-zinc-200 font-medium">
              {hintProblem.pattern}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <a
              href={hintProblem.youtubeSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold"
            >
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Watch on YouTube</span>
            </a>
            <button
              type="button"
              onClick={() => setHintProblem(null)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area: Either Flat Number-Wise List OR 18 Category Accordions */}
      {modeTab === 'numberwise' ? (
        <div className="studio-card rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2.5">
              <ListOrdered className="w-5 h-5 text-indigo-500" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                All 150 Problems — Number-Wise
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
              Showing {flatProblems.length} problem(s)
            </span>
          </div>
          {flatProblems.length === 0 ? (
            <div className="p-10 text-center text-xs text-slate-500 dark:text-zinc-400">
              No problems match your current filters.
            </div>
          ) : (
            renderProblemTable(flatProblems, true)
          )}
        </div>
      ) : visibleCategories.length === 0 ? (
        <div className="studio-card rounded-2xl p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-800 dark:text-white">
            {modeTab === 'starred'
              ? 'No starred problems or saved notes yet.'
              : 'No problems match your search or filter criteria.'}
          </p>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            {modeTab === 'starred'
              ? 'Click the Star or Note icon on any question to add it to your revision queue.'
              : 'Try clearing the search query or switching difficulty/status filters.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleCategories.map((cat) => {
            const isOpen = Boolean(expandedCats[cat.id]);
            const catTotal =
              modeTab === 'sprint75'
                ? cat.problems.filter((p) => sprint75Ids.has(p.id)).length
                : cat.problems.length;
            const catDone = cat.problems.filter(
              (p) => (modeTab !== 'sprint75' || sprint75Ids.has(p.id)) && solvedSet.has(p.id)
            ).length;
            const catPct = catTotal > 0 ? Math.round((catDone / catTotal) * 100) : 0;

            return (
              <div key={cat.id} className="studio-card rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedCats((prev) => ({ ...prev, [cat.id]: !prev[cat.id] }))
                  }
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-zinc-900/50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center justify-center text-slate-600 dark:text-zinc-300">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                    <div className="text-left flex items-center space-x-2">
                      <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {cat.order}.
                      </span>
                      <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {cat.name}
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
                      {catDone} / {catTotal}
                    </span>
                    <div className="hidden sm:block w-28 h-2.5 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                        style={{ width: `${catPct}%` }}
                      />
                    </div>
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-200 dark:border-zinc-800">
                    {renderProblemTable(cat.visibleProblems, false)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Personal Note Editor Modal */}
      {noteModalProblem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#12131a] border border-slate-200 dark:border-zinc-800 shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Problem Notes
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                  #{noteModalProblem.id}. {noteModalProblem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setNoteModalProblem(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <textarea
              rows={5}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Write your intuition, time/space complexity, or edge cases to remember..."
              className="w-full p-3 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />

            <div className="flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={() => setNoteModalProblem(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-zinc-800 text-xs font-semibold text-slate-600 dark:text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveNote}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
