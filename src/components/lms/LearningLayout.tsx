'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TreeNodeItem } from '@/app/learn/actions';
import { TocSectionItem } from './LessonTableOfContents';

interface LearningLayoutProps {
  treeNodes?: TreeNodeItem[];
  activePath?: string;
  tocSections?: TocSectionItem[];
  durationMinutes?: number;
  difficulty?: string;
  prevTopic?: { title: string; path: string } | null;
  nextTopic?: { title: string; path: string } | null;
  children: React.ReactNode;
}

export function LearningLayout({
  prevTopic,
  nextTopic,
  children,
}: LearningLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--bg-page-alt)] text-[#0F172A]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <main className="w-full space-y-12">
          {children}

          {/* Bottom Sequential Topic Navigation */}
          {(prevTopic || nextTopic) && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-12 text-xs font-sans">
              {prevTopic ? (
                <Link
                  href={`/learn/${prevTopic.path}`}
                  className="group flex items-center gap-2 text-[#858B9B] hover:text-[#DF6951] transition-none"
                >
                  <ArrowLeft className="w-3.5 h-3.5 shrink-0 text-[#A3A8B5] group-hover:text-[#DF6951] transition-none" />
                  <div>
                    <span className="block font-mono text-[10px] text-[#A3A8B5] uppercase tracking-widest">
                      Previous
                    </span>
                    <span className="font-medium text-[#171B3A] group-hover:text-[#DF6951] transition-none">
                      {prevTopic.title}
                    </span>
                  </div>
                </Link>
              ) : (
                <span />
              )}

              {nextTopic ? (
                <Link
                  href={`/learn/${nextTopic.path}`}
                  className="group flex items-center gap-2 text-right text-[#858B9B] hover:text-[#DF6951] transition-none"
                >
                  <div>
                    <span className="block font-mono text-[10px] text-[#A3A8B5] uppercase tracking-widest">
                      Next
                    </span>
                    <span className="font-medium text-[#171B3A] group-hover:text-[#DF6951] transition-none">
                      {nextTopic.title}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#A3A8B5] group-hover:text-[#DF6951] transition-none" />
                </Link>
              ) : (
                <span />
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
