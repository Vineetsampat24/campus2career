import React, { useState } from 'react';
import {
  History,
  Search,
  Trash2,
  ArrowUpRight,
  FileText,
  Calendar,
  Sparkles,
} from 'lucide-react';

export default function HistoryView({
  history = [],
  onOpenReport,
  onDeleteItem,
  onStartNew,
}) {
  const [query, setQuery] = useState('');

  const filtered = history.filter((item) => {
    const q = query.toLowerCase();
    return (
      (item.roleTitle || '').toLowerCase().includes(q) ||
      (item.fileName || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Scan History
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            All resume analyses saved to your account
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-zinc-400 dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by role or filename..."
            className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-900 dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="studio-card rounded-2xl p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center mx-auto mb-4 text-zinc-500 dark:text-zinc-400">
            <History className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
            {history.length === 0 ? 'No saved scans yet' : 'No matching scans found'}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 max-w-sm mx-auto">
            {history.length === 0
              ? 'Run your first ATS resume analysis and it will be automatically stored here.'
              : 'Try searching with a different role title or keyword.'}
          </p>
          {history.length === 0 && (
            <button
              type="button"
              onClick={onStartNew}
              className="mt-5 inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Create First Scan</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const id = item._id || item.id;
            const dateStr = item.createdAt
              ? new Date(item.createdAt).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })
              : 'Just now';

            const scoreBadge =
              item.overallScore >= 75
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'
                : item.overallScore >= 50
                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25'
                  : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25';

            return (
              <div
                key={id}
                className="studio-card rounded-2xl p-5 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-all group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
                        {item.roleTitle || 'Target Role'}
                      </h3>
                      <div className="flex items-center space-x-1.5 text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">
                        <FileText className="w-3 h-3 text-zinc-400 dark:text-zinc-500 flex-shrink-0" />
                        <span className="truncate">{item.fileName || 'Pasted Resume'}</span>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border flex-shrink-0 ${scoreBadge}`}
                    >
                      {item.overallScore}%
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 my-4">
                    <div className="rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800/80 px-3 py-2">
                      <div className="text-[10px] text-zinc-500">Matched Skills</div>
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-200 mt-0.5">
                        {item.skills?.matched?.length || 0} / {item.skills?.totalRequired || 0}
                      </div>
                    </div>
                    <div className="rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800/80 px-3 py-2">
                      <div className="text-[10px] text-zinc-500">Words Scanned</div>
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-200 mt-0.5">
                        {item.wordCount || 0}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between">
                  <span className="inline-flex items-center space-x-1 text-[11px] text-zinc-500">
                    <Calendar className="w-3 h-3" />
                    <span>{dateStr}</span>
                  </span>

                  <div className="flex items-center space-x-1.5">
                    <button
                      type="button"
                      onClick={() => onDeleteItem(id)}
                      title="Delete scan"
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenReport(item)}
                      className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-indigo-600 text-zinc-800 dark:text-zinc-200 hover:text-white text-xs font-medium transition-colors"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
