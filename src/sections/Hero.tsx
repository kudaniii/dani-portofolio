import { useEffect, useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { profile } from '../data/profile';
import { useLenis } from '../hooks/useLenis';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from '../components/MagneticButton';

interface HeroProps {
  ready: boolean;
}

/**
 * Cinematic hero — five layers (background, ambient glow, abstract shapes,
 * giant wordmark, supporting copy) with independent scroll & mouse parallax.
 */
export default function Hero({ ready }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const introRef = useRef<gsap.core.Timeline | null>(null);
  const introStarted = useRef(false);
  const reduced = useReducedMotion();
  const { scrollTo } = useLenis();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;

    const ctx = gsap.context(() => {
      // Entrance timeline (played once `ready` flips).
      const intro = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out' },
      });
      introRef.current = intro;

      intro
        .fromTo(
          '[data-hero-tag]',
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          0,
        )
        .fromTo(
          '[data-hero-word] .letter-w',
          { yPercent: 115 },
          { yPercent: 0, duration: 0.9, stagger: 0.07 },
          0.08,
        )
        .fromTo(
          '[data-hero-wordglow]',
          { autoAlpha: 0, scale: 0.85 },
          { autoAlpha: 1, scale: 1, duration: 1.1 },
          0.1,
        )
        .fromTo(
          '[data-hero-hl] .line-w',
          { yPercent: 115 },
          { yPercent: 0, duration: 0.8, stagger: 0.1 },
          0.3,
        )
        .fromTo(
          '[data-hero-desc]',
          { autoAlpha: 0, y: 26 },
          { autoAlpha: 1, y: 0, duration: 0.7 },
          0.5,
        )
        .fromTo(
          '[data-hero-label]',
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.08 },
          0.6,
        )
        .fromTo(
          '[data-hero-cta]',
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          0.68,
        )
        .fromTo('[data-hero-cue]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 0.85);

      // Scroll parallax — one scrubbed timeline, each layer at its own speed.
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6 },
        })
        .fromTo('[data-hero-bg]', { yPercent: 4 }, { yPercent: -8, duration: 1 }, 0)
        .fromTo('[data-hero-orb]', { yPercent: -6 }, { yPercent: 26, duration: 1 }, 0)
        .fromTo('[data-hero-ring]', { yPercent: 8 }, { yPercent: -22, duration: 1 }, 0)
        .fromTo('[data-hero-dots]', { yPercent: 0 }, { yPercent: -26, duration: 1 }, 0)
        .fromTo('[data-hero-word]', { yPercent: 0, scale: 1 }, { yPercent: -16, scale: 1.05, duration: 1 }, 0)
        .fromTo(
          '[data-hero-copy]',
          { yPercent: 0, autoAlpha: 1 },
          { yPercent: -20, autoAlpha: 0, duration: 1 },
          0,
        )
        .fromTo('[data-hero-cue]', { autoAlpha: 1 }, { autoAlpha: 0, duration: 1 }, 0);
    }, root);

    // Mouse parallax (fine pointers only).
    const mm = gsap.matchMedia();
    mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const layers: { sel: string; depth: number }[] = [
        { sel: '[data-hero-bg]', depth: 8 },
        { sel: '[data-hero-orb]', depth: 26 },
        { sel: '[data-hero-ring]', depth: 22 },
        { sel: '[data-hero-dots]', depth: 14 },
        { sel: '[data-hero-word]', depth: 8 },
        { sel: '[data-hero-copy]', depth: 6 },
      ];
      const tweens = layers.flatMap(({ sel, depth }) =>
        gsap.utils.toArray<HTMLElement>(sel).map((el) => ({
          x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
          y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
          depth,
        })),
      );
      const onMove = (e: MouseEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        tweens.forEach((t) => {
          t.x(nx * t.depth);
          t.y(ny * t.depth);
        });
      };
      window.addEventListener('mousemove', onMove, { passive: true });
      return () => window.removeEventListener('mousemove', onMove);
    });

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [reduced]);

  // Entrance plays once the preloader starts lifting.
  useEffect(() => {
    if (!ready || introStarted.current) return;
    introStarted.current = true;
    introRef.current?.play();
  }, [ready]);

  return (
    <section
      id="home"
      ref={rootRef}
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col overflow-hidden bg-void"
    >
      {/* Layer 1 — deep black atmosphere */}
      <div data-hero-bg className="hero-glow absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-void to-transparent"
        aria-hidden="true"
      />

      {/* Layer 3 — abstract 3D-inspired shapes */}
      <div data-hero-orb className="absolute -right-44 top-24 h-[28rem] w-[28rem] md:h-[40rem] md:w-[40rem]" aria-hidden="true">
        <div className="hero-orb animate-drift h-full w-full" />
      </div>

      <div data-hero-ring className="absolute left-[6%] top-[13%] hidden h-[24rem] w-[24rem] md:block" aria-hidden="true">
        <div className="animate-spin-slow relative h-full w-full">
          <div className="hero-ring-edge absolute inset-0 rounded-full" />
          <div className="hero-ring-arc absolute inset-[2.2rem] rounded-full" />
          <div className="ring-satellite" />
        </div>
      </div>

      <div
        data-hero-dots
        className="hero-grid-dots absolute bottom-[20%] right-[10%] hidden h-44 w-80 opacity-30 [mask-image:radial-gradient(closest-side,black,transparent)] lg:block"
        aria-hidden="true"
      />

      {/* Layers 4 & 5 — wordmark + supporting copy */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-24 pt-28">
        <div data-hero-word className="pointer-events-none relative select-none" aria-hidden="true">
          <div
            data-hero-wordglow
            className="absolute left-1/2 top-1/2 h-[135%] w-[135%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/10 blur-[90px]"
          />
          <h1
            aria-label={profile.wordmark}
            className="font-display text-[clamp(4.2rem,19vw,18rem)] font-bold leading-[0.85] tracking-[-0.03em] text-fog"
          >
            {profile.wordmark.split('').map((ch, i) => (
              <span key={i} className="letter-mask">
                <span className="letter-w">{ch}</span>
              </span>
            ))}
            <span className="text-lavender">.</span>
          </h1>
        </div>

        <div data-hero-copy className="mt-6 flex w-full flex-col items-center text-center">
          <p data-hero-tag className="flex items-center gap-4 text-[0.65rem] font-medium uppercase tracking-[0.42em] text-mist md:text-xs">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-violet/70 md:w-16" aria-hidden="true" />
            {profile.tagline}
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-violet/70 md:w-16" aria-hidden="true" />
          </p>

          <h2
            aria-label={profile.headlineLines.join(' ')}
            className="mt-8 font-display text-[clamp(1.3rem,3.4vw,2.5rem)] font-medium leading-[1.16] tracking-[-0.01em]"
          >
            {profile.headlineLines.map((line, i) => (
              <span key={i} data-hero-hl className="line-mask">
                <span className="line-w">{line}</span>
              </span>
            ))}
          </h2>

          <p data-hero-desc className="mt-6 max-w-xl text-sm leading-relaxed text-mist md:text-base">
            {profile.description}
          </p>

          <ul data-hero-labels className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {profile.roles.map((role) => (
              <li
                data-hero-label
                key={role}
                className="rounded-full border border-line px-4 py-1.5 text-[0.62rem] uppercase tracking-[0.26em] text-mist md:text-[0.68rem]"
              >
                <span className="mr-2 inline-block h-1 w-1 rounded-full bg-violet align-middle" aria-hidden="true" />
                {role}
              </li>
            ))}
          </ul>

          <div data-hero-cta className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              label="Explore My Work"
              icon={<ArrowUpRight size={17} strokeWidth={2} />}
              onClick={() => scrollTo('#works', { offset: -70 })}
            />
            <MagneticButton label="Let's Talk" variant="ghost" onClick={() => scrollTo('#contact', { offset: -70 })} />
          </div>
        </div>

        <div data-hero-cue className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
          <span className="text-[0.6rem] uppercase tracking-[0.42em] text-mist">Scroll</span>
          <span className="scrollcue-line" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}