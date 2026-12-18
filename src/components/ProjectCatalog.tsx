import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Search,
  Smartphone,
  X,
} from 'lucide-react';
import {
  ALL_PROJECTS,
  PortfolioProject,
  ProjectCategory,
} from '../data/portfolioData';

interface ProjectCatalogProps {
  theme: 'dark' | 'light';
}

const CATEGORY_META: Record<ProjectCategory, { title: string; subtitle: string }> = {
  Enterprise: {
    title: 'Enterprise Systems',
    subtitle: 'Commercial estates, compliance platforms, and multi-tenant B2B products',
  },
  'Agentic AI': {
    title: 'Agentic AI',
    subtitle: 'Multi-agent LangGraph workflows, NL-to-SQL intelligence, and long-term memory',
  },
  AI: {
    title: 'AI & Computer Vision',
    subtitle: 'Deep learning vision models, GANs, Siamese biometrics, and document extraction',
  },
  Personal: {
    title: 'Personal Products',
    subtitle: 'Independent mobile and consumer applications built end-to-end',
  },
};

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Enterprise',
  'Agentic AI',
  'AI',
  'Personal',
];

export const ProjectCatalog: React.FC<ProjectCatalogProps> = ({ theme }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const isDark = theme === 'dark';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PROJECTS.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.repoFullName && p.repoFullName.toLowerCase().includes(q)) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  const groupedSections = useMemo(() => {
    const order: ProjectCategory[] =
      activeCategory === 'All'
        ? ['Enterprise', 'Agentic AI', 'AI', 'Personal']
        : [activeCategory];

    return order
      .map((cat) => ({
        category: cat,
        meta: CATEGORY_META[cat],
        projects: filtered.filter((p) => p.category === cat),
      }))
      .filter((section) => section.projects.length > 0);
  }, [activeCategory, filtered]);

  const modalLinks = selectedProject
    ? selectedProject.links ??
      (selectedProject.liveUrl
        ? [{ label: 'Open Live App', url: selectedProject.liveUrl, kind: 'web' as const }]
        : [])
    : [];

  return (
    <section id="projects" className="scroll-mt-20">
      <div
        className={`mb-6 flex items-baseline justify-between border-b pb-3 ${
          isDark ? 'border-stone-800' : 'border-stone-200'
        }`}
      >
        <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
          03 / Projects
        </h2>
        <span className="font-mono text-xs text-stone-500">{ALL_PROJECTS.length} Builds</span>
      </div>

      {/* Controls */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const isActive = cat === activeCategory;
            const count =
              cat === 'All'
                ? ALL_PROJECTS.length
                : ALL_PROJECTS.filter((p) => p.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? isDark
                      ? 'border-stone-100 bg-stone-100 text-stone-900'
                      : 'border-stone-900 bg-stone-900 text-stone-50'
                    : isDark
                    ? 'border-stone-800 bg-stone-900/50 text-stone-400 hover:border-stone-700 hover:text-stone-200'
                    : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900'
                }`}
              >
                <span>{cat}</span>
                <span className="font-mono text-[10px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by stack or name..."
            className={`w-full rounded-md border py-1.5 pl-8 pr-8 text-xs outline-none transition-colors ${
              isDark
                ? 'border-stone-800 bg-stone-900/70 text-stone-100 placeholder:text-stone-500 focus:border-stone-600'
                : 'border-stone-200 bg-white text-stone-900 placeholder:text-stone-400 focus:border-stone-400'
            }`}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-200 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Segregated Groups */}
      {groupedSections.length === 0 ? (
        <div
          className={`rounded-xl border p-10 text-center text-sm ${
            isDark ? 'border-stone-800 text-stone-400' : 'border-stone-200 text-stone-600'
          }`}
        >
          No projects match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="space-y-10">
          {groupedSections.map(({ category, meta, projects }) => (
            <div key={category}>
              <div className="mb-4 flex items-baseline justify-between">
                <div>
                  <h3 className="font-editorial text-lg font-medium">{meta.title}</h3>
                  <p className={`text-xs ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                    {meta.subtitle}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-stone-500">
                  {projects.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {projects.map((project) => (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-5 transition-colors ${
                      isDark
                        ? 'border-stone-800 bg-stone-900/40 hover:border-stone-600'
                        : 'border-stone-200 bg-white hover:border-stone-400'
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="font-editorial text-lg font-medium tracking-tight group-hover:text-teal-600 dark:group-hover:text-teal-400">
                          {project.name}
                        </h4>
                        <span className="shrink-0 font-mono text-[11px] text-stone-500">
                          {project.year}
                        </span>
                      </div>

                      <div className="mt-1 font-mono text-[11px] text-teal-600 dark:text-teal-400">
                        {project.scaleBadge} · {project.visibility}
                      </div>

                      <p
                        className={`mt-2.5 text-xs leading-relaxed ${
                          isDark ? 'text-stone-300' : 'text-stone-600'
                        }`}
                      >
                        {project.tagline}
                      </p>

                      {project.links && project.links.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {project.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10px] transition-colors ${
                                isDark
                                  ? 'border-stone-700 bg-stone-800 text-stone-200 hover:border-teal-500'
                                  : 'border-stone-300 bg-stone-50 text-stone-700 hover:border-stone-400'
                              }`}
                            >
                              {link.kind === 'play' && <Smartphone className="h-2.5 w-2.5" />}
                              {link.label}
                              <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-3 pt-3 border-t border-stone-200/70 dark:border-stone-800/70">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                              isDark
                                ? 'bg-stone-800 text-stone-300'
                                : 'bg-stone-100 text-stone-700'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 4 && (
                          <span className="font-mono text-[10px] text-stone-500">
                            +{project.techStack.length - 4}
                          </span>
                        )}
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-500" />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className={`max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border p-6 sm:p-8 ${
              isDark
                ? 'border-stone-700 bg-[#15171A] text-stone-100'
                : 'border-stone-200 bg-[#FAF9F6] text-stone-900'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] text-stone-500">
                  {selectedProject.category} · {selectedProject.visibility} · {selectedProject.year}
                </div>
                <h3 className="font-editorial mt-1 text-2xl font-medium">
                  {selectedProject.name}
                </h3>
                {selectedProject.repoFullName && (
                  <p className="mt-1 font-mono text-xs text-stone-500">
                    {selectedProject.repoFullName}
                  </p>
                )}
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className={`rounded-md border p-1.5 cursor-pointer ${
                  isDark
                    ? 'border-stone-700 text-stone-400 hover:text-white'
                    : 'border-stone-300 text-stone-500 hover:text-stone-900'
                }`}
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p
              className={`mt-4 text-sm leading-relaxed ${
                isDark ? 'text-stone-300' : 'text-stone-700'
              }`}
            >
              {selectedProject.summary}
            </p>

            <div className="mt-5 space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                Key Details
              </div>
              {selectedProject.highlights.map((h) => (
                <div
                  key={h}
                  className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                    isDark ? 'text-stone-300' : 'text-stone-700'
                  }`}
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-stone-500">
                Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.techStack.map((t) => (
                  <span
                    key={t}
                    className={`rounded px-2 py-0.5 font-mono text-xs ${
                      isDark ? 'bg-stone-800 text-stone-200' : 'bg-stone-200/70 text-stone-800'
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {(selectedProject.repoUrl || modalLinks.length > 0) && (
              <div
                className={`mt-6 flex flex-wrap gap-2.5 border-t pt-5 ${
                  isDark ? 'border-stone-800' : 'border-stone-200'
                }`}
              >
                {modalLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                      isDark
                        ? 'bg-stone-100 text-stone-900 hover:bg-white'
                        : 'bg-stone-900 text-stone-50 hover:bg-stone-800'
                    }`}
                  >
                    {link.kind === 'play' && <Smartphone className="h-3.5 w-3.5" />}
                    {link.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                      isDark
                        ? 'border-stone-700 bg-stone-800 text-stone-200 hover:border-stone-500'
                        : 'border-stone-300 bg-white text-stone-800 hover:border-stone-400'
                    }`}
                  >
                    GitHub Repository
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
