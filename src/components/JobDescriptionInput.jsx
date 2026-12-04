import React, { useState, useRef, useEffect } from 'react';
import { Briefcase } from 'lucide-react';
import { fetchKnowledgeRoles } from '../services/api';

const FEATURED_SCANNER_ROLES = [
  { slug: 'python-full-stack-developer', title: 'Python Full Stack Developer', category: 'Full-Stack' },
  { slug: 'php-full-stack-developer', title: 'PHP Full Stack Developer', category: 'Full-Stack' },
  { slug: 'java-full-stack-developer', title: 'Java Full Stack Developer', category: 'Full-Stack' },
  { slug: 'full-stack-mern-developer', title: 'Full Stack MERN Developer', category: 'Full-Stack' },
  { slug: 'dotnet-full-stack-developer', title: '.NET Full Stack Developer', category: 'Full-Stack' },
  { slug: 'ai-ml-engineer', title: 'AI / ML Engineer', category: 'AI & Data' },
];

export default function JobDescriptionInput({
  roleTitle,
  setRoleTitle,
  jobDescription,
  setJobDescription,
}) {
  const [roleSuggestions, setRoleSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestRef = useRef(null);

  const wordCount = jobDescription
    ? jobDescription.trim().split(/\s+/).filter(Boolean).length
    : 0;

  useEffect(() => {
    const closeOnOutside = (e) => {
      if (suggestRef.current && !suggestRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', closeOnOutside);
    return () => document.removeEventListener('mousedown', closeOnOutside);
  }, []);

  useEffect(() => {
    let active = true;
    const q = roleTitle.trim();
    if (!showSuggestions) {
      setRoleSuggestions([]);
      return;
    }
    if (q.length < 2) {
      setRoleSuggestions(FEATURED_SCANNER_ROLES);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetchKnowledgeRoles({ q, limit: 8 });
        if (active) setRoleSuggestions(res.roles || []);
      } catch {
        // Ignore if offline
      }
    }, 150);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [roleTitle, showSuggestions]);

  const handleSelectBenchmarkRole = (role) => {
    setRoleTitle(role.title);
    setShowSuggestions(false);
  };

  return (
    <div className="studio-card rounded-2xl p-5 sm:p-6 flex flex-col h-full transition-colors">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">
          🎯 Target Role
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          Choose a role benchmark and optionally add a job description
        </p>
      </div>

      {/* Form Fields */}
      <div className="space-y-4 flex-1 flex flex-col">
        <div className="relative" ref={suggestRef}>
          <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
            Target Role Title
          </label>
          <div className="relative">
            <Briefcase className="w-4 h-4 text-zinc-400 dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={roleTitle}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setRoleTitle(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="e.g. Python Full Stack Developer, PHP Full Stack, MERN, Java..."
              className="w-full bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>

          {showSuggestions && roleSuggestions.length > 0 && (
            <div className="absolute left-0 right-0 mt-1 bg-white dark:bg-[#141418] border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl p-1.5 z-30 max-h-52 overflow-y-auto">
              {roleSuggestions.map((r) => (
                <button
                  key={r.slug}
                  type="button"
                  onClick={() => handleSelectBenchmarkRole(r)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors flex items-center justify-between"
                >
                  <span className="font-medium text-zinc-900 dark:text-zinc-100 truncate pr-2">
                    {r.title}
                  </span>
                  <span className="text-[10px] text-zinc-500 flex-shrink-0">{r.category}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              Job Description{' '}
              <span className="text-zinc-400 dark:text-zinc-500 font-normal">(Optional)</span>
            </label>
            <span className="text-[11px] text-zinc-500">{wordCount} words</span>
          </div>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Optional — paste a specific job posting if you have one. If left blank, we'll benchmark your resume against industry standards for the target role above."
            className="w-full flex-1 min-h-[155px] bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 text-xs text-zinc-900 dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors font-mono resize-none leading-relaxed"
          />

          <div className="flex items-center justify-end text-[11px] text-zinc-500 mt-2 px-1 min-h-[16px]">
            {jobDescription && (
              <button
                type="button"
                onClick={() => setJobDescription('')}
                className="hover:text-rose-500 transition-colors"
              >
                Clear JD
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
