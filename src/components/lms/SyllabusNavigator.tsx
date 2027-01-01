'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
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
  const router = useRouter();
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
      document.body.style.overflow = 'hidden';
      document.body.classList.add('fullscreen-session-active');
      document.body.setAttribute('data-fullscreen-session', 'true');
      return () => {
        document.body.style.overflow = '';
        document.body.classList.remove('fullscreen-session-active');
        document.body.removeAttribute('data-fullscreen-session');
      };
    }
    document.body.style.overflow = '';
  }, [isFullScreen]);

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

        {/* Curricular Items Listing — Formal Row-by-Row Representation */}
        {isLeafTopic ? (
          <div className="space-y-3 pt-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#858B9B] block">
              Choose How You Want to Study
            </span>
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
              {[
                { num: '01', mode: 'lesson', label: 'Lesson', desc: 'Visual explanations & key ideas' },
                { num: '02', mode: 'task', label: 'Practice Tasks', desc: 'Interactive exercises & step-by-step activities' },
                { num: '03', mode: 'questions', label: 'Practice Questions', desc: 'Multiple-choice practice & timed quizzes' },
                { num: '04', mode: 'pyq', label: 'Past Exam Questions', desc: 'Real questions from previous exams' },
              ].map((item) => (
                <button
                  key={item.mode}
                  type="button"
                  onClick={() => {
                    if (!activeLesson && practiceQuestions.length === 0 && pyqs.length === 0) {
                      router.push(`/learn/${parentPath}/session`);
                      return;
                    }
                    enterBrowserFullscreen();
                    setSessionInitialMode(item.mode as 'lesson' | 'task' | 'questions' | 'pyq');
                    setIsFullScreen(true);
                  }}
                  className="w-full group px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F8F9FF] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono text-xs font-semibold text-[#858B9B] group-hover:text-[#DF6951] w-6 shrink-0 transition-colors">
                      {item.num}
                    </span>
                    <div className="min-w-0">
                      <span className="font-serif text-base sm:text-lg text-[#171B3A] group-hover:text-[#DF6951] font-medium block transition-colors">
                        {item.label}
                      </span>
                      <span className="font-sans text-xs text-[#858B9B] block truncate">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-sans text-[#171B3A] group-hover:text-[#DF6951] font-medium shrink-0 transition-colors">
                    <span>Start</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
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
