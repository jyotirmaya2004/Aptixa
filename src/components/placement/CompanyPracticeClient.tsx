'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Play,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import type { PlacementQuestion } from '@/lib/placement/service';

interface CompanyPracticeClientProps {
  companyName: string;
  companySlug: string;
  questions: PlacementQuestion[];
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export function CompanyPracticeClient({
  companyName,
  companySlug,
  questions: initialQuestions,
}: CompanyPracticeClientProps) {
  const [questions, setQuestions] = useState<PlacementQuestion[]>(initialQuestions);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showGrid, setShowGrid] = useState(false);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const q of questions) set.add(q.category);
    return ['All', ...Array.from(set).sort()];
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    if (selectedCategory === 'All') return questions;
    return questions.filter((q) => q.category === selectedCategory);
  }, [questions, selectedCategory]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredQuestions.length - 1));
  const currentQ = filteredQuestions[safeIndex];

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of filteredQuestions) {
      const chosen = answers[q.id];
      if (chosen !== undefined) {
        answered += 1;
        if (chosen === q.correctOption) correct += 1;
      }
    }
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { answered, correct, accuracy };
  }, [filteredQuestions, answers]);

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQ || answers[currentQ.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optionIndex }));
  };

  const handleShuffle = () => {
    const copy = [...questions];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j]!, copy[i]!];
    }
    setQuestions(copy);
    setCurrentIndex(0);
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
  };

  if (filteredQuestions.length === 0 || !currentQ) {
    return (
      <div className="space-y-6">
        <Link
          href="/placement"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E6282] hover:text-[#181E4B]"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>All Placement Tracks</span>
        </Link>
        <div className="rounded-3xl bg-white border border-slate-200/80 p-12 text-center space-y-4">
          <h1 className="font-serif text-2xl text-[#181E4B]">
            No practice questions available for {companyName}
          </h1>
          <Link
            href="/placement"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#181E4B] text-white text-xs font-bold uppercase tracking-wider"
          >
            Browse All Companies
          </Link>
        </div>
      </div>
    );
  }

  const chosenOption = answers[currentQ.id];
  const isAnswered = chosenOption !== undefined;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1.5">
          <Link
            href="/placement"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E6282] hover:text-[#181E4B] transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>All Placement Tracks</span>
          </Link>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#181E4B] tracking-tight">
            {companyName} Practice
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200/80 hover:border-[#181E4B]/40 text-xs font-semibold text-[#181E4B] transition-colors"
          >
            <Shuffle size={13} aria-hidden="true" />
            <span>Shuffle</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200/80 hover:border-[#181E4B]/40 text-xs font-semibold text-[#5E6282] hover:text-[#181E4B] transition-colors"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Reset</span>
          </button>
          <Link
            href={companySlug === 'all' ? '/quiz/placement' : `/quiz/placement-${companySlug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#181E4B] hover:bg-[#0F172A] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Play size={13} aria-hidden="true" />
            <span>Timed Quiz</span>
          </Link>
        </div>
      </div>

      {/* Category Filter & Progress Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentIndex(0);
              }}
              className={
                selectedCategory === cat
                  ? 'px-3 py-1.5 rounded-full text-xs font-semibold bg-[#181E4B] text-white transition-colors'
                  : 'px-3 py-1.5 rounded-full text-xs font-medium bg-white text-[#5E6282] border border-slate-200/80 hover:text-[#181E4B] transition-colors'
              }
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs font-mono text-[#5E6282]">
          <span>
            Answered: <strong className="text-[#181E4B]">{stats.answered}/{filteredQuestions.length}</strong>
          </span>
          {stats.answered > 0 && (
            <span>
              Accuracy: <strong className="text-[#059669]">{stats.accuracy}%</strong>
            </span>
          )}
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200/80 text-[#181E4B] font-semibold hover:border-[#181E4B]/40"
          >
            {showGrid ? 'Hide Matrix' : `Matrix (${filteredQuestions.length})`}
          </button>
        </div>
      </div>

      {/* Optional Question Matrix */}
      {showGrid && (
        <div className="rounded-2xl bg-white border border-slate-200/80 p-4 flex flex-wrap gap-1.5 max-h-48 overflow-y-auto">
          {filteredQuestions.map((q, idx) => {
            const ans = answers[q.id];
            const isCurrent = idx === safeIndex;
            let cls =
              'h-8 w-8 rounded-lg text-xs font-mono font-semibold transition-colors ';
            if (isCurrent) {
              cls += 'bg-[#181E4B] text-white';
            } else if (ans === undefined) {
              cls += 'bg-[#F8F9FF] text-[#5E6282] hover:bg-slate-200/60';
            } else if (ans === q.correctOption) {
              cls += 'bg-emerald-50 text-emerald-700 border border-emerald-200';
            } else {
              cls += 'bg-rose-50 text-rose-700 border border-rose-200';
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={cls}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      )}

      {/* Clean Question Card */}
      <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 space-y-8 shadow-xs">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-bold text-[#181E4B]">
              Q{safeIndex + 1} <span className="text-[#A3A8B5] font-normal">/ {filteredQuestions.length}</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#F8F9FF] text-[11px] font-sans font-medium text-[#5E6282]">
              {currentQ.category}
            </span>
            {companySlug === 'all' && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#F8F9FF] text-[11px] font-sans font-semibold text-[#1E3A8A]">
                {currentQ.company}
              </span>
            )}
          </div>
        </div>

        <p className="font-sans text-base sm:text-lg text-[#181E4B] leading-relaxed font-medium">
          {currentQ.question}
        </p>

        {/* Options */}
        <div className="space-y-3">
          {currentQ.options.map((optText, idx) => {
            const isCorrect = idx === currentQ.correctOption;
            const isSelected = chosenOption === idx;

            let cardStyle =
              'border-slate-200/80 bg-white hover:border-[#181E4B]/50 hover:bg-[#F8F9FF]/60 text-[#181E4B]';
            let badgeStyle = 'bg-[#F8F9FF] text-[#5E6282]';

            if (isAnswered) {
              if (isCorrect) {
                cardStyle = 'border-emerald-400 bg-emerald-50/70 text-emerald-950';
                badgeStyle = 'bg-emerald-600 text-white';
              } else if (isSelected) {
                cardStyle = 'border-rose-400 bg-rose-50/70 text-rose-950';
                badgeStyle = 'bg-rose-600 text-white';
              } else {
                cardStyle = 'border-slate-200/60 bg-slate-50/40 text-[#858B9B]';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${cardStyle}`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`h-8 w-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold shrink-0 ${badgeStyle}`}
                  >
                    {OPTION_LABELS[idx] ?? idx + 1}
                  </span>
                  <span className="font-sans text-sm sm:text-base">{optText}</span>
                </div>

                {isAnswered && isCorrect && (
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" aria-hidden="true" />
                )}
                {isAnswered && isSelected && !isCorrect && (
                  <XCircle size={18} className="text-rose-600 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Explanation */}
        {isAnswered && (
          <div className="rounded-2xl bg-[#F8F9FF] p-5 space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#1E3A8A]">
              Answer: Option {OPTION_LABELS[currentQ.correctOption] ?? currentQ.correctOption + 1}
            </p>
            {currentQ.explanation ? (
              <p className="font-sans text-sm text-[#394159] leading-relaxed">
                {currentQ.explanation}
              </p>
            ) : (
              <p className="font-sans text-xs text-[#858B9B]">
                Correct option is {currentQ.options[currentQ.correctOption]}.
              </p>
            )}
          </div>
        )}

        {/* Prev / Next Navigation */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200/80 text-xs font-semibold text-[#181E4B] disabled:opacity-40 hover:border-[#181E4B]/40 transition-colors"
          >
            <ChevronLeft size={15} aria-hidden="true" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            disabled={safeIndex >= filteredQuestions.length - 1}
            onClick={() =>
              setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))
            }
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#181E4B] text-white text-xs font-bold uppercase tracking-wider disabled:opacity-40 hover:bg-[#0F172A] transition-colors"
          >
            <span>Next Question</span>
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
