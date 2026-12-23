import { useState } from 'react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Loads real screenshots from public/screenshots/<id>.png if present,
 * otherwise displays a bold graphic editorial schematic tailored to each project.
 */
export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0a0a0a] ${className}`}>
        <img
          src={project.screenshotPath}
          alt={project.screenshotAlt}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#080808] ${className}`}
      role="img"
      aria-label={project.screenshotAlt}
    >
      {project.id === 'stablepay' && <StablePayGraphic color={project.badgeHex} />}
      {project.id === 'food-trace' && <FoodTraceGraphic color={project.badgeHex} />}
      {project.id === 'pulmo-track' && <PulmoTrackGraphic color={project.badgeHex} />}
      {project.id === 'autopod' && <AutoPodGraphic color={project.badgeHex} />}
      {project.id === 'flower-hook' && <FlowerHookGraphic color={project.badgeHex} />}
      <span className="pointer-events-none absolute right-3 bottom-3 rounded border border-white/20 bg-black/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/80">
        {project.code} // PREVIEW
      </span>
    </div>
  );
}

function StablePayGraphic({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 560 440" className="h-full w-full" aria-hidden="true">
      <rect width="560" height="440" fill="#0b0b0d" />
      <circle cx="430" cy="110" r="140" fill={color} fillOpacity="0.16" />
      <rect x="64" y="64" width="212" height="212" rx="18" fill="#FFFFFF" stroke={color} strokeWidth="5" />
      <g fill="#000000">
        <rect x="88" y="88" width="52" height="52" rx="6" />
        <rect x="98" y="98" width="32" height="32" rx="3" fill="#FFF" />
        <rect x="106" y="106" width="16" height="16" />
        <rect x="200" y="88" width="52" height="52" rx="6" />
        <rect x="210" y="98" width="32" height="32" rx="3" fill="#FFF" />
        <rect x="218" y="106" width="16" height="16" />
        <rect x="88" y="200" width="52" height="52" rx="6" />
        <rect x="98" y="210" width="32" height="32" rx="3" fill="#FFF" />
        <rect x="106" y="218" width="16" height="16" />
        <rect x="158" y="96" width="24" height="24" />
        <rect x="158" y="140" width="40" height="18" />
        <rect x="96" y="160" width="44" height="20" />
        <rect x="156" y="182" width="28" height="30" />
        <rect x="200" y="160" width="50" height="22" />
        <rect x="200" y="200" width="24" height="52" />
        <rect x="232" y="226" width="20" height="26" />
      </g>
      {/* Animated cyan QR scanner laser beam */}
      <rect className="qr-laser" x="72" y="80" width="196" height="6" rx="3" fill={color} fillOpacity="0.9" />
      <rect x="310" y="84" width="186" height="78" rx="14" fill="#141418" stroke={color} strokeWidth="3" />
      <text x="330" y="114" fill={color} fontSize="13" fontFamily="JetBrains Mono, monospace">RAIL 01</text>
      <text x="330" y="144" fill="#FFFFFF" fontSize="22" fontWeight="700" fontFamily="Alumni Sans, sans-serif">UPI QR + KYC</text>

      {/* Animated connecting flow line from Rail -> Contract */}
      <line x1="403" y1="162" x2="403" y2="192" stroke={color} strokeWidth="4" strokeDasharray="6 6" className="packet-flow" />

      <rect x="310" y="192" width="186" height="78" rx="14" fill={color} />
      <text x="330" y="222" fill="#000" fontSize="13" fontFamily="JetBrains Mono, monospace">CONTRACT</text>
      <text x="330" y="252" fill="#000" fontSize="22" fontWeight="700" fontFamily="Alumni Sans, sans-serif">SOLIDITY SWAP</text>

      <rect x="64" y="308" width="432" height="72" rx="14" fill="#141418" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="2" />
      <text x="280" y="350" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontFamily="JetBrains Mono, monospace">ETH SEPOLIA // SUPABASE // ETHERS.JS</text>
    </svg>
  );
}

function FoodTraceGraphic({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 560 440" className="h-full w-full" aria-hidden="true">
      <rect width="560" height="440" fill="#0b0e0c" />
      <line x1="90" y1="205" x2="470" y2="205" stroke={color} strokeWidth="6" strokeDasharray="10 10" className="packet-flow" />
      {[
        { x: 52, n: '01', t: 'FARM' },
        { x: 176, n: '02', t: 'TRANSIT' },
        { x: 300, n: '03', t: 'RETAIL' },
        { x: 424, n: '04', t: 'TABLE' },
      ].map((s) => (
        <g key={s.n}>
          <rect x={s.x} y="128" width="88" height="156" rx="16" fill="#121714" stroke={color} strokeWidth="3.5" />
          <text x={s.x + 44} y="186" textAnchor="middle" fill={color} fontFamily="Gasoek One, sans-serif" fontSize="28">{s.n}</text>
          <text x={s.x + 44} y="246" textAnchor="middle" fill="#FFFFFF" fontFamily="Alumni Sans, sans-serif" fontSize="24" fontWeight="700">{s.t}</text>
        </g>
      ))}
      <rect x="52" y="324" width="460" height="60" rx="12" fill={color} />
      <text x="282" y="362" textAnchor="middle" fill="#000" fontFamily="JetBrains Mono, monospace" fontSize="18" fontWeight="700">STACKS // CLARITY PROVENANCE</text>
    </svg>
  );
}

