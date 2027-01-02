'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Check,
} from 'lucide-react';
import { InteractiveTaskItem } from './session-data';
import { cn } from '@/lib/utils';

interface InteractiveTaskEngineProps {
  tasks: InteractiveTaskItem[];
  topicTitle?: string;
  onCompleteAllTasks?: () => void;
  onTaskCompletedCountChange?: (count: number) => void;
  onJumpToMode?: (mode: 'lesson' | 'questions' | 'pyq') => void;
}

/** Deterministic derangement so right-column match items never align with row 0..N left items. */
function derangeRightItems<T extends { id: string }>(items: T[]): T[] {
  if (items.length <= 1) return items;
  // Rotate by 1 or 2 steps deterministically — guaranteed no index stays fixed (i -> i)
  const shift = items.length > 2 ? 2 : 1;
  return items.map((_, i) => items[(i + shift) % items.length]!);
}

/** Deterministic option reorder so the correct answer is never locked at index 0. */
function spreadOptionsDeterministically<T extends { id: string; isCorrect: boolean }>(
  items: T[],
  seed: string
): T[] {
  if (items.length <= 1) return items;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  const scored = items.map((item, idx) => ({
    item,
    score: ((hash + (idx + 1) * 7919) ^ item.id.charCodeAt(0)) >>> 0,
  }));
  scored.sort((a, b) => a.score - b.score);
  const arranged = scored.map((s) => s.item);
  // Extra guard: if index 0 still happened to be isCorrect while multiple choices exist, swap to middle
  if (arranged.length >= 3 && arranged[0]?.isCorrect) {
    const targetIdx = Math.min(arranged.length - 1, Math.max(1, (Math.abs(hash) % (arranged.length - 1)) + 1));
    const first = arranged[0]!;
    arranged[0] = arranged[targetIdx]!;
    arranged[targetIdx] = first;
  } else if (arranged.length === 2 && arranged[0]?.isCorrect && Math.abs(hash) % 2 === 1) {
    const first = arranged[0]!;
    arranged[0] = arranged[1]!;
    arranged[1] = first;
  }
  return arranged;
}

