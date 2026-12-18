import React, { useState, useEffect } from 'react';
import { Briefcase, ArrowRight, CheckCircle2, Loader2, Sparkles, Info, FileSearch } from 'lucide-react';
import { fetchJobRecommendations } from '../services/api';

export default function JobRecommendationsView({ onRunAtsForRole, onOpenChecker }) {
  const [jobs, setJobs] = useState([]);
  const [basedOn, setBasedOn] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetchJobRecommendations();
        if (!active) return;
        setJobs((res.jobs || []).slice(0, 4));
        setBasedOn(res.basedOnScan || null);
      } catch {
        // Ignore if offline
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">
            💼 Tailored Job Recommendations
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            {basedOn
              ? `Top estimated career suggestions inferred from your latest ATS scan (${basedOn})`
              : 'Run an ATS Resume Check first to unlock concise, tailored role suggestions.'}
          </p>
        </div>

        {jobs.length > 0 && (
          <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-[11px] font-semibold self-start">
            <Info className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Advisory estimate only — not a guaranteed shortlist</span>
          </span>
        )}
      </div>

      {loading ? (
        <div className="studio-card rounded-2xl p-12 flex items-center justify-center text-xs text-zinc-500 space-x-2">
          <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
          <span>Loading post-ATS recommendations...</span>
        </div>
      ) : jobs.length === 0 ? (
        <div className="studio-card rounded-2xl p-10 text-center space-y-4 max-w-xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center mx-auto text-indigo-500">
            <FileSearch className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-base font-bold text-zinc-900 dark:text-white">
              Scan Your Resume First
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              We only display focused job recommendations after analyzing your actual resume skills in the ATS Checker so suggestions stay relevant.
            </p>
          </div>
          {onOpenChecker && (
            <button
              type="button"
              onClick={onOpenChecker}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition-all"
            >
              <span>Open ATS Resume Checker</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job) => {
            const badgeColor =
              job.matchPct >= 75
                ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30'
                : 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25';

            return (
              <div
                key={job.slug}
                className="studio-card rounded-2xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        {job.category}
                      </span>
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">
                        {job.title}
                      </h3>
                    </div>
                    <span
                      title="Estimated fit based on skill keyword overlap — advisory estimate only"
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border flex-shrink-0 ${badgeColor}`}
                    >
                      ~{job.matchPct}% Est. Fit
                    </span>
                  </div>

                  {job.description && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                      {job.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1">
                    {(job.essentialSkills || job.matchedSkills || []).slice(0, 6).map((s) => (
                      <span
                        key={s}
                        className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] text-zinc-700 dark:text-zinc-300 capitalize"
                      >
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
                        <span>{s}</span>
                      </span>
                    ))}
                  </div>

                  {job.missingSkills?.length > 0 && (
                    <p className="text-[11px] text-zinc-500">
                      To strengthen fit: <span className="text-rose-500 dark:text-rose-400 font-medium capitalize">{job.missingSkills.join(', ')}</span>
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onRunAtsForRole(job.title)}
                  className="w-full py-2 px-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-indigo-600 text-zinc-800 dark:text-zinc-200 hover:text-white border border-zinc-200 dark:border-zinc-800 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Screen Resume for Role</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
