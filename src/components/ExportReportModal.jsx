import React, { useState } from 'react';
import { X, Printer, Copy, Check, FileText } from 'lucide-react';

export default function ExportReportModal({ isOpen, onClose, result, roleTitle }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !result) return null;

  const { overallScore, verdict, metrics, skills, recommendations, formatAudit, bulletAudit, grammarAudit } = result;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyReport = () => {
    const reportText = `===========================================
CAMPUS2CAREER ATS RESUME AUDIT REPORT
Target Role: ${roleTitle || 'Software Engineer'}
Date: ${new Date().toLocaleDateString()}
===========================================

OVERALL ATS SCORE: ${overallScore}/100
Verdict: ${verdict?.title || ''} (${verdict?.percentile || ''})
Summary: ${verdict?.description || ''}

CORE PILLARS:
- Skill Alignment: ${metrics?.skillScore ?? 0}%
- Keyword Relevance: ${metrics?.keywordScore ?? 0}%
- Layout & Spacing: ${formatAudit?.score ?? metrics?.formattingScore ?? 0}%
- Bullet Point Quality: ${bulletAudit?.score ?? metrics?.bulletScore ?? 0}%
- Grammar & Spelling: ${grammarAudit?.score ?? metrics?.grammarScore ?? 100}%

SKILLS SUMMARY:
- Matched Skills (${skills?.matched?.length || 0}): ${(skills?.matched || []).join(', ') || 'None'}
- Missing Skills (${skills?.missing?.length || 0}): ${(skills?.missing || []).join(', ') || 'None'}

GRAMMAR & FORMAT NOTES:
- Grammar/Spelling Issues: ${grammarAudit?.totalIssues ?? 0}
- Bullet Rewrites Suggested: ${bulletAudit?.rewriteSuggestions?.length ?? 0}

RECOMMENDED IMPROVEMENTS:
${(recommendations || []).map((r, i) => `${i + 1}. [${r.category}] ${r.title}\n   ${r.description}`).join('\n\n')}
===========================================`;

    navigator.clipboard.writeText(reportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 dark:bg-black/75 backdrop-blur-md">
      <div className="w-full max-w-xl max-h-[88vh] overflow-y-auto glass-elevated rounded-3xl p-6 text-left shadow-2xl animate-modal-pop">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 dark:bg-cyan-500/10 border border-sky-500/20 dark:border-cyan-400/25 flex items-center justify-center text-sky-600 dark:text-cyan-400">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                ATS Audit Summary
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Target: {roleTitle || 'General Analysis'}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close report modal"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-5 space-y-5 text-xs">
          <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800">
            <div>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-semibold">
                Overall Match Score
              </span>
              <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">
                {overallScore} / 100
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 mt-1 font-medium">
                {verdict?.title}
              </p>
            </div>
            <div className="text-right space-y-1 text-xs text-zinc-500 dark:text-zinc-400">
              <div>
                Skills:{' '}
                <strong className="text-zinc-900 dark:text-white">
                  {metrics?.skillScore ?? 0}%
                </strong>
              </div>
              <div>
                Keywords:{' '}
                <strong className="text-zinc-900 dark:text-white">
                  {metrics?.keywordScore ?? 0}%
                </strong>
              </div>
              <div>
                Structure:{' '}
                <strong className="text-zinc-900 dark:text-white">
                  {metrics?.formattingScore ?? 0}%
                </strong>
              </div>
            </div>
          </div>

          {skills?.missing?.length > 0 && (
            <div>
              <h4 className="font-semibold text-rose-600 dark:text-rose-400 text-[11px] uppercase tracking-wider mb-2">
                Missing Keywords
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {skills.missing.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-md bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20 text-xs capitalize"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="font-semibold text-zinc-700 dark:text-zinc-300 text-[11px] uppercase tracking-wider mb-2">
              Top Action Items
            </h4>
            <div className="space-y-2">
              {(recommendations || []).slice(0, 3).map((rec, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800"
                >
                  <strong className="text-zinc-900 dark:text-zinc-200 block mb-1">
                    {rec.title}
                  </strong>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {rec.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-end space-x-2.5">
          <button
            onClick={handleCopyReport}
            type="button"
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 transition-colors"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copied ? 'Copied' : 'Copy Text'}</span>
          </button>

          <button
            onClick={handlePrint}
            type="button"
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
