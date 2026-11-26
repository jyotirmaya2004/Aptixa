'use client';

import React, { useState } from 'react';
import { Award, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { PYQBlockPayload } from '@/lib/lms/types';

interface PYQBlockProps {
  title?: string | null;
  payload: Record<string, unknown>;
}

export function PYQBlock({ title, payload }: PYQBlockProps) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const data: PYQBlockPayload = {
    year: typeof payload.year === 'number' ? payload.year : 2023,
    exam_name: typeof payload.exam_name === 'string' ? payload.exam_name : 'Standard Examination',
    question_text: typeof payload.question_text === 'string' ? payload.question_text : '',
    options: Array.isArray(payload.options) ? (payload.options as string[]) : [],
    correct_option: typeof payload.correct_option === 'string' ? payload.correct_option : '',
    explanation: typeof payload.explanation === 'string' ? payload.explanation : '',
    shift_or_session: typeof payload.shift_or_session === 'string' ? payload.shift_or_session : undefined,
  };

  return (
    <div className="border border-[#E5E7EB] bg-white p-6 space-y-4">
      <div className="flex items-center justify-between gap-4 border-b border-[#F1F3F9] pb-3">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#171B3A] font-medium">
            {title || `${data.exam_name} ${data.year}`}
          </span>
          {data.shift_or_session && (
            <span className="font-mono text-[10px] text-[#A3A8B5]">
              ({data.shift_or_session})
            </span>
          )}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] bg-[#F8F9FF] px-2 py-0.5 border border-[#E5E7EB]">
          Official Paper
        </span>
      </div>

      <div className="space-y-3">
        <p className="font-serif text-base text-[#171B3A] leading-relaxed">
          {data.question_text}
        </p>

        {data.options.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
            {data.options.map((option, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isSelected = selectedOption === option;
              const isCorrect = showAnswer && option === data.correct_option;
              const isIncorrect = showAnswer && isSelected && option !== data.correct_option;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedOption(option)}
                  className={`text-left p-3 border text-xs font-sans transition-none flex items-start gap-2.5 ${
                    isCorrect
                      ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                      : isIncorrect
                      ? 'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]'
                      : isSelected
                      ? 'border-[#171B3A] bg-[#F8F9FF] text-[#171B3A]'
                      : 'border-[#E5E7EB] bg-white hover:border-[#CBD5E1] text-[#171B3A]'
                  }`}
                >
                  <span className="font-mono text-[10px] font-semibold text-[#858B9B] shrink-0 mt-0.5">
                    ({letter})
                  </span>
                  <span className="flex-1 leading-snug">{option}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#F1F3F9]">
        <button
          type="button"
          onClick={() => setShowAnswer(!showAnswer)}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#858B9B] hover:text-[#171B3A] transition-none cursor-pointer"
        >
          {showAnswer ? (
            <>
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hide Answer & Explanation</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reveal Official Solution</span>
            </>
          )}
        </button>

        {showAnswer && data.correct_option && (
          <span className="font-mono text-xs text-[#065F46] font-medium flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
            Correct: {data.correct_option}
          </span>
        )}
      </div>

      {showAnswer && data.explanation && (
        <div className="p-4 bg-[#F8F9FF] border border-[#E5E7EB] space-y-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] block">
            Official Commission Rationale
          </span>
          <p className="font-sans text-xs text-[#171B3A] leading-relaxed whitespace-pre-wrap">
            {data.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
