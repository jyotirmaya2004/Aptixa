import { CourseNode, Lesson, ScenarioExample } from '@/lib/lms/types';
import { sanitizeTitle } from '@/lib/lms/exam-taxonomy';
import {
  WORD_ANALOGY_SEQUENCES,
  WORD_ANALOGY_TASKS,
} from '@/lib/lms/word-analogy-data';
import {
  ANALOGY_SUBTOPIC_BUNDLES,
  resolveAnalogySubtopicKey,
} from '@/lib/lms/analogy-subtopics-data';
import {
  CLASSIFICATION_CHAPTER_SEQUENCES,
  CLASSIFICATION_CHAPTER_TASKS,
  CLASSIFICATION_SUBTOPIC_BUNDLES,
  resolveClassificationSubtopicKey,
} from '@/lib/lms/classification-data';
import {
  SERIES_CHAPTER_SEQUENCES,
  SERIES_CHAPTER_TASKS,
  SERIES_SUBTOPIC_BUNDLES,
  resolveSeriesSubtopicKey,
} from '@/lib/lms/series-completion-data';
import {
  CODING_CHAPTER_SEQUENCES,
  CODING_CHAPTER_TASKS,
  CODING_SUBTOPIC_BUNDLES,
  resolveCodingSubtopicKey,
} from '@/lib/lms/coding-decoding-data';
import {
  ALPHABET_TEST_CHAPTER_SEQUENCES,
  ALPHABET_TEST_CHAPTER_TASKS,
  ALPHABET_SUBTOPIC_BUNDLES,
  resolveAlphabetSubtopicKey,
} from '@/lib/lms/alphabet-test-data';
import {
  WORD_FORMATION_CHAPTER_SEQUENCES,
  WORD_FORMATION_CHAPTER_TASKS,
  WORD_FORMATION_SUBTOPIC_BUNDLES,
  resolveWordFormationSubtopicKey,
} from '@/lib/lms/word-formation-data';
import {
  DICTIONARY_ORDER_CHAPTER_SEQUENCES,
  DICTIONARY_ORDER_CHAPTER_TASKS,
  DICTIONARY_ORDER_SUBTOPIC_BUNDLES,
  resolveDictionaryOrderSubtopicKey,
} from '@/lib/lms/dictionary-order-data';
import {
  MATH_OPS_CHAPTER_SEQUENCES,
  MATH_OPS_CHAPTER_TASKS,
  MATH_OPS_SUBTOPIC_BUNDLES,
  resolveMathOpsSubtopicKey,
} from '@/lib/lms/mathematical-operations-data';
import {
  BLOOD_RELATIONS_CHAPTER_SEQUENCES,
  BLOOD_RELATIONS_CHAPTER_TASKS,
  BLOOD_RELATIONS_SUBTOPIC_BUNDLES,
  resolveBloodRelationsSubtopicKey,
} from '@/lib/lms/blood-relations-data';
import {
  DIRECTION_DISTANCE_CHAPTER_SEQUENCES,
  DIRECTION_DISTANCE_CHAPTER_TASKS,
  DIRECTION_DISTANCE_SUBTOPIC_BUNDLES,
  resolveDirectionDistanceSubtopicKey,
} from '@/lib/lms/direction-distance-data';
import {
  RANKING_ORDER_CHAPTER_SEQUENCES,
  RANKING_ORDER_CHAPTER_TASKS,
  RANKING_ORDER_SUBTOPIC_BUNDLES,
  resolveRankingOrderSubtopicKey,
} from '@/lib/lms/ranking-order-data';
import {
  LOGICAL_SEQUENCE_CHAPTER_SEQUENCES,
  LOGICAL_SEQUENCE_CHAPTER_TASKS,
  LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES,
  resolveLogicalSequenceSubtopicKey,
} from '@/lib/lms/logical-sequence-data';
import {
  SYLLOGISM_CHAPTER_SEQUENCES,
  SYLLOGISM_CHAPTER_TASKS,
  SYLLOGISM_SUBTOPIC_BUNDLES,
  resolveSyllogismSubtopicKey,
} from '@/lib/lms/syllogism-data';
import {
  INEQUALITY_CHAPTER_SEQUENCES,
  INEQUALITY_CHAPTER_TASKS,
  INEQUALITY_SUBTOPIC_BUNDLES,
  resolveInequalitySubtopicKey,
} from '@/lib/lms/inequality-data';
import {
  VENN_DIAGRAM_CHAPTER_SEQUENCES,
  VENN_DIAGRAM_CHAPTER_TASKS,
  VENN_DIAGRAM_SUBTOPIC_BUNDLES,
  resolveVennDiagramSubtopicKey,
} from '@/lib/lms/venn-diagram-data';
import {
  STATEMENT_CONCLUSION_CHAPTER_SEQUENCES,
  STATEMENT_CONCLUSION_CHAPTER_TASKS,
  STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES,
  resolveStatementConclusionSubtopicKey,
} from '@/lib/lms/statement-conclusion-data';
import {
  STATEMENT_ASSUMPTION_CHAPTER_SEQUENCES,
  STATEMENT_ASSUMPTION_CHAPTER_TASKS,
  STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES,
  resolveStatementAssumptionSubtopicKey,
} from '@/lib/lms/statement-assumption-data';
import {
  STATEMENT_ARGUMENT_CHAPTER_SEQUENCES,
  STATEMENT_ARGUMENT_CHAPTER_TASKS,
  STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES,
  resolveStatementArgumentSubtopicKey,
} from '@/lib/lms/statement-argument-data';
import {
  STATEMENT_INFERENCE_CHAPTER_SEQUENCES,
  STATEMENT_INFERENCE_CHAPTER_TASKS,
  STATEMENT_INFERENCE_SUBTOPIC_BUNDLES,
  resolveStatementInferenceSubtopicKey,
} from '@/lib/lms/statement-inference-data';
import type { PracticeQuestionItem } from '../practice/LessonPracticeEngine';

export type SlideTemplateType =
  | 'concept_hook'
  | 'core_explanation'
  | 'formula_rule'
  | 'relationship_viz'
  | 'worked_example'
  | 'comparison'
  | 'exam_trap'
  | 'active_recall'
  | 'concept_summary'
  // Legacy aliases retained for seamless compatibility
  | 'concept_intro'
  | 'definition'
  | 'diagram'
  | 'mnemonic'
  | 'relation_gallery';

