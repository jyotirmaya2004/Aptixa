import React from 'react';
import { ReferenceBlockPayloadSchema } from '@/lib/lms/schema';

interface ReferenceBlockProps {
  title: string | null;
  payload: Record<string, unknown>;
}

export function ReferenceBlock({ title, payload }: ReferenceBlockProps) {
  const parsed = ReferenceBlockPayloadSchema.safeParse(payload);
  if (!parsed.success) return null;
  const data = parsed.data;

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5]">
          Academic Citations
        </span>
        <h3 className="font-serif text-2xl md:text-3xl text-[#171B3A] font-normal tracking-tight">
          {title || 'Authoritative References & Sources'}
        </h3>
      </div>

      <ul className="space-y-2 list-none">
        {data.sources.map((src, idx) => (
          <li key={idx} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 text-xs md:text-sm text-[#858B9B]">
            <span className="font-mono text-xs text-[#A3A8B5] shrink-0">
              [{String(idx + 1).padStart(2, '0')}]
            </span>
            <div className="space-x-2">
              <span className="font-medium text-[#171B3A]">{src.title}</span>
              {src.author && <span className="text-[#858B9B]">by {src.author}</span>}
              {src.edition_or_chapter && (
                <span className="text-[#A3A8B5]">({src.edition_or_chapter})</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
