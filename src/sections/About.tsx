import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { splitWords, scrollParallax } from '../animations/parallax';
import { pinnedStory } from '../animations/pinned';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Pinned storytelling — the section pins while a scrub timeline walks through
 * the introduction paragraphs one at a time, then releases into the next section.
 * Reduced motion falls back to static stacked paragraphs via CSS.
 */
export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const steps = [...profile.about.paragraphs, profile.about.finale];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage || reduced) return;

    const ctx = gsap.context(() => {
      const inners = gsap.utils.toArray<HTMLElement>('[data-story] > .story-inner', stage);
      const storySteps = inners.map((inner, i) => ({
        el: inner.parentElement as HTMLElement,
        words: splitWords(inner),
        isFinale: i === inners.length - 1,
      }));

      pinnedStory({
        section,
        stage,
        steps: storySteps,
        dots: gsap.utils.toArray<HTMLElement>('.dot-idx', stage),
      });

      // Independent backdrop parallax for the orbital glow + outline word.
      scrollParallax('[data-a-orb]', { y: 140, trigger: section, start: 'top bottom', end: 'bottom top' });
      scrollParallax('[data-a-word]', { y: -90, trigger: section, start: 'top bottom', end: 'bottom top' });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="about" ref={sectionRef} className="relative overflow-hidden bg-void">
      <div ref={stageRef} className="story-stage">
        {/* Backdrop layers, moving at their own pace */}
        <div data-a-orb className="absolute -left-44 top-1/3 h-[28rem] w-[28rem] md:h-[38rem] md:w-[38rem]" aria-hidden="true">
          <div className="about-orb h-full w-full rounded-full bg-[radial-gradient(circle_at_40%_40%,rgba(139,92,246,0.16),rgba(17,16,25,0)_70%)]" />
        </div>
        <div
          data-a-word
          aria-hidden="true"
          className="text-outline pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[clamp(5rem,16vw,14rem)] font-bold uppercase leading-none tracking-tight"
        >
          The Journey
        </div>

        {/* Section kicker */}
        <div className="absolute left-6 top-[8vh] z-10 md:left-14">
          <p className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.4em] text-mist">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_10px_2px_rgba(139,92,246,0.7)]"
              aria-hidden="true"
            />
            {profile.about.kicker}
          </p>
        </div>

        {/* Story steps */}
        {steps.map((text, i) => (
          <div
            key={i}
            data-story={i}
            className={`story-p ${i === steps.length - 1 ? 'text-lavender' : 'text-fog'}`}
          >
            <p className="story-inner font-display text-[clamp(1.55rem,4.2vw,3rem)] font-medium leading-[1.14] tracking-[-0.01em]">
              {text}
            </p>
          </div>
        ))}

        {/* Progress dots */}
        <div className="dot-wrap absolute bottom-[9vh] left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
          {steps.map((_, i) => (
            <span key={i} className="dot-idx" aria-hidden="true" />
          ))}
        </div>
      </div>
    </section>
  );
}