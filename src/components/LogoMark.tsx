interface LogoMarkProps {
  className?: string;
  color?: string;
  accent?: string;
}

/**
 * Custom bold geometric monogram for Dineshlingam ("d" + "l") built from
 * rounded pill/arch verticals in the Swiss editorial style.
 */
export function LogoMark({ className = 'h-9 w-auto', color = '#000000', accent = '#000000' }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 88 56"
      fill="none"
      className={className}
      role="img"
      aria-label="Dineshlingam monogram"
    >
      {/* Left bowl of lowercase d */}
      <rect x="4" y="20" width="18" height="32" rx="9" fill={color} />
      {/* Tall stem of lowercase d */}
      <rect x="26" y="4" width="18" height="48" rx="9" fill={color} />
      {/* Cutout dot inside bowl for crisp contrast */}
      <circle cx="13" cy="36" r="3.5" fill="var(--brand-bg, #2B47FF)" />
      {/* Rounded arch connecting to l */}
      <rect x="48" y="14" width="14" height="38" rx="7" fill={accent} />
      {/* Short terminal pill */}
      <rect x="66" y="34" width="18" height="18" rx="9" fill={accent} />
    </svg>
  );
}