export interface VisualSequence {
  id: string;
  type: SlideTemplateType;
  title: string;
  subtitle?: string;
  content: {
    heroStatement?: string;
    explanation?: string;
    supportingPoints?: string[];
    highlightedStatement?: string;
    governingFormula?: string;
    formulaVariables?: { symbol: string; meaning: string }[];
    whenToUse?: string;
    whenNotToUse?: string;
    simpleExample?: string;
    imageUrl?: string | null;
    interactiveParts?: { label: string; text: string; role?: string }[];
    relationPairs?: {
      termA: string;
      termB: string;
      relation: string;
      note?: string;
      category?: string;
    }[];
    comparisonLeft?: { title: string; items: string[]; status: 'valid' | 'positive' };
    comparisonRight?: { title: string; items: string[]; status: 'invalid' | 'negative' };
    exampleProblem?: {
      statement: string;
      concept?: string;
      relationship?: string;
      steps: { stepNumber: number; title: string; explanation: string; takeaway?: string }[];
      finalAnswer: string;
    };
    diagramType?: 'euler_venn' | 'relational_flow' | 'analogy_bridge';
    caseExplorer?: {
      title: string;
      cases: {
        id: string;
        label: string;
        badge?: string;
        rule: string;
        example: string;
        caution?: string;
        color?: 'navy' | 'blue' | 'emerald' | 'coral';
      }[];
    };
    trapInsight?: {
      trapName: string;
      fallacyExplanation: string;
      correctReasoning?: string;
      howToEvade: string;
      speedRule: string;
    };
    recallChallenge?: {
      prompt: string;
      question: string;
      hint?: string;
      answer: string;
      explanation: string;
    };
    summaryData?: {
      mainConcept: string;
      governingRule: string;
      importantExample: string;
      keyTakeaway: string;
    };
    mnemonicData?: {
      acronym: string;
      expansion: string;
      explanation: string;
      triggerKeywords: string[];
    };
  };
}

export interface InteractiveTaskItem {
  id: string;
  type: 'match' | 'ordering' | 'conclusion_validation' | 'fill_missing';
  title: string;
  instructions: string;
  data: {
    matchPairs?: { id: string; left: string; right: string }[];
    stepsToOrder?: { id: string; text: string; correctOrder: number }[];
    statementContext?: string;
    conclusions?: string[];
    options?: { id: string; text: string; isCorrect: boolean }[];
    sentenceWithBlank?: string;
    missingOptions?: { id: string; text: string; isCorrect: boolean }[];
    explanation: string;
  };
}

