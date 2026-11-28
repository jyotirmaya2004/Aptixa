'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { MathRenderer } from '@/components/ui/MathRenderer';
import { InteractiveVennDiagram, type PropositionType } from '../interactive/InteractiveVennDiagram';
import type { VisualSequence } from './session-data';
import { cn } from '@/lib/utils';

export interface SlideTemplateProps {
  slide: VisualSequence;
  isRevealed: boolean;
  onToggleReveal: () => void;
  revealedStepCount: number;
  onStepChange: (nextCount: number) => void;
  onJumpToTasks?: () => void;
}

/** Compact helper keeping prose short and visual-first (max 140 chars unless needed). */
function concise(text: string | undefined, maxLen = 140): string {
  if (!text) return '';
  if (text.length <= maxLen) return text;
  const firstSentence = text.split(/(?<=[.!?])\s+/)[0] || text;
  if (firstSentence.length <= maxLen) return firstSentence;
  return `${firstSentence.slice(0, maxLen - 1).trimEnd()}…`;
}

function ConceptPill({ text, color = 'coral' }: { text: string; color?: 'coral' | 'blue' | 'emerald' | 'navy' }) {
  const map = {
    coral: 'bg-[#FEF2EE] text-[#DF6951]',
    blue: 'bg-[#EFF6FF] text-[#1D4ED8]',
    emerald: 'bg-[#ECFDF5] text-[#059669]',
    navy: 'bg-[#EEF1F8] text-[#171B3A]',
  };
  return (
    <span className={cn('inline-block px-4 py-1.5 rounded-full font-display text-xs sm:text-sm font-semibold tracking-wide', map[color])}>
      {text}
    </span>
  );
}

/**
 * Template A — Concept Hook (Centered, interactive visual tiles, minimal text)
 */
