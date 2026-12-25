import { useLayoutEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Code } from 'lucide-react';
import { motion } from 'framer-motion';
import { gsap } from '../lib/gsap';
import { splitWords, scrollParallax } from '../animations/parallax';
import { projects } from '../data/projects';
import ProjectVisual from '../components/ProjectVisual';
import { useReducedMotion } from '../hooks/useReducedMotion';

const EASE = [0.22, 1, 0.36, 1] as const;

function Block({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div data-d-block className="grid gap-3 md:grid-cols-[10rem_1fr] md:gap-10">
      <p className="flex items-center gap-3 text-[0.62rem] uppercase tracking-[0.35em] text-mist">
        <span className="font-display text-violet">{index}</span>
        {title}
      </p>
      <div className="text-sm leading-relaxed text-fog/85 md:text-base">{children}</div>
    </div>
  );
}

/**
 * Project case study. Reusable template driven entirely by `data/projects.ts`:
 * sections with empty fields are omitted, so nothing invented gets shown.
 * Cinematic hero with masked title reveal + scroll-triggered block reveals.
 */
export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const idx = projects.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? projects[idx] : null;
  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];

  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const root = rootRef.current;
    const title = titleRef.current;
    if (!root || !title || reduced) return;

    const ctx = gsap.context(() => {
      const words = splitWords(title);
      gsap.fromTo(
        words,
        { yPercent: 115 },
        { yPercent: 0, duration: 0.9, stagger: 0.06, ease: 'power3.out' },
      );

      gsap.fromTo(
        '[data-d-hero-fade]',
        { autoAlpha: 0, y: 26 },
        { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out', delay: 0.2 },
      );

      gsap.fromTo(
        '[data-d-block]',
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-d-content]', start: 'top 78%' },
        },
      );

      scrollParallax('[data-d-word]', { y: -80, trigger: root, start: 'top bottom', end: 'bottom top' });
    }, root);

    return () => ctx.revert();
  }, [reduced, slug]);

  if (!project) {
    return (
      <main className="flex min-h-svh items-center justify-center px-6" ref={rootRef}>
        <div className="text-center">
          <h1 className="font-display text-3xl md:text-5xl">Project not found.</h1>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 font-display text-sm text-lavender underline-offset-4 hover:underline"
          >
            <ArrowLeft size={16} /> Back to home
          </Link>
        </div>
      </main>
    );
  }

  const cs = project.caseStudy;
  const blocks = [
    { key: 'PROBLEM', title: 'Problem', node: cs?.problem ? <p>{cs.problem}</p> : null },
    {
      key: 'OBJECTIVES',
      title: 'Objectives',
      node: cs?.objectives?.length ? (
        <ul className="list-disc space-y-2 pl-4 marker:text-violet">
          {cs.objectives.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      ) : null,
    },
    { key: 'SOLUTION', title: 'Solution', node: cs?.solution ? <p>{cs.solution}</p> : null },
    {
      key: 'FEATURES',
      title: 'Features',
      node: cs?.features?.length ? (
        <ul className="space-y-2.5">
          {cs.features.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-violet shadow-[0_0_8px_1px_rgba(139,92,246,0.6)]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      ) : null,
    },
    {
      key: 'PROCESS',
      title: 'Process',
      node: cs?.process?.length ? (
        <ol className="space-y-3">
          {cs.process.map((step, i) => (
            <li key={step} className="flex items-start gap-4">
              <span className="font-display text-xs tabular-nums text-violet">{String(i + 1).padStart(2, '0')}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      ) : null,
    },
  ].filter((b) => b.node !== null);

  return (
    <main ref={rootRef} className="relative overflow-hidden bg-void">
      {/* Backdrop word */}
      <div
        data-d-word
        aria-hidden="true"
        className="text-outline pointer-events-none absolute inset-x-0 top-20 flex justify-center font-display text-[clamp(4rem,13vw,11rem)] font-bold uppercase leading-none tracking-tight"
      >
        {project.slug}
      </div>

      {/* 01 — Cinematic hero */}
      <header className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-10 pt-32 md:px-10 md:pt-44">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.4em] text-mist"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_10px_2px_rgba(139,92,246,0.7)]" aria-hidden="true" />
          {project.category}
        </motion.p>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <h1
            ref={titleRef}
            aria-label={project.title}
            className="font-display text-[clamp(2.8rem,9vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.03em] text-fog"
          >
            {project.title}
            <span className="text-lavender">.</span>
          </h1>

          <div data-d-hero-fade className="flex items-center gap-3">
            {project.status && (
              <span className="rounded-full border border-violet/40 bg-violet/10 px-4 py-1.5 text-[0.6rem] uppercase tracking-[0.3em] text-lavender">
                {project.status}
              </span>
            )}
          </div>
        </div>

        <div data-d-hero-fade className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-base leading-relaxed text-mist md:text-lg">{project.description}</p>
          <ul className="flex max-w-md flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/10 px-3.5 py-1.5 text-[0.6rem] uppercase tracking-[0.16em] text-mist"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div data-d-hero-fade className="mt-9 flex flex-wrap items-center gap-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic inline-flex items-center gap-2.5 rounded-full bg-violet px-7 py-3.5 font-display text-sm font-medium text-[#0b0716] transition-colors hover:bg-orchid"
            >
              <Code size={16} strokeWidth={2} /> View Source
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic inline-flex items-center gap-2.5 rounded-full border border-line px-7 py-3.5 font-display text-sm font-medium text-fog transition-colors hover:border-violet/60 hover:text-lavender"
            >
              <ExternalLink size={16} strokeWidth={2} /> Live Demo
            </a>
          )}
        </div>
      </header>

      {/* 02 — Visual preview */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-abyss shadow-[0_40px_120px_-40px_rgba(139,92,246,0.25)]"
        >
          <div className="aspect-[16/9] w-full md:aspect-[21/10]">
            <ProjectVisual preview={project.preview} />
          </div>
        </motion.div>
      </div>

      {/* 03+ — Case study blocks */}
      {blocks.length > 0 && (
        <section
          data-d-content
          aria-label="Case study details"
          className="relative z-10 mx-auto w-full max-w-6xl space-y-14 px-6 py-20 md:space-y-20 md:px-10 md:py-28"
        >
          {blocks.map((b) => (
            <Block key={b.key} index={b.key} title={b.title}>
              {b.node}
            </Block>
          ))}
        </section>
      )}

      {!blocks.length && (
        <p className="relative z-10 mx-auto w-full max-w-3xl px-6 py-16 text-center text-sm leading-relaxed text-mist md:px-10">
          The full case study for this project is being documented. The spaces are reserved — check back soon.
        </p>
      )}

      {/* 05 — Prev / next navigation */}
      <nav aria-label="Project navigation" className="relative z-10 border-t border-white/10">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-2 divide-x divide-white/10 px-6 md:px-10">
          <Link
            to={`/projects/${prev.slug}`}
            className="group flex flex-col gap-2 py-9 pr-4 transition-colors hover:text-lavender md:py-12"
          >
            <span className="flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.3em] text-mist transition-colors group-hover:text-lavender">
              <ArrowLeft size={13} className="transition-transform duration-300 group-hover:-translate-x-1" />
              Previous
            </span>
            <span className="font-display text-xl font-medium text-fog transition-colors group-hover:text-lavender md:text-3xl">
              {prev.title}
              <span className="text-lavender">.</span>
            </span>
          </Link>
          <Link
            to={`/projects/${next.slug}`}
            className="group flex flex-col items-end gap-2 py-9 pl-4 text-right transition-colors hover:text-lavender md:py-12"
          >
            <span className="flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.3em] text-mist transition-colors group-hover:text-lavender">
              Next
              <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="font-display text-xl font-medium text-fog transition-colors group-hover:text-lavender md:text-3xl">
              {next.title}
              <span className="text-lavender">.</span>
            </span>
          </Link>
        </div>
      </nav>
    </main>
  );
}