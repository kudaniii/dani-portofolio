import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { useLenis } from '../hooks/useLenis';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface PreloaderProps {
  onReveal: () => void;
  onDone: () => void;
}

/** Short cinematic preloader: DANIII wordmark, count, purple progress bar. */
export default function Preloader({ onReveal, onDone }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();
  const { stop, start } = useLenis();

  // Keep the latest callbacks without re-running the timeline.
  const revealRef = useRef(onReveal);
  const doneRef = useRef(onDone);
  revealRef.current = onReveal;
  doneRef.current = onDone;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (reduced) {
      revealRef.current();
      doneRef.current();
      setVisible(false);
      return;
    }

    stop();
    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        onComplete: () => {
          start();
          doneRef.current();
          setVisible(false);
        },
      });

      tl.fromTo('.pl-letter', { yPercent: 120 }, { yPercent: 0, duration: 0.55, stagger: 0.07, ease: 'power3.out' }, 0.25)
        .fromTo('.pl-meta', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.55)
        .to(counter, {
          v: 100,
          duration: 1.15,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (numRef.current) numRef.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
          },
        }, 0.35)
        .to('.pl-bar', { scaleX: 1, duration: 1.15 }, 0.35)
        .to('.pl-main', { yPercent: -26, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, 1.12)
        .to('.pl-overlay', { yPercent: -100, duration: 0.85, ease: 'power4.inOut' }, 1.16);

      // Start the hero reveal while the overlay is lifting.
      gsap.delayedCall(1.14, () => revealRef.current());
    }, root);

    return () => {
      ctx.revert();
      start();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  if (!visible) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] overflow-hidden" role="status" aria-label="Loading">
      <div className="pl-overlay absolute inset-0 bg-void">
        <div className="pl-main flex h-full flex-col items-center justify-center px-6">
          <h1
            aria-label="DANIII"
            className="font-display text-[clamp(2.6rem,8vw,5rem)] font-bold tracking-[0.12em] text-fog"
          >
            {'DANIII'.split('').map((ch, i) => (
              <span key={i} className="letter-mask">
                <span className="pl-letter letter-w">{ch}</span>
              </span>
            ))}
            <span className="letter-mask">
              <span className="pl-letter letter-w text-lavender">.</span>
            </span>
          </h1>
        </div>

        <div className="pl-meta pointer-events-none absolute inset-x-0 bottom-8 flex items-end justify-between px-6 md:px-12">
          <span className="text-[0.62rem] uppercase tracking-[0.4em] text-mist">Loading Experience</span>
          <span ref={numRef} className="font-display text-sm tabular-nums text-lavender">
            000
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/5">
          <div className="pl-bar h-full origin-left scale-x-0 bg-gradient-to-r from-violet via-orchid to-lavender" />
        </div>
      </div>
    </div>
  );
}