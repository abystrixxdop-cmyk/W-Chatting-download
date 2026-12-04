interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandMark({size = 'md', className = ''}: BrandMarkProps) {
  const dimensions =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-16 h-16' : 'w-11 h-11';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#047857" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#10B981"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path
        d="M16 20.5C16 17.4624 18.4624 15 21.5 15H42.5C45.5376 15 48 17.4624 48 20.5V36.5C48 39.5376 45.5376 42 42.5 42H29.5L20 49.5V42H19.5C17.567 42 16 40.433 16 38.5V20.5Z"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M23.5 24.5L27.5 34L32 26.75L36.5 34L40.5 24.5"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
