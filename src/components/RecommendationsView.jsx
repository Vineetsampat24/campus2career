import React, { useState } from 'react';
import { Lightbulb, Copy, Check, FileEdit, ArrowRight, Sparkles } from 'lucide-react';

export default function RecommendationsView({
  recommendations = [],
  extractedProfile,
  missingSkills = [],
  onOpenBuilder,
}) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  if (!recommendations || recommendations.length === 0) return null;

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Direct AI Builder Handoff Banner */}
      {onOpenBuilder && (
        <div className="studio-card rounded-2xl p-5 bg-gradient-to-r from-indigo-600/10 via-violet-600/10 to-amber-500/10 border border-indigo-500/25 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>AI Resume Builder Handoff Ready</span>
              </div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                Fix these issues automatically inside Resume Builder
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                Carry over your detected details
                {missingSkills.length > 0 ? `, ${missingSkills.length} missing role skills` : ''}, and AI-rewritten summary &amp; bullets straight into the Classic Serif ATS editor.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenBuilder('all')}
              className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold shadow-md shadow-indigo-600/20 transition-all flex-shrink-0 group"
            >
              <FileEdit className="w-3.5 h-3.5" />
              <span>Open &amp; Fix in Resume Builder</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {extractedProfile?.suggestedSummary && (
            <div className="p-3 rounded-xl bg-white/80 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 text-xs">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                AI Tailored Summary Preview (Ready to Apply)
              </div>
              <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {extractedProfile.suggestedSummary}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="studio-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-amber-500 dark:text-amber-400">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
              💡 Actionable Improvements
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Prioritized fixes to boost your ATS match ranking
            </p>
          </div>
        </div>

        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800">
          {recommendations.length} items
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {recommendations.map((item, index) => {
          let priorityBadge = {
            bg: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
            text: 'Critical',
          };

          if (item.type === 'high') {
            priorityBadge = {
              bg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
              text: 'High Impact',
            };
          } else if (item.type === 'medium') {
            priorityBadge = {
              bg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-500/20',
              text: 'Polish',
            };
          }

          return (
            <div
              key={index}
              className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${priorityBadge.bg}`}
                    >
                      {priorityBadge.text}
                    </span>
                    <span className="text-[11px] text-zinc-500 font-medium">
                      {item.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(`${item.title}\n\n${item.description}`, index)}
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-200/70 dark:hover:bg-zinc-900 transition-colors"
                    title="Copy suggestion"
                  >
                    {copiedIndex === index ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
                  {item.title}
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {onOpenBuilder && (
                <div className="pt-3 mt-3 border-t border-zinc-200/70 dark:border-zinc-800/70 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onOpenBuilder(item.builderAction || 'all')}
                    className="inline-flex items-center space-x-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    <FileEdit className="w-3 h-3" />
                    <span>Fix this in Resume Builder →</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
    </div>
  );
}
