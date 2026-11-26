'use client';

import React, { useState, useEffect } from 'react';
import { evaluatePracticeAnswerAction, toggleBookmarkAction } from '@/app/learn/actions';
import { Bookmark, Check, X, RotateCcw, Target, Clock, AlertTriangle, ArrowRight } from 'lucide-react';

export interface PracticeQuestionTag {
  id: string;
  name: string;
  slug: string;
}

export interface PracticeQuestionItem {
  id: string;
  question_text: string;
  options: { id: string; option_text: string; option_order: number }[];
  difficulty: string;
  question_type?:
    | 'single_choice'
    | 'multiple_choice'
    | 'true_false'
    | 'assertion_reason'
    | 'passage'
    | 'numerical';
  image_url?: string | null;
  passage_context?: string | null;
  marks?: number;
  negative_marks?: number;
  topic_name?: string | null;
  tags?: PracticeQuestionTag[];
  is_pyq?: boolean;
}

interface LessonPracticeEngineProps {
  questions: PracticeQuestionItem[];
  lessonId: string;
}

interface QuestionEvaluation {
  isCorrect: boolean;
  explanation: string | null;
  correctOptionId: string;
  selectedOptionId: string;
}

interface QuestionCardProps {
  question: PracticeQuestionItem;
  questionIndex: number;
  totalQuestions: number;
  lessonId: string;
  elapsedSeconds: number;
  existingEvaluation?: QuestionEvaluation;
  onEvaluated: (evaluation: QuestionEvaluation) => void;
  onNext: () => void;
  onPrev: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  onFinishSet: () => void;
}

