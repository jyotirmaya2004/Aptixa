'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { VectorArtwork } from './VectorArtwork';
import { gsap, LANDING_MM_CONDITIONS, ScrollTrigger, useGSAP } from './MotionPrimitives';
import { cn } from '@/lib/utils';
import type { LandingVectorKey } from '@/lib/landing/assets';

interface FlowStage {
  id: string;
  step: string;
  word: string;
  title: string;
  subtitle: string;
  vectorKey: LandingVectorKey;
  href: string;
  cta: string;
}

const FLOW_STAGES: FlowStage[] = [
  {
    id: 'understand',
    step: '01',
    word: 'Understand.',
    title: 'Structured Concept Lessons',
    subtitle: 'Clear visual slides, core axioms, and formula breakdowns.',
    vectorKey: 'readingBook',
    href: '/learn',
    cta: 'Explore lessons',
  },
  {
    id: 'visualize',
    step: '02',
    word: 'Visualize.',
    title: 'Mind Maps & Interactive Tasks',
    subtitle: 'Connected concept nodes, pattern matching, and active recall.',
    vectorKey: 'puzzleSolved',
    href: '/learn',
    cta: 'View concept maps',
  },
  {
    id: 'practice',
    step: '03',
    word: 'Practice.',
    title: 'Adaptive Practice Studio',
    subtitle: 'Targeted MCQ sessions with instant 6-part solution breakdowns.',
    vectorKey: 'onlineTest',
    href: '/placement/all',
    cta: 'Start practicing',
  },
  {
    id: 'master',
    step: '04',
    word: 'Master.',
    title: 'Commission PYQs & Retention',
    subtitle: 'Previous-year exam archives paired with spaced-repetition mastery.',
    vectorKey: 'completedSteps',
    href: '/pyq',
    cta: 'Open PYQ archive',
  },
];

export function LearningMethodsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useGSAP(
    () => {
      const root = sectionRef.current;
      const pinTarget = pinStageRef.current;
      if (!root || !pinTarget) return;

      const mm = gsap.matchMedia();

      mm.add(LANDING_MM_CONDITIONS.desktopMotion, () => {
        const st = ScrollTrigger.create({
          trigger: pinTarget,
          start: 'top top+=82',
          end: '+=760',
          pin: true,
          scrub: 0.4,
          onUpdate: (self) => {
            const idx = Math.min(FLOW_STAGES.length - 1, Math.floor(self.progress * 3.99));
            setActiveStage((prev) => (prev !== idx ? idx : prev));
          },
        });

        return () => st.kill();
      });
    },
    { scope: sectionRef }
  );

  const stage = FLOW_STAGES[activeStage] ?? FLOW_STAGES[0]!;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="methods-heading"
      className="relative bg-[#FFFFFF] overflow-hidden"
    >
      <div
        ref={pinStageRef}
        className="mx-auto max-w-[1220px] px-6 lg:px-12 py-16 lg:py-12 flex flex-col justify-center lg:min-h-[calc(100vh-5.5rem)]"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <h2
            id="methods-heading"
            className="text-[clamp(1.85rem,4vw,3.25rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0F172A]"
          >
            Understand. Visualize. Practice.{' '}
            <span className="text-[#1E3A8A]">Master.</span>
          </h2>

          {/* 4-Stage Architecture Flow Switcher */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Aptixa learning flow">
            {FLOW_STAGES.map((item, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStage(idx)}
                  className={cn(
                    'inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium transition-colors duration-200 cursor-pointer',
                    isActive
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-[#F8F9FF] text-[#475569] hover:bg-[#EEF2FF] hover:text-[#0F172A]'
                  )}
                >
                  <span className={cn('text-[11px] font-semibold', isActive ? 'text-[#DF6951]' : 'text-[#94A3B8]')}>
                    {item.step}
                  </span>
                  <span>{item.word.replace('.', '')}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flow Content + Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#DF6951]">
              Stage {stage.step} · {stage.word}
            </span>
            <h3 className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold tracking-[-0.025em] leading-[1.15] text-[#0F172A]">
              {stage.title}
            </h3>
            <p className="text-[16px] text-[#475569] leading-[1.6] max-w-md">
              {stage.subtitle}
            </p>
            <div className="pt-2">
              <Link
                href={stage.href}
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#1E3A8A] hover:text-[#DF6951] transition-colors"
              >
                <span>{stage.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[4/3] w-full max-w-[520px] mx-auto">
              <VectorArtwork
                name={stage.vectorKey}
                label={`${stage.title} illustration`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
