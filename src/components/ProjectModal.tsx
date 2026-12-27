import {useEffect, useState} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {ArrowUpRight, CheckCircle2, Layers, Shield, X} from 'lucide-react';
import {ProjectItem} from '../data/portfolioData';
import {SafeImage} from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const METHOD_COLOR: Record<'GET' | 'POST' | 'PUT' | 'DELETE', string> = {
  GET: 'text-sky-600 dark:text-sky-400',
  POST: 'text-emerald-600 dark:text-emerald-400',
  PUT: 'text-amber-600 dark:text-amber-400',
  DELETE: 'text-rose-600 dark:text-rose-400',
};

export function ProjectModal({project, onClose}: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture'>('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm dark:bg-black/80 sm:p-6 md:items-center"
        >
          <motion.div
            initial={{opacity: 0, y: 18, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.98}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0B0F17]"
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-6 border-b border-slate-200 px-6 py-5 dark:border-white/[0.08] sm:px-8">
              <div className="space-y-1.5">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <span>{project.category}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{project.timeline}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                    ·
                  </span>
                  <span>{project.role}</span>
                </p>
                <h2
                  id="project-modal-title"
                  className="font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
                >
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="max-h-[calc(90vh-96px)] overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
              {project.image && (
                <div className="mb-7 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-white/[0.08] dark:bg-[#05070A]">
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.shortTitle}
                    fallbackSubtitle={project.timeline}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              )}

              {/* Interactive View Tabs */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-white/[0.08]">
                <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-white/[0.04]">
                  <button
                    type="button"
                    onClick={() => setActiveTab('overview')}
                    className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === 'overview'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    Project Overview
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('architecture')}
                    className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === 'architecture'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {project.endpoints ? 'API & Architecture' : 'Modules & Architecture'}
                  </button>
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-blue-300"
                >
                  <span>
                    {project.repoUrl.includes('/singhnitin46084/')
                      ? 'View Repository on GitHub'
                      : 'View GitHub Profile'}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {activeTab === 'overview' ? (
                <div className="space-y-6">
                  <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                    {project.description}
                  </p>

                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      Key Engineering Outcomes
                    </h3>
                    <ul className="space-y-2.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-slate-200 pt-5 dark:border-white/[0.08]">
                    <p className="text-xs text-slate-500">Technologies Used</p>
                    <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200">
                      {project.stack.join(' · ')}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-7">
                  <div className="grid gap-4 sm:grid-cols-3">
                    {project.architectureNotes.map((note) => (
                      <div
                        key={note.label}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/[0.08] dark:bg-white/[0.02]"
                      >
                        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{note.label}</span>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {note.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  {project.endpoints && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                        <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                          RESTful CRUD Endpoints &amp; Authorization
                        </h3>
                      </div>
                      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/[0.08]">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-slate-400">
                            <tr>
                              <th className="px-4 py-3 font-medium">Method</th>
                              <th className="px-4 py-3 font-medium">Endpoint</th>
                              <th className="px-4 py-3 font-medium">Role Access</th>
                              <th className="px-4 py-3 font-medium">Behavior</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-white/[0.06] dark:text-slate-300">
                            {project.endpoints.map((ep) => (
                              <tr key={`${ep.method}-${ep.path}`}>
                                <td
                                  className={`px-4 py-3 font-mono font-medium whitespace-nowrap ${METHOD_COLOR[ep.method]}`}
                                >
                                  {ep.method}
                                </td>
                                <td className="px-4 py-3 font-mono text-slate-900 whitespace-nowrap dark:text-slate-100">
                                  {ep.path}
                                </td>
                                <td className="px-4 py-3 font-mono text-slate-500 whitespace-nowrap dark:text-slate-400">
                                  {ep.access}
                                </td>
                                <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                                  {ep.summary}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {project.modules && (
                    <div className="space-y-3">
                      <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                        Implemented Interface Modules
                      </h3>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {project.modules.map((mod) => (
                          <div
                            key={mod.name}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/[0.08] dark:bg-white/[0.02]"
                          >
                            <p className="font-display text-sm font-medium text-slate-900 dark:text-white">
                              {mod.name}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                              {mod.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
