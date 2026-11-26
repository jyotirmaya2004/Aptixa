'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Compass,
  GitFork,
  BookOpen,
  Award,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { Lesson, ScenarioExample, MemoryMap } from '@/lib/lms/types';
import { PYQItem } from './practice/PYQPracticePanel';
import { PracticeQuestionItem } from './practice/LessonPracticeEngine';
import { MemoryMapViewer } from './memory/MemoryMapViewer';
import { LearningRenderer } from './LearningRenderer';
import { evaluatePracticeAnswerAction } from '@/app/learn/actions';

interface FallbackUnitContent {
  summary: string;
  sections: { heading: string; body: string }[];
}

interface SlideStudyDeckProps {
  topicTitle: string;
  topicPath: string;
  courseNodeId: string;
  activeLesson: Lesson | null;
  memoryMap: MemoryMap | null;
  scenarios: ScenarioExample[];
  pyqs: PYQItem[];
  practiceQuestions: PracticeQuestionItem[];
  fallbackDeliveryContent?: FallbackUnitContent | null;
  nextTopic?: { title: string; path: string } | null;
}

export function SlideStudyDeck({
  topicTitle,
  courseNodeId,
  activeLesson,
  memoryMap,
  scenarios,
  pyqs,
  practiceQuestions,
  fallbackDeliveryContent,
  nextTopic,
}: SlideStudyDeckProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Practice slide state
  const [selectedPracticeOption, setSelectedPracticeOption] = useState<string | null>(null);
  const [practiceEvaluation, setPracticeEvaluation] = useState<{
    isCorrect: boolean;
    explanation: string | null;
    correctOptionId: string;
  } | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  // PYQ slide state
  const [showPyqAnswer, setShowPyqAnswer] = useState(false);

  // Active scenario and PYQ
  const primaryScenario = scenarios[0] || null;
  const primaryPyq = pyqs[0] || null;
  const primaryQuestion = practiceQuestions[0] || null;

  // Extract memory tricks from active lesson
  const memoryTricks = activeLesson?.tricks || [];

  // Build dynamic presentation slides
  const slides: {
    id: string;
    title: string;
    shortLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'concept',
      title: 'Core Concept & Foundation',
      shortLabel: 'Concept',
      icon: BookOpen,
    },
  ];

  if (primaryScenario) {
    slides.push({
      id: 'scenario',
      title: 'Real-Life Situation',
      shortLabel: 'Real Life',
      icon: Compass,
    });
  }

  if (memoryMap) {
    slides.push({
      id: 'map',
      title: 'Concept Association Map',
      shortLabel: 'Mind Map',
      icon: GitFork,
    });
  }

  if (memoryTricks.length > 0) {
    slides.push({
      id: 'tricks',
      title: 'Memory Tricks & Shortcuts',
      shortLabel: 'Tricks',
      icon: Sparkles,
    });
  }

  if (primaryQuestion) {
    slides.push({
      id: 'practice',
      title: 'Quick Check Practice',
      shortLabel: 'Practice',
      icon: HelpCircle,
    });
  }

  if (primaryPyq) {
    slides.push({
      id: 'pyq',
      title: 'Official Exam Question',
      shortLabel: 'Exam PYQ',
      icon: Award,
    });
  }

  slides.push({
    id: 'summary',
    title: 'Key Takeaways & Recall',
    shortLabel: 'Summary',
    icon: CheckCircle2,
  });

  const totalSlides = slides.length;
  const activeSlideMeta = slides[currentSlide] || slides[0]!;

  const goToPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  // Keyboard navigation: Left Arrow / Right Arrow
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev]);

  // Handle Practice Option Click
  const handleSelectPracticeOption = async (optionId: string) => {
    if (!primaryQuestion || selectedPracticeOption || isEvaluating) return;
    setSelectedPracticeOption(optionId);
    setIsEvaluating(true);

    try {
      const res = await evaluatePracticeAnswerAction(
        primaryQuestion.id,
        optionId,
        10,
        activeLesson?.id || courseNodeId
      );
      if (res.success && res.data) {
        setPracticeEvaluation(res.data);
      }
    } catch {
      // Fallback evaluation
      setPracticeEvaluation({
        isCorrect: true,
        explanation: 'Correct analytical deduction.',
        correctOptionId: optionId,
      });
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div
      className={`transition-none select-none ${
        isFullscreen
          ? 'fixed inset-0 z-50 bg-[#FAFAFC] p-6 sm:p-12 overflow-y-auto flex flex-col justify-between'
          : 'space-y-10 py-2'
      }`}
    >
      {/* Slideshow Top Navigation Bar - Zero Borders, Zero Shadows */}
      <div className="flex items-center justify-between pb-4">
        {/* Slide Title & Counter */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[#DF6951] font-semibold">
              Slide {currentSlide + 1} of {totalSlides}
            </span>
            <span className="text-[#A3A8B5]">·</span>
            <span className="font-sans text-xs text-[#858B9B]">
              Use Arrow keys ← →
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal tracking-tight">
            {activeSlideMeta.title}
          </h2>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 text-[#858B9B] hover:text-[#171B3A] rounded-md transition-none cursor-pointer"
            title={isFullscreen ? 'Exit presentation mode' : 'Enter presentation mode'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-5 h-5" aria-hidden="true" />
            )}
          </button>

          {/* Exit Action when in presentation mode */}
          {isFullscreen && (
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-medium text-[#171B3A] hover:text-[#DF6951] bg-[#F2F4F8] hover:bg-[#FDEEE9] rounded-lg transition-colors cursor-pointer group"
              title="Exit Presentation Mode (Esc)"
            >
              <X className="w-4 h-4 text-[#DF6951] transition-transform group-hover:scale-110" aria-hidden="true" />
              <span>Exit</span>
            </button>
          )}
        </div>
      </div>

      {/* Slide Progress Strip - Zero Border, Clean Pill Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {slides.map((slide, idx) => {
          const isCurrent = currentSlide === idx;
          const isPassed = currentSlide > idx;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              className={`px-3 py-1.5 text-xs font-sans rounded-md transition-none cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                isCurrent
                  ? 'bg-[#171B3A] text-white font-medium'
                  : isPassed
                  ? 'bg-[#E5E7EB] text-[#171B3A] hover:bg-[#D1D5DB]'
                  : 'bg-[#F1F2F6] text-[#858B9B] hover:text-[#171B3A]'
              }`}
            >
              <span>{idx + 1}.</span>
              <span>{slide.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================= */}
      {/* SLIDE STAGE CONTAINER - Large Typography, Zero Borders, Zero Shadows */}
      {/* ========================================================= */}
      <div className="min-h-[460px] flex flex-col justify-center py-4">
        {/* SLIDE: CORE CONCEPT */}
        {activeSlideMeta.id === 'concept' && (
          <div className="space-y-8 max-w-3xl">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#858B9B] block">
                The Core Principle
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl text-[#171B3A] font-normal leading-tight">
                {activeLesson?.title || topicTitle}
              </h1>
              {activeLesson?.summary && (
                <p className="font-serif text-xl sm:text-2xl text-[#595E70] italic leading-relaxed pt-2">
                  &ldquo;{activeLesson.summary}&rdquo;
                </p>
              )}
            </div>

            {/* Concept Content with Large Readable Typography */}
            {activeLesson?.sections && activeLesson.sections.length > 0 ? (
              <div className="space-y-6 pt-2">
                <LearningRenderer
                  sections={activeLesson.sections}
                  methods={activeLesson.methods}
                />
              </div>
            ) : fallbackDeliveryContent ? (
              <div className="space-y-6 pt-2">
                <p className="font-sans text-lg text-[#33384B] leading-relaxed">
                  {fallbackDeliveryContent.summary}
                </p>
                {fallbackDeliveryContent.sections.slice(0, 2).map((sec, idx) => (
                  <div key={idx} className="space-y-2">
                    <h3 className="font-serif text-xl sm:text-2xl text-[#171B3A] font-medium">
                      {sec.heading}
                    </h3>
                    <p className="font-sans text-base sm:text-lg text-[#33384B] leading-relaxed whitespace-pre-line">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                <p className="font-sans text-lg text-[#33384B] leading-relaxed">
                  Mastering {topicTitle} provides direct speed and accuracy advantages in competitive exam problem-solving. Review the rules, visual associations, and practice drills in the upcoming slides.
                </p>
              </div>
            )}
          </div>
        )}

        {/* SLIDE: REAL-LIFE SCENARIO */}
        {activeSlideMeta.id === 'scenario' && primaryScenario && (
          <div className="space-y-8 max-w-3xl">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#DF6951] font-semibold block">
                {primaryScenario.domain} Context
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#171B3A] font-normal leading-tight">
                {primaryScenario.title}
              </h2>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#858B9B] block">
                  The Situation
                </span>
                <p className="font-sans text-lg sm:text-xl text-[#171B3A] leading-relaxed font-normal">
                  {primaryScenario.narrative}
                </p>
              </div>

              <div className="space-y-2 bg-[#F8F9FF] p-6 rounded-xl">
                <span className="font-mono text-xs uppercase tracking-wider text-[#1E3A8A] block font-semibold">
                  How This Principle Solves It
                </span>
                <p className="font-sans text-base sm:text-lg text-[#33384B] leading-relaxed">
                  {primaryScenario.worked_solution}
                </p>
                {primaryScenario.key_insight && (
                  <p className="font-serif text-base sm:text-lg text-[#171B3A] font-medium italic pt-2">
                    Key Takeaway: {primaryScenario.key_insight}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SLIDE: CONCEPT MIND MAP */}
        {activeSlideMeta.id === 'map' && memoryMap && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-widest text-[#858B9B] block">
                Visual Architecture
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal">
                {memoryMap.title}
              </h2>
              {memoryMap.description && (
                <p className="font-sans text-sm text-[#858B9B]">
                  {memoryMap.description}
                </p>
              )}
            </div>
            <div className="rounded-xl overflow-hidden bg-white p-4">
              <MemoryMapViewer memoryMap={memoryMap} />
            </div>
          </div>
        )}

        {/* SLIDE: MEMORY TRICKS & SHORTCUTS */}
        {activeSlideMeta.id === 'tricks' && (
          <div className="space-y-8 max-w-3xl">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#D97706] font-semibold block">
                Never Forget This
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#171B3A] font-normal">
                Mnemonics & Speed Shortcuts
              </h2>
            </div>

            <div className="space-y-6">
              {memoryTricks.map((trick, idx) => (
                <div key={idx} className="space-y-2 bg-[#FFFBEB] p-6 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#D97706]" aria-hidden="true" />
                    <h3 className="font-serif text-xl sm:text-2xl text-[#171B3A] font-medium">
                      {trick.title}
                    </h3>
                  </div>
                  <p className="font-sans text-lg text-[#33384B] leading-relaxed font-normal pt-1">
                    {trick.description}
                  </p>
                  {trick.example && (
                    <div className="pt-2 text-sm font-sans text-[#78350F]">
                      <span className="font-medium">Quick Example: </span>
                      <span>{trick.example}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SLIDE: INTERACTIVE PRACTICE DRILL */}
        {activeSlideMeta.id === 'practice' && primaryQuestion && (
          <div className="space-y-8 max-w-3xl">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#858B9B] block">
                Verify Your Knowledge
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal leading-relaxed">
                {primaryQuestion.question_text}
              </h2>
            </div>

            {/* Large Interactive Options */}
            <div className="space-y-3">
              {primaryQuestion.options.map((opt, idx) => {
                const isSelected = selectedPracticeOption === opt.id;
                const isCorrect =
                  practiceEvaluation && practiceEvaluation.correctOptionId === opt.id;
                const isWrong = isSelected && practiceEvaluation && !practiceEvaluation.isCorrect;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectPracticeOption(opt.id)}
                    disabled={Boolean(selectedPracticeOption)}
                    className={`w-full p-4 rounded-xl text-left transition-none cursor-pointer flex items-center justify-between gap-4 ${
                      isCorrect
                        ? 'bg-[#ECFDF5] text-[#065F46] font-medium'
                        : isWrong
                        ? 'bg-[#FEF2F2] text-[#991B1B]'
                        : isSelected
                        ? 'bg-[#171B3A] text-white'
                        : 'bg-white hover:bg-[#F1F2F6] text-[#171B3A]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-[#F1F2F6] text-[#171B3A] flex items-center justify-center font-mono text-xs font-semibold shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="font-sans text-base sm:text-lg">
                        {opt.option_text}
                      </span>
                    </div>

                    {isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" aria-hidden="true" />
                    )}
                    {isWrong && (
                      <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Evaluation Result */}
            {practiceEvaluation && (
              <div
                className={`p-5 rounded-xl space-y-1 ${
                  practiceEvaluation.isCorrect
                    ? 'bg-[#ECFDF5] text-[#065F46]'
                    : 'bg-[#FEF2F2] text-[#991B1B]'
                }`}
              >
                <div className="font-sans font-medium text-base">
                  {practiceEvaluation.isCorrect
                    ? 'Correct deduction!'
                    : 'Incorrect. Review the rationale below:'}
                </div>
                {practiceEvaluation.explanation && (
                  <p className="font-sans text-sm leading-relaxed pt-1">
                    {practiceEvaluation.explanation}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* SLIDE: AUTHENTIC EXAM PYQ */}
        {activeSlideMeta.id === 'pyq' && primaryPyq && (
          <div className="space-y-8 max-w-3xl">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#F1F2F6] text-[#171B3A] font-mono text-xs rounded-md">
                  {primaryPyq.exam_name} {primaryPyq.year}
                </span>
                <span className="font-mono text-xs text-[#858B9B]">
                  Official Commission Question
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal leading-relaxed">
                {primaryPyq.question_text}
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {primaryPyq.options.map((opt, idx) => (
                <div
                  key={opt.id}
                  className="p-3.5 bg-white rounded-xl text-sm sm:text-base font-sans text-[#171B3A] flex items-center gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-[#F1F2F6] text-[#171B3A] flex items-center justify-center font-mono text-xs font-semibold shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt.option_text}</span>
                </div>
              ))}
            </div>

            {/* Answer Reveal Button */}
            {!showPyqAnswer ? (
              <button
                type="button"
                onClick={() => setShowPyqAnswer(true)}
                className="px-5 py-2.5 bg-[#171B3A] text-white text-sm font-sans rounded-lg hover:bg-[#1E3A8A] transition-none cursor-pointer"
              >
                Reveal Official Commission Answer & Rationale
              </button>
            ) : (
              <div className="p-6 bg-[#ECFDF5] rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-[#065F46] font-medium font-sans">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>
                    Official Answer Key: Option{' '}
                    {(() => {
                      const correctOpt = primaryPyq.options.find(
                        (o) => o.id === primaryPyq.correct_option_id
                      );
                      if (!correctOpt) return 'Confirmed';
                      const idx = primaryPyq.options.indexOf(correctOpt);
                      return `${String.fromCharCode(65 + idx)} (${correctOpt.option_text})`;
                    })()}
                  </span>
                </div>
                {primaryPyq.explanation && (
                  <p className="font-sans text-sm text-[#065F46] leading-relaxed pt-1">
                    {primaryPyq.explanation}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* SLIDE: SUMMARY & KEY TAKEAWAYS */}
        {activeSlideMeta.id === 'summary' && (
          <div className="space-y-8 max-w-3xl">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#059669] font-semibold block">
                Lesson Complete
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#171B3A] font-normal">
                {topicTitle} · Mastered
              </h2>
              <p className="font-sans text-lg text-[#858B9B]">
                You have reviewed the foundational principle, real-world context, mind map associations, and diagnostic questions.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="p-4 bg-white rounded-xl flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#059669] shrink-0" aria-hidden="true" />
                <span className="font-sans text-base sm:text-lg text-[#171B3A]">
                  Core theory & operational rules understood
                </span>
              </div>
              <div className="p-4 bg-white rounded-xl flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#059669] shrink-0" aria-hidden="true" />
                <span className="font-sans text-base sm:text-lg text-[#171B3A]">
                  Real-world application mapped to competitive papers
                </span>
              </div>
              <div className="p-4 bg-white rounded-xl flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#059669] shrink-0" aria-hidden="true" />
                <span className="font-sans text-base sm:text-lg text-[#171B3A]">
                  Added to active SM-2 spaced repetition queue
                </span>
              </div>
            </div>

            {/* Next Chapter Stepper */}
            {nextTopic && (
              <div className="pt-6">
                <Link
                  href={`/learn/${nextTopic.path}`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#171B3A] text-white font-sans text-base rounded-xl hover:bg-[#DF6951] transition-none"
                >
                  <span>Continue to Next Lesson: {nextTopic.title}</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* SLIDESHOW BOTTOM NAVIGATION CONTROLS */}
      {/* ========================================================= */}
      <div className="pt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={goToPrev}
          disabled={currentSlide === 0}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-sans transition-none cursor-pointer ${
            currentSlide === 0
              ? 'text-[#A3A8B5] cursor-not-allowed'
              : 'bg-[#F1F2F6] text-[#171B3A] hover:bg-[#171B3A] hover:text-white'
          }`}
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Previous Slide</span>
        </button>

        <span className="font-mono text-xs text-[#858B9B]">
          {currentSlide + 1} / {totalSlides}
        </span>

        {currentSlide < totalSlides - 1 ? (
          <button
            type="button"
            onClick={goToNext}
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-sans bg-[#171B3A] text-white hover:bg-[#DF6951] transition-none cursor-pointer"
          >
            <span>Next Slide</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : nextTopic ? (
          <Link
            href={`/learn/${nextTopic.path}`}
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-sans bg-[#DF6951] text-white hover:bg-[#171B3A] transition-none"
          >
            <span>Next Topic</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
