import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';

/** Placeholder case-study shell — the full detail experience ships in a later phase. */
export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  return (
    <main className="flex min-h-svh items-center justify-center px-6">
      <div className="w-full max-w-2xl text-center">
        <p className="mb-4 text-[0.65rem] uppercase tracking-[0.4em] text-mist">Case Study</p>
        <h1 className="font-display text-4xl md:text-6xl">{project?.title ?? slug}</h1>
        {project && (
          <>
            <p className="mt-6 leading-relaxed text-mist">{project.description}</p>
            <p className="mt-4 text-[0.62rem] uppercase tracking-[0.3em] text-mist">{project.category}</p>
          </>
        )}
        <p className="mt-10 text-sm text-mist">The full case study lands in a later phase.</p>
        <Link
          to="/"
          className="mt-6 inline-block font-display text-sm text-lavender underline-offset-4 hover:underline"
        >
          ← Back to home
        </Link>
      </div>
    </main>
  );
}