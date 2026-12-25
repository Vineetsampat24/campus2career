import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`group relative inline-flex items-center h-8 w-16 rounded-full p-1 transition-all duration-300 border backdrop-blur-md ${
        isDark
          ? 'bg-white/[0.06] border-white/[0.12] hover:border-cyan-400/40'
          : 'bg-slate-900/[0.05] border-slate-900/[0.1] hover:border-sky-500/30 shadow-inner'
      } ${className}`}
    >
      {/* Background Icons */}
      <span className="flex w-full items-center justify-between px-1.5 pointer-events-none">
        <Sun
          className={`w-3.5 h-3.5 transition-colors duration-300 ${
            !isDark ? 'text-amber-500' : 'text-slate-500'
          }`}
        />
        <Moon
          className={`w-3.5 h-3.5 transition-colors duration-300 ${
            isDark ? 'text-cyan-300' : 'text-slate-400'
          }`}
        />
      </span>

      {/* Sliding Thumb */}
      <span
        className={`absolute top-1 left-1 w-6 h-6 rounded-full flex items-center justify-center shadow-md transition-all duration-300 ease-out ${
          isDark
            ? 'translate-x-8 bg-gradient-to-tr from-sky-500 via-blue-600 to-violet-600 text-white shadow-cyan-500/25 ring-1 ring-white/20'
            : 'translate-x-0 bg-white text-amber-500 shadow-amber-500/20 border border-slate-200/80'
        }`}
      >
        {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
      </span>
    </button>
  );
}
