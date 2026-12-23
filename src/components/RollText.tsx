interface RollTextProps {
  text: string;
  hoverText?: string;
}

export function RollText({ text, hoverText }: RollTextProps) {
  const topChars = Array.from(text);
  const bottomChars = Array.from(hoverText ?? text);
  const len = Math.max(topChars.length, bottomChars.length);

  return (
    <span className="roll-link" aria-label={text}>
      {Array.from({ length: len }).map((_, i) => {
        const top = topChars[i] === ' ' ? '\u00A0' : (topChars[i] ?? '\u00A0');
        const bottom = bottomChars[i] === ' ' ? '\u00A0' : (bottomChars[i] ?? '\u00A0');
        return (
          <span
            key={i}
            aria-hidden="true"
            className="roll-char"
            style={{ ['--d' as string]: `${i * 18}ms` }}
          >
            <span className="roll-char-inner">
              <span>{top}</span>
              <span>{bottom}</span>
            </span>
          </span>
        );
      })}
    </span>
  );
}