function buildSequencesFromSupabaseLesson(
  cleanTitle: string,
  activeLesson: Lesson,
  courseNode: CourseNode,
  scenarios: ScenarioExample[]
): VisualSequence[] {
  // If this lesson already stores serialized VisualSequence slides in `logic_pattern` blocks,
  // hydrate and return them directly in display order so rich explorers & traps are preserved.
  const logicPatternSlides: VisualSequence[] = [];
  for (const sec of activeLesson.sections || []) {
    for (const b of sec.blocks || []) {
      if (b.block_type === 'logic_pattern' && b.payload && typeof b.payload === 'object') {
        const p = b.payload as Record<string, unknown>;
        if (typeof p.type === 'string' && p.content && typeof p.content === 'object') {
          logicPatternSlides.push({
            id: typeof p.id === 'string' ? p.id : `lp-${b.id}`,
            type: p.type as SlideTemplateType,
            title: typeof p.title === 'string' ? p.title : b.title || cleanTitle,
            subtitle: typeof p.subtitle === 'string' ? p.subtitle : undefined,
            content: p.content as VisualSequence['content'],
          });
        }
      }
    }
  }
  if (logicPatternSlides.length > 0) {
    return logicPatternSlides;
  }

  const slides: VisualSequence[] = [];
  const branchLower = (courseNode.course_branch || courseNode.path || '').toLowerCase();
  const isQuantOrMath =
    branchLower.includes('quantitative') || branchLower.includes('mathematics');
  const isSyllogism = cleanTitle.toLowerCase().includes('syllogism');

  // 1. Template A — Concept Hook from Lesson summary & first concept block
  const conceptBlock = (activeLesson.sections || [])
    .flatMap((s) => s.blocks || [])
    .find((b) => b.block_type === 'concept');

  const conceptPayload = (conceptBlock?.payload || {}) as Record<string, unknown>;
  const hookTitle =
    (typeof conceptPayload.key_principle === 'string' && conceptPayload.key_principle) ||
    activeLesson.title ||
    cleanTitle;
  const hookExplanation =
    (typeof conceptPayload.definition === 'string' && conceptPayload.definition) ||
    activeLesson.summary ||
    '';

  if (hookTitle || hookExplanation) {
    slides.push({
      id: `hook-${activeLesson.id}`,
      type: 'concept_hook',
      title: cleanTitle,
      subtitle: 'Concept Hook',
      content: {
        heroStatement: hookTitle,
        explanation: hookExplanation,
        interactiveParts: (activeLesson.methods || []).slice(0, 2).map((m) => ({
          label: m.name,
          text: m.description || m.formula || 'Structured approach.',
          role: m.approach_type,
        })),
      },
    });
  }

  // 2. Map Supabase Lesson Sections & Blocks into appropriate Templates
  for (const sec of activeLesson.sections || []) {
    for (const b of sec.blocks || []) {
      const p = (b.payload || {}) as Record<string, unknown>;

      if (b.block_type === 'formula') {
        const varsObj =
          p.variables && typeof p.variables === 'object'
            ? Object.entries(p.variables as Record<string, unknown>).map(([k, v]) => ({
                symbol: k,
                meaning: String(v),
              }))
            : [];
        slides.push({
          id: `formula-${b.id}`,
          type: 'formula_rule',
          title: b.title || sec.title,
          subtitle: 'Formula & Rule',
          content: {
            heroStatement: b.title || (typeof p.formula_name === 'string' ? p.formula_name : sec.title),
            governingFormula: typeof p.latex === 'string' ? p.latex : typeof p.formula === 'string' ? p.formula : '',
            explanation: typeof p.description === 'string' ? p.description : undefined,
            formulaVariables: varsObj,
            whenToUse: typeof p.when_to_use === 'string' ? p.when_to_use : undefined,
            whenNotToUse: typeof p.when_not_to_use === 'string' ? p.when_not_to_use : undefined,
            simpleExample: typeof p.example === 'string' ? p.example : undefined,
          },
        });
      } else if (b.block_type === 'comparison' && Array.isArray(p.entities)) {
        const entities = p.entities as Array<{ name: string; values: string[] }>;
        if (entities.length >= 2 && entities[0] && entities[1]) {
          slides.push({
            id: `comp-${b.id}`,
            type: 'comparison',
            title: b.title || sec.title,
            subtitle: 'Comparison',
            content: {
              heroStatement: b.title || sec.title,
              comparisonLeft: { title: entities[0].name, items: entities[0].values || [], status: 'positive' },
              comparisonRight: { title: entities[1].name, items: entities[1].values || [], status: 'negative' },
            },
          });
        }
      } else if (b.block_type === 'theory') {
        const points = Array.isArray(p.points)
          ? (p.points as string[])
          : Array.isArray(p.subsections)
          ? (p.subsections as Array<{ subtitle: string; content: string }>).map(
              (sub) => `${sub.subtitle}: ${sub.content}`
            )
          : undefined;

        const textBody =
          (typeof p.text === 'string' && p.text) ||
          (typeof p.content === 'string' && p.content) ||
          undefined;

        slides.push({
          id: `theory-${b.id}`,
          type: 'core_explanation',
          title: b.title || sec.title,
          subtitle: sec.title,
          content: {
            heroStatement: b.title || sec.title,
            explanation: textBody,
            supportingPoints: points,
          },
        });
      } else if (b.block_type === 'table' && Array.isArray(p.columns) && Array.isArray(p.rows)) {
        const cols = p.columns as string[];
        const rows = p.rows as string[][];
        slides.push({
          id: `table-${b.id}`,
          type: 'relationship_viz',
          title: b.title || sec.title,
          subtitle: 'Structural Mapping',
          content: {
            heroStatement: b.title || sec.title,
            relationPairs: rows.slice(0, 8).map((r) => ({
              termA: r[0] || '',
              relation: cols[1] ? `${cols[1]}:` : 'maps to',
              termB: r[1] || '',
              note: r.slice(2).filter(Boolean).join(' · '),
              category: cols[0] || undefined,
            })),
          },
        });
      } else if (b.block_type === 'timeline' && Array.isArray(p.events)) {
        const events = p.events as Array<{ period: string; title: string; detail: string }>;
        slides.push({
          id: `timeline-${b.id}`,
          type: 'relationship_viz',
          title: b.title || sec.title,
          subtitle: 'Chronological Sequence',
          content: {
            heroStatement: b.title || sec.title,
            relationPairs: events.slice(0, 8).map((ev) => ({
              termA: ev.period,
              relation: '→',
              termB: ev.title,
              note: ev.detail,
            })),
          },
        });
      } else if (b.block_type === 'memory_trick' && Array.isArray(p.rules)) {
        slides.push({
          id: `trap-${b.id}`,
          type: 'exam_trap',
          title: b.title || 'Elimination & Caution Rules',
          subtitle: 'Exam Trap & Guardrails',
          content: {
            heroStatement: (p.rules as string[]).join(' '),
            trapInsight: {
              trapName: b.title || 'Common Examination Pitfalls',
              fallacyExplanation:
                'Candidates lose marks by skipping premise polarity and scope checks under time pressure.',
              correctReasoning: (p.rules as string[]).join(' · '),
              howToEvade: (p.rules as string[])[0] || 'Check premise structure before evaluating options.',
              speedRule: (p.rules as string[])[0] || 'Verify structural rules first.',
            },
          },
        });
      }
    }
  }

  // 3. Quantitative / Method Formulas (Template C) — includes when to use & when NOT to use
  for (const method of activeLesson.methods || []) {
    if (!method.formula && !method.description) continue;
    slides.push({
      id: `method-${method.id}`,
      type: 'formula_rule',
      title: method.name,
      subtitle: `${method.approach_type} Technique`,
      content: {
        heroStatement: method.name,
        governingFormula: method.formula || undefined,
        explanation: method.description || undefined,
        whenToUse: method.pros?.join(' · ') || undefined,
        whenNotToUse: method.cons?.join(' · ') || undefined,
        simpleExample:
          Array.isArray(method.steps) && method.steps.length > 0
            ? method.steps.map((s) => `${s.step}. ${s.action}`).join('\n')
            : undefined,
      },
    });
  }

  // Syllogism & All-Cases Interactive Explorer (Covers every possible premise & edge case)
  if (isSyllogism) {
    slides.push({
      id: `venn-${activeLesson.id}`,
      type: 'relationship_viz',
      title: 'All Syllogism Cases',
      subtitle: 'Venn & Edge Cases',
      content: {
        heroStatement: 'Inspect all 4 proposition types and special possibility cases.',
        diagramType: 'euler_venn',
        caseExplorer: {
          title: 'All Possible Syllogism Cases',
          cases: [
            {
              id: 'case-all',
              label: 'All A are B (A)',
              badge: 'Universal +',
              rule: 'Every A sits inside B. Reverse (All B are A) is only a possibility, never definite.',
              example: 'All Apples are Fruits -> Some Fruits are Apples (True).',
              color: 'navy',
            },
            {
              id: 'case-no',
              label: 'No A is B (E)',
              badge: 'Universal -',
              rule: 'Disjoint sets. Both sides are strictly excluded (No B is A is also True).',
              example: 'No Pen is Pencil -> Some Pens are not Pencils (True).',
              color: 'coral',
            },
            {
              id: 'case-some',
              label: 'Some A are B (I)',
              badge: 'Particular +',
              rule: 'At least one overlap exists. Does NOT prove Some A are not B.',
              example: 'Some Cats are Pets -> Some Pets are Cats (True).',
              color: 'blue',
            },
            {
              id: 'case-somenot',
              label: 'Some A not B (O)',
              badge: 'Particular -',
              rule: 'One-sided exclusion. Never reverse it to Some B are not A.',
              example: 'Some Birds cannot fly -> Reversible check fails.',
              caution: 'No conclusion follows from two negative or two particular premises.',
              color: 'coral',
            },
            {
              id: 'case-either',
              label: 'Either / Or Pair',
              badge: 'Complementary',
              rule: 'Both individual conclusions uncertain + same Subject/Predicate + (Some + No) or (All + Some Not).',
              example: 'Statement: Some A are B, Some B are C -> Either All A are C or No A is C (Special check: Some + No).',
              color: 'emerald',
            },
            {
              id: 'case-poss',
              label: 'Possibility',
              badge: 'Modal Check',
              rule: 'Any relationship NOT contradicted by the base statements is a valid possibility.',
              example: 'If A & C have no stated link, "All A being C is a possibility" = True.',
              color: 'blue',
            },
          ],
        },
      },
    });
  } else {
    // Dynamic All-Cases Explorer aggregating every method, trick, or key rule for any subject
    const extractedCases: NonNullable<VisualSequence['content']['caseExplorer']>['cases'] = [];
    const palette: Array<'navy' | 'coral' | 'blue' | 'emerald'> = ['navy', 'coral', 'blue', 'emerald'];

    for (const [idx, m] of (activeLesson.methods || []).entries()) {
      extractedCases.push({
        id: `m-case-${m.id}`,
        label: m.name,
        badge: m.approach_type,
        rule: m.formula || m.description || 'Apply standard rule.',
        example: Array.isArray(m.steps) && m.steps[0] ? m.steps[0].action : m.pros?.[0] || cleanTitle,
        caution: m.cons?.[0],
        color: palette[idx % palette.length],
      });
    }

    for (const [idx, tr] of (activeLesson.tricks || []).entries()) {
      extractedCases.push({
        id: `t-case-${tr.id}`,
        label: tr.title,
        badge: 'Shortcut / Edge Case',
        rule: tr.description,
        example: tr.example || cleanTitle,
        color: palette[(idx + 1) % palette.length],
      });
    }

    if (extractedCases.length >= 2) {
      slides.push({
        id: `cases-${activeLesson.id}`,
        type: 'relationship_viz',
        title: `All ${cleanTitle} Cases`,
        subtitle: 'Interactive Case Map',
        content: {
          heroStatement: `Switch between every rule & case in ${cleanTitle}.`,
          caseExplorer: {
            title: 'All Cases',
            cases: extractedCases.slice(0, 6),
          },
        },
      });
    }
  }

  // 4. Worked Examples (Template E)
  for (const ex of activeLesson.examples || []) {
    const stepLines = ex.standard_solution
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const parsedSteps =
      stepLines.length > 1
        ? stepLines.map((line, i) => ({
            stepNumber: i + 1,
            title: `Phase ${i + 1}`,
            explanation: line.replace(/^Step\s*\d+\s*:\s*/i, ''),
          }))
        : [
            {
              stepNumber: 1,
              title: 'Standard Derivation',
              explanation: ex.standard_solution,
            },
          ];

    if (ex.alternative_solution) {
      parsedSteps.push({
        stepNumber: parsedSteps.length + 1,
        title: isQuantOrMath ? 'Shortcut Method' : 'Alternative View',
        explanation: ex.alternative_solution,
      });
    }

    slides.push({
      id: `ex-${ex.id}`,
      type: 'worked_example',
      title: 'Worked Example',
      subtitle: `${ex.difficulty.toUpperCase()} Walkthrough`,
      content: {
        heroStatement: `Apply ${cleanTitle}`,
        exampleProblem: {
          statement: ex.question_text,
          concept: activeLesson.title || cleanTitle,
          steps: parsedSteps,
          finalAnswer: ex.key_takeaway || 'Verified solution complete.',
        },
      },
    });
  }

  // 5. Active Recall slide from Scenarios or Tricks (Template H)
  if (scenarios.length > 0 && scenarios[0]) {
    const sc = scenarios[0];
    slides.push({
      id: `recall-sc-${sc.id}`,
      type: 'active_recall',
      title: 'Active Recall Check',
      subtitle: sc.domain,
      content: {
        recallChallenge: {
          prompt: 'Can you identify the governing concept before revealing the answer?',
          question: sc.narrative,
          answer: sc.concept_applied,
          explanation: `${sc.worked_solution}${sc.key_insight ? `\n\nKey Insight: ${sc.key_insight}` : ''}`,
        },
      },
    });
  }

  // 6. Concept Summary & Memory Tricks (Template I)
  const firstTrick = activeLesson.tricks?.[0];
  slides.push({
    id: `summary-${activeLesson.id}`,
    type: 'concept_summary',
    title: 'Concept Summary',
    subtitle: 'Consolidation & Revision',
    content: {
      summaryData: {
        mainConcept: cleanTitle,
        governingRule:
          firstTrick?.description ||
          activeLesson.methods?.[0]?.formula ||
          activeLesson.summary ||
          `Core rules of ${cleanTitle}`,
        importantExample:
          firstTrick?.example ||
          activeLesson.examples?.[0]?.key_takeaway ||
          'Practice applying the rule step by step before optimizing for speed.',
        keyTakeaway:
          activeLesson.examples?.[0]?.key_takeaway ||
          `Master the core relationship in ${cleanTitle} before timed drills.`,
      },
    },
  });

  return slides;
}

