import React from 'react';

interface RokiLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

/**
 * Transparent gear + chat bubble brand mark for Roki Automations.
 */
export function RokiLogoMark({
  variant = 'light',
  className = 'w-9 h-9',
}: {
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const strokeColor = variant === 'dark' ? '#FFFFFF' : '#141916';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer automation gear silhouette */}
      <path
        d="M21.8 5.2a2.2 2.2 0 0 1 4.4 0l.4 2.6a14.8 14.8 0 0 1 3.7 1.5l2.2-1.6a2.2 2.2 0 0 1 3.1.4l2.1 2.1a2.2 2.2 0 0 1 .4 3.1l-1.6 2.2a14.8 14.8 0 0 1 1.5 3.7l2.6.4a2.2 2.2 0 0 1 0 4.4l-2.6.4a14.8 14.8 0 0 1-1.5 3.7l1.6 2.2a2.2 2.2 0 0 1-.4 3.1l-2.1 2.1a2.2 2.2 0 0 1-3.1.4l-2.2-1.6a14.8 14.8 0 0 1-3.7 1.5l-.4 2.6a2.2 2.2 0 0 1-4.4 0l-.4-2.6a14.8 14.8 0 0 1-3.7-1.5l-2.2 1.6a2.2 2.2 0 0 1-3.1-.4l-2.1-2.1a2.2 2.2 0 0 1-.4-3.1l1.6-2.2a14.8 14.8 0 0 1-1.5-3.7l-2.6-.4a2.2 2.2 0 0 1 0-4.4l2.6-.4a14.8 14.8 0 0 1 1.5-3.7l-1.6-2.2a2.2 2.2 0 0 1 .4-3.1l2.1-2.1a2.2 2.2 0 0 1 3.1-.4l2.2 1.6a14.8 14.8 0 0 1 3.7-1.5l.4-2.6Z"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Chat bubble core in Roki Green */}
      <path
        d="M16.5 18.5C16.5 16.57 18.07 15 20 15h8c1.93 0 3.5 1.57 3.5 3.5v7c0 1.93-1.57 3.5-3.5 3.5h-4.6l-3.7 3.2c-.5.43-1.2.07-1.2-.58V29h-.5c-1.1 0-1.5-.85-1.5-2v-8.5Z"
        fill="#00C853"
      />
      {/* Three qualification check/message lines inside bubble */}
      <circle cx="20.75" cy="22" r="1.25" fill="#121714" />
      <circle cx="24" cy="22" r="1.25" fill="#121714" />
      <circle cx="27.25" cy="22" r="1.25" fill="#121714" />
    </svg>
  );
}

export function RokiLogo({
  variant = 'light',
  size = 'md',
  showText = true,
  className = '',
}: RokiLogoProps) {
  const iconSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#141916]';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <RokiLogoMark variant={variant} className={`${iconSize} shrink-0`} />
      {showText && (
        <span className={`font-display font-bold tracking-tight whitespace-nowrap ${textSize} ${textColor}`}>
          Roki Automations
        </span>
      )}
    </span>
  );
}

/**
 * Subtle green-background emblem accent for the hero backdrop.
 */
export function RokiGreenHeroAccent() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-24 -top-24 sm:-right-12 sm:-top-16 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full bg-[#00C853]/12 flex items-center justify-center blur-[0.5px]"
    >
      <div className="w-[78%] h-[78%] rounded-3xl bg-[#00C853]/14 border border-[#00C853]/20 flex items-center justify-center rotate-6">
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-56 h-56 opacity-25 -rotate-6"
        >
          <path
            d="M54.5 13a5.5 5.5 0 0 1 11 0l1 6.5a37 37 0 0 1 9.2 3.8l5.5-4a5.5 5.5 0 0 1 7.7 1l5.3 5.3a5.5 5.5 0 0 1 1 7.7l-4 5.5a37 37 0 0 1 3.8 9.2l6.5 1a5.5 5.5 0 0 1 0 11l-6.5 1a37 37 0 0 1-3.8 9.2l4 5.5a5.5 5.5 0 0 1-1 7.7l-5.3 5.3a5.5 5.5 0 0 1-7.7 1l-5.5-4a37 37 0 0 1-9.2 3.8l-1 6.5a5.5 5.5 0 0 1-11 0l-1-6.5a37 37 0 0 1-9.2-3.8l-5.5 4a5.5 5.5 0 0 1-7.7-1l-5.3-5.3a5.5 5.5 0 0 1-1-7.7l4-5.5a37 37 0 0 1-3.8-9.2l-6.5-1a5.5 5.5 0 0 1 0-11l6.5-1a37 37 0 0 1 3.8-9.2l-4-5.5a5.5 5.5 0 0 1 1-7.7l5.3-5.3a5.5 5.5 0 0 1 7.7-1l5.5 4a37 37 0 0 1 9.2-3.8l1-6.5Z"
            stroke="#00C853"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M41.5 46.2C41.5 41.4 45.4 37.5 50.2 37.5h19.6c4.8 0 8.7 3.9 8.7 8.7v17.6c0 4.8-3.9 8.7-8.7 8.7H58.3l-9.2 8c-1.2 1.1-3 .2-3-1.4v-6.6h-1.2c-2.6 0-3.4-2-3.4-4.8V46.2Z"
            fill="#00C853"
          />
        </svg>
      </div>
    </div>
  );
}
