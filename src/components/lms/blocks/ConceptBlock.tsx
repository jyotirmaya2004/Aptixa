import React from 'react';
import { ConceptBlockPayloadSchema } from '@/lib/lms/schema';

interface ConceptBlockProps {
  title: string | null;
  payload: Record<string, unknown>;
}

export function ConceptBlock({ title, payload }: ConceptBlockProps) {
  const parsed = ConceptBlockPayloadSchema.safeParse(payload);
  if (!parsed.success) {
    return null;
  }
  const data = parsed.data;

  return (
    <div className="space-y-3">
      {title && (
        <h3 className="font-serif text-xl md:text-2xl text-[#171B3A] tracking-tight font-normal">
          {title}
        </h3>
      )}
      <div className="font-sans text-sm md:text-base text-[#171B3A] leading-relaxed max-w-3xl">
        {data.definition}
      </div>
      {data.key_principle && (
        <div className="font-sans text-xs md:text-sm text-[#858B9B] pl-4 space-y-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] block">
            Governing Principle
          </span>
          <p className="italic text-[#171B3A]">{data.key_principle}</p>
        </div>
      )}
      {data.context && (
        <p className="font-sans text-xs text-[#858B9B] leading-relaxed max-w-2xl">
          {data.context}
        </p>
      )}
    </div>
  );
}
