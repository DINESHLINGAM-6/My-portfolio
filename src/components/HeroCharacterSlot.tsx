import { useRef, useState, type ChangeEvent, type MouseEvent } from 'react';
import { Upload, X } from 'lucide-react';
import { PROFILE, type ThemeId } from '../data/portfolio';

const STORAGE_KEY = 'dinesh_editorial_avatar_v3';

interface HeroCharacterSlotProps {
  theme: ThemeId;
}

/**
 * Displays Dineshlingam's custom 3D character portrait (/avatar.png) with live
 * 3D cursor tilt parallax, theme-matched rim lighting, and floating developer
 * badges (`</>`, `0x`). Includes an optional Upload button so he can preview
 * any updated photo or 3D render directly in the browser.
 */
export function HeroCharacterSlot({ theme }: HeroCharacterSlotProps) {
  const [avatarUrl, setAvatarUrl] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return saved;
    } catch {
      // ignore
    }
    return PROFILE.avatarPath || '';
  });
  const [imgFailed, setImgFailed] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [notice, setNotice] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setNotice('Choose a PNG, JPG, or WebP image.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setNotice('Please use an image under 4 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setImgFailed(false);
      setAvatarUrl(result);
      try {
        localStorage.setItem(STORAGE_KEY, result);
        setNotice('Saved in this browser.');
      } catch {
        setNotice('Loaded preview.');
      }
      window.setTimeout(() => setNotice(''), 2800);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleClear = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setImgFailed(false);
    setAvatarUrl(PROFILE.avatarPath || '');
  };

  const badgeColors: Record<ThemeId, { a: string; b: string }> = {
    cobalt: { a: '#44F0F6', b: '#FFFFFF' },
    gold: { a: '#FFE066', b: '#FFFDF5' },
    violet: { a: '#F0ABFC', b: '#FFFFFF' },
    midnight: { a: '#A855F7', b: '#FFFFFF' },
  };
  const colors = badgeColors[theme];

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-end pt-6 pb-8 lg:pb-10"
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
          {avatarUrl && !imgFailed ? (
            <>
              <img
                src={avatarUrl}
                alt="Custom 3D character portrait of Dineshlingam"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top"
              />
              {/* Subtle theme-matched ambient sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, transparent 62%, rgba(0,0,0,0.48) 100%)`,
                }}
              />
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-white">
              <span className="font-heavy text-7xl" style={{ color: colors.a }}>
                DL
              </span>
              <p className="mt-3 font-mono text-xs text-white/75">
                Loading 3D character portrait...
              </p>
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

      {/* Upload control neatly below the card (never blocking his face/suit!) */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={handleFile}
          className="sr-only"
          id="hero-avatar-upload"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-black bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold text-black shadow-[3px_3px_0_#000] transition hover:-translate-y-0.5"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          Upload Photo / Swap Avatar
        </button>
        {avatarUrl !== PROFILE.avatarPath && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Reset to custom 3D character"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0_#000]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {notice && (
        <span
          role="status"
          className="mt-2 rounded border border-black bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-black"
        >
          {notice}
        </span>
      )}
    </div>
  );
}
