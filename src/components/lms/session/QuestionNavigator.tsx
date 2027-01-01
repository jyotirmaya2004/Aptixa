'use client';

import React, { useState, useEffect, useRef } from 'react';
import { LayoutGrid, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export type QuestionNavState =
  | 'current'
  | 'answered'
  | 'correct'
  | 'incorrect'
  | 'marked'
  | 'unanswered'
  | 'pending';

export interface QuestionNavItem {
  id: string;
  index: number;
  state: QuestionNavState;
}

interface QuestionNavigatorProps {
  items: QuestionNavItem[];
  currentIndex: number;
  onSelect: (index: number) => void;
  showReviewLegend?: boolean;
  label?: string;
}

function getButtonClasses(state: QuestionNavState, isCurrent: boolean): string {
  if (isCurrent) {
    return 'bg-[#171B3A] text-white font-bold';
  }
  switch (state) {
    case 'correct':
      return 'bg-[#059669] text-white font-semibold';
    case 'incorrect':
      return 'bg-[#DC2626] text-white font-semibold';
    case 'marked':
      return 'bg-[#FEF3C7] text-[#92400E] font-semibold';
    case 'answered':
      return 'bg-[#1E3A8A] text-white font-semibold';
    case 'unanswered':
      return 'bg-[#E5E7EB]/80 text-[#474D5E] hover:bg-[#D1D5DB]';
    case 'pending':
    default:
      return 'bg-[#F0F2F6] text-[#474D5E] hover:bg-[#E2E5EC]';
  }
}

export function QuestionNavigator({
  items,
  currentIndex,
  onSelect,
  showReviewLegend = false,
  label = 'Question Navigator',
}: QuestionNavigatorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [isOpen]);

  if (items.length === 0) return null;

  const answeredCount = items.filter((i) =>
    ['answered', 'correct', 'incorrect'].includes(i.state)
  ).length;
  const markedCount = items.filter((i) => i.state === 'marked').length;

  return (
    <div ref={containerRef} className="relative flex flex-col items-end">
      {/* Icon-only collapsed trigger with zero text labels, borders, or boxes */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close question list' : `Open question list (${items.length} questions)`}
        title={isOpen ? 'Close list' : 'Question list'}
        className="p-2 rounded-lg text-[#5E6282] hover:text-[#171B3A] hover:bg-[#EEF1F8]/70 transition-colors cursor-pointer"
      >
        {isOpen ? (
          <X className="w-4 h-4 text-[#DF6951]" aria-hidden="true" />
        ) : (
          <LayoutGrid className="w-4 h-4" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-10 z-30 w-[min(92vw,34rem)] p-4 rounded-2xl bg-[#F3F5FC] space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#5E6282]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#171B3A]" aria-hidden="true" />
              Current
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#1E3A8A]" aria-hidden="true" />
              Answered ({answeredCount})
            </span>
            {showReviewLegend && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#FEF3C7]" aria-hidden="true" />
                Review ({markedCount})
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#E2E5EC]" aria-hidden="true" />
              Pending
            </span>
          </div>

          <div
            className="grid grid-cols-7 sm:grid-cols-10 gap-1.5 max-h-56 overflow-y-auto py-1"
            role="navigation"
            aria-label={label}
          >
            {items.map((item) => {
              const isCurrent = item.index === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelect(item.index);
                    setIsOpen(false);
                  }}
                  aria-label={`Question ${item.index + 1}, ${item.state}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={cn(
                    'h-8 w-full rounded-md font-mono text-xs flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#171B3A]',
                    getButtonClasses(item.state, isCurrent)
                  )}
                >
                  {item.index + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
