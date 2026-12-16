interface RoyalAcademyLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'mark' | 'full';
  className?: string;
}

/**
 * Reusable Royal Academy inline vector logo mark/emblem with crisp white plate
 * so blue (#2B2F8F) and red (#E0262F) strokes render instantaneously with zero path issues.
 */
export function RoyalAcademyLogo({
  size = 'md',
  variant = 'mark',
  className = '',
}: RoyalAcademyLogoProps) {
  const sizeClass =
    size === 'sm'
      ? 'h-10 w-10 rounded-xl p-1.5'
      : size === 'lg'
        ? variant === 'full'
          ? 'h-20 w-20 rounded-2xl p-2'
          : 'h-14 w-14 rounded-2xl p-2'
        : 'h-10 w-10 sm:h-12 sm:w-12 rounded-xl p-1.5';

  return (
    <div
      role="img"
      aria-label="Royal Academy Logo"
      className={`group/logo relative flex shrink-0 items-center justify-center overflow-hidden bg-white shadow-sm ring-1 ring-[#D6B46A]/65 transition-transform duration-300 group-hover:scale-105 group-hover/logo:scale-105 ${sizeClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full w-3/4 -skew-x-12 bg-gradient-to-r from-transparent via-[#2B2F8F]/18 to-transparent transition-transform duration-700 group-hover:translate-x-[320%] group-hover/logo:translate-x-[320%]"
      />

      {variant === 'full' ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 220 225"
          fill="none"
          className="relative z-10 h-full w-full"
        >
          <g transform="translate(36.7, 4) scale(1.48)">
            <path
              fill="#2B2F8F"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M16 10 H63 L27 46 V55 H16 V10 Z M26.5 20 V36 L43 20 H26.5 Z"
            />
            <path fill="#E0262F" d="M27 56 L65 18 V30 L27 68 V56 Z" />
            <path
              fill="#2B2F8F"
              d="M44 58 L53 49 C60 60 63 73 64 88 H52 C51 74 48 65 44 58 Z"
            />
            <path
              fill="#E0262F"
              d="M72 10 H83 V88 H71 C69 72 64 59 56 47 L64 39 C68 45 71 51 72 56 V10 Z"
            />
          </g>
          <text
            x="110"
            y="174"
            textAnchor="middle"
            fill="#E0262F"
            fontFamily="Georgia, 'Playfair Display', 'Times New Roman', serif"
            fontWeight="800"
            fontSize="40"
            letterSpacing="2.2"
          >
            ROYAL
          </text>
          <rect x="48" y="185" width="124" height="27" rx="3" fill="#2B2F8F" />
          <text
            x="110"
            y="203.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Inter', system-ui, -apple-system, sans-serif"
            fontWeight="700"
            fontSize="14.5"
            letterSpacing="4"
          >
            ACADEMY
          </text>
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="10 4 80 90"
          fill="none"
          className="relative z-10 h-full w-full"
        >
          <path
            fill="#2B2F8F"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 10 H63 L27 46 V55 H16 V10 Z M26.5 20 V36 L43 20 H26.5 Z"
          />
          <path fill="#E0262F" d="M27 56 L65 18 V30 L27 68 V56 Z" />
          <path
            fill="#2B2F8F"
            d="M44 58 L53 49 C60 60 63 73 64 88 H52 C51 74 48 65 44 58 Z"
          />
          <path
            fill="#E0262F"
            d="M72 10 H83 V88 H71 C69 72 64 59 56 47 L64 39 C68 45 71 51 72 56 V10 Z"
          />
        </svg>
      )}
    </div>
  );
}
