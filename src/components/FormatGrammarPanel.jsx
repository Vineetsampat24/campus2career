import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  LayoutTemplate,
  ListChecks,
  SpellCheck2,
  Wand2,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  FileEdit,
} from 'lucide-react';
import DetailedBreakdown from './DetailedBreakdown';

function scoreBadgeTone(score) {
  if (score >= 80) {
    return 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25';
  }
  if (score >= 60) {
    return 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25';
  }
  return 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25';
}

function StatusIcon({ status }) {
  if (status === 'passed') {
    return <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />;
  }
  if (status === 'warning') {
    return <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />;
  }
  return <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />;
}

export default function FormatGrammarPanel({
  result,
  onOpenBuilder,
}) {
  const [grammarFilter, setGrammarFilter] = useState('All');
  const [copiedId, setCopiedId] = useState('');

  if (!result) return null;

  const { formatAudit, bulletAudit, grammarAudit, checks = [] } = result;

  // Graceful fallback for older saved scans prior to formatAudit/grammarAudit
  if (!formatAudit && !bulletAudit && !grammarAudit) {
    return (
      <div className="space-y-4">
        <DetailedBreakdown checks={checks} />
      </div>
    );
  }

  const handleCopyText = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedId(key);
    setTimeout(() => setCopiedId(''), 1800);
  };

  const issues = grammarAudit?.issues || [];
  const filteredIssues =
    grammarFilter === 'All'
      ? issues
      : issues.filter((item) => item.category === grammarFilter);

  const summaryPillCards = [
    {
      label: 'Layout & Spacing',
      score: formatAudit?.score ?? 0,
      sub: `${formatAudit?.estimatedPages || '1 Page'} • ${formatAudit?.bulletRatioPct ?? 0}% bulleted`,
      icon: LayoutTemplate,
      accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    },
    {
      label: 'Bullet Quality',
      score: bulletAudit?.score ?? 0,
      sub: `${bulletAudit?.totalBullets ?? 0} bullets • ~${bulletAudit?.avgBulletWords ?? 0} words avg`,
      icon: ListChecks,
      accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20',
    },
    {
      label: 'Grammar & Mechanics',
      score: grammarAudit?.score ?? 100,
      sub:
        (grammarAudit?.totalIssues ?? 0) === 0
          ? 'Spotless writing'
          : `${grammarAudit.totalIssues} issue${grammarAudit.totalIssues > 1 ? 's' : ''} detected`,
      icon: SpellCheck2,
      accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    },
  ];

  return (
    <div className="space-y-5">
      {/* Top 3 Quality Sub-Score Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {summaryPillCards.map((card) => {
          const IconComp = card.icon;
          return (
            <div
              key={card.label}
              className="studio-card rounded-2xl p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center space-x-3 min-w-0">
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 ${card.accent}`}>
                  <IconComp className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {card.label}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-zinc-400 truncate mt-0.5">
                    {card.sub}
                  </div>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-extrabold font-mono border flex-shrink-0 ${scoreBadgeTone(
                  card.score
                )}`}
              >
                {card.score}%
              </span>
            </div>
          );
        })}
      </div>

      {/* SECTION 1: Visual Look, Whitespace & Spacing Audit */}
      {formatAudit && (
        <div className="studio-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <LayoutTemplate className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Visual Layout, Whitespace &amp; Spacing Check
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                  How clean, breathable, and scannable your resume looks to recruiters &amp; ATS parsers
                </p>
              </div>
            </div>

            {onOpenBuilder && (
              <button
                type="button"
                onClick={() => onOpenBuilder('format')}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold transition-all"
              >
                <FileEdit className="w-3.5 h-3.5" />
                <span>Fix Layout in Builder</span>
              </button>
            )}
          </div>

          {/* Layout Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { label: 'Word Count', val: `${formatAudit.wordCount || 0} words` },
              { label: 'Page Estimate', val: formatAudit.estimatedPages || '1 Page' },
              { label: 'Multi-Spaces / Tabs', val: `${formatAudit.multiSpaceCount || 0} lines` },
              { label: 'Core Sections', val: `${formatAudit.detectedSectionsCount || 0}/4` },
            ].map((stat) => (
              <div
                key={stat.label}
                className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-slate-200/90 dark:border-zinc-800/80"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  {stat.label}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                  {stat.val}
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Layout Findings */}
          <div className="space-y-2.5">
            {(formatAudit.findings || []).map((f) => (
              <div
                key={f.id}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-slate-200/90 dark:border-zinc-800/80 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start space-x-2.5 min-w-0">
                    <StatusIcon status={f.status} />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                          {f.title}
                        </h4>
                        <span className="px-2 py-0.5 rounded-md bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-[10px] font-mono text-slate-600 dark:text-zinc-300">
                          {f.metric}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-zinc-400 mt-1 leading-relaxed">
                        {f.detail}
                      </p>
                      {f.status !== 'passed' && f.fixHint && (
                        <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium mt-1">
                          Tip: {f.fixHint}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {Array.isArray(f.examples) && f.examples.length > 0 && (
                  <div className="pl-6 space-y-1">
                    {f.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 truncate"
                      >
                        {ex}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 2: Bullet Points Strength & AI Rewrites */}
      {bulletAudit && (
        <div className="studio-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-600 dark:text-sky-400">
                <ListChecks className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Bullet Point Structure &amp; Impact Inspector
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                  Checks bullet symbols, conciseness (under 28 words), action-verb openings, and metrics
                </p>
              </div>
            </div>

            {onOpenBuilder && (
              <button
                type="button"
                onClick={() => onOpenBuilder('bullets')}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-semibold transition-all"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Upgrade Bullets in Builder</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { label: 'Bullets Found', val: `${bulletAudit.totalBullets || 0}` },
              {
                label: 'Strong Verb Openers',
                val: `${bulletAudit.strongVerbBullets || 0}/${bulletAudit.inspectedCount || 0}`,
              },
              {
                label: 'Quantified Metrics',
                val: `${bulletAudit.quantifiedBullets || 0}/${bulletAudit.inspectedCount || 0}`,
              },
              {
                label: 'Symbol Style',
                val: bulletAudit.mixedBulletSymbols
                  ? 'Mixed (Fix)'
                  : bulletAudit.totalBullets > 0
                    ? 'Consistent'
                    : 'No Bullets',
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-slate-200/90 dark:border-zinc-800/80"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  {stat.label}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                  {stat.val}
                </div>
              </div>
            ))}
          </div>

          {(bulletAudit.rewriteSuggestions || []).length > 0 ? (
            <div className="space-y-3 pt-1">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-800 dark:text-zinc-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>AI Bullet Rewrite Previews</span>
              </div>
              {bulletAudit.rewriteSuggestions.map((rw, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-slate-200 dark:border-zinc-800 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
                      Line {rw.lineNumber} • {rw.reason}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyText(rw.improved, `rw_${idx}`)}
                      className="inline-flex items-center space-x-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      {copiedId === `rw_${idx}` ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Rewrite</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-lg bg-rose-500/[0.06] border border-rose-500/20">
                      <span className="text-[10px] font-bold uppercase text-rose-600 dark:text-rose-400 block mb-1">
                        Before (Detected)
                      </span>
                      <p className="text-[11px] text-slate-700 dark:text-zinc-300 leading-relaxed">
                        {rw.original}
                      </p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-500/[0.07] border border-emerald-500/25">
                      <span className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400 block mb-1">
                        After (AI Upgraded)
                      </span>
                      <p className="text-[11px] text-slate-900 dark:text-zinc-100 font-medium leading-relaxed">
                        {rw.improved}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center space-x-2.5 text-xs text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>Your bullet points open strongly with clean length and consistent formatting.</span>
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: Grammar, Spelling & Writing Mistakes Checker */}
      {grammarAudit && (
        <div className="studio-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <SpellCheck2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Grammar, Spelling &amp; Writing Mechanics
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                  Catches typos, passive voice, first-person pronouns, repeated words &amp; punctuation slips
                </p>
              </div>
            </div>

            {onOpenBuilder && (
              <button
                type="button"
                onClick={() => onOpenBuilder('grammar')}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold transition-all"
              >
                <span>Open &amp; Fix in Builder</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'All', label: `All (${issues.length})` },
              { id: 'Spelling', label: `Spelling (${grammarAudit.counts?.spelling || 0})` },
              { id: 'Grammar', label: `Grammar (${grammarAudit.counts?.grammar || 0})` },
              { id: 'Punctuation', label: `Punctuation (${grammarAudit.counts?.punctuation || 0})` },
              { id: 'Tone & Style', label: `Tone & Style (${grammarAudit.counts?.style || 0})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGrammarFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                  grammarFilter === tab.id
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border-slate-200 dark:border-zinc-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filteredIssues.length === 0 ? (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center space-x-2.5 text-xs text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>
                {issues.length === 0
                  ? 'Spotless! Zero spelling, grammar, or punctuation mistakes found in your resume.'
                  : `No issues detected under "${grammarFilter}".`}
              </span>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredIssues.map((issue) => {
                const sevStyle =
                  issue.severity === 'critical'
                    ? 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25'
                    : issue.severity === 'warning'
                      ? 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25'
                      : 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/25';

                return (
                  <div
                    key={issue.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-slate-200 dark:border-zinc-800 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${sevStyle}`}>
                          {issue.category}
                        </span>
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {issue.title}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">
                          Line {issue.lineNumber}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyText(issue.suggestion, issue.id)}
                        className="inline-flex items-center space-x-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        {copiedId === issue.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-500" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Fix</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-600 dark:text-zinc-400">
                      {issue.explanation}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-700 dark:text-rose-300 line-through">
                        {issue.found}
                      </span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                      <span className="px-2 py-0.5 rounded bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-semibold">
                        {issue.suggestion}
                      </span>
                    </div>

                    {issue.snippet && (
                      <div className="text-[11px] font-mono px-2.5 py-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 truncate">
                        “{issue.snippet}”
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Standard ATS Structure Checklist */}
      <DetailedBreakdown checks={checks} />
    </div>
  );
}
