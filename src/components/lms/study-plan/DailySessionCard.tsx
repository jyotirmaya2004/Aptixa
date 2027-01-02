'use client';

import React from 'react';
import Link from 'next/link';
import { Target, ArrowRight, Clock, Check } from 'lucide-react';
import { StudyPlanSession } from '@/lib/lms/types';

interface DailySessionCardProps {
  session: StudyPlanSession;
  onComplete?: (id: string) => void;
}

export function DailySessionCard({ session, onComplete }: DailySessionCardProps) {
  return (
    <div className="p-4 rounded-2xl bg-white space-y-3 transition-none">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#5F6475]">
          <Target className="w-3.5 h-3.5 text-[#DF6951]" aria-hidden="true" />
          <span>Today&apos;s Focus</span>
        </div>
        <span className="font-mono text-[10px] text-[#475569] flex items-center gap-1">
          <Clock className="w-3 h-3" aria-hidden="true" />
          {session.duration_minutes} min
        </span>
      </div>

      <div className="space-y-1">
        <h4 className="font-serif text-base text-[#0F172A] font-medium leading-snug">
          {session.node_title || 'Study Session'}
        </h4>
        <span className="font-mono text-[10px] text-[#475569] uppercase tracking-wider block">
          {session.session_type === 'learn_new'
            ? 'Learn'
            : session.session_type === 'practice'
            ? 'Practice'
            : session.session_type === 'revision'
            ? 'Revision'
            : session.session_type === 'flashcards'
            ? 'Flashcards'
            : session.session_type === 'pyq'
            ? 'PYQs'
            : 'Learn'}
        </span>
      </div>

      <div className="flex items-center justify-between pt-2">
        {onComplete && !session.is_completed && (
          <button
            type="button"
            onClick={() => onComplete(session.id)}
            className="inline-flex items-center gap-1 font-mono text-xs text-[#475569] hover:text-[#0B9E6B] transition-none cursor-pointer"
          >
            <Check className="w-3 h-3" aria-hidden="true" />
            <span>Mark Done</span>
          </button>
        )}

        {session.is_completed ? (
          <span className="font-mono text-xs text-[#0B9E6B]">Completed</span>
        ) : session.node_path ? (
          <Link
            href={`/learn/${session.node_path}`}
            className="inline-flex items-center gap-1 font-mono text-xs text-[#DF6951] hover:underline ml-auto"
          >
            <span>Start</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
