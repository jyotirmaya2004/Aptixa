'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Bookmark,
  Check,
  Eye,
  EyeOff,
  Flag,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { MathRenderer } from '@/components/ui/MathRenderer';
import { PracticeQuestionItem } from '../practice/LessonPracticeEngine';
import { parseStructuredExplanation } from '@/lib/lms/explanation-parser';
import { cn } from '@/lib/utils';

export interface QuestionFeedbackState {
  isCorrect: boolean;
  explanation: string | null;
  solution?: string | null;
  correctOptionId: string;
  correctOptionIds?: string[];
}

interface QuestionCardProps {
  question: PracticeQuestionItem;
  questionNumber: number;
  totalQuestions: number;
  selectedOptionValue: string | undefined; // single optionId, comma-separated IDs, or numerical string
  feedback?: QuestionFeedbackState;
  revealFeedback: boolean; // false in Test Mode before submission!
  isBookmarked: boolean;
  isMarkedForReview?: boolean;
  showMarkForReview?: boolean;
  allowRetry?: boolean;
  examMetaLabel?: string; // e.g. "SSC CGL Tier-1 · 2023" for PYQs
  canRequestSolution?: boolean;
  onSelectOption: (value: string) => void;
  onToggleBookmark: () => void;
  onToggleMarkForReview?: () => void;
  onRetry?: () => void;
  onRequestSolution?: () => void;
}

