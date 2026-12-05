import React from 'react';

/**
 * Renders WebP with progressive JPEG fallback, async decoding, and configurable priority.
 */
export default function SmartImage({
  src,
  alt,
  className = '',
  priority = false,
  width,
  height,
  style
}) {
  const webpSrc = src && src.endsWith('.jpg') ? src.replace(/\.jpg$/i, '.webp') : null;

  return (
    <picture className="smart-picture">
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        style={style}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </picture>
  );
}
