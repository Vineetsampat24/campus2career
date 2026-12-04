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
      className={`group relative inline-flex items-center h-8 w-16 rounded-full p-1 transition-all duration-300 border ${
        isDark
          ? 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
          : 'bg-zinc-100 border-zinc-200 hover:border-zinc-300 shadow-inner'
      } ${className}`}
    >
      {/* Background Icons */}
      <span className="flex w-full items-center justify-between px-1.5 pointer-events-none">
        <Sun
          className={`w-3.5 h-3.5 transition-colors duration-300 ${
            !isDark ? 'text-amber-500' : 'text-zinc-600'
          }`}
        />
        <Moon
          className={`w-3.5 h-3.5 transition-colors duration-300 ${
            isDark ? 'text-indigo-400' : 'text-zinc-400'
          }`}
        />
      </span>

      {/* Sliding Thumb */}
      <span
        className={`absolute top-1 left-1 w-6 h-6 rounded-full flex items-center justify-center shadow-md transition-all duration-300 ease-out ${
          isDark
            ? 'translate-x-8 bg-gradient-to-tr from-indigo-600 to-violet-500 text-white shadow-indigo-500/30'
            : 'translate-x-0 bg-white text-amber-500 shadow-amber-500/20 border border-zinc-200'
        }`}
      >
        {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
      </span>
    </button>
  );
}
