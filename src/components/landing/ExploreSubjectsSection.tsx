'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CURATED_LANDING_SUBJECTS, type LandingSubjectSpec } from '@/lib/landing/assets';
import { VectorArtwork } from './VectorArtwork';
import { gsap, LANDING_MM_CONDITIONS, useGSAP } from './MotionPrimitives';

export function ExploreSubjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const resolvedSubjects: LandingSubjectSpec[] = CURATED_LANDING_SUBJECTS;

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add(LANDING_MM_CONDITIONS.anyMotion, () => {
        gsap.from('.world-subject-node', {
          y: 22,
          opacity: 0.2,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.world-subjects-stage',
            start: 'top 86%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="world-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#F8F9FF] overflow-hidden"
    >
      <div className="mx-auto max-w-[1220px] px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 lg:mb-14">
          <h2
            id="world-heading"
            className="text-[clamp(1.85rem,4vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0F172A]"
          >
            Explore the learning world.
          </h2>

          <Link
            href="/learn"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1E3A8A] hover:text-[#DF6951] transition-colors shrink-0"
          >
            <span>All subjects</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="world-subjects-stage grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-10 gap-y-12 items-start">
          {resolvedSubjects.map((item, idx) => {
            const spanClass =
              idx < 3
                ? 'lg:col-span-2'
                : idx === 3
                ? 'lg:col-span-2 lg:col-start-2'
                : 'lg:col-span-2';

            return (
              <Link
                key={item.slug}
                href={item.href}
                className={`world-subject-node group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-2xl ${spanClass}`}
              >
                <div className="aspect-[4/3] w-full transition-transform duration-300 group-hover:-translate-y-1.5">
                  <VectorArtwork
                    name={item.vectorKey}
                    label={`${item.title} educational illustration`}
                  />
                </div>

                <div className="pt-3 flex items-center justify-between gap-2">
                  <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#0F172A] group-hover:text-[#1E3A8A] transition-colors">
                    {item.title}
                  </h3>
                  <ArrowRight
                    className="w-4 h-4 text-[#DF6951] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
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
