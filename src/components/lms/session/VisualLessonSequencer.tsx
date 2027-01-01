'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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
  const [visitedIndices, setVisitedIndices] = useState<Set<number>>(() => new Set([0]));

  const currentSeq = sequences[currentIndex] || sequences[0];
  const isLast = currentIndex === sequences.length - 1;

  const markVisited = useCallback(
    (idx: number) => {
      setVisitedIndices((prev) => {
        if (prev.has(idx)) return prev;
        const next = new Set(prev);
        next.add(idx);
        return next;
      });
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
    <div className="w-full max-w-4xl mx-auto flex flex-col justify-between min-h-[calc(100vh-4.5rem)] px-4 sm:px-6 lg:px-8 pt-4 pb-2">
      {/* Centered Visual Concept Canvas */}
      <div className="flex-1 flex flex-col items-center justify-center w-full py-6">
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
      </div>

      {/* Constant Pinned Presentation Bottom Navigation */}
      <footer className="mt-auto sticky bottom-0 bg-[#F8F9FF]/95 backdrop-blur-sm py-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={cn(
            'min-w-[120px] inline-flex items-center gap-1.5 text-sm sm:text-base font-display transition-colors',
            currentIndex === 0
              ? 'text-[#CBD5E1] cursor-not-allowed'
              : 'text-[#5E6282] hover:text-[#171B3A] cursor-pointer'
          )}
          aria-label="Previous concept (Left Arrow)"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Previous</span>
        </button>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex items-center gap-1.5" role="navigation" aria-label="Slide index">
            {sequences.map((seq, idx) => {
              const isCurrent = idx === currentIndex;
              const isDone = visitedIndices.has(idx) && idx !== currentIndex;
              return (
                <button
                  key={seq.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    markVisited(idx);
                  }}
                  title={`Concept ${idx + 1}: ${seq.title}`}
                  aria-label={`Jump to concept ${idx + 1}: ${seq.title}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={cn(
                    'h-2 rounded-full transition-all motion-reduce:transition-none cursor-pointer',
                    isCurrent
                      ? 'w-6 bg-[#171B3A]'
                      : isDone
                      ? 'w-2 bg-[#059669]'
                      : 'w-2 bg-[#D1D5DB] hover:bg-[#858B9B]'
                  )}
                />
              );
            })}
          </div>
          <span className="font-display text-sm font-medium text-[#5E6282]">
            {currentIndex + 1} / {sequences.length}
          </span>
        </div>

        <button
          type="button"
          onClick={isLast ? () => onJumpToMode?.('task') : handleNext}
          className="min-w-[120px] inline-flex items-center justify-end gap-1.5 text-sm sm:text-base font-display font-medium text-[#171B3A] hover:text-[#DF6951] transition-colors cursor-pointer"
          aria-label={isLast ? 'Proceed to Tasks' : 'Next concept (Right Arrow)'}
        >
          <span>{isLast ? 'Start Tasks' : 'Next'}</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </footer>
    </div>
  );
}
