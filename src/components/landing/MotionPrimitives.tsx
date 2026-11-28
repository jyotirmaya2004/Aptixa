'use client';

import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

export const LANDING_MM_CONDITIONS = {
  anyMotion: '(prefers-reduced-motion: no-preference)',
  desktopMotion: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  mobileTabletMotion: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
} as const;

export function prepareSvgStrokeDraw(paths: SVGGeometryElement[]): void {
  for (const path of paths) {
    if (typeof path.getTotalLength !== 'function') continue;
    const len = path.getTotalLength();
    if (!Number.isFinite(len) || len <= 0) continue;
    gsap.set(path, {
      strokeDasharray: len,
      strokeDashoffset: len,
    });
  }
}

export { gsap, ScrollTrigger, useGSAP };