export function compileVisualSequences(
  topicTitle: string,
  courseNode: CourseNode,
  activeLesson?: Lesson | null,
  fallbackDeliveryContent?: { summary: string; sections: { heading: string; body: string }[] } | null,
  scenarios: ScenarioExample[] = [],
  practiceQuestions: PracticeQuestionItem[] = []
): VisualSequence[] {
  const cleanTitle = sanitizeTitle(topicTitle);

  const syllogismKey = resolveSyllogismSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (syllogismKey) {
    return SYLLOGISM_SUBTOPIC_BUNDLES[syllogismKey].sequences;
  }

  const isSyllogism =
    cleanTitle.toLowerCase().includes('syllogism') ||
    courseNode.path.toLowerCase().includes('syllogism') ||
    courseNode.slug.toLowerCase().includes('syllogism');
  if (isSyllogism) {
    return SYLLOGISM_CHAPTER_SEQUENCES;
  }

  const inequalityKey = resolveInequalitySubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (inequalityKey) {
    return INEQUALITY_SUBTOPIC_BUNDLES[inequalityKey].sequences;
  }

  const normalizedIneqPath = courseNode.path.toLowerCase();
  const isLogicalInequality =
    normalizedIneqPath.includes('02_logical_reasoning/inequality') ||
    (cleanTitle.toLowerCase() === 'inequality' &&
      normalizedIneqPath.includes('01_reasoning_ability'));
  if (isLogicalInequality) {
    return INEQUALITY_CHAPTER_SEQUENCES;
  }

  const vennDiagramKey = resolveVennDiagramSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (vennDiagramKey) {
    return VENN_DIAGRAM_SUBTOPIC_BUNDLES[vennDiagramKey].sequences;
  }

  const isVennDiagram =
    !courseNode.path.toLowerCase().includes('syllogism') &&
    (courseNode.path.toLowerCase().includes('venn_diagram') ||
      courseNode.slug.toLowerCase() === 'venn_diagram' ||
      cleanTitle.toLowerCase() === 'venn diagram');
  if (isVennDiagram) {
    return VENN_DIAGRAM_CHAPTER_SEQUENCES;
  }

  const statementConclusionKey = resolveStatementConclusionSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (statementConclusionKey) {
    return STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES[statementConclusionKey].sequences;
  }

  const normalizedScPath = courseNode.path.toLowerCase();
  const isStatementConclusion =
    normalizedScPath.includes('02_logical_reasoning/statement_conclusion') ||
    courseNode.slug.toLowerCase() === 'statement_conclusion' ||
    cleanTitle.toLowerCase() === 'statement conclusion';
  if (isStatementConclusion) {
    return STATEMENT_CONCLUSION_CHAPTER_SEQUENCES;
  }

  const statementAssumptionKey = resolveStatementAssumptionSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (statementAssumptionKey) {
    return STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES[statementAssumptionKey].sequences;
  }

  const normalizedSaPath = courseNode.path.toLowerCase();
  const isStatementAssumption =
    normalizedSaPath.includes('02_logical_reasoning/statement_assumption') ||
    courseNode.slug.toLowerCase() === 'statement_assumption' ||
    cleanTitle.toLowerCase() === 'statement assumption';
  if (isStatementAssumption) {
    return STATEMENT_ASSUMPTION_CHAPTER_SEQUENCES;
  }

  const statementArgumentKey = resolveStatementArgumentSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (statementArgumentKey) {
    return STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES[statementArgumentKey].sequences;
  }

  const normalizedSargPath = courseNode.path.toLowerCase();
  const isStatementArgument =
    normalizedSargPath.includes('02_logical_reasoning/statement_argument') ||
    courseNode.slug.toLowerCase() === 'statement_argument' ||
    cleanTitle.toLowerCase() === 'statement argument';
  if (isStatementArgument) {
    return STATEMENT_ARGUMENT_CHAPTER_SEQUENCES;
  }

  const statementInferenceKey = resolveStatementInferenceSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (statementInferenceKey) {
    return STATEMENT_INFERENCE_SUBTOPIC_BUNDLES[statementInferenceKey].sequences;
  }

  const normalizedSinfPath = courseNode.path.toLowerCase();
  const isStatementInference =
    normalizedSinfPath.includes('02_logical_reasoning/statement_inference') ||
    courseNode.slug.toLowerCase() === 'statement_inference' ||
    cleanTitle.toLowerCase() === 'statement inference';
  if (isStatementInference) {
    return STATEMENT_INFERENCE_CHAPTER_SEQUENCES;
  }

  if (
    activeLesson &&
    (activeLesson.sections?.length ||
      activeLesson.methods?.length ||
      activeLesson.examples?.length)
  ) {
    const built = buildSequencesFromSupabaseLesson(
      cleanTitle,
      activeLesson,
      courseNode,
      scenarios
    );
    if (built.length >= 2) {
      return built;
    }
  }

  const subtopicKey = resolveAnalogySubtopicKey(`${cleanTitle} ${courseNode.path} ${courseNode.slug}`);
  if (subtopicKey) {
    return ANALOGY_SUBTOPIC_BUNDLES[subtopicKey].sequences;
  }

  const classificationKey = resolveClassificationSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (classificationKey) {
    return CLASSIFICATION_SUBTOPIC_BUNDLES[classificationKey].sequences;
  }

  const isClassification =
    cleanTitle.toLowerCase().includes('classification') ||
    courseNode.path.toLowerCase().includes('classification') ||
    courseNode.slug.toLowerCase().includes('classification');

  if (isClassification) {
    return CLASSIFICATION_CHAPTER_SEQUENCES;
  }

  const seriesKey = resolveSeriesSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (seriesKey) {
    return SERIES_SUBTOPIC_BUNDLES[seriesKey].sequences;
  }

  const isSeries =
    cleanTitle.toLowerCase().includes('series completion') ||
    courseNode.path.toLowerCase().includes('series_completion') ||
    courseNode.slug.toLowerCase().includes('series_completion');
  if (isSeries) {
    return SERIES_CHAPTER_SEQUENCES;
  }

  const codingKey = resolveCodingSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (codingKey) {
    return CODING_SUBTOPIC_BUNDLES[codingKey].sequences;
  }

  const isCoding =
    cleanTitle.toLowerCase().includes('coding') ||
    courseNode.path.toLowerCase().includes('coding_decoding') ||
    courseNode.slug.toLowerCase().includes('coding_decoding');
  if (isCoding) {
    return CODING_CHAPTER_SEQUENCES;
  }

  const wordFormationKey = resolveWordFormationSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (wordFormationKey) {
    return WORD_FORMATION_SUBTOPIC_BUNDLES[wordFormationKey].sequences;
  }

  const dictionaryOrderKey = resolveDictionaryOrderSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (dictionaryOrderKey) {
    return DICTIONARY_ORDER_SUBTOPIC_BUNDLES[dictionaryOrderKey].sequences;
  }

  const mathOpsKey = resolveMathOpsSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (mathOpsKey) {
    return MATH_OPS_SUBTOPIC_BUNDLES[mathOpsKey].sequences;
  }

  const bloodRelationsKey = resolveBloodRelationsSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (bloodRelationsKey) {
    return BLOOD_RELATIONS_SUBTOPIC_BUNDLES[bloodRelationsKey].sequences;
  }

  const directionDistanceKey = resolveDirectionDistanceSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (directionDistanceKey) {
    return DIRECTION_DISTANCE_SUBTOPIC_BUNDLES[directionDistanceKey].sequences;
  }

  const rankingOrderKey = resolveRankingOrderSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (rankingOrderKey) {
    return RANKING_ORDER_SUBTOPIC_BUNDLES[rankingOrderKey].sequences;
  }

  const logicalSequenceKey = resolveLogicalSequenceSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (logicalSequenceKey) {
    return LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES[logicalSequenceKey].sequences;
  }

  const alphabetKey = resolveAlphabetSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (alphabetKey) {
    return ALPHABET_SUBTOPIC_BUNDLES[alphabetKey].sequences;
  }

  const isWordFormation =
    !courseNode.path.toLowerCase().includes('alphabet_test') &&
    (cleanTitle.toLowerCase() === 'word formation' ||
      courseNode.path.toLowerCase().endsWith('/word_formation') ||
      courseNode.slug.toLowerCase() === 'word_formation');
  if (isWordFormation) {
    return WORD_FORMATION_CHAPTER_SEQUENCES;
  }

  const isDictionaryOrder =
    !courseNode.path.toLowerCase().includes('alphabet_test') &&
    (cleanTitle.toLowerCase() === 'dictionary order' ||
      courseNode.path.toLowerCase().endsWith('/dictionary_order') ||
      courseNode.slug.toLowerCase() === 'dictionary_order');
  if (isDictionaryOrder) {
    return DICTIONARY_ORDER_CHAPTER_SEQUENCES;
  }

  const isVerbalMathOps = courseNode.path
    .toLowerCase()
    .includes('01_verbal_reasoning/mathematical_operations');
  if (isVerbalMathOps) {
    return MATH_OPS_CHAPTER_SEQUENCES;
  }

  const isBloodRelations =
    cleanTitle.toLowerCase().includes('blood relation') ||
    courseNode.path.toLowerCase().includes('blood_relations') ||
    courseNode.slug.toLowerCase().includes('blood_relations');
  if (isBloodRelations) {
    return BLOOD_RELATIONS_CHAPTER_SEQUENCES;
  }

  const isDirectionDistance =
    cleanTitle.toLowerCase().includes('direction distance') ||
    cleanTitle.toLowerCase().includes('direction sense') ||
    courseNode.path.toLowerCase().includes('direction_distance') ||
    courseNode.slug.toLowerCase().includes('direction_distance');
  if (isDirectionDistance) {
    return DIRECTION_DISTANCE_CHAPTER_SEQUENCES;
  }

  const isRankingOrder =
    !courseNode.path.toLowerCase().includes('dictionary_order') &&
    !courseNode.path.toLowerCase().includes('alphabet_test') &&
    (cleanTitle.toLowerCase().includes('ranking order') ||
      cleanTitle.toLowerCase().includes('ranking & order') ||
      courseNode.path.toLowerCase().includes('ranking_order') ||
      courseNode.slug.toLowerCase().includes('ranking_order'));
  if (isRankingOrder) {
    return RANKING_ORDER_CHAPTER_SEQUENCES;
  }

  const isLogicalSequence =
    cleanTitle.toLowerCase().includes('logical sequence') ||
    cleanTitle.toLowerCase().includes('logical sequencing') ||
    courseNode.path.toLowerCase().includes('logical_sequence') ||
    courseNode.slug.toLowerCase().includes('logical_sequence');
  if (isLogicalSequence) {
    return LOGICAL_SEQUENCE_CHAPTER_SEQUENCES;
  }

  const isAlphabetTest =
    cleanTitle.toLowerCase().includes('alphabet test') ||
    courseNode.path.toLowerCase().includes('alphabet_test') ||
    courseNode.slug.toLowerCase().includes('alphabet_test');
  if (isAlphabetTest) {
    return ALPHABET_TEST_CHAPTER_SEQUENCES;
  }

  const isAnalogy =
    cleanTitle.toLowerCase().includes('analogy') ||
    courseNode.path.toLowerCase().includes('analogy') ||
    courseNode.slug.toLowerCase().includes('analogy');

  if (isAnalogy) {
    const baseAnalogy = [...WORD_ANALOGY_SEQUENCES];
    // Ensure an interactive All-Cases Analogy overview appears right after the intro hook
    const allAnalogyCasesSlide: VisualSequence = {
      id: 'analogy-all-cases',
      type: 'relationship_viz',
      title: 'All Analogy Cases',
      subtitle: 'Interactive Case Guide',
      content: {
        heroStatement: 'Select any analogy type to see its rule, pair, and trap.',
        caseExplorer: {
          title: 'All Analogy Cases',
          cases: [
            {
              id: 'c-inst',
              label: 'Instrument -> Measure',
              badge: 'Science',
              rule: 'Device on Left measures quantity on Right.',
              example: 'Barometer -> Atmospheric Pressure',
              caution: 'Keep order Device -> Quantity, not reverse.',
              color: 'coral',
            },
            {
              id: 'c-cap',
              label: 'Country -> Capital',
              badge: 'Geography',
              rule: 'Sovereign nation paired with its official seat.',
              example: 'Australia -> Canberra (not Sydney)',
              caution: 'Watch out for famous commercial cities.',
              color: 'blue',
            },
            {
              id: 'c-dwell',
              label: 'Animal -> Dwelling',
              badge: 'Habitat',
              rule: 'Creature paired with enclosed shelter.',
              example: 'Lion -> Den | Bee -> Apiary',
              caution: 'Meadow is grazing ground, Byre/Shed is shelter.',
              color: 'emerald',
            },
            {
              id: 'c-tool',
              label: 'Worker -> Tool',
              badge: 'Profession',
              rule: 'Practitioner paired with primary hand tool.',
              example: 'Sculptor -> Chisel | Surgeon -> Scalpel',
              caution: 'Do not confuse Stone (material) with Chisel (tool).',
              color: 'navy',
            },
            {
              id: 'c-unit',
              label: 'Quantity -> SI Unit',
              badge: 'Physics',
              rule: 'Physical dimension mapped to SI unit.',
              example: 'Force -> Newton | Resistance -> Ohm',
              caution: 'Power = Watt; Energy / Work = Joule.',
              color: 'coral',
            },
            {
              id: 'c-num',
              label: 'Number & Letter Rules',
              badge: 'Pattern',
              rule: 'Check Cube/Square -> Prime -> Difference -> Letter Shift.',
              example: '6 : 222 :: 7 : 350  (n^3 + n)  |  AZ : BY (sum 27)',
              caution: 'Match exact mathematical operation and direction.',
              color: 'blue',
            },
          ],
        },
      },
    };
    baseAnalogy.splice(Math.min(1, baseAnalogy.length), 0, allAnalogyCasesSlide);
    baseAnalogy.push({
      id: 'analogy-active-recall',
      type: 'active_recall',
      title: 'Quick Check',
      subtitle: 'Active Recall',
      content: {
        recallChallenge: {
          prompt: 'Think of the exact rule before revealing.',
          question: 'France : Paris :: Australia : ?',
          hint: 'Official seat of government.',
          answer: 'Canberra',
          explanation: 'Country -> Capital. Canberra is Australia’s capital (Sydney is a distractor).',
        },
      },
    });
    baseAnalogy.push({
      id: 'analogy-summary',
      type: 'concept_summary',
      title: 'Analogy Summary',
      subtitle: 'Key Takeaway',
      content: {
        summaryData: {
          mainConcept: 'A : B :: C : D',
          governingRule: 'Find the exact link from A -> B, then apply it unchanged from C -> D.',
          importantExample: 'Ammeter : Current :: Barometer : Pressure',
          keyTakeaway: 'Match relationship, category, and left-to-right direction.',
        },
      },
    });
    return baseAnalogy;
  }

  if (fallbackDeliveryContent && fallbackDeliveryContent.sections.length > 0) {
    const fallbackSlides: VisualSequence[] = [
      {
        id: 'fallback-hook',
        type: 'concept_hook',
        title: cleanTitle,
        subtitle: 'Concept Introduction',
        content: {
          heroStatement: cleanTitle,
          explanation: fallbackDeliveryContent.summary,
          interactiveParts: fallbackDeliveryContent.sections.slice(0, 2).map((s) => ({
            label: s.heading,
            text: s.body,
            role: 'Key Principle',
          })),
        },
      },
      ...fallbackDeliveryContent.sections.map((sec, idx) => ({
        id: `fallback-sec-${idx}`,
        type: 'core_explanation' as const,
        title: sec.heading,
        subtitle: `${cleanTitle} · Concept ${idx + 1}`,
        content: {
          heroStatement: sec.heading,
          explanation: sec.body,
        },
      })),
    ];

    if (practiceQuestions.length > 0 && practiceQuestions[0]) {
      const pq = practiceQuestions[0];
      fallbackSlides.push({
        id: `fallback-recall-${pq.id}`,
        type: 'active_recall',
        title: 'Quick Concept Check',
        subtitle: 'Active Recall',
        content: {
          recallChallenge: {
            prompt: 'Think through the relationship or rule before checking the options.',
            question: pq.question_text,
            answer: pq.options[0]?.option_text || 'Proceed to Questions Mode to verify.',
            explanation: `Available choices: ${pq.options.map((o) => o.option_text).join(' | ')}. Move to the Questions stage to submit and inspect full step-by-step feedback.`,
          },
        },
      });
    }

    fallbackSlides.push({
      id: 'fallback-summary',
      type: 'concept_summary',
      title: `${cleanTitle} Summary`,
      subtitle: 'Revision Takeaway',
      content: {
        summaryData: {
          mainConcept: cleanTitle,
          governingRule: fallbackDeliveryContent.summary,
          importantExample:
            fallbackDeliveryContent.sections[0]?.body ||
            `Apply the core principle of ${cleanTitle} in the Tasks and Questions stages.`,
          keyTakeaway: `Connect the foundational definition of ${cleanTitle} directly to exam problem patterns.`,
        },
      },
    });

    return fallbackSlides;
  }

  return [
    {
      id: 'seq-1',
      type: 'concept_hook',
      title: cleanTitle,
      subtitle: 'Core Concept',
      content: {
        heroStatement: cleanTitle,
        explanation:
          courseNode.description ||
          `Understand the governing relationships and problem-solving patterns for ${cleanTitle}.`,
      },
    },
    {
      id: 'seq-summary',
      type: 'concept_summary',
      title: `${cleanTitle} Summary`,
      subtitle: 'Revision Takeaway',
      content: {
        summaryData: {
          mainConcept: cleanTitle,
          governingRule: `Identify the governing rule in ${cleanTitle} before evaluating options.`,
          importantExample: 'Proceed to Interactive Tasks and Questions to apply this concept.',
          keyTakeaway: 'Clarity on the core rule prevents common exam distractors.',
        },
      },
    },
  ];
}

