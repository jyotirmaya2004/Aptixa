'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { StudyPlanSession } from '@/lib/lms/types';
import { DailySessionCard } from './DailySessionCard';
import { StudyPlanCalendar } from './StudyPlanCalendar';
import { toggleStudySessionCompleteAction } from '@/app/learn/actions';

interface StudyPlanClientProps {
  initialSessions: StudyPlanSession[];
  startDate: string;
}

const STORAGE_KEY = 'aptixa_study_plan_completed';

export function StudyPlanClient({ initialSessions, startDate }: StudyPlanClientProps) {
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setCompletedMap(JSON.parse(raw) as Record<string, boolean>);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const sessions = useMemo(
    () =>
      initialSessions.map((s) => ({
        ...s,
        is_completed: completedMap[s.id] ?? s.is_completed,
      })),
    [initialSessions, completedMap]
  );

  const handleToggleComplete = (sessionId: string) => {
    const current = sessions.find((s) => s.id === sessionId);
    const nextCompleted = !(current?.is_completed ?? false);

    setCompletedMap((prev) => {
      const next = { ...prev, [sessionId]: nextCompleted };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });

    void toggleStudySessionCompleteAction(sessionId, nextCompleted).catch(() => {});
  };

  const todaySession =
    sessions.find((s) => s.scheduled_date >= startDate && !s.is_completed) || sessions[0];

  return (
    <>
      {todaySession && (
        <div className="space-y-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A3A8B5] block">
            Today&apos;s Goal
          </span>
          <DailySessionCard session={todaySession} onComplete={handleToggleComplete} />
        </div>
      )}

      <StudyPlanCalendar sessions={sessions.slice(0, 7)} onToggleComplete={handleToggleComplete} />
    </>
  );
}
