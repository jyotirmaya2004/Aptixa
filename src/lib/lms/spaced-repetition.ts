export interface SM2Input {
  quality: number; // 0 to 5 (0: complete blackout, 3: pass with effort, 5: perfect recall)
  repetitionNumber: number;
  intervalDays: number;
  easeFactor: number;
}

export interface SM2Result {
  repetitionNumber: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewAt: Date;
}

/**
 * Calculates the next review date and parameters using the SuperMemo-2 (SM-2) algorithm.
 */
export function calculateSM2({
  quality,
  repetitionNumber,
  intervalDays,
  easeFactor,
}: SM2Input): SM2Result {
  // Clamp quality between 0 and 5
  const q = Math.max(0, Math.min(5, Math.round(quality)));

  let newRepetition = repetitionNumber;
  let newInterval = intervalDays;
  let newEase = easeFactor;

  if (q < 3) {
    // Failed recall: reset repetition count and set interval to 1 day
    newRepetition = 0;
    newInterval = 1;
  } else {
    // Successful recall
    if (newRepetition === 0) {
      newInterval = 1;
    } else if (newRepetition === 1) {
      newInterval = 6;
    } else {
      newInterval = Math.round(intervalDays * easeFactor);
    }
    newRepetition += 1;
  }

  // Update ease factor: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  newEase = newEase + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (newEase < 1.3) {
    newEase = 1.3;
  }

  const nextReviewAt = new Date();
  nextReviewAt.setDate(nextReviewAt.getDate() + newInterval);

  return {
    repetitionNumber: newRepetition,
    intervalDays: newInterval,
    easeFactor: Number(newEase.toFixed(2)),
    nextReviewAt,
  };
}
