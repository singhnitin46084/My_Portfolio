import {Github, Linkedin, Mail, Sparkles} from 'lucide-react';
import {PageRoute, PROFILE} from '../data/portfolioData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  particlesEnabled: boolean;
  onToggleParticles: () => void;
}

export function Footer({
  onNavigate,
  particlesEnabled,
  onToggleParticles,
}: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-slate-200 bg-white/85 transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#05070A]/90">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {PROFILE.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-500 dark:text-slate-400">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="cursor-pointer transition-colors hover:text-slate-950 dark:hover:text-slate-100"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="cursor-pointer transition-colors hover:text-slate-950 dark:hover:text-slate-100"
            >
              Notes
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="cursor-pointer transition-colors hover:text-slate-950 dark:hover:text-slate-100"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="cursor-pointer transition-colors hover:text-slate-950 dark:hover:text-slate-100"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={onToggleParticles}
              className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-slate-950 dark:hover:text-slate-100"
              title="Toggle interactive background particles"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{particlesEnabled ? 'Disable particles' : 'Enable particles'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:text-slate-400 dark:hover:border-white/25 dark:hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:text-slate-400 dark:hover:border-white/25 dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:text-slate-400 dark:hover:border-white/25 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Built-with Colophon inspired by portfolio.amanjag.dev */}
        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/[0.06] dark:text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p>
            Built with React, TypeScript, Tailwind CSS &amp; Framer Motion · Hosted on AI Studio
          </p>
        </div>
      </div>
    </footer>
  );
}