export function ConceptHookSlide({
  slide,
  isRevealed,
  onToggleReveal,
}: SlideTemplateProps) {
  const [selectedPart, setSelectedPart] = useState(0);
  const parts = slide.content.interactiveParts || [];

  return (
    <div className="w-full max-w-3xl mx-auto text-center flex flex-col items-center space-y-7">
      <ConceptPill text={slide.subtitle || slide.title} color="coral" />

      <h2 className="font-display text-3xl sm:text-5xl text-[#171B3A] font-semibold leading-[1.2] tracking-tight max-w-2xl">
        <MathRenderer content={concise(slide.content.heroStatement || slide.title, 120)} />
      </h2>

      {slide.content.explanation && (
        <div className="w-full flex flex-col items-center space-y-5">
          <button
            type="button"
            onClick={onToggleReveal}
            aria-expanded={isRevealed}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EEF1F8] hover:bg-[#E1E6F4] text-sm sm:text-base font-display font-medium text-[#171B3A] transition-colors motion-reduce:transition-none cursor-pointer"
          >
            {isRevealed ? (
              <EyeOff className="w-4 h-4 text-[#DF6951]" aria-hidden="true" />
            ) : (
              <Eye className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
            )}
            <span>{isRevealed ? 'Hide Visual Cue' : 'Explore Visual Insight (Space)'}</span>
          </button>

          {isRevealed && (
            <div className="w-full space-y-5 pt-1">
              <div className="mx-auto max-w-xl px-6 py-4 rounded-2xl bg-[#EFF6FF]/85">
                <p className="font-sans text-lg sm:text-xl text-[#1E3A8A] leading-relaxed">
                  <MathRenderer content={concise(slide.content.explanation, 160)} />
                </p>
              </div>

              {parts.length > 0 && (
                <div className="flex flex-col items-center space-y-3">
                  <div className="flex flex-wrap justify-center gap-2.5">
                    {parts.map((part, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedPart(idx)}
                        className={cn(
                          'px-4 py-2 rounded-full font-display text-sm sm:text-base font-medium transition-colors cursor-pointer',
                          selectedPart === idx
                            ? 'bg-[#171B3A] text-white'
                            : 'bg-[#FEF2EE] text-[#DF6951] hover:bg-[#FDE2DA]'
                        )}
                      >
                        {part.label}
                      </button>
                    ))}
                  </div>
                  {parts[selectedPart] && (
                    <div className="max-w-lg px-5 py-3.5 rounded-2xl bg-[#ECFDF5]/80 text-base sm:text-lg font-sans text-[#065F46]">
                      <MathRenderer content={concise(parts[selectedPart]!.text, 130)} />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Template B — Core Explanation (Centered visual pills + concise interactive nodes)
 */
export function CoreExplanationSlide({ slide }: SlideTemplateProps) {
  const parts = slide.content.interactiveParts || [];
  const points = slide.content.supportingPoints || [];
  const [activeTermIdx, setActiveTermIdx] = useState<number>(0);
  const [checkedPoints, setCheckedPoints] = useState<Set<number>>(() => new Set());

  const togglePoint = (idx: number) => {
    setCheckedPoints((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div className="w-full max-w-3xl mx-auto text-center flex flex-col items-center space-y-6">
      <ConceptPill text={slide.subtitle || 'Core Concept'} color="blue" />

      <h2 className="font-display text-3xl sm:text-[2.6rem] text-[#171B3A] font-semibold leading-tight max-w-2xl">
        <MathRenderer content={concise(slide.content.heroStatement || slide.title, 110)} />
      </h2>

      {slide.content.explanation && (
        <div className="max-w-2xl px-6 py-4 rounded-2xl bg-[#EEF1F8]/75">
          <p className="font-sans text-lg sm:text-xl text-[#171B3A] leading-relaxed">
            <MathRenderer content={concise(slide.content.explanation, 170)} />
          </p>
        </div>
      )}

      {/* Interactive Checkable Concept Chips (less text, tactile engagement) */}
      {points.length > 0 && (
        <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          {points.slice(0, 6).map((pt, idx) => {
            const isChecked = checkedPoints.has(idx);
            const chipColor = idx % 3 === 0 ? 'bg-[#EFF6FF]/80' : idx % 3 === 1 ? 'bg-[#FEF2EE]/80' : 'bg-[#ECFDF5]/80';
            return (
              <button
                key={idx}
                type="button"
                onClick={() => togglePoint(idx)}
                className={cn(
                  'p-4 rounded-2xl flex items-start gap-3 transition-colors cursor-pointer text-base sm:text-lg font-sans',
                  isChecked ? 'bg-[#171B3A] text-white' : `${chipColor} text-[#171B3A] hover:opacity-90`
                )}
              >
                <span
                  className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center font-display text-xs font-bold shrink-0 mt-1',
                    isChecked ? 'bg-[#059669] text-white' : 'bg-white text-[#1D4ED8]'
                  )}
                >
                  {isChecked ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                </span>
                <span className="leading-snug">
                  <MathRenderer content={concise(pt, 100)} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {slide.content.highlightedStatement && (
        <div className="px-5 py-3 rounded-2xl bg-[#FEF2EE]/85 font-display text-lg sm:text-xl text-[#DF6951] font-medium">
          <MathRenderer content={concise(slide.content.highlightedStatement, 120)} />
        </div>
      )}

      {parts.length > 0 && (
        <div className="w-full max-w-xl flex flex-col items-center space-y-3 pt-1">
          <div className="flex flex-wrap justify-center gap-2">
            {parts.map((part, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveTermIdx(idx)}
                className={cn(
                  'px-4 py-1.5 rounded-full font-display text-sm sm:text-base font-medium transition-colors cursor-pointer',
                  activeTermIdx === idx
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-[#EEF1F8] text-[#171B3A] hover:bg-[#DBEAFE]'
                )}
              >
                {part.label}
              </button>
            ))}
          </div>
          {parts[activeTermIdx] && (
            <div className="w-full px-5 py-3.5 rounded-2xl bg-[#EFF6FF]/85 text-base sm:text-lg text-[#1E3A8A]">
              <MathRenderer content={concise(parts[activeTermIdx]!.text, 140)} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Template C — Formula or Rule (Centered visual equation + clickable variables + tap-to-reveal example)
 */
export function FormulaRuleSlide({ slide }: SlideTemplateProps) {
  const [selectedVarIdx, setSelectedVarIdx] = useState(0);
  const [showEx, setShowEx] = useState(false);

  const formulaRaw = slide.content.governingFormula || '';
  const hasMathDelimiters = formulaRaw.includes('$');
  const renderedFormula =
    formulaRaw && !hasMathDelimiters && /[\\^_{}]|=/.test(formulaRaw)
      ? `$$${formulaRaw}$$`
      : formulaRaw;

  const vars = slide.content.formulaVariables || [];

  return (
    <div className="w-full max-w-4xl mx-auto text-center flex flex-col items-center space-y-6">
      <ConceptPill text={slide.subtitle || 'Visual Rule'} color="coral" />

      <h2 className="font-display text-3xl sm:text-[2.6rem] text-[#171B3A] font-semibold leading-tight max-w-2xl">
        {slide.content.heroStatement || slide.title}
      </h2>

      {renderedFormula && (
        <div className="px-7 py-5 bg-[#EEF1F8]/90 rounded-3xl overflow-x-auto max-w-full">
          <div className="font-display text-2xl sm:text-4xl text-[#171B3A] font-medium">
            <MathRenderer content={renderedFormula} />
          </div>
        </div>
      )}

      {/* Interactive Formula Component Selector */}
      {vars.length > 0 && (
        <div className="flex flex-col items-center space-y-3 w-full max-w-xl">
          <div className="flex flex-wrap justify-center gap-2">
            {vars.map((v, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedVarIdx(idx)}
                className={cn(
                  'px-4 py-1.5 rounded-full font-display text-base font-semibold transition-colors cursor-pointer',
                  selectedVarIdx === idx
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE]'
                )}
              >
                <MathRenderer content={v.symbol} />
              </button>
            ))}
          </div>
          {vars[selectedVarIdx] && (
            <p className="px-5 py-3 rounded-2xl bg-[#EFF6FF]/75 text-base sm:text-lg font-sans text-[#1E3A8A]">
              {vars[selectedVarIdx]!.meaning}
            </p>
          )}
        </div>
      )}

      {/* Visual When-To-Use / Skip Chips */}
      {(slide.content.whenToUse || slide.content.whenNotToUse) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl text-left">
          {slide.content.whenToUse && (
            <div className="p-4 rounded-2xl bg-[#ECFDF5]/85 space-y-1">
              <span className="font-display text-xs uppercase tracking-wider text-[#059669] font-bold block">
                Best When
              </span>
              <p className="font-sans text-base text-[#065F46] leading-snug">
                {concise(slide.content.whenToUse, 100)}
              </p>
            </div>
          )}
          {slide.content.whenNotToUse && (
            <div className="p-4 rounded-2xl bg-[#FEF2EE]/85 space-y-1">
              <span className="font-display text-xs uppercase tracking-wider text-[#DF6951] font-bold block">
                Watch Out
              </span>
              <p className="font-sans text-base text-[#9A3412] leading-snug">
                {concise(slide.content.whenNotToUse, 100)}
              </p>
            </div>
          )}
        </div>
      )}

      {slide.content.simpleExample && (
        <div className="flex flex-col items-center space-y-3">
          <button
            type="button"
            onClick={() => setShowEx((p) => !p)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FEF2EE] text-[#DF6951] hover:bg-[#FDE2DA] text-sm sm:text-base font-display font-semibold cursor-pointer"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>{showEx ? 'Hide Example' : 'Tap to See Live Example'}</span>
          </button>
          {showEx && (
            <div className="px-6 py-4 rounded-2xl bg-[#ECFDF5]/80 max-w-xl text-base sm:text-lg text-[#065F46] whitespace-pre-line">
              <MathRenderer content={concise(slide.content.simpleExample, 160)} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Template D — Relationship Visualization & Interactive All-Cases Explorer (Centered visual flows)
 */
export function RelationshipVisualizationSlide({ slide }: SlideTemplateProps) {
  const [selectedPairIdx, setSelectedPairIdx] = useState<number>(0);
  const [analogyTab, setAnalogyTab] = useState<'word' | 'number' | 'alphabet'>('word');
  const [showMissing, setShowMissing] = useState(false);
  const [activeProposition, setActiveProposition] = useState<PropositionType>('A');
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [showTrap, setShowTrap] = useState(false);

  const pairs = slide.content.relationPairs || [];
  const selectedPair = pairs[selectedPairIdx] || pairs[0];
  const explorerCases = slide.content.caseExplorer?.cases || [];
  const selectedCase = explorerCases[activeCaseIdx] || explorerCases[0];

  const caseColors = {
    navy: 'bg-[#EEF1F8]/90 text-[#171B3A]',
    coral: 'bg-[#FEF2EE]/90 text-[#9A3412]',
    blue: 'bg-[#EFF6FF]/90 text-[#1E3A8A]',
    emerald: 'bg-[#ECFDF5]/90 text-[#065F46]',
  } as const;

  return (
    <div className="w-full max-w-4xl mx-auto text-center flex flex-col items-center space-y-6">
      <ConceptPill text={slide.subtitle || 'Visual Concept'} color="blue" />

      <h2 className="font-display text-3xl sm:text-[2.6rem] text-[#171B3A] font-semibold leading-tight max-w-2xl">
        {slide.content.heroStatement || slide.title}
      </h2>

      {/* Interactive All Possible Cases Visual Explorer */}
      {explorerCases.length > 0 && selectedCase && (
        <div className="w-full flex flex-col items-center space-y-4">
          <div className="flex flex-wrap justify-center gap-2">
            {explorerCases.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCaseIdx(idx)}
                className={cn(
                  'px-4 py-2 rounded-full font-display text-sm sm:text-base font-medium transition-colors cursor-pointer',
                  idx === activeCaseIdx
                    ? 'bg-[#171B3A] text-white'
                    : 'bg-[#EEF1F8] text-[#171B3A] hover:bg-[#DBEAFE]'
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div
            className={cn(
              'w-full max-w-2xl p-6 rounded-3xl space-y-4 transition-colors',
              caseColors[selectedCase.color || 'navy']
            )}
          >
            <div className="flex items-center justify-center gap-2.5 flex-wrap">
              <span className="font-display text-xl sm:text-2xl font-semibold text-[#171B3A]">
                {selectedCase.label}
              </span>
              {selectedCase.badge && (
                <span className="px-3 py-0.5 rounded-full bg-white text-[#DF6951] font-display text-xs font-semibold">
                  {selectedCase.badge}
                </span>
              )}
            </div>

            {/* Visual Rule -> Example Flow */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <div className="p-4 rounded-2xl bg-white/75 space-y-1">
                <span className="font-display text-xs font-bold text-[#1D4ED8] uppercase block">
                  Rule
                </span>
                <p className="font-sans text-sm sm:text-base text-[#171B3A] leading-snug">
                  <MathRenderer content={concise(selectedCase.rule, 110)} />
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/75 space-y-1">
                <span className="font-display text-xs font-bold text-[#059669] uppercase block">
                  Example
                </span>
                <p className="font-sans text-sm sm:text-base text-[#065F46] leading-snug">
                  <MathRenderer content={concise(selectedCase.example, 110)} />
                </p>
              </div>
            </div>

            {selectedCase.caution && (
              <p className="font-display text-xs sm:text-sm font-medium text-[#DF6951]">
                Trap: {concise(selectedCase.caution, 90)}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Interactive Analogy Bridge Diagram */}
      {slide.content.diagramType === 'analogy_bridge' && (
        <div className="w-full flex flex-col items-center space-y-4">
          <div className="flex flex-wrap justify-center gap-2">
            {(['word', 'number', 'alphabet'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setAnalogyTab(tab);
                  setShowMissing(false);
                }}
                className={cn(
                  'px-4 py-1.5 rounded-full font-display text-xs sm:text-sm font-medium capitalize cursor-pointer transition-colors',
                  analogyTab === tab
                    ? 'bg-[#171B3A] text-white'
                    : 'bg-[#EEF1F8] text-[#5E6282] hover:text-[#171B3A]'
                )}
              >
                {tab} Pattern
              </button>
            ))}
          </div>

          <div className="w-full max-w-2xl p-6 rounded-3xl bg-[#EEF1F8]/80 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2.5">
              <span className="px-4 py-2 rounded-2xl bg-white font-display text-lg font-semibold text-[#171B3A]">
                {analogyTab === 'word' ? 'Ammeter' : analogyTab === 'number' ? '6' : 'AZ'}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#FEF2EE] font-display text-xs font-semibold text-[#DF6951]">
                {analogyTab === 'word' ? 'measures' : analogyTab === 'number' ? 'n³+n' : 'sum 27'}
              </span>
              <span className="px-4 py-2 rounded-2xl bg-[#EFF6FF] font-display text-lg font-semibold text-[#1D4ED8]">
                {analogyTab === 'word' ? 'Current' : analogyTab === 'number' ? '222' : 'BY'}
              </span>
            </div>

            <span className="font-display text-2xl text-[#DF6951] font-bold" aria-hidden="true">
              ::
            </span>

            <div className="flex items-center gap-2.5">
              <span className="px-4 py-2 rounded-2xl bg-white font-display text-lg font-semibold text-[#171B3A]">
                {analogyTab === 'word' ? 'Hygrometer' : analogyTab === 'number' ? '7' : 'CX'}
              </span>
              <ArrowRight className="w-4 h-4 text-[#059669]" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setShowMissing((prev) => !prev)}
                className="px-4 py-2 rounded-2xl bg-[#ECFDF5] font-display text-lg font-bold text-[#059669] hover:bg-[#D1FAE5] cursor-pointer transition-colors"
              >
                {showMissing
                  ? analogyTab === 'word'
                    ? 'Humidity'
                    : analogyTab === 'number'
                    ? '350'
                    : 'DW'
                  : 'Tap Answer ?'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Euler-Venn Visualizer */}
      {slide.content.diagramType === 'euler_venn' && (
        <div className="w-full flex flex-col items-center space-y-4">
          <div className="flex flex-wrap justify-center gap-2">
            {(['A', 'E', 'I', 'O'] as PropositionType[]).map((prop) => (
              <button
                key={prop}
                type="button"
                onClick={() => setActiveProposition(prop)}
                className={cn(
                  'px-4 py-1.5 rounded-full font-display text-xs sm:text-sm font-medium cursor-pointer transition-colors',
                  activeProposition === prop
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-[#EFF6FF] text-[#1E3A8A] hover:bg-[#DBEAFE]'
                )}
              >
                {prop === 'A' ? 'All' : prop === 'E' ? 'No' : prop === 'I' ? 'Some' : 'Some Not'}
              </button>
            ))}
          </div>
          <div className="w-full max-w-md mx-auto">
            <InteractiveVennDiagram
              proposition={activeProposition}
              subjectLabel="Subject (S)"
              predicateLabel="Predicate (P)"
              interactive
            />
          </div>
        </div>
      )}

      {/* Interactive Visual Relation Flow + Clickable Node Chips */}
      {pairs.length > 0 && selectedPair && (
        <div className="w-full flex flex-col items-center space-y-5">
          {/* Highlighted Center Visual Bridge */}
          <div className="w-full max-w-2xl p-6 rounded-3xl bg-[#EEF1F8]/85 flex flex-col items-center space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="px-4 py-2 rounded-2xl bg-white font-display text-xl sm:text-2xl font-semibold text-[#171B3A]">
                {selectedPair.termA}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FEF2EE] font-display text-xs sm:text-sm font-semibold text-[#DF6951]">
                {selectedPair.relation}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span className="px-4 py-2 rounded-2xl bg-[#EFF6FF] font-display text-xl sm:text-2xl font-semibold text-[#1D4ED8]">
                {selectedPair.termB}
              </span>
            </div>
            {selectedPair.note && (
              <span className="font-sans text-base text-[#059669] font-medium">
                {concise(selectedPair.note, 90)}
              </span>
            )}
          </div>

          {/* Clickable Pair Selector Chips (Less visual noise, 100% interactive) */}
          <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl">
            {pairs.map((pair, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedPairIdx(idx)}
                className={cn(
                  'px-4 py-2 rounded-full font-display text-sm sm:text-base font-medium transition-colors cursor-pointer',
                  selectedPairIdx === idx
                    ? 'bg-[#171B3A] text-white'
                    : 'bg-[#F1F3FA] text-[#171B3A] hover:bg-[#E2E7F5]'
                )}
              >
                {pair.termA} : {pair.termB}
              </button>
            ))}
          </div>
        </div>
      )}

      {slide.content.imageUrl && (
        <div className="max-w-lg mx-auto">
          <Image
            src={slide.content.imageUrl}
            alt={slide.title}
            width={680}
            height={380}
            className="w-full h-auto rounded-2xl object-contain"
          />
        </div>
      )}

      {slide.content.trapInsight && (
        <div className="flex flex-col items-center space-y-2">
          <button
            type="button"
            onClick={() => setShowTrap((prev) => !prev)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-display font-medium text-[#DF6951] hover:text-[#171B3A] cursor-pointer"
          >
            <Lightbulb className="w-4 h-4" aria-hidden="true" />
            <span>{showTrap ? 'Hide Trap Check' : `Watch Out: ${slide.content.trapInsight.trapName}`}</span>
          </button>
          {showTrap && (
            <div className="rounded-2xl bg-[#FEF2EE]/90 px-5 py-3.5 max-w-xl text-sm font-sans text-[#9A3412]">
              <p className="font-medium">{concise(slide.content.trapInsight.speedRule, 120)}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Template E — Worked Example (Centered interactive visual step walkthrough)
 */
export function WorkedExampleSlide({
  slide,
  revealedStepCount,
  onStepChange,
}: SlideTemplateProps) {
  const ex = slide.content.exampleProblem;
  if (!ex) return null;

  const totalSteps = ex.steps.length;
  const allStepsRevealed = revealedStepCount >= totalSteps;

  return (
    <div className="w-full max-w-3xl mx-auto text-center flex flex-col items-center space-y-6">
      <ConceptPill text={slide.subtitle || 'Worked Example'} color="blue" />

      <div className="w-full p-6 rounded-3xl bg-[#EEF1F8]/80 font-display text-2xl sm:text-3xl text-[#171B3A] font-medium leading-snug whitespace-pre-line">
        <MathRenderer content={ex.statement} />
      </div>

      {/* Step Progress Nodes */}
      <div className="w-full space-y-3 text-left">
        {ex.steps.slice(0, revealedStepCount).map((step, idx) => (
          <div key={idx} className="rounded-2xl bg-[#EFF6FF]/80 p-4 space-y-1">
            <span className="font-display text-xs font-bold text-[#1D4ED8] uppercase block">
              Step {step.stepNumber}
            </span>
            <p className="font-sans text-base sm:text-lg text-[#171B3A] leading-snug whitespace-pre-line">
              <MathRenderer content={concise(step.explanation, 150)} />
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {revealedStepCount > 0 && (
          <button
            type="button"
            onClick={() => onStepChange(Math.max(0, revealedStepCount - 1))}
            className="px-4 py-2 rounded-full bg-[#EEF1F8] text-xs font-display font-medium text-[#5E6282] hover:text-[#171B3A] cursor-pointer"
          >
            Back Step
          </button>
        )}
        {!allStepsRevealed && (
          <button
            type="button"
            onClick={() => onStepChange(Math.min(totalSteps, revealedStepCount + 1))}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#171B3A] text-white hover:bg-[#DF6951] text-sm font-display font-medium transition-colors cursor-pointer"
          >
            <span>
              {revealedStepCount === 0
                ? 'Start Solution (Space)'
                : `Step ${revealedStepCount + 1} / ${totalSteps}`}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {allStepsRevealed && (
        <div className="w-full rounded-2xl bg-[#ECFDF5]/90 p-5 space-y-1">
          <span className="font-display text-xs uppercase tracking-wider text-[#059669] font-bold block">
            Result
          </span>
          <p className="font-display text-xl sm:text-2xl font-semibold text-[#065F46]">
            <MathRenderer content={ex.finalAnswer} />
          </p>
        </div>
      )}
    </div>
  );
}

/**
 * Template F — Comparison (Centered side-by-side color-coded Do vs Avoid pills)
 */
export function ComparisonSlide({ slide }: SlideTemplateProps) {
  const [focusSide, setFocusSide] = useState<'both' | 'left' | 'right'>('both');
  const left = slide.content.comparisonLeft;
  const right = slide.content.comparisonRight;
  if (!left || !right) return null;

  return (
    <div className="w-full max-w-4xl mx-auto text-center flex flex-col items-center space-y-6">
      <ConceptPill text={slide.subtitle || 'Comparison'} color="emerald" />

      <h2 className="font-display text-2xl sm:text-4xl text-[#171B3A] font-semibold leading-tight max-w-2xl">
        {slide.content.heroStatement || slide.title}
      </h2>

      <div className="flex justify-center gap-2">
        {(['both', 'left', 'right'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setFocusSide(mode)}
            className={cn(
              'px-3.5 py-1.5 rounded-full text-xs font-display font-medium cursor-pointer transition-colors',
              focusSide === mode ? 'bg-[#171B3A] text-white' : 'bg-[#EEF1F8] text-[#5E6282]'
            )}
          >
            {mode === 'both' ? 'Compare Both' : mode === 'left' ? left.title : right.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full text-left">
        {focusSide !== 'right' && (
          <div className={cn('p-5 rounded-3xl bg-[#ECFDF5]/85 space-y-3', focusSide === 'left' && 'md:col-span-2')}>
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[#059669]">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{left.title}</span>
            </div>
            <ul className="space-y-2">
              {left.items.map((item, idx) => (
                <li key={idx} className="text-sm sm:text-base font-sans text-[#065F46] leading-snug">
                  • {concise(item, 95)}
                </li>
              ))}
            </ul>
          </div>
        )}

        {focusSide !== 'left' && (
          <div className={cn('p-5 rounded-3xl bg-[#FEF2EE]/85 space-y-3', focusSide === 'right' && 'md:col-span-2')}>
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[#DF6951]">
              <XCircle className="w-4 h-4" aria-hidden="true" />
              <span>{right.title}</span>
            </div>
            <ul className="space-y-2">
              {right.items.map((item, idx) => (
                <li key={idx} className="text-sm sm:text-base font-sans text-[#9A3412] leading-snug">
                  • {concise(item, 95)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Template G — Exam Trap (Centered visual fallacy flip)
 */
export function ExamTrapSlide({
  slide,
  isRevealed,
  onToggleReveal,
}: SlideTemplateProps) {
  const trap = slide.content.trapInsight;
  if (!trap) return null;

  return (
    <div className="w-full max-w-3xl mx-auto text-center flex flex-col items-center space-y-6">
      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FEF2F2] text-[#DC2626] font-display text-xs font-semibold">
        <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{slide.subtitle || 'Common Trap'}</span>
      </span>

      <h2 className="font-display text-2xl sm:text-4xl text-[#171B3A] font-semibold leading-tight max-w-2xl">
        {trap.trapName}
      </h2>

      {slide.content.heroStatement && (
        <p className="font-sans text-base sm:text-lg text-[#474D5E] max-w-xl">
          {concise(slide.content.heroStatement, 130)}
        </p>
      )}

      <button
        type="button"
        onClick={onToggleReveal}
        aria-expanded={isRevealed}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FEF2EE] text-[#DF6951] hover:bg-[#FDE2DA] text-sm font-display font-semibold cursor-pointer transition-colors"
      >
        <Lightbulb className="w-4 h-4" aria-hidden="true" />
        <span>{isRevealed ? 'Hide Fix' : 'See Trap vs Fix (Space)'}</span>
      </button>

      {isRevealed && (
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          <div className="p-5 rounded-3xl bg-[#FEF2F2]/85 space-y-1.5">
            <span className="font-display text-xs font-bold text-[#DC2626] uppercase block">
              Mistake
            </span>
            <p className="font-sans text-sm text-[#7F1D1D] leading-snug">
              {concise(trap.fallacyExplanation, 120)}
            </p>
          </div>
          <div className="p-5 rounded-3xl bg-[#ECFDF5]/85 space-y-1.5">
            <span className="font-display text-xs font-bold text-[#059669] uppercase block">
              Fix Rule
            </span>
            <p className="font-sans text-sm text-[#065F46] font-medium leading-snug">
              {concise(trap.speedRule || trap.correctReasoning || trap.howToEvade, 120)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Template H — Active Recall (Centered interactive check)
 */
export function ActiveRecallSlide({
  slide,
  isRevealed,
  onToggleReveal,
}: SlideTemplateProps) {
  const recall = slide.content.recallChallenge;
  const [selfCheck, setSelfCheck] = useState<'got_it' | 'review' | null>(null);

  if (!recall) return null;

  return (
    <div className="w-full max-w-3xl mx-auto text-center flex flex-col items-center space-y-6">
      <ConceptPill text={slide.subtitle || 'Quick Check'} color="blue" />

      <h2 className="font-display text-2xl sm:text-4xl text-[#171B3A] font-semibold leading-snug max-w-2xl">
        <MathRenderer content={recall.question} />
      </h2>

      {recall.hint && !isRevealed && (
        <p className="font-sans text-sm text-[#5E6282]">Hint: {recall.hint}</p>
      )}

      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onToggleReveal}
          aria-expanded={isRevealed}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#171B3A] text-white hover:bg-[#DF6951] text-sm font-display font-medium transition-colors cursor-pointer"
        >
          {isRevealed ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
          <span>{isRevealed ? 'Hide' : 'Reveal Answer (Space)'}</span>
        </button>

        {isRevealed && selfCheck && (
          <button
            type="button"
            onClick={() => setSelfCheck(null)}
            className="inline-flex items-center gap-1.5 text-xs font-display text-[#5E6282] hover:text-[#171B3A] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      {isRevealed && (
        <div className="w-full max-w-xl rounded-3xl bg-[#ECFDF5]/85 p-6 space-y-4">
          <p className="font-display text-2xl sm:text-3xl text-[#065F46] font-semibold">
            <MathRenderer content={recall.answer} />
          </p>
          <p className="font-sans text-sm sm:text-base text-[#065F46]/90">
            <MathRenderer content={concise(recall.explanation, 130)} />
          </p>

          <div className="flex justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setSelfCheck('got_it')}
              className={cn(
                'inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-display font-medium cursor-pointer',
                selfCheck === 'got_it' ? 'bg-[#059669] text-white' : 'bg-white text-[#171B3A]'
              )}
            >
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Got It
            </button>
            <button
              type="button"
              onClick={() => setSelfCheck('review')}
              className={cn(
                'px-4 py-1.5 rounded-full text-xs font-display font-medium cursor-pointer',
                selfCheck === 'review' ? 'bg-[#D97706] text-white' : 'bg-white text-[#171B3A]'
              )}
            >
              Review Later
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Template I — Concept Summary (Centered 4-color takeaway triad)
 */
export function ConceptSummarySlide({
  slide,
  onJumpToTasks,
}: SlideTemplateProps) {
  const sum = slide.content.summaryData;
  const mnem = slide.content.mnemonicData;

  return (
    <div className="w-full max-w-3xl mx-auto text-center flex flex-col items-center space-y-6">
      <ConceptPill text={slide.subtitle || 'Key Takeaway'} color="emerald" />

      <h2 className="font-display text-3xl sm:text-4xl text-[#171B3A] font-semibold leading-tight max-w-2xl">
        {sum?.mainConcept || mnem?.acronym || slide.title}
      </h2>

      {sum ? (
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          <div className="p-4 rounded-2xl bg-[#EEF1F8]/85 space-y-1">
            <span className="font-display text-xs uppercase font-bold text-[#1D4ED8] block">
              Rule
            </span>
            <p className="font-sans text-sm sm:text-base text-[#171B3A] leading-snug">
              <MathRenderer content={concise(sum.governingRule, 100)} />
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#ECFDF5]/85 space-y-1">
            <span className="font-display text-xs uppercase font-bold text-[#059669] block">
              Example
            </span>
            <p className="font-sans text-sm sm:text-base text-[#065F46] leading-snug">
              <MathRenderer content={concise(sum.importantExample, 100)} />
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FEF2EE]/85 space-y-1">
            <span className="font-display text-xs uppercase font-bold text-[#DF6951] block">
              Remember
            </span>
            <p className="font-sans text-sm sm:text-base text-[#9A3412] font-medium leading-snug">
              {concise(sum.keyTakeaway, 100)}
            </p>
          </div>
        </div>
      ) : mnem ? (
        <div className="w-full max-w-xl space-y-4 p-6 rounded-3xl bg-[#EEF1F8]/80">
          <p className="font-display text-2xl text-[#171B3A] font-medium">
            <MathRenderer content={mnem.expansion} />
          </p>
          <p className="font-sans text-base text-[#474D5E]">
            {concise(mnem.explanation, 130)}
          </p>
        </div>
      ) : null}

      {onJumpToTasks && (
        <button
          type="button"
          onClick={onJumpToTasks}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#171B3A] text-white hover:bg-[#DF6951] text-sm font-display font-medium transition-colors cursor-pointer"
        >
          <span>Practice in Tasks</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/**
 * Reusable SlideRenderer selecting the appropriate presentation template by slide type.
 */
export function SlideRenderer(props: SlideTemplateProps) {
  switch (props.slide.type) {
    case 'concept_hook':
    case 'concept_intro':
      return <ConceptHookSlide {...props} />;
    case 'core_explanation':
    case 'definition':
      return <CoreExplanationSlide {...props} />;
    case 'formula_rule':
      return <FormulaRuleSlide {...props} />;
    case 'relationship_viz':
    case 'diagram':
    case 'relation_gallery':
      return <RelationshipVisualizationSlide {...props} />;
    case 'worked_example':
      return <WorkedExampleSlide {...props} />;
    case 'comparison':
      return <ComparisonSlide {...props} />;
    case 'exam_trap':
      return <ExamTrapSlide {...props} />;
    case 'active_recall':
      return <ActiveRecallSlide {...props} />;
    case 'concept_summary':
    case 'mnemonic':
      return <ConceptSummarySlide {...props} />;
    default:
      return <CoreExplanationSlide {...props} />;
  }
}
