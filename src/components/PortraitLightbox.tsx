import {useEffect} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {X} from 'lucide-react';
import {PortraitItem} from '../data/portfolioData';
import {SafeImage} from './SafeImage';

interface PortraitLightboxProps {
  portrait: PortraitItem | null;
  onClose: () => void;
}

export function PortraitLightbox({portrait, onClose}: PortraitLightboxProps) {
  useEffect(() => {
    if (!portrait) return;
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
  }, [portrait, onClose]);

  return (
    <AnimatePresence>
      {portrait && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={portrait.title}
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm dark:bg-black/90 sm:p-6"
        >
          <motion.div
            initial={{opacity: 0, scale: 0.96}}
            animate={{opacity: 1, scale: 1}}
            exit={{opacity: 0, scale: 0.96}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#0B0F17]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo view"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
            >
              <X className="h-4.5 w-4.5" />
            </button>
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#05070A]">
              <SafeImage
                src={portrait.src}
                alt={portrait.alt}
                fallbackTitle={portrait.title}
                className={`h-full w-full ${portrait.objectClass}`}
              />
            </div>
            <div className="border-t border-slate-200 px-6 py-4 dark:border-white/[0.08]">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {portrait.title}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {portrait.context}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
