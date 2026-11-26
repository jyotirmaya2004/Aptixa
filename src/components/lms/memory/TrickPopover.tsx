'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface TrickPopoverProps {
  term: string;
  trickType?: 'mnemonic' | 'visual_analogy' | 'acronym' | 'story' | 'peg_system';
  description: string;
  example?: string | null;
  triggerKeywords?: string[];
  children?: React.ReactNode;
}

export function TrickPopover({
  term,
  trickType = 'mnemonic',
  description,
  example,
  triggerKeywords = [],
  children,
}: TrickPopoverProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
    >
      <button
        type="button"
        className="underline decoration-[#C5A880] decoration-dotted underline-offset-4 font-medium text-[#171B3A] cursor-help inline-flex items-center gap-0.5"
        aria-expanded={isOpen}
      >
        {children || term}
        <Sparkles className="w-3 h-3 text-[#C5A880] inline shrink-0" aria-hidden="true" />
      </button>

      {isOpen && (
        <span
          role="tooltip"
          className="absolute z-40 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 bg-white border border-[#E5E7EB] p-3 shadow-md text-left pointer-events-none block animate-in fade-in duration-100"
        >
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#C5A880] block font-semibold">
            Memory Trigger · {trickType.replace('_', ' ')}
          </span>
          <span className="font-sans text-xs text-[#171B3A] leading-snug mt-1 block">
            {description}
          </span>
          {example && (
            <span className="font-mono text-[10px] text-[#858B9B] mt-1.5 pt-1.5 border-t border-[#F1F3F9] block">
              Ex: {example}
            </span>
          )}
          {triggerKeywords.length > 0 && (
            <span className="flex flex-wrap gap-1 mt-1.5">
              {triggerKeywords.map((kw, i) => (
                <span
                  key={i}
                  className="font-mono text-[8px] bg-[#F8F9FF] text-[#1E3A8A] px-1 py-0.5 border border-[#E2E8F0]"
                >
                  {kw}
                </span>
              ))}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
