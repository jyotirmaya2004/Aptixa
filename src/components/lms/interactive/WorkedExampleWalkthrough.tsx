'use client';

import React, { useState } from 'react';
import {
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  HelpCircle,
  Eye,
  GitBranch,
} from 'lucide-react';
import { SolvedExample } from '@/lib/lms/types';
import { MathRenderer } from '@/components/ui/MathRenderer';

interface WorkedExampleWalkthroughProps {
  examples: SolvedExample[];
}

export function WorkedExampleWalkthrough({ examples }: WorkedExampleWalkthroughProps) {
  const [activeExampleIdx, setActiveExampleIdx] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [showAlternative, setShowAlternative] = useState(false);
  const [showFinalAnswer, setShowFinalAnswer] = useState(false);

  if (!examples || examples.length === 0) return null;

  const currentExample = examples[activeExampleIdx] || examples[0]!;

  // Parse steps from standard_solution string (e.g., "Step 1: ... \nStep 2: ...")
  const solutionText = currentExample.standard_solution || '';
  const parsedSteps = solutionText
    .split(/\n(?=Step \d+:?|Answer:)/i)
    .map((s) => s.trim())
    .filter(Boolean);

  // If format didn't have "Step X:", split by newlines
  const steps = parsedSteps.length > 1 ? parsedSteps : solutionText.split('\n\n').filter(Boolean);

  const totalSteps = steps.length;
  const isComplete = currentStepIndex >= totalSteps || showFinalAnswer;

  const handleNextStep = () => {
    if (currentStepIndex < totalSteps) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      setShowFinalAnswer(true);
    }
  };

  const handleRestart = () => {
    setCurrentStepIndex(0);
    setShowFinalAnswer(false);
    setShowAlternative(false);
  };

  const handleSwitchExample = (idx: number) => {
    setActiveExampleIdx(idx);
    setCurrentStepIndex(0);
    setShowFinalAnswer(false);
    setShowAlternative(false);
  };

  return (
    <div className="space-y-6 py-4">
      {/* Header */}
      <div className="space-y-1">
        <h3 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal tracking-tight">
          Step-by-Step Problem Walkthrough
        </h3>
        <p className="font-sans text-base text-[#595E70]">
          Work through examination problems sequentially. Reveal each analytical step to verify your deduction before checking the final answer.
        </p>
      </div>

      {/* Example Switcher Navigation (If multiple examples exist) */}
      {examples.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {examples.map((ex, idx) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => handleSwitchExample(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-sans transition-none cursor-pointer whitespace-nowrap ${
                activeExampleIdx === idx
                  ? 'bg-[#171B3A] text-white font-medium'
                  : 'bg-white hover:bg-[#F1F2F6] text-[#171B3A]'
              }`}
            >
              Problem 0{idx + 1}
            </button>
          ))}
        </div>
      )}

      {/* Main Walkthrough Container */}
      <div className="space-y-6 max-w-3xl">
        {/* Problem Statement Card */}
        <div className="space-y-3 bg-[#F8F9FF] p-6 rounded-2xl">
          <div className="flex items-center justify-between text-xs font-mono text-[#858B9B]">
            <span className="uppercase tracking-widest text-[#1E3A8A] font-semibold">
              Problem Statement
            </span>
            <span className="capitalize">{currentExample.difficulty} Difficulty</span>
          </div>

          <p className="font-serif text-xl sm:text-2xl text-[#171B3A] leading-relaxed whitespace-pre-line">
            {currentExample.question_text}
          </p>

          {currentExample.question_latex && (
            <div className="pt-2 flex justify-center">
              <MathRenderer content={currentExample.question_latex} />
            </div>
          )}
        </div>

        {/* Sequential Step Reveals */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#858B9B]">
            <span>Solution Progression</span>
            <span>
              {Math.min(currentStepIndex, totalSteps)} of {totalSteps} Steps Revealed
            </span>
          </div>

          {currentStepIndex === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl space-y-3">
              <HelpCircle className="w-8 h-8 text-[#A3A8B5] mx-auto" aria-hidden="true" />
              <p className="font-sans text-sm sm:text-base text-[#595E70] max-w-md mx-auto">
                Read the problem carefully. Try isolating the key variables, then click below to reveal Step 1.
              </p>
              <button
                type="button"
                onClick={handleNextStep}
                className="px-5 py-2.5 bg-[#171B3A] text-white rounded-xl text-sm font-sans hover:bg-[#DF6951] transition-none cursor-pointer inline-flex items-center gap-1.5"
              >
                <span>Reveal Step 1</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {steps.slice(0, currentStepIndex).map((stepText, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-white rounded-xl space-y-1 transition-none"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#171B3A] text-white font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="font-serif text-lg text-[#171B3A] font-medium">
                      Step {idx + 1}
                    </span>
                  </div>
                  <p className="font-sans text-base text-[#33384B] leading-relaxed pt-1 pl-8 whitespace-pre-line">
                    {stepText.replace(/^Step \d+:?\s*/i, '')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Walkthrough Navigation Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-sans text-[#858B9B] hover:text-[#171B3A] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Restart Walkthrough</span>
          </button>

          <div className="flex items-center gap-2">
            {!isComplete && currentStepIndex > 0 && (
              <button
                type="button"
                onClick={handleNextStep}
                className="px-5 py-2.5 bg-[#171B3A] text-white rounded-xl text-sm font-sans hover:bg-[#DF6951] transition-none cursor-pointer flex items-center gap-1.5"
              >
                <span>
                  {currentStepIndex === totalSteps - 1 ? 'Reveal Final Answer' : `Reveal Step ${currentStepIndex + 1}`}
                </span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            {!isComplete && currentStepIndex > 0 && (
              <button
                type="button"
                onClick={() => setShowFinalAnswer(true)}
                className="px-4 py-2.5 bg-[#F1F2F6] text-[#171B3A] rounded-xl text-sm font-sans hover:bg-[#E5E7EB] transition-none cursor-pointer flex items-center gap-1.5"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>Show All Steps</span>
              </button>
            )}
          </div>
        </div>

        {/* Alternative Approach (Why other approaches work or fail) */}
        {currentExample.alternative_solution && isComplete && (
          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAlternative(!showAlternative)}
              className="flex items-center gap-2 text-sm font-sans text-[#1E3A8A] font-medium hover:underline cursor-pointer"
            >
              <GitBranch className="w-4 h-4" aria-hidden="true" />
              <span>
                {showAlternative ? 'Hide Alternative Speed Approach' : 'View Alternative Speed Approach (Shortcut)'}
              </span>
            </button>

            {showAlternative && (
              <div className="p-5 bg-[#EEF2FF] rounded-xl space-y-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#1E3A8A] font-semibold block">
                  Speed Optimization Analysis
                </span>
                <p className="font-sans text-base text-[#1E3A8A] leading-relaxed whitespace-pre-line">
                  {currentExample.alternative_solution}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Key Takeaway */}
        {currentExample.key_takeaway && isComplete && (
          <div className="p-5 bg-[#ECFDF5] rounded-xl flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-0.5 text-sm font-sans">
              <span className="font-serif font-semibold text-[#065F46] block text-base">
                Core Examination Takeaway
              </span>
              <p className="text-[#065F46] leading-relaxed">
                {currentExample.key_takeaway}
              </p>
            </div>
          </div>
        )}

        {/* Previous / Next Example Buttons */}
        {examples.length > 1 && (
          <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
            <button
              type="button"
              onClick={() => handleSwitchExample(Math.max(0, activeExampleIdx - 1))}
              disabled={activeExampleIdx === 0}
              className={`flex items-center gap-1.5 text-xs font-sans ${
                activeExampleIdx === 0
                  ? 'text-[#A3A8B5] cursor-not-allowed'
                  : 'text-[#171B3A] hover:text-[#DF6951] cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous Problem</span>
            </button>

            <span className="font-mono text-xs text-[#858B9B]">
              Problem {activeExampleIdx + 1} of {examples.length}
            </span>

            <button
              type="button"
              onClick={() => handleSwitchExample(Math.min(examples.length - 1, activeExampleIdx + 1))}
              disabled={activeExampleIdx === examples.length - 1}
              className={`flex items-center gap-1.5 text-xs font-sans ${
                activeExampleIdx === examples.length - 1
                  ? 'text-[#A3A8B5] cursor-not-allowed'
                  : 'text-[#171B3A] hover:text-[#DF6951] cursor-pointer'
              }`}
            >
              <span>Next Problem</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
