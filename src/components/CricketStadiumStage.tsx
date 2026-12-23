import { useState, type MouseEvent } from 'react';

interface CricketStadiumStageProps {
  goldMode: boolean;
  children: React.ReactNode;
}

/**
 * Dramatic 3D-perspective night-match Cricket Stadium scene inspired by the
 * stadium centerpiece style, rebuilt specifically for Dineshlingam with:
 * - Volumetric floodlight towers
 * - Tiered curved stadium bowl & boundary rope
 * - Perspective striped outfield + 30-yard circle + 22-yard pitch & creases
 * - 3D stumps with glowing LED bails
 * - Hero stitched leather cricket ball (ignites with golden flame & embers in Gold Mode)
 */
export function CricketStadiumStage({ goldMode, children }: CricketStadiumStageProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: px * 18, y: py * 10 });
  };

  const resetMove = () => setParallax({ x: 0, y: 0 });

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
      id="about"
      aria-labelledby="about-heading"
      onMouseMove={handleMove}
      onMouseLeave={resetMove}
      className="relative scroll-mt-[84px] overflow-hidden px-5 pt-20 pb-28 sm:px-8 lg:pt-24 lg:pb-36"
      style={{
        background: goldMode
          ? 'linear-gradient(180deg, #0D0900 0%, #1F1600 42%, #0B0800 100%)'
          : 'linear-gradient(180deg, #050D30 0%, #0A1B5C 42%, #040B26 100%)',
      }}
    >
      {/* Background Stadium SVG Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          transform: `translate3d(${(-parallax.x * 0.45).toFixed(1)}px, ${(-parallax.y * 0.3).toFixed(1)}px, 0)`,
          transition: 'transform 220ms ease-out',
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
            <radialGradient id="st-ball-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={goldMode ? '#FFC400' : '#FF3B47'} stopOpacity="0.55" />
              <stop offset="65%" stopColor={goldMode ? '#FF8800' : '#2B47FF'} stopOpacity="0.16" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>

          {/* Horizon ambient glow */}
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

          {/* Subtle crowd dot lights along stadium tiers */}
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

          {/* Floodlight Towers (Left & Right) */}
          {[
            { x: 118, dir: 1 },
            { x: 1322, dir: -1 },
          ].map((tower, idx) => (
            <g key={idx}>
              <line
                x1={tower.x}
                y1="54"
                x2={tower.x}
                y2="375"
                stroke="#000"
                strokeWidth="16"
              />
              <line
                x1={tower.x}
                y1="54"
                x2={tower.x}
                y2="375"
                stroke={goldMode ? '#4A3800' : '#1E347A'}
                strokeWidth="8"
              />
              {/* Light bank grid */}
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
              {/* Volumetric floodlight beams */}
              <polygon
                points={`${tower.x - 40},74 ${tower.x + 40},74 ${720 + tower.dir * 260},790 ${720 - tower.dir * 420},790`}
                fill={idx === 0 ? 'url(#st-beam-l)' : 'url(#st-beam-r)'}
              />
            </g>
          ))}

          {/* Giant Perspective Cricket Oval Outfield */}
          <ellipse
            cx="720"
            cy="720"
            rx="940"
            ry="345"
            fill={grassA}
            stroke="#000"
            strokeWidth="5"
          />

          {/* Radial perspective mowing stripes across the oval */}
          {[-6, -4, -2, 0, 2, 4, 6].map((stripe) => (
            <polygon
              key={stripe}
              points={`${720 + stripe * 34},382 ${720 + (stripe + 1) * 34},382 ${720 + (stripe + 1) * 140},1080 ${720 + stripe * 140},1080`}
              fill={grassB}
              fillOpacity="0.62"
            />
          ))}

          {/* Crisp Boundary Rope */}
          <ellipse
            cx="720"
            cy="720"
            rx="820"
            ry="292"
            fill="none"
            stroke={lineCol}
            strokeWidth="3.5"
          />

          {/* Inner 30-yard Fielding Circle (dashed) */}
          <ellipse
            cx="720"
            cy="710"
            rx="460"
            ry="158"
            fill="none"
            stroke={lineCol}
            strokeWidth="2.5"
            strokeDasharray="16 14"
            opacity="0.88"
          />

          {/* Perspective 22-yard Central Cricket Pitch */}
          <polygon
            points="668,425 772,425 896,940 544,940"
            fill={pitchA}
            stroke="#000"
            strokeWidth="3"
          />
          <polygon
            points="676,425 764,425 876,940 564,940"
            fill={pitchB}
            opacity="0.45"
          />

          {/* Far Crease Markings */}
          <line x1="654" y1="454" x2="786" y2="454" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="668" y1="440" x2="772" y2="440" stroke="#FFFFFF" strokeWidth="2" />

          {/* Far End Wooden Stumps + Glowing LED Bails */}
          <g transform="translate(720, 444)">
            <rect x="-15" y="-56" width="6" height="56" rx="2" fill={goldMode ? '#FFE08A' : '#F6E0B5'} stroke="#000" strokeWidth="1.5" />
            <rect x="-3" y="-56" width="6" height="56" rx="2" fill={goldMode ? '#FFE08A' : '#F6E0B5'} stroke="#000" strokeWidth="1.5" />
            <rect x="9" y="-56" width="6" height="56" rx="2" fill={goldMode ? '#FFE08A' : '#F6E0B5'} stroke="#000" strokeWidth="1.5" />
            <rect x="-16" y="-60" width="32" height="5" rx="2" fill={bailGlow} stroke="#000" strokeWidth="1" />
          </g>

          {/* Near Crease Markings (visible below the About card) */}
          <line x1="538" y1="862" x2="902" y2="862" stroke="#FFFFFF" strokeWidth="5" />
          <line x1="564" y1="896" x2="876" y2="896" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="596" y1="838" x2="588" y2="918" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="844" y1="838" x2="852" y2="918" stroke="#FFFFFF" strokeWidth="3" />
        </svg>
      </div>

      {/* HERO CRICKET BALL — prominently positioned ABOVE the About jumbotron card so it is never hidden */}
      <div className="relative z-10 mx-auto mb-8 flex max-w-4xl flex-col items-center">
        <div
          className="relative flex flex-col items-center"
          style={{
            transform: `translate3d(${(parallax.x * 0.65).toFixed(1)}px, ${(parallax.y * 0.4).toFixed(1)}px, 0)`,
            transition: 'transform 180ms ease-out',
          }}
        >
          {/* Floating emblem tag */}
          <span
            className="mb-8 rounded-full border-2 border-black px-3.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-black shadow-[3px_3px_0_#000]"
            style={{ backgroundColor: goldMode ? '#FFC400' : '#FFFFFF' }}
          >
            {goldMode ? 'MATCH MODE // GOLD SPELL' : 'NIGHT MATCH // CHENNAI'}
          </span>

          {/* Stitched 3D Cricket Ball flanked by glowing LED Stumps */}
          <div className="relative flex items-end justify-center gap-6 sm:gap-10">
            {/* Left/Far Mini LED Stumps (always visible beside the hero ball!) */}
            <svg
              viewBox="0 0 80 120"
              className="hidden h-24 w-16 shrink-0 drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)] sm:block"
              aria-hidden="true"
            >
              <rect x="14" y="20" width="11" height="96" rx="4" fill={goldMode ? '#FFE08A' : '#F3D6A1'} stroke="#000" strokeWidth="3" />
              <rect x="34" y="20" width="11" height="96" rx="4" fill={goldMode ? '#FFE08A' : '#F3D6A1'} stroke="#000" strokeWidth="3" />
              <rect x="54" y="20" width="11" height="96" rx="4" fill={goldMode ? '#FFE08A' : '#F3D6A1'} stroke="#000" strokeWidth="3" />
              {/* Glowing LED bails */}
              <rect x="12" y="12" width="26" height="9" rx="4" fill={bailGlow} stroke="#000" strokeWidth="2.5" />
              <rect x="42" y="12" width="26" height="9" rx="4" fill={bailGlow} stroke="#000" strokeWidth="2.5" />
            </svg>

            <div className="relative flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">
            {/* Aura */}
            <div
              aria-hidden="true"
              className="absolute -inset-10 rounded-full blur-2xl"
              style={{
                background: goldMode
                  ? 'radial-gradient(circle, rgba(255,196,0,0.65) 0%, rgba(255,102,0,0.22) 55%, transparent 75%)'
                  : 'radial-gradient(circle, rgba(255,40,60,0.45) 0%, rgba(43,71,255,0.28) 58%, transparent 75%)',
              }}
            />

            {/* Animated flame licks & sparks when Gold Mode is active */}
            {goldMode && (
              <svg
                viewBox="0 0 220 220"
                className="cricket-flame pointer-events-none absolute -inset-7 h-[calc(100%+56px)] w-[calc(100%+56px)]"
                aria-hidden="true"
              >
                <path
                  d="M110 8 C148 56 196 86 184 148 C176 186 146 206 110 206 C74 206 44 186 36 148 C24 86 72 56 110 8 Z"
                  fill="rgba(255, 136, 0, 0.36)"
                />
                <path
                  d="M110 24 C138 66 174 96 164 148 C158 176 136 194 110 194 C84 194 62 176 56 148 C46 96 82 66 110 24 Z"
                  fill="rgba(255, 214, 51, 0.42)"
                />
                <circle className="spark-dot" cx="56" cy="48" r="3.5" fill="#FFF3A1" />
                <circle className="spark-dot" cx="164" cy="40" r="3" fill="#FFC400" style={{ animationDelay: '0.6s' }} />
                <circle className="spark-dot" cx="92" cy="22" r="2.5" fill="#FFFFFF" style={{ animationDelay: '1.1s' }} />
                <circle className="spark-dot" cx="142" cy="26" r="3" fill="#FFE066" style={{ animationDelay: '1.5s' }} />
              </svg>
            )}

            {/* Stitched Cricket Ball SVG */}
            <svg
              viewBox="0 0 200 200"
              className="cricket-ball-spin relative z-10 h-full w-full drop-shadow-[0_18px_32px_rgba(0,0,0,0.65)]"
              role="img"
              aria-label="3D stitched cricket ball inside floodlit stadium"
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

              {/* Raised leather seam band */}
              <g clipPath="url(#cb-clip)" transform="rotate(-24 100 100)">
                <rect x="88" y="4" width="24" height="192" fill="rgba(0,0,0,0.18)" />
                <line x1="94" y1="6" x2="94" y2="194" stroke={seamColor} strokeWidth="3.5" strokeDasharray="8 6" />
                <line x1="100" y1="6" x2="100" y2="194" stroke={seamColor} strokeWidth="2" opacity="0.65" />
                <line x1="106" y1="6" x2="106" y2="194" stroke={seamColor} strokeWidth="3.5" strokeDasharray="8 6" />
                {/* Secondary stitch row */}
                <line x1="87" y1="6" x2="87" y2="194" stroke={seamColor} strokeWidth="2" strokeDasharray="5 7" opacity="0.8" />
                <line x1="113" y1="6" x2="113" y2="194" stroke={seamColor} strokeWidth="2" strokeDasharray="5 7" opacity="0.8" />
              </g>

              {/* Specular glossy studio highlight */}
              <ellipse cx="68" cy="60" rx="22" ry="12" transform="rotate(-32 68 60)" fill="#FFFFFF" fillOpacity="0.34" />
            </svg>
            </div>

            {/* Right Cricket Bat Silhouette Accent (always visible beside the hero ball!) */}
            <svg
              viewBox="0 0 80 120"
              className="hidden h-24 w-16 shrink-0 rotate-[18deg] drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)] sm:block"
              aria-hidden="true"
            >
              {/* Handle */}
              <rect x="33" y="6" width="14" height="36" rx="5" fill="#111" stroke="#000" strokeWidth="3" />
              <line x1="33" y1="16" x2="47" y2="16" stroke={bailGlow} strokeWidth="2.5" />
              <line x1="33" y1="24" x2="47" y2="24" stroke={bailGlow} strokeWidth="2.5" />
              <line x1="33" y1="32" x2="47" y2="32" stroke={bailGlow} strokeWidth="2.5" />
              {/* Blade */}
              <rect x="20" y="38" width="40" height="74" rx="8" fill={goldMode ? '#FFE08A' : '#E5C48D'} stroke="#000" strokeWidth="3" />
              <line x1="40" y1="42" x2="40" y2="108" stroke="rgba(0,0,0,0.22)" strokeWidth="2.5" />
              {/* Bold stripe sticker */}
              <rect x="24" y="60" width="32" height="18" rx="3" fill={goldMode ? '#1A1200' : '#2B47FF'} stroke="#000" strokeWidth="2" />
            </svg>
          </div>

          {/* Grounded shadow oval & popping crease bar */}
          <div
            aria-hidden="true"
            className="mt-1 h-3 w-36 rounded-full bg-black/55 blur-[3px]"
          />
        </div>
      </div>

      {/* Foreground Jumbotron ABOUT Card passed as children */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
