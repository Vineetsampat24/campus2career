import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, FileCheck2 } from 'lucide-react';

export default function DetailedBreakdown({ checks = [] }) {
  if (!checks || checks.length === 0) return null;

  const passedCount = checks.filter((c) => c.status === 'passed').length;

  return (
    <div className="studio-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <FileCheck2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
              ATS Structure Audit
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Formatting, section headers, and parser checks
            </p>
          </div>
        </div>

        <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
          {passedCount}/{checks.length} passed
        </span>
      </div>

      <div className="space-y-2.5">
        {checks.map((item) => {
          let badge = {
            icon: CheckCircle2,
            pill: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
            label: 'Pass',
          };

          if (item.status === 'warning') {
            badge = {
              icon: AlertTriangle,
              pill: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
              label: 'Warn',
            };
          } else if (item.status === 'failed') {
            badge = {
              icon: XCircle,
              pill: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
              label: 'Fix',
            };
          }

          const IconComponent = badge.icon;

          return (
            <div
              key={item.id}
              className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80 flex items-start justify-between gap-3"
            >
              <div className="flex items-start space-x-3">
                <IconComponent
                  className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                    item.status === 'passed'
                      ? 'text-emerald-500 dark:text-emerald-400'
                      : item.status === 'warning'
                        ? 'text-amber-500 dark:text-amber-400'
                        : 'text-rose-500 dark:text-rose-400'
                  }`}
                />
                <div>
                  <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                    {item.message}
                  </p>
                </div>
              </div>

              <span
                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border flex-shrink-0 ${badge.pill}`}
              >
                {badge.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
