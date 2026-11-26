'use client';

import React, { useState } from 'react';
import { Clock, BarChart2, Target, ChevronDown } from 'lucide-react';
import { CourseBreadcrumb, BreadcrumbItem } from './CourseBreadcrumb';

interface LessonHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  description: string | null;
  difficulty?: string;
  durationMinutes?: number;
  learningObjectives?: string[];
  progressPercent?: number;
}

export function LessonHeader({
  breadcrumbs,
  title,
  description,
  difficulty = 'Standard',
  durationMinutes = 20,
  learningObjectives = [],
  progressPercent = 0,
}: LessonHeaderProps) {
  const [showObjectives, setShowObjectives] = useState(false);

  return (
    <header className="space-y-4 pb-4">
      {/* Breadcrumb Navigation */}
      <CourseBreadcrumb items={breadcrumbs} />

      {/* Chapter Title & Meta Header */}
      <div className="space-y-3 pt-1">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#171B3A] tracking-tight font-normal leading-tight">
          {title}
        </h1>

        {description && (
          <p className="font-sans text-base sm:text-lg text-[#595E70] max-w-3xl leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {/* Metadata & Progress Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs sm:text-sm font-sans text-[#858B9B]">
        <div className="flex flex-wrap items-center gap-4">
          {/* Estimated Time */}
          <div className="flex items-center gap-1.5 text-[#171B3A]">
            <Clock className="w-4 h-4 text-[#858B9B]" aria-hidden="true" />
            <span>~{durationMinutes} min read</span>
          </div>

          {/* Difficulty Level */}
          <div className="flex items-center gap-1.5">
            <BarChart2 className="w-4 h-4 text-[#858B9B]" aria-hidden="true" />
            <span className="capitalize text-[#171B3A] font-medium">{difficulty} Level</span>
          </div>

          {/* Learning Objectives Toggle */}
          {learningObjectives.length > 0 && (
            <button
              type="button"
              onClick={() => setShowObjectives(!showObjectives)}
              className="flex items-center gap-1 text-[#DF6951] font-medium hover:underline transition-none cursor-pointer"
            >
              <Target className="w-4 h-4" aria-hidden="true" />
              <span>{learningObjectives.length} Key Objectives</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-none ${showObjectives ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          )}
        </div>

        {/* Lesson Progress Indicator */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="w-28 sm:w-36 h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#171B3A] transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
            />
          </div>
          <span className="font-mono text-xs text-[#171B3A] font-medium shrink-0">
            {Math.round(progressPercent)}% completed
          </span>
        </div>
      </div>

      {/* Expandable Learning Objectives List — Clean, Unboxed */}
      {showObjectives && learningObjectives.length > 0 && (
        <div className="py-3 space-y-2 transition-none">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#171B3A] font-semibold">
            <Target className="w-4 h-4 text-[#DF6951]" aria-hidden="true" />
            <span>Learning Milestones</span>
          </div>
          <ul className="space-y-1.5 list-disc list-inside text-sm text-[#33384B] font-sans leading-relaxed">
            {learningObjectives.map((obj, idx) => (
              <li key={idx} className="pl-1">
                {obj}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
