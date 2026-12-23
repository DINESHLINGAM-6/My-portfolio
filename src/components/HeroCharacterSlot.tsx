import { useRef, useState, type ChangeEvent } from 'react';
import { Upload, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const STORAGE_KEY = 'dinesh_editorial_avatar_v1';

interface HeroCharacterSlotProps {
  goldMode: boolean;
}

/**
 * Illustrated hero character zone sitting flush against the bottom of the hero
 * (matching the bold editorial layout). Defaults to an original vector dev
 * illustration with a Gold Mode shift, and supports one-click upload of
 * Dinesh's own photo or 3D character render!
 */
export function HeroCharacterSlot({ goldMode }: HeroCharacterSlotProps) {
  const [avatarUrl, setAvatarUrl] = useState<string>(() => {
    if (PROFILE.avatarPath) return PROFILE.avatarPath;
    try {
      return localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [notice, setNotice] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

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
    setAvatarUrl('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-end pt-6">
      {avatarUrl ? (
        <div className="relative mx-auto flex h-[380px] w-full max-w-[440px] items-end justify-center overflow-hidden rounded-t-[28px] border-x border-t border-black bg-black sm:h-[480px] lg:h-[560px]">
          <img
            src={avatarUrl}
            alt="Portrait or 3D character of Dineshlingam"
            className="h-full w-full object-cover object-top"
          />
          {goldMode && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#ffb000]/25 via-transparent to-[#ffe17d]/30 mix-blend-screen"
            />
          )}
        </div>
      ) : (
        /* Original bold neo-brutalist vector developer character (NOT copied from Dave Holloway) */
        <svg
          viewBox="0 0 460 520"
          className="mx-auto block h-auto w-full max-w-[460px] select-none"
          role="img"
          aria-label="Stylized geometric developer character portrait placeholder for Dineshlingam"
        >
          {/* Floating blockchain node badges around head */}
          <g stroke="#000" strokeWidth="3">
            <rect
              x="54"
              y="120"
              width="52"
              height="52"
              rx="10"
              transform="rotate(-12 80 146)"
              fill={goldMode ? '#FFE066' : '#44F0F6'}
            />
            <rect
              x="358"
              y="92"
              width="48"
              height="48"
              rx="10"
              transform="rotate(14 382 116)"
              fill={goldMode ? '#FFFDF5' : '#FFFFFF'}
            />
            <circle cx="388" cy="240" r="22" fill={goldMode ? '#111' : '#000'} />
            <circle cx="388" cy="240" r="7" fill={goldMode ? '#FFB000' : '#44F676'} />
          </g>
          <text
            x="80"
            y="153"
            textAnchor="middle"
            transform="rotate(-12 80 146)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="16"
            fontWeight="700"
            fill="#000"
          >
            &lt;/&gt;
          </text>
          <text
            x="382"
            y="122"
            textAnchor="middle"
            transform="rotate(14 382 116)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="14"
            fontWeight="700"
            fill="#000"
          >
            0x
          </text>

          {/* Back halo disc */}
          <circle
            cx="230"
            cy="255"
            r="164"
            fill={goldMode ? '#FFF3C4' : '#1E34D6'}
            fillOpacity={goldMode ? 0.35 : 0.72}
            stroke="#000"
            strokeWidth="3"
          />

          {/* Shoulders / Hoodie */}
          <path
            d="M78 520 C84 405 144 352 230 352 C316 352 376 405 382 520 Z"
            fill={goldMode ? '#1A1200' : '#0A0A0A'}
            stroke="#000"
            strokeWidth="4"
          />
          {/* Hoodie strings */}
          <line x1="202" y1="366" x2="202" y2="430" stroke={goldMode ? '#FFB000' : '#44F0F6'} strokeWidth="6" strokeLinecap="round" />
          <line x1="258" y1="366" x2="258" y2="430" stroke={goldMode ? '#FFB000' : '#44F0F6'} strokeWidth="6" strokeLinecap="round" />
          {/* Chest monogram badge */}
          <rect
            x="176"
            y="438"
            width="108"
            height="42"
            rx="8"
            fill={goldMode ? '#FFB000' : '#2B47FF'}
            stroke="#000"
            strokeWidth="3"
          />
          <text
            x="230"
            y="466"
            textAnchor="middle"
            fontFamily="Gasoek One, sans-serif"
            fontSize="22"
            fill="#000"
          >
            DINESH
          </text>

          {/* Neck */}
          <rect x="200" y="318" width="60" height="50" rx="16" fill="#D99B72" stroke="#000" strokeWidth="3.5" />

          {/* Headphones band */}
          <path
            d="M140 226 C140 132 320 132 320 226"
            fill="none"
            stroke="#000"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <rect x="122" y="210" width="28" height="62" rx="12" fill={goldMode ? '#FFB000' : '#44F0F6'} stroke="#000" strokeWidth="3.5" />
          <rect x="310" y="210" width="28" height="62" rx="12" fill={goldMode ? '#FFB000' : '#44F0F6'} stroke="#000" strokeWidth="3.5" />

          {/* Face */}
          <rect x="150" y="164" width="160" height="176" rx="76" fill="#E8AE84" stroke="#000" strokeWidth="4" />

          {/* Bold stylized hair */}
          <path
            d="M146 218 C142 146 184 114 236 118 C288 122 322 152 316 216 C300 184 268 168 232 172 C194 176 164 188 146 218 Z"
            fill="#0F0F0F"
            stroke="#000"
            strokeWidth="3.5"
          />

          {/* Brows */}
          <path d="M180 224 Q198 214 214 222" stroke="#000" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M246 222 Q262 214 280 224" stroke="#000" strokeWidth="6" strokeLinecap="round" fill="none" />

          {/* Glasses */}
          <g stroke="#000" strokeWidth="5" fill={goldMode ? 'rgba(255,176,0,0.22)' : 'rgba(68,240,246,0.16)'}>
            <rect x="172" y="232" width="48" height="36" rx="10" />
            <rect x="240" y="232" width="48" height="36" rx="10" />
            <line x1="220" y1="248" x2="240" y2="248" />
          </g>
          {/* Eyes */}
          <circle cx="196" cy="250" r="6" fill="#000" />
          <circle cx="264" cy="250" r="6" fill="#000" />
          <circle cx="198" cy="248" r="2" fill="#FFF" />
          <circle cx="266" cy="248" r="2" fill="#FFF" />

          {/* Smile shifts bigger in Gold Mode */}
          {goldMode ? (
            <path
              d="M198 290 Q230 322 262 290 Z"
              fill="#FFFFFF"
              stroke="#000"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M202 292 Q230 312 258 292"
              fill="none"
              stroke="#000"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )}
        </svg>
      )}

      {/* Upload control pill anchored neatly over bottom edge */}
      <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-center gap-2">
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
          {avatarUrl ? 'Change Photo / Character' : 'Upload Your Photo / 3D Character'}
        </button>
        {avatarUrl && !PROFILE.avatarPath && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Reset portrait to illustration"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0_#000]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {notice && (
        <span
          role="status"
          className="absolute top-2 right-2 rounded border border-black bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-black"
        >
          {notice}
        </span>
      )}
    </div>
  );
}
