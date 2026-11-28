'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { VectorArtwork } from './VectorArtwork';
import { gsap, LANDING_MM_CONDITIONS, prepareSvgStrokeDraw, useGSAP } from './MotionPrimitives';

export function HeroStorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add(LANDING_MM_CONDITIONS.anyMotion, () => {
        const underlinePath = root.querySelector<SVGGeometryElement>('.hero-underline-path');
        prepareSvgStrokeDraw(underlinePath ? [underlinePath] : []);

        const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        introTl
          .from('.hero-stagger', {
            y: 18,
            opacity: 0.15,
            duration: 0.55,
            stagger: 0.08,
          })
          .to(
            underlinePath ? [underlinePath] : [],
            {
              strokeDashoffset: 0,
              duration: 0.75,
              ease: 'power2.out',
            },
            '-=0.35'
          );
      });

      mm.add(LANDING_MM_CONDITIONS.desktopMotion, () => {
        gsap.to('.hero-parallax-scene', {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const handleScrollExplore = () => {
    const target = document.getElementById('section-problem');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative min-h-[calc(100svh-5rem)] flex items-center bg-[#FFFFFF] overflow-hidden py-10 sm:py-14 lg:py-16"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 right-[-6%] w-[460px] h-[460px] rounded-full bg-[#EFF6FF]/85" />
        <div className="absolute bottom-[-12%] left-[-6%] w-[340px] h-[340px] rounded-full bg-[#FFF1DA]/55" />
      </div>

      <div className="relative mx-auto max-w-[1220px] w-full px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 max-w-xl">
            <h1
              id="hero-heading"
              className="hero-stagger text-[clamp(2.35rem,5.4vw,5rem)] font-semibold tracking-[-0.035em] leading-[1.04] text-[#0F172A]"
            >
              Learn smarter.
              <br />
              <span className="relative inline-block text-[#1E3A8A]">
                Prepare better.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3.5 text-[#DF6951] pointer-events-none"
                  viewBox="0 0 340 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    className="hero-underline-path"
                    d="M3 12C82 4 218 2 337 11"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="hero-stagger text-[clamp(1rem,1.25vw,1.125rem)] font-normal text-[#475569] leading-[1.6]">
              Your learning journey, reimagined.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/learn"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0F172A] hover:bg-[#1E3A8A] text-white text-[14px] font-medium transition-colors duration-200 min-h-[48px]"
              >
                <span>Start learning</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={handleScrollExplore}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F8F9FF] hover:bg-[#EEF2FF] text-[#0F172A] text-[14px] font-medium transition-colors duration-200 min-h-[48px] cursor-pointer"
              >
                <span>Explore Aptixa</span>
                <ArrowDown className="w-4 h-4 text-[#DF6951]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="hero-parallax-scene relative aspect-[4/3] w-full max-w-[560px] mx-auto">
              <VectorArtwork
                name="heroStudy"
                label="The Knowledge Explorer — student sitting on books with floating educational objects"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
