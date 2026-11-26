'use client';

import React from 'react';
import { Flame } from 'lucide-react';

interface StreakBadgeProps {
  currentStreakDays: number;
  longestStreakDays?: number;
}

export function StreakBadge({ currentStreakDays, longestStreakDays }: StreakBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E5E7EB]">
      <Flame className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
      <div className="flex items-baseline gap-1 font-mono text-xs">
        <span className="font-semibold text-[#171B3A]">{currentStreakDays}</span>
        <span className="text-[10px] text-[#858B9B] uppercase tracking-wider">
          Day Streak
        </span>
      </div>
      {typeof longestStreakDays === 'number' && (
        <span className="font-mono text-[10px] text-[#A3A8B5] border-l border-[#E5E7EB] pl-2 ml-1">
          Peak: {longestStreakDays}d
        </span>
      )}
    </div>
  );
}
