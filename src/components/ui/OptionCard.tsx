'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';
import { MathRenderer } from '@/components/ui/MathRenderer';

export interface OptionCardProps {
  index: number;
  text: string;
  selected?: boolean;
  isCorrectResult?: boolean;
  isWrongResult?: boolean;
  disabled?: boolean;
  onSelect: (index: number) => void;
  hotkey?: string;
}

export function OptionCard({
  index,
  text,
  selected = false,
  isCorrectResult,
  isWrongResult,
  disabled = false,
  onSelect,
}: OptionCardProps) {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  const letter = letters[index] || String.fromCharCode(65 + index);

  // Unboxed, clean architectural row styling with ZERO transitions and NO borders
  let stateClasses = 'bg-transparent text-[#181E4B] hover:bg-slate-50/70';
  let badgeClasses =
    'border border-slate-300 bg-white text-slate-600 group-hover:border-slate-400 group-hover:text-[#181E4B]';

  if (selected) {
    stateClasses = 'bg-[#181E4B]/[0.05] text-[#181E4B] font-medium';
    badgeClasses = 'bg-[#181E4B] text-white border-transparent';
  }

  if (isCorrectResult) {
    stateClasses = 'bg-emerald-50/80 text-emerald-950 font-medium';
    badgeClasses = 'bg-emerald-600 text-white border-transparent';
  } else if (isWrongResult) {
    stateClasses = 'bg-rose-50/80 text-rose-950';
    badgeClasses = 'bg-rose-600 text-white border-transparent';
  }

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={disabled}
      onClick={() => onSelect(index)}
      className={cn(
        'group w-full text-left flex items-start sm:items-center gap-3.5 sm:gap-4 py-3 sm:py-3.5 px-3 sm:px-4 rounded-xl transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#181E4B] disabled:cursor-default',
        stateClasses
      )}
    >
      {/* Clean Letter / Radio Indicator (Zero Transitions) */}
      <div
        className={cn(
          'flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold tracking-wider uppercase transition-none mt-0.5 sm:mt-0',
          badgeClasses
        )}
      >
        {isCorrectResult ? (
          <Check size={15} className="stroke-[3]" aria-hidden="true" />
        ) : isWrongResult ? (
          <X size={15} className="stroke-[3]" aria-hidden="true" />
        ) : (
          letter
        )}
      </div>

      {/* Option Text / Math */}
      <div className="flex-1 font-sans text-base sm:text-lg md:text-xl leading-relaxed text-[#181E4B]">
        <MathRenderer text={text} />
      </div>
    </button>
  );
}
