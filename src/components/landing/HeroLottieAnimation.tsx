'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { DotLottie } from '@lottiefiles/dotlottie-react';
import { DotLottieReact, setWasmUrl } from '@lottiefiles/dotlottie-react';

let wasmConfigured = false;
if (typeof window !== 'undefined' && !wasmConfigured) {
  setWasmUrl('/wasm/dotlottie-player.wasm');
  wasmConfigured = true;
}

interface HeroLottieAnimationProps {
  src?: string;
  label?: string;
  className?: string;
}

export function HeroLottieAnimation({
  src = '/animations/hero-reading-studying.lottie',
  label = 'Student reading, writing, and studying with books and laptop',
  className = 'w-full h-full',
}: HeroLottieAnimationProps) {
  const playerRef = useRef<DotLottie | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      const instance = playerRef.current;
      if (!instance) return;
      if (event.matches) {
        instance.pause();
      } else {
        instance.play();
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleDotLottieRef = (instance: DotLottie | null) => {
    playerRef.current = instance;
    if (!instance) return;
    instance.addEventListener('load', () => {
      if (prefersReducedMotion) {
        instance.pause();
      }
    });
  };

  return (
    <div className={className} role="img" aria-label={label}>
      <DotLottieReact
        src={src}
        loop={!prefersReducedMotion}
        autoplay={!prefersReducedMotion}
        useFrameInterpolation
        dotLottieRefCallback={handleDotLottieRef}
        className="w-full h-full"
      />
    </div>
  );
}

export default HeroLottieAnimation;
