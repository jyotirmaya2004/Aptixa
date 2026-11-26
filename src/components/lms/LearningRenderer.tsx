'use client';

import React from 'react';
import { LessonBlock, LessonSection, LearningMethod, MemoryTrick, SolvedExample } from '@/lib/lms/types';
import { ConceptBlock } from './blocks/ConceptBlock';
import { TheoryBlock } from './blocks/TheoryBlock';
import { FormulaBlock } from './blocks/FormulaBlock';
import { MethodBlock } from './blocks/MethodBlock';
import { MemoryTrickBlock } from './blocks/MemoryTrickBlock';
import { ExampleBlock } from './blocks/ExampleBlock';
import { TimelineBlock } from './blocks/TimelineBlock';
import { ComparisonBlock } from './blocks/ComparisonBlock';
import { TableBlock } from './blocks/TableBlock';
import { SummaryBlock } from './blocks/SummaryBlock';
import { ReferenceBlock } from './blocks/ReferenceBlock';
import { ScenarioBlock } from './blocks/ScenarioBlock';
import { MemoryMapBlock } from './blocks/MemoryMapBlock';
import { PYQBlock } from './blocks/PYQBlock';
import { FlashcardBlock } from './blocks/FlashcardBlock';

interface LearningRendererProps {
  sections: LessonSection[];
  methods?: LearningMethod[];
  tricks?: MemoryTrick[];
  examples?: SolvedExample[];
}

export function LearningRenderer({
  sections,
  methods = [],
  tricks = [],
  examples = [],
}: LearningRendererProps) {
  // Safe block component dispatcher
  const renderBlock = (block: LessonBlock) => {
    try {
      switch (block.block_type) {
        case 'concept':
          return <ConceptBlock key={block.id} title={block.title} payload={block.payload} />;
        case 'theory':
        case 'definition':
          return <TheoryBlock key={block.id} title={block.title} payload={block.payload} />;
        case 'formula':
          return <FormulaBlock key={block.id} title={block.title} payload={block.payload} />;
        case 'timeline':
          return <TimelineBlock key={block.id} title={block.title} payload={block.payload} />;
        case 'comparison':
          return <ComparisonBlock key={block.id} title={block.title} payload={block.payload} />;
        case 'table':
          return <TableBlock key={block.id} title={block.title} payload={block.payload} />;
        case 'summary':
          return <SummaryBlock key={block.id} title={block.title} payload={block.payload} />;
        case 'reference':
          return <ReferenceBlock key={block.id} title={block.title} payload={block.payload} />;
        case 'scenario':
          return <ScenarioBlock key={block.id} title={block.title} payload={block.payload} />;
        case 'memory_map':
          return <MemoryMapBlock key={block.id} title={block.title} payload={block.payload} />;
        case 'pyq':
          return <PYQBlock key={block.id} title={block.title} payload={block.payload} />;
        case 'flashcard':
          return <FlashcardBlock key={block.id} title={block.title} payload={block.payload} />;
        default:
          return (
            <div key={block.id} className="text-xs text-[#A3A8B5] font-mono">
              [Content block type &apos;{block.block_type}&apos;]
            </div>
          );
      }
    } catch (err) {
      console.warn(`Error rendering block ${block.id} (${block.block_type}):`, err);
      return null;
    }
  };

  return (
    <div className="space-y-16">
      {/* 1. Sections and Polymorphic Blocks */}
      {sections.map((section, idx) => (
        <section
          key={section.id || idx}
          id={`section-${section.id || idx}`}
          className="space-y-6 scroll-mt-24"
        >
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5]">
              {section.section_type.replace(/_/g, ' ')}
            </span>
            <h2 className="font-serif text-2xl md:text-3xl text-[#171B3A] tracking-tight font-normal">
              {section.title}
            </h2>
          </div>

          <div className="space-y-8">
            {section.blocks && section.blocks.map((block) => renderBlock(block))}
          </div>
        </section>
      ))}

      {/* 2. Multiple Solving Methods Block (If Attached) */}
      {methods.length > 0 && (
        <section id="section-methods" className="space-y-6 scroll-mt-24">
          <MethodBlock methods={methods} />
        </section>
      )}

      {/* 3. Memory Techniques & Mnemonics Block (If Attached) */}
      {tricks.length > 0 && (
        <section id="section-tricks" className="space-y-6 scroll-mt-24">
          <MemoryTrickBlock tricks={tricks} />
        </section>
      )}

      {/* 4. Solved Examples & Explanations (If Attached) */}
      {examples.length > 0 && (
        <section id="section-examples" className="space-y-6 scroll-mt-24">
          <ExampleBlock examples={examples} />
        </section>
      )}
    </div>
  );
}
