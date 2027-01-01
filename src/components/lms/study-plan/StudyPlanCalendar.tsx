'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, CheckCircle2, Clock, BookOpen, Brain, RefreshCw, Layers } from 'lucide-react';
import { StudyPlanSession, StudySessionType } from '@/lib/lms/types';

interface StudyPlanCalendarProps {
  sessions: StudyPlanSession[];
  onToggleComplete?: (sessionId: string) => void;
}

export function StudyPlanCalendar({ sessions, onToggleComplete }: StudyPlanCalendarProps) {
  const getSessionIcon = (type: StudySessionType) => {
    switch (type) {
      case 'learn_new':
        return <BookOpen className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />;
      case 'practice':
        return <Brain className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />;
      case 'revision':
        return <RefreshCw className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />;
      case 'flashcard':
        return <Layers className="w-3.5 h-3.5 text-[#7C3AED]" aria-hidden="true" />;
      case 'pyq':
        return <CheckCircle2 className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />;
    }
  };

  const completedCount = sessions.filter((s) => s.is_completed).length;

  return (
    <div className="border border-[#E5E7EB] bg-white p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
          <h3 className="font-serif text-lg text-[#171B3A] font-medium">
            Weekly Study Schedule
          </h3>
        </div>
        <div className="font-mono text-xs text-[#858B9B]">
          {completedCount} of {sessions.length} Sessions Completed
        </div>
      </div>

      <div className="space-y-3">
        {sessions.map((session) => (
          <div
            key={session.id}
            className={`p-4 border flex items-center justify-between gap-4 transition-none ${
              session.is_completed
                ? 'bg-[#F9FAFB] border-[#E5E7EB] opacity-75'
                : 'bg-white border-[#E5E7EB] hover:border-[#171B3A]'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => onToggleComplete?.(session.id)}
                aria-pressed={session.is_completed}
                aria-label={`${session.is_completed ? 'Mark pending' : 'Mark completed'}: ${session.node_title || 'Study Session'}`}
                className={`w-5 h-5 rounded-none border flex items-center justify-center cursor-pointer transition-none shrink-0 ${
                  session.is_completed
                    ? 'border-[#059669] bg-[#059669] text-white'
                    : 'border-[#CBD5E1] bg-white hover:border-[#171B3A]'
                }`}
                title={session.is_completed ? 'Mark pending' : 'Mark completed'}
              >
                {session.is_completed && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
              </button>

              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5]">
                    {session.scheduled_date}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.2 border border-[#E5E7EB] text-[#858B9B] inline-flex items-center gap-1">
                    {getSessionIcon(session.session_type)}
                    <span>{session.session_type.replace('_', ' ')}</span>
                  </span>
                </div>
                <p
                  className={`font-serif text-sm truncate ${
                    session.is_completed ? 'line-through text-[#858B9B]' : 'text-[#171B3A]'
                  }`}
                >
                  {session.node_title || 'Study Session'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-[11px] text-[#A3A8B5] hidden sm:inline flex items-center gap-1">
                <Clock className="w-3 h-3" aria-hidden="true" />
                {session.duration_minutes}m
              </span>
              {session.node_path && (
                <Link
                  href={`/learn/${session.node_path}`}
                  className="font-mono text-xs text-[#DF6951] hover:underline"
                >
                  Open
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
