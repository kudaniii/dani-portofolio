import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { useReducedMotion } from './useReducedMotion';

interface LenisContextValue {
  lenis: Lenis | null;
  scrollTo: (
    target: string | number,
    opts?: { offset?: number; duration?: number; immediate?: boolean },
  ) => void;
  stop: () => void;
  start: () => void;
}

const LenisContext = createContext<LenisContextValue>({
  lenis: null,
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

/**
 * Smooth-scroll provider. Lenis drives the wheel; GSAP ScrollTrigger is
 * synced to it via the shared ticker. Falls back to native scrolling when
 * the user prefers reduced motion.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const reduced = useReducedMotion();
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const scrollTo = useCallback<LenisContextValue['scrollTo']>((target, opts) => {
    const lenis = lenisRef.current;
    const offset = opts?.offset ?? 0;
    const duration = opts?.duration ?? 1.25;

    if (typeof target === 'number') {
      if (lenis) {
        lenis.scrollTo(target, { offset, duration, immediate: opts?.immediate });
      } else {
        window.scrollTo({ top: target, behavior: reducedRef.current ? 'auto' : 'smooth' });
      }
      return;
    }

    const el = document.querySelector<HTMLElement>(target);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset, duration, immediate: opts?.immediate });
    } else {
      el.scrollIntoView({ behavior: reducedRef.current ? 'auto' : 'smooth' });
    }
  }, []);

  const stop = useCallback(() => lenisRef.current?.stop(), []);
  const start = useCallback(() => lenisRef.current?.start(), []);

  return (
    <LenisContext.Provider value={{ lenis: lenisRef.current, scrollTo, stop, start }}>
      {children}
    </LenisContext.Provider>
  );
}

export function useLenis() {
  return useContext(LenisContext);
}