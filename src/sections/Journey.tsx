import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { splitWords, scrollParallax } from '../animations/parallax';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Experience & Journey — animated vertical timeline: a scrub-drawn center line
 * with staggered scroll reveals per milestone. Reduced motion falls back to a
 * static editorial list.
 */
export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const line = lineRef.current;
    if (!section || !heading || !line || reduced) return;

    const ctx = gsap.context(() => {
      // Headline masked reveal.
      const words = splitWords(heading);
      gsap.fromTo(
        words,
        { yPercent: 115 },
        { yPercent: 0, duration: 0.9, stagger: 0.05, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 72%' } },
      );

      // The line draws itself downward as the list is scrolled.
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: { trigger: '[data-j-line-wrap]', start: 'top 82%', end: 'top 38%', scrub: true },
        },
      );

      // Milestones stagger in from their side.
      gsap.fromTo(
        '[data-j-item]',
        { autoAlpha: 0, y: 46 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-j-list]', start: 'top 78%' },
        },
      );

      // Ambient parallax.
      scrollParallax('[data-j-orb]', { y: 110, trigger: section, start: 'top bottom', end: 'bottom top' });
      scrollParallax('[data-j-word]', { y: -70, trigger: section, start: 'top bottom', end: 'bottom top' });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="journey" ref={sectionRef} className="relative overflow-hidden bg-void py-28 md:py-40">
      {/* Backdrop accents */}
      <div data-j-orb className="absolute right-[-10rem] top-[30%] h-[26rem] w-[26rem]" aria-hidden="true">
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_40%_40%,rgba(139,92,246,0.13),rgba(17,16,25,0)_70%)]" />
      </div>
      <div
        data-j-word
        aria-hidden="true"
        className="text-outline pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[clamp(4rem,12vw,10rem)] font-bold uppercase leading-none tracking-tight"
      >
        Journey
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 md:px-10">
        {/* Header */}
        <header className="max-w-3xl">
          <p className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.4em] text-mist">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_10px_2px_rgba(139,92,246,0.7)]" aria-hidden="true" />
            {profile.journey.kicker}
          </p>
          <h2
            ref={headingRef}
            aria-label={profile.journey.heading}
            className="mt-6 font-display text-[clamp(2.2rem,6.4vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-fog"
          >
            {profile.journey.heading}
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-mist md:text-base">{profile.journey.description}</p>
        </header>

        {/* Timeline */}
        <div data-j-line-wrap className="relative mt-16 md:mt-24">
          {/* The line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-[7px] top-0 h-full w-px origin-top bg-gradient-to-b from-violet/70 via-violet/25 to-transparent md:left-1/2"
          />

          <ol data-j-list className="space-y-12 md:space-y-20">
            {profile.journey.items.map((item, i) => (
              <li
                key={item.era}
                data-j-item
                className={`group relative pl-9 md:w-1/2 md:pl-0 ${
                  i % 2 === 0 ? 'md:pr-16 md:text-left' : 'md:ml-auto md:pl-16 md:text-left'
                }`}
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 left-0 h-3.5 w-3.5 rounded-full border border-violet/60 bg-void shadow-[0_0_14px_2px_rgba(139,92,246,0.5)] transition-transform duration-500 group-hover:scale-125 md:top-2 ${
                    i % 2 === 0 ? 'md:right-[-7px] md:left-auto' : 'md:left-[-7px]'
                  }`}
                />

                <span
                  aria-hidden="true"
                  className="font-display text-xs tracking-[0.3em] text-violet"
                >
                  {item.era}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.01em] text-fog transition-colors duration-300 group-hover:text-lavender md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">{item.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}