import React, { useState } from 'react';
import { EmblemLogo } from './EmblemLogo';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel = 'Cabinet Dr Younes Jeddin · Kénitra',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-lowest via-surface-container to-surface-container-high text-on-surface p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <EmblemLogo variant="dark" className="w-20 h-20 opacity-80 mb-3" />
        <span className="font-display-face text-sm font-semibold text-primary">
          {fallbackLabel}
        </span>
        <span className="text-xs text-on-surface-variant mt-1 max-w-xs">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
