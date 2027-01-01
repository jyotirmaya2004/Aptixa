'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { gsap, useGSAP } from '@/lib/gsap';
import { DottedGrid } from './ZomiaPrimitives';

const HeroLottieAnimation = dynamic(
  () =>
    import('./HeroLottieAnimation').then((mod) => mod.HeroLottieAnimation),
  { ssr: false }
);

const AVATAR_INITIALS = ['JB', 'AK', 'PR', 'SN', 'VM'];
const AVATAR_COLORS = [
  'bg-[#0F172A]',
  'bg-[#1E3A8A]',
  'bg-[#DF6951]',
  'bg-[#C5A880]',
  'bg-[#D97706]',
];

export function ZomiaHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.zomia-hero-reveal', {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
        });

        gsap.to('.zomia-hero-float', {
          y: -12,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.zomia-ring-drift', {
          y: 10,
          x: 6,
          duration: 5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="zomia-hero-heading"
      className="relative overflow-hidden bg-[#FFFFFF] pt-14 pb-28 sm:pt-20 sm:pb-36 lg:pt-24 lg:pb-44"
    >
      {/* Top-right sweeping Aptixa indigo/canvas circular arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] sm:h-[680px] sm:w-[680px] rounded-full bg-gradient-to-br from-[#E8EEFF]/80 via-[#F8F9FF] to-transparent"
      />

      {/* Decorative hollow ring dots */}
      <span
        aria-hidden="true"
        className="zomia-ring-drift pointer-events-none absolute top-28 left-8 hidden sm:block h-4 w-4 rounded-full border-[3px] border-[#22C55E]"
      />
      <span
        aria-hidden="true"
        className="zomia-ring-drift pointer-events-none absolute bottom-44 left-12 hidden lg:block h-3.5 w-3.5 rounded-full border-[3px] border-[#F59E0B]"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-6 text-left">
            {/* Learner counter row */}
            <div className="zomia-hero-reveal flex flex-wrap items-center gap-3.5 mb-6">
              <span className="text-base font-semibold text-[#475569]">
                Learners
              </span>
              <div className="flex items-center -space-x-3">
                {AVATAR_INITIALS.map((initials, idx) => (
                  <span
                    key={initials}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white shadow-sm ${AVATAR_COLORS[idx]}`}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <span className="text-lg font-bold text-[#1E3A8A]">56324K+</span>
            </div>

            <h1
              id="zomia-hero-heading"
              className="zomia-hero-reveal text-[clamp(2.35rem,5.4vw,4.25rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#0F172A] mb-6"
            >
              <span className="block whitespace-nowrap">Learn smarter.</span>
              <span className="relative inline-block whitespace-nowrap text-[#1E3A8A]">
                Prepare better.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3.5 text-[#DF6951] pointer-events-none"
                  viewBox="0 0 340 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 12C90 3 230 2 337 10"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="zomia-hero-reveal max-w-[480px] text-[17px] sm:text-[18px] leading-[1.7] text-[#475569] mb-9">
              Structured visual lessons, customizable practice drills, and verified
              previous-year archives engineered for deep conceptual mastery.
            </p>

            {/* Dual CTA buttons */}
            <div className="zomia-hero-reveal flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5">
              <Link
                href="/learn"
                className="inline-flex h-[60px] w-full sm:w-[210px] items-center justify-center gap-3 rounded-[3px] bg-[linear-gradient(90deg,#0F172A_0%,#1E3A8A_100%)] px-6 text-[17px] font-semibold text-white shadow-[0_12px_28px_rgba(30,58,138,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(30,58,138,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2"
              >
                <i className="fa-solid fa-graduation-cap text-base" aria-hidden="true" />
                <span>Start Learning</span>
              </Link>

              <Link
                href="/placement/all"
                className="inline-flex h-[60px] w-full sm:w-[210px] items-center justify-center gap-3 rounded-[3px] border border-[#E2E8F0] bg-white px-6 text-[17px] font-semibold text-[#0F172A] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1E3A8A]/40 hover:text-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2"
              >
                <i className="fa-solid fa-bullseye text-base" aria-hidden="true" />
                <span>Practice Studio</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Aptixa Visual Illustration (no mobile phone photos) */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="zomia-hero-float relative w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[460px] aspect-square flex items-center justify-center">
              <HeroLottieAnimation />
            </div>

            {/* 8x10 lavender dotted-grid */}
            <DottedGrid className="hidden sm:grid absolute -bottom-4 right-2 z-0" />
          </div>
        </div>
      </div>

      {/* Bottom wavy purple band flowing into Working Process */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[64px] sm:h-[96px] lg:h-[120px]"
        >
          <defs>
            <linearGradient id="zomiaHeroWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <path
            d="M0,48 C320,120 720,0 1440,64 L1440,120 L0,120 Z"
            fill="url(#zomiaHeroWave)"
          />
        </svg>
      </div>
    </section>
  );
}