export function compileInteractiveTasks(
  topicTitle: string,
  courseNode: CourseNode,
  activeLesson?: Lesson | null,
  scenarios?: ScenarioExample[]
): InteractiveTaskItem[] {
  const cleanTitle = sanitizeTitle(topicTitle);

  const subtopicKey = resolveAnalogySubtopicKey(`${cleanTitle} ${courseNode.path} ${courseNode.slug}`);
  if (subtopicKey) {
    return ANALOGY_SUBTOPIC_BUNDLES[subtopicKey].tasks;
  }

  const classificationKey = resolveClassificationSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (classificationKey) {
    return CLASSIFICATION_SUBTOPIC_BUNDLES[classificationKey].tasks;
  }

  const isClassification =
    cleanTitle.toLowerCase().includes('classification') ||
    courseNode.path.toLowerCase().includes('classification') ||
    courseNode.slug.toLowerCase().includes('classification');

  if (isClassification) {
    return CLASSIFICATION_CHAPTER_TASKS;
  }

  const seriesKey = resolveSeriesSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (seriesKey) {
    return SERIES_SUBTOPIC_BUNDLES[seriesKey].tasks;
  }

  const isSeries =
    cleanTitle.toLowerCase().includes('series completion') ||
    courseNode.path.toLowerCase().includes('series_completion') ||
    courseNode.slug.toLowerCase().includes('series_completion');
  if (isSeries) {
    return SERIES_CHAPTER_TASKS;
  }

  const codingKey = resolveCodingSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (codingKey) {
    return CODING_SUBTOPIC_BUNDLES[codingKey].tasks;
  }

  const isCoding =
    cleanTitle.toLowerCase().includes('coding') ||
    courseNode.path.toLowerCase().includes('coding_decoding') ||
    courseNode.slug.toLowerCase().includes('coding_decoding');
  if (isCoding) {
    return CODING_CHAPTER_TASKS;
  }

  const wordFormationKey = resolveWordFormationSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (wordFormationKey) {
    return WORD_FORMATION_SUBTOPIC_BUNDLES[wordFormationKey].tasks;
  }

  const dictionaryOrderKey = resolveDictionaryOrderSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (dictionaryOrderKey) {
    return DICTIONARY_ORDER_SUBTOPIC_BUNDLES[dictionaryOrderKey].tasks;
  }

  const mathOpsKey = resolveMathOpsSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (mathOpsKey) {
    return MATH_OPS_SUBTOPIC_BUNDLES[mathOpsKey].tasks;
  }

  const bloodRelationsKey = resolveBloodRelationsSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (bloodRelationsKey) {
    return BLOOD_RELATIONS_SUBTOPIC_BUNDLES[bloodRelationsKey].tasks;
  }

  const directionDistanceKey = resolveDirectionDistanceSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (directionDistanceKey) {
    return DIRECTION_DISTANCE_SUBTOPIC_BUNDLES[directionDistanceKey].tasks;
  }

  const rankingOrderKey = resolveRankingOrderSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (rankingOrderKey) {
    return RANKING_ORDER_SUBTOPIC_BUNDLES[rankingOrderKey].tasks;
  }

  const logicalSequenceKey = resolveLogicalSequenceSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (logicalSequenceKey) {
    return LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES[logicalSequenceKey].tasks;
  }

  const syllogismKey = resolveSyllogismSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (syllogismKey) {
    return SYLLOGISM_SUBTOPIC_BUNDLES[syllogismKey].tasks;
  }

  const inequalityKey = resolveInequalitySubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (inequalityKey) {
    return INEQUALITY_SUBTOPIC_BUNDLES[inequalityKey].tasks;
  }

  const vennDiagramKey = resolveVennDiagramSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (vennDiagramKey) {
    return VENN_DIAGRAM_SUBTOPIC_BUNDLES[vennDiagramKey].tasks;
  }

  const statementConclusionKey = resolveStatementConclusionSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (statementConclusionKey) {
    return STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES[statementConclusionKey].tasks;
  }

  const statementAssumptionKey = resolveStatementAssumptionSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (statementAssumptionKey) {
    return STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES[statementAssumptionKey].tasks;
  }

  const statementArgumentKey = resolveStatementArgumentSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (statementArgumentKey) {
    return STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES[statementArgumentKey].tasks;
  }

  const statementInferenceKey = resolveStatementInferenceSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (statementInferenceKey) {
    return STATEMENT_INFERENCE_SUBTOPIC_BUNDLES[statementInferenceKey].tasks;
  }

  const alphabetKey = resolveAlphabetSubtopicKey(
    `${cleanTitle} ${courseNode.path} ${courseNode.slug}`
  );
  if (alphabetKey) {
    return ALPHABET_SUBTOPIC_BUNDLES[alphabetKey].tasks;
  }

  const isWordFormation =
    !courseNode.path.toLowerCase().includes('alphabet_test') &&
    (cleanTitle.toLowerCase() === 'word formation' ||
      courseNode.path.toLowerCase().endsWith('/word_formation') ||
      courseNode.slug.toLowerCase() === 'word_formation');
  if (isWordFormation) {
    return WORD_FORMATION_CHAPTER_TASKS;
  }

  const isDictionaryOrder =
    !courseNode.path.toLowerCase().includes('alphabet_test') &&
    (cleanTitle.toLowerCase() === 'dictionary order' ||
      courseNode.path.toLowerCase().endsWith('/dictionary_order') ||
      courseNode.slug.toLowerCase() === 'dictionary_order');
  if (isDictionaryOrder) {
    return DICTIONARY_ORDER_CHAPTER_TASKS;
  }

  const isVerbalMathOps = courseNode.path
    .toLowerCase()
    .includes('01_verbal_reasoning/mathematical_operations');
  if (isVerbalMathOps) {
    return MATH_OPS_CHAPTER_TASKS;
  }

  const isBloodRelations =
    cleanTitle.toLowerCase().includes('blood relation') ||
    courseNode.path.toLowerCase().includes('blood_relations') ||
    courseNode.slug.toLowerCase().includes('blood_relations');
  if (isBloodRelations) {
    return BLOOD_RELATIONS_CHAPTER_TASKS;
  }

  const isDirectionDistance =
    cleanTitle.toLowerCase().includes('direction distance') ||
    cleanTitle.toLowerCase().includes('direction sense') ||
    courseNode.path.toLowerCase().includes('direction_distance') ||
    courseNode.slug.toLowerCase().includes('direction_distance');
  if (isDirectionDistance) {
    return DIRECTION_DISTANCE_CHAPTER_TASKS;
  }

  const isRankingOrder =
    !courseNode.path.toLowerCase().includes('dictionary_order') &&
    !courseNode.path.toLowerCase().includes('alphabet_test') &&
    (cleanTitle.toLowerCase().includes('ranking order') ||
      cleanTitle.toLowerCase().includes('ranking & order') ||
      courseNode.path.toLowerCase().includes('ranking_order') ||
      courseNode.slug.toLowerCase().includes('ranking_order'));
  if (isRankingOrder) {
    return RANKING_ORDER_CHAPTER_TASKS;
  }

  const isLogicalSequence =
    cleanTitle.toLowerCase().includes('logical sequence') ||
    cleanTitle.toLowerCase().includes('logical sequencing') ||
    courseNode.path.toLowerCase().includes('logical_sequence') ||
    courseNode.slug.toLowerCase().includes('logical_sequence');
  if (isLogicalSequence) {
    return LOGICAL_SEQUENCE_CHAPTER_TASKS;
  }

  const isSyllogism =
    cleanTitle.toLowerCase().includes('syllogism') ||
    courseNode.path.toLowerCase().includes('syllogism') ||
    courseNode.slug.toLowerCase().includes('syllogism');
  if (isSyllogism) {
    return SYLLOGISM_CHAPTER_TASKS;
  }

  const normalizedIneqPath = courseNode.path.toLowerCase();
  const isLogicalInequality =
    normalizedIneqPath.includes('02_logical_reasoning/inequality') ||
    (cleanTitle.toLowerCase() === 'inequality' &&
      normalizedIneqPath.includes('01_reasoning_ability'));
  if (isLogicalInequality) {
    return INEQUALITY_CHAPTER_TASKS;
  }

  const isVennDiagram =
    !courseNode.path.toLowerCase().includes('syllogism') &&
    (courseNode.path.toLowerCase().includes('venn_diagram') ||
      courseNode.slug.toLowerCase() === 'venn_diagram' ||
      cleanTitle.toLowerCase() === 'venn diagram');
  if (isVennDiagram) {
    return VENN_DIAGRAM_CHAPTER_TASKS;
  }

  const normalizedScPath = courseNode.path.toLowerCase();
  const isStatementConclusion =
    normalizedScPath.includes('02_logical_reasoning/statement_conclusion') ||
    courseNode.slug.toLowerCase() === 'statement_conclusion' ||
    cleanTitle.toLowerCase() === 'statement conclusion';
  if (isStatementConclusion) {
    return STATEMENT_CONCLUSION_CHAPTER_TASKS;
  }

  const normalizedSaPath = courseNode.path.toLowerCase();
  const isStatementAssumption =
    normalizedSaPath.includes('02_logical_reasoning/statement_assumption') ||
    courseNode.slug.toLowerCase() === 'statement_assumption' ||
    cleanTitle.toLowerCase() === 'statement assumption';
  if (isStatementAssumption) {
    return STATEMENT_ASSUMPTION_CHAPTER_TASKS;
  }

  const normalizedSargPath = courseNode.path.toLowerCase();
  const isStatementArgument =
    normalizedSargPath.includes('02_logical_reasoning/statement_argument') ||
    courseNode.slug.toLowerCase() === 'statement_argument' ||
    cleanTitle.toLowerCase() === 'statement argument';
  if (isStatementArgument) {
    return STATEMENT_ARGUMENT_CHAPTER_TASKS;
  }

  const normalizedSinfPath = courseNode.path.toLowerCase();
  const isStatementInference =
    normalizedSinfPath.includes('02_logical_reasoning/statement_inference') ||
    courseNode.slug.toLowerCase() === 'statement_inference' ||
    cleanTitle.toLowerCase() === 'statement inference';
  if (isStatementInference) {
    return STATEMENT_INFERENCE_CHAPTER_TASKS;
  }

  const isAlphabetTest =
    cleanTitle.toLowerCase().includes('alphabet test') ||
    courseNode.path.toLowerCase().includes('alphabet_test') ||
    courseNode.slug.toLowerCase().includes('alphabet_test');
  if (isAlphabetTest) {
    return ALPHABET_TEST_CHAPTER_TASKS;
  }

  const isAnalogy =
    cleanTitle.toLowerCase().includes('analogy') ||
    courseNode.path.toLowerCase().includes('analogy') ||
    courseNode.slug.toLowerCase().includes('analogy');

  if (isAnalogy) {
    return WORD_ANALOGY_TASKS;
  }

  // Hydrate DB-stored `practice_embed` interactive tasks if present on activeLesson
  const dbTasks: InteractiveTaskItem[] = [];
  for (const sec of activeLesson?.sections || []) {
    for (const b of sec.blocks || []) {
      if (b.block_type === 'practice_embed' && b.payload && typeof b.payload === 'object') {
        const p = b.payload as Record<string, unknown>;
        if (typeof p.type === 'string' && p.data && typeof p.data === 'object') {
          dbTasks.push({
            id: typeof p.id === 'string' ? p.id : `task-${b.id}`,
            type: p.type as InteractiveTaskItem['type'],
            title: typeof p.title === 'string' ? p.title : b.title || 'Interactive Task',
            instructions: typeof p.instructions === 'string' ? p.instructions : '',
            data: p.data as InteractiveTaskItem['data'],
          });
        }
      }
    }
  }
  if (dbTasks.length > 0) {
    return dbTasks;
  }

  const dynamicTasks: InteractiveTaskItem[] = [];

  if (activeLesson?.methods && activeLesson.methods.length >= 2) {
    dynamicTasks.push({
      id: `task-methods-${activeLesson.id}`,
      type: 'match',
      title: 'Method & Rule Matching',
      instructions: `Match each ${cleanTitle} approach to its core principle.`,
      data: {
        matchPairs: activeLesson.methods.slice(0, 4).map((m, i) => ({
          id: `m-${i}`,
          left: m.name,
          right: m.formula || m.description || m.approach_type,
        })),
        explanation: 'Understanding when to apply standard vs shortcut methods saves crucial exam time.',
      },
    });
  }

  if (scenarios && scenarios.length > 0) {
    const sc = scenarios[0]!;
    dynamicTasks.push({
      id: `task-scenario-${sc.id}`,
      type: 'conclusion_validation',
      title: sc.title,
      instructions: 'Identify the primary concept applied in this real-world scenario.',
      data: {
        statementContext: sc.narrative,
        options: [
          { id: 'opt-2', text: 'Unrelated empirical approximation', isCorrect: false },
          { id: 'opt-1', text: sc.concept_applied, isCorrect: true },
          { id: 'opt-3', text: 'Direct arithmetic guess', isCorrect: false },
        ],
        explanation: sc.key_insight || sc.worked_solution,
      },
    });
  }

  if (dynamicTasks.length > 0) {
    return dynamicTasks;
  }

  return [
    {
      id: 'task-1',
      type: 'match',
      title: 'Axiom & Formula Connection',
      instructions: 'Pair each foundational parameter on the left with its operational equation on the right.',
      data: {
        matchPairs: [
          { id: 'p1', left: 'Direct Variation', right: 'Ratio y/x = Constant (k)' },
          { id: 'p2', left: 'Inverse Variation', right: 'Product x · y = Constant (k)' },
          { id: 'p3', left: 'Speed Conversion (km/h to m/s)', right: 'Multiply by 5/18' },
          { id: 'p4', left: 'Relative Speed (Opposite Direction)', right: 'Sum of speeds (S1 + S2)' },
        ],
        explanation: 'Direct variation fixes ratios, inverse variation fixes products, and relative motion sums speeds when converging.',
      },
    },
    {
      id: 'task-2',
      type: 'ordering',
      title: 'Problem-Solving Pipeline',
      instructions: 'Arrange the solution phases in optimal order for 30-second question execution.',
      data: {
        stepsToOrder: [
          { id: 's1', text: 'Read the question prompt and identify target unit requirements.', correctOrder: 1 },
          { id: 's2', text: 'Convert all given quantities into uniform SI units.', correctOrder: 2 },
          { id: 's3', text: 'Apply the governing invariant formula to eliminate calculation variables.', correctOrder: 3 },
          { id: 's4', text: 'Verify the result using digit sum or boundary condition test.', correctOrder: 4 },
        ],
        explanation: 'Unit conversion must precede formula application to avoid systematic magnitude errors.',
      },
    },
  ];
}
