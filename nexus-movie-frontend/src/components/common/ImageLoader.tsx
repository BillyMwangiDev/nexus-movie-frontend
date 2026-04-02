import React, { useState } from 'react'

const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjZmZmIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMiIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg=='

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  tmdbPath?: string; // Optional helper for TMDb images
  size?: 'w500' | 'original';
}

export function ImageWithFallback({
  src,
  alt,
  style,
  className,
  tmdbPath,
  size = 'w500',
  ...rest
}: ImageProps) {
  const [didError, setDidError] = useState(false)

  // Construct TMDb URL if tmdbPath is provided, otherwise use src
  const finalSrc = tmdbPath
    ? `https://image.tmdb.org/t/p/${size}${tmdbPath}`
    : src;

  const handleError = () => {
    setDidError(true)
  }

  if (!finalSrc) return null;

  return didError ? (
    <div
      className={`flex items-center justify-center bg-zinc-800 rounded-md overflow-hidden ${className ?? ''}`}
      style={style}
    >
      <img
        src={ERROR_IMG_SRC}
        alt="Error loading poster"
        className="w-12 h-12"
        {...rest}
      />
    </div>
  ) : (
    <img
      src={finalSrc}
      alt={alt}
      className={className}
      style={style}
      {...rest}
      onError={handleError}
    />
  )
}
