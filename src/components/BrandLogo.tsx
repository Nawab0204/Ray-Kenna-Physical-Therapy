import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
  className = '',
}) => {
  if (compact) {
    return (
      <span className={`inline-flex items-center shrink-0 select-none ${className}`}>
        <img
          src="/rk-emblem.png"
          alt="Ray Kenna Physical Therapy Emblem"
          className="h-11 w-11 rounded-full object-contain bg-white p-0.5 shadow-xs"
        />
      </span>
    );
  }

  const isLightSurfaceNeeded = variant === 'light';

  return (
    <span
      className={`inline-flex items-center shrink-0 select-none ${
        isLightSurfaceNeeded ? 'bg-white rounded-xl px-3 py-1.5 shadow-sm' : ''
      } ${className}`}
    >
      <img
        src="/ray-kenna-logo.png"
        alt="Ray Kenna Physical Therapy"
        className="h-11 sm:h-12 w-auto max-w-[200px] sm:max-w-[230px] object-contain"
      />
    </span>
  );
};