const QUESTION_TYPE_LABELS: Record<string, string> = {
  single_choice: 'Single Choice',
  multiple_choice: 'Multiple Select',
  true_false: 'True / False',
  assertion_reason: 'Assertion & Reason',
  passage: 'Passage Based',
  numerical: 'Numerical Answer',
};

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedOptionValue,
  feedback,
  revealFeedback,
  isBookmarked,
  isMarkedForReview = false,
  showMarkForReview = false,
  allowRetry = false,
  examMetaLabel,
  canRequestSolution = false,
  onSelectOption,
  onToggleBookmark,
  onToggleMarkForReview,
  onRetry,
  onRequestSolution,
}: QuestionCardProps) {
  const [solutionVisibleForId, setSolutionVisibleForId] = useState<string | null>(null);
  const isSolutionOpen = solutionVisibleForId === question.id;
  const qType = question.question_type || 'single_choice';
  const isMultiSelect = qType === 'multiple_choice';
  const isNumerical = qType === 'numerical';

  const selectedIds = selectedOptionValue
    ? isMultiSelect
      ? selectedOptionValue.split(',').map((s) => s.trim()).filter(Boolean)
      : [selectedOptionValue]
    : [];

  const correctIds = feedback
    ? feedback.correctOptionIds && feedback.correctOptionIds.length > 0
      ? feedback.correctOptionIds
      : feedback.correctOptionId
      ? [feedback.correctOptionId]
      : []
    : [];

  const handleOptionClick = (optId: string) => {
    if (revealFeedback && feedback) return;
    if (isMultiSelect) {
      const next = selectedIds.includes(optId)
        ? selectedIds.filter((id) => id !== optId)
        : [...selectedIds, optId];
      onSelectOption(next.join(','));
    } else {
      onSelectOption(optId);
    }
  };

  const structured =
    revealFeedback && feedback
      ? parseStructuredExplanation({
          options: question.options,
          correctOptionIds: correctIds,
          explanation: feedback.explanation,
          solution: feedback.solution,
          tags: question.tags,
          topicName: question.topic_name,
        })
      : null;

  return (
    <article
      className="w-full space-y-6"
      aria-labelledby={`question-stem-${question.id}`}
    >
      {/* Question Header Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-display text-sm uppercase tracking-wider font-semibold text-[#DF6951]">
            Question {questionNumber} of {totalQuestions}
          </span>

          {examMetaLabel && (
            <span className="font-display text-xs uppercase px-3 py-1 rounded-full bg-[#171B3A] text-white font-medium">
              {examMetaLabel}
            </span>
          )}

          <span className="font-sans text-xs px-2.5 py-0.5 rounded-full bg-[#EEF1F8] text-[#474D5E] font-medium">
            {QUESTION_TYPE_LABELS[qType] || 'Objective'}
          </span>

          {question.difficulty && (
            <span className="font-sans text-xs capitalize px-2.5 py-0.5 rounded-full bg-[#EEF1F8] text-[#5E6282]">
              {question.difficulty}
            </span>
          )}
        </div>

        {/* Action Controls: Mark for Review (Test Mode) & Bookmark */}
        <div className="flex items-center gap-3">
          {showMarkForReview && onToggleMarkForReview && (
            <button
              type="button"
              onClick={onToggleMarkForReview}
              aria-pressed={isMarkedForReview}
              className={cn(
                'inline-flex items-center gap-1.5 py-1 text-xs font-sans transition-colors cursor-pointer',
                isMarkedForReview
                  ? 'text-[#D97706] font-semibold'
                  : 'text-[#6B7280] hover:text-[#171B3A]'
              )}
            >
              <Flag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isMarkedForReview ? 'Marked' : 'Review'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleBookmark}
            aria-pressed={isBookmarked}
            aria-label={isBookmarked ? 'Remove question bookmark' : 'Bookmark question'}
            className={cn(
              'inline-flex items-center gap-1.5 py-1 text-xs font-sans transition-colors cursor-pointer',
              isBookmarked
                ? 'text-[#DF6951] font-medium'
                : 'text-[#6B7280] hover:text-[#171B3A]'
            )}
          >
            <Bookmark
              className={cn('w-3.5 h-3.5', isBookmarked && 'fill-current')}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* Passage Context (for passage-based questions) */}
      {question.passage_context && (
        <div className="p-4 sm:p-5 rounded-xl bg-[#EEF1F8]/60 text-sm sm:text-base font-sans text-[#33384B] leading-relaxed whitespace-pre-line">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#858B9B] block mb-1.5">
            Passage Reference
          </span>
          <MathRenderer content={question.passage_context} />
        </div>
      )}

      {/* Question Stem */}
      <h2
        id={`question-stem-${question.id}`}
        className="font-display text-2xl sm:text-3xl md:text-[2.1rem] text-[#171B3A] font-medium leading-[1.38] whitespace-pre-line"
      >
        <MathRenderer content={question.question_text} />
      </h2>

      {/* Optional Question Image */}
      {question.image_url && (
        <div className="relative w-full max-w-xl rounded-xl overflow-hidden bg-white/80 p-2">
          <Image
            src={question.image_url}
            alt={`Illustration for question ${questionNumber}`}
            width={720}
            height={420}
            className="w-full h-auto object-contain rounded-lg"
          />
        </div>
      )}

      {/* Answer Input Area: Always 4 clean stacked rows with zero borders, boxes, or shadows */}
      {isNumerical ? (
        <div className="space-y-2 max-w-sm">
          <label
            htmlFor={`numerical-input-${question.id}`}
            className="block font-mono text-xs uppercase tracking-wider text-[#5E6282]"
          >
            Enter Numerical Value
          </label>
          <input
            id={`numerical-input-${question.id}`}
            type="text"
            inputMode="decimal"
            value={selectedOptionValue || ''}
            disabled={revealFeedback && Boolean(feedback)}
            onChange={(e) => onSelectOption(e.target.value)}
            placeholder="Type exact numeric answer..."
            className="w-full px-5 py-4 rounded-2xl bg-[#EEF1F8]/70 text-lg sm:text-xl font-display text-[#171B3A] focus:outline-none focus:bg-[#E5E9F5]"
          />
        </div>
      ) : (
        <div
          className="flex flex-col gap-3"
          role={isMultiSelect ? 'group' : 'radiogroup'}
          aria-labelledby={`question-stem-${question.id}`}
        >
          {question.options.map((opt, oIdx) => {
            const isSelected = selectedIds.includes(opt.id);
            const isEvaluated = revealFeedback && Boolean(feedback);
            const isCorrectOpt = isEvaluated && correctIds.includes(opt.id);
            const isWrongSelected = isEvaluated && isSelected && !isCorrectOpt;

            return (
              <button
                key={opt.id}
                type="button"
                role={isMultiSelect ? 'checkbox' : 'radio'}
                aria-checked={isSelected}
                disabled={isEvaluated}
                onClick={() => handleOptionClick(opt.id)}
                className={cn(
                  'w-full min-h-[58px] text-left py-4 px-5 font-sans text-base sm:text-lg md:text-xl rounded-2xl transition-colors flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171B3A]',
                  isEvaluated ? 'cursor-default' : 'cursor-pointer',
                  isEvaluated
                    ? isCorrectOpt
                      ? 'bg-[#ECFDF5] text-[#065F46] font-medium'
                      : isWrongSelected
                      ? 'bg-[#FEF2F2] text-[#991B1B]'
                      : 'bg-[#F3F5FB]/60 text-[#858B9B]'
                    : isSelected
                    ? 'bg-[#171B3A] text-white font-medium'
                    : 'bg-[#F1F3FA]/80 text-[#171B3A] hover:bg-[#E7EBF6]'
                )}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={cn(
                      'font-display text-sm font-semibold mt-0.5 shrink-0 w-8 h-8 rounded-lg flex items-center justify-center',
                      isEvaluated
                        ? isCorrectOpt
                          ? 'bg-[#059669] text-white'
                          : isWrongSelected
                          ? 'bg-[#DC2626] text-white'
                          : 'bg-[#E5E7EB]/60 text-[#858B9B]'
                        : isSelected
                        ? 'bg-white/15 text-white'
                        : 'bg-white/80 text-[#474D5E]'
                    )}
                  >
                    {String.fromCharCode(65 + oIdx)}
                  </span>
                  <span className="leading-snug">
                    <MathRenderer content={opt.option_text} />
                  </span>
                </div>

                {isEvaluated && isCorrectOpt && (
                  <Check className="w-5 h-5 text-[#059669] shrink-0" aria-hidden="true" />
                )}
                {isEvaluated && isWrongSelected && (
                  <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Single Solution Toggle Button (Shown only after evaluation or when solution request is enabled) */}
      {((revealFeedback && Boolean(feedback)) || canRequestSolution) && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              if (!feedback && onRequestSolution) {
                onRequestSolution();
                setSolutionVisibleForId(question.id);
              } else {
                setSolutionVisibleForId((prev) =>
                  prev === question.id ? null : question.id
                );
              }
            }}
            aria-expanded={isSolutionOpen}
            className="inline-flex items-center gap-2 text-sm sm:text-base font-display font-medium text-[#DF6951] hover:text-[#171B3A] transition-colors cursor-pointer"
          >
            {isSolutionOpen && feedback ? (
              <EyeOff className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Eye className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{isSolutionOpen && feedback ? 'Hide Solution' : 'Solution'}</span>
          </button>

          {allowRetry && revealFeedback && feedback && !feedback.isCorrect && onRetry && (
            <button
              type="button"
              onClick={() => {
                setSolutionVisibleForId(null);
                onRetry();
              }}
              className="inline-flex items-center gap-1.5 text-sm font-sans font-medium text-[#5E6282] hover:text-[#171B3A] cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Retry</span>
            </button>
          )}
        </div>
      )}

      {/* Detailed Explanation Panel (Only visible when user clicks the single Solution button) */}
      {isSolutionOpen && structured && feedback && (
        <section
          aria-label="Answer explanation"
          className="p-5 sm:p-6 rounded-2xl bg-[#EEF1F8]/65 space-y-4"
        >
          <div className="flex items-center gap-2">
            {feedback.isCorrect ? (
              <span className="inline-flex items-center gap-1.5 font-display text-sm uppercase tracking-wider font-semibold text-[#059669]">
                <Check className="w-4 h-4" aria-hidden="true" />
                Correct
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-display text-sm uppercase tracking-wider font-semibold text-[#DC2626]">
                <XCircle className="w-4 h-4" aria-hidden="true" />
                Incorrect
              </span>
            )}
            <span className="text-[#9CA3AF]">·</span>
            <span className="font-display text-base font-medium text-[#171B3A]">
              Answer: {structured.correctAnswerLabel}
            </span>
          </div>

          <dl className="space-y-3 text-base sm:text-lg font-sans text-[#33384B]">
            <div>
              <dt className="font-display text-xs uppercase tracking-wider text-[#858B9B]">
                Why It Is Correct
              </dt>
              <dd className="mt-0.5 leading-relaxed">
                <MathRenderer content={structured.whyCorrect} />
              </dd>
            </div>

            {structured.conceptOrRule && (
              <div>
                <dt className="font-display text-xs uppercase tracking-wider text-[#858B9B]">
                  Concept / Rule Used
                </dt>
                <dd className="mt-0.5 font-medium text-[#171B3A]">
                  {structured.conceptOrRule}
                </dd>
              </div>
            )}

            {structured.solvingMethod && (
              <div>
                <dt className="font-display text-xs uppercase tracking-wider text-[#858B9B]">
                  Short Solving Method
                </dt>
                <dd className="mt-0.5 leading-relaxed whitespace-pre-line">
                  <MathRenderer content={structured.solvingMethod} />
                </dd>
              </div>
            )}

            {structured.commonMistake && (
              <div className="p-3.5 rounded-xl bg-[#FEF2F2]/80">
                <dt className="font-display text-xs uppercase tracking-wider text-[#991B1B]">
                  Common Mistake to Avoid
                </dt>
                <dd className="mt-0.5 text-[#7F1D1D] leading-relaxed">
                  {structured.commonMistake}
                </dd>
              </div>
            )}
          </dl>
        </section>
      )}
    </article>
  );
}
