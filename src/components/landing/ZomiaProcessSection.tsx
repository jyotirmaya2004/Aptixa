'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { gsap, useGSAP } from '@/lib/gsap';
import { SectionEyebrow, SignatureHeading } from './ZomiaPrimitives';

const PROCESS_STEPS = [
  {
    id: 'learn',
    icon: 'fa-solid fa-book-open',
    title: 'Visual Concept Slides',
    description:
      'Master core theories, mind maps, and worked examples across 10 structured disciplines.',
    href: '/learn',
  },
  {
    id: 'practice',
    icon: 'fa-solid fa-layer-group',
    title: 'Practice & PYQ Drills',
    description:
      'Build custom timed sessions or solve verified commission previous-year questions.',
    href: '/placement/all',
  },
  {
    id: 'revision',
    icon: 'fa-solid fa-brain',
    title: 'SM-2 Memory Retention',
    description:
      'Lock in formulas and axioms with spaced-repetition flashcards and progress analytics.',
    href: '/learn/revision',
  },
];

export function ZomiaProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.zomia-process-item', {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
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
      aria-labelledby="zomia-process-heading"
      className="relative bg-[linear-gradient(90deg,#0F172A_0%,#1E3A8A_100%)] py-20 sm:py-28 text-white"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <div className="max-w-2xl mb-14 sm:mb-16">
          <SectionEyebrow label="Working Process" light />
          <SignatureHeading
            id="zomia-process-heading"
            as="h2"
            lightText="How Does"
            boldText="Aptixa Work"
            className="text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.2] text-white"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
          {PROCESS_STEPS.map((step) => (
            <div key={step.id} className="zomia-process-item flex flex-col items-start">
              <div className="mb-6 flex h-[62px] w-[62px] items-center justify-center rounded-full bg-white/15 text-white">
                <i className={`${step.icon} text-2xl`} aria-hidden="true" />
              </div>

              <h3 className="text-[24px] font-bold leading-snug text-white mb-3">
                {step.title}
              </h3>

              <p className="text-[17px] leading-[1.7] text-white/85 mb-5">
                {step.description}
              </p>

              <Link
                href={step.href}
                className="inline-flex items-center gap-2 border-b-2 border-white pb-1 text-base font-bold text-white transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Read More</span>
                <i className="fa-solid fa-arrow-right text-sm" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
