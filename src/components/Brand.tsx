// Original text wordmark for this concept site (not TCF's official logo).
export function Mark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="mark">
      <rect width="32" height="32" rx="8" fill="currentColor" />
      <circle cx="16" cy="16" r="8" fill="none" stroke="var(--red)" strokeWidth="4" strokeDasharray="40 11" transform="rotate(-30 16 16)" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <Mark />
      <span className="wordmark__text">
        <b>TCF</b>
        <small>The Citizens Foundation</small>
      </span>
    </span>
  );
}

export function Arrow() {
  return <span className="arrow" aria-hidden="true">→</span>;
}

export function ExtIcon() {
  return <span className="ext" aria-hidden="true">↗</span>;
}
