import React from 'react';
import {
  Compass,
  TrendingUp,
  BookOpen,
  ExternalLink,
  Clock,
  CheckCircle2,
  FolderGit2,
  Sparkles,
  Briefcase,
  ArrowRight,
  Map as MapIcon,
} from 'lucide-react';

const TRAIT_EXPLANATIONS = {
  Investigative: 'Analytical problem-solving, debugging & technical architecture',
  Realistic: 'Hands-on systems building, tooling & practical engineering',
  Conventional: 'Structured execution, testing, metrics & data accuracy',
  Enterprising: 'Product ownership, leadership & cross-team persuasion',
  Artistic: 'Creative UI/UX craft, prototyping & visual storytelling',
  Social: 'Mentoring, collaboration & clear stakeholder communication',
};

export default function RoleInsightsPanel({
  roleInsights,
  matchedSkills = [],
  matchedRoles = [],
  section = 'all',
  onSelectRole,
  onExploreAllRoles,
  onOpenFullRoadmap,
}) {
  if (!roleInsights && (!matchedRoles || matchedRoles.length === 0)) return null;

  const {
    benchmarkRole,
    category,
    soRespondentCount = 0,
    riasec,
    topMarketStack = [],
    learningRoadmap = [],
  } = roleInsights || {};

  const matchedLower = new Set(matchedSkills.map((s) => s.toLowerCase()));
  const riasecEntries = riasec?.scores
    ? Object.entries(riasec.scores).sort((a, b) => b[1] - a[1])
    : [];

  const shownStack = topMarketStack.slice(0, 8);
  const stackMatchedCount = shownStack.filter((item) =>
    matchedLower.has(item.skill.toLowerCase())
  ).length;

  const hasMarketOrRiasec = shownStack.length > 0 || riasecEntries.length > 0;
  const showBenchmarks = section === 'all' || section === 'benchmarks';
  const showRoadmap = section === 'all' || section === 'roadmap';

  if (showBenchmarks && !showRoadmap && !hasMarketOrRiasec && matchedRoles.length === 0) return null;
  if (showRoadmap && !showBenchmarks && learningRoadmap.length === 0) {
    return (
      <div className="studio-card rounded-2xl p-6 text-center space-y-3">
        <BookOpen className="w-8 h-8 text-emerald-500 mx-auto" />
        <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
          Zero Missing Skill Gaps for This Role!
        </h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
          Your resume already covers the required core skills. Open the 30-Day AI Roadmap to explore advanced production milestones.
        </p>
        {onOpenFullRoadmap && (
          <button
            type="button"
            onClick={onOpenFullRoadmap}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Open 30-Day AI Roadmap</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Clean 2x2 Job Recommendations Card inside Benchmarks Tab */}
      {showBenchmarks && matchedRoles.length > 0 && (
        <div className="studio-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                  Recommended Job Roles
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Top career tracks aligned with your scanned resume skills
                </p>
              </div>
            </div>

            {onExploreAllRoles && (
              <button
                type="button"
                onClick={onExploreAllRoles}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/25 text-indigo-600 dark:text-indigo-300 text-xs font-semibold transition-all flex-shrink-0"
              >
                <span>View All Roles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {matchedRoles.slice(0, 4).map((job) => (
              <div
                key={job.slug}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200/90 dark:border-zinc-800 flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                      {job.title}
                    </h4>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {job.category} • {job.matchedCount}/{job.totalEssential} essential skills
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-[10px] font-bold flex-shrink-0">
                    {job.matchPct}% fit
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-200/70 dark:border-zinc-800/70 text-[11px]">
                  <span className="text-zinc-500 dark:text-zinc-400 truncate capitalize">
                    {(job.matchedSkills || []).slice(0, 3).join(', ') || 'Matched benchmark'}
                  </span>
                  {onSelectRole && (
                    <button
                      type="button"
                      onClick={() => onSelectRole(job.title)}
                      className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex-shrink-0"
                    >
                      Target →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showBenchmarks && hasMarketOrRiasec && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* Clean Aligned Industry Stack Benchmark Table */}
          {shownStack.length > 0 && (
            <div className="studio-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                      Industry Stack Benchmark
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {benchmarkRole}
                      {soRespondentCount > 0 ? ` • ${soRespondentCount.toLocaleString()} devs` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                    {stackMatchedCount}/{shownStack.length} matched
                  </span>
                  {category && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800">
                      {category}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2.5 flex-1">
                {shownStack.map((item) => {
                  const hasSkill = matchedLower.has(item.skill.toLowerCase());
                  const pct = Math.min(100, Math.round(item.adoptionPct || 0));
                  return (
                    <div
                      key={item.key}
                      className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800/80"
                    >
                      <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 w-28 truncate flex-shrink-0">
                        {item.skill}
                      </span>

                      <div className="flex-1 bg-zinc-200 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            hasSkill
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                              : 'bg-gradient-to-r from-indigo-500 to-violet-500'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <span className="text-[11px] font-bold font-mono text-zinc-600 dark:text-zinc-300 w-9 text-right flex-shrink-0">
                        {pct}%
                      </span>

                      {hasSkill ? (
                        <span className="inline-flex items-center justify-center space-x-1 w-20 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-semibold flex-shrink-0">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Matched</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-20 py-0.5 rounded-full bg-zinc-200/70 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 text-[10px] font-medium flex-shrink-0">
                          Gap
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Clean Career Interest Fit Profile */}
          {riasecEntries.length > 0 && (
            <div
              className={`${
                shownStack.length > 0 ? '' : 'lg:col-span-2'
              } studio-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4`}
            >
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-600 dark:text-sky-400">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                    Career Interest Fit
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Work-style &amp; problem-solving alignment
                  </p>
                </div>
              </div>

              {riasec?.topInterests?.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {riasec.topInterests.slice(0, 2).map((trait) => (
                    <div
                      key={trait}
                      className="p-3 rounded-xl bg-sky-500/[0.07] border border-sky-500/25 flex items-start space-x-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-sky-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-sky-800 dark:text-sky-200 block">
                          {trait}
                        </span>
                        <span className="text-[10px] text-zinc-600 dark:text-zinc-300 leading-snug block mt-0.5">
                          {TRAIT_EXPLANATIONS[trait] || 'Strong role alignment'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-2.5 flex-1">
                {riasecEntries.map(([trait, val]) => {
                  const pct = Math.min(100, Math.round((Number(val) / 7) * 100));
                  const barTone =
                    pct >= 70
                      ? 'from-sky-500 to-indigo-500'
                      : pct >= 45
                        ? 'from-indigo-400 to-violet-400'
                        : 'from-zinc-400 to-zinc-500';
                  return (
                    <div
                      key={trait}
                      className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800/80"
                    >
                      <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 w-24 truncate flex-shrink-0">
                        {trait}
                      </span>
                      <div className="flex-1 bg-zinc-200 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                        <div
                          className={`bg-gradient-to-r ${barTone} h-full rounded-full transition-all duration-700`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="font-mono text-[11px] font-bold text-zinc-600 dark:text-zinc-400 w-12 text-right flex-shrink-0">
                        {pct}% fit
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {showRoadmap && learningRoadmap.length > 0 && (
        <div className="studio-card rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                  🚀 AI Skill-Gap Learning Roadmap
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Targeted study topics &amp; portfolio projects to close your missing skill gaps
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800">
                {learningRoadmap.length} priority skills
              </span>
              {onOpenFullRoadmap && (
                <button
                  type="button"
                  onClick={onOpenFullRoadmap}
                  className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-all"
                >
                  <MapIcon className="w-3.5 h-3.5" />
                  <span>Open 30-Day AI Roadmap</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {learningRoadmap.map((item) => (
              <div
                key={item.skillKey}
                className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-zinc-900 dark:text-white">
                        {item.skillName}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                        {item.priority}
                      </span>
                    </div>
                    {item.estimatedHours && (
                      <span className="inline-flex items-center space-x-1 text-[11px] text-zinc-500">
                        <Clock className="w-3 h-3" />
                        <span>~{item.estimatedHours}h</span>
                      </span>
                    )}
                  </div>

                  {item.topics?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-2.5">
                      {item.topics.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] text-zinc-600 dark:text-zinc-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-start space-x-2 text-[11px] text-zinc-700 dark:text-zinc-300 leading-relaxed bg-white dark:bg-zinc-900/50 p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800/60">
                    <FolderGit2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{item.projectIdea}</span>
                  </div>
                </div>

                {item.docsUrl && (
                  <a
                    href={item.docsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline self-start"
                  >
                    <span>Explore Documentation</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