function QuestionCard({
  question,
  questionIndex,
  totalQuestions,
  lessonId,
  elapsedSeconds,
  existingEvaluation,
  onEvaluated,
  onNext,
  onPrev,
  hasPrev,
  hasNext,
  onFinishSet,
}: QuestionCardProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(
    existingEvaluation?.selectedOptionId || null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [evaluatedResult, setEvaluatedResult] = useState<{
    isCorrect: boolean;
    explanation: string | null;
    correctOptionId: string;
  } | null>(existingEvaluation || null);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleSubmit = async () => {
    if (!selectedOptionId || isSubmitting || evaluatedResult) return;
    setIsSubmitting(true);

    const res = await evaluatePracticeAnswerAction(
      question.id,
      selectedOptionId,
      15,
      lessonId
    );

    if (res.success && res.data) {
      setEvaluatedResult(res.data);
      onEvaluated({
        isCorrect: res.data.isCorrect,
        explanation: res.data.explanation,
        correctOptionId: res.data.correctOptionId,
        selectedOptionId,
      });
    }
    setIsSubmitting(false);
  };

  const handleToggleBookmark = async () => {
    const res = await toggleBookmarkAction('question', question.id);
    if (res.success && res.data) {
      setIsBookmarked(res.data.isBookmarked);
    }
  };

  const formatTimer = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const progressPercentage = Math.round(((questionIndex + 1) / totalQuestions) * 100);

  return (
    <div id="section-practice" className="space-y-6 pt-6 scroll-mt-24">
      {/* Session Telemetry Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-[#858B9B]">
          <div className="flex items-center gap-2">
            <Target className="w-3.5 h-3.5 text-[#DF6951]" aria-hidden="true" />
            <span className="uppercase tracking-widest text-[#171B3A] font-medium">
              Question {String(questionIndex + 1).padStart(2, '0')} of {String(totalQuestions).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[#858B9B]">
              <Clock className="w-3.5 h-3.5 text-[#A3A8B5]" aria-hidden="true" />
              <span>{formatTimer(elapsedSeconds)}</span>
            </span>

            <button
              onClick={handleToggleBookmark}
              className="flex items-center gap-1 text-[#858B9B] hover:text-[#DF6951] transition-none cursor-pointer"
              title="Bookmark question"
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current text-[#DF6951]' : ''}`} />
              <span className="hidden sm:inline">{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
          </div>
        </div>

        {/* Minimal Progress Bar */}
        <div className="w-full bg-[#F1F3F9] h-1 overflow-hidden">
          <div
            className="h-full bg-[#171B3A] transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Question Prompt */}
      <div className="space-y-4 pt-2">
        <div className="font-sans text-base md:text-lg text-[#171B3A] leading-relaxed max-w-3xl whitespace-pre-line font-medium">
          {question.question_text}
        </div>

        {/* Options List */}
        <div className="space-y-3 pt-2">
          {question.options.map((opt, oIdx) => {
            const isSelected = selectedOptionId === opt.id;
            const isCorrect = evaluatedResult && evaluatedResult.correctOptionId === opt.id;
            const isWrong = evaluatedResult && isSelected && !evaluatedResult.isCorrect;

            let textColor = 'text-[#858B9B] hover:text-[#171B3A]';
            if (evaluatedResult) {
              if (isCorrect) textColor = 'text-emerald-700 font-medium';
              else if (isWrong) textColor = 'text-rose-700';
              else textColor = 'text-[#A3A8B5]';
            } else if (isSelected) {
              textColor = 'text-[#DF6951] font-semibold';
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(evaluatedResult)}
                onClick={() => setSelectedOptionId(opt.id)}
                className={`w-full text-left flex items-baseline gap-4 py-2 border-b border-[#F1F3F9] transition-none group cursor-pointer ${textColor}`}
              >
                <span className="font-mono text-xs text-[#A3A8B5] select-none shrink-0 group-hover:text-[#DF6951]">
                  ({String.fromCharCode(65 + oIdx)})
                </span>
                <span className="font-sans text-sm md:text-base flex-1 leading-snug">
                  {opt.option_text}
                </span>
                {evaluatedResult && isCorrect && (
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                {evaluatedResult && isWrong && (
                  <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Evaluation Results & Explanations */}
      {evaluatedResult && (
        <div className="space-y-3 p-4 bg-[#F8F9FF] border border-[#E5E7EB]">
          <div className="flex items-center gap-2">
            <span
              className={`font-mono text-xs uppercase tracking-wider font-semibold ${
                evaluatedResult.isCorrect ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {evaluatedResult.isCorrect ? 'Correct Answer' : 'Incorrect Response'}
            </span>
          </div>

          {evaluatedResult.explanation && (
            <div className="space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] block">
                Official Rationale & Analytical Derivation
              </span>
              <p className="font-sans text-xs sm:text-sm text-[#171B3A] leading-relaxed max-w-3xl whitespace-pre-line">
                {evaluatedResult.explanation}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-2">
        {!evaluatedResult ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!selectedOptionId || isSubmitting}
            className="px-5 py-2 border border-[#171B3A] bg-[#171B3A] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#1E3A8A] transition-none disabled:opacity-30 cursor-pointer"
          >
            {isSubmitting ? 'Evaluating...' : 'Check Answer'}
          </button>
        ) : (
          <div className="flex items-center gap-4 ml-auto">
            {hasPrev && (
              <button
                type="button"
                onClick={onPrev}
                className="font-mono text-xs text-[#858B9B] hover:text-[#171B3A] transition-none cursor-pointer"
              >
                ← Prev
              </button>
            )}

            {hasNext ? (
              <button
                type="button"
                onClick={onNext}
                className="px-4 py-2 border border-[#171B3A] text-xs font-mono uppercase tracking-wider text-[#171B3A] hover:bg-[#171B3A] hover:text-white transition-none cursor-pointer"
              >
                Next Question →
              </button>
            ) : (
              <button
                type="button"
                onClick={onFinishSet}
                className="px-4 py-2 border border-[#059669] bg-[#059669] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#047857] transition-none cursor-pointer flex items-center gap-1.5"
              >
                <span>View Session Summary</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function PracticeEngineInner({ questions, lessonId }: LessonPracticeEngineProps) {
  const [activeQuestions, setActiveQuestions] = useState<PracticeQuestionItem[]>(questions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [evaluations, setEvaluations] = useState<Record<string, QuestionEvaluation>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (isCompleted) return;
    const timer = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isCompleted]);

  if (!activeQuestions || activeQuestions.length === 0) {
    return null;
  }

  const handleEvaluation = (evaluation: QuestionEvaluation) => {
    const currentQ = activeQuestions[currentIndex];
    if (currentQ) {
      setEvaluations((prev) => ({ ...prev, [currentQ.id]: evaluation }));
    }
  };

  const handleDrillWeakQuestions = () => {
    const weakOnes = activeQuestions.filter((q) => {
      const ev = evaluations[q.id];
      return ev && !ev.isCorrect;
    });

    if (weakOnes.length > 0) {
      setActiveQuestions(weakOnes);
      setCurrentIndex(0);
      setEvaluations({});
      setIsCompleted(false);
    }
  };

  const handleRestartFull = () => {
    setActiveQuestions(questions);
    setCurrentIndex(0);
    setEvaluations({});
    setIsCompleted(false);
    setElapsedSeconds(0);
  };

  const answeredCount = Object.keys(evaluations).length;
  const correctCount = Object.values(evaluations).filter((e) => e.isCorrect).length;
  const incorrectCount = answeredCount - correctCount;
  const accuracyPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  if (isCompleted) {
    const formatTimer = (totalSec: number) => {
      const m = Math.floor(totalSec / 60);
      const s = totalSec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    return (
      <div id="section-practice" className="p-8 border border-[#E5E7EB] bg-white space-y-6 scroll-mt-24">
        <div className="flex items-center justify-between border-b border-[#F1F3F9] pb-4">
          <div className="space-y-0.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#059669]">
              Diagnostic Assessment Concluded
            </span>
            <h3 className="font-serif text-2xl text-[#171B3A] font-normal">
              Practice Performance Summary
            </h3>
          </div>
          <span className="font-mono text-sm font-semibold text-[#171B3A]">
            {formatTimer(elapsedSeconds)}
          </span>
        </div>

        {/* Score Dossier Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-4 bg-[#F8F9FF] border border-[#E5E7EB] space-y-1 text-center">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] block">
              Accuracy
            </span>
            <span
              className={`font-mono text-2xl font-bold ${
                accuracyPct >= 75 ? 'text-[#059669]' : accuracyPct >= 50 ? 'text-[#D97706]' : 'text-[#DC2626]'
              }`}
            >
              {accuracyPct}%
            </span>
          </div>

          <div className="p-4 bg-[#ECFDF5] border border-[#A7F3D0] space-y-1 text-center">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#065F46] block">
              Correct
            </span>
            <span className="font-mono text-2xl font-bold text-[#059669]">
              {correctCount}
            </span>
          </div>

          <div className="p-4 bg-[#FEF2F2] border border-[#FECACA] space-y-1 text-center">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#991B1B] block">
              Incorrect
            </span>
            <span className="font-mono text-2xl font-bold text-[#DC2626]">
              {incorrectCount}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          {incorrectCount > 0 && (
            <button
              type="button"
              onClick={handleDrillWeakQuestions}
              className="w-full sm:w-auto px-5 py-2.5 border border-[#DC2626] bg-[#FEF2F2] text-[#DC2626] font-mono text-xs uppercase tracking-wider hover:bg-[#DC2626] hover:text-white transition-none cursor-pointer flex items-center justify-center gap-1.5"
            >
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Drill Missed Questions ({incorrectCount})</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleRestartFull}
            className="w-full sm:w-auto px-5 py-2.5 border border-[#171B3A] text-xs font-mono uppercase tracking-wider text-[#171B3A] hover:bg-[#171B3A] hover:text-white transition-none cursor-pointer flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Retake All ({questions.length})</span>
          </button>
        </div>
      </div>
    );
  }

  const currentQ = activeQuestions[currentIndex];
  if (!currentQ) {
    return null;
  }

  return (
    <QuestionCard
      key={currentQ.id}
      question={currentQ}
      questionIndex={currentIndex}
      totalQuestions={activeQuestions.length}
      lessonId={lessonId}
      elapsedSeconds={elapsedSeconds}
      existingEvaluation={evaluations[currentQ.id]}
      onEvaluated={handleEvaluation}
      onNext={() => setCurrentIndex((prev) => Math.min(activeQuestions.length - 1, prev + 1))}
      onPrev={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
      hasPrev={currentIndex > 0}
      hasNext={currentIndex < activeQuestions.length - 1}
      onFinishSet={() => setIsCompleted(true)}
    />
  );
}

export function LessonPracticeEngine({ questions, lessonId }: LessonPracticeEngineProps) {
  return <PracticeEngineInner key={lessonId} questions={questions} lessonId={lessonId} />;
}
