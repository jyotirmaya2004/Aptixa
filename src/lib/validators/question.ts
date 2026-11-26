import { z } from 'zod';

export const QuestionTypeEnum = z.enum([
  'single_choice',
  'multiple_choice',
  'true_false',
  'assertion_reason',
  'passage',
]);

export const QuestionDifficultyEnum = z.enum(['easy', 'medium', 'hard']);

export const QuestionStatusEnum = z.enum([
  'draft',
  'pending_review',
  'approved',
  'published',
  'archived',
]);

export const SourceTypeEnum = z.enum([
  'manual',
  'bulk_import',
  'ai_generated',
  'textbook',
  'past_paper',
]);

export const QuestionOptionInputSchema = z.object({
  id: z.string().optional(),
  option_key: z.string().optional(),
  option_text: z.string().trim().min(1, 'Option text cannot be empty'),
  option_order: z.number().int().min(1),
  is_correct: z.boolean().default(false),
});

export const QuestionExplanationInputSchema = z.object({
  explanation: z.string().trim().min(1, 'Explanation cannot be empty'),
  solution: z.string().optional().nullable(),
});

export const ManualQuestionInputSchema = z.object({
  id: z.string().optional(),
  subject_id: z.string().min(1, 'Please select a valid subject'),
  topic_id: z.string().min(1, 'Please select a valid topic'),
  question_text: z.string().trim().min(5, 'Question text must be at least 5 characters'),
  question_type: QuestionTypeEnum.default('single_choice'),
  difficulty: QuestionDifficultyEnum.default('medium'),
  marks: z.number().min(0.25, 'Marks must be positive').default(1.0),
  negative_marks: z.number().min(0, 'Negative marks cannot be negative').default(0.0),
  language: z.string().default('en'),
  status: QuestionStatusEnum.default('draft'),
  image_url: z.string().url().optional().nullable().or(z.literal('')),
  passage_context: z.string().optional().nullable(),
  options: z.array(QuestionOptionInputSchema).min(2, 'At least 2 options are required'),
  explanation: z.string().trim().min(5, 'Explanation must be at least 5 characters'),
  solution: z.string().optional().nullable(),
  tags: z.array(z.string()).default([]),
  is_pyq: z.boolean().optional(),
  pyq_year: z.number().int().min(1950).max(2100).optional().nullable(),
  pyq_exam_id: z.string().optional().nullable(),
  source_type: SourceTypeEnum.default('manual'),
  source_reference: z.string().optional().nullable(),
});

export type ManualQuestionInput = z.infer<typeof ManualQuestionInputSchema>;

export interface QuestionValidationError {
  field?: string;
  message: string;
}

/**
 * Centralized verification rule engine for questions originating from
 * Manual entry, Bulk Excel/CSV/JSON imports, or AI Generation.
 */
export function validateQuestionPayload(
  data: unknown
): { success: true; data: ManualQuestionInput } | { success: false; errors: QuestionValidationError[] } {
  const parsed = ManualQuestionInputSchema.safeParse(data);

  if (!parsed.success) {
    const errors: QuestionValidationError[] = parsed.error.issues.map((err) => ({
      field: err.path.join('.'),
      message: err.message,
    }));
    return { success: false, errors };
  }

  const q = parsed.data;
  const semanticErrors: QuestionValidationError[] = [];

  // Check correct option count based on question type
  const correctOptions = q.options.filter((opt) => opt.is_correct);

  if (q.question_type === 'single_choice' && correctOptions.length !== 1) {
    semanticErrors.push({
      field: 'options',
      message: 'Single choice questions must have exactly one correct option marked.',
    });
  }

  if (q.question_type === 'true_false') {
    if (q.options.length !== 2) {
      semanticErrors.push({
        field: 'options',
        message: 'True/False questions must contain exactly two options.',
      });
    }
    if (correctOptions.length !== 1) {
      semanticErrors.push({
        field: 'options',
        message: 'True/False questions must have exactly one correct answer.',
      });
    }
  }

  if (q.question_type === 'multiple_choice' && correctOptions.length < 1) {
    semanticErrors.push({
      field: 'options',
      message: 'Multiple choice questions must have at least one correct option marked.',
    });
  }

  if (q.question_type === 'passage' && (!q.passage_context || q.passage_context.trim().length < 10)) {
    semanticErrors.push({
      field: 'passage_context',
      message: 'Passage-based questions require reading passage context.',
    });
  }

  // Check for duplicate option texts
  const optionTexts = new Set<string>();
  for (const opt of q.options) {
    const normalized = opt.option_text.trim().toLowerCase();
    if (optionTexts.has(normalized)) {
      semanticErrors.push({
        field: 'options',
        message: `Duplicate option text detected: "${opt.option_text}".`,
      });
      break;
    }
    optionTexts.add(normalized);
  }

  if (semanticErrors.length > 0) {
    return { success: false, errors: semanticErrors };
  }

  return { success: true, data: q };
}

/**
 * Duplicate content detection helper comparing normalized question text
 */
export function isDuplicateQuestionContent(textA: string, textB: string): boolean {
  const normA = textA.toLowerCase().replace(/[^a-z0-9]/g, '');
  const normB = textB.toLowerCase().replace(/[^a-z0-9]/g, '');
  return normA === normB;
}
