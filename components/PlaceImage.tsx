'use client';

import { useEffect, useRef, useState } from 'react';

export default function PlaceImage({
  src,
  alt,
  className = '',
  priority = false,
  aiLabel = false,
}: {
  src: string | null | undefined;
  alt: string;
  className?: string;
  priority?: boolean;
  aiLabel?: boolean;
}) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Снимката може да се зареди преди хидратацията и тогава onLoad не се извиква.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) setLoaded(true);
      else setError(true);
    }
  }, [src]);

  if (!src || error) {
    return (
      <div className={`bg-gradient-to-br from-lime-400/25 via-black to-green-500/20 flex items-center justify-center ${className}`}>
        <span className="text-primary/80 text-sm font-semibold tracking-wide">{alt.slice(0, 28)}</span>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-white/5 animate-pulse" />
      )}
      {/* native img: onError fallback needs a plain element */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
      />
      {aiLabel && (
        <span className="absolute bottom-2 right-2 rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white">
          AI илюстрация
        </span>
      )}
    </div>
  );
}
