'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';

export interface TocSectionItem {
  id: string;
  title: string;
  sectionType: string;
}

interface LessonTableOfContentsProps {
  sections: TocSectionItem[];
  durationMinutes?: number;
  difficulty?: string;
  prevTopic?: { title: string; path: string } | null;
  nextTopic?: { title: string; path: string } | null;
}

export function LessonTableOfContents({
  sections,
  durationMinutes,
  difficulty,
  prevTopic,
  nextTopic,
}: LessonTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (!sections || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      {
        rootMargin: '0px 0px -60% 0px',
        threshold: 0.1,
      }
    );

    for (const sec of sections) {
      const el = document.getElementById(`section-${sec.id}`);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sections]);

  const handleScrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(`section-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(`section-${id}`);
    }
  };

  return (
    <div className="space-y-8 text-xs font-sans">
      {/* Lesson Meta Summary */}
      {(durationMinutes || difficulty) && (
        <div className="space-y-1.5 pb-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A3A8B5] block">
            Lesson Blueprint
          </span>
          <div className="flex flex-col gap-1 text-[#858B9B]">
            {durationMinutes && (
              <span className="font-mono text-[11px]">Duration: ~{durationMinutes} min</span>
            )}
            {difficulty && (
              <span className="font-mono text-[11px] capitalize">Pacing: {difficulty} tier</span>
            )}
          </div>
        </div>
      )}

      {/* On This Page Table of Contents */}
      {sections.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#A3A8B5]">
            <BookOpen className="w-3 h-3 text-[#A3A8B5]" />
            <span>On This Page</span>
          </div>
          <nav className="space-y-1.5 pl-1">
            {sections.map((sec) => {
              const isCurrent = activeId === `section-${sec.id}`;
              const cleanTitle = sec.title || sec.sectionType.replace(/_/g, ' ');

              return (
                <a
                  key={sec.id}
                  href={`#section-${sec.id}`}
                  onClick={(e) => handleScrollTo(e, sec.id)}
                  className={`block truncate transition-none ${
                    isCurrent
                      ? 'text-[#DF6951] font-semibold'
                      : 'text-[#858B9B] hover:text-[#171B3A]'
                  }`}
                  title={cleanTitle}
                >
                  {cleanTitle}
                </a>
              );
            })}
          </nav>
        </div>
      )}

      {/* Sequential Topic Stepper Navigation */}
      {(prevTopic || nextTopic) && (
        <div className="space-y-2 pt-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A3A8B5] block">
            Navigation
          </span>
          <div className="space-y-2">
            {prevTopic && (
              <Link
                href={`/learn/${prevTopic.path}`}
                className="group flex items-center gap-1.5 text-[#858B9B] hover:text-[#DF6951] transition-none"
              >
                <ArrowLeft className="w-3 h-3 shrink-0 text-[#A3A8B5] group-hover:text-[#DF6951] transition-none" />
                <span className="truncate">{prevTopic.title}</span>
              </Link>
            )}
            {nextTopic && (
              <Link
                href={`/learn/${nextTopic.path}`}
                className="group flex items-center gap-1.5 text-[#858B9B] hover:text-[#DF6951] transition-none"
              >
                <span className="truncate">{nextTopic.title}</span>
                <ArrowRight className="w-3 h-3 shrink-0 text-[#A3A8B5] group-hover:text-[#DF6951] transition-none" />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
