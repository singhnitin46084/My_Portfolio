import {Download, FileText, Maximize2} from 'lucide-react';
import {
  PortraitItem,
  PORTRAITS,
  PROFILE,
  RESUME_DOWNLOAD_NAME,
  RESUME_URL,
  SKILL_GROUPS,
} from '../data/portfolioData';
import {SafeImage} from '../components/SafeImage';

interface AboutViewProps {
  onSelectPortrait: (portrait: PortraitItem) => void;
  onOpenResumePreview: () => void;
}

export function AboutView({
  onSelectPortrait,
  onOpenResumePreview,
}: AboutViewProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-20 px-6 py-14 lg:px-8 lg:py-20">
      {/* Editorial Bio Split */}
      <section className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#080A0E] shadow-xl shadow-slate-900/10 dark:border-white/[0.08] dark:shadow-none lg:h-full">
            <SafeImage
              src={PROFILE.aboutPortrait}
              alt="Portrait of Nitin Kumar in a modern dark concrete and smoked-glass tech studio"
              fallbackTitle={PROFILE.name}
              fallbackSubtitle={PROFILE.location}
              className="h-full w-full object-cover object-[50%_18%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070A]/80 via-transparent to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-display text-sm font-semibold text-white">
                {PROFILE.name}
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                {PROFILE.location}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
          <div>
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] sm:text-sm">
              About Me
            </p>
            <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
              Focused on clean Java architecture and responsive interfaces.
            </h1>
          </div>

          <p className="text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
            {PROFILE.aboutLead}
          </p>

          <div className="space-y-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            {PROFILE.aboutParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={RESUME_URL}
              download={RESUME_DOWNLOAD_NAME}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:hover:bg-[#3B82F6] whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>

            <button
              type="button"
              onClick={onOpenResumePreview}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-white/30 dark:hover:text-white whitespace-nowrap shrink-0"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Preview Inline</span>
            </button>
          </div>
        </div>
      </section>

      {/* Complete Technical Skills Matrix */}
      <section className="space-y-8">
        <div className="border-b border-slate-200 pb-4 dark:border-white/[0.08]">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
            Capabilities
          </p>
          <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            Technical Skills &amp; Foundations
          </h2>
        </div>

        <dl className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <dt className="font-display text-sm font-semibold text-slate-900 dark:text-white sm:col-span-4">
                {group.category}
              </dt>
              <dd className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:col-span-8">
                {group.skills.join(' · ')}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Studio Portrait Gallery */}
      <section className="space-y-8">
        <div className="border-b border-slate-200 pb-4 dark:border-white/[0.08]">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
            Portraits
          </p>
          <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            Studio Profile Gallery
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Personal portraits refined with architectural dark backdrops for cohesive visual presentation. Select any image to inspect full frame.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {PORTRAITS.map((portrait) => (
            <button
              key={portrait.id}
              type="button"
              onClick={() => onSelectPortrait(portrait)}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition-colors hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#0B0F17] dark:hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <div className={`relative ${portrait.aspectClass} w-full overflow-hidden bg-[#05070A]`}>
                <SafeImage
                  src={portrait.src}
                  alt={portrait.alt}
                  fallbackTitle={portrait.title}
                  className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${portrait.objectClass}`}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/55 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="border-t border-slate-200 px-5 py-4 dark:border-white/[0.06]">
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {portrait.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {portrait.context}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
