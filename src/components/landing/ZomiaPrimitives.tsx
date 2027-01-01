'use client';

import React, { useEffect, useState } from 'react';

interface SectionEyebrowProps {
  label: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionEyebrow({
  label,
  centered = false,
  light = false,
}: SectionEyebrowProps) {
  const dotClass = light ? 'bg-white/60' : 'bg-[#DF6951]';
  const dashClass = light ? 'bg-white/40' : 'bg-[#E8EEFF]';
  const textClass = light ? 'text-white' : 'text-[#1E3A8A]';

  return (
    <div
      className={`inline-flex items-center gap-2.5 mb-4 ${
        centered ? 'justify-center w-full' : ''
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${dotClass}`} aria-hidden="true" />
      <span className={`h-1 w-7 rounded-full ${dashClass}`} aria-hidden="true" />
      <span className={`text-[18px] sm:text-[20px] font-semibold tracking-tight ${textClass}`}>
        {label}
      </span>
      {centered && (
        <>
          <span className={`h-1 w-7 rounded-full ${dashClass}`} aria-hidden="true" />
          <span className={`h-2 w-2 rounded-full ${dotClass}`} aria-hidden="true" />
        </>
      )}
    </div>
  );
}

interface SignatureHeadingProps {
  id?: string;
  lightText: string;
  boldText: string;
  as?: 'h1' | 'h2';
  className?: string;
}

export function SignatureHeading({
  id,
  lightText,
  boldText,
  as = 'h2',
  className = '',
}: SignatureHeadingProps) {
  const Tag = as;
  return (
    <Tag id={id} className={className}>
      <span className="font-light">{lightText} </span>
      <span className="font-bold">{boldText}</span>
    </Tag>
  );
}

export function DottedGrid({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none grid grid-cols-8 gap-2.5 opacity-60 ${className}`}
    >
      {Array.from({ length: 80 }).map((_, idx) => (
        <span
          key={idx}
          className="h-1.5 w-1.5 rounded-full bg-[#1E3A8A]/25"
        />
      ))}
    </div>
  );
}

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-[30px] right-[30px] z-50 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#1E3A8A] text-white shadow-[0_12px_30px_rgba(30,58,138,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2 ${
        visible ? 'opacity-100 pointer-events-auto scale-100' : 'opacity-0 pointer-events-none scale-90'
      }`}
    >
      <i className="fa-solid fa-angles-up text-lg" aria-hidden="true" />
    </button>
  );
}
