import {useState} from 'react';
import {Code2} from 'lucide-react';
import {withBase} from '../utils/assetPath';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-slate-100 p-6 text-center dark:bg-[#0B0F17] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#2563EB] dark:border-white/10 dark:bg-white/[0.03] dark:text-[#60A5FA]">
          <Code2 className="h-5 w-5" />
        </div>
        {fallbackTitle && (
          <p className="font-display text-sm font-semibold text-slate-800 dark:text-slate-200">
            {fallbackTitle}
          </p>
        )}
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {fallbackSubtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={withBase(src)}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="eager"
    />
  );
}
