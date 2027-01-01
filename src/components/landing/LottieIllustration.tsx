'use client';

import React, { useEffect, useRef, useState } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import type { LandingVectorKey } from '@/lib/landing/assets';
import { VectorArtwork } from './VectorArtwork';

interface LottieIllustrationProps {
  src: string;
  fallbackVector: LandingVectorKey;
  label: string;
  className?: string;
  speed?: number;
}

export function LottieIllustration({
  src,
  fallbackVector,
  label,
  className = 'w-full h-full',
  speed = 0.85,
}: LottieIllustrationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [lottieLoaded, setLottieLoaded] = useState(false);
  const [lottieFailed, setLottieFailed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div
        className={`w-full h-full transition-opacity duration-300 ${
          lottieLoaded && !lottieFailed ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <VectorArtwork name={fallbackVector} label={label} />
      </div>

      {isVisible && !lottieFailed && !prefersReducedMotion && (
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            lottieLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <DotLottieReact
            src={src}
            loop={false}
            autoplay={false}
            speed={speed}
            dotLottieRefCallback={(dotLottie) => {
              if (!dotLottie) return;
              dotLottie.addEventListener('load', () => {
                dotLottie.pause();
                setLottieLoaded(true);
              });
              dotLottie.addEventListener('loadError', () => setLottieFailed(true));
            }}
            aria-label={label}
            className="w-full h-full"
          />
        </div>
      )}
    </div>
  );
}
