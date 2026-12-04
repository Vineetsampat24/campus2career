import React, { useState } from 'react';
import {
  ShieldCheck,
  Download,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
  FileEdit,
  Upload,
} from 'lucide-react';

function StatusPill({ status }) {
  if (status === 'passed') {
    return (
      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
        Strong
      </span>
    );
  }
  if (status === 'warning') {
    return (
      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/12 text-amber-700 dark:text-amber-300 border border-amber-500/25">
        Polish
      </span>
    );
  }
  return (
    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/12 text-rose-700 dark:text-rose-300 border border-rose-500/25">
      Needs Fix
    </span>
  );
}

export function AtsAuditSidebar({
  result,
  onExport,
  onReAnalyze,
  onNewUpload,
  onOpenBuilder,
}) {
  const [openGroup, setOpenGroup] = useState('content');
  const [showTextPreview, setShowTextPreview] = useState(false);
  if (!result) return null;

  const {
    overallScore = 0,
    verdict,
    metrics = {},
    checks = [],
    formatAudit,
    bulletAudit,
    grammarAudit,
    wordCount = 0,
    fileName,
    scannedPreview,
    resumePreview,
  } = result;
  const previewSnippet = scannedPreview || resumePreview || '';

  const scoreColor =
    overallScore >= 75
      ? { stroke: '#10b981', text: 'text-emerald-600 dark:text-emerald-400', badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25' }
      : overallScore >= 50
        ? { stroke: '#f59e0b', text: 'text-amber-600 dark:text-amber-400', badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25' }
        : { stroke: '#f43f5e', text: 'text-rose-600 dark:text-rose-400', badge: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25' };

  // Semi-circle SVG arc math (radius 64, circumference half = pi * r)
  const r = 64;
  const semiCircumference = Math.PI * r;
  const dashOffset = semiCircumference - (Math.min(100, Math.max(0, overallScore)) / 100) * semiCircumference;

  const contentAvg = Math.round(
    ((metrics.skillScore ?? 0) + (metrics.keywordScore ?? 0) + (metrics.experienceScore ?? 0)) / 3
  );
  const structureAvg = metrics.formattingScore ?? 0;
  const qualityAvg = Math.round(
    ((formatAudit?.score ?? structureAvg) +
      (bulletAudit?.score ?? metrics.bulletScore ?? 75) +
      (grammarAudit?.score ?? metrics.grammarScore ?? 85)) /
      3
  );

  const contentChecks = [
    {
      label: 'Skill Match Rate',
      status: (metrics.skillScore ?? 0) >= 75 ? 'passed' : (metrics.skillScore ?? 0) >= 50 ? 'warning' : 'failed',
    },
    {
      label: 'Keyword Coverage',
      status: (metrics.keywordScore ?? 0) >= 75 ? 'passed' : (metrics.keywordScore ?? 0) >= 50 ? 'warning' : 'failed',
    },
    {
      label: 'Quantifying Impact',
      status: (metrics.experienceScore ?? 0) >= 75 ? 'passed' : (metrics.experienceScore ?? 0) >= 50 ? 'warning' : 'failed',
    },
  ];

  const writingQualityChecks = [
    {
      label: 'Layout & Spacing',
      status:
        (formatAudit?.score ?? structureAvg) >= 80
          ? 'passed'
          : (formatAudit?.score ?? structureAvg) >= 60
            ? 'warning'
            : 'failed',
    },
    {
      label: 'Bullet Structure',
      status:
        (bulletAudit?.score ?? metrics.bulletScore ?? 75) >= 75
          ? 'passed'
          : (bulletAudit?.score ?? metrics.bulletScore ?? 75) >= 55
            ? 'warning'
            : 'failed',
    },
    {
      label: 'Grammar & Spelling',
      status:
        (grammarAudit?.score ?? metrics.grammarScore ?? 85) >= 85
          ? 'passed'
          : (grammarAudit?.score ?? metrics.grammarScore ?? 85) >= 65
            ? 'warning'
            : 'failed',
    },
  ];

  const sectionChecks = checks.slice(0, 5).map((c) => ({
    label: c.title,
    status: c.status,
  }));

  const groups = [
    {
      id: 'content',
      title: 'CONTENT & IMPACT',
      pct: contentAvg,
      rows: contentChecks,
    },
    {
      id: 'quality',
      title: 'FORMAT & GRAMMAR',
      pct: qualityAvg,
      rows: writingQualityChecks,
    },
    {
      id: 'sections',
      title: 'ATS SECTIONS',
      pct: structureAvg,
      rows: sectionChecks,
    },
  ];

  return (
    <aside className="studio-card rounded-2xl p-6 space-y-5 lg:sticky lg:top-24">
      <div className="text-center space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Your ATS Score
        </div>

        {/* Semi-Circular Speedometer Gauge */}
        <div className="relative w-44 h-24 mx-auto flex items-end justify-center">
          <svg className="w-44 h-24 overflow-visible" viewBox="0 0 160 88">
            <path
              d="M 16 80 A 64 64 0 0 1 144 80"
              fill="none"
              strokeWidth="12"
              strokeLinecap="round"
              className="text-zinc-200 dark:text-zinc-800"
              stroke="currentColor"
            />
            <path
              d="M 16 80 A 64 64 0 0 1 144 80"
              fill="none"
              strokeWidth="12"
              strokeLinecap="round"
              stroke={scoreColor.stroke}
              strokeDasharray={semiCircumference}
              strokeDashoffset={dashOffset}
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute bottom-0 text-center">
            <div className={`text-3xl font-black tracking-tight leading-none ${scoreColor.text}`}>
              {overallScore}
              <span className="text-sm font-semibold text-zinc-400">/100</span>
            </div>
          </div>
        </div>

        <div className="pt-1 flex flex-col items-center space-y-1.5">
          <span
            className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${scoreColor.badge}`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{verdict?.title || 'Analyzed'}</span>
          </span>
          {verdict?.percentile && (
            <span className="text-[11px] text-zinc-500">{verdict.percentile}</span>
          )}
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="space-y-2">
        <button
          onClick={onExport}
          type="button"
          className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-600/20 transition-all"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Audit Report</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          {onOpenBuilder && (
            <button
              onClick={onOpenBuilder}
              type="button"
              className="inline-flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
            >
              <FileEdit className="w-3.5 h-3.5" />
              <span>Fix in Builder</span>
            </button>
          )}
          {onNewUpload && (
            <button
              onClick={onNewUpload}
              type="button"
              className="inline-flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>New Scan</span>
            </button>
          )}
        </div>
      </div>

      {/* Accordion Category Breakdown (Enhancv-inspired, all unlocked) */}
      <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
        {groups.map((grp) => {
          const isOpen = openGroup === grp.id;
          const pctTone =
            grp.pct >= 75
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : grp.pct >= 50
                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                : 'bg-rose-500/15 text-rose-700 dark:text-rose-300';

          return (
            <div
              key={grp.id}
              className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-950/50 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenGroup(isOpen ? '' : grp.id)}
                className="w-full px-3.5 py-2.5 flex items-center justify-between text-left"
              >
                <span className="text-[11px] font-bold tracking-wider text-zinc-800 dark:text-zinc-200">
                  {grp.title}
                </span>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold font-mono ${pctTone}`}>
                    {grp.pct}%
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-3.5 h-3.5 text-zinc-400" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="px-3.5 pb-3 pt-1 space-y-2 border-t border-zinc-200/60 dark:border-zinc-800/60">
                  {grp.rows.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center space-x-1.5 min-w-0">
                        {row.status === 'passed' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        ) : row.status === 'warning' ? (
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                        )}
                        <span className="text-[11px] text-zinc-700 dark:text-zinc-300 truncate">
                          {row.label}
                        </span>
                      </div>
                      <StatusPill status={row.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {onReAnalyze && (
        <button
          onClick={onReAnalyze}
          type="button"
          className="w-full inline-flex items-center justify-center space-x-1.5 py-2 rounded-xl text-[11px] font-medium text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Re-run Analysis</span>
        </button>
      )}

      {previewSnippet && (
        <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
          <button
            type="button"
            onClick={() => setShowTextPreview((v) => !v)}
            className="w-full flex items-center justify-between text-[11px] text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
          >
            <span className="truncate">
              Scanned: {fileName || 'Resume'} ({wordCount || formatAudit?.wordCount || 0} words)
            </span>
            <span className="font-semibold text-indigo-600 dark:text-indigo-400 flex-shrink-0 ml-2">
              {showTextPreview ? 'Hide text' : 'Verify text'}
            </span>
          </button>
          {showTextPreview && (
            <pre className="max-h-40 overflow-y-auto p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-[10px] text-zinc-600 dark:text-zinc-400 whitespace-pre-wrap font-mono leading-relaxed">
              {previewSnippet}
            </pre>
          )}
        </div>
      )}
    </aside>
  );
}

export default function AtsScoreCard({ result, onOpenBuilder }) {
  if (!result) return null;

  const {
    overallScore = 0,
    metrics = {},
    checks = [],
    verdict,
    skills,
    formatAudit,
    bulletAudit,
    grammarAudit,
  } = result;
  const parseRate = Math.min(
    99,
    Math.max(45, Math.round(((metrics.formattingScore ?? 70) * 0.55) + (overallScore * 0.45)))
  );
  const missedRate = 100 - parseRate;
  const grammarIssuesCount = grammarAudit?.totalIssues ?? 0;
  const missingSkillsCount = skills?.missing?.length ?? 0;
  const issueCount = checks.filter((c) => c.status !== 'passed').length + (grammarIssuesCount > 0 ? 1 : 0);

  const pillars = [
    {
      label: 'Skill Match',
      value: metrics.skillScore ?? 0,
      barColor: 'bg-indigo-500',
      hint: 'Role skill coverage',
    },
    {
      label: 'Keywords',
      value: metrics.keywordScore ?? 0,
      barColor: 'bg-sky-500',
      hint: 'JD term density',
    },
    {
      label: 'Format & Space',
      value: formatAudit?.score ?? metrics.formattingScore ?? 0,
      barColor: 'bg-emerald-500',
      hint: 'Layout & whitespace',
    },
    {
      label: 'Bullet Quality',
      value: bulletAudit?.score ?? metrics.bulletScore ?? metrics.experienceScore ?? 0,
      barColor: 'bg-violet-500',
      hint: 'Action verbs & brevity',
    },
    {
      label: 'Grammar',
      value: grammarAudit?.score ?? metrics.grammarScore ?? 88,
      barColor: 'bg-amber-500',
      hint: 'Spelling & mechanics',
    },
  ];

  return (
    <div className="studio-card rounded-2xl p-6 space-y-5">
      {/* Top Diagnostic Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-zinc-900 dark:text-white">
              Content &amp; ATS Parse Rate
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {verdict?.description || 'Weighted evaluation of how clearly recruiting parsers index your resume'}
            </p>
          </div>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold border ${
            issueCount === 0
              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25'
              : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25'
          }`}
        >
          {issueCount === 0 ? '0 issues found' : `${issueCount} items to polish`}
        </span>
      </div>

      {/* Smooth Parsed vs Missed Bar (Enhancv-inspired visual!) */}
      <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-zinc-950/60 border border-zinc-200/90 dark:border-zinc-800 space-y-3">
        <div className="w-full h-3.5 rounded-full bg-rose-500/20 dark:bg-rose-500/15 overflow-hidden flex border border-zinc-200 dark:border-zinc-800">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-l-full transition-all duration-700"
            style={{ width: `${parseRate}%` }}
          />
          <div
            className="h-full bg-rose-400/50 dark:bg-rose-500/40"
            style={{
              width: `${missedRate}%`,
              backgroundImage:
                'repeating-linear-gradient(45deg, transparent, transparent 6px, rgba(255,255,255,0.28) 6px, rgba(255,255,255,0.28) 12px)',
            }}
          />
        </div>

        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-emerald-600 dark:text-emerald-400">
            {parseRate}% clearly read by ATS parsers
          </span>
          <span className="text-rose-600 dark:text-rose-400">
            {missedRate}% unparsed or missing keywords
          </span>
        </div>

        <p className="text-xs text-zinc-600 dark:text-zinc-300 text-center pt-1 font-medium">
          {parseRate >= 85
            ? 'Your resume structure parses cleanly — review missing skills, bullet rewrites, and grammar notes below to hit top-10% shortlists.'
            : 'Using clean bullet spacing, fixing grammar slips, and injecting missing skills in Resume Builder will significantly lift your ATS rank.'}
        </p>

        {onOpenBuilder && (
          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 dark:border-zinc-800/80 text-[11px]">
            <span className="text-zinc-500 dark:text-zinc-400">
              Snapshot: <strong className="text-zinc-800 dark:text-zinc-200">{missingSkillsCount}</strong> missing skills •{' '}
              <strong className="text-zinc-800 dark:text-zinc-200">{grammarIssuesCount}</strong> grammar/spacing fixes •{' '}
              <strong className="text-zinc-800 dark:text-zinc-200">{bulletAudit?.rewriteSuggestions?.length ?? 0}</strong> bullet upgrades
            </span>
            <button
              type="button"
              onClick={() => onOpenBuilder('all')}
              className="inline-flex items-center space-x-1 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <FileEdit className="w-3.5 h-3.5" />
              <span>Apply AI Fixes in Resume Builder →</span>
            </button>
          </div>
        )}
      </div>

      {/* 5 Core Score Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {pillars.map((p) => (
          <div
            key={p.label}
            className="rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200/90 dark:border-zinc-800/80 p-3.5"
          >
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-zinc-800 dark:text-zinc-200">{p.label}</span>
              <span className="font-bold text-zinc-900 dark:text-white font-mono">
                {p.value}%
              </span>
            </div>
            <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div
                className={`${p.barColor} h-full rounded-full transition-all duration-700`}
                style={{ width: `${p.value}%` }}
              />
            </div>
            <p className="text-[11px] text-zinc-500 mt-2">{p.hint}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
