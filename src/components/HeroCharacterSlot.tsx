import { useEffect, useState, type MouseEvent } from 'react';
import { type ThemeId } from '../data/portfolio';

interface HeroCharacterSlotProps {
  theme: ThemeId;
}

const THEME_PERSONAS: Record<
  ThemeId,
  { src: string; badgeA: string; badgeB: string; labelA: string; labelB: string; roleTag: string; alt: string }
> = {
  cobalt: {
    src: `${import.meta.env.BASE_URL}avatar-cobalt.jpg`,
    badgeA: '#44F0F6',
    badgeB: '#FFFFFF',
    labelA: '</>',
    labelB: 'SWE',
    roleTag: 'ENGINEER',
    alt: 'Dineshlingam in cobalt blue and black tech bomber jacket with arms folded',
  },
  gold: {
    src: `${import.meta.env.BASE_URL}avatar-gold.jpg`,
    badgeA: '#FFE066',
    badgeB: '#FFFDF5',
    labelA: '{}',
    labelB: 'DEV',
    roleTag: 'BUILDER',
    alt: 'Dineshlingam in zipped matte-black tech hoodie and developer cap adjusting glasses under warm golden rim lighting',
  },
  violet: {
    src: `${import.meta.env.BASE_URL}avatar-violet.jpg`,
    badgeA: '#F0ABFC',
    badgeB: '#FFFFFF',
    labelA: 'AI',
    labelB: 'API',
    roleTag: 'FULL-STACK',
    alt: 'Dineshlingam in dark tech hoodie and developer cap holding a 0x mug under violet lighting',
  },
  midnight: {
    src: `${import.meta.env.BASE_URL}avatar-midnight.jpg`,
    badgeA: '#00E5FF',
    badgeB: '#C084FC',
    labelA: '0x',
    labelB: 'SOL',
    roleTag: 'WEB3 DEV',
    alt: 'Dineshlingam wearing a developer cap and tech hoodie adjusting glasses under cyan rim light',
  },
};

/**
 * Displays a unique realistic adult 3D CGI portrait matching EACH theme
 * (pose, costume, prop, badges, and lighting all morph when switching themes!).
 */
export function HeroCharacterSlot({ theme }: HeroCharacterSlotProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const persona = THEME_PERSONAS[theme];

  // Preload all 4 theme portraits so switching themes is instant & zero flicker
  useEffect(() => {
    Object.values(THEME_PERSONAS).forEach((p) => {
      const img = new Image();
      img.src = p.src;
    });
  }, []);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center py-8 lg:py-12"
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      style={{ perspective: '1000px' }}
    >
      <div
        className="relative mx-auto w-full max-w-[390px] sm:max-w-[430px]"
        style={{
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          transition: 'transform 180ms ease-out',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Floating Theme-Specific Badges */}
        <span
          aria-hidden="true"
          className="absolute top-6 -left-4 z-20 inline-flex h-12 w-12 -rotate-12 items-center justify-center rounded-xl border-2 border-black font-mono text-base font-bold text-black shadow-[4px_4px_0_#000] transition-colors duration-200 sm:-left-6"
          style={{ backgroundColor: persona.badgeA, transform: 'translateZ(30px) rotate(-12deg)' }}
        >
          {persona.labelA}
        </span>
        <span
          aria-hidden="true"
          className="absolute top-12 -right-4 z-20 inline-flex h-11 w-11 rotate-12 items-center justify-center rounded-xl border-2 border-black font-mono text-sm font-bold text-black shadow-[4px_4px_0_#000] transition-colors duration-200 sm:-right-6"
          style={{ backgroundColor: persona.badgeB, transform: 'translateZ(28px) rotate(12deg)' }}
        >
          {persona.labelB}
        </span>

        {/* 3D Character Portrait Card — crossfades smoothly across themes */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border-[3px] border-black bg-[#0b1020] shadow-[12px_12px_0_#000]">
          {Object.entries(THEME_PERSONAS).map(([id, item]) => (
            <img
              key={id}
              src={item.src}
              alt={item.alt}
              aria-hidden={id !== theme}
              className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 ease-out ${
                id === theme ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
              }`}
            />
          ))}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: theme === 'gold' ? 1 : 0,
              background:
                'radial-gradient(circle at 86% 24%, rgba(255,176,0,0.34) 0%, transparent 56%), radial-gradient(circle at 12% 76%, rgba(255,140,0,0.22) 0%, transparent 52%)',
              mixBlendMode: 'screen',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: theme === 'violet' ? 1 : 0,
              background:
                'radial-gradient(circle at 85% 22%, rgba(168,85,247,0.34) 0%, transparent 55%), radial-gradient(circle at 12% 70%, rgba(124,58,237,0.28) 0%, transparent 52%)',
              mixBlendMode: 'screen',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, transparent 62%, rgba(0,0,0,0.48) 100%)',
            }}
          />

          {/* Crisp Name Plate */}
          <div className="absolute right-3.5 bottom-3.5 left-3.5 z-10 flex items-center justify-between rounded-xl border-2 border-black bg-white px-3.5 py-2 shadow-[4px_4px_0_#000]">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border border-black bg-emerald-400" aria-hidden="true" />
              <span className="font-heavy text-base tracking-wide text-black">
                DINESH
              </span>
            </div>
            <span
              className="rounded border border-black px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-black transition-colors duration-200"
              style={{ backgroundColor: persona.badgeA }}
            >
              {persona.roleTag}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
