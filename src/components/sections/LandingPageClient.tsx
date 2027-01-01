'use client';

import React, { useEffect } from 'react';
import { ZomiaHeroSection } from '@/components/landing/ZomiaHeroSection';
import { ZomiaProcessSection } from '@/components/landing/ZomiaProcessSection';
import { ZomiaOfferSection } from '@/components/landing/ZomiaOfferSection';
import { ZomiaClientsAndTestimonials } from '@/components/landing/ZomiaClientsAndTestimonials';
import { ZomiaDownloadAndFooter } from '@/components/landing/ZomiaDownloadAndFooter';
import { ScrollToTopButton } from '@/components/landing/ZomiaPrimitives';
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
    <div className="landing-experience bg-[#FFFFFF] text-[#0F1535] overflow-x-clip">
      <ZomiaHeroSection />
      <ZomiaProcessSection />
      <ZomiaOfferSection />
      <ZomiaClientsAndTestimonials />
      <ZomiaDownloadAndFooter />
      <ScrollToTopButton />
    </div>
  );
}
