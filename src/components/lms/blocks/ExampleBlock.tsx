import React from 'react';
import { SolvedExample } from '@/lib/lms/types';
import { MathRenderer } from '@/components/ui/MathRenderer';

interface ExampleBlockProps {
  examples: SolvedExample[];
}

export function ExampleBlock({ examples }: ExampleBlockProps) {
  if (!examples || examples.length === 0) return null;

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5]">
          Worked Applications
        </span>
        <h3 className="font-serif text-2xl md:text-3xl text-[#171B3A] font-normal tracking-tight">
          Solved Examples & Step-by-Step Proofs
        </h3>
      </div>

      <div className="space-y-8">
        {examples.map((ex, idx) => (
          <div key={ex.id || idx} className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-mono text-xs text-[#A3A8B5]">
                Example {String(idx + 1).padStart(2, '0')} · {ex.difficulty}
              </span>
            </div>

            <div className="font-sans text-sm md:text-base text-[#171B3A] leading-relaxed max-w-3xl font-medium whitespace-pre-line">
              {ex.question_text}
            </div>

            {ex.question_latex && (
              <div className="py-1 text-[#171B3A]">
                <MathRenderer content={`$$${ex.question_latex}$$`} />
              </div>
            )}

            <div className="space-y-2 pt-1 pl-3">
              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] block">
                  Standard Resolution
                </span>
                <div className="font-sans text-sm text-[#858B9B] leading-relaxed max-w-3xl whitespace-pre-line">
                  {ex.standard_solution}
                </div>
              </div>

              {ex.alternative_solution && (
                <div className="space-y-1 pt-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] block">
                    Alternative / Shortcut Method
                  </span>
                  <div className="font-sans text-sm text-[#858B9B] leading-relaxed max-w-3xl whitespace-pre-line">
                    {ex.alternative_solution}
                  </div>
                </div>
              )}

              {ex.key_takeaway && (
                <div className="pt-2 text-xs text-[#858B9B] italic max-w-2xl">
                  Key Takeaway: <span className="text-[#171B3A]">{ex.key_takeaway}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
