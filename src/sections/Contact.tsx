import { useLayoutEffect, useRef } from 'react';
import { Briefcase, Camera, Code, Mail } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { splitWords, scrollParallax } from '../animations/parallax';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from '../components/MagneticButton';

const LINKS = [
  { label: 'Email', href: `mailto:${profile.contact.email}`, icon: Mail },
  { label: 'GitHub', href: profile.contact.github, icon: Code },
  { label: 'LinkedIn', href: profile.contact.linkedin, icon: Briefcase },
  { label: 'Instagram', href: profile.contact.instagram, icon: Camera },
];

// Stable per build — avoid calling Date during render (react-purity).
const CURRENT_YEAR = new Date().getFullYear();

/**
 * Contact — cinematic closing: huge masked headline, magnetic CTAs, purple
 * hover lighting, parallax accents. Footer rides along underneath.
 */
export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading || reduced) return;

    const ctx = gsap.context(() => {
      const words = splitWords(heading);
      gsap.fromTo(
        words,
        { yPercent: 115 },
        { yPercent: 0, duration: 0.9, stagger: 0.04, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 74%' } },
      );
      gsap.fromTo(
        '[data-c-fade]',
        { autoAlpha: 0, y: 26 },
        { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 68%' } },
      );
      scrollParallax('[data-c-orb]', { y: 120, trigger: section, start: 'top bottom', end: 'bottom top' });
      scrollParallax('[data-c-word]', { y: -90, trigger: section, start: 'top bottom', end: 'bottom top' });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="contact" ref={sectionRef} className="relative overflow-hidden bg-void pb-0 pt-28 md:pt-40">
      {/* Backdrop accents */}
      <div data-c-orb className="absolute left-1/2 top-24 h-[34rem] w-[34rem] -translate-x-1/2" aria-hidden="true">
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_50%_35%,rgba(139,92,246,0.16),rgba(17,16,25,0)_70%)]" />
      </div>
      <div
        data-c-word
        aria-hidden="true"
        className="text-outline pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[clamp(4rem,13vw,11rem)] font-bold uppercase leading-none tracking-tight"
      >
        Contact
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 md:px-10">
        <p data-c-fade className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.4em] text-mist">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_10px_2px_rgba(139,92,246,0.7)]" aria-hidden="true" />
          {profile.contact.kicker}
        </p>

        <h2
          ref={headingRef}
          aria-label={profile.contact.headline}
          className="mt-8 max-w-4xl text-center font-display text-[clamp(1.9rem,5.6vw,4.2rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-fog"
        >
          {profile.contact.headline}
        </h2>

        <p data-c-fade className="mt-7 max-w-xl text-center text-sm leading-relaxed text-mist md:text-base">
          {profile.contact.support}
        </p>

        <div data-c-fade className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            label="Start a Conversation"
            icon={<Mail size={17} strokeWidth={2} />}
            onClick={() => {
              window.location.href = `mailto:${profile.contact.email}`;
            }}
          />
          <MagneticButton
            label="See GitHub"
            variant="ghost"
            icon={<Code size={17} strokeWidth={2} />}
            onClick={() => {
              window.open(profile.contact.github, '_blank', 'noopener,noreferrer');
            }}
          />
        </div>

        {/* Secondary links */}
        <ul data-c-fade className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {LINKS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={`${label} — ${href}`}
                className="group flex items-center gap-2.5 text-[0.68rem] uppercase tracking-[0.26em] text-mist transition-colors duration-300 hover:text-lavender"
              >
                <Icon
                  size={15}
                  strokeWidth={2}
                  className="text-violet/70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-lavender"
                />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-24 border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 py-9 md:flex-row md:px-10">
          <p className="font-display text-lg font-bold tracking-[0.08em] text-fog">
            {profile.wordmark}
            <span className="text-lavender">.</span>
          </p>
          <p className="text-[0.6rem] uppercase tracking-[0.4em] text-mist">
            {profile.wordmark} — {profile.tagline}
          </p>
          <p className="text-[0.6rem] uppercase tracking-[0.24em] text-mist/60">© {CURRENT_YEAR} · Crafted with intent</p>
        </div>
      </footer>
    </section>
  );
}