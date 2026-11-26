'use client';

import React, { useState } from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { ScenarioExample } from '@/lib/lms/types';
import { PracticeQuestionItem } from './LessonPracticeEngine';

interface ScenarioPracticePanelProps {
  scenarios: ScenarioExample[];
  questions?: PracticeQuestionItem[];
}

export function ScenarioPracticePanel({ scenarios, questions = [] }: ScenarioPracticePanelProps) {
  const [activeScenarioIndex, setActiveScenarioIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState<Record<string, boolean>>({});

  if (scenarios.length === 0) return null;

  const currentScenario = scenarios[activeScenarioIndex];

  return (
    <div className="border border-[#E5E7EB] bg-white p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#F1F3F9] pb-4">
        <div className="flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
          <h3 className="font-serif text-xl text-[#171B3A] font-medium">
            Applied Scenario Simulation
          </h3>
        </div>
        {scenarios.length > 1 && (
          <div className="flex items-center gap-1">
            {scenarios.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveScenarioIndex(idx)}
                className={`w-6 h-6 font-mono text-[11px] border transition-none cursor-pointer ${
                  activeScenarioIndex === idx
                    ? 'border-[#171B3A] bg-[#171B3A] text-white'
                    : 'border-[#E5E7EB] bg-white text-[#858B9B] hover:text-[#171B3A]'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Scenario Narrative Anchor */}
      {currentScenario && (
        <div className="p-5 bg-[#F8F9FF] border-l-2 border-[#D97706] space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#D97706] font-semibold">
              Context Domain: {currentScenario.domain}
            </span>
            <span className="font-serif text-sm text-[#171B3A] font-medium">
              {currentScenario.title}
            </span>
          </div>
          <p className="font-sans text-sm text-[#171B3A] leading-relaxed">
            {currentScenario.narrative}
          </p>
          <div className="pt-2 text-xs text-[#858B9B]">
            <span className="font-medium text-[#171B3A]">Objective: </span>
            {currentScenario.concept_applied}
          </div>
        </div>
      )}

      {/* Associated Practice Questions */}
      {questions.length > 0 && (
        <div className="space-y-6 pt-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A3A8B5] block">
            Contextual Assessment Questions
          </span>
          <div className="space-y-4">
            {questions.map((q, qIdx) => {
              const selectedOptionId = selectedAnswers[q.id];
              const isEvaluated = showFeedback[q.id];

              return (
                <div key={q.id} className="p-4 border border-[#E5E7EB] bg-white space-y-3">
                  <p className="font-serif text-sm text-[#171B3A]">
                    <span className="font-mono text-xs text-[#858B9B] mr-2">Q{qIdx + 1}.</span>
                    {q.question_text}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {q.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                        className={`text-left p-2.5 border text-xs font-sans transition-none ${
                          selectedOptionId === opt.id
                            ? 'border-[#171B3A] bg-[#F8F9FF] text-[#171B3A]'
                            : 'border-[#E5E7EB] bg-white hover:border-[#CBD5E1] text-[#171B3A]'
                        }`}
                      >
                        {opt.option_text}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      disabled={!selectedOptionId}
                      onClick={() => setShowFeedback((prev) => ({ ...prev, [q.id]: true }))}
                      className="px-3 py-1 bg-[#171B3A] text-white text-[11px] font-mono uppercase tracking-wider disabled:opacity-30 cursor-pointer"
                    >
                      Verify
                    </button>
                    {isEvaluated && (
                      <span className="font-mono text-xs text-[#059669] flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                        Logged for review
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
