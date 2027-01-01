'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { VectorArtwork } from './VectorArtwork';
import { gsap, LANDING_MM_CONDITIONS, useGSAP } from './MotionPrimitives';

export function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add(LANDING_MM_CONDITIONS.anyMotion, () => {
        gsap.from('.cta-headline-group, .cta-centerpiece', {
          y: 18,
          opacity: 0.25,
          stagger: 0.08,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: root, start: 'top 86%', once: true },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="final-cta-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] overflow-hidden"
    >
      <div className="mx-auto max-w-[1160px] px-6 lg:px-12 text-center">
        <div className="cta-centerpiece aspect-[16/10] w-full max-w-[400px] mx-auto mb-8">
          <VectorArtwork
            name="completedSteps"
            label="Completed learning milestones scene"
            className="w-full h-full"
          />
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          <h2
            id="final-cta-heading"
            className="cta-headline-group text-[clamp(2rem,4.5vw,3.75rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#0F172A]"
          >
            Your learning journey
            <br />
            <span className="text-[#1E3A8A]">starts here.</span>
          </h2>

          <div className="cta-headline-group pt-1 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/learn"
              className="group inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#0F172A] hover:bg-[#1E3A8A] text-white text-[15px] font-medium transition-all duration-200 min-h-[50px]"
            >
              <span>Start learning</span>
              <ArrowRight
                className="w-0 opacity-0 -translate-x-1 group-hover:w-4 group-hover:ml-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/placement"
              className="group inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#F8F9FF] hover:bg-[#EEF2FF] text-[#0F172A] text-[15px] font-medium transition-all duration-200 min-h-[50px]"
            >
              <span>Sign in</span>
              <ArrowRight
                className="w-0 opacity-0 -translate-x-1 group-hover:w-4 group-hover:ml-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-[#DF6951] shrink-0"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
