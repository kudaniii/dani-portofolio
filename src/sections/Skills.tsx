import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { splitWords, scrollParallax } from '../animations/parallax';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Technical Arsenal — editorial skills grid: large typography, staggered
 * masked reveals, per-row hover highlighting, and parallax backdrop accents.
 * No proficiency percentages — just disciplines and tools, kept editable.
 */
export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading || reduced) return;

    const ctx = gsap.context(() => {
      // Headline masked reveal on scroll into view.
      const words = splitWords(heading);
      gsap.fromTo(
        words,
        { yPercent: 115 },
        { yPercent: 0, duration: 0.9, stagger: 0.05, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 72%' } },
      );

      // Staggered category row reveals.
      gsap.fromTo(
        '[data-skill-row]',
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-skill-list]', start: 'top 82%' },
        },
      );

      // Parallax accents at their own pace.
      scrollParallax('[data-s-orb]', { y: 120, trigger: section, start: 'top bottom', end: 'bottom top' });
      scrollParallax('[data-s-word]', { y: -80, trigger: section, start: 'top bottom', end: 'bottom top' });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="skills" ref={sectionRef} className="relative overflow-hidden bg-void py-28 md:py-40">
      {/* Backdrop accents */}
      <div data-s-orb className="absolute -right-40 top-16 h-[26rem] w-[26rem]" aria-hidden="true">
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_40%_40%,rgba(139,92,246,0.14),rgba(17,16,25,0)_70%)]" />
      </div>
      <div
        data-s-word
        aria-hidden="true"
        className="text-outline pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[clamp(4rem,13vw,11rem)] font-bold uppercase leading-none tracking-tight"
      >
        Arsenal
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        {/* Header */}
        <header className="max-w-3xl">
          <p className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.4em] text-mist">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_10px_2px_rgba(139,92,246,0.7)]" aria-hidden="true" />
            {profile.skills.kicker}
          </p>
          <h2
            ref={headingRef}
            aria-label={profile.skills.heading}
            className="mt-6 font-display text-[clamp(2.2rem,6.4vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-fog"
          >
            {profile.skills.heading}
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-mist md:text-base">{profile.skills.description}</p>
        </header>

        {/* Category rows */}
        <ol data-skill-list className="mt-14 md:mt-20">
          {profile.skills.categories.map((cat, i) => (
            <li
              key={cat.name}
              data-skill-row
              className="group grid grid-cols-[auto_1fr] items-start gap-x-4 border-t border-white/10 py-7 transition-colors duration-500 last:border-b hover:border-violet/40 md:grid-cols-[4.5rem_1fr_auto] md:items-center md:gap-x-8 md:py-9"
            >
              <span
                aria-hidden="true"
                className="pt-1 font-display text-sm tabular-nums text-mist transition-colors duration-500 group-hover:text-lavender md:pt-0"
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-10">
                <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.01em] text-fog transition-colors duration-500 group-hover:text-lavender md:w-72 md:text-3xl lg:text-4xl">
                  {cat.name}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {cat.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/10 px-3.5 py-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-mist transition-all duration-500 group-hover:border-violet/40 group-hover:text-fog/90"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <span className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 text-mist transition-all duration-500 group-hover:border-violet/60 group-hover:bg-violet group-hover:text-[#0b0716] md:flex">
                <ArrowUpRight size={16} strokeWidth={2} />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}