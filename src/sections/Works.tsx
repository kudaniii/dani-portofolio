import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { splitWords, scrollParallax } from '../animations/parallax';
import { horizontalGallery } from '../animations/horizontalScroll';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Selected Works — the centerpiece. On desktop the gallery container pins and
 * the card track translates horizontally scrubbed by vertical scroll, with a
 * progress line and active-project counter. Mobile and reduced-motion fall
 * back to a native vertical card stack (no pin, no translate).
 */
export default function Works() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    const heading = headingRef.current;
    if (!section || !stage || !track || !heading) return;

    const ctx = gsap.context(() => {
      // Headline masked reveal.
      const words = splitWords(heading);
      gsap.fromTo(
        words,
        { yPercent: 115 },
        { yPercent: 0, duration: 0.9, stagger: 0.045, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 74%' } },
      );
      gsap.fromTo(
        '[data-w-fade]',
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 70%' } },
      );

      // Desktop: pinned horizontal gallery. Mobile: native vertical stack.
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        horizontalGallery({
          section: stage,
          track,
          cards: gsap.utils.toArray<HTMLElement>('.work-card', track),
          progress: progressRef.current,
          counter: counterRef.current,
          tail: 220,
        });
      });

      // Backdrop accents.
      scrollParallax('[data-w-orb]', { y: 130, trigger: section, start: 'top bottom', end: 'bottom top' });
      scrollParallax('[data-w-word]', { y: -90, trigger: section, start: 'top bottom', end: 'bottom top' });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="works" ref={sectionRef} className="relative overflow-hidden bg-void">
      {/* Backdrop accents */}
      <div data-w-orb className="absolute -left-44 top-1/4 h-[30rem] w-[30rem]" aria-hidden="true">
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_40%_40%,rgba(139,92,246,0.13),rgba(17,16,25,0)_70%)]" />
      </div>
      <div
        data-w-word
        aria-hidden="true"
        className="text-outline pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[clamp(4.5rem,14vw,12rem)] font-bold uppercase leading-none tracking-tight"
      >
        Works
      </div>

      {/* Intro */}
      <header className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-28 md:px-10 md:pb-20 md:pt-40">
        <p data-w-fade className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.4em] text-mist">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_10px_2px_rgba(139,92,246,0.7)]" aria-hidden="true" />
          {profile.works.kicker}
        </p>
        <h2
          ref={headingRef}
          aria-label={profile.works.headline}
          className="mt-6 font-display text-[clamp(2.2rem,6.4vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-fog"
        >
          {profile.works.headline}
        </h2>
        <div data-w-fade className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-mist md:text-base">{profile.works.description}</p>
          <p className="flex items-center gap-3 text-[0.62rem] uppercase tracking-[0.3em] text-lavender">
            <ArrowUpRight size={14} strokeWidth={2} className="animate-pulse" aria-hidden="true" />
            {profile.works.instruction}
          </p>
        </div>
      </header>

      {/* Pinned gallery stage */}
      <div ref={stageRef} className="relative z-10 md:flex md:min-h-svh md:items-center">
        <div
          ref={trackRef}
          className="works-track flex flex-col gap-14 px-6 pb-24 pt-4 md:w-max md:flex-row md:gap-0 md:px-12 md:pb-28 md:pt-0 lg:px-16"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Progress HUD — desktop only */}
        <div className="pointer-events-none absolute inset-x-0 bottom-10 z-20 hidden items-center gap-6 px-12 md:flex lg:px-16">
          <div className="h-px flex-1 bg-white/10">
            <div ref={progressRef} className="h-full origin-left scale-x-0 bg-gradient-to-r from-violet to-lavender" />
          </div>
          <span ref={counterRef} className="font-display text-sm tabular-nums tracking-[0.18em] text-mist">
            01 / {String(projects.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
}