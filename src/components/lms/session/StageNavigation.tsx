'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export type LearningStageId = 'lesson' | 'task' | 'questions' | 'pyq';

export interface StageStatusInfo {
  id: LearningStageId;
  label: string;
  completedCount?: number;
  totalCount?: number;
  isCompleted: boolean;
}

interface StageNavigationProps {
  stages: StageStatusInfo[];
  activeStage: LearningStageId;
  onSelectStage: (stage: LearningStageId) => void;
}

export function StageNavigation({
  stages,
  activeStage,
  onSelectStage,
}: StageNavigationProps) {
  return (
    <nav
      aria-label="Learning stages"
      className="flex items-center justify-center gap-6 sm:gap-10 md:gap-12 overflow-x-auto no-scrollbar"
    >
      {stages.map((stage) => {
        const isCurrent = stage.id === activeStage;

        return (
          <button
            key={stage.id}
            type="button"
            onClick={() => onSelectStage(stage.id)}
            aria-current={isCurrent ? 'step' : undefined}
            className={cn(
              'inline-flex items-center gap-2 py-1 text-sm sm:text-base font-display transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171B3A]',
              isCurrent
                ? 'text-[#171B3A] font-semibold'
                : 'text-[#6B7280] hover:text-[#171B3A] font-medium'
            )}
          >
            {isCurrent && (
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#DF6951] shrink-0"
                aria-hidden="true"
              />
            )}
            <span>{stage.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
