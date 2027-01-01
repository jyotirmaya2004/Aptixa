'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Bookmark, Clock, LayoutGrid } from 'lucide-react';

export interface TelemetryBarProps {
  title: string;
  answeredCount?: number;
  totalQuestions?: number;
  timeRemaining?: number;
  isPractice?: boolean;
  isMarked?: boolean;
  onToggleMark?: () => void;
  onSubmit: () => void;
  onToggleMatrix?: () => void;
  isSubmitted?: boolean;
  backHref?: string;
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function TelemetryBar({
  title,
  answeredCount = 0,
  totalQuestions = 0,
  timeRemaining,
  isPractice = false,
  isMarked = false,
  onToggleMark,
  onSubmit,
  onToggleMatrix,
  isSubmitted = false,
  backHref = '/',
}: TelemetryBarProps) {
  const isLowTime = typeof timeRemaining === 'number' && timeRemaining > 0 && timeRemaining <= 60;

  return (
    <header className="shrink-0 z-30 w-full h-16 bg-white/95 backdrop-blur-md px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-3">
      {/* Left: Home Return & Title */}
      <div className="flex items-center gap-3 min-w-0">
        <Link
          href={backHref}
          className="flex items-center gap-2 group shrink-0"
          title="Back to Home"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 hover:bg-slate-100 text-[#181E4B] transition-colors">
            <ArrowLeft size={16} aria-hidden="true" />
          </div>
          <Image
            src="/images/logo.png"
            alt="Aptixa"
            width={26}
            height={26}
            className="h-6 w-auto object-contain hidden sm:block"
          />
        </Link>
        <h1 className="font-serif text-sm sm:text-base font-bold text-[#181E4B] truncate">
          {title}
        </h1>
      </div>

      {/* Right: Progress, Timer, Mark, Navigator & Submit */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {totalQuestions > 0 && (
          <span className="hidden md:inline-flex items-center px-3 py-1 rounded-full bg-slate-100/80 text-[#5E6282] font-sans text-xs font-semibold">
            {answeredCount}/{totalQuestions} answered
          </span>
        )}

        {!isPractice && typeof timeRemaining === 'number' && (
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs font-semibold ${
              isLowTime
                ? 'bg-rose-50 text-rose-700 border border-rose-200'
                : 'bg-slate-100 text-[#181E4B]'
            }`}
            aria-label={`Time remaining ${formatTimer(timeRemaining)}`}
          >
            <Clock size={13} aria-hidden="true" />
            <span>{formatTimer(timeRemaining)}</span>
          </span>
        )}

        {onToggleMark && (
          <button
            type="button"
            onClick={onToggleMark}
            aria-pressed={isMarked}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-sans text-xs font-semibold transition-colors cursor-pointer ${
              isMarked
                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                : 'text-[#5E6282] hover:bg-slate-100 hover:text-[#181E4B]'
            }`}
            title={isMarked ? 'Remove mark for review' : 'Mark for review'}
            aria-label={isMarked ? 'Remove mark for review' : 'Mark for review'}
          >
            <Bookmark size={14} className={isMarked ? 'fill-current' : ''} aria-hidden="true" />
            <span className="hidden sm:inline">{isMarked ? 'Marked' : 'Mark'}</span>
          </button>
        )}

        {/* Matrix Button */}
        {onToggleMatrix && (
          <button
            type="button"
            onClick={onToggleMatrix}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[#181E4B] hover:bg-slate-100 font-sans text-xs font-semibold transition-colors cursor-pointer"
            title="Question Navigator"
            aria-label="Open Question Navigator"
          >
            <LayoutGrid size={15} className="text-[#DF6951]" aria-hidden="true" />
            <span className="hidden sm:inline">Questions</span>
          </button>
        )}

        {/* Submit Action */}
        {!isSubmitted ? (
          <button
            type="button"
            onClick={onSubmit}
            className="px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#181E4B] hover:bg-[#0F172A] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Submit
          </button>
        ) : (
          <span className="font-sans text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Submitted
          </span>
        )}
      </div>
    </header>
  );
}
