'use client';

import React from 'react';
import Link from 'next/link';
import { Layers, ArrowRight, Clock } from 'lucide-react';
import { FlashcardDeck as FlashcardDeckType } from '@/lib/lms/types';

interface FlashcardDeckProps {
  deck: FlashcardDeckType;
  dueCardsCount?: number;
}

export function FlashcardDeck({ deck, dueCardsCount = 0 }: FlashcardDeckProps) {
  return (
    <div className="border border-[#E5E7EB] bg-white p-5 flex flex-col justify-between space-y-4 hover:border-[#171B3A] transition-none">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5]">
            {deck.category || 'Curriculum Deck'}
          </span>
          {dueCardsCount > 0 ? (
            <span className="font-mono text-[10px] bg-[#FEF3C7] text-[#D97706] px-2 py-0.5 border border-[#FDE68A]">
              {dueCardsCount} Due for Review
            </span>
          ) : (
            <span className="font-mono text-[10px] text-[#059669] flex items-center gap-1">
              <Clock className="w-3 h-3" aria-hidden="true" />
              Up to Date
            </span>
          )}
        </div>

        <h3 className="font-serif text-lg text-[#171B3A] font-medium leading-snug">
          {deck.title}
        </h3>

        {deck.description && (
          <p className="font-sans text-xs text-[#858B9B] line-clamp-2 leading-relaxed">
            {deck.description}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[#F1F3F9]">
        <div className="flex items-center gap-1.5 font-mono text-xs text-[#858B9B]">
          <Layers className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
          <span>{deck.card_count} Cards</span>
        </div>

        <Link
          href={`/learn/flashcards/${deck.id}`}
          className="inline-flex items-center gap-1 font-mono text-xs text-[#DF6951] hover:underline"
        >
          <span>Start Drill</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
