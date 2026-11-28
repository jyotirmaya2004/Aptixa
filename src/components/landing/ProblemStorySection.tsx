'use client';

import React, { useRef, useState } from 'react';
import { VectorArtwork } from './VectorArtwork';
import { gsap, LANDING_MM_CONDITIONS, useGSAP } from './MotionPrimitives';
import { cn } from '@/lib/utils';

const STUDY_PATHS = [
  { label: 'Notes', startX: -28, startY: -18, startRot: -11 },
  { label: 'Formulas', startX: 18, startY: 22, startRot: 9 },
  { label: 'Questions', startX: -14, startY: 16, startRot: -7 },
  { label: 'Revision', startX: 24, startY: -20, startRot: 12 },
];

export function ProblemStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [organized, setOrganized] = useState(false);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add(LANDING_MM_CONDITIONS.desktopMotion, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top 72%',
            end: 'center 40%',
            scrub: 0.7,
            onUpdate: (self) => {
              setOrganized(self.progress > 0.55);
            },
          },
        });

        tl.fromTo(
          '.problem-slip',
          {
            x: (i: number) => STUDY_PATHS[i]?.startX ?? 0,
            y: (i: number) => STUDY_PATHS[i]?.startY ?? 0,
            rotation: (i: number) => STUDY_PATHS[i]?.startRot ?? 0,
            opacity: 0.72,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            stagger: 0.06,
            ease: 'power2.out',
          },
          0
        );
      });

      mm.add(LANDING_MM_CONDITIONS.mobileTabletMotion, () => {
        gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 84%', once: true },
          onComplete: () => setOrganized(true),
        })
          .from('.problem-slip', { y: 16, opacity: 0.4, stagger: 0.07, duration: 0.45 });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="section-problem"
      ref={sectionRef}
      aria-labelledby="problem-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#F8F9FF] overflow-hidden"
    >
      <div className="mx-auto max-w-[1220px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2
              id="problem-heading"
              className="text-[clamp(1.85rem,4vw,3.35rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0F172A]"
            >
              <span className={cn('block transition-colors duration-300', organized ? 'text-[#94A3B8]' : 'text-[#0F172A]')}>
                Too much to study?
              </span>
              <span className={cn('block mt-1 transition-colors duration-300', organized ? 'text-[#1E3A8A]' : 'text-[#64748B]')}>
                One clear learning path.
              </span>
            </h2>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-white p-1" role="group" aria-label="View comparison">
              <button
                type="button"
                onClick={() => setOrganized(false)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer',
                  !organized ? 'bg-[#0F172A] text-white' : 'text-[#64748B] hover:text-[#0F172A]'
                )}
              >
                Scattered
              </button>
              <button
                type="button"
                onClick={() => setOrganized(true)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer',
                  organized ? 'bg-[#1E3A8A] text-white' : 'text-[#64748B] hover:text-[#0F172A]'
                )}
              >
                Structured
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {STUDY_PATHS.map((item, idx) => (
                <div
                  key={item.label}
                  className={cn(
                    'problem-slip rounded-2xl px-4 py-3.5 text-center transition-colors duration-300',
                    organized ? 'bg-white text-[#0F172A]' : 'bg-white/75 text-[#64748B]'
                  )}
                >
                  <span className="block text-[11px] font-semibold text-[#DF6951] mb-1">
                    0{idx + 1}
                  </span>
                  <span className="text-[14px] font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full max-w-[460px] mx-auto">
              <VectorArtwork
                name={organized ? 'conceptAnswered' : 'onlineTest'}
                label="From scattered study materials to one clear structured learning path"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
