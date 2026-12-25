import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  ArrowRight,
  ArrowLeft,
  Shuffle,
  ChevronDown,
  Search,
  Briefcase,
} from 'lucide-react';
import {
  ROLE_QUIZ_TRACKS,
  getQuestionsForRole,
  getTopicSummaryForRole,
} from '../data/technicalQuizBank';
import {
  fetchAssessments,
  saveAssessmentResult,
  fetchKnowledgeRoles,
} from '../services/api';

function shuffleQuestions(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function AssessmentView() {
  const [allRoles, setAllRoles] = useState(
    ROLE_QUIZ_TRACKS.map((t) => ({ slug: t.id, title: t.id, category: 'Featured' }))
  );
  const [selectedRoleObj, setSelectedRoleObj] = useState({
    slug: ROLE_QUIZ_TRACKS[0].id,
    title: ROLE_QUIZ_TRACKS[0].id,
    category: 'Full-Stack',
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [roleSearch, setRoleSearch] = useState('');

  const [quizSize, setQuizSize] = useState(15); // 15 | 30 | 60
  const [shuffleKey, setShuffleKey] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submittedResult, setSubmittedResult] = useState(null);
  const [pastResults, setPastResults] = useState([]);

  const dropdownRef = useRef(null);

  const loadHistory = async () => {
    try {
      const res = await fetchAssessments();
      setPastResults((res.assessments || []).filter((a) => a.type === 'technical'));
    } catch {
      // Ignore if offline
    }
  };

  useEffect(() => {
    loadHistory();
    fetchKnowledgeRoles({ limit: 200 })
      .then((res) => {
        if (res.roles && res.roles.length > 0) {
          setAllRoles(res.roles);
          setSelectedRoleObj(res.roles[0]);
        }
      })
      .catch(() => {
        // Keep fallback ROLE_QUIZ_TRACKS if offline
      });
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

  const filteredRoles = useMemo(() => {
    const q = roleSearch.trim().toLowerCase();
    if (!q) return allRoles;
    return allRoles.filter(
      (r) =>
        (r.title || '').toLowerCase().includes(q) ||
        (r.category || '').toLowerCase().includes(q)
    );
  }, [allRoles, roleSearch]);

  const rolePool = useMemo(
    () => getQuestionsForRole(selectedRoleObj),
    [selectedRoleObj]
  );

  const topicSummary = useMemo(
    () => getTopicSummaryForRole(selectedRoleObj),
    [selectedRoleObj]
  );

  const activeQuestions = useMemo(() => {
    const ordered = shuffleKey === 0 ? rolePool : shuffleQuestions(rolePool);
    return ordered.slice(0, Math.min(quizSize, ordered.length));
  }, [rolePool, quizSize, shuffleKey]);

  const startNewQuiz = (roleObj = selectedRoleObj, size = quizSize, doShuffle = false) => {
    setSelectedRoleObj(roleObj);
    setQuizSize(size);
    setCurrentIdx(0);
    setAnswers({});
    setSubmittedResult(null);
    setDropdownOpen(false);
    if (doShuffle) setShuffleKey((k) => k + 1);
  };

  const handleSubmit = async () => {
    let correct = 0;
    const weakTopicsSet = new Set();

    activeQuestions.forEach((item, idx) => {
      if (answers[idx] === item.answer) {
        correct += 1;
      } else {
        weakTopicsSet.add(item.topic);
      }
    });

    const weakTopics = Array.from(weakTopicsSet);
    const percentage = Math.round((correct / Math.max(activeQuestions.length, 1)) * 100);
    const feedback =
      percentage >= 80
        ? 'Strong interview readiness across this role’s core stack!'
        : percentage >= 60
          ? 'Solid baseline — review the weak topics flagged below.'
          : 'Focus on the highlighted skill gaps before technical rounds.';

    setSubmittedResult({
      score: correct,
      total: activeQuestions.length,
      percentage,
      weakTopics,
      feedback,
    });

    try {
      await saveAssessmentResult({
        type: 'technical',
        domain: `${selectedRoleObj.title} (${activeQuestions.length}Q)`,
        score: correct,
        totalQuestions: activeQuestions.length,
        weakTopics,
        feedback,
      });
      await loadHistory();
    } catch {
      // Ignore if offline
    }
  };

  const currentQ = activeQuestions[currentIdx];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header + Quiz Length Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">
            📝 Online Role Assessments
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            60+ tailored technical &amp; interview questions across all {allRoles.length} career roles
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-zinc-100 dark:bg-zinc-900 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs">
            {[
              { size: 15, label: 'Quick 15' },
              { size: 30, label: 'Standard 30' },
              { size: 60, label: 'Full 60' },
            ].map((opt) => (
              <button
                key={opt.size}
                type="button"
                onClick={() => startNewQuiz(selectedRoleObj, opt.size, false)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  quizSize === opt.size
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
            onClick={() => startNewQuiz(selectedRoleObj, quizSize, true)}
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-indigo-400 transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5 text-indigo-500" />
            <span>Shuffle</span>
          </button>
        </div>
      </div>

      {/* Searchable Every-Role Dropdown Selector */}
      <div className="studio-card rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-20">
        <div className="flex-1 relative" ref={dropdownRef}>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
            Select Assessment Role ({allRoles.length} Roles Available)
          </label>
          <button
            type="button"
            onClick={() => setDropdownOpen((o) => !o)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500/60 text-left transition-colors"
          >
            <div className="flex items-center space-x-3 min-w-0">
              <Briefcase className="w-4 h-4 text-indigo-500 flex-shrink-0" />
              <div className="min-w-0">
                <span className="text-sm font-bold text-zinc-900 dark:text-white block truncate">
                  {selectedRoleObj.title}
                </span>
                <span className="text-[11px] text-zinc-500 block truncate">
                  {selectedRoleObj.category} • Covered topics: {topicSummary}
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
            <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-[#14141a] border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-30">
              <div className="p-2.5 border-b border-zinc-200 dark:border-zinc-800">
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    autoFocus
                    value={roleSearch}
                    onChange={(e) => setRoleSearch(e.target.value)}
                    placeholder="Type any role (e.g. Data Scientist, Embedded, Cyber, React)..."
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
                {filteredRoles.length === 0 ? (
                  <div className="p-4 text-center text-xs text-zinc-500">
                    No matching role found.
                  </div>
                ) : (
                  filteredRoles.map((r) => {
                    const isActive = r.title === selectedRoleObj.title;
                    return (
                      <button
                        key={r.slug || r.title}
                        type="button"
                        onClick={() => startNewQuiz(r, quizSize, false)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors ${
                          isActive
                            ? 'bg-indigo-600 text-white font-semibold'
                            : 'text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/80'
                        }`}
                      >
                        <span className="truncate">{r.title}</span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded flex-shrink-0 ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-500'
                          }`}
                        >
                          {r.category} • 60 Qs
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Assessment Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 studio-card rounded-2xl p-6 space-y-5">
          {submittedResult && (
            <div className="p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-indigo-500" />
                  <span className="text-sm font-bold text-zinc-900 dark:text-white">
                    Score: {submittedResult.score} / {submittedResult.total} ({submittedResult.percentage}%)
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300">
                  {submittedResult.feedback}
                </p>
                {submittedResult.weakTopics.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    <span className="text-[11px] font-semibold text-rose-500 mr-1">
                      Review topics:
                    </span>
                    {submittedResult.weakTopics.slice(0, 6).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-300 border border-rose-500/20 text-[10px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => startNewQuiz(selectedRoleObj, quizSize, true)}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold flex-shrink-0 self-start"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake</span>
              </button>
            </div>
          )}

          {/* Top Bar inside Card */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Question {currentIdx + 1} / {activeQuestions.length}
              </span>
              {currentQ && (
                <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] font-medium text-zinc-600 dark:text-zinc-400">
                  {currentQ.topic}
                </span>
              )}
            </div>

            <div className="flex items-center space-x-3 text-xs text-zinc-500 font-mono">
              <span>
                {answeredCount}/{activeQuestions.length} answered
              </span>
            </div>
          </div>

          {/* Active Question */}
          {currentQ && (
            <div className="space-y-4">
              <h2 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white leading-relaxed">
                {currentQ.q}
              </h2>

              <div className="space-y-2.5">
                {currentQ.options.map((opt, optIdx) => {
                  const isSelected = answers[currentIdx] === optIdx;
                  const isCorrect = submittedResult && optIdx === currentQ.answer;
                  const isWrongSelected =
                    submittedResult && isSelected && optIdx !== currentQ.answer;

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={Boolean(submittedResult)}
                      onClick={() => setAnswers((p) => ({ ...p, [currentIdx]: optIdx }))}
                      className={`w-full text-left p-4 rounded-xl text-xs sm:text-sm border transition-all flex items-center justify-between gap-3 ${
                        isCorrect
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300 font-semibold'
                          : isWrongSelected
                            ? 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300'
                            : isSelected
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-700 dark:text-indigo-200 font-medium'
                              : 'bg-zinc-50 dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-indigo-400/50'
                      }`}
                    >
                      <span>{opt}</span>
                      {isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />}
                      {isWrongSelected && <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {submittedResult && currentQ.explanation && (
                <div className="p-3.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    Explanation:{' '}
                  </span>
                  {currentQ.explanation}
                </div>
              )}
            </div>
          )}

          {/* Bottom Controls */}
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 disabled:opacity-40"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <div className="flex items-center space-x-2">
              {currentIdx < activeQuestions.length - 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIdx((i) => Math.min(activeQuestions.length - 1, i + 1))
                  }
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}

              {!submittedResult && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={answeredCount === 0}
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-semibold shadow-sm disabled:opacity-40"
                >
                  <ClipboardCheck className="w-3.5 h-3.5" />
                  <span>Submit ({answeredCount}/{activeQuestions.length})</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Question Grid + Past Scores */}
        <div className="lg:col-span-4 space-y-4">
          <div className="studio-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-zinc-900 dark:text-white">
                Question Grid ({activeQuestions.length} Qs)
              </h3>
              <span className="text-[10px] text-zinc-500">
                Pool: {rolePool.length} Qs
              </span>
            </div>

            <div className="grid grid-cols-6 gap-1.5 max-h-60 overflow-y-auto pr-1">
              {activeQuestions.map((q, idx) => {
                const ans = answers[idx];
                const isCurrent = idx === currentIdx;
                const isRight = submittedResult && ans === q.answer;
                const isWrong = submittedResult && ans !== undefined && ans !== q.answer;

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-8 rounded-lg text-[11px] font-semibold border transition-all ${
                      isCurrent
                        ? 'ring-2 ring-indigo-500 border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                        : isRight
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                          : isWrong
                            ? 'bg-rose-500/15 border-rose-500/30 text-rose-700 dark:text-rose-300'
                            : ans !== undefined
                              ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-600 dark:text-indigo-300'
                              : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] text-zinc-500 pt-2 border-t border-zinc-200 dark:border-zinc-800">
              Topics: {topicSummary}
            </p>
          </div>

          <div className="studio-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-zinc-900 dark:text-white">
                Assessment History
              </h3>
              <span className="text-[10px] text-zinc-500">Last 6 Attempts</span>
            </div>
            {pastResults.length === 0 ? (
              <p className="text-xs text-zinc-500">
                Complete an assessment to record your last 6 domain scores here.
              </p>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {pastResults.slice(0, 6).map((r) => (
                  <div
                    key={r._id || r.id}
                    className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-200 truncate">
                        {r.domain}
                      </p>
                      <p className="text-[10px] text-zinc-500">
                        {r.score}/{r.totalQuestions} correct
                      </p>
                    </div>
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                      {r.percentage}%
                    </span>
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
