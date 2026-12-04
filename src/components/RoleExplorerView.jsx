import React, { useState, useEffect } from 'react';
import {
  Compass,
  Search,
  ArrowRight,
  Users,
  Sparkles,
  Loader2,
} from 'lucide-react';
import { fetchKnowledgeRoles } from '../services/api';

export default function RoleExplorerView({ onSelectRoleForAnalysis }) {
  const [roles, setRoles] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedRole, setSelectedRole] = useState(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetchKnowledgeRoles({
          q: query,
          category: selectedCategory,
          limit: 120,
        });
        if (!active) return;
        setRoles(res.roles || []);
        if (res.categories) setCategories(res.categories);
        if (!selectedRole && res.roles?.length > 0) {
          setSelectedRole(res.roles[0]);
        }
      } catch {
        // Ignore error if backend unreachable
      } finally {
        if (active) setLoading(false);
      }
    };

    const timer = setTimeout(load, 150);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, selectedCategory]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">
            🧭 Tech Role Benchmarks
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Explore 150+ tech role benchmarks with required skills & adoption data
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-zinc-400 dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role or skill (e.g. React, DevOps)..."
            className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-900 dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading && roles.length === 0 ? (
        <div className="studio-card rounded-2xl p-12 flex items-center justify-center text-xs text-zinc-500 dark:text-zinc-400 space-x-2">
          <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
          <span>Loading role benchmarks...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 studio-card rounded-2xl p-3 max-h-[600px] overflow-y-auto space-y-1">
            {roles.length === 0 ? (
              <div className="p-8 text-center text-xs text-zinc-500">
                No matching roles found.
              </div>
            ) : (
              roles.map((r) => {
                const isSelected = selectedRole?.slug === r.slug;
                return (
                  <button
                    key={r.slug}
                    type="button"
                    onClick={() => setSelectedRole(r)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl transition-colors border ${
                      isSelected
                        ? 'bg-indigo-50 dark:bg-zinc-800/90 border-indigo-200 dark:border-zinc-700 text-indigo-950 dark:text-white'
                        : 'bg-transparent border-transparent hover:bg-zinc-100 dark:hover:bg-zinc-900/70 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold truncate">{r.title}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 flex-shrink-0">
                        {r.category}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 mt-1.5 text-[11px] text-zinc-500">
                      <span>{(r.essentialSkills || []).length} core skills</span>
                      {r.soRespondentCount > 0 && (
                        <span>• {r.soRespondentCount.toLocaleString()} SO devs</span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <div className="lg:col-span-7 studio-card rounded-2xl p-6 space-y-5">
            {selectedRole ? (
              <>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                  <div>
                    <div className="flex items-center space-x-2 mb-1.5">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                        {selectedRole.category}
                      </span>
                      {selectedRole.onetCode && (
                        <span className="text-[11px] font-mono text-zinc-500">
                          Code {selectedRole.onetCode}
                        </span>
                      )}
                    </div>
                    <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                      {selectedRole.title}
                    </h2>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                      {selectedRole.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectRoleForAnalysis(selectedRole)}
                    className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold flex-shrink-0 transition-all shadow-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Use in Analyzer</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <h3 className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                      Essential Skills
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {(selectedRole.essentialSkills || []).map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 capitalize"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedRole.optionalSkills?.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                        Optional / Bonus Skills
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedRole.optionalSkills.map((s) => (
                          <span
                            key={s}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 capitalize"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {selectedRole.topMarketStack?.length > 0 && (
                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800/80">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center space-x-1.5">
                        <Users className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                        <span>Industry Adoption ({selectedRole.soDevType})</span>
                      </h3>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {selectedRole.topMarketStack.slice(0, 9).map((m) => (
                        <div
                          key={m.key}
                          className="px-3 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs"
                        >
                          <span className="text-zinc-800 dark:text-zinc-200 truncate mr-2">
                            {m.skill}
                          </span>
                          <span className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
                            {m.adoptionPct}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedRole.riasec?.topInterests?.length > 0 && (
                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between">
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center space-x-1.5">
                      <Compass className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
                      <span>Top Career Interests:</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedRole.riasec.topInterests.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md text-[11px] bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="p-8 text-center text-xs text-zinc-500">
                Select a role from the list to inspect its benchmark.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
