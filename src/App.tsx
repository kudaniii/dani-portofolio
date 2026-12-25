import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollTrigger } from './lib/gsap';
import { LenisProvider, useLenis } from './hooks/useLenis';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Home from './pages/Home';
import { projects } from './data/projects';

type LoadStage = 'loading' | 'reveal' | 'done';

const EASE = [0.22, 1, 0.36, 1] as const;

// Route-level code splitting: the case-study page (and its heavier deps)
// load only when a project is opened (brief §15 — optimize initial payload).
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));

/** Scrolls to the top whenever the route changes (SPA navigation). */
function ScrollToTop() {
  const { pathname } = useLocation();
  const { scrollTo } = useLenis();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    scrollTo(0, { immediate: true });
  }, [pathname, scrollTo]);

  return null;
}

/** Sets a meaningful document title per route (a11y + browser history). */
function useDocumentTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const slug = pathname.match(/^\/projects\/(.+)$/)?.[1];
    const project = slug ? projects.find((p) => p.slug === slug) : null;
    document.title = project
      ? `${project.title} — DANIII`
      : 'DANIII — Beyond the Interface';
  }, [pathname]);
}

/** Cinematic page transition — the routed page fades/rises in and slides down out. */
function AnimatedRoutes({ ready }: { ready: boolean }) {
  const location = useLocation();
  useDocumentTitle();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -18 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <Suspense
          fallback={<div aria-busy="true" className="min-h-svh" aria-label="Loading project" />}
        >
          <Routes location={location}>
            <Route path="/" element={<Home ready={ready} />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

function AppChrome({
  stage,
  onReveal,
  onDone,
}: {
  stage: LoadStage;
  onReveal: () => void;
  onDone: () => void;
}) {
  // Re-measure after the webfonts settle so pinned distances are correct.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <>
      <div aria-hidden="true" className="noise pointer-events-none fixed inset-0 z-[80] opacity-[0.05]" />
      <CustomCursor />
      {stage !== 'done' && <Preloader onReveal={onReveal} onDone={onDone} />}
      <Navbar />
    </>
  );
}

export default function App() {
  const [stage, setStage] = useState<LoadStage>('loading');
  const stageRef = useRef(stage);
  stageRef.current = stage;

  // Stable setters for Preloader (it must not re-run its timeline on re-render).
  const setStageSafe = useCallback((s: LoadStage) => {
    if (stageRef.current === 'done') return;
    setStage(s);
  }, []);
  const onReveal = useCallback(() => setStageSafe('reveal'), [setStageSafe]);
  const onDone = useCallback(() => setStageSafe('done'), [setStageSafe]);

  return (
    <LenisProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppChrome stage={stage} onReveal={onReveal} onDone={onDone} />
        <AnimatedRoutes ready={stage !== 'loading'} />
      </BrowserRouter>
    </LenisProvider>
  );
}