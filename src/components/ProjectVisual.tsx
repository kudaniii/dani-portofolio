import type { Project } from '../data/projects';

interface ProjectVisualProps {
  preview: Project['preview'];
  className?: string;
}

/**
 * CSS-built preview composition for a project — decorative only
 * (aria-hidden by the parent). Swap with real screenshots later via
 * the `preview` data field without touching layout.
 */
export default function ProjectVisual({ preview, className = '' }: ProjectVisualProps) {
  return (
    <div aria-hidden="true" className={`h-full w-full ${className}`}>
      {preview === 'dashboard' && <DashboardMock />}
      {preview === 'mobile' && <MobileMock />}
      {preview === 'terminal' && <TerminalMock />}
    </div>
  );
}

function DashboardMock() {
  return (
    <div className="flex h-full w-full bg-[#0d0c15]">
      <div className="flex h-full w-[22%] flex-col gap-2 border-r border-white/5 p-3 pt-5">
        <div className="mb-3 h-2 w-2 rounded-full bg-violet shadow-[0_0_10px_2px_rgba(139,92,246,0.7)]" />
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className={`h-1.5 rounded-full ${i === 0 ? 'w-3/4 bg-violet/50' : 'w-1/2 bg-white/10'}`} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
        <div className="flex items-center justify-between">
          <div className="h-2 w-16 rounded-full bg-white/15" />
          <div className="flex gap-1.5">
            <div className="h-4 w-10 rounded-md bg-white/10" />
            <div className="h-4 w-10 rounded-md bg-violet/50" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-1.5 rounded-lg border border-white/5 bg-white/[0.03] p-2.5">
              <div className="h-1 w-8 rounded-full bg-white/10" />
              <div className="h-2.5 w-10 rounded-full bg-violet/60" />
              <div className="mt-1 h-1 w-12 rounded-full bg-white/5" />
            </div>
          ))}
        </div>
        <div className="flex flex-1 gap-2">
          <div className="flex flex-1 flex-col justify-end gap-1.5 rounded-lg border border-white/5 bg-white/[0.03] p-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-1 w-3/4 rounded-full bg-white/10" />
            ))}
            <div className="h-3 w-1/2 rounded-full bg-violet/40" />
          </div>
          <div className="flex w-[38%] flex-col items-end justify-end gap-1 rounded-lg border border-white/5 bg-white/[0.03] p-3">
            {[10, 14, 9, 18].map((h, i) => (
              <div
                key={i}
                className="w-full rounded-sm bg-gradient-to-t from-violet/70 to-lavender/70"
                style={{ height: `${h * 5}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileMock() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(150deg,#12101d,#0b0a12)]">
      <div className="relative h-[88%] w-[34%] min-w-[7.5rem] rounded-[1.6rem] border border-white/15 bg-[#0f0e18] shadow-[0_24px_60px_-16px_rgba(139,92,246,0.35)]">
        <div className="absolute left-1/2 top-2 h-1 w-8 -translate-x-1/2 rounded-full bg-white/20" />
        <div className="flex flex-col gap-2.5 p-3.5 pt-7">
          <div className="h-1.5 w-12 rounded-full bg-violet/60" />
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.04] p-2.5"
            >
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-violet/50">
                <div className="h-2 w-2 rounded-full bg-lavender/80" />
              </div>
              <div className="flex-1">
                <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
                <div className="mt-1.5 h-1 w-1/2 rounded-full bg-white/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TerminalMock() {
  return (
    <div className="flex h-full w-full flex-col bg-[#0a0910]">
      <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-violet/70" />
        <span className="ml-3 h-1.5 w-20 rounded-full bg-white/10" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4 font-body text-[0.6rem] md:text-[0.65rem]">
        <p className="text-mist">
          <span className="text-violet">$</span> dani-ai --init
        </p>
        <p className="text-fog/70">
          listening... <span className="text-lavender">voice input detected</span>
        </p>
        <div className="flex h-8 items-end gap-[3px] py-0.5">
          {[8, 14, 6, 18, 12, 20, 9, 15, 22, 11, 17, 7, 13, 19, 10, 16, 8, 14, 6, 12].map((h, i) => (
            <span
              key={i}
              className="w-[3px] rounded-full bg-gradient-to-t from-violet/80 to-lavender/80"
              style={{ height: `${h * 3}px` }}
            />
          ))}
        </div>
        <p className="text-mist">
          <span className="text-lavender">→</span> dispatch automation task…
        </p>
        <p className="text-mist">
          <span className="text-violet">$</span> <span className="animate-pulse text-fog/60">▊</span>
        </p>
      </div>
    </div>
  );
}