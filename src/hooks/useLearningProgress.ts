'use client';

import { useState } from 'react';

export interface ProgressSummary {
  totalModulesAttempted: number;
  totalModulesMastered: number;
  overallAccuracyPercentage: number;
  activeStreakDays: number;
}

export function useLearningProgress(): ProgressSummary {
  const [progress] = useState<ProgressSummary>({
    totalModulesAttempted: 18,
    totalModulesMastered: 12,
    overallAccuracyPercentage: 78,
    activeStreakDays: 5,
  });

  return progress;
}
