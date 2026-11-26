import React from 'react';
import { LearningMethod } from '@/lib/lms/types';
import { MathRenderer } from '@/components/ui/MathRenderer';

interface MethodBlockProps {
  methods: LearningMethod[];
}

export function MethodBlock({ methods }: MethodBlockProps) {
  if (!methods || methods.length === 0) return null;

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5]">
          Alternative Solving Approaches
        </span>
        <h3 className="font-serif text-2xl md:text-3xl text-[#171B3A] font-normal tracking-tight">
          Multiple Resolution Methods
        </h3>
        <p className="font-sans text-xs text-[#858B9B]">
          Compare standard formal methods against high-speed examination shortcuts.
        </p>
      </div>

      <div className="space-y-8">
        {methods.map((method, idx) => (
          <div key={method.id || idx} className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#A3A8B5] select-none">
                  Method {String(idx + 1).padStart(2, '0')}
                </span>
                <h4 className="font-serif text-lg md:text-xl text-[#171B3A] font-normal">
                  {method.name}
                </h4>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs text-[#A3A8B5]">
                <span className="capitalize">{method.approach_type}</span>
                {method.time_complexity_seconds && (
                  <span>~{method.time_complexity_seconds}s execution</span>
                )}
              </div>
            </div>

            {method.description && (
              <p className="font-sans text-sm text-[#858B9B] leading-relaxed max-w-3xl">
                {method.description}
              </p>
            )}

            {method.formula && (
              <div className="py-1 text-[#171B3A]">
                <MathRenderer content={`$$${method.formula}$$`} />
              </div>
            )}

            {method.steps && Array.isArray(method.steps) && method.steps.length > 0 && (
              <div className="space-y-1.5 pl-3">
                {method.steps.map((st, sIdx) => (
                  <div key={sIdx} className="flex items-baseline gap-2.5 text-xs text-[#858B9B]">
                    <span className="font-mono text-[#A3A8B5]">Step {st.step || sIdx + 1}:</span>
                    <span className="font-sans text-[#171B3A]">{st.action}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-[#858B9B] pt-1">
              {method.pros && method.pros.length > 0 && (
                <div>
                  <span className="font-mono uppercase text-[#A3A8B5] mr-2">Strengths:</span>
                  <span className="text-[#171B3A]">{method.pros.join(', ')}</span>
                </div>
              )}
              {method.cons && method.cons.length > 0 && (
                <div>
                  <span className="font-mono uppercase text-[#A3A8B5] mr-2">Trade-offs:</span>
                  <span className="text-[#858B9B]">{method.cons.join(', ')}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
