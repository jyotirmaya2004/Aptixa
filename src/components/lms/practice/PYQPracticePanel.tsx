'use client';

import React, { useState } from 'react';
import { Award, ChevronDown, ChevronUp } from 'lucide-react';

export interface PYQItem {
  id: string;
  year: number;
  exam_name: string;
  question_text: string;
  options: { id: string; option_text: string }[];
  correct_option_id?: string;
  explanation?: string;
  tags?: { id: string; name: string; slug: string }[];
}

interface PYQPracticePanelProps {
  pyqs: PYQItem[];
}

export function PYQPracticePanel({ pyqs }: PYQPracticePanelProps) {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  if (pyqs.length === 0) return null;

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="border border-[#E5E7EB] bg-white p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-[#F1F3F9] pb-4">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
          <h3 className="font-serif text-xl text-[#171B3A] font-medium">
            Previous Year Questions (PYQ)
          </h3>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5]">
          Authentic Papers
        </span>
      </div>

      <div className="space-y-4">
        {pyqs.map((q, idx) => {
          const isRevealed = revealedIds[q.id];

          return (
            <div key={q.id} className="p-4 border border-[#E5E7EB] bg-white space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#D97706] bg-[#FEF3C7] px-2 py-0.5 border border-[#FDE68A]">
                  {q.exam_name} {q.year}
                </span>
                <span className="font-mono text-xs text-[#A3A8B5]">Item {idx + 1}</span>
              </div>

              <p className="font-serif text-sm text-[#171B3A] leading-relaxed">
                {q.question_text}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {q.options.map((opt, oIdx) => (
                  <div
                    key={opt.id}
                    className="p-2.5 border border-[#E5E7EB] text-xs font-sans text-[#171B3A] flex items-baseline gap-2 bg-[#F8F9FF]"
                  >
                    <span className="font-mono text-[10px] text-[#858B9B]">
                      ({String.fromCharCode(65 + oIdx)})
                    </span>
                    <span>{opt.option_text}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleReveal(q.id)}
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#858B9B] hover:text-[#171B3A] transition-none cursor-pointer"
                >
                  {isRevealed ? (
                    <>
                      <span>Hide Official Solution</span>
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>Show Solution & Analysis</span>
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>

              {isRevealed && q.explanation && (
                <div className="p-3 bg-[#F8F9FF] border border-[#E5E7EB] text-xs space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] block">
                    Commission Solution
                  </span>
                  <p className="font-sans text-[#171B3A] leading-relaxed">
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
