import React from 'react';
import { MemoryTrick } from '@/lib/lms/types';

interface MemoryTrickBlockProps {
  tricks: MemoryTrick[];
}

export function MemoryTrickBlock({ tricks }: MemoryTrickBlockProps) {
  if (!tricks || tricks.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5]">
          Cognitive Anchors & Shortcuts
        </span>
        <h3 className="font-serif text-2xl md:text-3xl text-[#171B3A] font-normal tracking-tight">
          Memory Techniques & Mnemonics
        </h3>
      </div>

      <div className="space-y-6">
        {tricks.map((trick, idx) => (
          <div key={trick.id || idx} className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#A3A8B5] select-none">
                  Trick {String(idx + 1).padStart(2, '0')}
                </span>
                <h4 className="font-serif text-lg text-[#171B3A] font-normal">
                  {trick.title}
                </h4>
              </div>
              <span className="font-mono text-xs text-[#A3A8B5] capitalize">
                {trick.trick_type.replace('_', ' ')}
              </span>
            </div>

            <p className="font-sans text-sm text-[#858B9B] leading-relaxed max-w-3xl">
              {trick.description}
            </p>

            {trick.example && (
              <div className="text-xs text-[#858B9B] pl-3">
                <span className="font-mono uppercase text-[#A3A8B5] mr-2">Application:</span>
                <span className="italic text-[#171B3A]">{trick.example}</span>
              </div>
            )}

            {trick.trigger_keywords && trick.trigger_keywords.length > 0 && (
              <div className="text-xs text-[#A3A8B5] space-x-2">
                <span className="font-mono uppercase">Triggers:</span>
                <span className="text-[#858B9B]">{trick.trigger_keywords.join(' · ')}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
