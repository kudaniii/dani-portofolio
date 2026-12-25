import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';
import ProjectVisual from './ProjectVisual';

interface ProjectCardProps {
  project: Project;
  index: number;
}

/**
 * Clickable project card. The whole card is one accessible link to the case
 * study route. Preview visuals are CSS-built compositions (no invented
 * screenshots) — swap them for real images later via `preview` data.
 */
export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      aria-label={`${project.title} — ${project.category}`}
      className="group work-card relative flex w-[min(88vw,40rem)] flex-col outline-offset-4 md:w-[min(72vw,34rem)] lg:w-[min(52vw,38rem)] xl:w-[min(44vw,40rem)]"
    >
      {/* Preview */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-abyss">
        <div className="aspect-[16/10] w-full overflow-hidden">
          <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]">
            <ProjectVisual preview={project.preview} />
          </div>
        </div>

        {/* Purple ambient glow on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(139,92,246,0.24),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Top row: number + status */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-5 md:p-6">
          <span className="font-display text-sm tabular-nums tracking-[0.2em] text-fog/80">
            {String(index + 1).padStart(2, '0')}
          </span>
          {project.status && (
            <span className="rounded-full border border-violet/40 bg-void/60 px-3 py-1 text-[0.55rem] uppercase tracking-[0.3em] text-lavender backdrop-blur-sm">
              {project.status}
            </span>
          )}
        </div>

        {/* Arrow — slides right on hover */}
        <div className="pointer-events-none absolute bottom-5 right-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-void/50 text-fog backdrop-blur-md transition-all duration-500 group-hover:border-violet/70 group-hover:bg-violet group-hover:text-[#0b0716] md:bottom-6 md:right-6">
          <ArrowUpRight
            size={20}
            strokeWidth={2}
            className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
      </div>

      {/* Meta */}
      <div className="mt-6 flex flex-col gap-3">
        <p className="flex items-center gap-3 text-[0.6rem] font-medium uppercase tracking-[0.35em] text-mist">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />
          {project.category}
        </p>

        <h3 className="font-display text-3xl font-semibold tracking-[-0.01em] text-fog transition-colors duration-300 group-hover:text-lavender md:text-4xl">
          {project.title}
          <span className="text-lavender">.</span>
        </h3>

        <p className="max-w-lg text-sm leading-relaxed text-mist">{project.description}</p>

        <ul className="mt-1 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-white/10 px-3 py-1 text-[0.6rem] uppercase tracking-[0.18em] text-mist transition-colors duration-300 group-hover:border-violet/30 group-hover:text-fog/90"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}