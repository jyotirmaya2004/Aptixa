'use client';

import React, { useState } from 'react';

export type PropositionType = 'A' | 'E' | 'I' | 'O';

interface InteractiveVennDiagramProps {
  proposition?: PropositionType;
  subjectLabel?: string;
  predicateLabel?: string;
  interactive?: boolean;
}

export function InteractiveVennDiagram({
  proposition = 'A',
  subjectLabel = 'Subject (S)',
  predicateLabel = 'Predicate (P)',
  interactive = true,
}: InteractiveVennDiagramProps) {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  // Region explanations based on proposition
  const getRegionDetails = (region: string) => {
    switch (region) {
      case 'only-s':
        return {
          title: `Only ${subjectLabel} (S ∩ P')`,
          description:
            proposition === 'A'
              ? 'Empty region (shaded out). Because All S are P, no element exists here.'
              : proposition === 'O'
              ? 'Contains at least one element (Some S are not P).'
              : 'Members of S that are not members of P.',
        };
      case 'overlap':
        return {
          title: `Intersection (S ∩ P)`,
          description:
            proposition === 'E'
              ? 'Empty region (shaded out). Because No S is P, the intersection is void.'
              : proposition === 'I'
              ? 'Guaranteed non-empty. There is at least one entity that is both S and P.'
              : proposition === 'A'
              ? 'Contains all members of S that are also P.'
              : 'Common entities that belong to both classes.',
        };
      case 'only-p':
        return {
          title: `Only ${predicateLabel} (S' ∩ P)`,
          description: 'Members of P that are not members of S.',
        };
      default:
        return null;
    }
  };

  const selectedDetails = activeRegion ? getRegionDetails(activeRegion) : null;

  return (
    <div className="space-y-4">
      {/* SVG Canvas */}
      <div className="w-full flex items-center justify-center p-4 bg-[#F8F9FF] rounded-2xl">
        <svg
          viewBox="0 0 400 240"
          className="w-full max-w-md h-auto select-none"
          role="img"
          aria-label={`Euler-Venn diagram for Proposition ${proposition}`}
        >
          <defs>
            {/* Striped pattern for shaded (empty) regions */}
            <pattern
              id="hatch-pattern"
              width="8"
              height="8"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2="8" stroke="#DF6951" strokeWidth="2" opacity="0.6" />
            </pattern>

            {/* Clipping paths for intersection */}
            <clipPath id="clip-s">
              <circle cx="160" cy="120" r="75" />
            </clipPath>
          </defs>

          {/* Background Canvas */}
          <rect width="400" height="240" fill="transparent" />

          {/* Region 1: Only S (Left Moon) */}
          <circle
            cx="160"
            cy="120"
            r="75"
            fill={
              proposition === 'A'
                ? 'url(#hatch-pattern)'
                : activeRegion === 'only-s'
                ? '#E0E7FF'
                : '#FFFFFF'
            }
            stroke="#171B3A"
            strokeWidth="2"
            onClick={() => interactive && setActiveRegion('only-s')}
            className={interactive ? 'cursor-pointer transition-colors duration-150' : ''}
          />

          {/* Region 3: Only P (Right Moon) */}
          <circle
            cx="240"
            cy="120"
            r="75"
            fill={activeRegion === 'only-p' ? '#E0E7FF' : '#FFFFFF'}
            stroke="#171B3A"
            strokeWidth="2"
            fillOpacity="0.8"
            onClick={() => interactive && setActiveRegion('only-p')}
            className={interactive ? 'cursor-pointer transition-colors duration-150' : ''}
          />

          {/* Region 2: Overlap (Intersection S ∩ P) */}
          <g clipPath="url(#clip-s)">
            <circle
              cx="240"
              cy="120"
              r="75"
              fill={
                proposition === 'E'
                  ? 'url(#hatch-pattern)'
                  : activeRegion === 'overlap'
                  ? '#C7D2FE'
                  : '#EEF2FF'
              }
              stroke="#171B3A"
              strokeWidth="2"
              onClick={() => interactive && setActiveRegion('overlap')}
              className={interactive ? 'cursor-pointer transition-colors duration-150' : ''}
            />
          </g>

          {/* Existential Marker "X" for Particular Propositions (I and O) */}
          {proposition === 'I' && (
            <g transform="translate(200, 120)">
              <text
                x="0"
                y="6"
                textAnchor="middle"
                fontSize="20"
                fontWeight="bold"
                fill="#DF6951"
              >
                ✕
              </text>
            </g>
          )}

          {proposition === 'O' && (
            <g transform="translate(130, 120)">
              <text
                x="0"
                y="6"
                textAnchor="middle"
                fontSize="20"
                fontWeight="bold"
                fill="#DF6951"
              >
                ✕
              </text>
            </g>
          )}

          {/* Labels for S and P */}
          <text
            x="130"
            y="35"
            textAnchor="middle"
            fontFamily="sans-serif"
            fontSize="13"
            fontWeight="600"
            fill="#171B3A"
          >
            {subjectLabel}
          </text>

          <text
            x="270"
            y="35"
            textAnchor="middle"
            fontFamily="sans-serif"
            fontSize="13"
            fontWeight="600"
            fill="#171B3A"
          >
            {predicateLabel}
          </text>
        </svg>
      </div>

      {/* Interactive Region Insight */}
      {interactive && (
        <div className="p-4 bg-white rounded-xl space-y-1 text-sm font-sans">
          {selectedDetails ? (
            <>
              <div className="font-serif text-base font-semibold text-[#171B3A]">
                {selectedDetails.title}
              </div>
              <p className="text-[#595E70] leading-relaxed">
                {selectedDetails.description}
              </p>
            </>
          ) : (
            <p className="text-[#858B9B] italic">
              Click any diagram region above to inspect its logical set properties.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
