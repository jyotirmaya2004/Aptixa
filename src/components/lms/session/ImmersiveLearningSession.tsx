'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef, useSyncExternalStore } from 'react';
import {
  Maximize2,
  Minimize2,
  Bookmark,
  X,
} from 'lucide-react';
import { Lesson, ScenarioExample, MemoryMap, CourseNode } from '@/lib/lms/types';
import { PYQItem } from '../practice/PYQPracticePanel';
import { PracticeQuestionItem } from '../practice/LessonPracticeEngine';
import { FallbackUnitContent } from '../InteractiveLessonTemplate';
import { sanitizeTitle } from '@/lib/lms/exam-taxonomy';
import { compileVisualSequences, compileInteractiveTasks } from './session-data';
import { VisualLessonSequencer } from './VisualLessonSequencer';
import { InteractiveTaskEngine } from './InteractiveTaskEngine';
import { InteractiveObjectiveExam } from './InteractiveObjectiveExam';
import { DedicatedPYQExplorer } from './DedicatedPYQExplorer';
import { StageNavigation, type LearningStageId, type StageStatusInfo } from './StageNavigation';
import { ExitConfirmDialog } from './ExitConfirmDialog';
import { recordLessonProgressAction, toggleBookmarkAction } from '@/app/learn/actions';

export type LearningSessionMode = LearningStageId;

interface ImmersiveLearningSessionProps {
  topicTitle: string;
  topicPath: string;
  courseNode: CourseNode;
  activeLesson: Lesson | null;
  memoryMap?: MemoryMap | null;
  scenarios: ScenarioExample[];
  pyqs: PYQItem[];
  practiceQuestions: PracticeQuestionItem[];
  fallbackDeliveryContent?: FallbackUnitContent | null;
  initialMode?: LearningSessionMode;
  onExit: () => void;
}

function subscribeFullscreenChange(callback: () => void) {
  if (typeof document === 'undefined') return () => {};
  document.addEventListener('fullscreenchange', callback);
  document.addEventListener('webkitfullscreenchange', callback);
  return () => {
    document.removeEventListener('fullscreenchange', callback);
    document.removeEventListener('webkitfullscreenchange', callback);
  };
}

function getFullscreenActiveSnapshot(): boolean {
  if (typeof document === 'undefined') return false;
  const doc = document as Document & { webkitFullscreenElement?: Element | null };
  return Boolean(document.fullscreenElement || doc.webkitFullscreenElement);
}

function subscribeNoop() {
  return () => {};
}

function getFullscreenSupportedSnapshot(): boolean {
  if (typeof document === 'undefined') return true;
  const root = document.documentElement as HTMLElement & {
    webkitRequestFullscreen?: () => Promise<void>;
  };
  return (
    (document.fullscreenEnabled ?? true) &&
    Boolean(root.requestFullscreen || root.webkitRequestFullscreen)
  );
}

