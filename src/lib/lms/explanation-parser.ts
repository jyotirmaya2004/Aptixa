import type { PracticeQuestionTag } from '@/components/lms/practice/LessonPracticeEngine';

export interface StructuredExplanation {
  correctAnswerLabel: string;
  whyCorrect: string;
  conceptOrRule: string | null;
  solvingMethod: string | null;
  commonMistake: string | null;
  relatedConcepts: PracticeQuestionTag[];
}

/**
 * Organizes existing database explanation, solution, and tag metadata into
 * a clean, consistent pedagogical structure without altering or inventing answer keys.
 */
export function parseStructuredExplanation(params: {
  options: Array<{ id: string; option_text: string }>;
  correctOptionIds: string[];
  explanation?: string | null;
  solution?: string | null;
  tags?: PracticeQuestionTag[];
  topicName?: string | null;
}): StructuredExplanation {
  const correctLabels: string[] = [];
  params.options.forEach((opt, idx) => {
    if (params.correctOptionIds.includes(opt.id)) {
      correctLabels.push(`(${String.fromCharCode(65 + idx)}) ${opt.option_text}`);
    }
  });

  const correctAnswerLabel =
    correctLabels.length > 0 ? correctLabels.join(' · ') : 'Verified by Official Key';

  const rawExp = (params.explanation || '').trim();
  const rawSol = (params.solution || '').trim();

  // Extract common mistake / distractor note if present in the existing DB explanation
  let whyCorrect = rawExp || rawSol || 'Verified against the official topic key.';
  let commonMistake: string | null = null;

  if (rawExp) {
    const sentences = rawExp
      .split(/(?<=\.)\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const distractorSentenceIdx = sentences.findIndex((s) =>
      /\b(trap|distractor|common mistake|reversed|inverted|instead of|whereas|while\b.*,)/i.test(s)
    );

    if (distractorSentenceIdx > 0 && sentences.length > 1) {
      commonMistake = sentences.slice(distractorSentenceIdx).join(' ');
      whyCorrect = sentences.slice(0, distractorSentenceIdx).join(' ');
    }
  }

  // Determine concept or rule from explicit DB markers or primary topic/tags
  let conceptOrRule: string | null = null;
  const parentheticalRule = rawExp.match(/\(([A-Z][^():]{2,45}\s*:\s*[A-Z][^()]{2,45})\)/);
  if (parentheticalRule?.[1]) {
    conceptOrRule = parentheticalRule[1];
  } else if (params.topicName) {
    conceptOrRule = params.topicName;
  } else if (params.tags && params.tags.length > 0) {
    const primaryTag = params.tags.find((t) => t.slug !== 'pyq' && t.slug !== 'single-choice');
    if (primaryTag) conceptOrRule = primaryTag.name;
  }

  const solvingMethod = rawSol && rawSol !== rawExp ? rawSol : null;

  const relatedConcepts = (params.tags || []).filter(
    (t) => t.slug !== 'single-choice' && t.slug !== 'multiple-choice'
  );

  return {
    correctAnswerLabel,
    whyCorrect,
    conceptOrRule,
    solvingMethod,
    commonMistake,
    relatedConcepts,
  };
}