function PulmoTrackGraphic({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 560 440" className="h-full w-full" aria-hidden="true">
      <rect width="560" height="440" fill="#0f0e0a" />
      <rect x="50" y="64" width="460" height="168" rx="18" fill="#18160f" stroke={color} strokeWidth="4" />
      <path d="M84 156 L142 156 L168 102 L198 202 L226 136 L252 156 L308 156 L338 92 L370 206 L400 138 L428 156 L476 156" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="ecg-pulse" />
      <rect x="50" y="260" width="140" height="114" rx="14" fill={color} />
      <text x="120" y="312" textAnchor="middle" fill="#000" fontFamily="Alumni Sans, sans-serif" fontSize="26" fontWeight="800">AIR ALERTS</text>
      <text x="120" y="342" textAnchor="middle" fill="#000" fontFamily="JetBrains Mono, monospace" fontSize="12">POLLUTION</text>

      <rect x="210" y="260" width="140" height="114" rx="14" fill="#FFFFFF" />
      <text x="280" y="312" textAnchor="middle" fill="#000" fontFamily="Alumni Sans, sans-serif" fontSize="24" fontWeight="800">VISITS &amp; LOGS</text>
      <text x="280" y="342" textAnchor="middle" fill="#000" fontFamily="JetBrains Mono, monospace" fontSize="11">REPORTS + TIMELINE</text>

      <rect x="370" y="260" width="140" height="114" rx="14" fill="#18160f" stroke="#FFF" strokeWidth="3" />
      <text x="440" y="312" textAnchor="middle" fill={color} fontFamily="Alumni Sans, sans-serif" fontSize="24" fontWeight="800">AGNO + GEMINI</text>
      <text x="440" y="342" textAnchor="middle" fill="#FFF" fontFamily="JetBrains Mono, monospace" fontSize="11">PDF AI AGENT</text>
    </svg>
  );
}

function AutoPodGraphic({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 560 440" className="h-full w-full" aria-hidden="true">
      <rect width="560" height="440" fill="#0c0a14" />
      <rect x="46" y="84" width="140" height="116" rx="16" fill="#161226" stroke={color} strokeWidth="3.5" />
      <text x="116" y="138" textAnchor="middle" fill="#FFF" fontFamily="Alumni Sans, sans-serif" fontSize="26" fontWeight="800">GITHUB</text>
      <text x="116" y="166" textAnchor="middle" fill={color} fontFamily="JetBrains Mono, monospace" fontSize="12">WEBHOOK</text>

      <line x1="188" y1="142" x2="210" y2="142" stroke="#FFF" strokeWidth="4" />

      <rect x="210" y="84" width="140" height="116" rx="16" fill={color} />
      <text x="280" y="138" textAnchor="middle" fill="#000" fontFamily="Alumni Sans, sans-serif" fontSize="26" fontWeight="800">FLASK</text>
      <text x="280" y="166" textAnchor="middle" fill="#000" fontFamily="JetBrains Mono, monospace" fontSize="12">REBUILD</text>

      <line x1="352" y1="142" x2="374" y2="142" stroke="#FFF" strokeWidth="4" />

      <rect x="374" y="84" width="140" height="116" rx="16" fill="#161226" stroke="#44F0F6" strokeWidth="3.5" />
      <text x="444" y="138" textAnchor="middle" fill="#FFF" fontFamily="Alumni Sans, sans-serif" fontSize="26" fontWeight="800">PODMAN</text>
      <text x="444" y="166" textAnchor="middle" fill="#44F0F6" fontFamily="JetBrains Mono, monospace" fontSize="12">REDEPLOY</text>

      <rect x="46" y="236" width="468" height="132" rx="16" fill="#05040a" stroke="#FFF" strokeOpacity="0.24" strokeWidth="2" />
      <text x="74" y="280" fill={color} fontFamily="JetBrains Mono, monospace" fontSize="15">$ POST /webhook -&gt; build queued</text>
      <text x="74" y="310" fill="#44F0F6" fontFamily="JetBrains Mono, monospace" fontSize="15">$ podman restart container</text>
      <text x="74" y="340" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="15">$ sqlite state + monitor active</text>
    </svg>
  );
}

function FlowerHookGraphic({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 560 440" className="h-full w-full" aria-hidden="true">
      <rect width="560" height="440" fill="#120b10" />
      <g transform="translate(280, 178)">
        <g className="petal-spin">
          <circle cx="0" cy="-64" r="46" fill={color} stroke="#000" strokeWidth="4" />
          <circle cx="60" cy="-20" r="46" fill="#FFF" stroke="#000" strokeWidth="4" />
          <circle cx="38" cy="52" r="46" fill={color} stroke="#000" strokeWidth="4" />
          <circle cx="-38" cy="52" r="46" fill="#FFF" stroke="#000" strokeWidth="4" />
          <circle cx="-60" cy="-20" r="46" fill={color} stroke="#000" strokeWidth="4" />
        </g>
        <circle cx="0" cy="0" r="32" fill="#F6DB44" stroke="#000" strokeWidth="4" />
      </g>
      <rect x="64" y="308" width="432" height="72" rx="14" fill="#FFFFFF" />
      <text x="280" y="353" textAnchor="middle" fill="#000" fontFamily="Alumni Sans, sans-serif" fontSize="29" fontWeight="800">THE FLOWER HOOK // HANDMADE CROCHET</text>
    </svg>
  );
}
