'use client';

import React, { useRef, useState } from 'react';
import { VectorArtwork } from './VectorArtwork';
import { gsap, LANDING_MM_CONDITIONS, ScrollTrigger, useGSAP } from './MotionPrimitives';
import { cn } from '@/lib/utils';

const STAGES = [
  { id: 'explanation', label: 'Explanation', word: 'Understand.' },
  { id: 'mindmap', label: 'Mind Map', word: 'Visualize.' },
  { id: 'example', label: 'Solved Example', word: 'Verify.' },
  { id: 'practice', label: 'Practice Question', word: 'Practice.' },
  { id: 'activity', label: 'Interactive Activity', word: 'Master.' },
] as const;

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
          end: '+=900',
          pin: true,
          scrub: 0.4,
          onUpdate: (self) => {
            const idx = Math.min(4, Math.floor(self.progress * 4.99));
            setActiveStage((prev) => (prev !== idx ? idx : prev));
          },
        });

        return () => st.kill();
      });
    },
    { scope: sectionRef }
  );

  const stage = STAGES[activeStage] ?? STAGES[0]!;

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
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 lg:mb-10">
          <h2
            id="methods-heading"
            className="text-[clamp(1.85rem,4vw,3.25rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0F172A]"
          >
            Understand. Visualize. Practice.{' '}
            <span className="text-[#1E3A8A]">Master.</span>
          </h2>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Learning stages">
            {STAGES.map((item, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStage(idx)}
                  className={cn(
                    'px-3.5 py-2 rounded-full text-[12px] font-medium transition-colors duration-200 cursor-pointer',
                    isActive
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-[#F8F9FF] text-[#475569] hover:bg-[#EEF2FF] hover:text-[#0F172A]'
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#DF6951]">
              {stage.word}
            </span>
            <p className="text-[clamp(1.4rem,2.4vw,2rem)] font-semibold tracking-[-0.02em] text-[#0F172A]">
              Barometer : Pressure
            </p>
            <div className="flex items-center gap-2 pt-2">
              {STAGES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveStage(i)}
                  aria-label={s.label}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                    i === activeStage ? 'w-9 bg-[#DF6951]' : i < activeStage ? 'w-5 bg-[#1E3A8A]' : 'w-4 bg-[#E2E8F0]'
                  )}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative h-[320px] sm:h-[360px] flex items-center justify-center rounded-3xl bg-[#F8F9FF] p-5 sm:p-8 overflow-hidden">
              {activeStage === 0 && (
                <div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                  <div className="h-[220px] sm:h-[260px]">
                    <VectorArtwork name="conceptAnswered" label="Axiom explanation scene" />
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <span className="text-[12px] font-semibold text-[#DF6951] uppercase tracking-[0.06em]">
                      Governing Rule
                    </span>
                    <p className="text-[22px] font-semibold text-[#0F172A]">
                      Instrument → Quantity
                    </p>
                  </div>
                </div>
              )}

              {activeStage === 1 && (
                <svg viewBox="0 0 560 280" className="w-full h-full max-h-[280px]" role="img" aria-label="Concept mind map">
                  <line x1="280" y1="140" x2="115" y2="62" stroke="#1E3A8A" strokeWidth="2" />
                  <line x1="280" y1="140" x2="445" y2="62" stroke="#DF6951" strokeWidth="2" />
                  <line x1="280" y1="140" x2="115" y2="218" stroke="#94A3B8" strokeWidth="2" />
                  <line x1="280" y1="140" x2="445" y2="218" stroke="#1E3A8A" strokeWidth="2" />
                  <rect x="195" y="116" width="170" height="48" rx="24" fill="#0F172A" />
                  <text x="280" y="145" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="600" fontFamily="Inter, sans-serif">
                    Instrument : Unit
                  </text>
                  {[
                    { x: 35, y: 38, t: 'Odometer → Mileage', bg: '#EFF6FF', fg: '#1E3A8A' },
                    { x: 365, y: 38, t: 'Barometer → Pressure', bg: '#FFF1DA', fg: '#DF6951' },
                    { x: 35, y: 194, t: 'Ammeter → Current', bg: '#FFFFFF', fg: '#0F172A' },
                    { x: 365, y: 194, t: 'Hygrometer → Humidity', bg: '#EFF6FF', fg: '#1E3A8A' },
                  ].map((node) => (
                    <g key={node.t}>
                      <rect x={node.x} y={node.y} width="160" height="44" rx="12" fill={node.bg} />
                      <text x={node.x + 80} y={node.y + 27} textAnchor="middle" fill={node.fg} fontSize="13" fontWeight="600" fontFamily="Inter, sans-serif">
                        {node.t}
                      </text>
                    </g>
                  ))}
                </svg>
              )}

              {activeStage === 2 && (
                <div className="w-full max-w-md space-y-2.5">
                  {[
                    { label: 'Pressure', tag: 'Measured quantity', ok: true },
                    { label: 'Mercury', tag: 'Liquid element', ok: false },
                    { label: 'Weather', tag: 'Condition', ok: false },
                    { label: 'Temperature', tag: 'Thermometer pair', ok: false },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className={cn(
                        'flex items-center justify-between px-4 py-3 rounded-xl text-[13.5px]',
                        item.ok ? 'bg-[#ECFDF5] text-[#065F46] font-semibold' : 'bg-white text-[#64748B]'
                      )}
                    >
                      <span>{item.label}</span>
                      <span>{item.tag}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeStage === 3 && (
                <div className="h-[240px] w-full max-w-[360px]">
                  <VectorArtwork name="onlineTest" label="Interactive practice question view" />
                </div>
              )}

              {activeStage === 4 && (
                <div className="h-[240px] w-full max-w-[360px]">
                  <VectorArtwork name="completedSteps" label="Interactive concept mastery activity" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
