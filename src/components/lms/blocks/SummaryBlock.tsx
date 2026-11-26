import React from 'react';
import { SummaryBlockPayloadSchema } from '@/lib/lms/schema';

interface SummaryBlockProps {
  title: string | null;
  payload: Record<string, unknown>;
}

export function SummaryBlock({ title, payload }: SummaryBlockProps) {
  const parsed = SummaryBlockPayloadSchema.safeParse(payload);
  if (!parsed.success) return null;
  const data = parsed.data;

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5]">
          Executive Takeaways
        </span>
        <h3 className="font-serif text-2xl md:text-3xl text-[#171B3A] font-normal tracking-tight">
          {title || 'Chapter Summary & Exam Traps'}
        </h3>
      </div>

      <div className="space-y-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] block">
          Core Insights
        </span>
        <ul className="space-y-1.5 list-none">
          {data.takeaways.map((item, idx) => (
            <li key={idx} className="flex items-baseline gap-3 text-sm text-[#858B9B] leading-relaxed max-w-3xl">
              <span className="font-mono text-xs text-[#A3A8B5] select-none">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <span className="text-[#171B3A]">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {data.common_traps && data.common_traps.length > 0 && (
        <div className="space-y-2 pt-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] block">
            Common Traps to Avoid
          </span>
          <ul className="space-y-1.5 list-none">
            {data.common_traps.map((trap, idx) => (
              <li key={idx} className="flex items-baseline gap-3 text-sm text-[#858B9B] leading-relaxed max-w-3xl">
                <span className="font-mono text-xs text-[#DF6951] select-none">!</span>
                <span className="text-[#171B3A]">{trap}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
