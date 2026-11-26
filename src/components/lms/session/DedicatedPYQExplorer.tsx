'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { PYQItem } from '../practice/PYQPracticePanel';
import { WORD_ANALOGY_PYQS } from '@/lib/lms/word-analogy-data';
import {
  ANALOGY_SUBTOPIC_BUNDLES,
  resolveAnalogySubtopicKey,
} from '@/lib/lms/analogy-subtopics-data';
import {
  CLASSIFICATION_SUBTOPIC_BUNDLES,
  ALL_CLASSIFICATION_PYQS,
  resolveClassificationSubtopicKey,
} from '@/lib/lms/classification-data';
import {
  SERIES_SUBTOPIC_BUNDLES,
  ALL_SERIES_PYQS,
  resolveSeriesSubtopicKey,
} from '@/lib/lms/series-completion-data';
import {
  CODING_SUBTOPIC_BUNDLES,
  ALL_CODING_PYQS,
  resolveCodingSubtopicKey,
} from '@/lib/lms/coding-decoding-data';
import {
  ALPHABET_SUBTOPIC_BUNDLES,
  ALL_ALPHABET_PYQS,
  resolveAlphabetSubtopicKey,
} from '@/lib/lms/alphabet-test-data';
import { toggleBookmarkAction } from '@/app/learn/actions';
import { QuestionNavigator, type QuestionNavItem } from './QuestionNavigator';
import { QuestionCard, type QuestionFeedbackState } from './QuestionCard';
import { cn } from '@/lib/utils';

interface DedicatedPYQExplorerProps {
  pyqs: PYQItem[];
  topicTitle?: string;
  topicPath?: string;
  onJumpToMode?: (mode: 'lesson' | 'task' | 'questions') => void;
  onExitSession?: () => void;
  onProgressChange?: (completed: number, total: number) => void;
}

