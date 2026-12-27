import {useState} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {ArrowUpRight, Database, Lock, Server} from 'lucide-react';
import {ProjectItem, PROJECTS} from '../data/portfolioData';
import {SafeImage} from '../components/SafeImage';
import {GitHubReposSection} from '../components/GitHubReposSection';

interface ProjectsViewProps {
  onSelectProject: (project: ProjectItem) => void;
}

type FilterOption =
  | 'All'
  | 'Full Stack'
  | 'Frontend'
  | 'Backend & Security'
  | 'Data & SQL';

const FILTERS: FilterOption[] = [
  'All',
  'Full Stack',
  'Frontend',
  'Backend & Security',
  'Data & SQL',
];

export function ProjectsView({onSelectProject}: ProjectsViewProps) {
  const [filter, setFilter] = useState<FilterOption>('All');

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-6 py-14 lg:px-8 lg:py-20">
      {/* Page Header */}
      <header className="max-w-3xl space-y-4">
        <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] sm:text-sm">
          Projects
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Built systems and full-stack modules.
        </h1>
        <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          Every project listed below reflects work shipped during academic engineering and my 6-month internship—spanning Spring Boot REST APIs, Spring Security RBAC, normalized MySQL and Oracle schemas, and responsive React.js interfaces.
        </p>
      </header>

      {/* Interactive Filter Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-4 dark:border-white/[0.08]">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-white/[0.04]"
        >
          {FILTERS.map((option) => {
            const active = filter === option;
            return (
              <button
                key={option}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(option)}
                className={`relative cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{type: 'spring', stiffness: 450, damping: 34}}
                    className="absolute inset-0 rounded-md bg-[#2563EB]"
                  />
                )}
                <span className="relative z-10">{option}</span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
          Showing {visibleProjects.length} of {PROJECTS.length} entries
        </p>
      </div>

      {/* Project Showcase List */}
      <div className="space-y-8">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -10}}
              transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#0B0F17] dark:hover:border-white/20"
            >
              {project.image ? (
                <div className="grid items-stretch lg:grid-cols-12">
                  <div className="overflow-hidden border-b border-slate-200 bg-[#05070A] dark:border-white/[0.06] lg:col-span-6 lg:border-b-0 lg:border-r">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.shortTitle}
                      fallbackSubtitle={project.timeline}
                      className="h-full min-h-[260px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <span>{project.category}</span>
                        <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                          ·
                        </span>
                        <span className="font-mono tabular-nums">{project.timeline}</span>
                      </p>
                      <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
                        {project.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.description}
                      </p>

                      <ul className="mt-5 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.highlights.slice(0, 3).map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-white/[0.08]">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {project.stack.join(' · ')}
                      </p>
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                        <span>Open details</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid gap-8 p-7 sm:p-9 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span>{project.category}</span>
                      <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">{project.timeline}</span>
                    </p>
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
                      {project.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>
                    <p className="pt-2 text-xs text-slate-500 dark:text-slate-400">
                      {project.stack.join(' · ')}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between gap-5 lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8 dark:lg:border-white/[0.08]">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Server className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            RESTful Client-Server Modules
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            Spring Boot endpoints integrated cleanly with React.js views.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Database className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            Oracle SQL &amp; MySQL Tuning
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            Indexed schemas and optimized joins resolving query bottlenecks.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            Clean Modular Codebase
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            Tracked on Git &amp; GitHub with disciplined exception handling.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                        <span>Open details</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      <div className="pt-8">
        <GitHubReposSection />
      </div>
    </div>
  );
}
