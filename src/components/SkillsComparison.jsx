import React, { useState } from 'react';
import { CheckCircle2, XCircle, Sparkles, PlusCircle, FileEdit, Tag } from 'lucide-react';

export default function SkillsComparison({
  skills,
  keywordBreakdown,
  onInjectSkill,
  onOpenBuilder,
}) {
  const [filter, setFilter] = useState('all');

  if (!skills) return null;

  const { matched = [], missing = [], extraInResume = [], totalRequired = 0 } = skills;
  const matchPercentage =
    totalRequired > 0 ? Math.round((matched.length / totalRequired) * 100) : 0;

  return (
    <div className="studio-card rounded-2xl p-6 flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
              Skills Matrix
            </h3>
            <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
              {matched.length}/{totalRequired} ({matchPercentage}%)
            </span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Required stack compared against resume content
          </p>
        </div>

        <div className="flex items-center bg-zinc-100 dark:bg-zinc-900 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 text-[11px] self-start">
          {[
            { id: 'all', label: `All (${matched.length + missing.length})` },
            { id: 'matched', label: `Matched (${matched.length})` },
            { id: 'missing', label: `Missing (${missing.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                filter === tab.id
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {(filter === 'all' || filter === 'missing') && missing.length > 0 && (
          <div className="rounded-xl bg-rose-50 dark:bg-rose-500/[0.04] border border-rose-200 dark:border-rose-500/20 p-4">
            <div className="flex items-center justify-between mb-2.5 gap-2">
              <span className="inline-flex items-center space-x-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                <XCircle className="w-3.5 h-3.5" />
                <span>Missing from Your Resume ({missing.length})</span>
              </span>
              <div className="flex items-center space-x-3">
                <span className="text-[11px] text-zinc-500 hidden sm:inline">Click chip to copy</span>
                {onOpenBuilder && (
                  <button
                    type="button"
                    onClick={() => onOpenBuilder('skills')}
                    className="inline-flex items-center space-x-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    <FileEdit className="w-3 h-3" />
                    <span>Add in Builder</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {missing.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => onInjectSkill && onInjectSkill(skill)}
                  className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/25 transition-colors"
                >
                  <span className="capitalize">{skill}</span>
                  <PlusCircle className="w-3 h-3 opacity-70" />
                </button>
              ))}
            </div>
          </div>
        )}

        {(filter === 'all' || filter === 'matched') && (
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/[0.04] border border-emerald-200 dark:border-emerald-500/20 p-4">
            <div className="flex items-center justify-between mb-2.5">
              <span className="inline-flex items-center space-x-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified in Your Resume ({matched.length})</span>
              </span>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400/70">
                Detected
              </span>
            </div>

            {matched.length === 0 ? (
              <p className="text-xs text-zinc-500">No direct skill matches detected yet.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {matched.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/25"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-500 dark:text-emerald-400" />
                    <span className="capitalize">{skill}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {filter === 'all' && extraInResume.length > 0 && (
          <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80 p-4">
            <div className="flex items-center space-x-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
              <span>Additional Skills Detected ({extraInResume.length})</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {extraInResume.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 capitalize"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* JD & Role Keyword Density Breakdown */}
      {keywordBreakdown &&
        ((keywordBreakdown.matched?.length || 0) > 0 || (keywordBreakdown.missing?.length || 0) > 0) && (
          <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1.5 text-xs font-semibold text-zinc-900 dark:text-white">
                <Tag className="w-3.5 h-3.5 text-sky-500" />
                <span>Job Description Keyword Coverage</span>
              </div>
              <span className="text-[11px] text-zinc-500">
                {keywordBreakdown.matched?.length || 0} matched • {keywordBreakdown.missing?.length || 0} missing
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-500/[0.04] border border-emerald-200/80 dark:border-emerald-500/20">
                <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
                  Matched Keywords
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(keywordBreakdown.matched || []).length === 0 ? (
                    <span className="text-[11px] text-zinc-500">Add role keywords from the JD.</span>
                  ) : (
                    keywordBreakdown.matched.map((kw) => (
                      <span
                        key={kw}
                        className="px-2 py-0.5 rounded-md bg-white dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-[11px] text-emerald-700 dark:text-emerald-300"
                      >
                        {kw}
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-500/[0.04] border border-amber-200/80 dark:border-amber-500/20">
                <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 mb-2">
                  Missing High-Value Keywords
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(keywordBreakdown.missing || []).length === 0 ? (
                    <span className="text-[11px] text-zinc-500">Strong keyword density covered.</span>
                  ) : (
                    keywordBreakdown.missing.map((kw) => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => onInjectSkill && onInjectSkill(kw)}
                        className="px-2 py-0.5 rounded-md bg-white dark:bg-amber-500/10 hover:bg-amber-100 dark:hover:bg-amber-500/20 border border-amber-200 dark:border-amber-500/20 text-[11px] text-amber-700 dark:text-amber-300 transition-colors"
                      >
                        + {kw}
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
    </div>
  );
}
