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
    <div className="p-4 border border-[#E5E7EB] bg-white space-y-3 hover:border-[#171B3A] transition-none">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5]">
          <Target className="w-3.5 h-3.5 text-[#DF6951]" aria-hidden="true" />
          <span>Priority Mission</span>
        </div>
        <span className="font-mono text-[10px] text-[#858B9B] flex items-center gap-1">
          <Clock className="w-3 h-3" aria-hidden="true" />
          {session.duration_minutes} min
        </span>
      </div>

      <div className="space-y-1">
        <h4 className="font-serif text-base text-[#171B3A] font-medium leading-snug">
          {session.node_title || 'Core Topic Session'}
        </h4>
        <span className="font-mono text-[10px] text-[#858B9B] uppercase tracking-wider block">
          Format: {session.session_type.replace('_', ' ')}
        </span>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-[#F1F3F9]">
        {onComplete && !session.is_completed && (
          <button
            type="button"
            onClick={() => onComplete(session.id)}
            className="inline-flex items-center gap-1 font-mono text-xs text-[#858B9B] hover:text-[#059669] transition-none cursor-pointer"
          >
            <Check className="w-3 h-3" aria-hidden="true" />
            <span>Mark Done</span>
          </button>
        )}

        {session.is_completed ? (
          <span className="font-mono text-xs text-[#059669]">Fulfilled</span>
        ) : session.node_path ? (
          <Link
            href={`/learn/${session.node_path}`}
            className="inline-flex items-center gap-1 font-mono text-xs text-[#DF6951] hover:underline ml-auto"
          >
            <span>Launch Module</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
