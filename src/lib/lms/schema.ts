import { z } from 'zod';

export const ConceptBlockPayloadSchema = z.object({
  definition: z.string().min(1, 'Definition is required'),
  key_principle: z.string().optional(),
  context: z.string().optional(),
  importance: z.string().optional(),
});

export const TheoryBlockPayloadSchema = z.object({
  points: z.array(z.string()).optional(),
  subsections: z
    .array(
      z.object({
        subtitle: z.string(),
        content: z.string(),
      })
    )
    .optional(),
  detailed_text: z.string().optional(),
});

export const DefinitionBlockPayloadSchema = z.object({
  term: z.string(),
  formal_definition: z.string(),
  standard_notation: z.string().optional(),
  key_facts: z.array(z.string()).optional(),
});

export const FormulaBlockPayloadSchema = z.object({
  formula_name: z.string(),
  latex: z.string(),
  description: z.string().optional(),
  variables: z.record(z.string(), z.string()).optional(),
  unit_dimensions: z.string().optional(),
  conditions: z.array(z.string()).optional(),
});

export const TimelineBlockPayloadSchema = z.object({
  events: z.array(
    z.object({
      period: z.string(),
      title: z.string(),
      detail: z.string(),
    })
  ),
});

export const ComparisonBlockPayloadSchema = z.object({
  aspects: z.array(z.string()),
  entities: z.array(
    z.object({
      name: z.string(),
      values: z.array(z.string()),
    })
  ),
});

export const TableBlockPayloadSchema = z.object({
  columns: z.array(z.string()),
  rows: z.array(z.array(z.string())),
});

export const MemoryTrickBlockPayloadSchema = z.object({
  rules: z.array(z.string()).optional(),
  mnemonic: z.string().optional(),
  visual_cue: z.string().optional(),
  trigger_keywords: z.array(z.string()).optional(),
});

export const SummaryBlockPayloadSchema = z.object({
  takeaways: z.array(z.string()),
  common_traps: z.array(z.string()).optional(),
});

export const ReferenceBlockPayloadSchema = z.object({
  sources: z.array(
    z.object({
      title: z.string(),
      author: z.string().optional(),
      edition_or_chapter: z.string().optional(),
      url: z.string().optional(),
    })
  ),
});

export const ScenarioBlockPayloadSchema = z.object({
  domain: z.string().min(1, 'Domain is required'),
  narrative: z.string().min(1, 'Narrative is required'),
  concept_applied: z.string().min(1, 'Applied concept is required'),
  worked_solution: z.string().min(1, 'Worked solution is required'),
  key_insight: z.string().optional(),
});

export const MemoryMapBlockPayloadSchema = z.object({
  nodes: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      x: z.number(),
      y: z.number(),
      color: z.string().optional(),
      depth: z.number().optional(),
      description: z.string().optional(),
      link_path: z.string().optional(),
    })
  ),
  edges: z.array(
    z.object({
      from: z.string(),
      to: z.string(),
      label: z.string().optional(),
      color: z.string().optional(),
    })
  ),
  title: z.string().optional(),
  description: z.string().optional(),
});

export const PYQBlockPayloadSchema = z.object({
  year: z.number(),
  exam_name: z.string(),
  question_text: z.string().min(1, 'Question text is required'),
  question_latex: z.string().optional(),
  options: z.array(z.string()),
  correct_option: z.string(),
  explanation: z.string(),
  shift_or_session: z.string().optional(),
});

export const FlashcardBlockPayloadSchema = z.object({
  deck_id: z.string().optional(),
  deck_title: z.string().min(1, 'Deck title is required'),
  cards: z.array(
    z.object({
      front: z.string().min(1, 'Card front is required'),
      back: z.string().min(1, 'Card back is required'),
      hint: z.string().optional(),
      trick: z.string().optional(),
    })
  ),
});

export type ConceptBlockPayload = z.infer<typeof ConceptBlockPayloadSchema>;
export type TheoryBlockPayload = z.infer<typeof TheoryBlockPayloadSchema>;
export type DefinitionBlockPayload = z.infer<typeof DefinitionBlockPayloadSchema>;
export type FormulaBlockPayload = z.infer<typeof FormulaBlockPayloadSchema>;
export type TimelineBlockPayload = z.infer<typeof TimelineBlockPayloadSchema>;
export type ComparisonBlockPayload = z.infer<typeof ComparisonBlockPayloadSchema>;
export type TableBlockPayload = z.infer<typeof TableBlockPayloadSchema>;
export type MemoryTrickBlockPayload = z.infer<typeof MemoryTrickBlockPayloadSchema>;
export type SummaryBlockPayload = z.infer<typeof SummaryBlockPayloadSchema>;
export type ReferenceBlockPayload = z.infer<typeof ReferenceBlockPayloadSchema>;
export type ScenarioPayload = z.infer<typeof ScenarioBlockPayloadSchema>;
export type MemoryMapPayload = z.infer<typeof MemoryMapBlockPayloadSchema>;
export type PYQPayload = z.infer<typeof PYQBlockPayloadSchema>;
export type FlashcardPayload = z.infer<typeof FlashcardBlockPayloadSchema>;
