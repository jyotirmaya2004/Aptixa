'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { VisualSequence } from './session-data';
import { SlideRenderer } from './SlideTemplates';
import { cn } from '@/lib/utils';
import ConceptSlideViewer from '@/components/concept-slides/ConceptSlideViewer';
import { ANALOGY_CONCEPT_DECK } from '@/lib/concept-slides/analogy-seed';

interface VisualLessonSequencerProps {
  sequences: VisualSequence[];
  topicTitle?: string;
  onCompleteSequence?: (sequenceIndex: number) => void;
  onJumpToMode?: (mode: 'task' | 'questions' | 'pyq') => void;
}

export function VisualLessonSequencer({
  sequences,
  topicTitle,
  onCompleteSequence,
  onJumpToMode,
}: VisualLessonSequencerProps) {
  const isAnalogyTopic = topicTitle?.toLowerCase().includes('analogy') ?? false;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [stepCountMap, setStepCountMap] = useState<Record<string, number>>({});
  const currentSeq = sequences[currentIndex] || sequences[0];
  const isLast = currentIndex === sequences.length - 1;
  const progressText = `${String(currentIndex + 1).padStart(2, '0')} / ${String(sequences.length).padStart(2, '0')}`;

  const markVisited = useCallback(
    (idx: number) => {
      onCompleteSequence?.(idx);
    },
    [onCompleteSequence]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < sequences.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      markVisited(nextIdx);
    }
  }, [currentIndex, sequences.length, markVisited]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const toggleRevealForCurrent = useCallback(() => {
    if (!currentSeq) return;
    setRevealedMap((prev) => ({
      ...prev,
      [currentSeq.id]: !prev[currentSeq.id],
    }));
  }, [currentSeq]);

  const handleSpaceOrEnterAction = useCallback(() => {
    if (!currentSeq) return;
    if (
      currentSeq.type === 'concept_hook' ||
      currentSeq.type === 'concept_intro' ||
      currentSeq.type === 'exam_trap' ||
      currentSeq.type === 'active_recall'
    ) {
      toggleRevealForCurrent();
    } else if (currentSeq.type === 'worked_example' && currentSeq.content.exampleProblem) {
      const total = currentSeq.content.exampleProblem.steps.length;
      const curSteps = stepCountMap[currentSeq.id] ?? 0;
      if (curSteps < total) {
        setStepCountMap((prev) => ({ ...prev, [currentSeq.id]: curSteps + 1 }));
      } else {
        handleNext();
      }
    } else {
      handleNext();
    }
  }, [currentSeq, toggleRevealForCurrent, stepCountMap, handleNext]);

  useEffect(() => {
    if (isAnalogyTopic) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(tag)) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        handleSpaceOrEnterAction();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnalogyTopic, handleNext, handlePrev, handleSpaceOrEnterAction]);

  if (isAnalogyTopic) {
    return (
      <ConceptSlideViewer
        topic={ANALOGY_CONCEPT_DECK.topic}
        slides={ANALOGY_CONCEPT_DECK.slides}
        onExit={() => onJumpToMode?.('task')}
        onStartTasks={() => onJumpToMode?.('task')}
        onStartQuestions={() => onJumpToMode?.('questions')}
      />
    );
  }

  if (!currentSeq) {
    return (
      <div className="w-full max-w-3xl mx-auto py-16 px-4 text-center space-y-4">
        <p className="font-serif text-2xl text-[#171B3A]">
          No lesson slides available for this topic yet.
        </p>
        <button
          type="button"
          onClick={() => onJumpToMode?.('questions')}
          className="px-5 py-2.5 rounded-lg bg-[#171B3A] text-white text-xs sm:text-sm font-sans font-medium cursor-pointer"
        >
          Proceed to Questions
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-white px-8 py-8 text-black sm:px-16 sm:py-12"
      role="region"
      aria-label={topicTitle || currentSeq.title}
    >
      {/* Top Bar */}
      <header className="flex w-full items-center justify-between">
        <span className="font-sans text-xs font-medium tracking-[0.22em] uppercase opacity-40">
          {topicTitle || currentSeq.title}
        </span>
        {onJumpToMode ? (
          <button
            type="button"
            onClick={() => onJumpToMode('task')}
            className="flex h-9 w-9 items-center justify-center rounded-full opacity-40 transition-opacity hover:opacity-100 cursor-pointer"
            aria-label="Exit presentation"
          >
            <X className="h-5 w-5 stroke-[1.5]" />
          </button>
        ) : null}
      </header>

      {/* Main Slide Stage */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 items-start pt-8 pb-10 sm:pt-14">
        <SlideRenderer
          slide={currentSeq}
          isRevealed={Boolean(revealedMap[currentSeq.id])}
          onToggleReveal={toggleRevealForCurrent}
          revealedStepCount={stepCountMap[currentSeq.id] ?? 0}
          onStepChange={(count) =>
            setStepCountMap((prev) => ({ ...prev, [currentSeq.id]: count }))
          }
          onJumpToTasks={() => onJumpToMode?.('task')}
        />
      </main>

      {/* Bottom Controls */}
      <footer className="flex w-full items-center justify-between">
        <div className="font-sans text-xs font-medium tracking-[0.18em] opacity-40">
          {progressText}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex h-10 w-10 items-center justify-center rounded-full opacity-40 transition-opacity hover:opacity-100 disabled:pointer-events-none disabled:opacity-15 cursor-pointer"
            aria-label="Previous slide"
          >
            <ArrowLeft className="h-5 w-5 stroke-[1.5]" />
          </button>

          {isLast ? (
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => onJumpToMode?.('task')}
                className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-black opacity-50 transition-opacity hover:opacity-100 cursor-pointer"
                aria-label="Start Tasks"
              >
                Tasks
              </button>
              <button
                type="button"
                onClick={() => onJumpToMode?.('questions')}
                className="inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#DF6951] opacity-90 transition-opacity hover:opacity-100 cursor-pointer"
                aria-label="Attempt Questions"
              >
                <span>Attempt Questions</span>
                <ArrowRight className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="flex h-10 w-10 items-center justify-center rounded-full opacity-40 transition-opacity hover:opacity-100 cursor-pointer"
              aria-label="Next slide"
            >
              <ArrowRight className="h-5 w-5 stroke-[1.5]" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
