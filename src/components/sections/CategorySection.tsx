'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { gsap, useGSAP } from '@/lib/gsap';
import type { Category } from '@/types';

export interface CategorySectionProps {
  categories: Category[];
}

export function CategorySection({ categories }: CategorySectionProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.track-header', {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
          },
          y: 20,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
        });

        gsap.from('.track-row', {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-12 sm:py-20 lg:py-24 bg-transparent relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section Header - Clean, Minimal, Non-Meshy */}
        <div className="track-header max-w-4xl mx-auto mb-8 sm:mb-12">
          <span className="block font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#DF6951] mb-2">
            Curricula
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#181E4B]">
            Assessment Tracks
          </h2>
        </div>

        {/* Open Editorial List (Zero Box Structure, No Rigid Cards or Heavy Shadows) */}
        <div className="max-w-4xl mx-auto space-y-2">
          {categories.map((cat, idx) => {
            const indexStr = String(idx + 1).padStart(2, '0');

            return (
              <Link
                key={cat.id}
                href={`/quiz/${cat.id}`}
                className="track-row group flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 py-6 px-4 sm:px-8 hover:bg-white/80 rounded-2xl transition-all duration-200 cursor-pointer"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#DF6951]">
                      {indexStr}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="font-sans text-[0.6875rem] font-bold uppercase tracking-wider text-[#5E6282]">
                      {cat.topics.length} Key Topics
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#181E4B] group-hover:text-[#DF6951] transition-colors leading-tight">
                    {cat.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-[#5E6282] max-w-xl line-clamp-1 sm:line-clamp-2">
                    {cat.description}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider text-[#181E4B] group-hover:text-[#DF6951] transition-colors shrink-0 pt-1 sm:pt-0">
                  <span>Start Track</span>
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-1 transition-transform duration-200"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
