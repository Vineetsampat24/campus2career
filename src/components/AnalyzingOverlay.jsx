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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-sm p-7 rounded-2xl studio-card shadow-2xl text-center">
        <div className="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center mx-auto mb-5 text-indigo-600 dark:text-indigo-400">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>

        <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center justify-center space-x-1.5">
          <span>Running ATS Scan</span>
          <Sparkles className="w-4 h-4 text-amber-500 dark:text-amber-400" />
        </h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 mb-5">
          {STAGES[currentStageIndex]}
        </p>

        <div className="w-full bg-zinc-200 dark:bg-zinc-900 rounded-full h-1.5 overflow-hidden border border-zinc-200 dark:border-zinc-800">
          <div
            className="bg-gradient-to-r from-indigo-600 to-violet-500 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
