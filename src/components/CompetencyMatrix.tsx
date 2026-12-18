import React from 'react';
import { COMPETENCY_GROUPS } from '../data/portfolioData';

interface CompetencyMatrixProps {
  theme: 'dark' | 'light';
}

export const CompetencyMatrix: React.FC<CompetencyMatrixProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <section id="competencies" className="scroll-mt-20">
      <div
        className={`mb-6 flex items-baseline justify-between border-b pb-3 ${
          isDark ? 'border-stone-800' : 'border-stone-200'
        }`}
      >
        <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
          04 / Technical Stack
        </h2>
      </div>

      <div className={`divide-y ${isDark ? 'divide-stone-800/80' : 'divide-stone-200/80'}`}>
        {COMPETENCY_GROUPS.map((group) => (
          <div key={group.title} className="grid gap-3 py-4 sm:grid-cols-12 sm:items-baseline">
            <h3 className="text-sm font-medium sm:col-span-4">{group.title}</h3>
            <div className="flex flex-wrap gap-1.5 sm:col-span-8">
              {group.items.map((item) => (
                <span
                  key={item}
                  className={`rounded px-2 py-0.5 font-mono text-xs ${
                    isDark
                      ? 'bg-stone-800/90 text-stone-300'
                      : 'bg-stone-200/60 text-stone-700'
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
