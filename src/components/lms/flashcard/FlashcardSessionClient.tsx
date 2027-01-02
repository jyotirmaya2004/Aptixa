'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, RotateCw, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';
import { FlashcardDeck, FlashcardItem } from '@/lib/lms/types';
import { updateFlashcardSM2Action } from '@/app/learn/actions';

interface FlashcardSessionClientProps {
  deck: FlashcardDeck;
  items: FlashcardItem[];
}

export function FlashcardSessionClient({ deck, items }: FlashcardSessionClientProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const activeCard = items[currentIndex];

  const handleRate = React.useCallback(
    (quality: number) => {
      if (activeCard) {
        void updateFlashcardSM2Action(activeCard.id, quality);
      }
      setReviewedCount((r) => r + 1);
      setIsFlipped(false);
      setShowHint(false);

      if (currentIndex + 1 < items.length) {
        setCurrentIndex((i) => i + 1);
      } else {
        setIsComplete(true);
      }
    },
    [activeCard, currentIndex, items.length]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['BUTTON', 'A', 'INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (isFlipped && ['1', '2', '3', '4'].includes(e.key)) {
        handleRate(parseInt(e.key, 10));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFlipped, handleRate]);

  const handleRestart = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setReviewedCount(0);
    setIsComplete(false);
  };

  if (items.length === 0 || !activeCard) {
    return (
      <div className="p-12 text-center rounded-2xl bg-white space-y-4">
        <p className="font-serif text-lg text-[#0F172A]">This deck has no active cards yet.</p>
        <Link
          href="/learn/flashcards"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#DF6951] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Flashcards</span>
        </Link>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="p-12 rounded-2xl bg-white text-center space-y-6 max-w-lg mx-auto">
        <div className="w-12 h-12 rounded-full bg-[#ECFDF5] mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6 text-[#0B9E6B]" aria-hidden="true" />
        </div>

        <div className="space-y-1">
          <h2 className="font-serif text-2xl text-[#0F172A] font-medium">
            Deck Complete
          </h2>
          <p className="font-sans text-xs text-[#475569]">
            Reviewed {reviewedCount} flashcards in {deck.title}. We&apos;ve scheduled your next review based on how well you knew each card.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#1E3A8A] transition-none cursor-pointer inline-flex items-center justify-center gap-1.5"
          >
            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Review Again</span>
          </button>
          <Link
            href="/learn/flashcards"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#F8F9FF] text-xs font-mono uppercase tracking-wider text-[#475569] hover:text-[#0F172A] transition-none text-center"
          >
            All Decks
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/learn/flashcards"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#858B9B] hover:text-[#171B3A] transition-none"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Decks</span>
        </Link>
        <span className="font-mono text-xs text-[#A3A8B5]">
          Card {currentIndex + 1} of {items.length}
        </span>
      </div>

      {/* Flip Card Workspace */}
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? 'Showing answer. Press Enter or Space to flip back to question.'
            : 'Showing question. Press Enter or Space to reveal answer.'
        }
        onClick={() => setIsFlipped(!isFlipped)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsFlipped((f) => !f);
          }
        }}
        className="min-h-[280px] sm:min-h-[320px] p-8 rounded-2xl bg-white cursor-pointer relative flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A880] transition-none select-none"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#5F6475]">
            {isFlipped ? 'Answer' : 'Question'}
          </span>
          <span className="font-mono text-[10px] text-[#5F6475]">
            Press Space to Flip
          </span>
        </div>

        <div className="py-6 space-y-3">
          <p className="font-serif text-xl sm:text-2xl text-[#0F172A] text-center leading-relaxed">
            {isFlipped ? activeCard.back_text : activeCard.front_text}
          </p>

          {isFlipped && activeCard.trick && (
            <div className="p-3 rounded-xl bg-[#F8F9FF] flex items-start gap-2 text-left">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A880] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs">
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#1E3A8A] block font-semibold">
                  Memory Trick
                </span>
                <p className="font-sans text-[#0F172A]">{activeCard.trick}</p>
              </div>
            </div>
          )}

          {!isFlipped && showHint && activeCard.hint && (
            <div className="p-3 rounded-xl bg-[#FEF3C7] flex items-start gap-2 text-left">
              <Lightbulb className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-sans text-xs text-[#92400E]">
                Hint: {activeCard.hint}
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-[#475569]">
          {!isFlipped && activeCard.hint && !showHint ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowHint(true);
              }}
              className="font-mono text-[10px] text-[#D97706] hover:underline"
            >
              Show Hint
            </button>
          ) : (
            <span />
          )}
          <span className="font-mono text-[10px] text-[#5F6475]">
            Click card to flip
          </span>
        </div>
      </div>

      {/* SM-2 Recall Feedback Bar */}
      {isFlipped ? (
        <div className="space-y-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#475569] block text-center">
            How well did you know this?
          </span>
          <div className="grid grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => handleRate(1)}
              className="p-2.5 rounded-xl bg-white hover:bg-[#FEF2F2] text-center transition-none cursor-pointer"
            >
              <span className="font-mono text-xs font-semibold text-[#BA1A1A] block">
                Again (1)
              </span>
              <span className="font-mono text-[9px] text-[#475569]">Forgot</span>
            </button>
            <button
              type="button"
              onClick={() => handleRate(2)}
              className="p-2.5 rounded-xl bg-white hover:bg-[#FFFBEB] text-center transition-none cursor-pointer"
            >
              <span className="font-mono text-xs font-semibold text-[#D97706] block">
                Hard (2)
              </span>
              <span className="font-mono text-[9px] text-[#475569]">Took effort</span>
            </button>
            <button
              type="button"
              onClick={() => handleRate(3)}
              className="p-2.5 rounded-xl bg-white hover:bg-[#E8EEFF] text-center transition-none cursor-pointer"
            >
              <span className="font-mono text-xs font-semibold text-[#1E3A8A] block">
                Good (3)
              </span>
              <span className="font-mono text-[9px] text-[#475569]">Remembered</span>
            </button>
            <button
              type="button"
              onClick={() => handleRate(4)}
              className="p-2.5 rounded-xl bg-white hover:bg-[#ECFDF5] text-center transition-none cursor-pointer"
            >
              <span className="font-mono text-xs font-semibold text-[#0B9E6B] block">
                Easy (4)
              </span>
              <span className="font-mono text-[9px] text-[#475569]">Knew it right away</span>
            </button>
          </div>
        </div>
      ) : (
        <p className="text-center font-mono text-[11px] text-[#5F6475]">
          Press Space or tap the card to see the answer
        </p>
      )}
    </div>
  );
}
