import React, { useEffect, useState } from 'react';
import {
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Smartphone,
} from 'lucide-react';
import { PROFILE } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { ArchitectureBlueprint } from './components/ArchitectureBlueprint';
import { ProjectCatalog } from './components/ProjectCatalog';
import { ExperienceSection } from './components/ExperienceSection';
import { CompetencyMatrix } from './components/CompetencyMatrix';
import { ExecutiveReportModal } from './components/ExecutiveReportModal';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [reportOpen, setReportOpen] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div
      id="top"
      className={`min-h-screen transition-colors ${
        isDark ? 'bg-[#111214] text-stone-100' : 'bg-[#FAF9F6] text-stone-900'
      }`}
    >
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenReport={() => setReportOpen(true)}
      />

      {/* Minimal Editorial Two-Column Layout */}
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN: Sticky Personal Anchor */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-7">
              <div>
                <div className="font-mono text-xs font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
                  {PROFILE.role} · {PROFILE.experienceYears}
                </div>
                <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight sm:text-5xl">
                  {PROFILE.name}
                </h1>
                <div
                  className={`mt-3 inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-xs ${
                    isDark
                      ? 'border-stone-800 bg-stone-900 text-stone-300'
                      : 'border-stone-200 bg-white text-stone-700'
                  }`}
                >
                  <GraduationCap className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                  <span className="font-medium">{PROFILE.institution}</span>
                  <span className="opacity-40">·</span>
                  <span>{PROFILE.education}</span>
                </div>
              </div>

              <p
                className={`text-sm leading-relaxed ${
                  isDark ? 'text-stone-300' : 'text-stone-600'
                }`}
              >
                {PROFILE.summary}
              </p>

              {/* Scope Snapshot */}
              <div
                className={`space-y-2.5 border-y py-4 ${
                  isDark ? 'border-stone-800' : 'border-stone-200'
                }`}
              >
                {PROFILE.telemetry.map((m) => (
                  <div key={m.label} className="flex items-baseline justify-between gap-2 text-xs">
                    <span className={isDark ? 'text-stone-400' : 'text-stone-500'}>{m.label}</span>
                    <span className="font-mono font-medium">{m.value}</span>
                  </div>
                ))}
              </div>

              {/* Section Index */}
              <nav className="hidden space-y-2 lg:block">
                {[
                  { href: '#experience', num: '01', label: 'Experience' },
                  { href: '#architectures', num: '02', label: 'Architecture Case Studies' },
                  { href: '#projects', num: '03', label: 'Projects' },
                  { href: '#competencies', num: '04', label: 'Technical Stack' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`group flex items-center gap-3 text-xs font-medium transition-colors ${
                      isDark
                        ? 'text-stone-400 hover:text-stone-100'
                        : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    <span className="font-mono text-[11px] text-stone-400 group-hover:text-teal-600 dark:group-hover:text-teal-400">
                      {link.num}
                    </span>
                    <span className="h-px w-5 bg-stone-300 transition-all group-hover:w-8 group-hover:bg-teal-600 dark:bg-stone-700 dark:group-hover:bg-teal-400" />
                    <span>{link.label}</span>
                  </a>
                ))}
              </nav>

              {/* Direct Links */}
              <div className="space-y-2.5 pt-1">
                <div className="flex flex-wrap gap-2">
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                      isDark
                        ? 'border-stone-700 bg-stone-900 text-stone-200 hover:border-stone-500'
                        : 'border-stone-300 bg-white text-stone-800 hover:border-stone-400'
                    }`}
                  >
                    <Linkedin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                    LinkedIn
                    <ExternalLink className="h-3 w-3 opacity-50" />
                  </a>

                  <a
                    href={PROFILE.links.githubPersonal}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                      isDark
                        ? 'border-stone-700 bg-stone-900 text-stone-200 hover:border-stone-500'
                        : 'border-stone-300 bg-white text-stone-800 hover:border-stone-400'
                    }`}
                  >
                    <Github className="h-3.5 w-3.5" />
                    github.com/mrm202
                    <ExternalLink className="h-3 w-3 opacity-50" />
                  </a>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={PROFILE.links.tagConnectPlay}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      isDark
                        ? 'border-stone-800 bg-stone-900/60 text-stone-300 hover:border-teal-500'
                        : 'border-stone-200 bg-stone-100/70 text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    <Smartphone className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                    TAG Connect (Play Store)
                    <ExternalLink className="h-2.5 w-2.5 opacity-50" />
                  </a>

                  <a
                    href={PROFILE.links.tagRecruitWeb}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      isDark
                        ? 'border-stone-800 bg-stone-900/60 text-stone-300 hover:border-teal-500'
                        : 'border-stone-200 bg-stone-100/70 text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    <Globe className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                    TAG Recruit (Live)
                    <ExternalLink className="h-2.5 w-2.5 opacity-50" />
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: Scrolling Editorial Stream */}
          <main className="space-y-16 lg:col-span-8">
            <ExperienceSection theme={theme} />
            <ArchitectureBlueprint theme={theme} />
            <ProjectCatalog theme={theme} />
            <CompetencyMatrix theme={theme} />
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer
        className={`border-t py-8 ${
          isDark ? 'border-stone-800 bg-[#0D0E10]' : 'border-stone-200 bg-white'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-mono text-xs text-stone-500">
            {PROFILE.name} · {PROFILE.role} · {PROFILE.institution}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500">
            <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-teal-600 dark:hover:text-teal-400">
              LinkedIn
            </a>
            <a href={PROFILE.links.githubPersonal} target="_blank" rel="noreferrer" className="hover:text-teal-600 dark:hover:text-teal-400">
              GitHub
            </a>
            <a href={PROFILE.links.vercel} target="_blank" rel="noreferrer" className="hover:text-teal-600 dark:hover:text-teal-400">
              mularam.vercel.app
            </a>
            <a href={PROFILE.links.githubPages} target="_blank" rel="noreferrer" className="hover:text-teal-600 dark:hover:text-teal-400">
              mrm202.github.io
            </a>
          </div>
        </div>
      </footer>

      <ExecutiveReportModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        theme={theme}
      />
    </div>
  );
};

export default App;
