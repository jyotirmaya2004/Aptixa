'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { gsap, useGSAP } from '@/lib/gsap';
import { SectionEyebrow, SignatureHeading } from './ZomiaPrimitives';

const EXAM_TRACKS = [
  { name: 'SSC CGL', icon: 'fa-solid fa-landmark' },
  { name: 'IBPS PO', icon: 'fa-solid fa-building-columns' },
  { name: 'UPSC CSAT', icon: 'fa-solid fa-scale-balanced' },
  { name: 'RRB NTPC', icon: 'fa-solid fa-train' },
  { name: 'CAT & XAT', icon: 'fa-solid fa-chart-line' },
];

const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Aptixa transformed how I prepare for quantitative aptitude. The visual concept slides and instant 6-part explanations helped me cut my solving time in half.',
    name: 'Aarav Kulkarni',
    role: 'SSC CGL Aspirant',
    initials: 'AK',
    avatarBg: 'bg-[#0F172A]',
  },
  {
    id: 't2',
    quote:
      'The PYQ Archive and SM-2 revision queue keep every formula fresh without manual tracking. It feels calm, focused, and built for serious exam preparation.',
    name: 'Priya Nair',
    role: 'IBPS PO Candidate',
    initials: 'PN',
    avatarBg: 'bg-[#1E3A8A]',
  },
];

export function ZomiaClientsAndTestimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.zomia-testimonial-card', {
          y: 32,
          opacity: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.zomia-testimonials-wrap',
            start: 'top 80%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef}>
      {/* Clients / Exam Tracks Strip */}
      <section aria-label="Supported exam tracks" className="bg-[#FFFFFF] py-14 sm:py-16">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="flex items-center justify-center gap-4 mb-10">
            <span className="h-[1px] flex-1 bg-[#E8EEFF]" aria-hidden="true" />
            <p className="text-[18px] sm:text-[20px] font-bold text-[#1E3A8A] text-center">
              Trusted Across 15+ Competitive Exams
            </p>
            <span className="h-[1px] flex-1 bg-[#E8EEFF]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center justify-items-center pb-12 border-b border-[#E2E8F0]">
            {EXAM_TRACKS.map((track) => (
              <div
                key={track.name}
                className="flex items-center justify-center gap-3 w-full max-w-[170px] py-2 text-[#475569] opacity-80 transition-opacity hover:opacity-100"
              >
                <i className={`${track.icon} text-xl`} aria-hidden="true" />
                <span className="text-base font-bold tracking-wide">{track.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials ("Learner Feedback") */}
      <section
        aria-labelledby="zomia-testimonials-heading"
        className="zomia-testimonials-wrap bg-[#F8F9FF] py-[70px] sm:py-[80px]"
      >
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
            {/* Left Col (5/12) */}
            <div className="lg:col-span-5">
              <SectionEyebrow label="Learner Feedback" />
              <SignatureHeading
                id="zomia-testimonials-heading"
                as="h2"
                lightText="What Our"
                boldText="Learners Say About Us"
                className="text-[32px] sm:text-[42px] lg:text-[44px] leading-[1.2] text-[#0F172A] mb-5"
              />
              <p className="text-[17px] leading-[1.7] text-[#475569] mb-8">
                Thousands of candidates rely on Aptixa daily for structured concept
                clarity, timed practice, and spaced-repetition mastery.
              </p>
              <Link
                href="/pyq"
                className="inline-flex h-[50px] w-[200px] items-center justify-center gap-2.5 rounded-[3px] border-2 border-[#1E3A8A] bg-transparent text-base font-semibold text-[#1E3A8A] transition-colors duration-200 hover:bg-[#1E3A8A] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
              >
                <span>Explore PYQs</span>
                <i className="fa-solid fa-arrow-right text-sm" aria-hidden="true" />
              </Link>
            </div>

            {/* Right Col (7/12): Two white cards side by side */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center">
              {TESTIMONIALS.map((t) => (
                <article
                  key={t.id}
                  className="zomia-testimonial-card relative w-full max-w-[350px] rounded-[2px] bg-white p-8 sm:p-[40px] shadow-[0_10px_40px_rgba(15,23,42,0.06)]"
                >
                  <i
                    className="fa-solid fa-quote-left text-2xl text-[#DF6951] mb-4 block"
                    aria-hidden="true"
                  />
                  <p className="text-[16px] leading-[1.7] text-[#475569] mb-6">
                    {t.quote}
                  </p>
                  <div className="flex justify-end mb-4">
                    <i
                      className="fa-solid fa-quote-right text-xl text-[#1E3A8A]/30"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="border-t border-[#E2E8F0] pt-5 flex items-center gap-4">
                    <span
                      className={`inline-flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full text-base font-bold text-white ${t.avatarBg}`}
                    >
                      {t.initials}
                    </span>
                    <div>
                      <h3 className="text-[20px] sm:text-[22px] font-bold text-[#0F172A] leading-tight">
                        {t.name}
                      </h3>
                      <p className="text-sm font-medium text-[#1E3A8A] mt-0.5">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
