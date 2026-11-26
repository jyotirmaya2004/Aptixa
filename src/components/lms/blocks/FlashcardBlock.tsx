'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Layers, BookmarkPlus, ArrowRight, Check } from 'lucide-react';
import { FlashcardBlockPayload } from '@/lib/lms/types';

interface FlashcardBlockProps {
  title?: string | null;
  payload: Record<string, unknown>;
}

export function FlashcardBlock({ title, payload }: FlashcardBlockProps) {
  const [isSaved, setIsSaved] = useState(false);

  const data: FlashcardBlockPayload = {
    deck_id: typeof payload.deck_id === 'string' ? payload.deck_id : undefined,
    deck_title: typeof payload.deck_title === 'string' ? payload.deck_title : (title || 'Concept Mastery Deck'),
    cards: Array.isArray(payload.cards)
      ? (payload.cards as FlashcardBlockPayload['cards'])
      : [
          {
            front: 'What is the primary governing equation for this concept?',
            back: 'Refer to the standard formulation provided in the formulas section.',
            hint: 'Review compounding intervals or primary operators.',
          },
        ],
  };

  const handleSaveDeck = () => {
    setIsSaved(true);
  };

  return (
    <div className="border border-[#E5E7EB] bg-[#F8F9FF] p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#1E3A8A] font-medium">
            Spaced Repetition Deck
          </span>
          <span className="font-mono text-[10px] text-[#858B9B]">
            ({data.cards.length} cards)
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSaveDeck}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#858B9B] hover:text-[#171B3A] transition-none cursor-pointer"
          >
            {isSaved ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                <span className="text-[#065F46]">Added to Revision Queue</span>
              </>
            ) : (
              <>
                <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Save to My Decks</span>
              </>
            )}
          </button>

          {data.deck_id ? (
            <Link
              href={`/learn/flashcards/${data.deck_id}`}
              className="inline-flex items-center gap-1 font-mono text-xs text-[#DF6951] hover:underline"
            >
              <span>Practice Deck</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <Link
              href="/learn/flashcards"
              className="inline-flex items-center gap-1 font-mono text-xs text-[#DF6951] hover:underline"
            >
              <span>View Decks</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
        {data.cards.slice(0, 2).map((card, idx) => (
          <div
            key={idx}
            className="p-3.5 bg-white border border-[#E5E7EB] space-y-2 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5]">
                Card {idx + 1}
              </span>
              {card.hint && (
                <span className="font-mono text-[10px] text-[#C5A880]">
                  Cue Included
                </span>
              )}
            </div>
            <p className="font-serif text-sm text-[#171B3A] leading-snug">
              {card.front}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
