import React from 'react';
import { Moon, Sun, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenReport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme, onOpenReport }) => {
  const isDark = theme === 'dark';

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        isDark
          ? 'border-stone-800 bg-[#111214]/90 text-stone-100'
          : 'border-stone-200/90 bg-[#FAF9F6]/90 text-stone-900'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#top" className="flex items-center gap-3 group">
          <span
            className={`font-editorial flex h-8 w-8 items-center justify-center rounded-md border text-sm font-semibold transition-colors ${
              isDark
                ? 'border-stone-700 bg-stone-900 text-stone-100 group-hover:border-teal-500'
                : 'border-stone-300 bg-white text-stone-900 group-hover:border-teal-700'
            }`}
          >
            {PROFILE.initials}
          </span>
          <span className="font-editorial text-base font-medium tracking-tight">
            {PROFILE.name}
          </span>
        </a>

        <nav
          className={`hidden items-center gap-6 text-xs font-medium md:flex ${
            isDark ? 'text-stone-400' : 'text-stone-600'
          }`}
        >
          <a href="#experience" className="transition-colors hover:text-teal-600 dark:hover:text-teal-400">
            Experience
          </a>
          <a href="#architectures" className="transition-colors hover:text-teal-600 dark:hover:text-teal-400">
            Case Studies
          </a>
          <a href="#projects" className="transition-colors hover:text-teal-600 dark:hover:text-teal-400">
            Projects
          </a>
          <a href="#competencies" className="transition-colors hover:text-teal-600 dark:hover:text-teal-400">
            Skills
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenReport}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              isDark
                ? 'border-stone-700 bg-stone-900 text-stone-200 hover:border-stone-500'
                : 'border-stone-300 bg-white text-stone-700 hover:border-stone-400 hover:text-stone-900'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume Brief</span>
          </button>

          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors cursor-pointer ${
              isDark
                ? 'border-stone-700 bg-stone-900 text-stone-300 hover:border-stone-500'
                : 'border-stone-300 bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900'
            }`}
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
