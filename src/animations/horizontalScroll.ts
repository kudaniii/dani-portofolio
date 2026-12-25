import { gsap } from '../lib/gsap';

export interface HorizontalGalleryOptions {
  /** The element that gets pinned while the track translates. */
  section: HTMLElement;
  /** The horizontal flex track that moves left as the user scrolls. */
  track: HTMLElement;
  /** Cards inside the track — entrance stagger when the section arrives. */
  cards?: HTMLElement[];
  /** Fill element (scaleX reflects scroll progress). */
  progress?: HTMLElement | null;
  /** Active-index label, e.g. "01 / 03". */
  counter?: HTMLElement | null;
  /** Tail padding added after the track ends so the pin releases cleanly. */
  tail?: number;
}

/**
 * Pinned horizontal gallery: the section pins for `track scrollWidth - viewport`
 * worth of vertical scroll while the track translates 0 → -distance. Also wires
 * a progress fill and an active-project counter. Desktop only — call inside
 * gsap.matchMedia so mobile keeps native vertical cards.
 */
export function horizontalGallery(opts: HorizontalGalleryOptions) {
  const { section, track, cards = [], progress = null, counter = null, tail = 200 } = opts;

  const total = cards.length;
  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${distance() + tail}`,
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (progress) progress.style.transform = `scaleX(${self.progress})`;
        if (counter && total > 0) {
          const active = Math.min(total - 1, Math.round(self.progress * (total - 1)));
          counter.textContent = `${String(active + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
        }
      },
    },
  });

  tl.to(track, { x: () => -distance(), duration: 1 }, 0);

  // One-shot entrance: cards rise in as the section scrolls into view.
  if (cards.length) {
    gsap.fromTo(
      cards,
      { autoAlpha: 0, y: 56 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 70%', once: true },
      },
    );
  }

  return tl;
}