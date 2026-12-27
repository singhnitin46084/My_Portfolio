import {Award, Briefcase, CheckCircle2, GraduationCap} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
} from '../data/portfolioData';

export function ExperienceView() {
  return (
    <div className="mx-auto max-w-6xl space-y-20 px-6 py-14 lg:px-8 lg:py-20">
      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] sm:text-sm">
          Experience &amp; Credentials
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Training, education, and verified certifications.
        </h1>
        <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          A complete record of my full-stack Java internship at QSpiders, academic performance at SRM Institute of Science and Technology, professional certifications, and leadership activities.
        </p>
      </header>

      {/* Work Experience */}
      <section className="space-y-8">
        <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4 dark:border-white/[0.08]">
          <Briefcase className="h-4.5 w-4.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
          <h2 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
            Professional Experience
          </h2>
        </div>

        <div className="space-y-8">
          {EXPERIENCE.map((exp) => (
            <article
              key={exp.id}
              className="rounded-2xl border border-slate-200 bg-white p-7 dark:border-white/[0.08] dark:bg-[#0B0F17] sm:p-9"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-6 dark:border-white/[0.08] sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {exp.company} · {exp.location}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-mono text-sm text-slate-800 tabular-nums dark:text-slate-200">
                    {exp.period}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {exp.duration}
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {exp.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {exp.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-slate-200 pt-5 dark:border-white/[0.08]">
                <p className="text-xs text-slate-500">Applied Stack</p>
                <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200">
                  {exp.technologies.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-8">
        <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4 dark:border-white/[0.08]">
          <GraduationCap className="h-4.5 w-4.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
          <h2 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
            Education
          </h2>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
          {EDUCATION.map((edu) => (
            <article
              key={edu.id}
              className="grid gap-4 py-8 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-sm text-slate-800 tabular-nums dark:text-slate-200">
                  {edu.period}
                </p>
                <p className="mt-1 font-mono text-xs text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
                  {edu.score}
                </p>
              </div>
              <div className="space-y-2 lg:col-span-8">
                <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                  {edu.institution}
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {edu.degree} · {edu.location}
                </p>
                <ul className="space-y-1.5 pt-2 text-sm text-slate-600 dark:text-slate-400">
                  {edu.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Certifications & Achievements */}
      <section className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4 dark:border-white/[0.08]">
            <Award className="h-4.5 w-4.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
              Certifications
            </h2>
          </div>

          <div className="space-y-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#0B0F17]"
              >
                <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                  {cert.issuer}
                </p>
                <h3 className="font-display mt-1 text-base font-semibold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {cert.focus}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <div className="border-b border-slate-200 pb-4 dark:border-white/[0.08]">
            <h2 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
              Achievements &amp; Leadership
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
            {ACHIEVEMENTS.map((item) => (
              <div key={item.title} className="py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-slate-500 tabular-nums">
                    {item.period}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
