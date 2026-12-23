import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { PROJECT_FILTERS, type ProjectCategory, type ProjectItem, type ThemeConfig } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface WorkShowcaseProps {
  projects: ProjectItem[];
  allProjectsCount: number;
  activeFilter: ProjectCategory;
  onFilterChange: (cat: ProjectCategory) => void;
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
  themeConfig: ThemeConfig;
}

/**
 * Awwwards-grade 3D stacked project showcase with:
 * - Physical peeking 3D deck cards behind the active project slab
 * - Live cursor-tracked 3D perspective tilt + holographic iridescent glare
 * - Real HTML5 Canvas electric pixel-matrix resolve burst on every slide switch
 * - Full keyboard navigation (Left/Right arrow keys) & animated project previews
 */
export function WorkShowcase({
  projects,
  activeFilter,
  onFilterChange,
  activeIndex,
  onSelectIndex,
  onOpenCaseStudy,
  themeConfig,
}: WorkShowcaseProps) {
  const safeIndex = activeIndex >= projects.length ? 0 : activeIndex;
  const activeProject = projects[safeIndex] ?? projects[0];
  const prevProject = projects.length > 1 ? projects[(safeIndex - 1 + projects.length) % projects.length] : null;
  const nextProject = projects.length > 1 ? projects[(safeIndex + 1) % projects.length] : null;

  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const [transitionKey, setTransitionKey] = useState(0);

  // Trigger a snappy 60fps HTML5 Canvas electric pixel-block dissolve every time the project changes
  useEffect(() => {
    setTransitionKey((k) => k + 1);
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = 480);
    const h = (canvas.height = 360);
    const cols = 16;
    const rows = 12;
    const cw = w / cols;
    const ch = h / rows;
    const accent = activeProject.badgeHex;
    const start = performance.now();
    const duration = 380;

    let rafId = 0;
    const seeds = Array.from({ length: cols * rows }, (_, i) => ((i * 73 + 19) % 100) / 100);

    const draw = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      ctx.clearRect(0, 0, w, h);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const threshold = seeds[r * cols + c] * 0.65;
          const cellLife = 1 - Math.max(0, (t - threshold) / 0.35);
          if (cellLife > 0) {
            ctx.fillStyle = cellLife > 0.7 ? accent : '#000000';
            ctx.globalAlpha = cellLife * 0.85;
            ctx.fillRect(c * cw, r * ch, cw + 0.5, ch + 0.5);
          }
        }
      }

      // Horizontal electric scan sweep bar
      const scanY = t * h;
      ctx.globalAlpha = Math.max(0, (1 - t) * 0.9);
      ctx.fillStyle = accent;
      ctx.fillRect(0, scanY - 3, w, 6);
      ctx.globalAlpha = 1;

      if (t < 1) {
        rafId = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [activeProject.id, activeProject.badgeHex]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7.5,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const goPrev = () => onSelectIndex((safeIndex - 1 + projects.length) % projects.length);
  const goNext = () => onSelectIndex((safeIndex + 1) % projects.length);

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (projects.length <= 1) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      onKeyDown={handleKeyDown}
      tabIndex={-1}
      className="relative overflow-hidden border-b border-black py-16 lg:py-24 focus:outline-none"
    >
      {/* Kinetic Swiss Outlined Background Marquee behind the 3D deck */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-0 left-0 overflow-hidden select-none"
      >
        <div className="work-bg-marquee flex w-max items-center gap-12">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="font-condensed text-[clamp(6.2rem,14vw,12.5rem)] leading-none font-extrabold uppercase tracking-tight"
              style={
                i % 2 === 0
                  ? { color: 'rgba(255,255,255,0.92)' }
                  : {
                      color: 'transparent',
                      WebkitTextStroke: '3px rgba(0,0,0,0.75)',
                    }
              }
            >
              WORK
            </span>
          ))}
        </div>
      </div>

      {/* Subtle floating crosshair Swiss markers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '6%', top: '28%' },
          { left: '93%', top: '34%' },
          { left: '12%', top: '76%' },
          { left: '89%', top: '78%' },
        ].map((pos, idx) => (
          <span
            key={idx}
            className="absolute font-mono text-2xl font-bold text-black/45"
            style={pos}
          >
            +
          </span>
        ))}
      </div>

      {/* Graphic rolling horizon landscape hills behind lower half */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[250px] w-full"
      >
        <path
          d="M0 150 Q320 60 660 155 T1440 120 L1440 320 L0 320 Z"
          fill={themeConfig.hillA}
          stroke="#000"
          strokeWidth="3"
        />
        <path
          d="M0 210 Q420 135 840 215 T1440 185 L1440 320 L0 320 Z"
          fill={themeConfig.hillB}
          stroke="#000"
          strokeWidth="3"
        />
        <path
          d="M0 265 Q520 225 1020 272 T1440 245 L1440 320 L0 320 Z"
          fill={themeConfig.hillC}
          stroke="#000"
          strokeWidth="3"
        />
      </svg>

      <h2 id="work-heading" className="sr-only">
        Selected Work — 5 Projects
      </h2>

      <div className="relative z-10 mx-auto max-w-[1260px] px-5 pt-16 sm:px-8 lg:pt-20">
        {/* Filter pills + interactive code strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {PROJECT_FILTERS.map((f) => {
              const active = activeFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => onFilterChange(f)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-full border-2 border-black px-4 py-1 font-condensed text-lg font-bold uppercase tracking-wide transition ${
                    active
                      ? 'bg-black text-white shadow-[3px_3px_0_rgba(255,255,255,0.65)]'
                      : 'bg-white text-black shadow-[3px_3px_0_#000] hover:-translate-y-0.5'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {projects.map((p, idx) => {
              const isCur = idx === safeIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-black px-3 py-1 font-mono text-[11px] font-bold transition ${
                    isCur
                      ? '-translate-y-0.5 bg-black text-white shadow-[3px_3px_0_rgba(255,255,255,0.5)]'
                      : 'bg-white/90 text-black shadow-[2px_2px_0_#000] hover:-translate-y-0.5'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full border border-black"
                    style={{ backgroundColor: p.badgeHex }}
                  />
                  0{p.order} {p.code}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Stacked Collectible Card Deck Stage */}
        <div
          className="relative mx-auto"
          style={{ perspective: '1600px' }}
        >
          {/* Peeking Left 3D Deck Card */}
          {prevProject && (
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Switch to previous project ${prevProject.title}`}
              className="hidden cursor-pointer overflow-hidden rounded-[26px] border-[3px] border-black bg-black text-left opacity-70 transition duration-300 hover:opacity-95 lg:absolute lg:top-8 lg:bottom-8 lg:-left-10 lg:z-0 lg:block lg:w-28"
              style={{
                backgroundColor: prevProject.tintRgba,
                transform: 'rotateY(18deg) translateZ(-90px)',
                boxShadow: '10px 14px 0 rgba(0,0,0,0.45)',
              }}
            >
              <div className="flex h-20 items-center justify-center bg-black px-2">
                <span className="font-heavy text-2xl text-white/90">{prevProject.code}</span>
              </div>
              <div className="flex h-full items-start justify-center pt-6">
                <span
                  className="font-condensed text-lg font-extrabold uppercase tracking-[0.2em] text-black"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  {prevProject.title}
                </span>
              </div>
            </button>
          )}

          {/* Peeking Right 3D Deck Card */}
          {nextProject && (
            <button
              type="button"
              onClick={goNext}
              aria-label={`Switch to next project ${nextProject.title}`}
              className="hidden cursor-pointer overflow-hidden rounded-[26px] border-[3px] border-black bg-black text-left opacity-70 transition duration-300 hover:opacity-95 lg:absolute lg:top-8 lg:bottom-8 lg:-right-10 lg:z-0 lg:block lg:w-28"
              style={{
                backgroundColor: nextProject.tintRgba,
                transform: 'rotateY(-18deg) translateZ(-90px)',
                boxShadow: '-10px 14px 0 rgba(0,0,0,0.45)',
              }}
            >
              <div className="flex h-20 items-center justify-center bg-black px-2">
                <span className="font-heavy text-2xl text-white/90">{nextProject.code}</span>
              </div>
              <div className="flex h-full items-start justify-center pt-6">
                <span
                  className="font-condensed text-lg font-extrabold uppercase tracking-[0.2em] text-black"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  {nextProject.title}
                </span>
              </div>
            </button>
          )}

          {/* Floating Semicircular Black Arrow Triggers */}
          {projects.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="hidden cursor-pointer items-center justify-center rounded-full border-[3px] border-black bg-black text-white shadow-[4px_4px_0_rgba(255,255,255,0.45)] transition hover:scale-105 hover:bg-white hover:text-black lg:absolute lg:top-1/2 lg:-left-16 lg:z-30 lg:flex lg:h-14 lg:w-14 lg:-translate-y-1/2"
              >
                <ArrowLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="hidden cursor-pointer items-center justify-center rounded-full border-[3px] border-black bg-black text-white shadow-[4px_4px_0_rgba(255,255,255,0.45)] transition hover:scale-105 hover:bg-white hover:text-black lg:absolute lg:top-1/2 lg:-right-16 lg:z-30 lg:flex lg:h-14 lg:w-14 lg:-translate-y-1/2"
              >
                <ArrowRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </>
          )}

          {/* ACTIVE 3D TILT + HOLOGRAPHIC GLARE SLAB */}
          <div
            ref={cardRef}
            onMouseMove={handleMove}
            onMouseLeave={resetTilt}
            style={{
              transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transition: tilt.active ? 'transform 90ms ease-out' : 'transform 380ms cubic-bezier(0.22,1,0.36,1)',
              transformStyle: 'preserve-3d',
            }}
            className="relative z-20 will-change-transform"
          >
            {/* Dynamic outer shadow that shifts opposite to the 3D tilt */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[28px] bg-black"
              style={{
                transform: `translate3d(${(12 - tilt.ry * 1.4).toFixed(1)}px, ${(12 + tilt.rx * 1.4).toFixed(1)}px, -25px)`,
                transition: tilt.active ? 'transform 90ms ease-out' : 'transform 380ms ease-out',
              }}
            />

            <article
              key={`${activeProject.id}-${transitionKey}`}
              className="relative grid overflow-hidden rounded-[26px] border-[3px] border-black bg-black lg:grid-cols-[0.95fr_1.05fr]"
            >
              {/* Cursor-tracked Iridescent Holographic Foil Glare */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-200"
                style={{
                  opacity: tilt.active ? 1 : 0,
                  background: `radial-gradient(520px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), ${activeProject.badgeHex}22 36%, transparent 68%)`,
                  mixBlendMode: 'screen',
                }}
              />

              {/* LEFT INFO PANEL */}
              <div
                className="relative flex flex-col justify-between backdrop-blur-md"
                style={{ backgroundColor: activeProject.tintRgba }}
              >
                {/* Solid black top header with giant white code + live pulse status */}
                <div className="flex items-center justify-between bg-black px-6 py-5 sm:px-8">
                  <div className="flex items-baseline gap-3">
                    <span className="font-heavy text-[clamp(3.6rem,6vw,5.4rem)] leading-none tracking-tight text-white">
                      {activeProject.code}
                    </span>
                    <Sparkles
                      className="h-5 w-5"
                      style={{ color: activeProject.badgeHex }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span
                      className="rounded border-2 px-2.5 py-0.5 font-mono text-xs font-bold uppercase"
                      style={{
                        borderColor: activeProject.badgeHex,
                        color: activeProject.badgeHex,
                      }}
                    >
                      0{activeProject.order} / 05
                    </span>
                    <span className="font-mono text-[10px] text-white/60">
                      {activeProject.categories.join(' · ')}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-black/75">
                      Project
                    </p>
                    <h3 className="font-condensed text-[clamp(2.4rem,4vw,3.3rem)] leading-[0.94] font-extrabold uppercase tracking-tight text-black">
                      {activeProject.title}
                    </h3>

                    {/* Hairline rule with downward black triangles above tech tags */}
                    <div className="my-4">
                      <div className="flex flex-wrap gap-6 px-2">
                        <span className="pin-tri-down" aria-hidden="true" />
                        <span className="pin-tri-down" aria-hidden="true" />
                        <span className="pin-tri-down" aria-hidden="true" />
                        <span className="pin-tri-down hidden sm:block" aria-hidden="true" />
                      </div>
                      <div className="h-[1.5px] w-full bg-black" />
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {activeProject.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded border border-black bg-white/85 px-2 py-0.5 font-mono text-[11px] font-semibold text-black"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed font-medium text-black">
                      {activeProject.summary}
                    </p>

                    <div className="mt-4 space-y-1.5 rounded-xl border border-black/35 bg-white/45 p-3 text-xs text-black/95">
                      <p>
                        <strong className="font-condensed text-sm uppercase tracking-wider">Problem: </strong>
                        {activeProject.problem}
                      </p>
                      <p className="flex flex-wrap items-center gap-1.5">
                        <strong className="font-condensed text-sm uppercase tracking-wider">My Role:</strong>
                        {activeProject.roleIsPlaceholder ? (
                          <span className="placeholder-pill">{activeProject.role}</span>
                        ) : (
                          <span>{activeProject.role}</span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Bottom action row + counter */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-black pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(activeProject)}
                        className="inline-flex cursor-pointer items-center overflow-hidden rounded border-2 border-black bg-white font-condensed text-lg font-extrabold uppercase tracking-wide text-black shadow-[3px_3px_0_#000] transition hover:-translate-y-0.5 hover:bg-black hover:text-white"
                      >
                        <span className="flex h-9 w-9 items-center justify-center border-r-2 border-black">
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="px-3.5">View Work</span>
                      </button>

                      <a
                        href={activeProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 rounded border-2 border-black bg-black px-3 font-mono text-xs font-semibold text-white shadow-[3px_3px_0_rgba(0,0,0,0.28)] transition hover:-translate-y-0.5"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        Repo
                      </a>

                      {activeProject.liveUrl && !activeProject.liveIsPlaceholder && (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 items-center gap-1 rounded border-2 border-black bg-white px-3 font-mono text-xs font-semibold text-black shadow-[3px_3px_0_#000] transition hover:-translate-y-0.5"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Live
                        </a>
                      )}

                      {activeProject.liveIsPlaceholder && (
                        <span className="placeholder-pill">Live: {activeProject.liveUrl}</span>
                      )}
                    </div>

                    <span className="font-heavy text-2xl text-black">
                      {safeIndex + 1}/{projects.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* RIGHT LIVE ANIMATED MEDIA PANEL + Canvas Pixel-Matrix Dissolve */}
              <button
                type="button"
                onClick={() => onOpenCaseStudy(activeProject)}
                aria-label={`Open case study for ${activeProject.title}`}
                className="group relative block h-full min-h-[310px] w-full cursor-pointer overflow-hidden border-t-[3px] border-black bg-[#06080d] text-left lg:border-t-0 lg:border-l-[3px]"
              >
                <ProjectVisual
                  project={activeProject}
                  className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {/* Live HTML5 Canvas pixel-matrix resolve overlay on slide switch */}
                <canvas
                  ref={canvasRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                />
                {/* Subtle click cue badge */}
                <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  <span
                    aria-hidden="true"
                    className="live-dot h-2 w-2 rounded-full"
                    style={{ backgroundColor: activeProject.badgeHex }}
                  />
                  Interactive Preview · Click Case Study
                </span>
              </button>
            </article>
          </div>

          {/* Mobile Prev / Next controls + bottom keyboard hint */}
          <div className="mt-6 flex flex-col items-center gap-3">
            {projects.length > 1 && (
              <div className="flex justify-center gap-4 lg:hidden">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border-2 border-black bg-black px-5 py-2 font-condensed text-lg font-bold uppercase text-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Prev
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border-2 border-black bg-black px-5 py-2 font-condensed text-lg font-bold uppercase text-white"
                >
                  Next <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Animated Deck Progress Dots */}
            <div className="flex items-center gap-2 rounded-full border-2 border-black bg-black/85 px-4 py-1.5 backdrop-blur-sm">
              {projects.map((p, idx) => {
                const isCur = idx === safeIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    aria-label={`Jump to ${p.title}`}
                    className="h-2.5 cursor-pointer rounded-full transition-all duration-300"
                    style={{
                      width: isCur ? '28px' : '10px',
                      backgroundColor: isCur ? p.badgeHex : 'rgba(255,255,255,0.3)',
                    }}
                  />
                );
              })}
              <span className="ml-2 hidden font-mono text-[10px] text-white/60 sm:inline">
                ← / → KEYS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
