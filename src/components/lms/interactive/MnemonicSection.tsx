'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Zap, Check } from 'lucide-react';
import { MemoryTrick } from '@/lib/lms/types';

interface MnemonicSectionProps {
  tricks: MemoryTrick[];
}

export function MnemonicSection({ tricks }: MnemonicSectionProps) {
  // Track open cards
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    new Set(tricks.slice(0, 1).map((t) => t.id))
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  if (!tricks || tricks.length === 0) return null;

  return (
    <div className="space-y-6 py-4">
      {/* Header */}
      <div className="space-y-1">
        <h3 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal tracking-tight">
          Memory Techniques & Speed Shortcuts
        </h3>
        <p className="font-sans text-base text-[#595E70]">
          High-yield mnemonics, elimination rules, and recall anchors designed to eliminate scratch work and speed up exam deductions.
        </p>
      </div>

      {/* Interactive Mnemonic Cards Grid */}
      <div className="space-y-3 max-w-3xl">
        {tricks.map((trick) => {
          const isExpanded = expandedIds.has(trick.id);

          return (
            <div
              key={trick.id}
              className="bg-white rounded-2xl overflow-hidden transition-none"
            >
              {/* Card Header Trigger */}
              <button
                type="button"
                onClick={() => toggleExpand(trick.id)}
                className="w-full p-5 text-left flex items-start justify-between gap-4 cursor-pointer hover:bg-[#F8F9FF] transition-none"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-[#FFFBEB] text-[#D97706] font-mono text-xs font-semibold uppercase rounded">
                      {trick.trick_type || 'Mnemonic'}
                    </span>
                    {trick.trigger_keywords && trick.trigger_keywords.length > 0 && (
                      <span className="font-mono text-xs text-[#858B9B]">
                        Keywords: {trick.trigger_keywords.slice(0, 3).join(', ')}
                      </span>
                    )}
                  </div>

                  <h4 className="font-serif text-xl sm:text-2xl text-[#171B3A] font-medium leading-snug">
                    {trick.title}
                  </h4>
                </div>

                <div className="p-2 text-[#858B9B] hover:text-[#171B3A] shrink-0">
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>
              </button>

              {/* Expandable Explanation & Worked Demonstration */}
              {isExpanded && (
                <div className="px-5 pb-6 pt-1 space-y-4 border-t border-[#F1F2F6]">
                  <div className="space-y-1.5">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#858B9B]">
                      Mnemonic Breakdown
                    </span>
                    <p className="font-sans text-base sm:text-lg text-[#33384B] leading-relaxed whitespace-pre-line">
                      {trick.description}
                    </p>
                  </div>

                  {trick.example && (
                    <div className="p-4 bg-[#F8F9FF] rounded-xl space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#1E3A8A] uppercase">
                        <Zap className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
                        <span>Practical Application in Questions</span>
                      </div>
                      <p className="font-sans text-sm sm:text-base text-[#1E3A8A] leading-relaxed">
                        {trick.example}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-xs font-sans text-[#059669]">
                    <Check className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                    <span>Added to instant recall checklist</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
