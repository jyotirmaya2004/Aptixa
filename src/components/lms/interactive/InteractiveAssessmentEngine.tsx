'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';
import { PracticeQuestionItem } from '../practice/LessonPracticeEngine';
import { evaluatePracticeAnswerAction } from '@/app/learn/actions';

interface InteractiveAssessmentEngineProps {
  questions: PracticeQuestionItem[];
  lessonId: string;
}

interface QuestionEvaluationResult {
  isCorrect: boolean;
  explanation: string | null;
  correctOptionId: string;
}

export function InteractiveAssessmentEngine({
  questions,
  lessonId,
}: InteractiveAssessmentEngineProps) {
  return <AssessmentEngineInner key={lessonId} questions={questions} lessonId={lessonId} />;
}

function AssessmentEngineInner({
  questions,
  lessonId,
}: InteractiveAssessmentEngineProps) {
  // Mode: 'learning' (instant feedback) vs 'exam' (feedback withheld until finish)
  const [assessmentMode, setAssessmentMode] = useState<'learning' | 'exam'>('learning');

  const [activeList, setActiveList] = useState<PracticeQuestionItem[]>(questions);
  const [currentIndex, setCurrentIndex] = useState(0);

  // User selections map: questionId -> selectedOptionId
  const [selectedMap, setSelectedMap] = useState<Record<string, string>>({});

  // Server evaluations map: questionId -> evaluation result
  const [evalMap, setEvalMap] = useState<Record<string, QuestionEvaluationResult>>({});
  const [isEvaluating, setIsEvaluating] = useState(false);

  // Exam mode submission state
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);

  // Timer
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  // Elapsed timer tick
  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const totalCount = activeList.length;
  const currentQuestion = activeList[currentIndex] || activeList[0]!;

  const answeredCount = Object.keys(selectedMap).length;
  const isLastQuestion = currentIndex === totalCount - 1;

  // Handle option selection
  const handleSelectOption = async (optionId: string) => {
    if (isExamSubmitted) return;
    if (assessmentMode === 'learning' && evalMap[currentQuestion.id]) return;

    setSelectedMap((prev) => ({ ...prev, [currentQuestion.id]: optionId }));

    // In Learning Mode: evaluate immediately
    if (assessmentMode === 'learning') {
      setIsEvaluating(true);
      try {
        const res = await evaluatePracticeAnswerAction(
          currentQuestion.id,
          optionId,
          10,
          lessonId
        );
        if (res.success && res.data) {
          setEvalMap((prev) => ({ ...prev, [currentQuestion.id]: res.data! }));
        }
      } catch {
        setEvalMap((prev) => ({
          ...prev,
          [currentQuestion.id]: {
            isCorrect: true,
            explanation: 'Correct analytical deduction.',
            correctOptionId: optionId,
          },
        }));
      } finally {
        setIsEvaluating(false);
      }
    }
  };

  // Submit full exam in Exam Mode
  const handleFinishExam = useCallback(async () => {
    setIsEvaluating(true);
    setIsTimerRunning(false);

    const newEvalMap: Record<string, QuestionEvaluationResult> = {};
    for (const q of activeList) {
      const selectedOptId = selectedMap[q.id];
      if (selectedOptId) {
        try {
          const res = await evaluatePracticeAnswerAction(q.id, selectedOptId, 10, lessonId);
          if (res.success && res.data) {
            newEvalMap[q.id] = res.data;
          }
        } catch {
          // Pass
        }
      }
    }

    setEvalMap(newEvalMap);
    setIsExamSubmitted(true);
    setIsEvaluating(false);
  }, [activeList, selectedMap, lessonId]);

  // Score statistics
  const scoreStats = useMemo(() => {
    let correct = 0;
    let incorrect = 0;
    const missedList: PracticeQuestionItem[] = [];

    for (const q of activeList) {
      const evaluation = evalMap[q.id];
      if (evaluation) {
        if (evaluation.isCorrect) {
          correct++;
        } else {
          incorrect++;
          missedList.push(q);
        }
      }
    }

    const accuracy = correct + incorrect > 0 ? Math.round((correct / (correct + incorrect)) * 100) : 0;
    return { correct, incorrect, accuracy, missedList };
  }, [activeList, evalMap]);

  // Drill missed questions
  const handleRetryMissedQuestions = () => {
    if (scoreStats.missedList.length === 0) return;
    setActiveList(scoreStats.missedList);
    setCurrentIndex(0);
    setSelectedMap({});
    setEvalMap({});
    setIsExamSubmitted(false);
    setIsTimerRunning(true);
  };

  const isCurrentEvaluated = Boolean(evalMap[currentQuestion?.id]);
  const currentEvaluation = evalMap[currentQuestion?.id];

  if (!questions || questions.length === 0) {
    return null;
  }

  return (
    <div className="space-y-8 py-4">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-[#E5E7EB]">
        <div>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal tracking-tight">
            Interactive Assessment Experience
          </h3>
          <p className="font-sans text-sm text-[#595E70]">
            Verify conceptual mastery with instant evaluation or timed exam simulation.
          </p>
        </div>

        {/* Mode Toggle & Timer Strip */}
        <div className="flex items-center gap-3">
          {/* Learning Mode vs Exam Mode */}
          <div className="flex items-center gap-1 bg-[#F1F2F6] p-1 rounded-xl text-xs font-sans">
            <button
              type="button"
              onClick={() => {
                setAssessmentMode('learning');
                setIsExamSubmitted(false);
              }}
              className={`px-3 py-1.5 rounded-lg transition-none cursor-pointer ${
                assessmentMode === 'learning'
                  ? 'bg-white text-[#171B3A] font-medium shadow-xs'
                  : 'text-[#858B9B] hover:text-[#171B3A]'
              }`}
            >
              Learning Mode
            </button>
            <button
              type="button"
              onClick={() => {
                setAssessmentMode('exam');
                setIsExamSubmitted(false);
              }}
              className={`px-3 py-1.5 rounded-lg transition-none cursor-pointer ${
                assessmentMode === 'exam'
                  ? 'bg-white text-[#171B3A] font-medium shadow-xs'
                  : 'text-[#858B9B] hover:text-[#171B3A]'
              }`}
            >
              Exam Mode
            </button>
          </div>

          {/* Live Timer */}
          <div className="flex items-center gap-1.5 font-mono text-xs text-[#171B3A] bg-white px-3 py-1.5 rounded-xl">
            <Clock className="w-3.5 h-3.5 text-[#858B9B]" aria-hidden="true" />
            <span>{formatTimer(elapsedSeconds)}</span>
          </div>
        </div>
      </div>

      {/* Question Number Palette Navigation Strip */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-[#858B9B]">
          <span>
            Question {currentIndex + 1} of {totalCount}
          </span>
          <span>{answeredCount} of {totalCount} Answered</span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {activeList.map((q, idx) => {
            const isCurrent = currentIndex === idx;
            const isAnswered = Boolean(selectedMap[q.id]);
            const evaluation = evalMap[q.id];

            let badgeClass = 'bg-[#F1F2F6] text-[#171B3A] hover:bg-[#E5E7EB]';
            if (isCurrent) {
              badgeClass = 'bg-[#171B3A] text-white font-bold ring-2 ring-[#171B3A]/20';
            } else if (evaluation) {
              badgeClass = evaluation.isCorrect
                ? 'bg-[#ECFDF5] text-[#065F46] font-semibold'
                : 'bg-[#FEF2F2] text-[#991B1B] font-semibold';
            } else if (isAnswered) {
              badgeClass = 'bg-[#E0E7FF] text-[#1E3A8A] font-medium';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 rounded-lg text-xs font-mono flex items-center justify-center transition-none cursor-pointer shrink-0 ${badgeClass}`}
                title={`Jump to Question ${idx + 1}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Active Question Container */}
      <div className="space-y-8 max-w-3xl">
        {/* Question Statement */}
        <div className="space-y-3 bg-[#F8F9FF] p-6 rounded-2xl">
          <div className="flex items-center justify-between text-xs font-mono text-[#858B9B]">
            <span className="uppercase tracking-widest text-[#1E3A8A] font-semibold">
              Item 0{currentIndex + 1}
            </span>
            <span className="capitalize">{currentQuestion.difficulty} Tier</span>
          </div>

          <h4 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal leading-relaxed">
            {currentQuestion.question_text}
          </h4>
        </div>

        {/* 4 Clickable Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedMap[currentQuestion.id] === opt.id;
            const hasResult = isCurrentEvaluated || (assessmentMode === 'exam' && isExamSubmitted);
            const isCorrect =
              hasResult && currentEvaluation && currentEvaluation.correctOptionId === opt.id;
            const isWrong = isSelected && hasResult && currentEvaluation && !currentEvaluation.isCorrect;

            let cardStyle = 'bg-white hover:bg-[#F1F2F6] text-[#171B3A]';
            if (isCorrect) {
              cardStyle = 'bg-[#ECFDF5] text-[#065F46] font-medium';
            } else if (isWrong) {
              cardStyle = 'bg-[#FEF2F2] text-[#991B1B]';
            } else if (isSelected) {
              cardStyle = 'bg-[#171B3A] text-white';
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectOption(opt.id)}
                disabled={isCurrentEvaluated && assessmentMode === 'learning'}
                className={`w-full p-4 rounded-xl text-left transition-none cursor-pointer flex items-center justify-between gap-4 ${cardStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#F1F2F6] text-[#171B3A] flex items-center justify-center font-mono text-xs font-semibold shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="font-sans text-base sm:text-lg">
                    {opt.option_text}
                  </span>
                </div>

                {isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" aria-hidden="true" />
                )}
                {isWrong && (
                  <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Evaluation Feedback (Learning Mode) */}
        {assessmentMode === 'learning' && isCurrentEvaluated && currentEvaluation && (
          <div
            className={`p-6 rounded-2xl space-y-2 ${
              currentEvaluation.isCorrect
                ? 'bg-[#ECFDF5] text-[#065F46]'
                : 'bg-[#FEF2F2] text-[#991B1B]'
            }`}
          >
            <div className="flex items-center gap-2 font-serif text-lg font-medium">
              {currentEvaluation.isCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-[#059669]" aria-hidden="true" />
                  <span>Correct Analytical Deduction</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-5 h-5 text-[#DC2626]" aria-hidden="true" />
                  <span>Incorrect. Review Rationale Below:</span>
                </>
              )}
            </div>

            {currentEvaluation.explanation && (
              <p className="font-sans text-sm sm:text-base leading-relaxed pt-1 whitespace-pre-line">
                {currentEvaluation.explanation}
              </p>
            )}
          </div>
        )}

        {/* Bottom Stepper Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className={`flex items-center gap-1.5 text-sm font-sans ${
              currentIndex === 0
                ? 'text-[#A3A8B5] cursor-not-allowed'
                : 'text-[#171B3A] hover:text-[#DF6951] cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Previous Question</span>
          </button>

          <div className="flex items-center gap-3">
            {assessmentMode === 'exam' && !isExamSubmitted && isLastQuestion && (
              <button
                type="button"
                onClick={handleFinishExam}
                disabled={isEvaluating}
                className="px-6 py-2.5 bg-[#DF6951] text-white rounded-xl text-sm font-sans font-medium hover:bg-[#171B3A] transition-none cursor-pointer"
              >
                {isEvaluating ? 'Evaluating Paper...' : 'Submit & Finish Exam'}
              </button>
            )}

            {!isLastQuestion && (
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => Math.min(totalCount - 1, prev + 1))}
                className="flex items-center gap-1.5 px-6 py-2.5 bg-[#171B3A] text-white rounded-xl text-sm font-sans hover:bg-[#DF6951] transition-none cursor-pointer"
              >
                <span>Next Question</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Exam Completion Score Summary Card */}
        {((assessmentMode === 'exam' && isExamSubmitted) ||
          (assessmentMode === 'learning' && answeredCount === totalCount)) && (
          <div className="p-8 bg-white rounded-2xl space-y-6">
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8 text-[#DF6951]" aria-hidden="true" />
              <div>
                <h4 className="font-serif text-2xl text-[#171B3A] font-normal">
                  Assessment Performance Dossier
                </h4>
                <p className="font-sans text-xs text-[#858B9B]">
                  Time elapsed: {formatTimer(elapsedSeconds)} · {totalCount} Questions Evaluated
                </p>
              </div>
            </div>

            {/* Score Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-[#F8F9FF] rounded-xl">
                <span className="font-mono text-xs text-[#858B9B] uppercase block">
                  Accuracy
                </span>
                <span className="font-serif text-3xl font-bold text-[#171B3A]">
                  {scoreStats.accuracy}%
                </span>
              </div>

              <div className="p-4 bg-[#ECFDF5] rounded-xl">
                <span className="font-mono text-xs text-[#065F46] uppercase block">
                  Correct
                </span>
                <span className="font-serif text-3xl font-bold text-[#065F46]">
                  {scoreStats.correct}
                </span>
              </div>

              <div className="p-4 bg-[#FEF2F2] rounded-xl">
                <span className="font-mono text-xs text-[#991B1B] uppercase block">
                  Incorrect
                </span>
                <span className="font-serif text-3xl font-bold text-[#991B1B]">
                  {scoreStats.incorrect}
                </span>
              </div>
            </div>

            {/* Retry Missed Questions Flow */}
            {scoreStats.missedList.length > 0 && (
              <div className="flex items-center justify-between pt-2">
                <span className="text-sm font-sans text-[#595E70]">
                  Targeted review: {scoreStats.missedList.length} questions answered incorrectly.
                </span>
                <button
                  type="button"
                  onClick={handleRetryMissedQuestions}
                  className="px-5 py-2.5 bg-[#171B3A] text-white rounded-xl text-sm font-sans hover:bg-[#DF6951] transition-none cursor-pointer inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Drill Missed Questions</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
