import React from 'react';
import { EXPERIENCE } from '../data/portfolioData';

interface ExperienceSectionProps {
  theme: 'dark' | 'light';
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <section id="experience" className="scroll-mt-20">
      <div
        className={`mb-6 flex items-baseline justify-between border-b pb-3 ${
          isDark ? 'border-stone-800' : 'border-stone-200'
        }`}
      >
        <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
          01 / Experience
        </h2>
        <span className="font-mono text-xs text-stone-500">5.6 Years</span>
      </div>

      <div className={`divide-y ${isDark ? 'divide-stone-800/80' : 'divide-stone-200/80'}`}>
        {EXPERIENCE.map((item) => (
          <article key={item.company + item.period} className="py-7 first:pt-2 last:pb-2">
            <div className="grid gap-3 sm:grid-cols-12 sm:gap-6">
              <div className="sm:col-span-4">
                <div className="font-mono text-xs text-stone-500">{item.period}</div>
                <div
                  className={`mt-1 text-xs ${
                    isDark ? 'text-stone-400' : 'text-stone-500'
                  }`}
                >
                  {item.location}
                </div>
                {item.current && (
                  <span
                    className={`mt-2 inline-block rounded px-2 py-0.5 font-mono text-[10px] font-medium ${
                      isDark
                        ? 'bg-teal-500/15 text-teal-300'
                        : 'bg-teal-50 text-teal-800 border border-teal-200'
                    }`}
                  >
                    Current
                  </span>
                )}
              </div>

              <div className="sm:col-span-8">
                <h3 className="font-editorial text-xl font-medium tracking-tight">
                  {item.role}{' '}
                  <span className={isDark ? 'text-stone-400' : 'text-stone-500'}>
                    · {item.company}
                  </span>
                </h3>

                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isDark ? 'text-stone-300' : 'text-stone-600'
                  }`}
                >
                  {item.summary}
                </p>

                <ul className="mt-3.5 space-y-2">
                  {item.achievements.map((ach) => (
                    <li
                      key={ach}
                      className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                        isDark ? 'text-stone-300' : 'text-stone-700'
                      }`}
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded px-2 py-0.5 font-mono text-[11px] ${
                        isDark
                          ? 'bg-stone-800/90 text-stone-300'
                          : 'bg-stone-200/60 text-stone-700'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
