import React, { useId } from 'react';

interface InfinityLogoProps {
  className?: string;
}

export const InfinityLogo: React.FC<InfinityLogoProps> = ({
  className = 'w-11 h-7',
}) => {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 120 60"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C084FC" />
          <stop offset="55%" stopColor="#9B35FF" />
          <stop offset="100%" stopColor="#FFD95C" />
        </linearGradient>
      </defs>
      <path
        d="M32 30c0-13 11-20 21-20 12 0 18 12 24 20s12 20 24 20c10 0 21-7 21-20s-11-20-21-20c-12 0-18 12-24 20s-12 20-24 20c-10 0-21-7-21-20z"
        transform="translate(-17 0)"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
};
