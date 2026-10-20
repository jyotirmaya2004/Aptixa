'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { gsap, useGSAP } from '@/lib/gsap';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-fade', {
          y: 24,
          opacity: 0,
          duration: 1.0,
          ease: 'power3.out',
          stagger: 0.1,
        });

        gsap.from('.hero-image-wrap', {
          scale: 0.96,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          delay: 0.15,
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Minimal Typography & Direct CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Minimal Eyebrow */}
            <span className="hero-fade block font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#DF6951]">
              Standardized Placement Assessments
            </span>

            {/* Headline with Signature Accent */}
            <h1 className="hero-fade font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-bold leading-[1.1] sm:leading-[1.08] tracking-tight text-[#181E4B]">
              Practice,{' '}
              <span className="relative whitespace-nowrap inline-block">
                <span className="relative z-10">master</span>
                <svg
                  className="absolute -bottom-1.5 left-0 w-full text-[#DF6951] -z-0 pointer-events-none opacity-85"
                  viewBox="0 0 255 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M3 13.5C45.5 4.5 130 -1.5 252 14"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              and excel.
            </h1>

            {/* Minimal, Crisp Subtitle */}
            <p className="hero-fade font-sans text-sm sm:text-base text-[#5E6282] leading-[1.75] max-w-lg">
              3,990+ verified questions across quantitative aptitude, logical reasoning, and technical tracks from prescribed competitive textbooks.
            </p>

            {/* Direct Action Row */}
            <div className="hero-fade pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="/practice"
                className="inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-[#F1A501] hover:bg-[#E09600] text-white font-sans text-sm sm:text-base font-semibold shadow-[0_8px_20px_rgba(241,165,1,0.22)] hover:shadow-[0_12px_26px_rgba(241,165,1,0.3)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Start Practice</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/books"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-white hover:bg-slate-50 text-[#181E4B] font-sans text-sm sm:text-base font-semibold border border-slate-200/90 hover:-translate-y-0.5 transition-all duration-200"
              >
                <BookOpen size={16} className="text-[#DF6951]" aria-hidden="true" />
                <span>Explore Textbooks</span>
              </Link>
            </div>

            {/* Clean Open Metrics Row (Zero Box Structure) */}
            <div className="hero-fade pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-xs text-[#5E6282]">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DF6951]" aria-hidden="true" />
                <span>36 Standard Chapters</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F1A501]" aria-hidden="true" />
                <span>3,990 Verified MCQs</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>Step-by-Step Derivations</span>
              </span>
            </div>
          </div>

          {/* Right Column: Hero Visual (Desktop Only) */}
          <div className="hidden lg:flex lg:col-span-5 relative justify-center lg:justify-end">
            <div className="hero-image-wrap relative w-full max-w-[440px]">
              {/* Subtle ambient lighting */}
              <div
                className="pointer-events-none absolute inset-x-6 top-8 bottom-4 rounded-full bg-gradient-to-tr from-slate-200/30 via-amber-50/20 to-transparent blur-3xl -z-10"
                aria-hidden="true"
              />

              {/* Central Scholar Photograph */}
              <div className="relative aspect-[3/4] w-full flex items-end justify-center select-none">
                <Image
                  src="/images/hero-candidate.png"
                  alt="Student preparing for placement examinations"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-contain object-bottom drop-shadow-[0_16px_28px_rgba(24,30,75,0.07)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
