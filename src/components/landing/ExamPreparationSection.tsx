'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { VectorArtwork } from './VectorArtwork';
import { gsap, LANDING_MM_CONDITIONS, useGSAP } from './MotionPrimitives';
import { cn } from '@/lib/utils';

const EXAM_STEPS = [
  { key: 'concept', label: 'Concept', vector: 'conceptAnswered' as const, href: '/learn' },
  { key: 'practice', label: 'Practice', vector: 'onlineTest' as const, href: '/placement/all' },
  { key: 'pyqs', label: 'PYQs', vector: 'puzzleSolved' as const, href: '/pyq' },
  { key: 'mock', label: 'Mock Test', vector: 'logicTarget' as const, href: '/quiz/quantitative' },
  { key: 'review', label: 'Review', vector: 'growthAnalytics' as const, href: '/learn/progress' },
] as const;

export function ExamPreparationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStepIdx, setActiveStepIdx] = useState(2);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add(LANDING_MM_CONDITIONS.anyMotion, () => {
        gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 86%', once: true },
        })
          .from('.exam-stage-node', { scale: 0.94, opacity: 0.3, stagger: 0.05, duration: 0.35 });
      });
    },
    { scope: sectionRef }
  );

  const activeStep = EXAM_STEPS[activeStepIdx] ?? EXAM_STEPS[0]!;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="exam-prep-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] overflow-hidden"
    >
      <div className="mx-auto max-w-[1220px] px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2
              id="exam-prep-heading"
              className="text-[clamp(1.85rem,4vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0F172A]"
            >
              Prepare with purpose.
            </h2>
            <p className="text-[15px] font-normal text-[#475569] mt-2">
              Practice. Evaluate. Improve.
            </p>
          </div>

          <Link
            href={activeStep.href}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1E3A8A] hover:text-[#DF6951] transition-colors shrink-0"
          >
            <span>Open {activeStep.label}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative mb-10">
          <div className="flex flex-wrap md:grid md:grid-cols-5 gap-2.5">
            {EXAM_STEPS.map((step, idx) => {
              const isSelected = idx === activeStepIdx;
              return (
                <button
                  key={step.key}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={cn(
                    'exam-stage-node group flex items-center md:justify-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium transition-colors duration-200 cursor-pointer',
                    isSelected
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-[#F8F9FF] text-[#475569] hover:bg-[#EEF2FF] hover:text-[#0F172A]'
                  )}
                >
                  <span
                    className={cn(
                      'w-2 h-2 rounded-full',
                      isSelected ? 'bg-[#DF6951]' : 'bg-[#CBD5E1] group-hover:bg-[#1E3A8A]'
                    )}
                    aria-hidden="true"
                  />
                  <span>{step.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] w-full max-w-[460px] mx-auto">
              <VectorArtwork
                name={activeStep.vector}
                label={`${activeStep.label} stage illustration`}
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="aspect-[4/3] w-full max-w-[320px]">
              <VectorArtwork
                name="growthAnalytics"
                label="Exam readiness analytics and progression illustration"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
