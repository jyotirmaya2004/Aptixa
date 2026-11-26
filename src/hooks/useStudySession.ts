'use client';

import { useState, useEffect, useRef } from 'react';

export interface StudySessionTracker {
  elapsedSeconds: number;
  isActive: boolean;
  pause: () => void;
  resume: () => void;
  reset: () => void;
}

export function useStudySession(initialActive = true): StudySessionTracker {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isActive, setIsActive] = useState(initialActive);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive]);

  const pause = () => setIsActive(false);
  const resume = () => setIsActive(true);
  const reset = () => {
    setIsActive(false);
    setElapsedSeconds(0);
  };

  return {
    elapsedSeconds,
    isActive,
    pause,
    resume,
    reset,
  };
}
