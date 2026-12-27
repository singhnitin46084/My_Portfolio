import {ArrowUpRight, BookOpen} from 'lucide-react';
import {TECHNICAL_NOTES, TechnicalNote} from '../data/portfolioData';

interface NotesViewProps {
  onSelectNote: (note: TechnicalNote) => void;
}

export function NotesView({onSelectNote}: NotesViewProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-6 py-14 lg:px-8 lg:py-20">
      <header className="max-w-3xl space-y-4">
        <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] sm:text-sm">
          Engineering Notes
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Practical notes on Java, SQL, and React.
        </h1>
        <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          Concise write-ups documenting real architecture decisions, indexing patterns, security configurations, and state-design lessons drawn from my full-stack projects.
        </p>
      </header>

      <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
        {TECHNICAL_NOTES.map((note) => (
          <article
            key={note.id}
            onClick={() => onSelectNote(note)}
            className="group grid cursor-pointer gap-6 py-8 transition-colors lg:grid-cols-12 lg:items-start"
          >
            <div className="space-y-1 lg:col-span-3">
              <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                {note.category}
              </p>
              <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {note.date} · {note.readTime}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              <h2 className="font-display text-xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA] sm:text-2xl">
                {note.title}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {note.summary}
              </p>
            </div>

            <div className="flex items-center lg:col-span-2 lg:justify-end">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition-colors group-hover:text-[#2563EB] dark:text-slate-300 dark:group-hover:text-[#60A5FA]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Read note</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
