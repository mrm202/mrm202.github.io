import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Smartphone } from 'lucide-react';
import { FLAGSHIP_ARCHITECTURES } from '../data/portfolioData';

interface ArchitectureBlueprintProps {
  theme: 'dark' | 'light';
}

export const ArchitectureBlueprint: React.FC<ArchitectureBlueprintProps> = ({ theme }) => {
  const [selectedId, setSelectedId] = useState(FLAGSHIP_ARCHITECTURES[0].id);
  const isDark = theme === 'dark';

  const active =
    FLAGSHIP_ARCHITECTURES.find((a) => a.id === selectedId) ?? FLAGSHIP_ARCHITECTURES[0];

  const actionLinks =
    active.links ??
    (active.liveUrl ? [{ label: 'Live App', url: active.liveUrl, kind: 'web' as const }] : []);

  return (
    <section id="architectures" className="scroll-mt-20">
      <div
        className={`mb-6 flex items-baseline justify-between border-b pb-3 ${
          isDark ? 'border-stone-800' : 'border-stone-200'
        }`}
      >
        <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
          02 / Architecture Case Studies
        </h2>
        <span className="font-mono text-xs text-stone-500">5 Systems</span>
      </div>

      {/* Clean Tab Strip */}
      <div className="mb-6 flex flex-wrap gap-2">
        {FLAGSHIP_ARCHITECTURES.map((arch) => {
          const isSelected = arch.id === active.id;
          return (
            <button
              key={arch.id}
              onClick={() => setSelectedId(arch.id)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isSelected
                  ? isDark
                    ? 'border-stone-100 bg-stone-100 text-stone-900'
                    : 'border-stone-900 bg-stone-900 text-stone-50'
                  : isDark
                  ? 'border-stone-800 bg-stone-900/50 text-stone-400 hover:border-stone-700 hover:text-stone-200'
                  : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900'
              }`}
            >
              {arch.name.split('—')[0].trim()}
            </button>
          );
        })}
      </div>

      {/* Editorial Case Study Card */}
      <div
        className={`rounded-xl border p-6 sm:p-7 ${
          isDark ? 'border-stone-800 bg-stone-900/40' : 'border-stone-200 bg-white'
        }`}
      >
        <div
          className={`flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-start sm:justify-between ${
            isDark ? 'border-stone-800' : 'border-stone-200'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-stone-500">
              <span>{active.org}</span>
              <span>·</span>
              <span>{active.headlineMetric}</span>
            </div>
            <h3 className="font-editorial mt-1.5 text-2xl font-medium tracking-tight">
              {active.name}
            </h3>
            <p className={`mt-1 text-sm ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              {active.subtitle}
            </p>
          </div>

          {actionLinks.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {actionLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                    isDark
                      ? 'border-stone-700 bg-stone-800 text-stone-200 hover:border-teal-500'
                      : 'border-stone-300 bg-stone-50 text-stone-800 hover:border-stone-400'
                  }`}
                >
                  {link.kind === 'play' && <Smartphone className="h-3.5 w-3.5" />}
                  {link.label}
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              ))}
            </div>
          )}
        </div>

        <p
          className={`mt-5 text-sm leading-relaxed ${
            isDark ? 'text-stone-300' : 'text-stone-700'
          }`}
        >
          {active.summary}
        </p>

        {/* System Pipeline */}
        <div className="mt-6">
          <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-stone-500">
            System Topology
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {active.nodes.map((node, idx) => (
              <div key={node.id} className="flex items-stretch">
                <div
                  className={`flex-1 rounded-lg border p-3 ${
                    isDark
                      ? 'border-stone-800 bg-stone-950/60'
                      : 'border-stone-200 bg-stone-50/80'
                  }`}
                >
                  <div className="font-mono text-[10px] text-stone-500">0{idx + 1}</div>
                  <div className="mt-0.5 text-xs font-semibold">{node.label}</div>
                  <div className={`mt-1 text-[11px] leading-snug ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                    {node.sublabel}
                  </div>
                </div>
                {idx < active.nodes.length - 1 && (
                  <div className="hidden items-center px-1 text-stone-400 lg:flex">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-stone-500">
              Architectural Decisions
            </div>
            <ul className="space-y-2">
              {active.highlights.map((item) => (
                <li
                  key={item}
                  className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                    isDark ? 'text-stone-300' : 'text-stone-700'
                  }`}
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-stone-500">
              Data &amp; Control Flow
            </div>
            <ol className="space-y-2">
              {active.flows.map((step, i) => (
                <li
                  key={step}
                  className={`flex items-start gap-2 text-xs leading-relaxed ${
                    isDark ? 'text-stone-400' : 'text-stone-600'
                  }`}
                >
                  <span className="font-mono text-[11px] text-stone-500">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {active.stack.map((tech) => (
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
      </div>
    </section>
  );
};
