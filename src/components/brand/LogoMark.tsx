interface LogoMarkProps {
  className?: string;
  tone?: 'dark' | 'light';
}

/**
 * Clean architectural Ready To Scale geometric brand mark.
 * Uses crisp monochrome carbon or white depending on surface contrast.
 */
export function LogoMark({ className = 'h-7 w-7', tone = 'dark' }: LogoMarkProps) {
  const isLight = tone === 'light';
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="6"
        fill={isLight ? '#FFFFFF' : '#111111'}
      />
      <path
        d="M11 26V10.5H19.4C22.4 10.5 24.3 12 24.3 14.8C24.3 16.9 23.1 18.4 21.1 18.9L25.2 26H21.2L17.6 19.3H14.5V26H11ZM14.5 16.5H18.9C20.2 16.5 20.9 15.8 20.9 14.8C20.9 13.8 20.2 13.2 18.9 13.2H14.5V16.5Z"
        fill={isLight ? '#111111' : '#FFFFFF'}
      />
      <path
        d="M22.5 8.5H27V13"
        stroke={isLight ? '#1D4ED8' : '#60A5FA'}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
