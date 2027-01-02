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
    <div className="rounded-2xl bg-white p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
          <h3 className="font-serif text-lg text-[#0F172A] font-medium">
            Weekly Study Schedule
          </h3>
        </div>
        <div className="font-mono text-xs text-[#475569]">
          {completedCount}/{sessions.length} done
        </div>
      </div>

      <div className="space-y-3">
        {sessions.map((session) => (
          <div
            key={session.id}
            className={`p-4 rounded-xl flex items-center justify-between gap-4 transition-none ${
              session.is_completed
                ? 'bg-[#F8F9FF] opacity-75'
                : 'bg-[#F8F9FF]/60 hover:bg-[#E8EEFF]/50'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => onToggleComplete?.(session.id)}
                aria-pressed={session.is_completed}
                aria-label={`${session.is_completed ? 'Mark pending' : 'Mark completed'}: ${session.node_title || 'Study Session'}`}
                className={`w-5 h-5 rounded-md flex items-center justify-center cursor-pointer transition-none shrink-0 ${
                  session.is_completed
                    ? 'bg-[#0B9E6B] text-white'
                    : 'bg-white text-[#475569]'
                }`}
                title={session.is_completed ? 'Mark pending' : 'Mark completed'}
              >
                {session.is_completed && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
              </button>

              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#5F6475]">
                    {session.scheduled_date}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white text-[#475569] inline-flex items-center gap-1">
                    {getSessionIcon(session.session_type)}
                    <span>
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
                  </span>
                </div>
                <p
                  className={`font-serif text-sm truncate ${
                    session.is_completed ? 'line-through text-[#475569]' : 'text-[#0F172A]'
                  }`}
                >
                  {session.node_title || 'Study Session'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-[11px] text-[#5F6475] hidden sm:inline flex items-center gap-1">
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
