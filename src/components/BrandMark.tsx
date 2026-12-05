import {useState} from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandMark({size = 'md', className = ''}: BrandMarkProps) {
  const [imgError, setImgError] = useState(false);

  const dimensions =
    size === 'sm' ? 'w-8 h-8 rounded-lg' : size === 'lg' ? 'w-16 h-16 rounded-2xl' : 'w-11 h-11 rounded-xl';

  if (imgError) {
    return (
      <div
        className={`${dimensions} shrink-0 border border-[#333333] bg-black flex items-center justify-center ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" fill="none" className="w-3/5 h-3/5">
          <path
            d="M14 19L23.5 45L32 25.5L40.5 45L50 19"
            stroke="#FFFFFF"
            strokeWidth="5.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      </div>
    );
  }

  return (
    <img
      src="/w-chatting-logo.png"
      alt="W Chatting logo"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${dimensions} shrink-0 border border-[#333333] bg-black object-cover ${className}`}
    />
  );
}