export function ImmersiveLearningSession({
  topicTitle,
  topicPath,
  courseNode,
  activeLesson,
  scenarios = [],
  pyqs = [],
  practiceQuestions = [],
  fallbackDeliveryContent,
  initialMode = 'lesson',
  onExit,
}: ImmersiveLearningSessionProps) {
  const cleanTitle = sanitizeTitle(topicTitle);

  const [activeMode, setActiveMode] = useState<LearningSessionMode>(initialMode);
  const isFsActive = useSyncExternalStore(
    subscribeFullscreenChange,
    getFullscreenActiveSnapshot,
    () => false
  );
  const fullscreenSupported = useSyncExternalStore(
    subscribeNoop,
    getFullscreenSupportedSnapshot,
    () => true
  );
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const sessionSecondsRef = useRef(0);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Stage progression state
  const [lessonCompletedCount, setLessonCompletedCount] = useState(0);
  const [taskCompletedCount, setTaskCompletedCount] = useState(0);
  const [questionsProgress, setQuestionsProgress] = useState({
    completed: 0,
    total: practiceQuestions.length,
  });
  const [pyqProgress, setPyqProgress] = useState({
    completed: 0,
    total: pyqs.length,
  });

  // Unfinished test exit protection
  const [unfinishedTest, setUnfinishedTest] = useState({
    active: false,
    answered: 0,
    total: 0,
  });
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const sequences = useMemo(() => {
    return compileVisualSequences(
      topicTitle,
      courseNode,
      activeLesson,
      fallbackDeliveryContent,
      scenarios,
      practiceQuestions
    );
  }, [topicTitle, courseNode, activeLesson, fallbackDeliveryContent, scenarios, practiceQuestions]);

  const tasks = useMemo(() => {
    return compileInteractiveTasks(topicTitle, courseNode, activeLesson, scenarios);
  }, [topicTitle, courseNode, activeLesson, scenarios]);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('fullscreen-session-active');
    document.body.setAttribute('data-fullscreen-session', 'true');

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.classList.remove('fullscreen-session-active');
      document.body.removeAttribute('data-fullscreen-session');
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionSeconds((prev) => {
        const next = prev + 1;
        sessionSecondsRef.current = next;
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const performExit = useCallback(async () => {
    if (activeLesson?.id || courseNode.id) {
      void recordLessonProgressAction(
        activeLesson?.id || courseNode.id,
        sessionSeconds,
        sessionSeconds > 60
      );
    }

    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
      document.body.classList.remove('fullscreen-session-active');
      document.body.removeAttribute('data-fullscreen-session');

      if (document.fullscreenElement && document.exitFullscreen) {
        try {
          await document.exitFullscreen();
        } catch {
          // Pass
        }
      }
    }

    onExit();
  }, [activeLesson, courseNode, sessionSeconds, onExit]);

  const requestExitSession = useCallback(() => {
    if (unfinishedTest.active) {
      setShowExitConfirm(true);
      return;
    }
    void performExit();
  }, [unfinishedTest.active, performExit]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        requestExitSession();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [requestExitSession]);

  const handleToggleFullscreen = async () => {
    try {
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
        webkitExitFullscreen?: () => Promise<void>;
      };
      const root = document.documentElement as HTMLElement & {
        webkitRequestFullscreen?: () => Promise<void>;
      };
      const activeEl = document.fullscreenElement || doc.webkitFullscreenElement;
      if (!activeEl) {
        if (root.requestFullscreen) {
          await root.requestFullscreen();
        } else if (root.webkitRequestFullscreen) {
          await root.webkitRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      }
    } catch {
      // Pass
    }
  };

  const handleToggleBookmark = async () => {
    const targetId = activeLesson?.id || courseNode.id;
    setIsBookmarked((prev) => !prev);
    try {
      await toggleBookmarkAction('lesson', targetId);
    } catch {
      // Pass
    }
  };

  const handleQuestionsProgressChange = useCallback((completed: number, total: number) => {
    setQuestionsProgress((prev) =>
      prev.completed === completed && prev.total === total ? prev : { completed, total }
    );
  }, []);

  const handlePyqProgressChange = useCallback((completed: number, total: number) => {
    setPyqProgress((prev) =>
      prev.completed === completed && prev.total === total ? prev : { completed, total }
    );
  }, []);

  const handleUnfinishedTestChange = useCallback(
    (info: { active: boolean; answered: number; total: number }) => {
      setUnfinishedTest((prev) =>
        prev.active === info.active &&
        prev.answered === info.answered &&
        prev.total === info.total
          ? prev
          : info
      );
    },
    []
  );

  const handleCompleteTaskAll = useCallback(() => {
    setTaskCompletedCount(tasks.length);
    if (activeLesson?.id || courseNode.id) {
      void recordLessonProgressAction(
        activeLesson?.id || courseNode.id,
        sessionSecondsRef.current,
        false
      );
    }
  }, [tasks.length, activeLesson?.id, courseNode.id]);

  const handleTaskCompletedCountChange = useCallback((count: number) => {
    setTaskCompletedCount((prev) => (prev === count ? prev : count));
  }, []);

  const handleJumpToMode = useCallback((mode: LearningSessionMode) => {
    setActiveMode(mode);
  }, []);

  const stages: StageStatusInfo[] = useMemo(
    () => [
      {
        id: 'lesson',
        label: 'Lesson',
        completedCount: Math.min(lessonCompletedCount, sequences.length),
        totalCount: sequences.length,
        isCompleted: sequences.length > 0 && lessonCompletedCount >= sequences.length,
      },
      {
        id: 'task',
        label: 'Task',
        completedCount: taskCompletedCount,
        totalCount: tasks.length,
        isCompleted: tasks.length > 0 && taskCompletedCount >= tasks.length,
      },
      {
        id: 'questions',
        label: 'Questions',
        completedCount: questionsProgress.completed,
        totalCount: questionsProgress.total,
        isCompleted:
          questionsProgress.total > 0 &&
          questionsProgress.completed >= questionsProgress.total,
      },
      {
        id: 'pyq',
        label: 'PYQ',
        completedCount: pyqProgress.completed,
        totalCount: pyqProgress.total,
        isCompleted: pyqProgress.total > 0 && pyqProgress.completed >= pyqProgress.total,
      },
    ],
    [
      lessonCompletedCount,
      sequences.length,
      taskCompletedCount,
      tasks.length,
      questionsProgress,
      pyqProgress,
    ]
  );

  const canRevealStudy = !fullscreenSupported || isFsActive;

  return (
    <div className="fixed inset-0 z-[99999] bg-[#F8F9FF] w-screen h-screen flex flex-col overflow-y-auto overflow-x-hidden">
      {!canRevealStudy ? (
        <>
          <header className="immersive-session-header sticky top-0 z-40 w-full bg-[#F8F9FF]/95 backdrop-blur-md px-5 sm:px-10 py-4">
            <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-6">
              <h1 className="font-display text-lg sm:text-xl text-[#171B3A] font-semibold truncate">
                {cleanTitle}
              </h1>
              <button
                type="button"
                onClick={requestExitSession}
                className="inline-flex items-center gap-2 py-1 text-sm sm:text-base font-display font-medium text-[#5E6282] hover:text-[#DF6951] transition-colors cursor-pointer"
                aria-label="Exit Study Mode"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Exit</span>
              </button>
            </div>
          </header>

          <main className="flex-1 w-full flex items-center justify-center px-6 py-12">
            <div className="max-w-lg w-full text-center space-y-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#DF6951] font-semibold block">
                Full-Screen Study Mode
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#171B3A] font-semibold tracking-tight">
                {cleanTitle}
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#5E6282] leading-relaxed">
                This study workspace is only visible in full-screen mode for distraction-free focus.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => void handleToggleFullscreen()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#171B3A] text-white hover:bg-[#DF6951] text-sm font-sans font-medium transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  <span>Enter Full Screen</span>
                </button>
                <button
                  type="button"
                  onClick={requestExitSession}
                  className="text-sm font-sans font-medium text-[#5E6282] hover:text-[#171B3A] transition-colors cursor-pointer"
                >
                  Back to Syllabus
                </button>
              </div>
            </div>
          </main>
        </>
      ) : (
        <>
          {/* Clean Full-Width 3-Zone Upper Bar: Topic | Stages | Controls & Exit */}
          <header className="immersive-session-header sticky top-0 z-40 w-full bg-[#F8F9FF]/95 backdrop-blur-md px-5 sm:px-10 py-4">
            <div className="w-full max-w-7xl mx-auto flex flex-wrap md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-x-8 gap-y-3">
              <div className="min-w-0 justify-self-start">
                <h1 className="font-display text-lg sm:text-xl text-[#171B3A] font-semibold truncate">
                  {cleanTitle}
                </h1>
              </div>

              <div className="order-3 md:order-2 w-full md:w-auto flex justify-center justify-self-center">
                <StageNavigation
                  stages={stages}
                  activeStage={activeMode}
                  onSelectStage={(stage) => setActiveMode(stage)}
                />
              </div>

              <div className="order-2 md:order-3 flex items-center gap-4 sm:gap-5 justify-self-end">
                <button
                  type="button"
                  onClick={handleToggleBookmark}
                  aria-pressed={isBookmarked}
                  className={`p-1.5 transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'text-[#DF6951]'
                      : 'text-[#6B7280] hover:text-[#171B3A]'
                  }`}
                  title="Bookmark Topic"
                  aria-label="Bookmark Topic"
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>

                {fullscreenSupported && (
                  <button
                    type="button"
                    onClick={() => void handleToggleFullscreen()}
                    className="p-1.5 text-[#6B7280] hover:text-[#171B3A] transition-colors cursor-pointer inline-flex"
                    title={isFsActive ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                    aria-label={isFsActive ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                  >
                    {isFsActive ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={requestExitSession}
                  className="inline-flex items-center gap-1.5 py-1 text-sm sm:text-base font-display font-medium text-[#5E6282] hover:text-[#DF6951] transition-colors cursor-pointer"
                  aria-label="Exit Study Mode"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Exit</span>
                </button>
              </div>
            </div>
          </header>

          {/* Main Viewport: Preserves state per stage cleanly */}
          <main className="flex-1 w-full">
            {activeMode === 'lesson' && (
              <VisualLessonSequencer
                sequences={sequences}
                topicTitle={cleanTitle}
                onCompleteSequence={(seqIdx) => {
                  setLessonCompletedCount((prev) => Math.max(prev, seqIdx + 1));
                  if (activeLesson?.id || courseNode.id) {
                    void recordLessonProgressAction(
                      activeLesson?.id || courseNode.id,
                      sessionSeconds,
                      false
                    );
                  }
                }}
                onJumpToMode={handleJumpToMode}
              />
            )}

            {activeMode === 'task' && (
              <InteractiveTaskEngine
                tasks={tasks}
                topicTitle={cleanTitle}
                onCompleteAllTasks={handleCompleteTaskAll}
                onTaskCompletedCountChange={handleTaskCompletedCountChange}
                onJumpToMode={handleJumpToMode}
              />
            )}

            {activeMode === 'questions' && (
              <InteractiveObjectiveExam
                questions={practiceQuestions}
                lessonId={activeLesson?.id || courseNode.id}
                topicTitle={cleanTitle}
                topicPath={topicPath}
                onProgressChange={handleQuestionsProgressChange}
                onUnfinishedTestChange={handleUnfinishedTestChange}
                onJumpToMode={handleJumpToMode}
              />
            )}

            {activeMode === 'pyq' && (
              <DedicatedPYQExplorer
                pyqs={pyqs}
                topicTitle={cleanTitle}
                topicPath={topicPath}
                onProgressChange={handlePyqProgressChange}
                onJumpToMode={handleJumpToMode}
                onExitSession={requestExitSession}
              />
            )}
          </main>
        </>
      )}

      <ExitConfirmDialog
        open={showExitConfirm}
        answeredCount={unfinishedTest.answered}
        totalCount={unfinishedTest.total}
        onCancel={() => setShowExitConfirm(false)}
        onConfirmExit={() => {
          setShowExitConfirm(false);
          void performExit();
        }}
      />
    </div>
  );
}
