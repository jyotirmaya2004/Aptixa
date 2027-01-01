'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { z } from 'zod';
import { DottedGrid, SectionEyebrow, SignatureHeading } from './ZomiaPrimitives';

const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
});

const AVATAR_INITIALS = ['JB', 'AK', 'PR', 'SN', 'VM'];
const AVATAR_COLORS = [
  'bg-[#0F172A]',
  'bg-[#1E3A8A]',
  'bg-[#DF6951]',
  'bg-[#C5A880]',
  'bg-[#D97706]',
];

export function ZomiaDownloadAndFooter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setStatus('error');
      setMessage(parsed.error.issues[0]?.message ?? 'Invalid email address.');
      return;
    }
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: parsed.data.email }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setStatus('error');
        setMessage(data.error ?? 'Failed to subscribe. Please try again.');
        return;
      }
      setStatus('success');
      setMessage('Subscribed! You will receive exam & syllabus updates.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  };

  return (
    <>
      {/* Section 9: Mirror CTA */}
      <section
        aria-labelledby="zomia-cta-heading"
        className="relative bg-[#FFFFFF] pt-20 pb-36 sm:pt-28 sm:pb-44"
      >
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-12">
            {/* Left: Aptixa Progress Dossier preview (no phone mockup) */}
            <div className="lg:col-span-6 relative">
              <div className="overflow-hidden rounded-[4px] bg-white p-2.5 shadow-[0_18px_50px_rgba(80,60,240,0.1)] ring-1 ring-[#0F1535]/5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px]">
                  <Image
                    src="/images/screenshots/progress-dossier.png"
                    alt="Aptixa Progress Dossier and mastery analytics"
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Right: Copy + Buttons + Counter */}
            <div className="lg:col-span-6">
              <SectionEyebrow label="Track Progress" />
              <SignatureHeading
                id="zomia-cta-heading"
                as="h2"
                lightText="Track"
                boldText="Your Mastery Very Easily"
                className="text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.2] text-[#0F172A] mb-5"
              />
              <p className="text-[17px] leading-[1.7] text-[#475569] mb-8">
                Monitor your topic-by-topic accuracy, SM-2 spaced-repetition
                queue, and daily study milestones in one unified dossier.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5 mb-8">
                <Link
                  href="/learn"
                  className="inline-flex h-[60px] w-full sm:w-[210px] items-center justify-center gap-3 rounded-[3px] bg-[linear-gradient(90deg,#0F172A_0%,#1E3A8A_100%)] px-6 text-[17px] font-semibold text-white shadow-[0_12px_28px_rgba(30,58,138,0.28)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                >
                  <i className="fa-solid fa-graduation-cap text-base" aria-hidden="true" />
                  <span>Start Learning</span>
                </Link>

                <Link
                  href="/learn/progress"
                  className="inline-flex h-[60px] w-full sm:w-[210px] items-center justify-center gap-3 rounded-[3px] border border-[#E2E8F0] bg-white px-6 text-[17px] font-semibold text-[#0F172A] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1E3A8A]/40 hover:text-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                >
                  <i className="fa-solid fa-chart-line text-base" aria-hidden="true" />
                  <span>View Dossier</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <span className="text-base font-semibold text-[#5F6475]">
                  Active
                </span>
                <div className="flex items-center -space-x-3">
                  {AVATAR_INITIALS.map((initials, idx) => (
                    <span
                      key={initials}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white shadow-sm ${AVATAR_COLORS[idx]}`}
                    >
                      {initials}
                    </span>
                  ))}
                </div>
                <span className="text-lg font-bold text-[#1E3A8A]">56324K+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Newsletter + Aptixa Navy/Indigo Gradient Footer */}
      <footer className="relative bg-[linear-gradient(135deg,#0F172A_0%,#1E3A8A_100%)] text-white pt-10 pb-10">
        {/* Decorative hollow ring dots & dotted grid */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-44 left-8 hidden lg:block h-4 w-4 rounded-full border-[3px] border-[#22C55E]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-24 left-14 hidden lg:block h-3.5 w-3.5 rounded-full border-[3px] border-[#F59E0B]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-52 right-12 hidden lg:block h-4 w-4 rounded-full border-[3px] border-[#38BDF8]"
        />
        <DottedGrid className="hidden lg:grid absolute bottom-12 right-10 opacity-25" />

        <div className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-8">
          {/* Overlapping Newsletter Card */}
          <div className="relative -mt-32 sm:-mt-36 mb-20 rounded-[2px] bg-white px-6 py-14 sm:px-12 sm:py-16 text-center shadow-[0_20px_60px_rgba(15,21,53,0.14)]">
            <button
              type="submit"
              form="zomia-newsletter-form"
              className="absolute -top-[27px] left-1/2 -translate-x-1/2 inline-flex h-[55px] w-[140px] items-center justify-center rounded-[3px] bg-[#DF6951] text-[17px] font-semibold text-white shadow-[0_10px_25px_rgba(223,105,81,0.35)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF6951] focus-visible:ring-offset-2"
            >
              Sign up
            </button>

            <SignatureHeading
              as="h2"
              lightText="Subscribe Our"
              boldText="Newsletter To Get More Updates"
              className="text-[26px] sm:text-[36px] lg:text-[42px] leading-[1.2] text-[#0F172A] max-w-2xl mx-auto mb-8"
            />

            <form
              id="zomia-newsletter-form"
              onSubmit={handleSubscribe}
              noValidate
              className="mx-auto flex flex-col items-center gap-3"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Email address"
                required
                className="h-[55px] w-full max-w-[365px] rounded-none bg-[linear-gradient(90deg,#0F172A_0%,#1E3A8A_100%)] px-6 text-base text-white placeholder:text-white/85 focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
              />
              {status !== 'idle' && (
                <p
                  role="status"
                  className={`text-sm font-medium ${
                    status === 'error' ? 'text-red-600' : 'text-[#0B9E6B]'
                  }`}
                >
                  {message}
                </p>
              )}
            </form>
          </div>

          {/* 4-column Footer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14">
            {/* Col 1: Brand */}
            <div>
              <Link href="/" className="inline-block text-3xl font-bold tracking-tight text-white mb-5">
                Aptixa
              </Link>
              <p className="text-[16px] leading-[1.7] text-white/85 mb-6">
                Standardized competitive examination hub and psychometric
                assessment platform for quantitative aptitude, logical
                reasoning, and placement practice.
              </p>
              <div className="flex items-center gap-4 text-[20px]">
                <a
                  href="https://aptixa.jyotirmayabehera.com"
                  aria-label="Aptixa on Facebook"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  <i className="fa-brands fa-facebook-f" aria-hidden="true" />
                </a>
                <a
                  href="https://aptixa.jyotirmayabehera.com"
                  aria-label="Aptixa on X"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  <i className="fa-brands fa-x-twitter" aria-hidden="true" />
                </a>
                <a
                  href="https://aptixa.jyotirmayabehera.com"
                  aria-label="Aptixa on Pinterest"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  <i className="fa-brands fa-pinterest-p" aria-hidden="true" />
                </a>
                <a
                  href="https://aptixa.jyotirmayabehera.com"
                  aria-label="Aptixa on LinkedIn"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Col 2: Our Services */}
            <div>
              <h3 className="text-[22px] font-bold text-white mb-6">
                Our Services
              </h3>
              <ul className="space-y-3 text-[16px]">
                {[
                  { label: 'Structured Syllabus', href: '/learn' },
                  { label: 'Practice Hub', href: '/placement/all' },
                  { label: 'PYQ Archive', href: '/pyq' },
                  { label: 'SM-2 Revision', href: '/learn/revision' },
                  { label: 'Study Planner', href: '/learn/study-plan' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2.5 text-white/85 transition-colors hover:text-white"
                    >
                      <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Quick Links */}
            <div>
              <h3 className="text-[22px] font-bold text-white mb-6">
                Quick Links
              </h3>
              <ul className="space-y-3 text-[16px]">
                {[
                  { label: 'Progress Dossier', href: '/learn/progress' },
                  { label: 'Flashcards', href: '/learn/flashcards' },
                  { label: 'Placement Prep', href: '/placement' },
                  { label: 'PYQ Archive', href: '/pyq' },
                  { label: 'Reasoning & Aptitude', href: '/learn' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2.5 text-white/85 transition-colors hover:text-white"
                    >
                      <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Contact */}
            <div>
              <h3 className="text-[22px] font-bold text-white mb-6">
                Feel Free to Contact Us! Say Hello
              </h3>
              <ul className="space-y-5 text-[15px]">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full bg-white/20">
                    <i className="fa-solid fa-location-dot text-base" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-white">Address</p>
                    <p className="text-white/85">Bhubaneswar, Odisha, India</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full bg-white/20">
                    <i className="fa-solid fa-envelope text-base" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-white">Email Us</p>
                    <p className="text-white/85">support@aptixa.in</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full bg-white/20">
                    <i className="fa-solid fa-globe text-base" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-white">Portal</p>
                    <p className="text-white/85">aptixa.jyotirmayabehera.com</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="border-t border-white/20 pt-7 text-center text-[16px] text-white/85">
            © {new Date().getFullYear()} Aptixa. All Rights Reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
