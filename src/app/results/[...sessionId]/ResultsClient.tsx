'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Footer } from '@/components/layout/Footer';
import { MathRenderer } from '@/components/ui/MathRenderer';
import type { Question } from '@/types';
import { calculateExamScore } from '@/lib/scoring';
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  ChevronDown,
  RotateCcw,
  BookOpen,
  ArrowRight,
  Filter,
} from 'lucide-react';

interface SavedSession {
  sessionId: string;
  category: string;
  topic: string;
  mode: 'quiz';
  answers: Record<string, number | null>;
  questions?: Question[];
  timeRemaining: number;
  updatedAt: string;
}

export interface ResultsClientProps {
  sessionId: string;
  questions: Question[];
}

type FilterType = 'all' | 'wrong' | 'correct' | 'skipped';

export function ResultsClient({ sessionId, questions }: ResultsClientProps) {
  const cleanSessionId = useMemo(() => {
    try {
      let s = sessionId;
      while (s.includes('%')) {
        const d = decodeURIComponent(s);
        if (d === s) break;
        s = d;
      }
      return s.replace(/%2F/gi, '/');
    } catch {
      return sessionId;
    }
  }, [sessionId]);

  const [session, setSession] = useState<SavedSession | null>(null);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    try {
      const key1 = `aptixa_session_${cleanSessionId}`;
      const key2 = `aptixa_session_${sessionId}`;
      const key3 = `aptixa_session_${encodeURIComponent(cleanSessionId)}`;
      const resKey1 = `aptixa_result_${cleanSessionId}`;
      const resKey2 = `aptixa_result_${sessionId}`;

      const saved =
        sessionStorage.getItem(key1) ||
        sessionStorage.getItem(key2) ||
        sessionStorage.getItem(key3) ||
        localStorage.getItem(resKey1) ||
        localStorage.getItem(resKey2);
      setSession(saved ? (JSON.parse(saved) as SavedSession) : null);
    } catch {
      setSession(null);
    } finally {
      setHasHydrated(true);
    }
  }, [cleanSessionId, sessionId]);

  const answers = useMemo(() => session?.answers || {}, [session]);

  const effectiveQuestions = useMemo(() => {
    if (session?.questions && Array.isArray(session.questions) && session.questions.length > 0) {
      return session.questions;
    }
    return questions;
  }, [session, questions]);

  const {
    correctCount: correct,
    wrongCount: wrong,
    unansweredCount: unanswered,
    score,
    maxScore,
    percentage,
  } = calculateExamScore(effectiveQuestions, answers);

  // Active filter state ('all' | 'wrong' | 'correct' | 'skipped')
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  // Expanded questions state - default EMPTY so detailed solutions are NOT shown automatically
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const toggleExpand = (qId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) {
        next.delete(qId);
      } else {
        next.add(qId);
      }
      return next;
    });
  };

  const expandAll = (ids: string[]) => {
    setExpandedIds(new Set(ids));
  };

  const collapseAll = () => {
    setExpandedIds(new Set());
  };

  // Filter questions based on activeFilter
  const filteredQuestions = useMemo(() => {
    return effectiveQuestions
      .map((q, originalIndex) => {
        const chosen = answers[q.id];
        const hasAnswered = chosen !== undefined && chosen !== null;
        const isCorrect = hasAnswered && chosen === q.correctOption;
        const isWrong = hasAnswered && chosen !== q.correctOption;
        const isSkipped = !hasAnswered;
        return {
          question: q,
          originalIndex,
          chosen,
          isCorrect,
          isWrong,
          isSkipped,
        };
      })
      .filter((item) => {
        if (activeFilter === 'wrong') return item.isWrong;
        if (activeFilter === 'correct') return item.isCorrect;
        if (activeFilter === 'skipped') return item.isSkipped;
        return true;
      });
  }, [effectiveQuestions, answers, activeFilter]);

  const allFilteredIds = useMemo(
    () => filteredQuestions.map((item) => item.question.id),
    [filteredQuestions]
  );
  const isAllCurrentExpanded =
    allFilteredIds.length > 0 &&
    allFilteredIds.every((id) => expandedIds.has(id));

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#F8F9FF]">
      <main className="flex-1 mx-auto max-w-5xl w-full px-5 py-8 sm:py-12 lg:px-8">
        {/* Top Minimal Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#DF6951]" aria-hidden="true" />
            <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#DF6951]">
              Quiz Results
            </span>
          </div>
          <span className="font-sans text-xs text-[#5E6282] max-w-xs truncate hidden sm:inline">
            {cleanSessionId}
          </span>
        </div>

        {/* Missing-session notice when opened directly without a saved attempt */}
        {hasHydrated && !session && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="font-sans text-sm text-amber-900">
              No saved quiz attempt was found for this session. Start or retake the quiz to see your score and breakdown.
            </p>
            <Link
              href={`/quiz/${cleanSessionId}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#181E4B] hover:bg-[#DF6951] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors shrink-0 self-start sm:self-center"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Start Quiz</span>
            </Link>
          </div>
        )}

        {/* Minimal Score & Proficiency Banner (Clean, Zero Heavy Boxes) */}
        <div className="py-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-1">
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#5E6282]">
                Your Score
              </span>
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-5xl sm:text-6xl font-extrabold text-[#181E4B] tracking-tight">
                  {score.toFixed(1)}
                </span>
                <span className="font-sans text-base sm:text-lg font-medium text-slate-400">
                  / {maxScore.toFixed(1)} pts
                </span>
                <span className="ml-2 font-sans text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#DF6951]/10 text-[#DF6951]">
                  {percentage}% Accuracy
                </span>
              </div>
            </div>

            {/* Quick Action Navigation */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/quiz/${cleanSessionId}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F1A501] hover:bg-[#d99100] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Retake</span>
              </Link>

              <Link
                href="/lessons"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 hover:border-[#181E4B] bg-white text-[#181E4B] font-sans text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <BookOpen size={13} aria-hidden="true" />
                <span>Lessons</span>
              </Link>

              <Link
                href="/"
                className="inline-flex items-center gap-1 font-sans text-xs font-bold uppercase tracking-wider text-[#5E6282] hover:text-[#DF6951] transition-colors ml-1"
              >
                <span>Home</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Interactive Metric Pills: Tap Wrong / Correct / Skipped to filter */}
          <div className="mt-8 pt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1 flex items-center gap-1">
              <Filter size={12} aria-hidden="true" />
              <span>Filter:</span>
            </span>

            {/* All Questions */}
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-none cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-[#181E4B] text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-[#181E4B] border border-slate-200/80'
              }`}
            >
              <span>All Questions</span>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${activeFilter === 'all' ? 'bg-white/20' : 'bg-slate-100'}`}>
                {effectiveQuestions.length}
              </span>
            </button>

            {/* Wrong / Incorrect */}
            <button
              type="button"
              onClick={() => setActiveFilter('wrong')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-none cursor-pointer ${
                activeFilter === 'wrong'
                  ? 'bg-rose-700 text-white shadow-xs'
                  : 'bg-white hover:bg-rose-50 text-rose-800 border border-rose-200'
              }`}
            >
              <XCircle size={13} aria-hidden="true" />
              <span>Incorrect</span>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${activeFilter === 'wrong' ? 'bg-white/20' : 'bg-rose-100 text-rose-900'}`}>
                {wrong}
              </span>
            </button>

            {/* Correct */}
            <button
              type="button"
              onClick={() => setActiveFilter('correct')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-none cursor-pointer ${
                activeFilter === 'correct'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200'
              }`}
            >
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>Correct</span>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${activeFilter === 'correct' ? 'bg-white/20' : 'bg-emerald-100 text-emerald-900'}`}>
                {correct}
              </span>
            </button>

            {/* Skipped */}
            <button
              type="button"
              onClick={() => setActiveFilter('skipped')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-none cursor-pointer ${
                activeFilter === 'skipped'
                  ? 'bg-slate-700 text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/80'
              }`}
            >
              <MinusCircle size={13} aria-hidden="true" />
              <span>Skipped</span>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${activeFilter === 'skipped' ? 'bg-white/20' : 'bg-slate-100 text-slate-800'}`}>
                {unanswered}
              </span>
            </button>
          </div>
        </div>

        {/* Questions Diagnostic Ledger (Clean, Non-Boxy, Solutions On-Demand) */}
        <div className="mt-8 space-y-4">
          {/* Ledger Toolbar */}
          <div className="flex items-center justify-between pb-2">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#181E4B]">
                {activeFilter === 'all' && `All Questions (${filteredQuestions.length})`}
                {activeFilter === 'wrong' && `Incorrect Questions (${filteredQuestions.length})`}
                {activeFilter === 'correct' && `Correct Questions (${filteredQuestions.length})`}
                {activeFilter === 'skipped' && `Skipped Questions (${filteredQuestions.length})`}
              </h2>
              <p className="font-sans text-xs text-[#5E6282] mt-0.5">
                Tap any question to view the step-by-step solution
              </p>
            </div>

            {filteredQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (isAllCurrentExpanded) {
                    collapseAll();
                  } else {
                    expandAll(allFilteredIds);
                  }
                }}
                className="font-sans text-xs font-bold uppercase tracking-wider text-[#DF6951] hover:underline cursor-pointer"
              >
                {isAllCurrentExpanded ? 'Collapse All' : 'Expand All'}
              </button>
            )}
          </div>

          {/* Empty Filter State */}
          {filteredQuestions.length === 0 && (
            <div className="py-12 text-center text-slate-400 font-sans text-sm">
              No questions found under the &quot;{activeFilter}&quot; filter.
            </div>
          )}

          {/* Clean Ledger Rows (No heavy boxes) */}
          <div className="space-y-2">
            {filteredQuestions.map(
              ({ question: q, originalIndex, chosen, isCorrect, isWrong, isSkipped }) => {
                const isExpanded = expandedIds.has(q.id);

                return (
                  <div key={q.id} className="py-5">
                    {/* Header Row: Clickable to toggle detailed solution */}
                    <button
                      type="button"
                      onClick={() => toggleExpand(q.id)}
                      aria-expanded={isExpanded}
                      className="w-full text-left flex items-start sm:items-center justify-between gap-4 group cursor-pointer focus-visible:outline-none"
                    >
                      <div className="flex items-start sm:items-center gap-3 min-w-0">
                        {/* Status Icon */}
                        {isCorrect && (
                          <div className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                            <CheckCircle2 size={14} aria-hidden="true" />
                          </div>
                        )}
                        {isWrong && (
                          <div className="h-6 w-6 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                            <XCircle size={14} aria-hidden="true" />
                          </div>
                        )}
                        {isSkipped && (
                          <div className="h-6 w-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                            <MinusCircle size={14} aria-hidden="true" />
                          </div>
                        )}

                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#181E4B]">
                              Q{originalIndex + 1}
                            </span>
                            <span className="text-slate-300">•</span>
                            <span
                              className={`font-sans text-[11px] font-bold uppercase tracking-wider ${
                                isCorrect
                                  ? 'text-emerald-700'
                                  : isWrong
                                  ? 'text-rose-700'
                                  : 'text-slate-500'
                              }`}
                            >
                              {isCorrect
                                ? 'Correct (+1.0)'
                                : isWrong
                                ? 'Incorrect (0.0)'
                                : 'Skipped'}
                            </span>
                          </div>

                          {/* Snippet / Title */}
                          <div className="font-sans text-sm text-[#181E4B] truncate max-w-xl sm:max-w-2xl mt-0.5 group-hover:text-[#DF6951] transition-none">
                            <MathRenderer text={q.question} />
                          </div>
                        </div>
                      </div>

                      {/* Expand / Solution Button */}
                      <div className="inline-flex items-center gap-1.5 shrink-0 text-xs font-sans font-bold uppercase tracking-wider text-[#DF6951] group-hover:text-[#c44e37] transition-none pt-1 sm:pt-0">
                        <span>{isExpanded ? 'Hide' : 'Solution'}</span>
                        <ChevronDown
                          size={14}
                          className={`transition-none ${isExpanded ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    {/* Detailed Diagnostic Solution: ONLY shown when expanded */}
                    {isExpanded && (
                      <div className="mt-5 pl-2 sm:pl-9 space-y-6 pt-2">
                        {/* Full Question Text */}
                        <div className="font-serif text-lg sm:text-xl font-bold text-[#181E4B] leading-relaxed">
                          <MathRenderer text={q.question} />
                        </div>

                        {/* Unboxed Options List */}
                        <div className="space-y-1" role="list">
                          {q.options.map((opt, optIdx) => {
                            const isCandidateChosen = chosen === optIdx;
                            const isAnswerKey = optIdx === q.correctOption;

                            let badge = null;
                            let textClass = 'text-[#5E6282]';

                            if (isAnswerKey) {
                              textClass = 'text-emerald-950 font-semibold';
                              badge = (
                                <span className="font-sans text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                                  Correct Answer
                                </span>
                              );
                            } else if (isCandidateChosen && !isAnswerKey) {
                              textClass = 'text-rose-950 font-medium';
                              badge = (
                                <span className="font-sans text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-600 text-white">
                                  Your Answer
                                </span>
                              );
                            }

                            return (
                              <div
                                key={optIdx}
                                className={`py-2.5 px-3 flex items-start sm:items-center justify-between gap-3 ${
                                  isAnswerKey
                                    ? 'bg-emerald-50/70 border-l-2 border-emerald-600'
                                    : isCandidateChosen
                                    ? 'bg-rose-50/70 border-l-2 border-rose-600'
                                    : 'border-l-2 border-transparent'
                                }`}
                              >
                                <div className="flex items-center gap-2.5 text-sm sm:text-base">
                                  <span className="font-sans text-xs font-bold text-slate-400 w-4">
                                    {String.fromCharCode(65 + optIdx)}.
                                  </span>
                                  <span className={textClass}>
                                    <MathRenderer text={opt} />
                                  </span>
                                </div>
                                {badge}
                              </div>
                            );
                          })}
                        </div>

                        {/* Step-by-Step Mathematical Explanation (Clean callout, no heavy boxes) */}
                        <div className="p-4 sm:p-5 bg-amber-50/60 border-l-2 border-[#F1A501] space-y-2 rounded-r-lg">
                          <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#181E4B] block">
                            Step-by-Step Solution:
                          </span>
                          <div className="font-sans text-sm text-[#181E4B] leading-relaxed">
                            <MathRenderer text={q.explanation} />
                          </div>
                          {q.source && (
                            <div className="font-sans text-[11px] text-slate-500 pt-1">
                              Source: {q.source}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
