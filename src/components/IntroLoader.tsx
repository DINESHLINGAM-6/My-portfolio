import { useEffect, useState } from 'react';
import { LogoMark } from './LogoMark';

interface IntroLoaderProps {
  onDone?: () => void;
}

/**
 * Bold 2.5-second editorial intro splash screen matching the active theme.
 * Plays on every refresh: monogram pops in -> "WELCOME TO DINESH'S PORTFOLIO"
 * -> smooth 0% to 100% bar -> dramatic upward shutter exit revealing the Hero.
 */
export function IntroLoader({ onDone }: IntroLoaderProps) {
  const [phase, setPhase] = useState<'loading' | 'exiting' | 'gone'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'gone';
    }
    return 'loading';
  });
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (phase === 'gone') {
      onDone?.();
      return;
    }

    const start = performance.now();
    const fillDuration = 1900; // 1.9s count-up
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let rafId = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / fillDuration, 1);
      // Ease-out quadratic for snappy feel
      const eased = 1 - Math.pow(1 - t, 2.2);
      setPct(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, 2050);

    const removeTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setPhase('gone');
      onDone?.();
    }, 2650);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSkip = () => {
    setPhase('exiting');
    window.setTimeout(() => {
      document.body.style.overflow = '';
      setPhase('gone');
      onDone?.();
    }, 350);
  };

  if (phase === 'gone') return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Dineshlingam's portfolio"
      className={`intro-curtain fixed inset-0 z-[100] flex flex-col items-center justify-center border-[10px] border-black bg-[var(--brand-bg)] px-6 text-center ${
        phase === 'exiting' ? 'intro-curtain-exit' : ''
      }`}
    >
      {/* Subtle geometric corner marks */}
      <span aria-hidden="true" className="absolute top-6 left-6 font-mono text-xs font-bold uppercase tracking-widest text-black/60">
        DL // 2026
      </span>
      <span aria-hidden="true" className="absolute top-6 right-6 font-mono text-xs font-bold uppercase tracking-widest text-black/60">
        SRM IST · CHENNAI
      </span>

      {/* Center Logo & Kinetic Welcome */}
      <div className="relative flex flex-col items-center">
        {/* Animated Monogram Badge */}
        <div className="intro-logo-pop mb-6 flex h-24 w-28 items-center justify-center rounded-[24px] border-[3px] border-black bg-black shadow-[8px_8px_0_rgba(255,255,255,0.45)] sm:h-28 sm:w-32">
          <LogoMark className="h-14 w-auto sm:h-16" color="#FFFFFF" accent="var(--brand-bg)" />
        </div>

        {/* Staggered Welcome Copy */}
        <p className="intro-fade-up font-condensed text-xl font-bold uppercase tracking-[0.28em] text-black sm:text-2xl">
          Welcome To
        </p>
        <h2
          className="intro-fade-up font-heavy mt-1 text-[clamp(2.5rem,7vw,5.4rem)] leading-[0.92] tracking-tight text-black"
          style={{ animationDelay: '140ms' }}
        >
          DINESH&apos;S
        </h2>
        <p
          className="intro-fade-up font-condensed mt-1 text-[clamp(1.8rem,4.5vw,3.4rem)] leading-none font-extrabold uppercase tracking-[0.12em] text-white drop-shadow-[3px_3px_0_#000]"
          style={{ animationDelay: '260ms' }}
        >
          Portfolio
        </p>

        {/* Crisp progress bar */}
        <div className="mt-8 w-64 sm:w-80">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider text-black">
            <span>Loading Experience</span>
            <span>{pct}%</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full border-2 border-black bg-white/40">
            <div
              className="h-full bg-black transition-[width] duration-75"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom quick skip control */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-6 bottom-6 cursor-pointer rounded-full border-2 border-black bg-white px-4 py-1 font-mono text-[11px] font-bold uppercase text-black shadow-[3px_3px_0_#000] transition hover:-translate-y-0.5"
      >
        Skip &rarr;
      </button>
    </div>
  );
}
