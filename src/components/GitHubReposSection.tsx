import {useEffect, useState} from 'react';
import {
  ArrowUpRight,
  BookMarked,
  GitFork,
  Github,
  Star,
} from 'lucide-react';
import {GitHubRepoItem, PROFILE} from '../data/portfolioData';
import {SafeImage} from './SafeImage';

const INITIAL_REPOS: GitHubRepoItem[] = [
  {
    name: 'Enterprise-CRM-Web-Application',
    description:
      'Enterprise CRM Web Application built with Spring Boot, Spring Security, Hibernate, Thymeleaf, and MySQL.',
    language: 'Java',
    stars: 2,
    forks: 0,
    url: 'https://github.com/singhnitin46084/Enterprise-CRM-Web-Application',
    updatedAt: 'Dec 2026',
    image: '/src/assets/images/project_crm_showcase_1798359437923.jpg',
    imageAlt:
      'Enterprise CRM Web Application repository preview on a dark-mode laptop',
  },
  {
    name: 'responsive-ecommerce-platform',
    description:
      'Modern Responsive E-Commerce Platform built with Vanilla JavaScript (ES6+), semantic HTML5, and CSS3.',
    language: 'JavaScript',
    stars: 2,
    forks: 0,
    url: 'https://github.com/singhnitin46084/responsive-ecommerce-platform',
    updatedAt: 'Dec 2026',
    image: '/src/assets/images/project_ecommerce_showcase_1798359438703.jpg',
    imageAlt:
      'Responsive E-Commerce Platform repository preview on desktop and mobile screens',
  },
];

const REPO_IMAGE_MAP: Record<string, {image: string; imageAlt: string}> = {
  'enterprise-crm-web-application': {
    image: '/src/assets/images/project_crm_showcase_1798359437923.jpg',
    imageAlt:
      'Enterprise CRM Web Application repository preview on a dark-mode laptop',
  },
  'responsive-ecommerce-platform': {
    image: '/src/assets/images/project_ecommerce_showcase_1798359438703.jpg',
    imageAlt:
      'Responsive E-Commerce Platform repository preview on desktop and mobile screens',
  },
};

function formatMonthYear(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Recent';
  return date.toLocaleDateString('en-US', {month: 'short', year: 'numeric'});
}

interface ApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
  fork: boolean;
}

export function GitHubReposSection() {
  const [repos, setRepos] = useState<GitHubRepoItem[]>(INITIAL_REPOS);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch(
      'https://api.github.com/users/singhnitin46084/repos?sort=updated&per_page=12',
      {
        headers: {Accept: 'application/vnd.github+json'},
        signal: controller.signal,
      }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ApiRepo[] | null) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        const mapped: GitHubRepoItem[] = data
          .filter((repo) => !repo.fork)
          .map((repo) => {
            const visual = REPO_IMAGE_MAP[repo.name.toLowerCase()];
            return {
              name: repo.name,
              description:
                repo.description ||
                'Public repository hosted on GitHub under @singhnitin46084.',
              language: repo.language || 'Code',
              stars: repo.stargazers_count ?? 0,
              forks: repo.forks_count ?? 0,
              url: repo.html_url,
              updatedAt: formatMonthYear(repo.updated_at),
              image: visual?.image,
              imageAlt: visual?.imageAlt || `${repo.name} GitHub repository`,
            };
          });
        if (mapped.length > 0) setRepos(mapped);
      })
      .catch(() => {
        // Silently keep verified initial repositories if GitHub API rate-limits
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <section className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 dark:border-white/[0.08] sm:flex-row sm:items-end">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-[#080A0E] dark:border-white/10">
            <SafeImage
              src={PROFILE.heroPortrait}
              alt="Nitin Kumar GitHub profile avatar"
              fallbackTitle="NK"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div>
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              Open Source &amp; Code
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              GitHub Repositories
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {PROFILE.githubHandle} · Live public repositories synced from GitHub
            </p>
          </div>
        </div>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-100 dark:hover:border-white/30 dark:hover:bg-white/[0.06] whitespace-nowrap shrink-0 sm:self-auto"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          <span>Visit GitHub Profile</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Repository Visual Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {repos.map((repo) => (
          <a
            key={repo.url}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#0B0F17] dark:hover:border-white/25"
          >
            {repo.image ? (
              <div className="overflow-hidden border-b border-slate-200 bg-[#05070A] dark:border-white/[0.06]">
                <SafeImage
                  src={repo.image}
                  alt={repo.imageAlt || repo.name}
                  fallbackTitle={repo.name}
                  fallbackSubtitle={repo.language}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/9] items-center justify-center border-b border-slate-200 bg-slate-100 dark:border-white/[0.06] dark:bg-[#080B10]">
                <BookMarked
                  className="h-10 w-10 text-slate-400 dark:text-slate-600"
                  aria-hidden="true"
                />
              </div>
            )}

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span>{repo.language}</span>
                    <span
                      aria-hidden="true"
                      className="mx-2 text-slate-300 dark:text-slate-600"
                    >
                      ·
                    </span>
                    <span className="font-mono tabular-nums">
                      Updated {repo.updatedAt}
                    </span>
                  </p>
                  <h3 className="font-display mt-1.5 truncate text-lg font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
                    {repo.name}
                  </h3>
                </div>
                <ArrowUpRight
                  className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA]"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {repo.description}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-white/[0.07] dark:text-slate-400">
                <div className="flex items-center gap-4 font-mono tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{repo.stars}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{repo.forks}</span>
                  </span>
                </div>
                <span className="font-medium text-[#2563EB] dark:text-[#60A5FA]">
                  Open repository
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