export function DedicatedPYQExplorer({
  pyqs,
  topicTitle,
  topicPath,
  onJumpToMode,
  onExitSession,
  onProgressChange,
}: DedicatedPYQExplorerProps) {
  const subtopicKey = resolveAnalogySubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const classificationKey = resolveClassificationSubtopicKey(
    `${topicTitle || ''} ${topicPath || ''}`
  );
  const seriesKey = resolveSeriesSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const codingKey = resolveCodingSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const alphabetKey = resolveAlphabetSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);

  const isAnalogyTopic = Boolean(
    topicTitle?.toLowerCase().includes('analogy') ||
      topicPath?.toLowerCase().includes('analogy')
  );
  const isClassificationTopic = Boolean(
    topicTitle?.toLowerCase().includes('classification') ||
      topicPath?.toLowerCase().includes('classification')
  );
  const isSeriesTopic = Boolean(
    topicTitle?.toLowerCase().includes('series') ||
      topicPath?.toLowerCase().includes('series_completion')
  );
  const isCodingTopic = Boolean(
    topicTitle?.toLowerCase().includes('coding') ||
      topicPath?.toLowerCase().includes('coding_decoding')
  );
  const isAlphabetTestTopic = Boolean(
    topicTitle?.toLowerCase().includes('alphabet test') ||
      topicPath?.toLowerCase().includes('alphabet_test')
  );

  const activePYQs = useMemo<PYQItem[]>(() => {
    if (pyqs.length > 0) return pyqs;
    if (subtopicKey) return ANALOGY_SUBTOPIC_BUNDLES[subtopicKey].pyqs;
    if (classificationKey) return CLASSIFICATION_SUBTOPIC_BUNDLES[classificationKey].pyqs;
    if (seriesKey) return SERIES_SUBTOPIC_BUNDLES[seriesKey].pyqs;
    if (codingKey) return CODING_SUBTOPIC_BUNDLES[codingKey].pyqs;
    if (alphabetKey) return ALPHABET_SUBTOPIC_BUNDLES[alphabetKey].pyqs;
    if (isAnalogyTopic) return WORD_ANALOGY_PYQS;
    if (isClassificationTopic) return ALL_CLASSIFICATION_PYQS;
    if (isSeriesTopic) return ALL_SERIES_PYQS;
    if (isCodingTopic) return ALL_CODING_PYQS;
    if (isAlphabetTestTopic) return ALL_ALPHABET_PYQS;
    return [];
  }, [
    pyqs,
    subtopicKey,
    classificationKey,
    seriesKey,
    codingKey,
    alphabetKey,
    isAnalogyTopic,
    isClassificationTopic,
    isSeriesTopic,
    isCodingTopic,
    isAlphabetTestTopic,
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, string>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());

  const filteredPYQs = activePYQs;

  const currentQ = filteredPYQs[currentIndex] || filteredPYQs[0];

  useEffect(() => {
    const completedCount = Object.keys(revealedIds).length;
    onProgressChange?.(completedCount, activePYQs.length);
  }, [revealedIds, activePYQs.length, onProgressChange]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex((prev) => Math.min(filteredPYQs.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filteredPYQs.length]);

  const navItems: QuestionNavItem[] = useMemo(() => {
    return filteredPYQs.map((q, idx) => {
      const isRevealed = Boolean(revealedIds[q.id]);
      const selected = selectedMap[q.id];
      let state: QuestionNavItem['state'] = 'pending';
      if (idx === currentIndex) {
        state = 'current';
      } else if (isRevealed && selected && q.correct_option_id) {
        state = selected === q.correct_option_id ? 'correct' : 'incorrect';
      } else if (selected) {
        state = 'answered';
      }
      return { id: q.id, index: idx, state };
    });
  }, [filteredPYQs, revealedIds, selectedMap, currentIndex]);

  const toggleBookmark = async (id: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    try {
      await toggleBookmarkAction('question', id);
    } catch {
      // Guest fallback
    }
  };

  if (!currentQ) {
    return (
      <div className="w-full max-w-3xl mx-auto py-16 px-4 text-center space-y-4">
        <p className="font-serif text-2xl text-[#171B3A]">
          No Previous Year Questions found for this topic yet.
        </p>
        <p className="font-sans text-sm text-[#5E6282]">
          Try practising topic questions or browse the global PYQ Archive.
        </p>
        <button
          type="button"
          onClick={() => onJumpToMode?.('questions')}
          className="px-5 py-2.5 rounded-lg bg-[#171B3A] text-white text-xs sm:text-sm font-sans font-medium cursor-pointer"
        >
          Go to Questions Mode
        </button>
      </div>
    );
  }

  const isRevealed = Boolean(revealedIds[currentQ.id]);
  const selectedOpt = selectedMap[currentQ.id];
  const feedback: QuestionFeedbackState | undefined = isRevealed
    ? {
        isCorrect: Boolean(selectedOpt && selectedOpt === currentQ.correct_option_id),
        explanation: currentQ.explanation || null,
        solution: null,
        correctOptionId: currentQ.correct_option_id || '',
        correctOptionIds: currentQ.correct_option_id ? [currentQ.correct_option_id] : [],
      }
    : undefined;

  return (
    <div className="w-full max-w-3xl mx-auto min-h-[calc(100vh-4.5rem)] flex flex-col justify-between px-4 sm:px-6 pt-3 pb-2">
      {/* Top Right Icon-only Matrix Trigger */}
      <div className="flex items-center justify-end">
        <QuestionNavigator
          items={navItems}
          currentIndex={currentIndex}
          onSelect={(idx) => setCurrentIndex(idx)}
          label="PYQ Papers"
        />
      </div>

      {/* Centered PYQ Question & 4 Option Rows */}
      <div className="flex-1 flex flex-col justify-center py-6">
        <QuestionCard
          question={{
            id: currentQ.id,
            question_text: currentQ.question_text,
            difficulty: 'exam',
            question_type: 'single_choice',
            tags: currentQ.tags,
            options: currentQ.options.map((o, idx) => ({
              id: o.id,
              option_text: o.option_text,
              option_order: idx + 1,
            })),
          }}
          questionNumber={currentIndex + 1}
          totalQuestions={filteredPYQs.length}
          selectedOptionValue={selectedOpt}
          feedback={feedback}
          revealFeedback={isRevealed}
          isBookmarked={bookmarkedIds.has(currentQ.id)}
          allowRetry={true}
          canRequestSolution={true}
          examMetaLabel={`${currentQ.exam_name} · ${currentQ.year}`}
          onSelectOption={(optId) => {
            setSelectedMap((prev) => ({ ...prev, [currentQ.id]: optId }));
            setRevealedIds((prev) => ({ ...prev, [currentQ.id]: true }));
          }}
          onRequestSolution={() =>
            setRevealedIds((prev) => ({ ...prev, [currentQ.id]: true }))
          }
          onToggleBookmark={() => void toggleBookmark(currentQ.id)}
          onRetry={() => {
            setSelectedMap((prev) => {
              const next = { ...prev };
              delete next[currentQ.id];
              return next;
            });
            setRevealedIds((prev) => {
              const next = { ...prev };
              delete next[currentQ.id];
              return next;
            });
          }}
        />
      </div>

      {/* Constant Pinned Bottom Navigation (Zero horizontal bars or boxes) */}
      <div className="mt-auto sticky bottom-0 bg-[#F8F9FF]/95 backdrop-blur-sm py-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          disabled={currentIndex === 0}
          className={cn(
            'inline-flex items-center gap-1.5 min-w-[115px] py-2 text-sm sm:text-base font-display font-medium transition-colors',
            currentIndex === 0
              ? 'text-[#CBD5E1] cursor-not-allowed'
              : 'text-[#5E6282] hover:text-[#171B3A] cursor-pointer'
          )}
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Previous</span>
        </button>

        {currentIndex === filteredPYQs.length - 1 ? (
          <button
            type="button"
            onClick={onExitSession}
            className="inline-flex items-center justify-end gap-2 min-w-[115px] py-2 text-sm sm:text-base font-display font-medium text-[#171B3A] hover:text-[#DF6951] transition-colors cursor-pointer"
          >
            <span>Finish</span>
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              setCurrentIndex((prev) => Math.min(filteredPYQs.length - 1, prev + 1))
            }
            className="inline-flex items-center justify-end gap-1.5 min-w-[115px] py-2 text-sm sm:text-base font-display font-medium text-[#171B3A] hover:text-[#DF6951] transition-colors cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
