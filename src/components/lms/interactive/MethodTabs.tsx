'use client';

import React, { useState } from 'react';
import { Clock, CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';
import { LearningMethod } from '@/lib/lms/types';
import { MathRenderer } from '@/components/ui/MathRenderer';

interface MethodTabsProps {
  methods: LearningMethod[];
}

export function MethodTabs({ methods }: MethodTabsProps) {
  const [activeTabIdx, setActiveTabIdx] = useState(0);

  if (!methods || methods.length === 0) return null;

  const currentMethod = methods[activeTabIdx] || methods[0]!;

  return (
    <div className="space-y-6 py-4">
      {/* Section Header */}
      <div className="space-y-1">
        <h3 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal tracking-tight">
          Alternative Solving Techniques
        </h3>
        <p className="font-sans text-base text-[#595E70]">
          Compare standard rigorous algorithms against rapid mental shortcuts. Switch tabs to inspect step-by-step execution.
        </p>
      </div>

      {/* Method Tabs Switcher - Unboxed, Clean */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {methods.map((method, idx) => {
          const isActive = activeTabIdx === idx;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => setActiveTabIdx(idx)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-sans transition-none cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-[#171B3A] text-white font-medium shadow-sm'
                  : 'bg-white hover:bg-[#F1F2F6] text-[#171B3A]'
              }`}
            >
              <span>{method.name}</span>
              {method.time_complexity_seconds && (
                <span
                  className={`text-xs px-1.5 py-0.5 rounded font-mono ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[#F1F2F6] text-[#858B9B]'
                  }`}
                >
                  ~{method.time_complexity_seconds}s
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Method Details Container */}
      <div className="space-y-6 max-w-3xl">
        {/* Method Introduction & When to Use It */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 bg-[#171B3A] text-white text-xs font-mono font-semibold uppercase rounded">
              {currentMethod.approach_type === 'shortcut'
                ? 'High-Speed Elimination'
                : 'Foundational Proof'}
            </span>
            {currentMethod.time_complexity_seconds && (
              <span className="flex items-center gap-1 text-xs font-sans text-[#858B9B]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Target Solving Speed: {currentMethod.time_complexity_seconds} seconds</span>
              </span>
            )}
          </div>

          <h4 className="font-serif text-2xl text-[#171B3A] font-medium">
            {currentMethod.name}
          </h4>

          {currentMethod.description && (
            <p className="font-sans text-base text-[#33384B] leading-relaxed">
              {currentMethod.description}
            </p>
          )}

          {currentMethod.formula && (
            <div className="p-4 bg-[#F8F9FF] rounded-xl flex items-center justify-center">
              <MathRenderer content={currentMethod.formula} />
            </div>
          )}
        </div>

        {/* Step-by-Step Procedure */}
        {currentMethod.steps && currentMethod.steps.length > 0 && (
          <div className="space-y-3 pt-2">
            <div className="font-mono text-xs uppercase tracking-widest text-[#858B9B]">
              Execution Workflow
            </div>

            <div className="space-y-3">
              {currentMethod.steps.map((stepItem, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-white rounded-xl flex items-start gap-4 transition-none"
                >
                  <span className="w-7 h-7 rounded-full bg-[#171B3A] text-white font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                    {stepItem.step || idx + 1}
                  </span>
                  <div className="font-sans text-base text-[#171B3A] pt-0.5 leading-relaxed">
                    {stepItem.action}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pros & Cons / Common Pitfalls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {currentMethod.pros && currentMethod.pros.length > 0 && (
            <div className="p-5 bg-[#ECFDF5] rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#065F46] uppercase">
                <CheckCircle2 className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                <span>Competitive Advantages</span>
              </div>
              <ul className="space-y-1.5 list-disc list-inside text-sm text-[#065F46] font-sans">
                {currentMethod.pros.map((p, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {currentMethod.cons && currentMethod.cons.length > 0 && (
            <div className="p-5 bg-[#FEF2F2] rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#991B1B] uppercase">
                <AlertTriangle className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                <span>Common Errors & Limitations</span>
              </div>
              <ul className="space-y-1.5 list-disc list-inside text-sm text-[#991B1B] font-sans">
                {currentMethod.cons.map((c, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* When to Deploy this Technique */}
        <div className="p-4 bg-[#FFFBEB] rounded-xl flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 text-sm font-sans">
            <span className="font-serif font-semibold text-[#171B3A] block">
              Strategic Exam Recommendation
            </span>
            <p className="text-[#78350F] leading-relaxed">
              {currentMethod.approach_type === 'shortcut'
                ? 'Deploy during high-speed preliminary phases (SSC CGL Tier-1, Banking Prelims) where solving each question in under 20 seconds is critical.'
                : 'Deploy during descriptive papers, complex 4+ premise deductions, or when negative marking risk is high.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
