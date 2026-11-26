'use client';

import { useState } from 'react';
import { FlashcardItem } from '@/lib/lms/types';

export interface FlashcardSessionState {
  currentIndex: number;
  isFlipped: boolean;
  reviewedCardsCount: number;
  isCompleted: boolean;
  flip: () => void;
  nextCard: () => void;
  prevCard: () => void;
  resetSession: () => void;
}

export function useFlashcardSession(cards: FlashcardItem[]): FlashcardSessionState {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewedCardsCount, setReviewedCardsCount] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const flip = () => setIsFlipped((prev) => !prev);

  const nextCard = () => {
    setIsFlipped(false);
    setReviewedCardsCount((c) => c + 1);
    if (currentIndex + 1 < cards.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const prevCard = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  };

  const resetSession = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setReviewedCardsCount(0);
    setIsCompleted(false);
  };

  return {
    currentIndex,
    isFlipped,
    reviewedCardsCount,
    isCompleted,
    flip,
    nextCard,
    prevCard,
    resetSession,
  };
}
