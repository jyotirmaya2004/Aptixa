'use client';

import React, { useState, useEffect } from 'react';
import { Lesson, ScenarioExample, MemoryMap, CourseNode } from '@/lib/lms/types';
import { PYQItem } from './practice/PYQPracticePanel';
import { PracticeQuestionItem } from './practice/LessonPracticeEngine';
import { LessonHeader } from './LessonHeader';
import { LearningRenderer } from './LearningRenderer';
import { CategoricalPropositionMatrix } from './interactive/CategoricalPropositionMatrix';
import { MethodTabs } from './interactive/MethodTabs';
import { WorkedExampleWalkthrough } from './interactive/WorkedExampleWalkthrough';
import { MnemonicSection } from './interactive/MnemonicSection';
import { InteractiveAssessmentEngine } from './interactive/InteractiveAssessmentEngine';
import { PreviousYearQuestionsSection } from './interactive/PreviousYearQuestionsSection';
import { ScenarioPracticePanel } from './practice/ScenarioPracticePanel';
import { MemoryMapViewer } from './memory/MemoryMapViewer';
import { CourseProgressIndicator } from './CourseProgressIndicator';
import { BreadcrumbItem } from './CourseBreadcrumb';
import { sanitizeTitle } from '@/lib/lms/exam-taxonomy';
import { Maximize2, Minimize2 } from 'lucide-react';

export interface FallbackUnitContent {
  summary: string;
  sections: { heading: string; body: string }[];
}

export interface InteractiveLessonTemplateProps {
  topicTitle: string;
  topicPath: string;
  courseNode: CourseNode;
  activeLesson: Lesson | null;
  memoryMap: MemoryMap | null;
  scenarios: ScenarioExample[];
  pyqs: PYQItem[];
  practiceQuestions: PracticeQuestionItem[];
  breadcrumbs: BreadcrumbItem[];
  fallbackDeliveryContent?: FallbackUnitContent | null;
  nextTopic?: { title: string; path: string } | null;
  prevTopic?: { title: string; path: string } | null;
  isStandaloneFullScreen?: boolean;
  onExitFullScreen?: () => void;
}

