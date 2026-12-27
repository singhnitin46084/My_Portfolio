import {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, motion, MotionConfig} from 'framer-motion';
import {
  PageRoute,
  PortraitItem,
  ProjectItem,
  TechnicalNote,
} from './data/portfolioData';
import {ParticleField} from './components/ParticleField';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {ProjectModal} from './components/ProjectModal';
import {NoteModal} from './components/NoteModal';
import {ResumePreviewModal} from './components/ResumePreviewModal';
import {PortraitLightbox} from './components/PortraitLightbox';
import {OverviewView} from './views/OverviewView';
import {ProjectsView} from './views/ProjectsView';
import {ExperienceView} from './views/ExperienceView';
import {NotesView} from './views/NotesView';
import {AboutView} from './views/AboutView';
import {ContactView} from './views/ContactView';

const VALID_ROUTES: PageRoute[] = [
  'overview',
  'projects',
  'experience',
  'notes',
  'about',
  'contact',
];

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'overview';
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'overview';
}

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem('nk-theme');
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(getInitialRoute);
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [particlesEnabled, setParticlesEnabled] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedNote, setSelectedNote] = useState<TechnicalNote | null>(null);
  const [selectedPortrait, setSelectedPortrait] = useState<PortraitItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('nk-theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const navigate = useCallback((route: PageRoute) => {
    setActiveRoute(route);
    if (typeof window !== 'undefined') {
      const targetHash = route === 'overview' ? '#overview' : `#${route}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialRoute();
      setActiveRoute(next);
      window.scrollTo({top: 0, behavior: 'smooth'});
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900 transition-colors duration-200 dark:bg-[#05070A] dark:text-slate-100">
        {/* Subtle Atmospheric Top Lighting (Adapts for Light & Dark Modes) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(37,99,235,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(37,99,235,0.14),transparent_70%)]"
        />

        {/* Interactive Particle Background */}
        <ParticleField enabled={particlesEnabled} theme={theme} />

        {/* Sticky Top Navigation with Sun/Moon Toggle */}
        <Navbar
          activeRoute={activeRoute}
          onNavigate={navigate}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {/* Smooth Page Transitions */}
        <main className="relative z-10 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoute}
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -10}}
              transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
            >
              {activeRoute === 'overview' && (
                <OverviewView
                  onNavigate={navigate}
                  onSelectProject={setSelectedProject}
                  onSelectNote={setSelectedNote}
                  onOpenResumePreview={() => setResumeOpen(true)}
                />
              )}
              {activeRoute === 'projects' && (
                <ProjectsView onSelectProject={setSelectedProject} />
              )}
              {activeRoute === 'experience' && <ExperienceView />}
              {activeRoute === 'notes' && (
                <NotesView onSelectNote={setSelectedNote} />
              )}
              {activeRoute === 'about' && (
                <AboutView
                  onSelectPortrait={setSelectedPortrait}
                  onOpenResumePreview={() => setResumeOpen(true)}
                />
              )}
              {activeRoute === 'contact' && <ContactView />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Clean Footer */}
        <Footer
          onNavigate={navigate}
          particlesEnabled={particlesEnabled}
          onToggleParticles={() => setParticlesEnabled((prev) => !prev)}
        />

        {/* Modals */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <NoteModal
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
        />
        <ResumePreviewModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
        <PortraitLightbox
          portrait={selectedPortrait}
          onClose={() => setSelectedPortrait(null)}
        />
      </div>
    </MotionConfig>
  );
}
