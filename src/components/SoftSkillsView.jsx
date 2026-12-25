import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Users,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Award,
  BookOpen,
  Shuffle,
  ChevronDown,
  Search,
  Layers,
} from 'lucide-react';
import { SOFT_SKILL_CATEGORIES } from '../data/softSkillsBank';
import { fetchAssessments, saveAssessmentResult } from '../services/api';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function SoftSkillsView() {
  const [selectedId, setSelectedId] = useState(SOFT_SKILL_CATEGORIES[0].id);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [topicSearch, setTopicSearch] = useState('');
  const [sessionLength, setSessionLength] = useState(10); // 10 | 20 | 40
  const [seedKey, setSeedKey] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [history, setHistory] = useState([]);

  const dropdownRef = useRef(null);

  const currentTopic = useMemo(
    () => SOFT_SKILL_CATEGORIES.find((c) => c.id === selectedId) || SOFT_SKILL_CATEGORIES[0],
    [selectedId]
  );

  const filteredCategories = useMemo(() => {
    const q = topicSearch.trim().toLowerCase();
    if (!q) return SOFT_SKILL_CATEGORIES;
    return SOFT_SKILL_CATEGORIES.filter(
      (c) => c.id.toLowerCase().includes(q) || (c.group || '').toLowerCase().includes(q)
    );
  }, [topicSearch]);

  const sessionQuestions = useMemo(() => {
    const pool = seedKey === 0 ? currentTopic.questions : shuffleArray(currentTopic.questions);
    return pool.slice(0, Math.min(sessionLength, pool.length));
  }, [currentTopic, sessionLength, seedKey]);

  const loadHistory = async () => {
    try {
      const res = await fetchAssessments();
      setHistory((res.assessments || []).filter((a) => a.type === 'soft-skill').slice(0, 6));
    } catch {
      // Ignore if offline
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const resetSession = (newTopicId = selectedId, newLength = sessionLength, shuffle = false) => {
    setSelectedId(newTopicId);
    setSessionLength(newLength);
    setCurrentIndex(0);
    setAnswers({});
    setSubmitted(false);
    setDropdownOpen(false);
    if (shuffle) setSeedKey((k) => k + 1);
  };

  const activeQuestion = sessionQuestions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  const scoreSummary = useMemo(() => {
    if (!submitted) return null;
    let correct = 0;
    sessionQuestions.forEach((q, idx) => {
      if (answers[idx] === q.best) correct += 1;
    });
    const pct = Math.round((correct / Math.max(sessionQuestions.length, 1)) * 100);
    return { correct, total: sessionQuestions.length, pct };
  }, [submitted, sessionQuestions, answers]);

  const handleSelectOption = (optIdx) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [currentIndex]: optIdx }));
  };

  const handleFinish = async () => {
    setSubmitted(true);
    let correct = 0;
    sessionQuestions.forEach((q, idx) => {
      if (answers[idx] === q.best) correct += 1;
    });
    const pct = Math.round((correct / Math.max(sessionQuestions.length, 1)) * 100);

    try {
      await saveAssessmentResult({
        type: 'soft-skill',
        domain: `${currentTopic.id} (${sessionQuestions.length}Q)`,
        score: correct,
        totalQuestions: sessionQuestions.length,
        weakTopics: pct < 70 ? [currentTopic.id] : [],
        feedback: currentTopic.guidelines[0],
      });
      await loadHistory();
    } catch {
      // Ignore if offline
    }
  };

  const selectedAnswer = answers[currentIndex];
  const showInstantFeedback = selectedAnswer !== undefined;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Aptitude, Grammar &amp; Soft Skills
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Practice across Logical Reasoning, Grammar, Quantitative Aptitude &amp; Workplace Behavioral Pillars
          </p>
        </div>

        {/* Practice Set Size + Shuffle */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-zinc-100 dark:bg-zinc-900 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs">
            {[
              { count: 10, label: '10 Qs' },
              { count: 20, label: '20 Qs' },
              { count: 40, label: 'All 40 Qs' },
            ].map((opt) => (
              <button
                key={opt.count}
                type="button"
                onClick={() => resetSession(selectedId, opt.count, false)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  sessionLength === opt.count
                    ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-white shadow-sm'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => resetSession(selectedId, sessionLength, true)}
            title="Shuffle question order"
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-indigo-400 transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5 text-indigo-500" />
            <span>Shuffle</span>
          </button>
        </div>
      </div>

      {/* Searchable Category Dropdown (matching Course Assessment layout) */}
      <div className="studio-card rounded-2xl p-4 sm:p-5 relative z-20" ref={dropdownRef}>
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
          Select Skill Category ({SOFT_SKILL_CATEGORIES.length} Categories Available)
        </label>
        <button
          type="button"
          onClick={() => setDropdownOpen((o) => !o)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500/60 text-left transition-colors"
        >
          <div className="flex items-center space-x-3 min-w-0">
            <Layers className="w-4 h-4 text-indigo-500 flex-shrink-0" />
            <div className="min-w-0">
              <span className="text-sm font-bold text-zinc-900 dark:text-white block truncate">
                {currentTopic.id}
              </span>
              <span className="text-[11px] text-zinc-500 block truncate">
                {currentTopic.group} • {currentTopic.questions.length} practice questions
              </span>
            </div>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-zinc-400 flex-shrink-0 ml-2 transition-transform ${
              dropdownOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {dropdownOpen && (
          <div className="absolute left-4 right-4 mt-2 bg-white dark:bg-[#14141a] border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-30">
            <div className="p-2.5 border-b border-zinc-200 dark:border-zinc-800">
              <div className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  value={topicSearch}
                  onChange={(e) => setTopicSearch(e.target.value)}
                  placeholder="Search category (e.g. Grammar, Logical, Leadership, Teamwork)..."
                  className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="max-h-72 overflow-y-auto p-1.5 space-y-2">
              {['Aptitude & Verbal', 'Workplace & Behavioral'].map((groupName) => {
                const items = filteredCategories.filter((c) => c.group === groupName);
                if (items.length === 0) return null;
                return (
                  <div key={groupName} className="space-y-0.5">
                    <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      {groupName}
                    </div>
                    {items.map((cat) => {
                      const active = cat.id === selectedId;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => resetSession(cat.id, sessionLength, false)}
                          className={`w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors ${
                            active
                              ? 'bg-indigo-600 text-white font-semibold'
                              : 'text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/80'
                          }`}
                        >
                          <span className="truncate">{cat.id}</span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded flex-shrink-0 ${
                              active
                                ? 'bg-white/20 text-white'
                                : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-500'
                            }`}
                          >
                            {cat.questions.length} Qs
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
              {filteredCategories.length === 0 && (
                <div className="p-4 text-center text-xs text-zinc-500">
                  No matching category found.
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Main 2-Column Workspace (matching Course Assessment) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Active Scenario Card */}
        <div className="lg:col-span-8 studio-card rounded-2xl p-6 space-y-5">
          {submitted && scoreSummary && (
            <div className="p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-indigo-500" />
                  <span className="text-sm font-bold text-zinc-900 dark:text-white">
                    {currentTopic.id} Completed: {scoreSummary.correct} / {scoreSummary.total} ({scoreSummary.pct}%)
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300">
                  {scoreSummary.pct >= 80
                    ? 'Excellent situational judgment and professional maturity!'
                    : 'Review the explanations on any missed scenarios using the question map.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => resetSession(selectedId, sessionLength, true)}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold flex-shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>New Practice</span>
              </button>
            </div>
          )}

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                {currentTopic.id} • Question {currentIndex + 1} of {sessionQuestions.length}
              </span>
              <span className="text-zinc-500 font-mono">
                {answeredCount}/{sessionQuestions.length} answered
              </span>
            </div>
            <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-300"
                style={{
                  width: `${Math.round(((currentIndex + 1) / Math.max(sessionQuestions.length, 1)) * 100)}%`,
                }}
              />
            </div>
          </div>

          {/* Question & Options */}
          {activeQuestion && (
            <div className="space-y-4 pt-1">
              <h2 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white leading-relaxed">
                {activeQuestion.q}
              </h2>

              <div className="space-y-2.5">
                {activeQuestion.options.map((opt, idx) => {
                  const isSelected = selectedAnswer === idx;
                  const isCorrect = showInstantFeedback && idx === activeQuestion.best;
                  const isWrong = showInstantFeedback && isSelected && idx !== activeQuestion.best;

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-4 rounded-xl text-xs sm:text-sm border transition-all flex items-start justify-between gap-3 ${
                        isCorrect
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-200 font-semibold'
                          : isWrong
                            ? 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300'
                            : isSelected
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-700 dark:text-indigo-200 font-medium'
                              : 'bg-zinc-50 dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-indigo-400/50'
                      }`}
                    >
                      <span>{opt}</span>
                      {isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />}
                      {isWrong && <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>

              {showInstantFeedback && activeQuestion.explanation && (
                <div className="p-3.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    Why this works:{' '}
                  </span>
                  {activeQuestion.explanation}
                </div>
              )}
            </div>
          )}

          {/* Navigation Controls */}
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 disabled:opacity-40"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            {currentIndex < sessionQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((i) => Math.min(sessionQuestions.length - 1, i + 1))
                }
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
              >
                <span>Next Scenario</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              !submitted && (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-semibold shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Complete &amp; Save Score</span>
                </button>
              )
            )}
          </div>
        </div>

        {/* Right Column: Question Map + Guidelines + Last 6 History */}
        <div className="lg:col-span-4 space-y-4">
          <div className="studio-card rounded-2xl p-4 space-y-3">
            <div className="text-xs font-bold text-zinc-900 dark:text-white flex items-center justify-between">
              <span>Question Navigator</span>
              <span className="text-[11px] font-mono text-zinc-500">
                {answeredCount}/{sessionQuestions.length}
              </span>
            </div>
            <div className="grid grid-cols-6 gap-1.5 max-h-60 overflow-y-auto pr-1">
              {sessionQuestions.map((q, idx) => {
                const ans = answers[idx];
                const isCurrent = idx === currentIndex;
                const isRight = ans !== undefined && ans === q.best;
                const isWrong = ans !== undefined && ans !== q.best;

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-8 rounded-lg text-[11px] font-semibold border transition-all ${
                      isCurrent
                        ? 'ring-2 ring-indigo-500 border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                        : isRight
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                          : isWrong
                            ? 'bg-rose-500/15 border-rose-500/30 text-rose-700 dark:text-rose-300'
                            : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="studio-card rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center space-x-2 text-xs font-bold text-zinc-900 dark:text-white">
              <BookOpen className="w-3.5 h-3.5 text-amber-500" />
              <span>{currentTopic.id} Playbook</span>
            </div>
            {currentTopic.guidelines.map((g, i) => (
              <div
                key={i}
                className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed pl-2.5 border-l-2 border-indigo-500/40"
              >
                {g}
              </div>
            ))}
          </div>

          {history.length > 0 && (
            <div className="studio-card rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-bold text-zinc-900 dark:text-white">
                  <Users className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Recent Practice</span>
                </div>
                <span className="text-[10px] text-zinc-500">Last 6</span>
              </div>
              <div className="space-y-1.5">
                {history.slice(0, 6).map((h) => (
                  <div
                    key={h._id || h.id}
                    className="flex items-center justify-between text-[11px] px-2.5 py-1.5 rounded-lg bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800"
                  >
                    <span className="text-zinc-700 dark:text-zinc-300 truncate pr-2">
                      {h.domain}
                    </span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">
                      {h.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
