import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

interface CricketStadiumStageProps {
  goldMode: boolean;
  children: ReactNode;
}

/**
 * Scroll-driven Night-Match Cricket Stadium stage.
 * - Outer section provides a smooth scroll runway (~175vh).
 * - Inner viewport stage stays sticky right beneath the header.
 * - Scrolling DOWN bowls & spins the 3D stitched leather cricket ball down the
 *   22-yard pitch, zooms the floodlit stadium subtly forward, and reveals the
 *   white ABOUT jumbotron card.
 * - Scrolling UP rewinds the ball back up the pitch into the SKILLS section.
 */
export function CricketStadiumStage({ goldMode, children }: CricketStadiumStageProps) {
  const trackRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0); // 0 = top (Skills side), 1 = fully bowled (About revealed)
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [isDraggingBall, setIsDraggingBall] = useState(false);
  const dragStartRef = useRef<{ y: number; startScroll: number }>({ y: 0, startScroll: 0 });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const computeProgress = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const stickyOffset = 84;
      const scrollable = Math.max(el.offsetHeight - window.innerHeight + stickyOffset, 1);
      const raw = (stickyOffset - rect.top) / scrollable;
      const clamped = Math.min(Math.max(raw, 0), 1);
      setProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeProgress);
    };

    computeProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: px * 16, y: py * 8 });
  };

  const resetMove = () => setParallax({ x: 0, y: 0 });

  const scrollToStageProgress = (target: number) => {
    const el = trackRef.current;
    if (!el) return;
    const stickyOffset = 84;
    const scrollable = Math.max(el.offsetHeight - window.innerHeight + stickyOffset, 1);
    const elTop = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: elTop - stickyOffset + scrollable * target,
      behavior: 'smooth',
    });
  };

  const handleBallPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDraggingBall(true);
    dragStartRef.current = { y: e.clientY, startScroll: window.scrollY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleBallPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingBall) return;
    const dy = e.clientY - dragStartRef.current.y;
    window.scrollTo({ top: dragStartRef.current.startScroll + dy * 2.2 });
  };

  const handleBallPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDraggingBall(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Smooth easing helper
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
  const ballPhase = easeOutCubic(Math.min(progress / 0.72, 1));
  const cardPhase = easeOutCubic(Math.min(Math.max((progress - 0.16) / 0.58, 0), 1));

  // Ball physical transform: bowls downward/forward from horizon into center frame
  const ballScale = 0.62 + ballPhase * 0.42; // 0.62 -> 1.04
  const ballTranslateY = (1 - ballPhase) * 90;
  const ballRotate = progress * 540; // spins smoothly forward on scroll down, rewinds on scroll up
  const stadiumZoom = 1 + progress * 0.08;

  // Card reveal: slides up & settles crisply into full focus as the ball bowls down
  const cardTranslateY = (1 - cardPhase) * 145;
  const cardOpacity = 0.08 + cardPhase * 0.92;
  const cardScale = 0.92 + cardPhase * 0.08;

  // Colors matching Cobalt & Gold Mode
  const ballPrimary = goldMode ? '#FFAE00' : '#D91E2A';
  const ballDark = goldMode ? '#7C4200' : '#5E080E';
  const ballHighlight = goldMode ? '#FFF3A1' : '#FF7B84';
  const seamColor = goldMode ? '#1A0E00' : '#FFFFFF';
  const grassA = goldMode ? '#2B1F00' : '#0F6B36';
  const grassB = goldMode ? '#3B2B00' : '#15803D';
  const pitchA = goldMode ? '#523C08' : '#C7A974';
  const pitchB = goldMode ? '#402E05' : '#B6945D';
  const lineCol = goldMode ? '#FFC400' : 'rgba(255,255,255,0.88)';
  const bowlA = goldMode ? '#140E00' : '#07123E';
  const bowlB = goldMode ? '#241900' : '#0D1E63';
  const beamCol = goldMode ? 'rgba(255, 196, 0, 0.24)' : 'rgba(130, 195, 255, 0.16)';
  const bailGlow = goldMode ? '#FFE066' : '#00E5FF';

  return (
    <section
      ref={trackRef}
      id="about"
      aria-labelledby="about-heading"
      onMouseMove={handleMove}
      onMouseLeave={resetMove}
      className="relative h-[175vh] scroll-mt-[84px]"
      style={{
        background: goldMode
          ? 'linear-gradient(180deg, #0D0900 0%, #1F1600 42%, #0B0800 100%)'
          : 'linear-gradient(180deg, #050D30 0%, #0A1B5C 42%, #040B26 100%)',
      }}
    >
      {/* Sticky Full-Viewport Stadium Stage */}
      <div className="sticky top-[84px] flex h-[calc(100vh-94px)] min-h-[600px] w-full flex-col justify-between overflow-hidden px-4 py-4 sm:px-8 sm:py-6">
        {/* Background Stadium SVG Layer with subtle scroll zoom + mouse parallax */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            transform: `scale(${stadiumZoom.toFixed(3)}) translate3d(${(-parallax.x * 0.45).toFixed(1)}px, ${(-parallax.y * 0.3).toFixed(1)}px, 0)`,
            transition: 'transform 160ms ease-out',
          }}
        >
          <svg
            viewBox="0 0 1440 960"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
          >
            <defs>
              <linearGradient id="st-beam-l" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={beamCol} />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
              <linearGradient id="st-beam-r" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={beamCol} />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
              <radialGradient id="st-horizon-glow" cx="50%" cy="38%" r="55%">
                <stop offset="0%" stopColor={goldMode ? '#FFB000' : '#2B47FF'} stopOpacity="0.42" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>

            <rect width="1440" height="960" fill="url(#st-horizon-glow)" />

            {/* Sweeping Tiered Stadium Bowl Ribs */}
            {[0, 1, 2, 3, 4].map((tier) => {
              const y = 300 - tier * 36;
              return (
                <path
                  key={tier}
                  d={`M-80 ${y + 90} Q720 ${y - 60} 1520 ${y + 90} L1520 ${y + 128} Q720 ${y - 22} -80 ${y + 128} Z`}
                  fill={tier % 2 === 0 ? bowlA : bowlB}
                  stroke={goldMode ? 'rgba(255,196,0,0.2)' : 'rgba(255,255,255,0.1)'}
                  strokeWidth="1.5"
                />
              );
            })}

            {/* Crowd dot lights */}
            {Array.from({ length: 58 }).map((_, i) => {
              const cx = 40 + ((i * 139) % 1360);
              const curveY = 230 + Math.pow((cx - 720) / 720, 2) * 110 + ((i * 29) % 72);
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={curveY}
                  r={i % 7 === 0 ? 2.6 : 1.5}
                  fill={i % 5 === 0 ? (goldMode ? '#FFE066' : '#00E5FF') : '#FFFFFF'}
                  fillOpacity={i % 7 === 0 ? 0.65 : 0.25}
                />
              );
            })}

            {/* Floodlight Towers */}
            {[
              { x: 118, dir: 1 },
              { x: 1322, dir: -1 },
            ].map((tower, idx) => (
              <g key={idx}>
                <line x1={tower.x} y1="54" x2={tower.x} y2="375" stroke="#000" strokeWidth="16" />
                <line x1={tower.x} y1="54" x2={tower.x} y2="375" stroke={goldMode ? '#4A3800' : '#1E347A'} strokeWidth="8" />
                <rect
                  x={tower.x - 46}
                  y="26"
                  width="92"
                  height="48"
                  rx="6"
                  fill="#000"
                  stroke={goldMode ? '#FFC400' : '#60A5FA'}
                  strokeWidth="2.5"
                />
                {[0, 1, 2, 3].map((lx) =>
                  [0, 1].map((ly) => (
                    <rect
                      key={`${lx}-${ly}`}
                      x={tower.x - 36 + lx * 19}
                      y={35 + ly * 16}
                      width="13"
                      height="10"
                      rx="2"
                      fill={goldMode ? '#FFF4B0' : '#E0F2FE'}
                    />
                  ))
                )}
                <polygon
                  points={`${tower.x - 40},74 ${tower.x + 40},74 ${720 + tower.dir * 260},790 ${720 - tower.dir * 420},790`}
                  fill={idx === 0 ? 'url(#st-beam-l)' : 'url(#st-beam-r)'}
                />
              </g>
            ))}

            {/* Giant Perspective Cricket Oval Outfield */}
            <ellipse cx="720" cy="720" rx="940" ry="345" fill={grassA} stroke="#000" strokeWidth="5" />

            {/* Radial mowing stripes */}
            {[-6, -4, -2, 0, 2, 4, 6].map((stripe) => (
              <polygon
                key={stripe}
                points={`${720 + stripe * 34},382 ${720 + (stripe + 1) * 34},382 ${720 + (stripe + 1) * 140},1080 ${720 + stripe * 140},1080`}
                fill={grassB}
                fillOpacity="0.62"
              />
            ))}

            {/* Boundary rope + 30-yard dashed circle */}
            <ellipse cx="720" cy="720" rx="820" ry="292" fill="none" stroke={lineCol} strokeWidth="3.5" />
            <ellipse cx="720" cy="710" rx="460" ry="158" fill="none" stroke={lineCol} strokeWidth="2.5" strokeDasharray="16 14" opacity="0.88" />

            {/* Central 22-yard pitch */}
            <polygon points="668,425 772,425 896,940 544,940" fill={pitchA} stroke="#000" strokeWidth="3" />
            <polygon points="676,425 764,425 876,940 564,940" fill={pitchB} opacity="0.45" />

            {/* Far & Near Creases (no duplicate background stumps!) */}
            <line x1="654" y1="454" x2="786" y2="454" stroke="#FFFFFF" strokeWidth="3" />
            <line x1="538" y1="862" x2="902" y2="862" stroke="#FFFFFF" strokeWidth="5" />
            <line x1="564" y1="896" x2="876" y2="896" stroke="#FFFFFF" strokeWidth="3" />
          </svg>
        </div>

        {/* Top HUD Strip: quick bidirectional Skills <-> About jump + live ball delivery progress meter */}
        <div className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between gap-3">
          <a
            href="#skills"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-white px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-black shadow-[3px_3px_0_#000] transition hover:-translate-y-0.5"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Skills
          </a>

          <div className="hidden items-center gap-2 rounded-full border-2 border-black bg-black/80 px-3.5 py-1 backdrop-blur-sm sm:flex">
            <span className="font-mono text-[10px] font-bold tracking-wider text-white/85">
              {progress < 0.45 ? '↑ SKILLS  //  ↓ BOWL FOR ABOUT' : 'ABOUT UNLOCKED  //  ↑ REWIND TO SKILLS'}
            </span>
            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full transition-[width] duration-75"
                style={{
                  width: `${Math.round(progress * 100)}%`,
                  backgroundColor: goldMode ? '#FFC400' : '#00E5FF',
                }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollToStageProgress(progress < 0.65 ? 1 : 0)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-black px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-black shadow-[3px_3px_0_#000] transition hover:-translate-y-0.5"
            style={{ backgroundColor: goldMode ? '#FFC400' : '#44F0F6' }}
          >
            {progress < 0.65 ? (
              <>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                Bowl About
              </>
            ) : (
              <>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                Rewind Ball
              </>
            )}
          </button>
        </div>

        {/* Interactive Scroll-Linked Cricket Ball + Flanking LED Stumps & Bat */}
        <div className="relative z-10 mx-auto my-auto flex flex-col items-center">
          <div
            className="flex flex-col items-center"
            style={{
              transform: `translate3d(${(parallax.x * 0.5).toFixed(1)}px, ${ballTranslateY.toFixed(1)}px, 0)`,
              transition: 'transform 120ms ease-out',
            }}
          >
            <div className="flex items-end justify-center gap-6 sm:gap-10">
              {/* Left LED Stumps */}
              <svg
                viewBox="0 0 80 120"
                className="hidden h-20 w-14 shrink-0 drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)] sm:block"
                aria-hidden="true"
                style={{ opacity: 0.45 + ballPhase * 0.55 }}
              >
                <rect x="14" y="20" width="11" height="96" rx="4" fill={goldMode ? '#FFE08A' : '#F3D6A1'} stroke="#000" strokeWidth="3" />
                <rect x="34" y="20" width="11" height="96" rx="4" fill={goldMode ? '#FFE08A' : '#F3D6A1'} stroke="#000" strokeWidth="3" />
                <rect x="54" y="20" width="11" height="96" rx="4" fill={goldMode ? '#FFE08A' : '#F3D6A1'} stroke="#000" strokeWidth="3" />
                <rect x="12" y="12" width="26" height="9" rx="4" fill={bailGlow} stroke="#000" strokeWidth="2.5" />
                <rect x="42" y="12" width="26" height="9" rx="4" fill={bailGlow} stroke="#000" strokeWidth="2.5" />
              </svg>

              {/* Draggable & Scroll-Spinning Stitched Cricket Ball */}
              <div
                onPointerDown={handleBallPointerDown}
                onPointerMove={handleBallPointerMove}
                onPointerUp={handleBallPointerUp}
                onPointerCancel={handleBallPointerUp}
                onClick={() => scrollToStageProgress(progress < 0.65 ? 1 : 0)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    scrollToStageProgress(progress < 0.65 ? 1 : 0);
                  }
                }}
                aria-label="Interactive cricket ball: drag or scroll down to reveal About, up to rewind to Skills"
                title="Scroll or drag the ball up/down"
                className="relative flex h-28 w-28 cursor-grab items-center justify-center active:cursor-grabbing sm:h-36 sm:w-36"
                style={{
                  transform: `scale(${ballScale.toFixed(3)})`,
                }}
              >
                {/* Glow Aura */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-8 rounded-full blur-2xl"
                  style={{
                    opacity: 0.55 + ballPhase * 0.45,
                    background: goldMode
                      ? 'radial-gradient(circle, rgba(255,196,0,0.72) 0%, rgba(255,102,0,0.28) 55%, transparent 75%)'
                      : 'radial-gradient(circle, rgba(255,40,60,0.5) 0%, rgba(43,71,255,0.3) 58%, transparent 75%)',
                  }}
                />

                {/* Golden Flames & Rising Sparks in Gold Mode */}
                {goldMode && (
                  <svg
                    viewBox="0 0 220 220"
                    className="cricket-flame pointer-events-none absolute -inset-6 h-[calc(100%+48px)] w-[calc(100%+48px)]"
                    aria-hidden="true"
                  >
                    <path
                      d="M110 8 C148 56 196 86 184 148 C176 186 146 206 110 206 C74 206 44 186 36 148 C24 86 72 56 110 8 Z"
                      fill="rgba(255, 136, 0, 0.36)"
                    />
                    <path
                      d="M110 24 C138 66 174 96 164 148 C158 176 136 194 110 194 C84 194 62 176 56 148 C46 96 82 66 110 24 Z"
                      fill="rgba(255, 214, 51, 0.45)"
                    />
                    <circle className="spark-dot" cx="56" cy="48" r="3.5" fill="#FFF3A1" />
                    <circle className="spark-dot" cx="164" cy="40" r="3" fill="#FFC400" style={{ animationDelay: '0.6s' }} />
                    <circle className="spark-dot" cx="92" cy="22" r="2.5" fill="#FFFFFF" style={{ animationDelay: '1.1s' }} />
                    <circle className="spark-dot" cx="142" cy="26" r="3" fill="#FFE066" style={{ animationDelay: '1.5s' }} />
                  </svg>
                )}

                {/* Spinning Leather Ball */}
                <svg
                  viewBox="0 0 200 200"
                  className="pointer-events-none relative z-10 h-full w-full drop-shadow-[0_16px_28px_rgba(0,0,0,0.65)]"
                  style={{ transform: `rotate(${ballRotate.toFixed(1)}deg)` }}
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="cb-sphere" cx="34%" cy="30%" r="68%">
                      <stop offset="0%" stopColor={ballHighlight} />
                      <stop offset="46%" stopColor={ballPrimary} />
                      <stop offset="100%" stopColor={ballDark} />
                    </radialGradient>
                    <clipPath id="cb-clip">
                      <circle cx="100" cy="100" r="84" />
                    </clipPath>
                  </defs>
                  <circle cx="100" cy="100" r="86" fill="#000" />
                  <circle cx="100" cy="100" r="83" fill="url(#cb-sphere)" />
                  <g clipPath="url(#cb-clip)" transform="rotate(-24 100 100)">
                    <rect x="88" y="4" width="24" height="192" fill="rgba(0,0,0,0.18)" />
                    <line x1="94" y1="6" x2="94" y2="194" stroke={seamColor} strokeWidth="3.5" strokeDasharray="8 6" />
                    <line x1="100" y1="6" x2="100" y2="194" stroke={seamColor} strokeWidth="2" opacity="0.65" />
                    <line x1="106" y1="6" x2="106" y2="194" stroke={seamColor} strokeWidth="3.5" strokeDasharray="8 6" />
                    <line x1="87" y1="6" x2="87" y2="194" stroke={seamColor} strokeWidth="2" strokeDasharray="5 7" opacity="0.8" />
                    <line x1="113" y1="6" x2="113" y2="194" stroke={seamColor} strokeWidth="2" strokeDasharray="5 7" opacity="0.8" />
                  </g>
                  <ellipse cx="68" cy="60" rx="22" ry="12" transform="rotate(-32 68 60)" fill="#FFFFFF" fillOpacity="0.34" />
                </svg>
              </div>

              {/* Right Cricket Bat */}
              <svg
                viewBox="0 0 80 120"
                className="hidden h-20 w-14 shrink-0 rotate-[18deg] drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)] sm:block"
                aria-hidden="true"
                style={{ opacity: 0.45 + ballPhase * 0.55 }}
              >
                <rect x="33" y="6" width="14" height="36" rx="5" fill="#111" stroke="#000" strokeWidth="3" />
                <line x1="33" y1="16" x2="47" y2="16" stroke={bailGlow} strokeWidth="2.5" />
                <line x1="33" y1="24" x2="47" y2="24" stroke={bailGlow} strokeWidth="2.5" />
                <line x1="33" y1="32" x2="47" y2="32" stroke={bailGlow} strokeWidth="2.5" />
                <rect x="20" y="38" width="40" height="74" rx="8" fill={goldMode ? '#FFE08A' : '#E5C48D'} stroke="#000" strokeWidth="3" />
                <line x1="40" y1="42" x2="40" y2="108" stroke="rgba(0,0,0,0.22)" strokeWidth="2.5" />
                <rect x="24" y="60" width="32" height="18" rx="3" fill={goldMode ? '#1A1200' : '#2B47FF'} stroke="#000" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {/* Foreground Jumbotron ABOUT Card sliding cleanly up on scroll */}
          <div
            className="relative z-20 mt-4 w-full max-w-4xl pb-6"
            style={{
              opacity: cardOpacity,
              transform: `translate3d(0, ${cardTranslateY.toFixed(1)}px, 0) scale(${cardScale.toFixed(3)})`,
              transition: 'opacity 100ms linear',
              pointerEvents: cardPhase > 0.35 ? 'auto' : 'none',
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
