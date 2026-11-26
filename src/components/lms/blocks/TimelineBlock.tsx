import React from 'react';
import { TimelineBlockPayloadSchema } from '@/lib/lms/schema';

interface TimelineBlockProps {
  title: string | null;
  payload: Record<string, unknown>;
}

export function TimelineBlock({ title, payload }: TimelineBlockProps) {
  const parsed = TimelineBlockPayloadSchema.safeParse(payload);
  if (!parsed.success) return null;
  const data = parsed.data;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5]">
          Chronological Evolution
        </span>
        <h3 className="font-serif text-2xl md:text-3xl text-[#171B3A] font-normal tracking-tight">
          {title || 'Historical Timeline'}
        </h3>
      </div>

      <div className="space-y-6">
        {data.events.map((ev, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
              <span className="font-mono text-xs text-[#A3A8B5] shrink-0">
                {ev.period}
              </span>
              <h4 className="font-serif text-lg text-[#171B3A] font-normal">
                {ev.title}
              </h4>
            </div>
            <p className="font-sans text-sm text-[#858B9B] leading-relaxed max-w-3xl sm:pl-28">
              {ev.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
