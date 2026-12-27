import {useEffect} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {BookOpen, CheckCircle2, X} from 'lucide-react';
import {TechnicalNote} from '../data/portfolioData';

interface NoteModalProps {
  note: TechnicalNote | null;
  onClose: () => void;
}

export function NoteModal({note, onClose}: NoteModalProps) {
  useEffect(() => {
    if (!note) return;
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
  }, [note, onClose]);

  return (
    <AnimatePresence>
      {note && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="note-modal-title"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm dark:bg-black/80 sm:p-6 md:items-center"
        >
          <motion.article
            initial={{opacity: 0, y: 18, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.98}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0B0F17]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-6 border-b border-slate-200 px-6 py-5 dark:border-white/[0.08] sm:px-8">
              <div className="space-y-1.5">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <span>{note.category}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{note.date}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                    ·
                  </span>
                  <span>{note.readTime}</span>
                </p>
                <h2
                  id="note-modal-title"
                  className="font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
                >
                  {note.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close technical note"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[calc(90vh-96px)] space-y-6 overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
              <div className="flex items-center gap-2 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Engineering Note</span>
              </div>

              <div className="space-y-4 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                {note.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              {/* Code Example */}
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-white/[0.08] dark:bg-[#05070A]">
                <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5 text-xs text-slate-400">
                  <span>{note.codeSnippet.label}</span>
                  <span className="font-mono text-slate-500">
                    {note.codeSnippet.language}
                  </span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                  <code>{note.codeSnippet.content}</code>
                </pre>
              </div>

              {/* Key Takeaways */}
              <div className="space-y-3 border-t border-slate-200 pt-5 dark:border-white/[0.08]">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  Key Takeaways
                </h3>
                <ul className="space-y-2">
                  {note.takeaways.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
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
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