export function InteractiveTaskEngine({
  tasks,
  onCompleteAllTasks,
  onTaskCompletedCountChange,
  onJumpToMode,
}: InteractiveTaskEngineProps) {
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);

  // Match state
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [matchEvaluated, setMatchEvaluated] = useState(false);
  const [matchScore, setMatchScore] = useState<number | null>(null);

  // Ordering state (rotated initially so first item is never already step 1 -> step 2 -> step 3 -> step 4)
  const currentTask = tasks[currentTaskIndex] || tasks[0];
  const initialSteps = useMemo(
    () => currentTask?.data?.stepsToOrder || [],
    [currentTask?.data?.stepsToOrder]
  );
  const [userStepOrder, setUserStepOrder] = useState<typeof initialSteps>(() =>
    derangeRightItems(initialSteps)
  );
  const [orderingEvaluated, setOrderingEvaluated] = useState(false);
  const [isOrderCorrect, setIsOrderCorrect] = useState<boolean | null>(null);

  // Conclusion / Fill states
  const [selectedConclusionOption, setSelectedConclusionOption] = useState<string | null>(null);
  const [conclusionEvaluated, setConclusionEvaluated] = useState(false);
  const [selectedMissingOption, setSelectedMissingOption] = useState<string | null>(null);
  const [fillEvaluated, setFillEvaluated] = useState(false);

  const [completedTaskIds, setCompletedTaskIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    onTaskCompletedCountChange?.(completedTaskIds.size);
    if (tasks.length > 0 && completedTaskIds.size >= tasks.length) {
      onCompleteAllTasks?.();
    }
  }, [completedTaskIds.size, tasks.length, onTaskCompletedCountChange, onCompleteAllTasks]);

  const shuffledRightMatchPairs = useMemo(
    () => derangeRightItems(currentTask?.data?.matchPairs || []),
    [currentTask?.data?.matchPairs]
  );

  const arrangedConclusionOptions = useMemo(
    () => spreadOptionsDeterministically(currentTask?.data?.options || [], currentTask?.id || 'task'),
    [currentTask?.data?.options, currentTask?.id]
  );

  const arrangedMissingOptions = useMemo(
    () => spreadOptionsDeterministically(currentTask?.data?.missingOptions || [], currentTask?.id || 'task'),
    [currentTask?.data?.missingOptions, currentTask?.id]
  );

  const resetTaskTransientState = (nextIdx: number) => {
    const nextTask = tasks[nextIdx] || tasks[0];
    setSelectedLeft(null);
    setMatchedPairs({});
    setMatchEvaluated(false);
    setMatchScore(null);
    setUserStepOrder(derangeRightItems(nextTask?.data.stepsToOrder || []));
    setOrderingEvaluated(false);
    setIsOrderCorrect(null);
    setSelectedConclusionOption(null);
    setConclusionEvaluated(false);
    setSelectedMissingOption(null);
    setFillEvaluated(false);
  };

  const handleSelectLeft = (id: string) => {
    if (matchEvaluated) return;
    setSelectedLeft(id);
  };

  const evaluateMatch = (pairs: Record<string, string>) => {
    if (!currentTask) return;
    const originalPairs = currentTask.data.matchPairs || [];
    let correctCount = 0;
    originalPairs.forEach((p) => {
      if (pairs[p.id] === p.right) {
        correctCount++;
      }
    });

    setMatchScore(correctCount);
    setMatchEvaluated(true);
    if (correctCount === originalPairs.length) {
      setCompletedTaskIds((prev) => new Set([...prev, currentTask.id]));
    }
  };

  const handleSelectRight = (rightText: string) => {
    if (matchEvaluated || !selectedLeft || !currentTask) return;

    setMatchedPairs((prev) => {
      const next = { ...prev, [selectedLeft]: rightText };
      const totalPairs = currentTask.data.matchPairs?.length || 4;
      if (Object.keys(next).length === totalPairs) {
        evaluateMatch(next);
      }
      return next;
    });
    setSelectedLeft(null);
  };

  const resetMatch = () => {
    setSelectedLeft(null);
    setMatchedPairs({});
    setMatchEvaluated(false);
    setMatchScore(null);
  };

  const handleMoveStep = (idx: number, direction: 'up' | 'down') => {
    if (orderingEvaluated) return;
    const newOrder = [...userStepOrder];
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= newOrder.length) return;

    const temp = newOrder[idx]!;
    newOrder[idx] = newOrder[targetIdx]!;
    newOrder[targetIdx] = temp;
    setUserStepOrder(newOrder);
  };

  const evaluateOrder = () => {
    if (!currentTask) return;
    const isCorrect = userStepOrder.every((step, idx) => step.correctOrder === idx + 1);
    setIsOrderCorrect(isCorrect);
    setOrderingEvaluated(true);
    if (isCorrect) {
      setCompletedTaskIds((prev) => new Set([...prev, currentTask.id]));
    }
  };

  const resetOrder = () => {
    setUserStepOrder(derangeRightItems(initialSteps));
    setOrderingEvaluated(false);
    setIsOrderCorrect(null);
  };

  const handleSelectConclusion = (optionId: string) => {
    if (!currentTask) return;
    setSelectedConclusionOption(optionId);
    setConclusionEvaluated(true);

    const opt = arrangedConclusionOptions.find((o) => o.id === optionId);
    if (opt?.isCorrect) {
      setCompletedTaskIds((prev) => new Set([...prev, currentTask.id]));
    }
  };

  const handleSelectMissing = (optionId: string) => {
    if (!currentTask) return;
    setSelectedMissingOption(optionId);
    setFillEvaluated(true);

    const opt = arrangedMissingOptions.find((o) => o.id === optionId);
    if (opt?.isCorrect) {
      setCompletedTaskIds((prev) => new Set([...prev, currentTask.id]));
    }
  };

  if (!currentTask) {
    return (
      <div className="rounded-xl bg-[#F8F9FF] p-8 text-center text-sm text-[#475569]">
        No tasks yet.
      </div>
    );
  }

  const isCurrentTaskCompleted = completedTaskIds.has(currentTask.id);
  const isLastTask = currentTaskIndex === tasks.length - 1;

  const handleNextTask = () => {
    if (currentTaskIndex < tasks.length - 1) {
      const nextIdx = currentTaskIndex + 1;
      setCurrentTaskIndex(nextIdx);
      resetTaskTransientState(nextIdx);
    }
  };

  const handlePrevTask = () => {
    if (currentTaskIndex > 0) {
      const prevIdx = currentTaskIndex - 1;
      setCurrentTaskIndex(prevIdx);
      resetTaskTransientState(prevIdx);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto min-h-[calc(100vh-4.5rem)] flex flex-col justify-between px-4 sm:px-6 pt-3 pb-2">
      {/* Centered Concise Task Canvas */}
      <div className="flex-1 flex flex-col justify-center py-6 space-y-6">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-display text-xs sm:text-sm uppercase tracking-wider text-[#DF6951] font-semibold">
              Task {currentTaskIndex + 1} / {tasks.length}
            </span>
            {isCurrentTaskCompleted && (
              <span className="inline-flex items-center gap-1 font-display text-xs sm:text-sm text-[#059669] font-medium">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Done</span>
              </span>
            )}
          </div>
          <h2 className="font-display text-2xl sm:text-4xl text-[#171B3A] font-semibold leading-snug">
            {currentTask.instructions}
          </h2>
        </div>

        {/* Task 1: Match Concepts (Shuffled Right Column) */}
        {currentTask.type === 'match' && currentTask.data.matchPairs && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#171B3A] block">
                  Term
                </span>
                {currentTask.data.matchPairs.map((pair) => {
                  const isSelected = selectedLeft === pair.id;
                  const isPaired = Boolean(matchedPairs[pair.id]);

                  return (
                    <button
                      key={pair.id}
                      type="button"
                      onClick={() => handleSelectLeft(pair.id)}
                      className={cn(
                        'w-full text-left py-3 px-4 font-sans text-sm sm:text-base rounded-xl transition-colors cursor-pointer flex items-center justify-between',
                        isSelected
                          ? 'bg-[#171B3A] text-white font-medium'
                          : isPaired
                          ? 'bg-[#EEF1F8] text-[#171B3A] opacity-75'
                          : 'bg-[#F1F3FA]/80 text-[#171B3A] hover:bg-[#E7EBF6]'
                      )}
                    >
                      <span className="font-medium">{pair.left}</span>
                      {isPaired && <Check className="w-4 h-4 text-[#059669]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#1D4ED8] block">
                  Match
                </span>
                {shuffledRightMatchPairs.map((pair) => {
                  const isAssigned = Object.values(matchedPairs).includes(pair.right);

                  return (
                    <button
                      key={pair.id}
                      type="button"
                      onClick={() => handleSelectRight(pair.right)}
                      disabled={isAssigned || !selectedLeft}
                      className={cn(
                        'w-full text-left py-3 px-4 font-sans text-sm sm:text-base rounded-xl transition-colors',
                        isAssigned
                          ? 'bg-[#E2E8F0] text-[#858B9B] cursor-default'
                          : selectedLeft
                          ? 'bg-[#F1F3FA]/80 text-[#171B3A] hover:bg-[#DBEAFE] cursor-pointer'
                          : 'bg-[#F1F3FA]/50 text-[#6B7280] cursor-not-allowed'
                      )}
                    >
                      <span>{pair.right}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {matchEvaluated && (
              <div className="p-4 rounded-2xl bg-[#EEF1F8]/70 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {matchScore === currentTask.data.matchPairs.length ? (
                      <CheckCircle2 className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                    )}
                    <span className="font-serif text-base text-[#171B3A]">
                      {matchScore === currentTask.data.matchPairs.length
                        ? 'All pairs matched.'
                        : `${matchScore} of ${currentTask.data.matchPairs.length} matched.`}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={resetMatch}
                    className="inline-flex items-center gap-1.5 text-xs font-sans text-[#5E6282] hover:text-[#171B3A] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                </div>
                <p className="font-sans text-sm text-[#474D5E] leading-relaxed">
                  {currentTask.data.explanation}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Task 2: Sequence Ordering */}
        {currentTask.type === 'ordering' && currentTask.data.stepsToOrder && (
          <div className="space-y-5">
            <div className="space-y-2">
              {userStepOrder.map((step, idx) => (
                <div
                  key={step.id}
                  className="py-3 px-4 bg-[#F1F3FA]/80 rounded-xl flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#DF6951] w-5">
                      0{idx + 1}
                    </span>
                    <span className="font-sans text-sm sm:text-base text-[#171B3A]">
                      {step.text}
                    </span>
                  </div>

                  {!orderingEvaluated && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleMoveStep(idx, 'up')}
                        disabled={idx === 0}
                        className={cn(
                          'p-1 transition-colors cursor-pointer',
                          idx === 0 ? 'text-[#CBD5E1] cursor-not-allowed' : 'text-[#5E6282] hover:text-[#171B3A]'
                        )}
                        aria-label="Move Up"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveStep(idx, 'down')}
                        disabled={idx === userStepOrder.length - 1}
                        className={cn(
                          'p-1 transition-colors cursor-pointer',
                          idx === userStepOrder.length - 1
                            ? 'text-[#CBD5E1] cursor-not-allowed'
                            : 'text-[#5E6282] hover:text-[#171B3A]'
                        )}
                        aria-label="Move Down"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!orderingEvaluated ? (
              <button
                type="button"
                onClick={evaluateOrder}
                className="px-6 py-2.5 bg-[#171B3A] text-white hover:bg-[#DF6951] text-sm font-sans font-medium rounded-full transition-colors cursor-pointer"
              >
                Check Order
              </button>
            ) : (
              <div className="p-4 rounded-2xl bg-[#EEF1F8]/70 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isOrderCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                    )}
                    <span className="font-serif text-base text-[#171B3A]">
                      {isOrderCorrect ? 'Correct sequence.' : 'Wrong order.'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={resetOrder}
                    className="inline-flex items-center gap-1.5 text-xs font-sans text-[#5E6282] hover:text-[#171B3A] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                </div>
                <p className="font-sans text-sm text-[#474D5E] leading-relaxed">
                  {currentTask.data.explanation}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Task 3: Conclusion / Evaluation (4-row stacked options, randomized position) */}
        {currentTask.type === 'conclusion_validation' && arrangedConclusionOptions.length > 0 && (
          <div className="space-y-5">
            {currentTask.data.statementContext && (
              <div className="py-3 px-4 bg-[#EEF1F8]/70 rounded-xl space-y-1">
                <p className="font-display text-lg sm:text-xl text-[#171B3A] font-medium whitespace-pre-line leading-relaxed">
                  {currentTask.data.statementContext}
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              {arrangedConclusionOptions.map((opt, idx) => {
                const isSelected = selectedConclusionOption === opt.id;
                const isCorrect = opt.isCorrect;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectConclusion(opt.id)}
                    className={cn(
                      'w-full text-left py-3 px-4 font-sans text-sm sm:text-base rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-3',
                      conclusionEvaluated
                        ? isCorrect
                          ? 'bg-[#ECFDF5] text-[#065F46] font-medium'
                          : isSelected
                          ? 'bg-[#FEF2F2] text-[#991B1B]'
                          : 'bg-[#F1F3FA]/50 text-[#858B9B]'
                        : isSelected
                        ? 'bg-[#171B3A] text-white font-medium'
                        : 'bg-[#F1F3FA]/80 text-[#171B3A] hover:bg-[#E7EBF6]'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs mt-0.5 shrink-0 w-6 h-6 rounded-md bg-white/75 text-[#474D5E] flex items-center justify-center">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt.text}</span>
                    </div>
                    {conclusionEvaluated && isCorrect && <Check className="w-4 h-4 text-[#059669] shrink-0" />}
                    {conclusionEvaluated && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />}
                  </button>
                );
              })}
            </div>

            {conclusionEvaluated && (
              <div className="p-4 rounded-2xl bg-[#EEF1F8]/70 space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#DF6951] font-semibold block">
                  Why
                </span>
                <p className="font-sans text-sm text-[#33384B] leading-relaxed">
                  {currentTask.data.explanation}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Task 4: Fill Missing (4-row clean list, answer not fixed first) */}
        {currentTask.type === 'fill_missing' && arrangedMissingOptions.length > 0 && (
          <div className="space-y-5">
            <p className="font-display text-2xl sm:text-3xl text-[#171B3A] font-medium leading-snug">
              {currentTask.data.sentenceWithBlank}
            </p>

            <div className="flex flex-col gap-2.5">
              {arrangedMissingOptions.map((opt, idx) => {
                const isSelected = selectedMissingOption === opt.id;
                const isCorrect = opt.isCorrect;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectMissing(opt.id)}
                    className={cn(
                      'w-full text-left py-3 px-4 font-sans text-sm sm:text-base rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-3',
                      fillEvaluated
                        ? isCorrect
                          ? 'bg-[#ECFDF5] text-[#065F46] font-medium'
                          : isSelected
                          ? 'bg-[#FEF2F2] text-[#991B1B]'
                          : 'bg-[#F1F3FA]/50 text-[#858B9B]'
                        : isSelected
                        ? 'bg-[#171B3A] text-white font-medium'
                        : 'bg-[#F1F3FA]/80 text-[#171B3A] hover:bg-[#E7EBF6]'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs mt-0.5 shrink-0 w-6 h-6 rounded-md bg-white/75 text-[#474D5E] flex items-center justify-center">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt.text}</span>
                    </div>
                    {fillEvaluated && isCorrect && <Check className="w-4 h-4 text-[#059669] shrink-0" />}
                    {fillEvaluated && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />}
                  </button>
                );
              })}
            </div>

            {fillEvaluated && (
              <div className="p-4 rounded-2xl bg-[#EEF1F8]/70 space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#DF6951] font-semibold block">
                  Why
                </span>
                <p className="font-sans text-sm text-[#33384B] leading-relaxed">
                  {currentTask.data.explanation}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Constant Pinned Bottom Navigation */}
      <div className="mt-auto sticky bottom-0 bg-[#F8F9FF]/95 backdrop-blur-sm py-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handlePrevTask}
          disabled={currentTaskIndex === 0}
          className={cn(
            'min-w-[105px] text-left py-2 text-sm sm:text-base font-display font-medium transition-colors',
            currentTaskIndex === 0 ? 'text-[#CBD5E1] cursor-not-allowed' : 'text-[#5E6282] hover:text-[#171B3A] cursor-pointer'
          )}
        >
          Previous
        </button>

        <div className="flex items-center gap-1.5">
          {tasks.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setCurrentTaskIndex(idx);
                resetTaskTransientState(idx);
              }}
              className={cn(
                'h-2 transition-all rounded-full cursor-pointer',
                idx === currentTaskIndex
                  ? 'w-6 bg-[#171B3A]'
                  : completedTaskIds.has(t.id)
                  ? 'w-2 bg-[#059669]'
                  : 'w-2 bg-[#D1D5DB]'
              )}
              title={`Task ${idx + 1}`}
              aria-label={`Task ${idx + 1}`}
            />
          ))}
        </div>

        {isLastTask ? (
          <button
            type="button"
            onClick={() => onJumpToMode?.('questions')}
            className="min-w-[105px] inline-flex items-center justify-end gap-1.5 py-2 text-sm sm:text-base font-display font-medium text-[#171B3A] hover:text-[#DF6951] transition-colors cursor-pointer"
          >
            <span>Questions</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNextTask}
            className="min-w-[105px] inline-flex items-center justify-end gap-1.5 py-2 text-sm sm:text-base font-display font-medium text-[#171B3A] hover:text-[#DF6951] transition-colors cursor-pointer"
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
