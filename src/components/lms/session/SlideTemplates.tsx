'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
  Sparkles,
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

/** Compact helper keeping prose short and visual-first. */
function concise(text: string | undefined, maxLen = 140): string {
  if (!text) return '';
  if (text.length <= maxLen) return text;
  const firstSentence = text.split(/(?<=[.!?])\s+/)[0] || text;
  if (firstSentence.length <= maxLen) return firstSentence;
  return `${firstSentence.slice(0, maxLen - 1).trimEnd()}…`;
}

function Eyebrow({
  text,
  tone = 'muted',
}: {
  text: string;
  tone?: 'muted' | 'coral' | 'emerald';
}) {
  const toneClass =
    tone === 'coral'
      ? 'text-[#DF6951]'
      : tone === 'emerald'
      ? 'text-[#059669]'
      : 'text-black opacity-40';
  return (
    <p className={cn('font-sans text-xs font-medium tracking-[0.26em] uppercase', toneClass)}>
      {text}
    </p>
  );
}

/**
 * Template A — Concept Hook (Editorial headline + revealable insight)
 */
export function ConceptHookSlide({
  slide,
  isRevealed,
  onToggleReveal,
}: SlideTemplateProps) {
  const [selectedPart, setSelectedPart] = useState(0);
  const parts = slide.content.interactiveParts || [];

  return (
    <div className="flex w-full max-w-5xl flex-col items-start justify-center">
      <Eyebrow text={slide.subtitle || slide.title} />

      <h2 className="mt-6 max-w-4xl font-serif text-4xl font-normal leading-[1.15] tracking-tight text-black sm:text-6xl">
        <MathRenderer content={concise(slide.content.heroStatement || slide.title, 120)} />
      </h2>

      {slide.content.explanation && (
        <div className="mt-10 flex w-full flex-col items-start">
          <button
            type="button"
            onClick={onToggleReveal}
            aria-expanded={isRevealed}
            className="inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.22em] uppercase text-black opacity-60 transition-opacity hover:opacity-100 cursor-pointer"
          >
            {isRevealed ? (
              <EyeOff className="h-4 w-4 stroke-[1.5] text-[#DF6951]" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            )}
            <span>{isRevealed ? 'Hide Visual Cue' : 'Explore Visual Insight (Space)'}</span>
          </button>

          {isRevealed && (
            <div className="mt-8 w-full max-w-3xl space-y-8">
              <p className="font-sans text-lg font-light leading-relaxed text-black opacity-70 sm:text-2xl">
                <MathRenderer content={concise(slide.content.explanation, 180)} />
              </p>

              {parts.length > 0 && (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-6">
                    {parts.map((part, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedPart(idx)}
                        className={cn(
                          'font-sans text-xs font-medium tracking-[0.2em] uppercase transition-opacity cursor-pointer',
                          selectedPart === idx
                            ? 'text-black opacity-100 underline underline-offset-8 decoration-[#DF6951] decoration-2'
                            : 'text-black opacity-40 hover:opacity-80'
                        )}
                      >
                        {part.label}
                      </button>
                    ))}
                  </div>
                  {parts[selectedPart] && (
                    <p className="font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-xl">
                      <MathRenderer content={concise(parts[selectedPart]!.text, 150)} />
                    </p>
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
 * Template B — Core Explanation (Editorial lead + numbered takeaways + interactive terms)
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
    <div className="flex w-full max-w-5xl flex-col items-start justify-center">
      <Eyebrow text={slide.subtitle || 'Core Concept'} />

      <h2 className="mt-5 max-w-4xl font-serif text-3xl font-normal leading-tight tracking-tight text-black sm:text-5xl">
        <MathRenderer content={concise(slide.content.heroStatement || slide.title, 110)} />
      </h2>

      {slide.content.explanation && (
        <p className="mt-6 max-w-3xl font-sans text-lg font-light leading-relaxed text-black opacity-70 sm:text-xl">
          <MathRenderer content={concise(slide.content.explanation, 180)} />
        </p>
      )}

      {points.length > 0 && (
        <ol className="mt-10 grid w-full max-w-4xl grid-cols-1 gap-x-12 gap-y-5 sm:grid-cols-2">
          {points.slice(0, 6).map((pt, idx) => {
            const isChecked = checkedPoints.has(idx);
            return (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() => togglePoint(idx)}
                  className="flex items-baseline gap-4 text-left transition-opacity cursor-pointer group"
                >
                  <span
                    className={cn(
                      'font-sans text-xs font-medium tracking-widest shrink-0',
                      isChecked ? 'text-[#059669] opacity-100' : 'opacity-30 group-hover:opacity-60'
                    )}
                  >
                    {isChecked ? (
                      <Check className="inline h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
                    ) : (
                      String(idx + 1).padStart(2, '0')
                    )}
                  </span>
                  <span
                    className={cn(
                      'font-sans text-base font-light leading-relaxed sm:text-lg',
                      isChecked ? 'text-black opacity-100' : 'text-black opacity-75'
                    )}
                  >
                    <MathRenderer content={concise(pt, 100)} />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      )}

      {slide.content.highlightedStatement && (
        <p className="mt-8 max-w-3xl font-serif text-xl font-normal italic text-[#DF6951] sm:text-2xl">
          <MathRenderer content={concise(slide.content.highlightedStatement, 120)} />
        </p>
      )}

      {parts.length > 0 && (
        <div className="mt-10 w-full max-w-3xl space-y-4">
          <div className="flex flex-wrap gap-6">
            {parts.map((part, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveTermIdx(idx)}
                className={cn(
                  'font-sans text-xs font-medium tracking-[0.2em] uppercase transition-opacity cursor-pointer',
                  activeTermIdx === idx
                    ? 'text-black opacity-100 underline underline-offset-8 decoration-[#DF6951] decoration-2'
                    : 'text-black opacity-40 hover:opacity-80'
                )}
              >
                {part.label}
              </button>
            ))}
          </div>
          {parts[activeTermIdx] && (
            <p className="font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-lg">
              <MathRenderer content={concise(parts[activeTermIdx]!.text, 150)} />
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Template C — Formula or Rule (Large serif equation + interactive variables + tap-to-reveal example)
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
    <div className="flex w-full max-w-5xl flex-col items-start justify-center">
      <Eyebrow text={slide.subtitle || 'Visual Rule'} />

      <h2 className="mt-5 max-w-3xl font-serif text-3xl font-normal leading-tight tracking-tight text-black opacity-70 sm:text-5xl">
        {slide.content.heroStatement || slide.title}
      </h2>

      {renderedFormula && (
        <div className="mt-10 max-w-full overflow-x-auto font-serif text-3xl font-normal text-black sm:text-5xl">
          <MathRenderer content={renderedFormula} />
        </div>
      )}

      {vars.length > 0 && (
        <div className="mt-10 w-full max-w-3xl space-y-4">
          <div className="flex flex-wrap gap-6">
            {vars.map((v, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedVarIdx(idx)}
                className={cn(
                  'font-serif text-xl transition-opacity cursor-pointer sm:text-2xl',
                  selectedVarIdx === idx
                    ? 'text-black opacity-100 underline underline-offset-8 decoration-[#DF6951] decoration-2'
                    : 'text-black opacity-35 hover:opacity-80'
                )}
              >
                <MathRenderer content={v.symbol} />
              </button>
            ))}
          </div>
          {vars[selectedVarIdx] && (
            <p className="font-sans text-base font-light leading-relaxed text-black opacity-70 sm:text-xl">
              {vars[selectedVarIdx]!.meaning}
            </p>
          )}
        </div>
      )}

      {(slide.content.whenToUse || slide.content.whenNotToUse) && (
        <div className="mt-10 grid w-full max-w-4xl grid-cols-1 gap-10 md:grid-cols-2">
          {slide.content.whenToUse && (
            <div className="space-y-2">
              <Eyebrow text="Best When" tone="emerald" />
              <p className="font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-lg">
                {concise(slide.content.whenToUse, 110)}
              </p>
            </div>
          )}
          {slide.content.whenNotToUse && (
            <div className="space-y-2">
              <Eyebrow text="Watch Out" tone="coral" />
              <p className="font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-lg">
                {concise(slide.content.whenNotToUse, 110)}
              </p>
            </div>
          )}
        </div>
      )}

      {slide.content.simpleExample && (
        <div className="mt-10 flex flex-col items-start space-y-4">
          <button
            type="button"
            onClick={() => setShowEx((p) => !p)}
            className="inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.22em] uppercase text-[#DF6951] opacity-80 transition-opacity hover:opacity-100 cursor-pointer"
          >
            <Sparkles className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            <span>{showEx ? 'Hide Example' : 'Tap to See Live Example'}</span>
          </button>
          {showEx && (
            <p className="max-w-2xl whitespace-pre-line font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-xl">
              <MathRenderer content={concise(slide.content.simpleExample, 180)} />
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Template D — Relationship Visualization & Interactive Case Explorer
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

  return (
    <div className="flex w-full max-w-5xl flex-col items-start justify-center">
      <Eyebrow text={slide.subtitle || 'Visual Concept'} />

      <h2 className="mt-5 max-w-4xl font-serif text-3xl font-normal leading-tight tracking-tight text-black sm:text-5xl">
        {slide.content.heroStatement || slide.title}
      </h2>

      {/* Interactive All Possible Cases Explorer */}
      {explorerCases.length > 0 && selectedCase && (
        <div className="mt-10 w-full space-y-8">
          <div className="flex flex-wrap gap-6">
            {explorerCases.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCaseIdx(idx)}
                className={cn(
                  'font-sans text-xs font-medium tracking-[0.2em] uppercase transition-opacity cursor-pointer',
                  idx === activeCaseIdx
                    ? 'text-black opacity-100 underline underline-offset-8 decoration-[#DF6951] decoration-2'
                    : 'text-black opacity-40 hover:opacity-80'
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline gap-4">
              <h3 className="font-serif text-3xl font-normal text-black sm:text-4xl">
                {selectedCase.label}
              </h3>
              {selectedCase.badge && (
                <span className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#DF6951]">
                  {selectedCase.badge}
                </span>
              )}
            </div>

            <div className="grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="space-y-2">
                <Eyebrow text="Rule" />
                <p className="font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-lg">
                  <MathRenderer content={concise(selectedCase.rule, 120)} />
                </p>
              </div>
              <div className="space-y-2">
                <Eyebrow text="Example" tone="emerald" />
                <p className="font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-lg">
                  <MathRenderer content={concise(selectedCase.example, 120)} />
                </p>
              </div>
            </div>

            {selectedCase.caution && (
              <p className="font-sans text-sm font-normal text-[#DF6951]">
                Trap: {concise(selectedCase.caution, 95)}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Interactive Analogy Bridge */}
      {slide.content.diagramType === 'analogy_bridge' && (
        <div className="mt-10 w-full space-y-8">
          <div className="flex flex-wrap gap-6">
            {(['word', 'number', 'alphabet'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setAnalogyTab(tab);
                  setShowMissing(false);
                }}
                className={cn(
                  'font-sans text-xs font-medium tracking-[0.2em] uppercase transition-opacity cursor-pointer',
                  analogyTab === tab
                    ? 'text-black opacity-100 underline underline-offset-8 decoration-[#DF6951] decoration-2'
                    : 'text-black opacity-40 hover:opacity-80'
                )}
              >
                {tab} Pattern
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-3 font-serif text-4xl font-normal text-black sm:gap-x-7 sm:text-6xl">
            <span>{analogyTab === 'word' ? 'Ammeter' : analogyTab === 'number' ? '6' : 'AZ'}</span>
            <span className="font-sans text-2xl font-light opacity-30 sm:text-4xl">:</span>
            <span>{analogyTab === 'word' ? 'Current' : analogyTab === 'number' ? '222' : 'BY'}</span>
            <span className="font-sans text-2xl font-light text-[#DF6951] sm:text-4xl">::</span>
            <span>{analogyTab === 'word' ? 'Hygrometer' : analogyTab === 'number' ? '7' : 'CX'}</span>
            <span className="font-sans text-2xl font-light opacity-30 sm:text-4xl">:</span>
            <button
              type="button"
              onClick={() => setShowMissing((prev) => !prev)}
              className="font-serif text-[#059669] underline underline-offset-8 decoration-2 cursor-pointer"
            >
              {showMissing
                ? analogyTab === 'word'
                  ? 'Humidity'
                  : analogyTab === 'number'
                  ? '350'
                  : 'DW'
                : '?'}
            </button>
          </div>

          <p className="font-sans text-xs font-medium tracking-[0.22em] uppercase opacity-40">
            Relation — {analogyTab === 'word' ? 'measures' : analogyTab === 'number' ? 'n³ + n' : 'sum 27'}
          </p>
        </div>
      )}

      {/* Interactive Euler-Venn Visualizer */}
      {slide.content.diagramType === 'euler_venn' && (
        <div className="mt-10 w-full space-y-6">
          <div className="flex flex-wrap gap-6">
            {(['A', 'E', 'I', 'O'] as PropositionType[]).map((prop) => (
              <button
                key={prop}
                type="button"
                onClick={() => setActiveProposition(prop)}
                className={cn(
                  'font-sans text-xs font-medium tracking-[0.2em] uppercase transition-opacity cursor-pointer',
                  activeProposition === prop
                    ? 'text-black opacity-100 underline underline-offset-8 decoration-[#DF6951] decoration-2'
                    : 'text-black opacity-40 hover:opacity-80'
                )}
              >
                {prop === 'A' ? 'All' : prop === 'E' ? 'No' : prop === 'I' ? 'Some' : 'Some Not'}
              </button>
            ))}
          </div>
          <div className="w-full max-w-md">
            <InteractiveVennDiagram
              proposition={activeProposition}
              subjectLabel="Subject (S)"
              predicateLabel="Predicate (P)"
              interactive
            />
          </div>
        </div>
      )}

      {/* Interactive Visual Relation Flow */}
      {pairs.length > 0 && selectedPair && (
        <div className="mt-10 w-full space-y-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 font-serif text-4xl font-normal text-black sm:text-6xl">
              <span>{selectedPair.termA}</span>
              <span className="font-sans text-xs font-medium tracking-[0.22em] uppercase text-[#DF6951]">
                {selectedPair.relation}
              </span>
              <span>{selectedPair.termB}</span>
            </div>
            {selectedPair.note && (
              <p className="font-sans text-base font-light text-black opacity-65 sm:text-lg">
                {concise(selectedPair.note, 100)}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {pairs.map((pair, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedPairIdx(idx)}
                className={cn(
                  'font-sans text-xs font-medium tracking-[0.18em] uppercase transition-opacity cursor-pointer',
                  selectedPairIdx === idx
                    ? 'text-black opacity-100 underline underline-offset-8 decoration-[#DF6951] decoration-2'
                    : 'text-black opacity-40 hover:opacity-80'
                )}
              >
                {pair.termA} : {pair.termB}
              </button>
            ))}
          </div>
        </div>
      )}

      {slide.content.imageUrl && (
        <div className="mt-8 max-w-lg">
          <Image
            src={slide.content.imageUrl}
            alt={slide.title}
            width={680}
            height={380}
            className="h-auto w-full object-contain"
          />
        </div>
      )}

      {slide.content.trapInsight && (
        <div className="mt-10 flex flex-col items-start space-y-2">
          <button
            type="button"
            onClick={() => setShowTrap((prev) => !prev)}
            className="inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#DF6951] opacity-80 transition-opacity hover:opacity-100 cursor-pointer"
          >
            <Lightbulb className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            <span>{showTrap ? 'Hide Trap Check' : `Watch Out: ${slide.content.trapInsight.trapName}`}</span>
          </button>
          {showTrap && (
            <p className="max-w-2xl font-sans text-base font-light text-black opacity-75">
              {concise(slide.content.trapInsight.speedRule, 140)}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Template E — Worked Example (Stepwise editorial walkthrough)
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
    <div className="flex w-full max-w-4xl flex-col items-start justify-center">
      <Eyebrow text={slide.subtitle || 'Worked Example'} />

      <h2 className="mt-5 whitespace-pre-line font-serif text-3xl font-normal leading-snug tracking-tight text-black sm:text-5xl">
        <MathRenderer content={ex.statement} />
      </h2>

      {revealedStepCount > 0 && (
        <ol className="mt-10 flex w-full flex-col gap-6">
          {ex.steps.slice(0, revealedStepCount).map((step, idx) => (
            <li
              key={idx}
              className="grid grid-cols-1 items-baseline gap-2 sm:grid-cols-[2.5rem_1fr] sm:gap-6"
            >
              <span className="font-sans text-xs font-medium tracking-widest opacity-30">
                {String(step.stepNumber).padStart(2, '0')}
              </span>
              <p className="whitespace-pre-line font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-xl">
                <MathRenderer content={concise(step.explanation, 170)} />
              </p>
            </li>
          ))}
        </ol>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-6">
        {revealedStepCount > 0 && (
          <button
            type="button"
            onClick={() => onStepChange(Math.max(0, revealedStepCount - 1))}
            className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-black opacity-40 transition-opacity hover:opacity-100 cursor-pointer"
          >
            Back Step
          </button>
        )}
        {!allStepsRevealed && (
          <button
            type="button"
            onClick={() => onStepChange(Math.min(totalSteps, revealedStepCount + 1))}
            className="inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.22em] uppercase text-[#DF6951] opacity-85 transition-opacity hover:opacity-100 cursor-pointer"
          >
            <span>
              {revealedStepCount === 0
                ? 'Start Solution (Space)'
                : `Step ${revealedStepCount + 1} / ${totalSteps}`}
            </span>
            <ArrowRight className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
          </button>
        )}
      </div>

      {allStepsRevealed && (
        <div className="mt-10 space-y-2">
          <Eyebrow text="Result" tone="emerald" />
          <p className="font-serif text-3xl font-normal text-black sm:text-4xl">
            <MathRenderer content={ex.finalAnswer} />
          </p>
        </div>
      )}
    </div>
  );
}

/**
 * Template F — Comparison (Editorial multi-column contrast)
 */
export function ComparisonSlide({ slide }: SlideTemplateProps) {
  const [focusSide, setFocusSide] = useState<'both' | 'left' | 'right'>('both');
  const left = slide.content.comparisonLeft;
  const right = slide.content.comparisonRight;
  if (!left || !right) return null;

  return (
    <div className="flex w-full max-w-5xl flex-col items-start justify-center">
      <Eyebrow text={slide.subtitle || 'Comparison'} />

      <h2 className="mt-5 max-w-4xl font-serif text-3xl font-normal leading-tight tracking-tight text-black sm:text-5xl">
        {slide.content.heroStatement || slide.title}
      </h2>

      <div className="mt-8 flex flex-wrap gap-6">
        {(['both', 'left', 'right'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setFocusSide(mode)}
            className={cn(
              'font-sans text-xs font-medium tracking-[0.2em] uppercase transition-opacity cursor-pointer',
              focusSide === mode
                ? 'text-black opacity-100 underline underline-offset-8 decoration-[#DF6951] decoration-2'
                : 'text-black opacity-40 hover:opacity-80'
            )}
          >
            {mode === 'both' ? 'Compare Both' : mode === 'left' ? left.title : right.title}
          </button>
        ))}
      </div>

      <div className="mt-12 grid w-full grid-cols-1 gap-12 sm:gap-16 md:grid-cols-2">
        {focusSide !== 'right' && (
          <div className={cn('flex flex-col space-y-4', focusSide === 'left' && 'md:col-span-2')}>
            <h3 className="font-serif text-2xl font-normal text-black sm:text-3xl">
              {left.title}
            </h3>
            <ul className="space-y-3">
              {left.items.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-baseline gap-3 font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-lg"
                >
                  <span className="font-sans text-xs font-medium tracking-widest text-[#059669] opacity-80">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{concise(item, 100)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {focusSide !== 'left' && (
          <div className={cn('flex flex-col space-y-4', focusSide === 'right' && 'md:col-span-2')}>
            <h3 className="font-serif text-2xl font-normal text-black sm:text-3xl">
              {right.title}
            </h3>
            <ul className="space-y-3">
              {right.items.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-baseline gap-3 font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-lg"
                >
                  <span className="font-sans text-xs font-medium tracking-widest text-[#DF6951] opacity-80">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{concise(item, 100)}</span>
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
 * Template G — Exam Trap (Editorial fallacy vs fix contrast)
 */
export function ExamTrapSlide({
  slide,
  isRevealed,
  onToggleReveal,
}: SlideTemplateProps) {
  const trap = slide.content.trapInsight;
  if (!trap) return null;

  return (
    <div className="flex w-full max-w-5xl flex-col items-start justify-center">
      <div className="inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#DF6951]">
        <AlertTriangle className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
        <span>{slide.subtitle || 'Common Trap'}</span>
      </div>

      <h2 className="mt-5 max-w-4xl font-serif text-3xl font-normal leading-tight tracking-tight text-black sm:text-5xl">
        {trap.trapName}
      </h2>

      {slide.content.heroStatement && (
        <p className="mt-6 max-w-2xl font-sans text-lg font-light leading-relaxed text-black opacity-65 sm:text-xl">
          {concise(slide.content.heroStatement, 140)}
        </p>
      )}

      <button
        type="button"
        onClick={onToggleReveal}
        aria-expanded={isRevealed}
        className="mt-10 inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.22em] uppercase text-[#DF6951] opacity-85 transition-opacity hover:opacity-100 cursor-pointer"
      >
        <Lightbulb className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
        <span>{isRevealed ? 'Hide Fix' : 'See Trap vs Fix (Space)'}</span>
      </button>

      {isRevealed && (
        <div className="mt-10 grid w-full max-w-4xl grid-cols-1 gap-10 sm:grid-cols-2">
          <div className="space-y-2">
            <Eyebrow text="Mistake" tone="coral" />
            <p className="font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-lg">
              {concise(trap.fallacyExplanation, 140)}
            </p>
          </div>
          <div className="space-y-2">
            <Eyebrow text="Fix Rule" tone="emerald" />
            <p className="font-sans text-base font-light leading-relaxed text-black opacity-85 sm:text-lg">
              {concise(trap.speedRule || trap.correctReasoning || trap.howToEvade, 140)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Template H — Active Recall (Editorial prompt + tap-to-reveal answer)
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
    <div className="flex w-full max-w-4xl flex-col items-start justify-center">
      <Eyebrow text={slide.subtitle || 'Quick Check'} />

      <h2 className="mt-5 max-w-3xl font-serif text-3xl font-normal leading-snug tracking-tight text-black sm:text-5xl">
        <MathRenderer content={recall.question} />
      </h2>

      {recall.hint && !isRevealed && (
        <p className="mt-5 font-sans text-sm font-light text-black opacity-50">
          Hint: {recall.hint}
        </p>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <button
          type="button"
          onClick={onToggleReveal}
          aria-expanded={isRevealed}
          className="inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.22em] uppercase text-black opacity-70 transition-opacity hover:opacity-100 cursor-pointer"
        >
          {isRevealed ? (
            <EyeOff className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
          )}
          <span>{isRevealed ? 'Hide' : 'Reveal Answer (Space)'}</span>
        </button>

        {isRevealed && selfCheck && (
          <button
            type="button"
            onClick={() => setSelfCheck(null)}
            className="inline-flex items-center gap-1.5 font-sans text-xs font-medium tracking-[0.2em] uppercase text-black opacity-40 transition-opacity hover:opacity-100 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {isRevealed && (
        <div className="mt-10 space-y-5">
          <p className="font-serif text-3xl font-normal text-[#059669] sm:text-4xl">
            <MathRenderer content={recall.answer} />
          </p>
          <p className="max-w-2xl font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-lg">
            <MathRenderer content={concise(recall.explanation, 150)} />
          </p>

          <div className="flex flex-wrap gap-6 pt-2">
            <button
              type="button"
              onClick={() => setSelfCheck('got_it')}
              className={cn(
                'inline-flex items-center gap-1.5 font-sans text-xs font-medium tracking-[0.2em] uppercase transition-opacity cursor-pointer',
                selfCheck === 'got_it'
                  ? 'text-[#059669] opacity-100 underline underline-offset-8 decoration-2'
                  : 'text-black opacity-45 hover:opacity-100'
              )}
            >
              <Check className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
              <span>Got It</span>
            </button>
            <button
              type="button"
              onClick={() => setSelfCheck('review')}
              className={cn(
                'font-sans text-xs font-medium tracking-[0.2em] uppercase transition-opacity cursor-pointer',
                selfCheck === 'review'
                  ? 'text-[#DF6951] opacity-100 underline underline-offset-8 decoration-2'
                  : 'text-black opacity-45 hover:opacity-100'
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
 * Template I — Concept Summary (Editorial takeaway triad)
 */
export function ConceptSummarySlide({
  slide,
  onJumpToTasks,
}: SlideTemplateProps) {
  const sum = slide.content.summaryData;
  const mnem = slide.content.mnemonicData;

  return (
    <div className="flex w-full max-w-5xl flex-col items-start justify-center">
      <Eyebrow text={slide.subtitle || 'Key Takeaway'} tone="emerald" />

      <h2 className="mt-5 max-w-4xl font-serif text-3xl font-normal leading-tight tracking-tight text-black sm:text-5xl">
        {sum?.mainConcept || mnem?.acronym || slide.title}
      </h2>

      {sum ? (
        <div className="mt-12 grid w-full grid-cols-1 gap-10 sm:grid-cols-3">
          <div className="space-y-2">
            <Eyebrow text="Rule" />
            <p className="font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-lg">
              <MathRenderer content={concise(sum.governingRule, 110)} />
            </p>
          </div>
          <div className="space-y-2">
            <Eyebrow text="Example" tone="emerald" />
            <p className="font-sans text-base font-light leading-relaxed text-black opacity-75 sm:text-lg">
              <MathRenderer content={concise(sum.importantExample, 110)} />
            </p>
          </div>
          <div className="space-y-2">
            <Eyebrow text="Remember" tone="coral" />
            <p className="font-sans text-base font-light leading-relaxed text-black opacity-85 sm:text-lg">
              {concise(sum.keyTakeaway, 110)}
            </p>
          </div>
        </div>
      ) : mnem ? (
        <div className="mt-10 max-w-2xl space-y-4">
          <p className="font-serif text-2xl font-normal text-black sm:text-3xl">
            <MathRenderer content={mnem.expansion} />
          </p>
          <p className="font-sans text-base font-light leading-relaxed text-black opacity-70 sm:text-lg">
            {concise(mnem.explanation, 140)}
          </p>
        </div>
      ) : null}

      {onJumpToTasks && (
        <button
          type="button"
          onClick={onJumpToTasks}
          className="mt-12 inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.22em] uppercase text-[#DF6951] opacity-85 transition-opacity hover:opacity-100 cursor-pointer"
        >
          <span>Practice in Tasks</span>
          <ArrowRight className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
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
