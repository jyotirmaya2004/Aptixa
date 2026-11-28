'use client';

import React, { useEffect } from 'react';
import { HeroStorySection } from '@/components/landing/HeroStorySection';
import { ExploreSubjectsSection } from '@/components/landing/ExploreSubjectsSection';
import { LearningMethodsSection } from '@/components/landing/LearningMethodsSection';
import { LearningProgressSection } from '@/components/landing/LearningProgressSection';
import { FinalCtaSection } from '@/components/landing/FinalCtaSection';
import { ScrollTrigger } from '@/components/landing/MotionPrimitives';

export function LandingPageClient() {
  useEffect(() => {
    document.body.classList.add('landing-active');
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.classList.remove('landing-active');
    };
  }, []);

  return (
    <div className="landing-experience landing-inter bg-[#FFFFFF] text-[#0F172A] overflow-x-clip">
      <HeroStorySection />
      <div className="h-20 sm:h-28 bg-gradient-to-b from-[#FFFFFF] to-[#F8F9FF]" aria-hidden="true" />
      <ExploreSubjectsSection />
      <div className="h-20 sm:h-28 bg-gradient-to-b from-[#F8F9FF] to-[#FFFFFF]" aria-hidden="true" />
      <LearningMethodsSection />
      <div className="h-20 sm:h-28 bg-gradient-to-b from-[#FFFFFF] to-[#F8F9FF]" aria-hidden="true" />
      <LearningProgressSection />
      <div className="h-20 sm:h-28 bg-gradient-to-b from-[#F8F9FF] to-[#FFFFFF]" aria-hidden="true" />
      <FinalCtaSection />
    </div>
  );
}
