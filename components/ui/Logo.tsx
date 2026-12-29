type LogoProps = { className?: string; title?: string };

/** "AT" monogram. Same artwork as app/icon.svg, kept in code so it scales and inherits size. */
export function Logo({ className = "h-9 w-9", title = "Asmita Tripathi" }: LogoProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label={title}>
      <defs>
        <linearGradient id="at-logo-t" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#0f172a" />
      <g fill="none" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 46 22.5 18 33 46M16.5 35.5h12" stroke="#ffffff" />
        <path d="M36 18h17M44.5 18v28" stroke="url(#at-logo-t)" />
      </g>
    </svg>
  );
}
