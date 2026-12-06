import React from 'react';

/**
 * Renders PNG/JPG/JPEG images with async decoding and configurable LCP priority.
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
  return (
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
  );
}
