import React from 'react';
import { FormulaBlockPayloadSchema } from '@/lib/lms/schema';
import { MathRenderer } from '@/components/ui/MathRenderer';

interface FormulaBlockProps {
  title: string | null;
  payload: Record<string, unknown>;
}

export function FormulaBlock({ title, payload }: FormulaBlockProps) {
  const parsed = FormulaBlockPayloadSchema.safeParse(payload);
  if (!parsed.success) {
    return null;
  }
  const data = parsed.data;

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5]">
          Mathematical Formulation
        </span>
        <h3 className="font-serif text-xl md:text-2xl text-[#171B3A] font-normal tracking-tight">
          {title || data.formula_name}
        </h3>
      </div>

      <div className="py-2 overflow-x-auto text-lg text-[#171B3A]">
        <MathRenderer content={`$$${data.latex}$$`} />
      </div>

      {data.description && (
        <p className="font-sans text-sm text-[#858B9B] leading-relaxed max-w-2xl">
          {data.description}
        </p>
      )}

      {data.variables && Object.keys(data.variables).length > 0 && (
        <div className="space-y-1.5 pt-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] block">
            Variable Definitions
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-[#858B9B]">
            {Object.entries(data.variables).map(([key, val]) => (
              <div key={key} className="flex items-baseline gap-2">
                <span className="font-mono text-[#171B3A]">{key}:</span>
                <span>{val}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
