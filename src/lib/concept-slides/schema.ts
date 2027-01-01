import { z } from "zod";

export const VISUAL_TYPES = [
  "title",
  "formula",
  "mapping",
  "compare",
  "stepwise_example",
  "list_reveal",
  "quiz",
  "takeaway",
] as const;

export const VisualTypeSchema = z.enum(VISUAL_TYPES);
export type VisualType = z.infer<typeof VisualTypeSchema>;

export const SlideThemeSchema = z.enum(["light", "dark"]);
export type SlideTheme = z.infer<typeof SlideThemeSchema>;

export const TitleContentSchema = z.object({
  eyebrow: z.string().min(1).max(120).optional(),
  title: z.string().min(1).max(120),
  subtitle: z.string().min(1).max(240).optional(),
});

export const FormulaContentSchema = z.object({
  heading: z.string().min(1).max(140).optional(),
  a: z.string().min(1).max(60),
  b: z.string().min(1).max(60),
  c: z.string().min(1).max(60),
  d: z.string().min(1).max(60),
  relationLabel: z.string().min(1).max(120).optional(),
  caption: z.string().min(1).max(240).optional(),
});

export const MappingPairSchema = z.object({
  source: z.string().min(1).max(100),
  mapping: z.string().min(1).max(120),
  target: z.string().min(1).max(100),
});

export const MappingContentSchema = z.object({
  heading: z.string().min(1).max(140),
  sourceLabel: z.string().min(1).max(60).default("Source"),
  mappingLabel: z.string().min(1).max(60).default("Mapping"),
  targetLabel: z.string().min(1).max(60).default("Target"),
  pairs: z.array(MappingPairSchema).min(1).max(6),
});

export const CompareColumnSchema = z.object({
  title: z.string().min(1).max(80),
  lead: z.string().min(1).max(100).optional(),
  body: z.string().min(1).max(240),
});

export const CompareContentSchema = z.object({
  heading: z.string().min(1).max(140),
  columns: z.array(CompareColumnSchema).min(2).max(4),
});

export const StepwiseRowSchema = z.object({
  left: z.string().min(1).max(120),
  right: z.string().min(1).max(140),
});

export const StepwiseExampleContentSchema = z.object({
  heading: z.string().min(1).max(140),
  steps: z.array(StepwiseRowSchema).min(1).max(8),
});

export const ListRevealItemSchema = z.object({
  label: z.string().min(1).max(80),
  detail: z.string().min(1).max(200),
});

export const ListRevealContentSchema = z.object({
  heading: z.string().min(1).max(140),
  items: z.array(ListRevealItemSchema).min(1).max(8),
});

export const QuizContentSchema = z.object({
  heading: z.string().min(1).max(140).optional(),
  question: z.string().min(1).max(320),
  options: z.array(z.string().min(1).max(160)).min(2).max(5),
  correctIndex: z.number().int().min(0).max(4),
  explanation: z.string().min(1).max(240),
});

export const TakeawayItemSchema = z.object({
  word: z.string().min(1).max(60),
  line: z.string().min(1).max(180),
});

export const TakeawayContentSchema = z.object({
  heading: z.string().min(1).max(140).optional(),
  items: z.array(TakeawayItemSchema).length(3),
});

export const SlideContentByTypeSchema = {
  title: TitleContentSchema,
  formula: FormulaContentSchema,
  mapping: MappingContentSchema,
  compare: CompareContentSchema,
  stepwise_example: StepwiseExampleContentSchema,
  list_reveal: ListRevealContentSchema,
  quiz: QuizContentSchema,
  takeaway: TakeawayContentSchema,
} as const;

export const TopicRowSchema = z.object({
  id: z.string().uuid(),
  slug: z.string().min(1).max(120),
  title: z.string().min(1).max(160),
  exam_category: z.string().min(1).max(120),
  description: z.string().min(1).max(500),
  is_published: z.boolean(),
  created_at: z.string(),
});

export const SlideRowSchema = z.object({
  id: z.string().uuid(),
  topic_id: z.string().uuid(),
  position: z.number().int().min(1),
  visual_type: VisualTypeSchema,
  theme: SlideThemeSchema,
  content: z.unknown(),
  notes: z.string().nullable().optional(),
});

export type TitleContent = z.infer<typeof TitleContentSchema>;
export type FormulaContent = z.infer<typeof FormulaContentSchema>;
export type MappingContent = z.infer<typeof MappingContentSchema>;
export type CompareContent = z.infer<typeof CompareContentSchema>;
export type StepwiseExampleContent = z.infer<typeof StepwiseExampleContentSchema>;
export type ListRevealContent = z.infer<typeof ListRevealContentSchema>;
export type QuizContent = z.infer<typeof QuizContentSchema>;
export type TakeawayContent = z.infer<typeof TakeawayContentSchema>;

export type SlideContent =
  | { visual_type: "title"; content: TitleContent }
  | { visual_type: "formula"; content: FormulaContent }
  | { visual_type: "mapping"; content: MappingContent }
  | { visual_type: "compare"; content: CompareContent }
  | { visual_type: "stepwise_example"; content: StepwiseExampleContent }
  | { visual_type: "list_reveal"; content: ListRevealContent }
  | { visual_type: "quiz"; content: QuizContent }
  | { visual_type: "takeaway"; content: TakeawayContent };

export type ValidatedSlide = {
  id: string;
  topic_id: string;
  position: number;
  theme: SlideTheme;
  notes: string | null;
} & SlideContent;

export type Topic = z.infer<typeof TopicRowSchema>;

export interface TopicWithSlides {
  topic: Topic;
  slides: ValidatedSlide[];
}

export function validateSlideRow(raw: unknown): ValidatedSlide | null {
  const base = SlideRowSchema.safeParse(raw);
  if (!base.success) return null;

  const { id, topic_id, position, visual_type, theme, content, notes } = base.data;
  const schema = SlideContentByTypeSchema[visual_type];
  const parsedContent = schema.safeParse(content);
  if (!parsedContent.success) return null;

  return {
    id,
    topic_id,
    position,
    theme,
    notes: notes ?? null,
    visual_type,
    content: parsedContent.data,
  } as ValidatedSlide;
}
