import { gsap, ScrollTrigger } from '../lib/gsap';

export interface StoryStep {
  el: HTMLElement;
  words: HTMLElement[];
  isFinale: boolean;
}

export interface PinnedStoryOptions {
  section: HTMLElement;
  stage: HTMLElement;
  steps: StoryStep[];
  /** Indicator dots — `.is-on` is toggled as the story progresses. */
  dots?: HTMLElement[];
}

/**
 * Pinned scroll storytelling: the section is pinned while a scrub timeline
 * walks through the given steps one at a time (masked word reveal in,
 * fade out before the next step). The last step stays until a final stage
 * fade ends the pin.
 */
export function pinnedStory(opts: PinnedStoryOptions) {
  const { section, stage, steps, dots } = opts;
  const vw = window.innerWidth;
  // Shorter pin on tablet, longer on desktop (brief §14: reduce pinned durations).
  const pinDistance = vw < 768 ? 1500 : vw < 1200 ? 1900 : 2600;
  const n = steps.length;

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${pinDistance}`,
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (!dots || !dots.length) return;
        const idx = Math.min(n - 1, Math.floor(self.progress * n));
        dots.forEach((dot, i) => dot.classList.toggle('is-on', i <= idx));
      },
    },
  });

  const stepWidth = 1 / n;

  steps.forEach((step, i) => {
    const { el, words, isFinale } = step;
    const enter = i * stepWidth + 0.02;

    tl.fromTo(el, { autoAlpha: 0, yPercent: 7 }, { autoAlpha: 1, yPercent: 0, duration: 0.16 }, enter)
      .fromTo(words, { yPercent: 112 }, { yPercent: 0, duration: 0.3, stagger: 0.035, ease: 'power3.out' }, enter);

    if (!isFinale) {
      tl.to(el, { autoAlpha: 0, yPercent: -8, duration: 0.16, ease: 'power2.in' }, i * stepWidth + 0.72);
    }
  });

  // Wind down: let the whole stage sink and fade as the pin releases.
  tl.to(stage, { autoAlpha: 0.25, yPercent: -6, duration: 0.07 }, 0.94);

  return tl;
}

export { ScrollTrigger };