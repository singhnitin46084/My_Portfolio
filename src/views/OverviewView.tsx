import {motion} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import {
  EXPERIENCE,
  FOCUS_PILLARS,
  KEY_METRICS,
  MARQUEE_ITEMS,
  PageRoute,
  PROFILE,
  ProjectItem,
  PROJECTS,
  RESUME_DOWNLOAD_NAME,
  RESUME_URL,
  SKILL_GROUPS,
  TECHNICAL_NOTES,
  TechnicalNote,
} from '../data/portfolioData';
import {SafeImage} from '../components/SafeImage';
import {GitHubReposSection} from '../components/GitHubReposSection';

interface OverviewViewProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectNote: (note: TechnicalNote) => void;
  onOpenResumePreview: () => void;
}

export function OverviewView({
  onNavigate,
  onSelectProject,
  onSelectNote,
  onOpenResumePreview,
}: OverviewViewProps) {
  const featuredProjects = PROJECTS.slice(0, 4);
  const currentExp = EXPERIENCE[0];

  return (
    <div className="space-y-24 pb-20 sm:space-y-28 sm:pb-24">
      {/* Split-Screen Hero Section */}
      <section className="mx-auto max-w-6xl px-6 pt-12 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Anchor */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[#2563EB] dark:text-[#60A5FA] sm:text-sm">
              <span>{PROFILE.role}</span>
              <span aria-hidden="true" className="mx-2.5 text-slate-300 dark:text-slate-600">
                ·
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {PROFILE.location}
              </span>
            </p>

            <h1 className="font-display mt-5 text-[clamp(2.25rem,4.6vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-slate-950 dark:text-white">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {PROFILE.heroSummary}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:hover:bg-[#3B82F6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-offset-[#05070A]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={RESUME_URL}
                download={RESUME_DOWNLOAD_NAME}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-100 dark:hover:border-white/30 dark:hover:bg-white/[0.06] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex cursor-pointer items-center gap-1.5 px-2 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Preview CV</span>
              </button>
            </div>

            {/* Quiet Social Row */}
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-6 text-xs text-slate-600 dark:border-white/[0.08] dark:text-slate-400">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                <Github className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          {/* Right Studio Portrait — Editorial Plate in Light, Seamless Blend in Dark */}
          <div className="relative flex items-end justify-center lg:col-span-5">
            <div className="relative aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-2xl border border-slate-200 bg-[#080A0E] shadow-xl shadow-slate-900/10 dark:border-white/[0.08] dark:shadow-none lg:h-full lg:max-h-[540px] lg:max-w-none">
              <SafeImage
                src={PROFILE.heroPortrait}
                alt="Studio portrait of Nitin Kumar, Full Stack Java Developer"
                fallbackTitle={PROFILE.name}
                fallbackSubtitle={PROFILE.role}
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070A] via-transparent to-transparent opacity-80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070A]/45 via-transparent to-[#05070A]/25"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-display text-base font-semibold text-white">
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Java · Spring Boot · React.js · Oracle &amp; MySQL
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08] md:grid-cols-4 md:divide-x md:divide-y-0">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="px-4 py-6 sm:px-6 first:pl-0 md:first:pl-2">
              <p className="font-mono text-xl font-medium tracking-tight text-slate-950 tabular-nums dark:text-white sm:text-2xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                {metric.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{metric.sublabel}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-slate-200/80 bg-slate-100/70 py-4 dark:border-white/[0.06] dark:bg-white/[0.015]"
      >
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center whitespace-nowrap pr-8 text-sm font-medium tracking-tight text-slate-500 dark:text-slate-400"
            >
              <span>{item}</span>
              <span className="ml-8 text-slate-300 dark:text-slate-700">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Core Focus Pillars (Inspired by portfolio.amanjag.dev) */}
      <section className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="border-b border-slate-200 pb-6 dark:border-white/[0.08]">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
            Engineering Focus
          </p>
          <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            How I build software
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {FOCUS_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-colors dark:border-white/[0.08] dark:bg-[#0B0F17]"
            >
              <span className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                {pillar.number}
              </span>
              <h3 className="font-display mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {pillar.description}
              </p>
              <p className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-white/[0.06] dark:text-slate-400">
                {pillar.tools}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 dark:border-white/[0.08] sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              Selected Work
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              Featured Engineering Projects
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:self-auto"
          >
            <span>Explore all projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <motion.article
              key={project.id}
              whileHover={{y: -4}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              onClick={() => onSelectProject(project)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#0B0F17] dark:hover:border-white/20"
            >
              <div className="overflow-hidden border-b border-slate-200 bg-[#05070A] dark:border-white/[0.06]">
                <SafeImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.shortTitle}
                  fallbackSubtitle={project.timeline}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <span>{project.category}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{project.timeline}</span>
                </p>

                <h3 className="font-display mt-2.5 text-xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-200 pt-4 dark:border-white/[0.07]">
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {project.stack.slice(0, 4).join(' · ')}
                  </p>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                    <span>Case study</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Live GitHub Repositories Section */}
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <GitHubReposSection />
      </div>

      {/* Experience & Technical Foundation Split */}
      <section className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              Recent Experience
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              Hands-on industry delivery.
            </h2>
            <div className="mt-6 space-y-2 border-t border-slate-200 pt-6 dark:border-white/[0.08]">
              <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {currentExp.role}
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {currentExp.company} · {currentExp.location}
              </p>
              <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {currentExp.period} ({currentExp.duration})
              </p>
              <p className="pt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {currentExp.summary}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('experience')}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-blue-300"
              >
                <span>View full timeline &amp; credentials</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              Core Capabilities
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              Technical stack at a glance.
            </h2>
            <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
              {SKILL_GROUPS.slice(0, 4).map((group) => (
                <div
                  key={group.category}
                  className="grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <dt className="text-sm font-medium text-slate-900 dark:text-white sm:col-span-4">
                    {group.category}
                  </dt>
                  <dd className="text-sm text-slate-600 dark:text-slate-400 sm:col-span-8">
                    {group.skills.join(' · ')}
                  </dd>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Notes Preview (Inspired by portfolio.amanjag.dev Blogs) */}
      <section className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 dark:border-white/[0.08] sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              Engineering Notes
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              Recent technical write-ups
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('notes')}
            className="inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:self-auto"
          >
            <span>Browse all notes</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TECHNICAL_NOTES.map((note) => (
            <article
              key={note.id}
              onClick={() => onSelectNote(note)}
              className="group flex cursor-pointer flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#0B0F17] dark:hover:border-white/20"
            >
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <span>{note.category}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                  ·
                </span>
                <span>{note.readTime}</span>
              </p>
              <h3 className="font-display mt-2.5 text-lg font-semibold leading-snug text-slate-900 transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
                {note.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {note.summary}
              </p>
              <div className="mt-5 flex items-center gap-1.5 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Read article</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Direct Contact Callout */}
      <section className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-8 dark:border-white/[0.08] dark:bg-[#0B0F17] sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
              Open to Full Stack Java &amp; React opportunities.
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Looking to contribute across Spring Boot REST APIs, relational SQL optimization, and clean front-end engineering. Based in Pune and open to connecting with engineering teams.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:hover:bg-[#3B82F6] whitespace-nowrap shrink-0"
          >
            <span>Get in touch</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
