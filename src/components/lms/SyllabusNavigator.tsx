'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  ChevronRight,
  FileText,
  ArrowRight,
} from 'lucide-react';
import { resolveSubjectVectorKey } from '@/lib/landing/assets';
import { VectorArtwork } from '@/components/landing/VectorArtwork';
import { CourseNode, Lesson, MemoryMap, ScenarioExample } from '@/lib/lms/types';
import { PYQItem } from './practice/PYQPracticePanel';
import { PracticeQuestionItem } from './practice/LessonPracticeEngine';
import { BreadcrumbItem } from './CourseBreadcrumb';
import { ImmersiveLearningSession } from './session/ImmersiveLearningSession';
import type { FallbackUnitContent } from './InteractiveLessonTemplate';
import { sanitizeTitle } from '@/lib/lms/exam-taxonomy';
import { resolveTagsForCourseNode, balanceQuestionsByTag } from '@/lib/question-bank/tags';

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
  courseNode,
  activeLesson,
  memoryMap,
  scenarios = [],
  pyqs = [],
  practiceQuestions = [],
  breadcrumbs = [],
  fallbackDeliveryContent,
}: SyllabusNavigatorProps) {
  const [query, setQuery] = useState('');
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [activeSessionTopic, setActiveSessionTopic] = useState<{
    title: string;
    path: string;
    node: CourseNode;
  } | null>(null);
  const [sessionInitialMode, setSessionInitialMode] = useState<
    'lesson' | 'task' | 'questions' | 'pyq'
  >('lesson');

  const cleanParentTitle = sanitizeTitle(parentTitle);

  // Check if this is a leaf topic whose children are internal delivery units
  const isLeafTopic =
    childNodes.length > 0 && childNodes.every((c) => c.node_type === 'unit');

  // Determine if this is a chapter node where topics are listed
  const isTopicListing =
    parentType === 'chapter' ||
    isLeafTopic ||
    (childNodes.length > 0 && childNodes.some((c) => c.node_type === 'unit'));

  // Enter browser full screen synchronously during user click gesture
  const enterBrowserFullscreen = () => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    };
    try {
      if (root.requestFullscreen) {
        void root.requestFullscreen().catch(() => {});
      } else if (root.webkitRequestFullscreen) {
        void root.webkitRequestFullscreen().catch(() => {});
      }
    } catch {
      // Fallback handled by ImmersiveLearningSession Full-Screen Gate
    }
  };

  // Lock body scroll and mark fullscreen session active when full screen mode is active
  useEffect(() => {
    if (isFullScreen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      document.body.classList.add('fullscreen-session-active');
      document.body.setAttribute('data-fullscreen-session', 'true');
      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.classList.remove('fullscreen-session-active');
        document.body.removeAttribute('data-fullscreen-session');
      };
    }
  }, [isFullScreen]);

  // Filter primary nodes by search query
  const filteredNodes = useMemo(() => {
    if (!query.trim()) return childNodes;
    const q = query.toLowerCase();
    return childNodes.filter((child) => {
      return (
        child.title.toLowerCase().includes(q) ||
        child.slug.toLowerCase().includes(q) ||
        (child.description && child.description.toLowerCase().includes(q))
      );
    });
  }, [childNodes, query]);

  // Fallback default course node
  const resolvedCourseNode: CourseNode = courseNode || {
    id: 'node-' + parentPath,
    course_id: null,
    parent_id: null,
    course_branch: parentPath.split('/')[0] || 'Curriculum',
    serial_number: '01',
    slug: parentPath.split('/').pop() || 'chapter',
    title: parentTitle,
    node_type: 'chapter',
    depth: 3,
    path: parentPath,
    description: 'Comprehensive curriculum chapter.',
    difficulty: 'medium',
    display_order: 1,
    is_published: true,
  };

  return (
    <>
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

        {/* Clean Search Input - Zero Underline Borders, Zero Boxes */}
        {!isLeafTopic && childNodes.length > 5 && (
          <div className="relative max-w-xl pb-1">
            <Search className="absolute left-0 top-2 w-4 h-4 text-[#A3A8B5] pointer-events-none" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search items in ${cleanParentTitle}...`}
              className="w-full pl-6 pr-4 py-1.5 text-sm font-sans bg-transparent text-[#171B3A] placeholder-[#858B9B] border-0 focus:outline-none transition-none"
            />
          </div>
        )}

        {/* Curricular Items Listing — Zero Horizontal Lines, Zero Boxes */}
        {isLeafTopic ? (
          // Leaf Topic View: 5 Integrated Modes Direct Access (No 14-Step Clutter)
          <div className="space-y-6 pt-2">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#858B9B] block">
                Integrated Learning Modes Available in Full-Screen Session
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  { mode: 'lesson', label: '1. Lesson Mode', desc: 'Visual Storytelling & Invariant Relations' },
                  { mode: 'task', label: '2. Task Mode', desc: 'Interactive Relational Application & Ordering' },
                  { mode: 'questions', label: '3. Questions Mode', desc: 'Diagnostic MCQs (Practice & Timed Test)' },
                  { mode: 'pyq', label: '4. PYQ Mode', desc: 'Official Commission Examination Archives' },
                ].map((item) => (
                  <div
                    key={item.mode}
                    onClick={() => {
                      enterBrowserFullscreen();
                      setSessionInitialMode(item.mode as 'lesson' | 'task' | 'questions' | 'pyq');
                      setIsFullScreen(true);
                    }}
                    className="p-4 bg-white hover:bg-[#F8F9FF] rounded-xl transition-colors cursor-pointer space-y-1 select-none border border-transparent hover:border-[#E2E5EC]"
                  >
                    <span className="font-serif text-base text-[#171B3A] font-medium block">
                      {item.label}
                    </span>
                    <span className="font-sans text-xs text-[#858B9B] block">
                      {item.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : filteredNodes.length > 0 ? (
          <div className="space-y-2">
            {isTopicListing ? (
              // Case 1: Chapter Topics List — Direct Link to Dedicated Immersive Study Session
              <div className="space-y-3 pt-1">
                {filteredNodes.map((topic) => (
                  <Link
                    key={topic.id}
                    href={`/learn/${topic.path}/session`}
                    className="group py-3 px-0 flex items-center justify-between cursor-pointer transition-none select-none block"
                  >
                    <div className="flex items-center gap-3.5 truncate">
                      <FileText className="w-4 h-4 text-[#858B9B] group-hover:text-[#DF6951] shrink-0 transition-colors" aria-hidden="true" />
                      <div className="truncate">
                        <h3 className="font-serif text-lg sm:text-xl text-[#171B3A] group-hover:text-[#DF6951] font-medium leading-snug truncate transition-colors">
                          {sanitizeTitle(topic.title)}
                        </h3>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-sans text-[#171B3A] group-hover:text-[#DF6951] font-medium shrink-0 transition-colors ml-4">
                      <span>Study</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              // Case 2: Subfolder Directory (Disciplines, Subjects, Chapters) — 3-Column Open Card Grid matching /learn
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 items-start pt-2">
                {filteredNodes.map((child, idx) => {
                  const cleanChildTitle = sanitizeTitle(child.title);
                  const vectorKey = resolveSubjectVectorKey(child.slug, idx);

                  return (
                    <Link
                      key={child.id}
                      href={`/learn/${child.path}`}
                      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-2xl"
                    >
                      <div className="aspect-[4/3] w-full">
                        <VectorArtwork
                          name={vectorKey}
                          label={`${cleanChildTitle} educational illustration`}
                        />
                      </div>

                      <div className="pt-3 flex items-center justify-center gap-2 text-center">
                        <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#0F172A] group-hover:text-[#1E3A8A] transition-colors">
                          {cleanChildTitle}
                        </h3>
                        <ArrowRight
                          className="w-4 h-4 text-[#DF6951] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="py-12 text-center text-sm font-sans text-[#858B9B]">
            No matching items found.
          </div>
        )}
      </div>

      {/* IMMERSIVE FULL-SCREEN LEARNING SESSION */}
      {isFullScreen && (() => {
        const activeTargetTags = activeSessionTopic
          ? resolveTagsForCourseNode(
              activeSessionTopic.path,
              activeSessionTopic.title,
              activeSessionTopic.node.slug
            )
          : [];
        const tagSet = new Set(activeTargetTags);

        const primaryTopicSlug = activeTargetTags[0];

        const scopedQuestions =
          activeSessionTopic && activeTargetTags.length > 0
            ? (() => {
                const exactTopicMatched = primaryTopicSlug
                  ? practiceQuestions.filter((q) =>
                      (q.tags || []).some((t) => t.slug === primaryTopicSlug)
                    )
                  : [];
                if (exactTopicMatched.length > 0) return exactTopicMatched;
                const matched = practiceQuestions.filter((q) =>
                  (q.tags || []).some((t) => tagSet.has(t.slug))
                );
                return matched.length > 0
                  ? balanceQuestionsByTag(matched, activeTargetTags)
                  : practiceQuestions;
              })()
            : practiceQuestions;

        const scopedPyqs =
          activeSessionTopic && activeTargetTags.length > 0
            ? (() => {
                const exactTopicMatched = primaryTopicSlug
                  ? pyqs.filter((q) =>
                      (q.tags || []).some((t) => t.slug === primaryTopicSlug)
                    )
                  : [];
                if (exactTopicMatched.length > 0) return exactTopicMatched;
                const matched = pyqs.filter((q) =>
                  (q.tags || []).some((t) => tagSet.has(t.slug))
                );
                return matched.length > 0
                  ? balanceQuestionsByTag(matched, activeTargetTags)
                  : pyqs;
              })()
            : pyqs;

        return (
          <ImmersiveLearningSession
            key={activeSessionTopic?.node.id || resolvedCourseNode.id}
            topicTitle={activeSessionTopic?.title || cleanParentTitle}
            topicPath={activeSessionTopic?.path || parentPath}
            courseNode={activeSessionTopic?.node || resolvedCourseNode}
            activeLesson={activeLesson || null}
            memoryMap={memoryMap || null}
            scenarios={scenarios}
            pyqs={scopedPyqs}
            practiceQuestions={scopedQuestions}
            fallbackDeliveryContent={fallbackDeliveryContent}
            initialMode={sessionInitialMode}
            onExit={() => {
              if (typeof document !== 'undefined') {
                document.body.style.overflow = '';
                document.body.classList.remove('fullscreen-session-active');
                document.body.removeAttribute('data-fullscreen-session');
                if (document.fullscreenElement && document.exitFullscreen) {
                  void document.exitFullscreen().catch(() => {});
                }
              }
              setIsFullScreen(false);
              setActiveSessionTopic(null);
            }}
          />
        );
      })()}
    </>
  );
}
