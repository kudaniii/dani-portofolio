import { gsap } from '../lib/gsap';

/**
 * Splits an element's text into masked word spans:
 *   <span class="word-mask"><span class="word-w">Word</span></span>
 * Each inner span is pre-hidden (translateY 115%) — animate `yPercent`
 * to 0 for a classic masked line/word reveal.
 * Screen-reader friendly: the readable text stays on the element (aria-label
 * is used by callers when the split alters the accessible name).
 */
export function splitWords(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? '';
  if (!text.trim()) return [];
  el.textContent = '';

  const spans: HTMLElement[] = [];
  text.split(/\s+/).forEach((word, i) => {
    if (i > 0) el.appendChild(document.createTextNode(' '));
    const mask = document.createElement('span');
    mask.className = 'word-mask';
    const inner = document.createElement('span');
    inner.className = 'word-w';
    inner.textContent = word;
    mask.appendChild(inner);
    el.appendChild(mask);
    spans.push(inner);
  });
  return spans;
}

export interface ScrollParallaxOptions {
  y?: number;
  x?: number;
  rotate?: number;
  trigger?: Element | string;
  start?: string;
  end?: string;
}

/**
 * Registers a scrub-based scroll parallax on the given targets. Moves each
 * target from -amount/2 to +amount/2 while its trigger crosses the viewport.
 * Returns nothing — call it inside a gsap.context so cleanup is automatic.
 */
export function scrollParallax(
  targets: Element | string | (Element | string)[],
  opts: ScrollParallaxOptions = {},
) {
  const list = Array.isArray(targets) ? targets : [targets];
  const { y = 0, x = 0, rotate = 0 } = opts;
  const trigger = opts.trigger ?? list[0] ?? undefined;
  if (!list.length || !trigger) return;

  gsap.fromTo(
    list,
    { y: -y / 2, x: -x / 2, rotate: -rotate / 2 },
    {
      y: y / 2,
      x: x / 2,
      rotate: rotate / 2,
      ease: 'none',
      scrollTrigger: {
        trigger,
        start: opts.start ?? 'top bottom',
        end: opts.end ?? 'bottom top',
        scrub: true,
      },
    },
  );
}