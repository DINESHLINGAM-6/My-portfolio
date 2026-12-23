import { useState, type MouseEvent } from 'react';
import { PROFILE, type ThemeId } from '../data/portfolio';

interface HeroCharacterSlotProps {
  theme: ThemeId;
}

/**
 * Displays Dineshlingam's custom adult 3D character portrait (/avatar.jpg) with
 * live 3D cursor tilt parallax, theme-matched badges (`</>`, `0x`), and a crisp
 * nameplate.
 */
export function HeroCharacterSlot({ theme }: HeroCharacterSlotProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const badgeColors: Record<ThemeId, { a: string; b: string }> = {
    cobalt: { a: '#44F0F6', b: '#FFFFFF' },
    gold: { a: '#FFE066', b: '#FFFDF5' },
    violet: { a: '#F0ABFC', b: '#FFFFFF' },
    midnight: { a: '#A855F7', b: '#FFFFFF' },
  };
  const colors = badgeColors[theme];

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
        {/* Floating Neo-Brutalist Dev Badges */}
        <span
          aria-hidden="true"
          className="absolute top-6 -left-4 z-20 inline-flex h-12 w-12 -rotate-12 items-center justify-center rounded-xl border-2 border-black font-mono text-sm font-bold text-black shadow-[4px_4px_0_#000] sm:-left-6"
          style={{ backgroundColor: colors.a, transform: 'translateZ(30px) rotate(-12deg)' }}
        >
          &lt;/&gt;
        </span>
        <span
          aria-hidden="true"
          className="absolute top-12 -right-4 z-20 inline-flex h-11 w-11 rotate-12 items-center justify-center rounded-xl border-2 border-black font-mono text-sm font-bold text-black shadow-[4px_4px_0_#000] sm:-right-6"
          style={{ backgroundColor: colors.b, transform: 'translateZ(28px) rotate(12deg)' }}
        >
          0x
        </span>

        {/* 3D Character Portrait Card */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border-[3px] border-black bg-[#0b1020] shadow-[12px_12px_0_#000]">
          {PROFILE.avatarPath && !imgFailed ? (
            <>
              <img
                src={PROFILE.avatarPath}
                alt="Custom 3D character portrait of Dineshlingam"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, transparent 62%, rgba(0,0,0,0.48) 100%)',
                }}
              />
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-white">
              <span className="font-heavy text-7xl" style={{ color: colors.a }}>
                DL
              </span>
            </div>
          )}

          {/* Crisp Name Plate */}
          <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between rounded-xl border-2 border-black bg-white px-3.5 py-2 shadow-[4px_4px_0_#000]">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border border-black bg-emerald-400" aria-hidden="true" />
              <span className="font-heavy text-base tracking-wide text-black">
                DINESH
              </span>
            </div>
            <span
              className="rounded border border-black px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-black"
              style={{ backgroundColor: colors.a }}
            >
              3D AVATAR
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
