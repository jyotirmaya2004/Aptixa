import React from 'react';
import { TheoryBlockPayloadSchema } from '@/lib/lms/schema';

interface TheoryBlockProps {
  title: string | null;
  payload: Record<string, unknown>;
}

export function TheoryBlock({ title, payload }: TheoryBlockProps) {
  const parsed = TheoryBlockPayloadSchema.safeParse(payload);
  if (!parsed.success) {
    return null;
  }
  const data = parsed.data;

  return (
    <div className="space-y-4">
      {title && (
        <h3 className="font-serif text-xl md:text-2xl text-[#171B3A] tracking-tight font-normal">
          {title}
        </h3>
      )}

      {data.detailed_text && (
        <div className="font-sans text-sm md:text-base text-[#171B3A] leading-relaxed max-w-3xl whitespace-pre-line">
          {data.detailed_text}
        </div>
      )}

      {data.subsections && data.subsections.length > 0 && (
        <div className="space-y-4">
          {data.subsections.map((sub, idx) => (
            <div key={idx} className="space-y-1.5">
              <h4 className="font-serif text-lg text-[#171B3A]">
                {sub.subtitle}
              </h4>
              <p className="font-sans text-sm text-[#858B9B] leading-relaxed max-w-3xl">
                {sub.content}
              </p>
            </div>
          ))}
        </div>
      )}

      {data.points && data.points.length > 0 && (
        <ul className="space-y-2 list-none">
          {data.points.map((pt, idx) => (
            <li key={idx} className="flex items-baseline gap-3 text-sm text-[#858B9B] leading-relaxed max-w-3xl">
              <span className="font-mono text-xs text-[#A3A8B5] select-none">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <span className="text-[#171B3A]">{pt}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
