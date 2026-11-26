'use client';

import React, { useState } from 'react';
import { Presentation, AlignLeft } from 'lucide-react';
import { Lesson, ScenarioExample, MemoryMap } from '@/lib/lms/types';
import { PYQItem } from './practice/PYQPracticePanel';
import { PracticeQuestionItem } from './practice/LessonPracticeEngine';
import { SlideStudyDeck } from './SlideStudyDeck';
import { LearningRenderer } from './LearningRenderer';
import { MemoryMapViewer } from './memory/MemoryMapViewer';
import { ScenarioPracticePanel } from './practice/ScenarioPracticePanel';
import { PYQPracticePanel } from './practice/PYQPracticePanel';
import { LessonPracticeEngine } from './practice/LessonPracticeEngine';
import { sanitizeTitle } from '@/lib/lms/exam-taxonomy';

interface FallbackUnitContent {
  summary: string;
  sections: { heading: string; body: string }[];
}

interface InteractiveTopicEngineProps {
  topicTitle: string;
  topicPath: string;
  courseNodeId: string;
  activeLesson: Lesson | null;
  memoryMap: MemoryMap | null;
  scenarios: ScenarioExample[];
  pyqs: PYQItem[];
  practiceQuestions: PracticeQuestionItem[];
  fallbackDeliveryContent?: FallbackUnitContent | null;
  activeUnitSlug?: string;
  nextTopic?: { title: string; path: string } | null;
}

export function InteractiveTopicEngine({
  topicTitle,
  topicPath,
  courseNodeId,
  activeLesson,
  memoryMap,
  scenarios,
  pyqs,
  practiceQuestions,
  fallbackDeliveryContent,
  nextTopic,
}: InteractiveTopicEngineProps) {
  // 'slides' (interactive presentation deck) vs 'article' (continuous reading)
  const [mode, setMode] = useState<'slides' | 'article'>('slides');

  const cleanTitle = sanitizeTitle(topicTitle);

  return (
    <div className="space-y-8">
      {/* Mode Switcher - Zero Borders, Zero Shadows, Large Comfortable Font */}
      <div className="flex items-center justify-between pb-2">
        <div className="flex items-center gap-1 bg-[#F1F2F6] p-1 rounded-lg text-sm font-sans">
          <button
            type="button"
            onClick={() => setMode('slides')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition-none cursor-pointer ${
              mode === 'slides'
                ? 'bg-white text-[#171B3A] font-semibold'
                : 'text-[#858B9B] hover:text-[#171B3A]'
            }`}
          >
            <Presentation className="w-4 h-4" aria-hidden="true" />
            <span>Interactive Slideshow</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('article')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition-none cursor-pointer ${
              mode === 'article'
                ? 'bg-white text-[#171B3A] font-semibold'
                : 'text-[#858B9B] hover:text-[#171B3A]'
            }`}
          >
            <AlignLeft className="w-4 h-4" aria-hidden="true" />
            <span>Full Article</span>
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 1. SLIDESHOW PRESENTATION MODE */}
      {/* ========================================================= */}
      {mode === 'slides' ? (
        <SlideStudyDeck
          topicTitle={cleanTitle}
          topicPath={topicPath}
          courseNodeId={courseNodeId}
          activeLesson={activeLesson}
          memoryMap={memoryMap}
          scenarios={scenarios}
          pyqs={pyqs}
          practiceQuestions={practiceQuestions}
          fallbackDeliveryContent={fallbackDeliveryContent}
          nextTopic={nextTopic}
        />
      ) : (
        /* ========================================================= */
        /* 2. CONTINUOUS FULL ARTICLE MODE - Zero Borders, Zero Shadows */
        /* ========================================================= */
        <div className="space-y-16 py-4 max-w-3xl">
          {/* Section 1: Concept & Theory */}
          <div className="space-y-6">
            <h1 className="font-serif text-3xl sm:text-5xl text-[#171B3A] font-normal leading-tight">
              {activeLesson?.title || cleanTitle}
            </h1>
            {activeLesson?.summary && (
              <p className="font-serif text-xl sm:text-2xl text-[#595E70] italic leading-relaxed">
                &ldquo;{activeLesson.summary}&rdquo;
              </p>
            )}

            {activeLesson?.sections && activeLesson.sections.length > 0 ? (
              <LearningRenderer
                sections={activeLesson.sections}
                methods={activeLesson.methods}
                tricks={activeLesson.tricks}
                examples={activeLesson.examples}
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
          </div>

          {/* Section 2: Real-Life Scenarios */}
          {scenarios.length > 0 && (
            <div className="space-y-4 pt-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal">
                Real-World Scenarios
              </h2>
              <ScenarioPracticePanel scenarios={scenarios} />
            </div>
          )}

          {/* Section 3: Concept Mind Map */}
          {memoryMap && (
            <div className="space-y-4 pt-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal">
                Concept Association Map
              </h2>
              <div className="bg-white p-4 rounded-xl">
                <MemoryMapViewer memoryMap={memoryMap} />
              </div>
            </div>
          )}

          {/* Section 4: Practice Assessment */}
          {practiceQuestions.length > 0 && (
            <div className="space-y-4 pt-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal">
                Practice Assessment
              </h2>
              <LessonPracticeEngine
                questions={practiceQuestions}
                lessonId={activeLesson?.id || courseNodeId}
              />
            </div>
          )}

          {/* Section 5: Previous Year Questions */}
          {pyqs.length > 0 && (
            <div className="space-y-4 pt-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal">
                Official Exam Archive
              </h2>
              <PYQPracticePanel pyqs={pyqs} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
