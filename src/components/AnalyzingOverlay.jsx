import React, { useState, useEffect } from 'react';
import { Loader2, Sparkles } from 'lucide-react';

const STAGES = [
  'Parsing resume document and contact headers...',
  'Extracting technical skill taxonomy...',
  'Matching against industry role benchmarks...',
  'Evaluating metrics and action verbs...',
  'Saving scan report...',
];

export default function AnalyzingOverlay({ isOpen }) {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setCurrentStageIndex(0);
      return;
    }

    const interval = setInterval(() => {
      setCurrentStageIndex((prev) => (prev < STAGES.length - 1 ? prev + 1 : prev));
    }, 320);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const progressPercent = Math.min(
    100,
    Math.round(((currentStageIndex + 1) / STAGES.length) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 dark:bg-black/75 backdrop-blur-md">
      <div className="relative overflow-hidden w-full max-w-sm p-7 rounded-3xl glass-elevated shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)] text-center animate-modal-pop">
        <div className="absolute top-0 left-8 right-8 h-px hairline-gradient pointer-events-none" />
        <div className="w-12 h-12 rounded-2xl bg-sky-500/12 dark:bg-cyan-500/15 border border-sky-500/25 dark:border-cyan-400/30 flex items-center justify-center mx-auto mb-5 text-sky-600 dark:text-cyan-400 shadow-lg shadow-cyan-500/10">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>

        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center justify-center space-x-1.5">
          <span>Running ATS Scan</span>
          <Sparkles className="w-4 h-4 text-sky-500 dark:text-cyan-400 animate-pulse" />
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-5">
          {STAGES[currentStageIndex]}
        </p>

        <div className="w-full bg-slate-200/80 dark:bg-white/[0.07] rounded-full h-1.5 overflow-hidden border border-slate-300/60 dark:border-white/[0.08]">
          <div
            className="bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
