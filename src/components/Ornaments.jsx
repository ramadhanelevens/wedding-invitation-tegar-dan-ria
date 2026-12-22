export function GununganDivider({ className = '', breathing = false, dark = false }) {
  const accent = dark ? 'text-sogan' : 'text-gold';
  const lineFrom = dark ? 'to-sogan/45' : 'to-gold/60';

  return (
    <div
      className={`flex items-center justify-center gap-4 py-6 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-14 sm:w-24 bg-gradient-to-r from-transparent ${lineFrom}`} />
      <svg
        width="34"
        height="48"
        viewBox="0 0 34 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${accent} ${breathing ? 'gunungan-breathing' : ''}`}
      >
        <path
          d="M17 2C14.5 9 8 15 6 24C4.7 29.8 6.5 36.5 11 40H23C27.5 36.5 29.3 29.8 28 24C26 15 19.5 9 17 2Z"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path d="M17 8V40" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.8" />
        <path
          d="M17 17C14 19 11.5 21.5 10.5 24.5M17 17C20 19 22.5 21.5 23.5 24.5"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />
        <path
          d="M17 24C13.5 26 11 28.5 9.5 32M17 24C20.5 26 23 28.5 24.5 32"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />
        <path
          d="M8.5 40H25.5M11 43.5H23M14 46H20"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <span className={`h-px w-14 sm:w-24 bg-gradient-to-l from-transparent ${lineFrom}`} />
    </div>
  );
}

export function GununganCrest({ className = '', size = 84 }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.32)}
      viewBox="0 0 84 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M42 4C34 22 14 38 9 62C5.5 79 12 94 24 102H60C72 94 78.5 79 75 62C70 38 50 22 42 4Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M42 14C36 28 21 41 17 61C14.5 74 19 86 29 94H55C65 86 69.5 74 67 61C63 41 48 28 42 14Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <path d="M42 18V100" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.85" />
      <path
        d="M42 38C34 43 27 50 24 58M42 38C50 43 57 50 60 58"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <path
        d="M42 54C32 59 24 66 20 76M42 54C52 59 60 66 64 76"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <path
        d="M28 84C33 78 37 74 42 74C47 74 51 78 56 84"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.75"
      />
      <path
        d="M18 102H66M25 107H59"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WayangPairAccent({ className = '' }) {
  return (
    <div
      className={`pointer-events-none flex items-end justify-center gap-3 sm:gap-5 ${className}`}
      aria-hidden="true"
    >
      {/* Left gentle botanical/wayang leaf */}
      <svg
        width="54"
        height="72"
        viewBox="0 0 54 72"
        fill="none"
        className="ornament-sway-left text-gold/80"
      >
        <path
          d="M42 68C38 50 28 32 10 14M28 42C20 40 12 42 6 48M32 34C28 24 28 14 34 6M22 50C14 52 8 56 4 64"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx="10" cy="14" r="3" fill="currentColor" fillOpacity="0.5" />
        <circle cx="34" cy="6" r="2.5" fill="currentColor" fillOpacity="0.45" />
      </svg>

      <GununganCrest size={62} className="text-gold/90" />

      {/* Right gentle botanical/wayang leaf */}
      <svg
        width="54"
        height="72"
        viewBox="0 0 54 72"
        fill="none"
        className="ornament-sway-right text-gold/80"
      >
        <path
          d="M12 68C16 50 26 32 44 14M26 42C34 40 42 42 48 48M22 34C26 24 26 14 20 6M32 50C40 52 46 56 50 64"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx="44" cy="14" r="3" fill="currentColor" fillOpacity="0.5" />
        <circle cx="20" cy="6" r="2.5" fill="currentColor" fillOpacity="0.45" />
      </svg>
    </div>
  );
}

export function TornPaperEdge({
  direction = 'top',
  colorClass = 'bg-parchment',
  className = '',
}) {
  const edgeClass = direction === 'top' ? 'torn-edge-top -mb-px' : 'torn-edge-bottom -mt-px';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative z-10 h-6 w-full ${colorClass} ${edgeClass} ${className}`}
    />
  );
}

export function BatikWatermark({
  variant = 'kawung',
  opacity = 0.06,
  className = '',
}) {
  const safeOpacity = Math.min(0.08, Math.max(0.05, opacity));
  const patternClass =
    variant === 'parang' ? 'batik-parang-watermark' : 'batik-kawung-watermark';

  return (
    <div
      className={`pointer-events-none absolute inset-0 ${patternClass} ${className}`}
      style={{ opacity: safeOpacity }}
      aria-hidden="true"
    />
  );
}
