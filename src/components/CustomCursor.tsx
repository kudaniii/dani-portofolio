import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

/**
 * Custom cursor (desktop only): instant dot + lagging ring.
 * Deactivated on coarse pointers and under prefers-reduced-motion.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;

      document.documentElement.classList.add('has-custom-cursor');

      const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
      const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
      const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power2' });
      const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power2' });

      const onMove = (e: MouseEvent) => {
        ringX(e.clientX);
        ringY(e.clientY);
        dotX(e.clientX);
        dotY(e.clientY);
      };
      const onOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        const interactive = target?.closest('a, button, [role="button"], [data-cursor]');
        ring.classList.toggle('is-hover', Boolean(interactive));
      };
      const onLeaveWin = () => {
        gsap.to([ring, dot], { autoAlpha: 0, duration: 0.3 });
      };
      const onEnterWin = () => {
        gsap.to([ring, dot], { autoAlpha: 1, duration: 0.3 });
      };

      window.addEventListener('mousemove', onMove, { passive: true });
      document.addEventListener('mouseover', onOver, { passive: true });
      document.documentElement.addEventListener('mouseleave', onLeaveWin);
      document.documentElement.addEventListener('mouseenter', onEnterWin);

      return () => {
        window.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseover', onOver);
        document.documentElement.removeEventListener('mouseleave', onLeaveWin);
        document.documentElement.removeEventListener('mouseenter', onEnterWin);
        document.documentElement.classList.remove('has-custom-cursor');
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}