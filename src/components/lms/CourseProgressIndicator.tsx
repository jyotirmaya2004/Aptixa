'use client';

import React, { useState } from 'react';
import { recordLessonProgressAction, updateRevisionScheduleAction } from '@/app/learn/actions';
import { CheckCircle2 } from 'lucide-react';

interface CourseProgressIndicatorProps {
  lessonId: string;
  courseNodeId: string;
  initialStatus?: 'not_started' | 'in_progress' | 'completed';
}

export function CourseProgressIndicator({
  lessonId,
  courseNodeId,
  initialStatus = 'in_progress',
}: CourseProgressIndicatorProps) {
  const [status, setStatus] = useState(initialStatus);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleMarkComplete = async (recallQuality: number) => {
    setIsUpdating(true);
    await Promise.all([
      recordLessonProgressAction(lessonId, 900, true),
      updateRevisionScheduleAction(courseNodeId, lessonId, recallQuality),
    ]);
    setStatus('completed');
    setIsUpdating(false);
  };

  return (
    <div className="pt-8 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#858B9B]">
        <div className="flex items-center gap-2">
          <span className="uppercase tracking-widest text-[10px] text-[#A3A8B5]">Status:</span>
          <span
            className={`capitalize font-sans text-xs ${
              status === 'completed' ? 'text-[#858B9B] font-medium flex items-center gap-1.5' : 'text-[#171B3A]'
            }`}
          >
            {status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5 text-[#858B9B]" />}
            {status.replace('_', ' ')}
          </span>
        </div>

        {status !== 'completed' ? (
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-[#A3A8B5]">Rate recall to complete:</span>
            <div className="flex gap-2">
              {[
                { label: 'Fair (3)', q: 3 },
                { label: 'Good (4)', q: 4 },
                { label: 'Mastered (5)', q: 5 },
              ].map(({ label, q }) => (
                <button
                  key={q}
                  type="button"
                  disabled={isUpdating}
                  onClick={() => handleMarkComplete(q)}
                  className="font-sans text-xs text-[#858B9B] hover:text-[#DF6951] transition-none disabled:text-[#A3A8B5] cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <span className="text-[#858B9B] font-sans text-xs">
            Mastered · Spaced Revision Scheduled
          </span>
        )}
      </div>
    </div>
  );
}
