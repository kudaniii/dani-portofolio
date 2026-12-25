import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ScrollTrigger } from './lib/gsap';
import { LenisProvider, useLenis } from './hooks/useLenis';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';

type LoadStage = 'loading' | 'reveal' | 'done';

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
        <Routes>
          <Route path="/" element={<Home ready={stage !== 'loading'} />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LenisProvider>
  );
}