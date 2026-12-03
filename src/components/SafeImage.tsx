import React, { useState } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackIcon = 'spa',
  fallbackLabel,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-high via-surface-container to-secondary-container/40 text-primary-container p-4 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackLabel || 'ANCOO Cacao'}
      >
        <span className="material-symbols-outlined text-3xl opacity-60 mb-1">{fallbackIcon}</span>
        {fallbackLabel && (
          <span className="text-xs font-medium text-on-surface-variant line-clamp-1">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || ''}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
      {...rest}
    />
  );
};
