'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { VectorArtwork } from './VectorArtwork';
import { gsap, LANDING_MM_CONDITIONS, prepareSvgStrokeDraw, useGSAP } from './MotionPrimitives';

const PROGRESS_NODES = [
  { x: 75, y: 112, label: 'Analogy', status: 'Completed', state: 'done' as const },
  { x: 205, y: 66, label: 'Classification', status: 'Completed', state: 'done' as const },
  { x: 345, y: 120, label: 'Syllogism', status: 'Revision needed', state: 'weak' as const },
  { x: 475, y: 70, label: 'Relations', status: 'Next step', state: 'next' as const },
  { x: 590, y: 100, label: 'Puzzles', status: 'Upcoming', state: 'open' as const },
];

export function LearningProgressSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(2);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add(LANDING_MM_CONDITIONS.anyMotion, () => {
        const line = root.querySelector<SVGGeometryElement>('.progress-curve-line');
        prepareSvgStrokeDraw(line ? [line] : []);

        gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 86%', once: true },
        })
          .to(line ? [line] : [], { strokeDashoffset: 0, duration: 0.75 })
          .from('.progress-node-pt', { scale: 0.9, opacity: 0.3, stagger: 0.06, duration: 0.35 }, '-=0.45');
      });
    },
    { scope: sectionRef }
  );

  const focusedNode = PROGRESS_NODES[selectedIdx] ?? PROGRESS_NODES[2]!;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="progress-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#F8F9FF] overflow-hidden"
    >
      <div className="mx-auto max-w-[1220px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2
              id="progress-heading"
              className="text-[clamp(1.85rem,4vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0F172A]"
            >
              Know your progress.
              <br />
              <span className="text-[#1E3A8A]">Find your next step.</span>
            </h2>

            <div className="w-full max-w-[600px]">
              <svg
                viewBox="0 0 650 185"
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Interactive learning progress trajectory"
              >
                <path
                  d="M75 112 C125 112, 155 66, 205 66 C265 66, 290 120, 345 120 C400 120, 425 70, 475 70 C525 70, 545 100, 590 100"
                  stroke="#E2E8F0"
                  strokeWidth="2.5"
                  fill="none"
                />
                <path
                  className="progress-curve-line"
                  d="M75 112 C125 112, 155 66, 205 66 C265 66, 290 120, 345 120 C400 120, 425 70, 475 70"
                  stroke="#1E3A8A"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />

                {PROGRESS_NODES.map((n, idx) => {
                  const isSelected = idx === selectedIdx;
                  const isDone = n.state === 'done';
                  const isWeak = n.state === 'weak';
                  const isNext = n.state === 'next';

                  return (
                    <g
                      key={n.label}
                      className="progress-node-pt cursor-pointer"
                      onClick={() => setSelectedIdx(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedIdx(idx);
                        }
                      }}
                    >
                      {(isWeak || isSelected) && <circle cx={n.x} cy={n.y} r="20" fill={isWeak ? '#FFF1DA' : '#EFF6FF'} />}
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r="11"
                        fill={isDone ? '#0F172A' : isWeak ? '#DF6951' : isNext ? '#1E3A8A' : '#FFFFFF'}
                        stroke={isDone || isWeak || isNext ? 'none' : '#CBD5E1'}
                        strokeWidth="2"
                      />
                      {isDone && (
                        <path
                          d={`M${n.x - 4} ${n.y} L${n.x - 1} ${n.y + 3} L${n.x + 5} ${n.y - 3}`}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      )}
                      <text
                        x={n.x}
                        y={n.y + 34}
                        textAnchor="middle"
                        fill="#0F172A"
                        fontSize="12.5"
                        fontWeight="600"
                        fontFamily="Inter, sans-serif"
                      >
                        {n.label}
                      </text>
                      <text
                        x={n.x}
                        y={n.y + 50}
                        textAnchor="middle"
                        fill={isWeak ? '#DF6951' : isNext ? '#1E3A8A' : '#64748B'}
                        fontSize="11"
                        fontWeight="500"
                        fontFamily="Inter, sans-serif"
                      >
                        {n.status}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <span className="text-[13px] font-medium text-[#475569]">
                Selected: <strong className="text-[#0F172A]">{focusedNode.label}</strong> · {focusedNode.status}
              </span>

              <Link
                href="/learn/progress"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1E3A8A] hover:text-[#DF6951] transition-colors"
              >
                <span>Open progress</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full max-w-[460px] mx-auto">
              <VectorArtwork
                name="growthAnalytics"
                label="Aptixa topic progress and mastery trajectory"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
