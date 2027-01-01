'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '@/lib/gsap';
import { SectionEyebrow, SignatureHeading } from './ZomiaPrimitives';

const OFFER_FEATURES = [
  {
    id: 'syllabus',
    title: 'Curated 10-Branch Syllabus',
    description:
      'Navigate structured chapters, visual concept slides, and interactive tasks without distraction.',
    iconColor: 'text-[#F59E0B]',
  },
  {
    id: 'practice',
    title: 'Equal-Tag Practice Studio',
    description:
      'Configure custom drills by topic, difficulty, and pacing with instant 6-part rationales.',
    iconColor: 'text-[#22C55E]',
  },
  {
    id: 'pyq',
    title: 'Verified PYQ & SM-2 Queue',
    description:
      'Solve authentic commission archives and retain formulas with spaced-repetition scheduling.',
    iconColor: 'text-[#38BDF8]',
  },
];

export function ZomiaOfferSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.zomia-offer-row', {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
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
      aria-labelledby="zomia-offer-heading"
      className="relative bg-[#FFFFFF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
          {/* Left: Aptixa Web Workspace Preview over soft lavender blob (no phone mockup) */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 sm:-inset-6 rounded-[44%_56%_48%_52%/52%_44%_56%_48%] bg-[#E8EEFF]/80"
            />
            <div className="relative z-10 w-full overflow-hidden rounded-[4px] bg-white p-2.5 shadow-[0_18px_50px_rgba(15,23,42,0.1)] ring-1 ring-[#0F172A]/5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px]">
                <Image
                  src="/images/screenshots/practice-studio.png"
                  alt="Aptixa Practice Studio web workspace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right: Eyebrow, Heading, 3 interactive feature rows */}
          <div className="lg:col-span-6">
            <SectionEyebrow label="What We Offer" />
            <SignatureHeading
              id="zomia-offer-heading"
              as="h2"
              lightText="Manage"
              boldText="Your Daily Study Very Easily"
              className="text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.2] text-[#0F172A] mb-8"
            />

            <div className="divide-y divide-[#E2E8F0]">
              {OFFER_FEATURES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    tabIndex={0}
                    className={`zomia-offer-row flex items-start gap-5 p-6 sm:p-[30px] transition-colors duration-200 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                      isActive ? 'bg-[#F8F9FF]' : 'bg-transparent hover:bg-[#F8F9FF]/80'
                    }`}
                  >
                    <i
                      className={`fa-solid fa-circle-check text-[28px] shrink-0 mt-0.5 ${item.iconColor}`}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-[22px] sm:text-[24px] font-bold text-[#0F172A] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[17px] leading-[1.7] text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
