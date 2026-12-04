import React from 'react';
import {
  FileSearch,
  Sparkles,
  History,
  LogOut,
  Plus,
  X,
  ChevronRight,
  Compass,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({
  activeView,
  setActiveView,
  history = [],
  onSelectHistoryItem,
  onNewScan,
  mobileOpen,
  setMobileOpen,
}) {
  const { user, logout } = useAuth();

  const initials = (user?.name || 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const SidebarContent = (
    <div className="h-full flex flex-col bg-white dark:bg-[#0c0c10] border-r border-zinc-200 dark:border-zinc-800/80 w-64 select-none transition-colors duration-200">
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-zinc-200/80 dark:border-zinc-800/70">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-600/25">
            <FileSearch className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-sm font-bold tracking-tight text-zinc-900 dark:text-white block leading-none">
              Campus2Career
            </span>
            <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 tracking-wider">
              ATS STUDIO
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Primary New Scan Button */}
      <div className="p-4">
        <button
          type="button"
          onClick={() => {
            onNewScan();
            setMobileOpen(false);
          }}
          className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold flex items-center justify-center space-x-2 transition-all shadow-md shadow-indigo-600/20"
        >
          <Plus className="w-4 h-4" />
          <span>New Resume Scan</span>
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="px-3 space-y-1">
        <button
          type="button"
          onClick={() => {
            setActiveView('analyzer');
            setMobileOpen(false);
          }}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
            activeView === 'analyzer'
              ? 'bg-indigo-50 dark:bg-zinc-800/90 text-indigo-700 dark:text-white font-semibold'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900'
          }`}
        >
          <span className="flex items-center space-x-2.5">
            <Sparkles className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
            <span>ATS Workspace</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveView('roles');
            setMobileOpen(false);
          }}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
            activeView === 'roles'
              ? 'bg-indigo-50 dark:bg-zinc-800/90 text-indigo-700 dark:text-white font-semibold'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900'
          }`}
        >
          <span className="flex items-center space-x-2.5">
            <Compass className="w-4 h-4 text-sky-500 dark:text-sky-400" />
            <span>Role Benchmarks</span>
          </span>
          <span className="px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 text-[10px] font-semibold">
            157
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveView('history');
            setMobileOpen(false);
          }}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
            activeView === 'history'
              ? 'bg-indigo-50 dark:bg-zinc-800/90 text-indigo-700 dark:text-white font-semibold'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900'
          }`}
        >
          <span className="flex items-center space-x-2.5">
            <History className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
            <span>Scan History</span>
          </span>
          {history.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[10px] font-semibold">
              {history.length}
            </span>
          )}
        </button>
      </nav>

      {/* Recent Scans Quick List */}
      <div className="mt-6 px-3 flex-1 overflow-y-auto">
        <div className="px-3 mb-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Recent Scans
          </span>
        </div>

        {history.length === 0 ? (
          <div className="px-3 py-3 text-[11px] text-zinc-400 dark:text-zinc-500 leading-relaxed">
            Your analyzed resumes will appear here automatically.
          </div>
        ) : (
          <div className="space-y-1">
            {history.slice(0, 6).map((item) => {
              const id = item._id || item.id;
              const scoreColor =
                item.overallScore >= 75
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : item.overallScore >= 50
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-rose-600 dark:text-rose-400';

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onSelectHistoryItem(item);
                    setMobileOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900/90 transition-colors group flex items-center justify-between"
                >
                  <div className="truncate pr-2">
                    <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white truncate">
                      {item.roleTitle || 'Target Role'}
                    </p>
                    <p className="text-[10px] text-zinc-400 dark:text-zinc-500 truncate">
                      {item.fileName || 'Pasted Resume'}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 flex-shrink-0">
                    <span className={`text-xs font-bold ${scoreColor}`}>
                      {item.overallScore}
                    </span>
                    <ChevronRight className="w-3 h-3 text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-600 dark:group-hover:text-zinc-400" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* User Profile Footer */}
      <div className="p-3 border-t border-zinc-200 dark:border-zinc-800/80">
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/60">
          <div className="flex items-center space-x-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0 shadow-sm">
              {initials}
            </div>
            <div className="truncate">
              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-200 truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-[10px] text-zinc-500 truncate">
                {user?.email || ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            title="Sign out"
            className="p-1.5 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-white dark:hover:bg-zinc-800 transition-colors flex-shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-30">
        {SidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 h-full">{SidebarContent}</div>
        </div>
      )}
    </>
  );
}
