'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useQuizSession } from '@/hooks/useQuizSession';
import { cn } from '@/lib/utils';
import { TelemetryBar } from '@/components/ui/TelemetryBar';
import { OptionCard } from '@/components/ui/OptionCard';
import type { Question } from '@/types';
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  X,
} from 'lucide-react';

import { MathRenderer } from '@/components/ui/MathRenderer';

export interface QuizWorkspaceClientProps {
  sessionId: string;
  initialQuestions: Question[];
  title: string;
  customInitialTimeSeconds?: number;
  mode?: 'quiz' | 'practice';
  backHref?: string;
}

export function QuizWorkspaceClient({
  sessionId,
  initialQuestions,
  title,
  customInitialTimeSeconds,
  mode = 'quiz',
  backHref = '/',
}: QuizWorkspaceClientProps) {
  const isPractice = mode === 'practice';
  const router = useRouter();
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showMatrix, setShowMatrix] = useState(false);

  const {
    questions,
    currentIndex,
    currentQuestion,
    totalQuestions,
    answers,
    marked,
    timeRemaining,
    isSubmitted,
    stats,
    selectOption,
    toggleMarkForReview,
    goToQuestion,
    nextQuestion,
    prevQuestion,
    submitExam,
  } = useQuizSession(
    sessionId,
    initialQuestions,
    'General Aptitude',
    title,
    customInitialTimeSeconds
  );

  const cleanId = useMemo(() => {
    let s = sessionId;
    try {
      while (s.includes('%')) {
        const d = decodeURIComponent(s);
        if (d === s) break;
        s = d;
      }
    } catch {
      // fallback
    }
    return s.replace(/%2F/gi, '/');
  }, [sessionId]);

  const handleSubmitConfirm = useCallback(() => {
    submitExam();
    setShowSubmitModal(false);
    router.push(`/results/${cleanId}`);
  }, [cleanId, submitExam, router]);

  // Automatically navigate to results when timed quiz auto-submits (e.g., timer hits 0)
  useEffect(() => {
    if (isSubmitted && !isPractice) {
      setShowSubmitModal(false);
      router.push(`/results/${cleanId}`);
    }
  }, [isSubmitted, isPractice, cleanId, router]);


  // Keyboard navigation for convenient answering without displaying distracting guides
  useEffect(() => {
    if (isSubmitted) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
        return;
      }

      const key = e.key;
      const keyLower = key.toLowerCase();

      if (key === 'Enter' && e.repeat) {
        return;
      }

      // If submit confirmation modal is open, only Escape closes it (prevents accidental double-Enter submit)
      if (showSubmitModal) {
        if (key === 'Escape') {
          e.preventDefault();
          setShowSubmitModal(false);
          return;
        }
        return;
      }

      // If Question Navigator modal is open, 'c', 'C', or 'Escape' closes it
      if (showMatrix) {
        if (keyLower === 'c' || key === 'Escape') {
          e.preventDefault();
          setShowMatrix(false);
          return;
        }
        return;
      }

      // Open Question Navigator: 'm' or 'M'
      if (keyLower === 'm') {
        e.preventDefault();
        setShowMatrix(true);
        return;
      }

      // Submit assessment shortcut: 's' or 'S' (with confirmation modal)
      if (keyLower === 's') {
        e.preventDefault();
        setShowSubmitModal(true);
        return;
      }

      // Number keys 1-5 for options
      const numKeys = ['1', '2', '3', '4', '5'];
      const numIdx = numKeys.indexOf(key);
      if (numIdx !== -1 && currentQuestion && numIdx < currentQuestion.options.length) {
        e.preventDefault();
        selectOption(numIdx);
        return;
      }

      // Letter keys A-E for options
      const letterKeys = ['a', 'b', 'c', 'd', 'e'];
      const letterIdx = letterKeys.indexOf(keyLower);
      if (letterIdx !== -1 && currentQuestion && letterIdx < currentQuestion.options.length) {
        e.preventDefault();
        selectOption(letterIdx);
        return;
      }

      // Next Question: 'n', 'N', Right Arrow, or Enter
      if (keyLower === 'n' || key === 'ArrowRight' || key === 'Enter') {
        e.preventDefault();
        if (currentIndex < totalQuestions - 1) {
          nextQuestion();
        } else {
          setShowSubmitModal(true);
        }
        return;
      }

      // Previous Question: 'p', 'P', or Left Arrow
      if (keyLower === 'p' || key === 'ArrowLeft') {
        e.preventDefault();
        if (currentIndex > 0) {
          prevQuestion();
        }
        return;
      }

      if (key === 'Escape') {
        setShowMatrix(false);
        setShowSubmitModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isSubmitted,
    currentQuestion,
    currentIndex,
    totalQuestions,
    selectOption,
    nextQuestion,
    prevQuestion,
    showMatrix,
    showSubmitModal,
    handleSubmitConfirm,
  ]);

  // Touch Swipe Gesture Detection for Mobile
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && e.touches[0]) {
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    if (!e.changedTouches || e.changedTouches.length === 0 || !e.changedTouches[0]) return;

    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;

    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
      if (deltaX < 0) {
        if (currentIndex < totalQuestions - 1) {
          nextQuestion();
        }
      } else if (currentIndex > 0) {
        prevQuestion();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  if (totalQuestions === 0 || !currentQuestion) {
    return (
      <div className="fixed inset-0 w-full h-[100dvh] flex items-center justify-center p-6 bg-[#F8F9FF]">
        <div className="max-w-md w-full p-8 rounded-[24px] bg-white text-center space-y-4 shadow-sm">
          <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <AlertTriangle size={24} />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#181E4B]">No Questions Available</h2>
          <p className="font-sans text-sm text-[#5E6282]">
            We couldn&apos;t load the questions for this quiz.
          </p>
          <button
            type="button"
            onClick={() => router.push('/')}
            className="px-6 py-2.5 rounded-full bg-[#181E4B] hover:bg-[#0F172A] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const selectedAnswer = answers[currentQuestion.id];
  const hasAnsweredCurrent = selectedAnswer !== undefined && selectedAnswer !== null;
  const revealFeedback = isSubmitted || (isPractice && hasAnsweredCurrent);

  return (
    <div className="fixed inset-0 w-full h-[100dvh] max-h-[100dvh] overflow-hidden flex flex-col bg-[#F8F9FF]">
      {/* Top Header Bar with Matrix Trigger */}
      <TelemetryBar
        title={title}
        answeredCount={stats.answeredCount}
        totalQuestions={totalQuestions}
        timeRemaining={timeRemaining}
        isPractice={isPractice}
        isMarked={Boolean(marked[currentQuestion.id])}
        onToggleMark={toggleMarkForReview}
        onSubmit={() => setShowSubmitModal(true)}
        onToggleMatrix={() => setShowMatrix((prev) => !prev)}
        isSubmitted={isSubmitted}
        backHref={backHref}
      />

      {/* Main Reading Arena: Centered, clean, single-surface layout */}
      <main className="flex-1 min-h-0 w-full max-w-3xl mx-auto px-4 sm:px-6 py-3 sm:py-6 flex flex-col overflow-hidden">
        <div className="flex-1 min-h-0 flex flex-col rounded-[22px] sm:rounded-[26px] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
          
          {/* Question Header */}
          <div className="shrink-0 px-6 sm:px-8 pt-5 pb-3 flex items-center justify-between">
            <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#DF6951]">
              Question {currentIndex + 1} of {totalQuestions}
            </span>
          </div>

          {/* Question Reading & Options Pane */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-5 custom-scrollbar"
          >
            {/* Question Stem: Larger crisp display legibility */}
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#181E4B] leading-relaxed tracking-tight mb-6 sm:mb-8">
              <MathRenderer text={currentQuestion.question} />
            </h2>

            {/* Clean Choices Stack (Unboxed, pure editorial flow) */}
            <div className="pb-6 space-y-1" role="radiogroup" aria-label="Question choices">
              {currentQuestion.options.map((optionText, optIdx) => {
                const isSelected = selectedAnswer === optIdx;
                const isCorrect = revealFeedback && optIdx === currentQuestion.correctOption;
                const isWrong = revealFeedback && isSelected && optIdx !== currentQuestion.correctOption;

                return (
                  <OptionCard
                    key={`${currentQuestion.id}-opt-${optIdx}`}
                    index={optIdx}
                    text={optionText}
                    selected={isSelected}
                    isCorrectResult={isCorrect}
                    isWrongResult={isWrong}
                    disabled={isSubmitted || (isPractice && hasAnsweredCurrent)}
                    onSelect={selectOption}
                  />
                );
              })}
            </div>

            {isPractice && hasAnsweredCurrent && currentQuestion.explanation && (
              <div className="mb-6 rounded-2xl bg-[#F8F9FF] p-4 sm:p-5 text-sm text-[#5E6282] leading-relaxed">
                <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#181E4B] block mb-1.5">
                  Explanation
                </span>
                <MathRenderer text={currentQuestion.explanation} />
              </div>
            )}
          </div>

          {/* Bottom Action Controls */}
          <div className="shrink-0 px-6 sm:px-8 py-3.5 sm:py-4 bg-white flex items-center justify-between gap-3">
            <div />

            {/* Right Actions: Prev & Next/Submit with hover arrow animation */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={prevQuestion}
                className="group inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full border border-slate-200 text-[#181E4B] hover:bg-slate-50 font-sans text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                <ArrowLeft
                  size={13}
                  aria-hidden="true"
                  className="w-0 opacity-0 -translate-x-1 group-hover:w-3.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0"
                />
                <span>Prev</span>
              </button>

              {currentIndex < totalQuestions - 1 ? (
                <button
                  type="button"
                  onClick={nextQuestion}
                  className="group inline-flex items-center gap-1.5 px-5 sm:px-7 py-2 rounded-full bg-[#181E4B] hover:bg-[#0F172A] text-white font-sans text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight
                    size={13}
                    aria-hidden="true"
                    className="w-0 opacity-0 translate-x-1 group-hover:w-3.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0"
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="inline-flex items-center gap-1 px-5 sm:px-7 py-2 rounded-full bg-[#DF6951] hover:bg-[#c9533c] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>Submit</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Question Navigator Modal */}
      {showMatrix && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="matrix-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181E4B]/60 backdrop-blur-xs p-4 animate-in fade-in duration-150"
        >
          <div className="max-w-2xl w-full rounded-[24px] bg-white p-6 sm:p-8 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between shrink-0">
              <h3 id="matrix-modal-title" className="font-serif text-2xl font-bold text-[#181E4B]">
                Question Navigator
              </h3>

              <button
                type="button"
                onClick={() => setShowMatrix(false)}
                className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 hover:text-[#181E4B] transition-colors cursor-pointer"
                aria-label="Close question navigator"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Status Legend */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-sans text-xs text-[#5E6282] shrink-0 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#181E4B]" aria-hidden="true" />
                <span>Current</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                <span>Answered (<strong className="text-[#181E4B] font-semibold">{stats.answeredCount}</strong>)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
                <span>Marked (<strong className="text-[#181E4B] font-semibold">{stats.markedCount}</strong>)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-slate-300" aria-hidden="true" />
                <span>Unanswered (<strong className="text-[#181E4B] font-semibold">{totalQuestions - stats.answeredCount}</strong>)</span>
              </div>
            </div>

            {/* Matrix Questions Grid */}
            <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-1">
              <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2">
                {Array.from({ length: totalQuestions }).map((_, idx) => {
                  const qId = questions[idx]?.id || '';
                  const isAnswered = answers[qId] !== undefined && answers[qId] !== null;
                  const isMarked = Boolean(marked[qId]);
                  const isCurrent = idx === currentIndex;

                  let cellClasses = 'text-slate-500 hover:text-[#181E4B] hover:bg-slate-100 font-normal';

                  if (isCurrent) {
                    cellClasses = 'bg-[#181E4B] text-white font-bold shadow-xs';
                  } else if (isMarked) {
                    cellClasses = 'bg-amber-50 text-amber-800 border border-amber-300 font-semibold hover:bg-amber-100';
                  } else if (isAnswered) {
                    cellClasses = 'bg-emerald-50 text-emerald-800 font-semibold hover:bg-emerald-100';
                  }

                  return (
                    <button
                      key={`matrix-q-${idx}`}
                      type="button"
                      onClick={() => {
                        goToQuestion(idx);
                        setShowMatrix(false);
                      }}
                      className={cn(
                        'h-9 w-9 sm:h-10 sm:w-10 mx-auto rounded-full font-sans text-xs transition-colors cursor-pointer flex flex-col items-center justify-center',
                        cellClasses
                      )}
                      aria-label={`Jump to Question ${idx + 1}`}
                    >
                      <span>{idx + 1}</span>
                      {isAnswered && !isCurrent && (
                        <span className="h-1 w-1 rounded-full bg-emerald-600 -mt-0.5" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 shrink-0">
              <span className="font-sans text-xs text-slate-400">
                {totalQuestions} Total Questions
              </span>
              <span className="font-sans text-[11px] text-slate-400">
                Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[10px]">C</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[10px]">Esc</kbd> to close
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showSubmitModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181E4B]/60 backdrop-blur-xs p-4 animate-in fade-in duration-150"
        >
          <div className="max-w-md w-full rounded-[24px] bg-white p-7 sm:p-8 shadow-2xl border border-black/[0.05] space-y-4 animate-in zoom-in-95 duration-200">
            <h3 id="submit-modal-title" className="font-serif text-2xl font-bold text-[#181E4B]">
              Submit Quiz?
            </h3>
            <p className="font-sans text-sm text-[#5E6282] leading-relaxed">
              You answered <strong className="text-[#181E4B]">{stats.answeredCount}</strong> of{' '}
              <strong className="text-[#181E4B]">{totalQuestions}</strong> questions.
              {stats.unansweredCount > 0 && (
                <span className="block mt-2 text-[#DF6951] font-semibold text-xs">
                  {stats.unansweredCount} questions are still unanswered.
                </span>
              )}
            </p>

            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="px-5 py-2.5 rounded-full border border-slate-200 text-[#181E4B] hover:bg-slate-50 font-sans text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Resume
              </button>
              <button
                type="button"
                onClick={handleSubmitConfirm}
                className="px-6 py-2.5 rounded-full bg-[#DF6951] hover:bg-[#c9533c] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
