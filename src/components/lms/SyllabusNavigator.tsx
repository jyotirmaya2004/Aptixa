'use client';

import React from 'react';
import Link from 'next/link';
import {
  FileText,
  FolderOpen,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { CourseNode, Lesson, MemoryMap, ScenarioExample } from '@/lib/lms/types';
import { PYQItem } from './practice/PYQPracticePanel';
import { PracticeQuestionItem } from './practice/LessonPracticeEngine';
import { BreadcrumbItem } from './CourseBreadcrumb';
import type { FallbackUnitContent } from './InteractiveLessonTemplate';
import { sanitizeTitle } from '@/lib/lms/exam-taxonomy';

interface SyllabusNavigatorProps {
  childNodes: CourseNode[];
  parentTitle: string;
  parentPath: string;
  parentType: string;
  courseNode?: CourseNode;
  activeLesson?: Lesson | null;
  memoryMap?: MemoryMap | null;
  scenarios?: ScenarioExample[];
  pyqs?: PYQItem[];
  practiceQuestions?: PracticeQuestionItem[];
  breadcrumbs?: BreadcrumbItem[];
  fallbackDeliveryContent?: FallbackUnitContent | null;
  nextTopic?: { title: string; path: string } | null;
  prevTopic?: { title: string; path: string } | null;
}

export function SyllabusNavigator({
  childNodes,
  parentTitle,
  parentPath,
  parentType,
  breadcrumbs = [],
}: SyllabusNavigatorProps) {
  const cleanParentTitle = sanitizeTitle(parentTitle);

  // Check if this is a leaf topic whose children are internal delivery units
  const isLeafTopic =
    childNodes.length > 0 && childNodes.every((c) => c.node_type === 'unit');

  // Determine if this is a chapter node where topics are listed
  const isTopicListing =
    parentType === 'chapter' ||
    isLeafTopic ||
    (childNodes.length > 0 && childNodes.some((c) => c.node_type === 'unit'));

  return (
      <div className="space-y-8 pt-2">
        {/* Clickable Breadcrumb Hierarchy (Drilldown trace) - Sanitized, Zero Boxes, Zero Lines */}
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-sans text-[#858B9B] flex-wrap">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              const crumbLabel = sanitizeTitle(crumb.title);
              return (
                <React.Fragment key={crumb.href}>
                  {idx > 0 && (
                    <ChevronRight className="w-3.5 h-3.5 text-[#A3A8B5] shrink-0" aria-hidden="true" />
                  )}
                  {isLast ? (
                    <span className="font-medium text-[#171B3A]">{crumbLabel}</span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="hover:text-[#DF6951] transition-colors"
                    >
                      {crumbLabel}
                    </Link>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        )}

        {/* Editorial Chapter / Directory Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-1">
          <h1 className="font-serif text-3xl sm:text-5xl text-[#171B3A] font-normal tracking-tight">
            {cleanParentTitle}
          </h1>
          {parentType === 'chapter' && !isLeafTopic && (
            <Link
              href={`/learn/${parentPath}/session`}
              className="inline-flex items-center gap-2 py-1.5 text-sm font-sans font-medium text-[#DF6951] hover:text-[#171B3A] transition-colors cursor-pointer"
            >
              <span>Study Full Chapter</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Curricular Items Listing — Formal Row-by-Row Representation */}
        {isLeafTopic ? (
          <div className="pt-2">
            <Link
              href={`/learn/${parentPath}/session`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#171B3A] text-white hover:bg-[#DF6951] text-sm font-sans font-medium transition-colors"
            >
              <span>Start Studying</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        ) : childNodes.length > 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
            {childNodes.map((node, idx) => {
              const cleanTitle = sanitizeTitle(node.title);
              const href = isTopicListing ? `/learn/${node.path}/session` : `/learn/${node.path}`;
              const actionLabel = isTopicListing ? 'Study' : 'Open';
              const RowIcon = isTopicListing ? FileText : FolderOpen;

              return (
                <Link
                  key={node.id}
                  href={href}
                  className="group px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#F8F9FF] transition-colors cursor-pointer select-none"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono text-xs font-semibold text-[#858B9B] group-hover:text-[#DF6951] w-6 shrink-0 transition-colors">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <RowIcon
                      className="w-4 h-4 text-[#858B9B] group-hover:text-[#DF6951] shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h3 className="font-serif text-base sm:text-lg text-[#171B3A] group-hover:text-[#DF6951] font-medium leading-snug truncate transition-colors">
                        {cleanTitle}
                      </h3>
                      {node.description && (
                        <p className="font-sans text-xs text-[#858B9B] truncate mt-0.5">
                          {node.description}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-sans text-[#171B3A] group-hover:text-[#DF6951] font-medium shrink-0 transition-colors">
                    <span>{actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="py-12 text-center text-sm font-sans text-[#858B9B]">
            No matching items found.
          </div>
        )}
      </div>
  );
}