export function InteractiveLessonTemplate({
  topicTitle,
  topicPath,
  courseNode,
  activeLesson,
  memoryMap,
  scenarios,
  pyqs,
  practiceQuestions,
  breadcrumbs,
  fallbackDeliveryContent,
  isStandaloneFullScreen = false,
  onExitFullScreen,
}: InteractiveLessonTemplateProps) {
  const cleanTitle = sanitizeTitle(topicTitle);
  const isSyllogismTopic =
    topicPath.toLowerCase().includes('syllogism') ||
    cleanTitle.toLowerCase().includes('syllogism');

  const [isFullscreen, setIsFullscreen] = useState(isStandaloneFullScreen);

  // Esc key listener for fullscreen exit
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (onExitFullScreen) {
          onExitFullScreen();
        } else if (isFullscreen) {
          setIsFullscreen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, onExitFullScreen]);

  // Lock body scroll in fullscreen
  useEffect(() => {
    if (isFullscreen && !isStandaloneFullScreen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [isFullscreen, isStandaloneFullScreen]);

  // Extract learning objectives
  const objectives: string[] = [];
  if (activeLesson?.sections) {
    const objSection = activeLesson.sections.find(
      (s) => s.section_type === 'learning_objectives'
    );
    if (objSection && objSection.blocks) {
      for (const b of objSection.blocks) {
        if (Array.isArray(b.payload?.points)) {
          objectives.push(...(b.payload.points as string[]));
        }
      }
    }
  }

  const lessonContent = (
    <div className="w-full max-w-4xl mx-auto space-y-16">
      {/* Full Screen Toggle Bar (when not in parent full screen) */}
      {!isStandaloneFullScreen && !isFullscreen && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-sans text-[#858B9B] hover:text-[#DF6951] transition-colors cursor-pointer"
            title="Open in Full Screen Mode"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Full Screen Mode</span>
          </button>
        </div>
      )}

      {/* Section A: Learning Header */}
      <LessonHeader
        breadcrumbs={breadcrumbs}
        title={cleanTitle}
        description={activeLesson?.summary || courseNode.description}
        difficulty={courseNode.difficulty || activeLesson?.difficulty || 'Standard'}
        durationMinutes={activeLesson?.duration_minutes || 20}
        learningObjectives={objectives}
        progressPercent={25}
      />

      {/* Section C: Theory & Conceptual Foundations */}
      <section id="section-theory" className="space-y-6 scroll-mt-24">
        {activeLesson?.sections && activeLesson.sections.length > 0 ? (
          <LearningRenderer
            sections={activeLesson.sections.filter(
              (s) =>
                s.section_type !== 'learning_objectives' &&
                s.section_type !== 'multiple_solving_methods' &&
                s.section_type !== 'shortcuts_and_tricks' &&
                s.section_type !== 'solved_examples' &&
                s.section_type !== 'previous_year_questions'
            )}
          />
        ) : fallbackDeliveryContent ? (
          <div className="space-y-6">
            <p className="font-sans text-lg text-[#33384B] leading-relaxed">
              {fallbackDeliveryContent.summary}
            </p>
            {fallbackDeliveryContent.sections.map((sec, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="font-serif text-2xl text-[#171B3A] font-medium">
                  {sec.heading}
                </h3>
                <p className="font-sans text-base sm:text-lg text-[#33384B] leading-relaxed whitespace-pre-line">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </section>

      {/* Section D: Interactive Categorical Proposition Matrix (for Syllogism) */}
      {isSyllogismTopic && (
        <section id="section-propositions" className="scroll-mt-24">
          <CategoricalPropositionMatrix />
        </section>
      )}

      {/* Section E: Multiple Solving Techniques */}
      {activeLesson?.methods && activeLesson.methods.length > 0 && (
        <section id="section-methods" className="scroll-mt-24">
          <MethodTabs methods={activeLesson.methods} />
        </section>
      )}

      {/* Section G: Worked Problem Walkthroughs */}
      {activeLesson?.examples && activeLesson.examples.length > 0 && (
        <section id="section-walkthrough" className="scroll-mt-24">
          <WorkedExampleWalkthrough examples={activeLesson.examples} />
        </section>
      )}

      {/* Section: Real-Life Applied Scenarios */}
      {scenarios.length > 0 && (
        <section id="section-scenarios" className="space-y-4 scroll-mt-24">
          <div className="space-y-1">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal tracking-tight">
              Real-World Simulation Scenarios
            </h3>
            <p className="font-sans text-base text-[#595E70]">
              Explore how this concept governs operational decisions across Banking, Railways, Civil Administration, and Industry.
            </p>
          </div>
          <ScenarioPracticePanel scenarios={scenarios} />
        </section>
      )}

      {/* Section: Concept Association Map */}
      {memoryMap && (
        <section id="section-map" className="space-y-4 scroll-mt-24">
          <div className="space-y-1">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal tracking-tight">
              Concept Association Architecture
            </h3>
            <p className="font-sans text-base text-[#595E70]">
              Interactive mind map connecting governing formulas, operational procedures, and conceptual dependencies.
            </p>
          </div>
          <div className="py-2">
            <MemoryMapViewer memoryMap={memoryMap} />
          </div>
        </section>
      )}

      {/* Section F: Memory Techniques & Mnemonics */}
      {activeLesson?.tricks && activeLesson.tricks.length > 0 && (
        <section id="section-mnemonics" className="scroll-mt-24">
          <MnemonicSection tricks={activeLesson.tricks} />
        </section>
      )}

      {/* Section I: Interactive Assessment Engine */}
      {practiceQuestions.length > 0 && (
        <section id="section-practice" className="scroll-mt-24">
          <InteractiveAssessmentEngine
            questions={practiceQuestions}
            lessonId={activeLesson?.id || courseNode.id}
          />
        </section>
      )}

      {/* Section J: Official Previous Year Questions Archive */}
      {pyqs.length > 0 && (
        <section id="section-pyqs" className="scroll-mt-24">
          <PreviousYearQuestionsSection pyqs={pyqs} />
        </section>
      )}

      {/* Section: Spaced Repetition Retention Scheduling */}
      <section id="section-review" className="pt-8 scroll-mt-24">
        <CourseProgressIndicator
          lessonId={activeLesson?.id || courseNode.id}
          courseNodeId={courseNode.id}
        />
      </section>
    </div>
  );

  // If internal fullscreen is active
  if (isFullscreen && !isStandaloneFullScreen) {
    return (
      <div className="fixed inset-0 z-50 bg-[#FAFAFC] w-screen h-screen overflow-y-auto">
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-serif text-lg text-[#171B3A] font-medium">{cleanTitle}</span>
          </div>
          <button
            type="button"
            onClick={() => setIsFullscreen(false)}
            className="inline-flex items-center gap-2 text-xs font-sans text-[#858B9B] hover:text-[#DF6951] cursor-pointer transition-colors"
          >
            <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="font-medium hidden sm:inline">Exit Full Screen</span>
            <span className="hidden sm:inline font-mono text-[11px] text-[#A3A8B5]">(Esc)</span>
          </button>
        </div>
        <div className="py-10 px-4 sm:px-8">
          {lessonContent}
        </div>
      </div>
    );
  }

  return lessonContent;
}
