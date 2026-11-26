import React from 'react';
import { ComparisonBlockPayloadSchema } from '@/lib/lms/schema';

interface ComparisonBlockProps {
  title: string | null;
  payload: Record<string, unknown>;
}

export function ComparisonBlock({ title, payload }: ComparisonBlockProps) {
  const parsed = ComparisonBlockPayloadSchema.safeParse(payload);
  if (!parsed.success) return null;
  const data = parsed.data;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5]">
          Comparative Analysis
        </span>
        <h3 className="font-serif text-2xl md:text-3xl text-[#171B3A] font-normal tracking-tight">
          {title || 'Comparative Classification'}
        </h3>
      </div>

      <div className="space-y-6">
        {data.aspects.map((aspect, aIdx) => (
          <div key={aIdx} className="space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] block">
              Parameter: {aspect}
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.entities.map((entity, eIdx) => (
                <div key={eIdx} className="space-y-1">
                  <h4 className="font-serif text-base text-[#171B3A] font-normal">
                    {entity.name}
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-[#858B9B] leading-relaxed">
                    {entity.values[aIdx] || '—'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
