import { useEffect, useRef } from 'react';
import { X, Github, ExternalLink } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prev = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prev?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-70 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`cs-title-${project.id}`}
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-slide-reveal relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[26px] border-[3px] border-black bg-white shadow-[10px_10px_0_#000]">
        {/* Black editorial header */}
        <div className="flex items-start justify-between gap-4 bg-black px-6 py-5 text-white sm:px-8">
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span
                className="font-heavy text-lg tracking-wide"
                style={{ color: project.badgeHex }}
              >
                {project.code}
              </span>
              <span className="font-mono text-xs text-white/70">
                // 0{project.order} CASE STUDY
              </span>
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded border border-white/30 px-2 py-0.5 font-mono text-[10px] uppercase text-white"
                >
                  {cat}
                </span>
              ))}
            </div>
            <h2
              id={`cs-title-${project.id}`}
              className="font-condensed text-4xl leading-none font-extrabold uppercase tracking-tight sm:text-5xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-white bg-black text-white transition hover:bg-white hover:text-black"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          <ProjectVisual
            project={project}
            className="mb-6 aspect-[14/10] w-full rounded-2xl border-2 border-black"
          />

          <p className="text-base leading-relaxed font-medium text-black">
            {project.summary}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border-2 border-black p-4" style={{ backgroundColor: project.tintRgba }}>
              <p className="font-condensed text-sm font-bold uppercase tracking-[0.14em] text-black/75">
                Problem
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-black">
                {project.problem}
              </p>
            </div>
            <div className="rounded-2xl border-2 border-black bg-neutral-100 p-4">
              <p className="font-condensed text-sm font-bold uppercase tracking-[0.14em] text-black/75">
                My Role
              </p>
              {project.roleIsPlaceholder ? (
                <p className="mt-2 text-sm text-black">
                  <span className="placeholder-pill">{project.role}</span>
                  <span className="mt-2 block text-xs text-black/70">
                    Update in <code className="font-mono font-semibold">src/data/portfolio.ts</code>.
                  </span>
                </p>
              ) : (
                <p className="mt-1.5 text-sm leading-relaxed text-black">{project.role}</p>
              )}
            </div>
          </div>

          <div className="mt-6">
            <p className="font-condensed text-sm font-bold uppercase tracking-[0.14em] text-black/70">
              Key Highlights
            </p>
            <ul className="mt-2 space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-black">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 border border-black"
                    style={{ backgroundColor: project.badgeHex }}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t-2 border-black pt-4">
            <p className="mb-2.5 font-condensed text-sm font-bold uppercase tracking-[0.14em] text-black/70">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded border-2 border-black bg-white px-2.5 py-1 font-mono text-xs font-semibold text-black"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer links */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-black bg-neutral-100 px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-white px-4 py-2 font-condensed text-lg font-bold uppercase tracking-wide text-black shadow-[3px_3px_0_#000] transition hover:-translate-y-0.5"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub Repo
            </a>

            {project.liveUrl && !project.liveIsPlaceholder && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-black px-4 py-2 font-condensed text-lg font-bold uppercase tracking-wide text-white shadow-[3px_3px_0_rgba(0,0,0,0.3)] transition hover:-translate-y-0.5"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Live Site
              </a>
            )}

            {project.liveIsPlaceholder && (
              <span className="placeholder-pill">Live: {project.liveUrl}</span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer font-condensed text-lg font-bold uppercase tracking-wider text-black underline underline-offset-4"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
