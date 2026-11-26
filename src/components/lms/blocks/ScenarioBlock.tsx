'use client';

import React, { useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp, Lightbulb } from 'lucide-react';
import { ScenarioBlockPayload } from '@/lib/lms/types';

interface ScenarioBlockProps {
  title?: string | null;
  payload: Record<string, unknown>;
}

export function ScenarioBlock({ title, payload }: ScenarioBlockProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const data: ScenarioBlockPayload = {
    domain: typeof payload.domain === 'string' ? payload.domain : 'Real-Life Scenario',
    narrative: typeof payload.narrative === 'string' ? payload.narrative : '',
    concept_applied: typeof payload.concept_applied === 'string' ? payload.concept_applied : '',
    worked_solution: typeof payload.worked_solution === 'string' ? payload.worked_solution : '',
    key_insight: typeof payload.key_insight === 'string' ? payload.key_insight : undefined,
  };

  const isLong = data.narrative.length > 300;
  const displayNarrative = isLong && !isExpanded ? `${data.narrative.slice(0, 300)}...` : data.narrative;

  return (
    <div className="border-l-2 border-[#D97706] bg-[#F8F9FF] p-6 space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#D97706] font-medium">
            {data.domain}
          </span>
        </div>
        {title && (
          <h3 className="font-serif text-base text-[#171B3A] font-medium">
            {title}
          </h3>
        )}
      </div>

      <div className="space-y-2">
        <p className="font-sans text-sm text-[#171B3A] leading-relaxed">
          {displayNarrative}
        </p>
        {isLong && (
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center gap-1 font-mono text-xs text-[#858B9B] hover:text-[#171B3A] transition-none cursor-pointer"
          >
            {isExpanded ? (
              <>
                <span>Show less</span>
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              </>
            ) : (
              <>
                <span>Read full scenario</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </>
            )}
          </button>
        )}
      </div>

      {data.concept_applied && (
        <div className="p-3 bg-white border border-[#E5E7EB] space-y-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#858B9B] block">
            Applied Examination Concept
          </span>
          <p className="font-sans text-xs text-[#171B3A] font-medium">
            {data.concept_applied}
          </p>
        </div>
      )}

      {data.worked_solution && (
        <div className="space-y-2 pt-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#858B9B] block">
            Analytical Resolution
          </span>
          <div className="font-mono text-xs text-[#171B3A] bg-white p-3 border border-[#E5E7EB] whitespace-pre-wrap leading-relaxed">
            {data.worked_solution}
          </div>
        </div>
      )}

      {data.key_insight && (
        <div className="flex items-start gap-2 pt-1 text-xs text-[#858B9B]">
          <Lightbulb className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="italic font-serif">
            {data.key_insight}
          </p>
        </div>
      )}
    </div>
  );
}
