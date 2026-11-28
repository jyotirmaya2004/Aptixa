'use client';

import React, { useRef, useState } from 'react';
import { VectorArtwork } from './VectorArtwork';
import { gsap, LANDING_MM_CONDITIONS, prepareSvgStrokeDraw, useGSAP } from './MotionPrimitives';

const CONCEPT_BRANCHES = [
  { id: 'odometer', termA: 'Odometer', termB: 'Mileage', rule: 'Instrument → Distance', x: 96, y: 200 },
  { id: 'barometer', termA: 'Barometer', termB: 'Pressure', rule: 'Instrument → Air Pressure', x: 265, y: 215 },
  { id: 'ammeter', termA: 'Ammeter', termB: 'Current', rule: 'Instrument → Electric Current', x: 434, y: 200 },
] as const;

export function ConceptStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeNodeId, setActiveNodeId] = useState<string>('barometer');

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add(LANDING_MM_CONDITIONS.anyMotion, () => {
        const edgePaths = gsap.utils.toArray<SVGGeometryElement>('.concept-edge-line');
        prepareSvgStrokeDraw(edgePaths);

        gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 86%', once: true },
        })
          .from('.concept-heading-item', { y: 16, opacity: 0.2, stagger: 0.06, duration: 0.4 })
          .to(edgePaths, { strokeDashoffset: 0, stagger: 0.07, duration: 0.5 }, '-=0.2')
          .from('.concept-node-btn', { scale: 0.94, opacity: 0.25, stagger: 0.06, duration: 0.35 }, '-=0.35');
      });
    },
    { scope: sectionRef }
  );

  const activeBranch = CONCEPT_BRANCHES.find((b) => b.id === activeNodeId) ?? CONCEPT_BRANCHES[1]!;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="concept-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] overflow-hidden"
    >
      <div className="mx-auto max-w-[1220px] px-6 lg:px-12">
        <div className="max-w-3xl mb-12 space-y-2">
          <div className="concept-heading-item flex flex-wrap items-center gap-2.5 text-[14px] font-medium text-[#DF6951]">
            <span>Understand the concept.</span>
            <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
            <span>See the connections.</span>
          </div>
          <h2
            id="concept-heading"
            className="concept-heading-item text-[clamp(1.85rem,4vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0F172A]"
          >
            Learn the logic.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <svg
              viewBox="0 0 530 265"
              className="w-full h-auto overflow-visible"
              role="img"
              aria-label="Interactive concept mind map connecting relationship rules"
            >
              {CONCEPT_BRANCHES.map((branch) => {
                const isSelected = branch.id === activeNodeId;
                return (
                  <path
                    key={branch.id}
                    className="concept-edge-line"
                    d={`M265 68 Q${(265 + branch.x) / 2} 128 ${branch.x} ${branch.y - 34}`}
                    stroke={isSelected ? '#DF6951' : '#CBD5E1'}
                    strokeWidth={isSelected ? '3' : '2'}
                    fill="none"
                    strokeLinecap="round"
                  />
                );
              })}

              <g>
                <rect x="145" y="18" width="240" height="50" rx="25" fill="#0F172A" />
                <text
                  x="265"
                  y="48"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="13.5"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                >
                  {activeBranch.rule}
                </text>
              </g>

              {CONCEPT_BRANCHES.map((branch) => {
                const isSelected = branch.id === activeNodeId;
                return (
                  <g
                    key={branch.id}
                    className="concept-node-btn cursor-pointer"
                    onClick={() => setActiveNodeId(branch.id)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveNodeId(branch.id);
                      }
                    }}
                  >
                    <rect
                      x={branch.x - 74}
                      y={branch.y - 34}
                      width="148"
                      height="64"
                      rx="16"
                      fill={isSelected ? '#FFF1DA' : '#F8F9FF'}
                      stroke={isSelected ? '#DF6951' : '#E2E8F0'}
                      strokeWidth={isSelected ? '2' : '1'}
                    />
                    <text
                      x={branch.x}
                      y={branch.y - 6}
                      textAnchor="middle"
                      fill="#0F172A"
                      fontSize="14"
                      fontWeight="600"
                      fontFamily="Inter, sans-serif"
                    >
                      {branch.termA}
                    </text>
                    <text
                      x={branch.x}
                      y={branch.y + 15}
                      textAnchor="middle"
                      fill={isSelected ? '#DF6951' : '#1E3A8A'}
                      fontSize="12.5"
                      fontWeight="500"
                      fontFamily="Inter, sans-serif"
                    >
                      → {branch.termB}
                    </text>
                  </g>
                );
              })}
            </svg>

            <p className="text-[12px] font-medium text-[#64748B] text-center lg:text-left">
              Tap any concept node to inspect its relationship rule.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full max-w-[460px] mx-auto">
              <VectorArtwork
                name="conceptAnswered"
                label="Structured concept explanation and visual relationship"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
