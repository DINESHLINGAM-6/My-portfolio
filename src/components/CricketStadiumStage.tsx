import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import type { ThemeId } from '../data/portfolio';

interface CricketStadiumStageProps {
  theme: ThemeId;
  children: ReactNode;
}

/**
 * Scroll-driven Night-Match Cricket Stadium stage with a live "BOWLED!" impact!
 * - Scrolling DOWN bowls & spins the stitched leather cricket ball straight down
 *   the 22-yard pitch into the center LED stump.
 * - On IMPACT (progress >= 0.52):
 *   - All 3 stumps explode apart & cartwheel
 *   - Both glowing LED bails launch spinning into the air
 *   - Radial shockwave ring + spark burst fire outward
 *   - Subtle stadium shake triggers once + "BOWLED!" stamp pops in
 *   - Crisp white ABOUT jumbotron card reveals cleanly right out of the wicket
 * - Scrolling UP seamlessly rewinds the stumps, bails, and ball back toward SKILLS.
 */
export function CricketStadiumStage({ theme, children }: CricketStadiumStageProps) {
  const goldMode = theme === 'gold';
  const trackRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [justBowled, setJustBowled] = useState(false);
  const wasBowledRef = useRef(false);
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

      const bowledNow = clamped >= 0.52;
      if (bowledNow && !wasBowledRef.current) {
        setJustBowled(true);
        window.setTimeout(() => setJustBowled(false), 520);
      }
      wasBowledRef.current = bowledNow;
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
    setParallax({ x: px * 14, y: py * 7 });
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

  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  // Delivery phase (0 -> 0.52): ball starts near the BOWLER (bottom foreground of the pitch),
  // bounces on a good length, and races straight INTO the far stumps at the top!
  const deliveryT = Math.min(progress / 0.52, 1);
  const deliveryEase = easeOutCubic(deliveryT);
  // Impact / shatter phase (0.52 -> 1.0): stumps fly apart, bails launch, shockwave bursts, About rises!
  const impactT = Math.min(Math.max((progress - 0.52) / 0.34, 0), 1);
  const impactEase = easeOutCubic(impactT);
  const isBowled = progress >= 0.52;

  // Ball perspective motion: BIG in the bowler's hand at bottom (y = +300px),
  // slight arc bounce at mid-pitch, shrinking naturally to hit middle stump (y = 0px)
  const bounceArc = Math.sin(deliveryT * Math.PI) * -28; // natural airborne parabola
  const ballScale = 1.24 - deliveryEase * 0.44 - impactEase * 0.1; // 1.24 -> 0.80 -> 0.70
  const ballX = Math.sin(deliveryT * Math.PI) * 26; // subtle out-swing curve!
  const ballY = (1 - deliveryEase) * 290 + bounceArc - impactEase * 12;
  const ballRotate = progress * 720;
  const stadiumZoom = 1 + progress * 0.07;

  // Pitch bounce ripple peaking around mid-delivery (progress ~ 0.33)
  const bounceT = Math.min(Math.max((progress - 0.25) / 0.18, 0), 1);
  const bounceVisible = bounceT > 0 && bounceT < 1;

  // Trajectory guide opacity (visible at bowler end, fades out as ball arrives)
  const guideOpacity = Math.max(0, 1 - deliveryT * 1.4);

  // About card reveals crisply RIGHT AFTER impact (never ghostly behind the pitch!)
  const cardT = easeOutCubic(Math.min(Math.max((progress - 0.48) / 0.38, 0), 1));
  const cardTranslateY = (1 - cardT) * 120;
  const cardScale = 0.94 + cardT * 0.06;

  // Stump shatter physics (driven continuously by scroll progress so scrolling UP rewinds perfectly!)
  const leftStumpX = -impactEase * 54;
  const leftStumpY = -impactEase * 18;
  const leftStumpRot = -impactEase * 46;

  const midStumpX = impactEase * 12;
  const midStumpY = -impactEase * 46;
  const midStumpRot = -impactEase * 24;

  const rightStumpX = impactEase * 58;
  const rightStumpY = -impactEase * 14;
  const rightStumpRot = impactEase * 52;

  const leftBailX = -impactEase * 72;
  const leftBailY = -impactEase * 40;
  const leftBailRot = -impactEase * 195;

  const rightBailX = impactEase * 78;
  const rightBailY = -impactEase * 36;
  const rightBailRot = impactEase * 210;

  // Colors matching all 4 multi-color themes
  const palette = {
    cobalt: {
      bg: 'linear-gradient(180deg, #050D30 0%, #0A1B5C 42%, #040B26 100%)',
      ballPrimary: '#D91E2A',
      ballDark: '#5E080E',
      ballHighlight: '#FF7B84',
      seamColor: '#FFFFFF',
      grassA: '#0F6B36',
      grassB: '#15803D',
      pitchA: '#C7A974',
      pitchB: '#B6945D',
      lineCol: 'rgba(255,255,255,0.88)',
      bowlA: '#07123E',
      bowlB: '#0D1E63',
      beamCol: 'rgba(130, 195, 255, 0.16)',
      aura: '#2B47FF',
      bailIdle: '#00E5FF',
      bailHit: '#FF2E63',
      stumpFill: '#F3D6A1',
      cta: '#44F0F6',
    },
    gold: {
      bg: 'linear-gradient(180deg, #0D0900 0%, #1F1600 42%, #0B0800 100%)',
      ballPrimary: '#FFAE00',
      ballDark: '#7C4200',
      ballHighlight: '#FFF3A1',
      seamColor: '#1A0E00',
      grassA: '#2B1F00',
      grassB: '#3B2B00',
      pitchA: '#523C08',
      pitchB: '#402E05',
      lineCol: '#FFC400',
      bowlA: '#140E00',
      bowlB: '#241900',
      beamCol: 'rgba(255, 196, 0, 0.24)',
      aura: '#FFB000',
      bailIdle: '#FFE066',
      bailHit: '#FF5500',
      stumpFill: '#FFE08A',
      cta: '#FFC400',
    },
    violet: {
      bg: 'linear-gradient(180deg, #100424 0%, #260A4A 42%, #0D031E 100%)',
      ballPrimary: '#A855F7',
      ballDark: '#3B0764',
      ballHighlight: '#F0ABFC',
      seamColor: '#FFFFFF',
      grassA: '#241046',
      grassB: '#31165E',
      pitchA: '#8E73A8',
      pitchB: '#73598C',
      lineCol: 'rgba(240, 171, 252, 0.86)',
      bowlA: '#170630',
      bowlB: '#280C52',
      beamCol: 'rgba(192, 132, 252, 0.2)',
      aura: '#7C3AED',
      bailIdle: '#F0ABFC',
      bailHit: '#FFEA00',
      stumpFill: '#F3E8FF',
      cta: '#F0ABFC',
    },
    midnight: {
      bg: 'linear-gradient(180deg, #030A18 0%, #071A30 42%, #020814 100%)',
      ballPrimary: '#00E5FF',
      ballDark: '#0369A1',
      ballHighlight: '#E0F2FE',
      seamColor: '#050A18',
      grassA: '#082A3B',
      grassB: '#0D3B52',
      pitchA: '#7FA1B5',
      pitchB: '#66879B',
      lineCol: 'rgba(0, 229, 255, 0.88)',
      bowlA: '#041224',
      bowlB: '#0A203B',
      beamCol: 'rgba(0, 229, 255, 0.2)',
      aura: '#00E5FF',
      bailIdle: '#00E5FF',
      bailHit: '#FF2E63',
      stumpFill: '#E0F2FE',
      cta: '#00E5FF',
    },
  }[theme];

  const { ballPrimary, ballDark, ballHighlight, seamColor, grassA, grassB, pitchA, pitchB, lineCol, bowlA, bowlB, beamCol, stumpFill } = palette;
  const bailGlow = isBowled ? palette.bailHit : palette.bailIdle;

  return (
    <section
      ref={trackRef}
      id="about"
      aria-labelledby="about-heading"
      onMouseMove={handleMove}
      onMouseLeave={resetMove}
      className="relative min-h-[168vh] scroll-mt-[84px]"
      style={{
        background: palette.bg,
      }}
    >
      {/* Sticky Full-Viewport Stadium Stage */}
      <div
        className={`sticky top-[84px] flex h-[calc(100vh-94px)] min-h-[580px] w-full flex-col justify-between overflow-hidden px-4 pt-3 pb-16 sm:px-8 sm:pt-4 sm:pb-16 ${
          justBowled ? 'wicket-shake' : ''
        }`}
      >
        {/* Background Stadium SVG Layer */}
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
                <stop offset="0%" stopColor={palette.aura} stopOpacity="0.45" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>

            <rect width="1440" height="960" fill="url(#st-horizon-glow)" />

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

            <ellipse cx="720" cy="720" rx="940" ry="345" fill={grassA} stroke="#000" strokeWidth="5" />
            {[-6, -4, -2, 0, 2, 4, 6].map((stripe) => (
              <polygon
                key={stripe}
                points={`${720 + stripe * 34},382 ${720 + (stripe + 1) * 34},382 ${720 + (stripe + 1) * 140},1080 ${720 + stripe * 140},1080`}
                fill={grassB}
                fillOpacity="0.62"
              />
            ))}

            <ellipse cx="720" cy="720" rx="820" ry="292" fill="none" stroke={lineCol} strokeWidth="3.5" />
            <ellipse cx="720" cy="710" rx="460" ry="158" fill="none" stroke={lineCol} strokeWidth="2.5" strokeDasharray="16 14" opacity="0.88" />
            <polygon points="668,425 772,425 896,940 544,940" fill={pitchA} stroke="#000" strokeWidth="3" />
            <polygon points="676,425 764,425 876,940 564,940" fill={pitchB} opacity="0.45" />
            <line x1="654" y1="454" x2="786" y2="454" stroke="#FFFFFF" strokeWidth="3" />
            <line x1="538" y1="862" x2="902" y2="862" stroke="#FFFFFF" strokeWidth="5" />
          </svg>
        </div>

        {/* Top HUD Bar */}
        <div className="relative z-30 mx-auto flex w-full max-w-5xl items-center justify-between gap-3">
          <a
            href="#skills"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-white px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-black shadow-[3px_3px_0_#000] transition hover:-translate-y-0.5"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Skills
          </a>

          <div className="hidden items-center gap-2 rounded-full border-2 border-black bg-black/85 px-3.5 py-1 backdrop-blur-sm sm:flex">
            <span
              className="font-mono text-[10px] font-bold tracking-wider"
              style={{ color: isBowled ? (goldMode ? '#FFC400' : '#44F0F6') : '#E2E8F0' }}
            >
              {isBowled ? 'BOWLED! // ABOUT UNLOCKED' : '↓ BOWL THE BALL INTO THE STUMPS'}
            </span>
            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full transition-[width] duration-75"
                style={{
                  width: `${Math.round(progress * 100)}%`,
                  backgroundColor: isBowled ? (goldMode ? '#FF6B00' : '#FF2E63') : (goldMode ? '#FFC400' : '#00E5FF'),
                }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollToStageProgress(isBowled ? 0 : 0.86)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-black px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-black shadow-[3px_3px_0_#000] transition hover:-translate-y-0.5"
            style={{ backgroundColor: isBowled ? '#FFFFFF' : palette.cta }}
          >
            {isBowled ? (
              <>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Stumps
              </>
            ) : (
              <>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                Hit Stumps
              </>
            )}
          </button>
        </div>

        {/* Center Interactive Bowling & Shattering Wicket Zone */}
        <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-1 pt-2">
          {/* Wicket Target Arena (Ball physically collides with the 3 LED stumps!) */}
          <div className="relative flex h-[116px] w-[260px] shrink-0 items-center justify-center sm:h-[132px] sm:w-[300px]">
            {/* BOWLED! Impact Flash Badge — sits cleanly to the right of the ball so it never hits the top HUD */}
            <div
              aria-live="polite"
              className="pointer-events-none absolute top-1 -right-2 z-40 rounded-md border-2 border-black px-3 py-0.5 font-heavy text-sm tracking-wider uppercase shadow-[4px_4px_0_#000] transition-all duration-200 sm:-right-10"
              style={{
                backgroundColor: goldMode ? '#FFC400' : '#FF2E63',
                color: goldMode ? '#000000' : '#FFFFFF',
                opacity: impactT > 0.12 ? 1 : 0,
                transform: `translateY(${((1 - impactEase) * 12).toFixed(1)}px) rotate(6deg) scale(${(0.75 + impactEase * 0.28).toFixed(2)})`,
              }}
            >
              {isBowled ? 'BOWLED!' : ''}
            </div>

            {/* Radial Shockwave Ring & Sparks on Impact */}
            {impactT > 0 && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div
                  className="h-28 w-28 rounded-full border-4"
                  style={{
                    borderColor: bailGlow,
                    opacity: Math.max(0, 1 - impactT * 0.95),
                    transform: `scale(${(0.5 + impactEase * 2.15).toFixed(2)})`,
                  }}
                />
                {Array.from({ length: 10 }).map((_, i) => {
                  const angle = (i / 10) * Math.PI * 2;
                  const dist = 36 + impactEase * 82;
                  const sx = Math.cos(angle) * dist;
                  const sy = Math.sin(angle) * dist;
                  return (
                    <span
                      key={i}
                      className="absolute h-2.5 w-2.5 rounded-full border border-black"
                      style={{
                        backgroundColor: i % 2 === 0 ? bailGlow : '#FFFFFF',
                        opacity: Math.max(0, 1 - impactT * 0.88),
                        transform: `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) scale(${(1.1 - impactT * 0.7).toFixed(2)})`,
                      }}
                    />
                  );
                })}
              </div>
            )}

            {/* 3 SHATTERING LED STUMPS + 2 FLYING BAILS */}
            <svg
              viewBox="0 0 260 180"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)]"
              aria-hidden="true"
            >
              {/* Left Stump */}
              <g
                style={{
                  transform: `translate(${leftStumpX.toFixed(1)}px, ${leftStumpY.toFixed(1)}px) rotate(${leftStumpRot.toFixed(1)}deg)`,
                  transformOrigin: '104px 160px',
                }}
              >
                <rect x="97" y="54" width="14" height="106" rx="5" fill={stumpFill} stroke="#000" strokeWidth="3.5" />
                <rect x="97" y="54" width="14" height="12" rx="4" fill={bailGlow} stroke="#000" strokeWidth="2.5" />
              </g>

              {/* Middle Stump (target of the bowling ball!) */}
              <g
                style={{
                  transform: `translate(${midStumpX.toFixed(1)}px, ${midStumpY.toFixed(1)}px) rotate(${midStumpRot.toFixed(1)}deg)`,
                  transformOrigin: '130px 160px',
                }}
              >
                <rect x="123" y="54" width="14" height="106" rx="5" fill={stumpFill} stroke="#000" strokeWidth="3.5" />
                <rect x="123" y="54" width="14" height="12" rx="4" fill={bailGlow} stroke="#000" strokeWidth="2.5" />
              </g>

              {/* Right Stump */}
              <g
                style={{
                  transform: `translate(${rightStumpX.toFixed(1)}px, ${rightStumpY.toFixed(1)}px) rotate(${rightStumpRot.toFixed(1)}deg)`,
                  transformOrigin: '156px 160px',
                }}
              >
                <rect x="149" y="54" width="14" height="106" rx="5" fill={stumpFill} stroke="#000" strokeWidth="3.5" />
                <rect x="149" y="54" width="14" height="12" rx="4" fill={bailGlow} stroke="#000" strokeWidth="2.5" />
              </g>

              {/* Left Bail (launches & spins wildly on impact!) */}
              <g
                style={{
                  transform: `translate(${leftBailX.toFixed(1)}px, ${leftBailY.toFixed(1)}px) rotate(${leftBailRot.toFixed(1)}deg)`,
                  transformOrigin: '115px 48px',
                }}
              >
                <rect x="98" y="42" width="31" height="11" rx="5" fill={bailGlow} stroke="#000" strokeWidth="3" />
              </g>

              {/* Right Bail (launches & spins wildly on impact!) */}
              <g
                style={{
                  transform: `translate(${rightBailX.toFixed(1)}px, ${rightBailY.toFixed(1)}px) rotate(${rightBailRot.toFixed(1)}deg)`,
                  transformOrigin: '146px 48px',
                }}
              >
                <rect x="131" y="42" width="31" height="11" rx="5" fill={bailGlow} stroke="#000" strokeWidth="3" />
              </g>
            </svg>

            {/* Dashed Delivery Trajectory Guide (from Bowler's End straight to Stumps) */}
            {guideOpacity > 0.02 && (
              <svg
                viewBox="0 0 260 360"
                className="pointer-events-none absolute top-[110px] left-1/2 z-0 h-[320px] w-[260px] -translate-x-1/2 overflow-visible"
                style={{ opacity: guideOpacity }}
                aria-hidden="true"
              >
                <path
                  d="M130 330 Q176 180 130 30"
                  fill="none"
                  stroke={goldMode ? '#FFC400' : '#00E5FF'}
                  strokeWidth="4"
                  strokeDasharray="10 10"
                  strokeLinecap="round"
                />
                <polygon
                  points="130,14 120,34 140,34"
                  fill={goldMode ? '#FFC400' : '#00E5FF'}
                />
              </svg>
            )}

            {/* Pitch Good-Length Bounce Ring */}
            {bounceVisible && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[210px] left-1/2 z-10 h-10 w-24 -translate-x-1/2 rounded-full border-2"
                style={{
                  borderColor: goldMode ? '#FFC400' : '#00E5FF',
                  opacity: 1 - bounceT,
                  transform: `translate(-50%, 0) scale(${(0.5 + bounceT * 1.4).toFixed(2)})`,
                }}
              />
            )}

            {/* Interactive Bowling Cricket Ball (starts at BOWLER'S END, swings & smashes the stumps!) */}
            <div
              onPointerDown={handleBallPointerDown}
              onPointerMove={handleBallPointerMove}
              onPointerUp={handleBallPointerUp}
              onPointerCancel={handleBallPointerUp}
              onClick={() => scrollToStageProgress(isBowled ? 0 : 1)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  scrollToStageProgress(isBowled ? 0 : 1);
                }
              }}
              aria-label="Interactive cricket ball: scroll or drag up from the bowler's end to bowl into the stumps and reveal About"
              title="Scroll, click, or drag the ball to bowl the stumps!"
              className="relative z-20 flex h-24 w-24 cursor-grab items-center justify-center active:cursor-grabbing sm:h-28 sm:w-28"
              style={{
                transform: `translate3d(${(ballX + parallax.x * 0.3).toFixed(1)}px, ${ballY.toFixed(1)}px, 0) scale(${ballScale.toFixed(3)})`,
              }}
            >
              {/* Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full blur-xl"
                style={{
                  background: isBowled
                    ? `radial-gradient(circle, ${bailGlow}99 0%, transparent 72%)`
                    : goldMode
                      ? 'radial-gradient(circle, rgba(255,196,0,0.7) 0%, transparent 72%)'
                      : 'radial-gradient(circle, rgba(255,40,60,0.5) 0%, transparent 72%)',
                }}
              />

              {goldMode && (
                <svg
                  viewBox="0 0 220 220"
                  className="cricket-flame pointer-events-none absolute -inset-5 h-[calc(100%+40px)] w-[calc(100%+40px)]"
                  aria-hidden="true"
                >
                  <path
                    d="M110 10 C148 56 196 86 184 148 C176 186 146 206 110 206 C74 206 44 186 36 148 C24 86 72 56 110 10 Z"
                    fill="rgba(255, 136, 0, 0.36)"
                  />
                  <circle className="spark-dot" cx="56" cy="48" r="3.5" fill="#FFF3A1" />
                  <circle className="spark-dot" cx="164" cy="40" r="3" fill="#FFC400" style={{ animationDelay: '0.6s' }} />
                </svg>
              )}

              <svg
                viewBox="0 0 200 200"
                className="pointer-events-none relative z-10 h-full w-full drop-shadow-[0_14px_26px_rgba(0,0,0,0.7)]"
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
                </g>
                <ellipse cx="68" cy="60" rx="22" ry="12" transform="rotate(-32 68 60)" fill="#FFFFFF" fillOpacity="0.34" />
              </svg>
            </div>
            {/* Clean non-overlapping bowler's end badge when ready to bowl */}
            {guideOpacity > 0.15 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[265px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-black bg-black/80 px-3 py-0.5 font-mono text-[10px] font-bold tracking-wider uppercase"
                style={{
                  color: goldMode ? '#FFE066' : '#BAE6FD',
                  opacity: guideOpacity,
                }}
              >
                Bowler&apos;s End // Scroll Down
              </span>
            )}
          </div>

          {/* Crisp ABOUT Jumbotron Card — cleanly revealed right out of the wicket impact */}
          <div
            className="relative z-20 w-full max-w-4xl"
            style={{
              opacity: cardT,
              transform: `translate3d(0, ${cardTranslateY.toFixed(1)}px, 0) scale(${cardScale.toFixed(3)})`,
              pointerEvents: cardT > 0.3 ? 'auto' : 'none',
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
