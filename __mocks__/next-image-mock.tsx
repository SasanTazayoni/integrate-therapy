import React from 'react'
import type { ImageProps } from 'next/image'

// Test stand-in for next/image that renders the same loading attributes Next does.
export default function MockImage({
  src,
  alt,
  width,
  height,
  fill,
  preload,
  priority,
  loading,
  // Next-only props that aren't valid <img> attributes:
  quality: _quality,
  placeholder: _placeholder,
  blurDataURL: _blurDataURL,
  unoptimized: _unoptimized,
  overrideSrc: _overrideSrc,
  onLoadingComplete: _onLoadingComplete,
  ...rest
}: ImageProps) {
  const eager = Boolean(preload || priority)
  const resolvedSrc = typeof src === 'string' ? src : 'default' in src ? src.default.src : src.src

  return React.createElement('img', {
    ...rest,
    src: resolvedSrc,
    alt,
    width: fill ? undefined : width,
    height: fill ? undefined : height,
    'data-fill': fill ? 'true' : undefined,
    loading: eager ? 'eager' : (loading ?? 'lazy'),
    fetchPriority: eager ? 'high' : undefined,
  })
}
