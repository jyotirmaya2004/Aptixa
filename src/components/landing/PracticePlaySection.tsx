'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { LANDING_LOTTIE_ASSETS, LANDING_SAMPLE_QUESTION } from '@/lib/landing/assets';
import { LottieIllustration } from './LottieIllustration';
import { gsap, LANDING_MM_CONDITIONS, useGSAP } from './MotionPrimitives';
import { cn } from '@/lib/utils';

export function PracticePlaySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const isAnswered = selectedOptionId !== null;
  const isCorrect = selectedOptionId === LANDING_SAMPLE_QUESTION.correctOptionId;

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add(LANDING_MM_CONDITIONS.anyMotion, () => {
        gsap.from('.practice-option-row', {
          x: 16,
          opacity: 0.35,
          stagger: 0.06,
          duration: 0.45,
          ease: 'power2.out',
          scrollTrigger: { trigger: root, start: 'top 84%', once: true },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="practice-play-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#F8F9FF] overflow-hidden"
    >
      <div className="mx-auto max-w-[1220px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h2
              id="practice-play-heading"
              className="text-[clamp(1.85rem,4vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0F172A]"
            >
              Learn by doing.
              <br />
              <span className="text-[#1E3A8A]">Practice with purpose.</span>
            </h2>

            <div className="aspect-[4/3] w-full max-w-[380px]">
              <LottieIllustration
                src={LANDING_LOTTIE_ASSETS.practiceOnlineTest}
                fallbackVector="onlineTest"
                label="Interactive online question and answer selection illustration"
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#FFFFFF] p-6 sm:p-9 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#64748B]">
                  {LANDING_SAMPLE_QUESTION.topicLabel}
                </span>

                {isAnswered && (
                  <button
                    type="button"
                    onClick={() => setSelectedOptionId(null)}
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Try again</span>
                  </button>
                )}
              </div>

              <p className="text-[clamp(1.2rem,2vw,1.5rem)] font-semibold text-[#0F172A] tracking-[-0.015em]">
                {LANDING_SAMPLE_QUESTION.stem}
              </p>

              <div className="space-y-2.5" role="radiogroup" aria-label="Sample practice options">
                {LANDING_SAMPLE_QUESTION.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const chosen = selectedOptionId === opt.id;
                  const rightOption = opt.id === LANDING_SAMPLE_QUESTION.correctOptionId;

                  let stateStyle = 'bg-[#F8F9FF] text-[#0F172A] hover:bg-[#EEF2FF]';
                  if (isAnswered) {
                    if (rightOption) {
                      stateStyle = 'bg-[#ECFDF5] text-[#065F46]';
                    } else if (chosen) {
                      stateStyle = 'bg-[#FEF2F2] text-[#991B1B]';
                    } else {
                      stateStyle = 'bg-[#F8F9FF] text-[#94A3B8]';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={cn(
                        'practice-option-row w-full flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl text-left transition-colors duration-200 cursor-pointer min-h-[50px]',
                        stateStyle
                      )}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="text-[12px] font-semibold text-[#64748B]">{letter}</span>
                        <span className="text-[15px] font-medium">{opt.text}</span>
                      </div>

                      {isAnswered && rightOption && (
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                      )}
                      {isAnswered && chosen && !rightOption && (
                        <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="rounded-2xl bg-[#F8F9FF] px-5 py-4 space-y-2">
                  <p className="text-[13px] font-semibold text-[#0F172A]">
                    {isCorrect ? 'Correct.' : 'Not quite.'}
                  </p>
                  <p className="text-[13px] text-[#475569] leading-[1.55]">
                    {LANDING_SAMPLE_QUESTION.explanation}
                  </p>
                </div>
              )}

              <div className="pt-1 flex justify-end">
                <Link
                  href="/placement/all"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1E3A8A] hover:text-[#DF6951] transition-colors"
                >
                  <span>Open Practice Studio</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
