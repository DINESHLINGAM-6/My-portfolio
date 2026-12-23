import { useRef, useState, type PointerEvent } from 'react';
import { SKILL_LANYARDS } from '../data/portfolio';

export function SkillsLanyardRail() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [swing, setSwing] = useState(0);
  const dragState = useRef<{ active: boolean; startX: number; startScroll: number; lastX: number }>({
    active: false,
    startX: 0,
    startScroll: 0,
    lastX: 0,
  });

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      lastX: e.clientX,
    };
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || !dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    const vx = e.clientX - dragState.current.lastX;
    dragState.current.lastX = e.clientX;
    el.scrollLeft = dragState.current.startScroll - dx;
    setSwing(Math.max(-9, Math.min(9, vx * 0.55)));
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    dragState.current.active = false;
    setSwing(0);
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="relative w-full pt-8 pb-12">
      {/* Continuous 3D metallic horizontal lanyard rod */}
      <div
        aria-hidden="true"
        className="lanyard-rail pointer-events-none absolute top-[62px] right-0 left-0 z-10 h-[14px] border-y border-black"
      />

      {/* Draggable / scrollable horizontal lanyard container */}
      <div
        ref={scrollerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onScroll={() => {
          // subtle feedback on wheel scroll
        }}
        className="no-scrollbar relative z-20 flex cursor-grab gap-6 overflow-x-auto px-6 pb-8 active:cursor-grabbing sm:px-10 lg:justify-center lg:gap-5 lg:px-8"
        aria-label="Hanging skill category lanyard cards. Drag horizontally to scroll."
      >
        {SKILL_LANYARDS.map((card, idx) => {
          const angle = swing !== 0 ? swing * (idx % 2 === 0 ? 1 : 0.85) : card.initialAngle;
          return (
            <article
              key={card.id}
              className="lanyard-card-wrap flex w-[238px] shrink-0 flex-col items-center select-none lg:w-[228px] xl:w-[244px]"
              style={{ transform: `rotate(${angle.toFixed(2)}deg)` }}
            >
              {/* Punched colored square lanyard tab riding over the metal rod */}
              <div
                className="relative flex h-[78px] w-[76px] flex-col items-center justify-between rounded-t-xl border-2 border-b-0 border-black px-1.5 pt-2 pb-1.5 shadow-[0_6px_0_rgba(0,0,0,0.2)]"
                style={{ backgroundColor: card.accentSolid }}
              >
                <span className="font-mono text-[9px] font-bold tracking-wider text-black">
                  {card.code}
                </span>
                {/* Punch hole sitting directly on the metal rail */}
                <div
                  aria-hidden="true"
                  className="h-[26px] w-[26px] rounded-full border-2 border-black bg-[#111]/85 shadow-inner"
                />
                <span className="font-mono text-[9px] font-bold tracking-tight text-black/80">
                  {card.stamp}
                </span>
              </div>

              {/* Card Body: Solid black upper code block + translucent tinted lower panel */}
              <div className="flex w-full flex-col overflow-hidden rounded-[22px] border-2 border-black shadow-[6px_6px_0_#000]">
                {/* Black upper section */}
                <div className="flex h-[142px] items-center justify-center bg-black px-4">
                  <span
                    className="font-heavy text-[4.4rem] leading-none tracking-tight"
                    style={{ color: card.accentSolid }}
                  >
                    {card.code}
                  </span>
                </div>

                {/* Translucent tinted lower section */}
                <div
                  className="flex min-h-[268px] flex-col justify-between p-4 backdrop-blur-md"
                  style={{ backgroundColor: card.accentSoft }}
                >
                  <div>
                    <p className="font-condensed text-xs font-bold uppercase tracking-[0.14em] text-black/75">
                      Category
                    </p>
                    <h3 className="font-condensed text-[2rem] leading-[0.95] font-extrabold uppercase tracking-tight text-black">
                      {card.title}
                    </h3>

                    {/* Top triangle-pinned rule */}
                    <div className="my-3">
                      <div className="flex justify-around px-2">
                        <span className="pin-tri-down" aria-hidden="true" />
                        <span className="pin-tri-down" aria-hidden="true" />
                        <span className="pin-tri-down" aria-hidden="true" />
                      </div>
                      <div className="h-[1.5px] w-full bg-black" />
                    </div>

                    {/* Skill list — ZERO percentage bars */}
                    <ul className="flex flex-wrap gap-1.5" aria-label={`${card.title} skills`}>
                      {card.items.map((skill) => (
                        <li
                          key={skill}
                          className="rounded border border-black bg-white/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-black"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom triangle-pinned rule + 2 short codes */}
                  <div className="mt-5">
                    <div className="h-[1.5px] w-full bg-black" />
                    <div className="flex justify-between px-4">
                      <span className="pin-tri-up" aria-hidden="true" />
                      <span className="pin-tri-up" aria-hidden="true" />
                    </div>
                    <div className="mt-1 flex items-center justify-between px-2 font-heavy text-sm tracking-wide text-black">
                      <span>{card.shortCodes[0]}</span>
                      <span>{card.shortCodes[1]}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
