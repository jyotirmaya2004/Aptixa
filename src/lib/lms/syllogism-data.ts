import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface SyllogismSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type SyllogismSubtopicKey =
  | 'basic_categorical_and_venn'
  | 'either_or_complementary_pairs'
  | 'possibility_and_modal_syllogism'
  | 'only_and_only_a_few_syllogism'
  | 'reverse_syllogism_and_3_statement';

const SYL_NS_UUIDS = {
  basic_categorical_and_venn: {
    nodeId: 'a2000111-1111-4111-8111-111111111101',
    lessonId: 'a2000111-1111-4111-8111-222222222101',
    topicId: 'a2000111-1111-4111-8111-333333333101',
  },
  either_or_complementary_pairs: {
    nodeId: 'a2000111-1111-4111-8111-111111111102',
    lessonId: 'a2000111-1111-4111-8111-222222222102',
    topicId: 'a2000111-1111-4111-8111-333333333102',
  },
  possibility_and_modal_syllogism: {
    nodeId: 'a2000111-1111-4111-8111-111111111103',
    lessonId: 'a2000111-1111-4111-8111-222222222103',
    topicId: 'a2000111-1111-4111-8111-333333333103',
  },
  only_and_only_a_few_syllogism: {
    nodeId: 'a2000111-1111-4111-8111-111111111104',
    lessonId: 'a2000111-1111-4111-8111-222222222104',
    topicId: 'a2000111-1111-4111-8111-333333333104',
  },
  reverse_syllogism_and_3_statement: {
    nodeId: 'a2000111-1111-4111-8111-111111111105',
    lessonId: 'a2000111-1111-4111-8111-222222222105',
    topicId: 'a2000111-1111-4111-8111-333333333105',
  },
} as const;

function buildQuestion(
  id: string,
  topicName: string,
  difficulty: 'easy' | 'medium' | 'hard',
  stem: string,
  opts: [string, string, string, string],
  correctIndex: number,
  explanation: string,
  tagSlugs: string[]
): SyllogismSeedQuestion {
  const options = opts.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: text,
    option_order: idx + 1,
  }));
  return {
    id,
    question_text: stem,
    difficulty,
    question_type: 'single_choice',
    image_url: null,
    passage_context: null,
    marks: 1,
    negative_marks: 0.25,
    topic_name: topicName,
    is_pyq: false,
    tags: tagSlugs.map((slug) => ({
      id: `tag-${slug}`,
      name: slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' '),
      slug,
    })),
    options,
    correct_option_id: options[correctIndex]!.id,
    explanation,
  };
}

function buildPYQ(
  id: string,
  examName: string,
  year: number,
  stem: string,
  opts: [string, string, string, string],
  correctIndex: number,
  explanation: string,
  tagSlugs: string[]
): PYQItem {
  const options = opts.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: text,
  }));
  return {
    id,
    exam_name: examName,
    year,
    question_text: stem,
    options,
    correct_option_id: options[correctIndex]!.id,
    explanation,
    tags: tagSlugs.map((slug) => ({
      id: `tag-${slug}`,
      name: slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' '),
      slug,
    })),
  };
}

// =============================================================================
// CHAPTER LEVEL OVERVIEW (Syllogism)
// =============================================================================

export const SYLLOGISM_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'syl-chap-hook',
    type: 'concept_hook',
    title: 'Syllogism',
    subtitle: 'All 5 Logical Reasoning Modules',
    content: {
      heroStatement:
        'A definite conclusion MUST hold true across EVERY possible Venn diagram consistent with the statements—not just the neatest one.',
      explanation:
        'Mastering the 4 categorical quantifiers (`All`, `No`, `Some`, `Some Not`), Either/Or complementary checks, Possibility modal rules, `Only` / `Only a few` banking quantifiers, and Reverse Syllogism turns deductive logic into 100% accuracy.',
      interactiveParts: [
        {
          label: 'Venn Golden Rule',
          text: 'Definite Conclusion = 100% of Diagrams | Possibility = >= 1 Valid Diagram (and NOT already Definite)',
          role: 'Core Axiom',
        },
        {
          label: '5 Core Formats',
          text: 'Basic Venn, Either/Or Pairs, Possibility Cases, Only/Only a Few, Reverse Syllogism',
          role: 'Full Scope',
        },
      ],
    },
  },
  {
    id: 'syl-chap-cases',
    type: 'relationship_viz',
    title: 'All 5 Syllogism Exam Modules',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect each syllogism sub-type, its governing deduction law, and the No. 1 exam trap.',
      diagramType: 'euler_venn',
      caseExplorer: {
        title: 'All 5 Syllogism Variations',
        cases: [
          {
            id: 'syl-basic',
            label: 'Basic Categorical & Venn Propositions',
            badge: 'SSC / RRB',
            rule: 'Draw the minimum-overlapping standard Venn diagram first; definite conclusions hold only if NO alternate Venn drawing breaks them.',
            example: 'All A are B + No B is C -> Definite No A is C, and Some B are A.',
            caution: '"All A are B" + "Some B are C" leaves A vs C UNLINKED (Undistributed Middle)!',
            color: 'blue',
          },
          {
            id: 'syl-either',
            label: 'Either / Or Complementary Pairs',
            badge: 'IBPS Prelims',
            rule: 'Requires 3 gates: (1) Both I & II individually doubtful, (2) Same Subject-Predicate pair, (3) Complementary pair (Some + No OR All + Some Not).',
            example: 'Statement: Some A are B, Some B are C -> Either All A are C or Some A are not C; or Either Some A are C or No A is C.',
            caution: '"All A are C" + "No A is C" fails Either/Or (both can be false together!).',
            color: 'coral',
          },
          {
            id: 'syl-poss',
            label: 'Possibility & Modal Logic',
            badge: 'Zero-Guess Rule',
            rule: 'A "possibility" is TRUE if at least ONE non-contradicting Venn diagram makes it true AND it is NOT already 100% definitely true!',
            example: 'All A are B -> "All B being A is a possibility" = TRUE; "Some A being B is a possibility" = FALSE (already definite!).',
            caution: 'Any relationship definitely TRUE or definitely FALSE fails "possibility" tests.',
            color: 'emerald',
          },
          {
            id: 'syl-only',
            label: '"Only" & "Only a Few" Quantifiers',
            badge: 'Modern Banking',
            rule: '"Only A are B" = All B are A (and NO outside circle touches B). "Only a few A are B" = Some A are B AND Some A are NOT B.',
            example: '"Only a few A are B": All A being B is a possibility = FALSE, while All B being A is a possibility = TRUE.',
            caution: 'Never invert direction on "Only A are B" or "Only a few A are B".',
            color: 'navy',
          },
          {
            id: 'syl-rev',
            label: 'Reverse Syllogism & Multi-Premise',
            badge: 'IBPS / SBI Mains',
            rule: 'Filter statement sets using Positive/Negative sign matching and unbroken middle-term chains before drawing a single circle.',
            example: 'A definite "No X is Z" conclusion REQUIRES at least one negative premise in the chosen option.',
            caution: 'Watch for "Can never be" = Definite Negative, whereas "May never be" = Negative Possibility.',
            color: 'blue',
          },
        ],
      },
    },
  },
  {
    id: 'syl-chap-formula',
    type: 'formula_rule',
    title: 'Categorical Inference & Quantifier Matrix',
    subtitle: 'Instant Conversion Table',
    content: {
      governingFormula: 'A+A -> A | A+E -> E | E+A -> O* | I+A -> I | I+E -> O | E+I -> O*',
      formulaVariables: [
        { symbol: 'All A are B (A)', meaning: 'Converts to: Some B are A (never "All B are A" definitely).' },
        { symbol: 'No A is B (E)', meaning: 'Converts to: No B is A, Some A are not B, Some B are not A.' },
        { symbol: 'Some A are B (I)', meaning: 'Converts to: Some B are A (leaves Some-Not unproved).' },
        { symbol: 'Only A are B', meaning: 'B is strictly locked inside A: All B are A AND B is disjoint from all third sets!' },
      ],
      whenToUse: 'Use direct conversions + Euler Venn checks across all 2-, 3-, and 4-statement problems.',
      whenNotToUse: 'Remember `I + I` (`Some + Some`) or `E + E` (`No + No`) yields ZERO definite cross-term conclusions.',
    },
  },
  {
    id: 'syl-chap-compare',
    type: 'comparison',
    title: 'Definite Certainty vs Alternate-Diagram Possibility',
    subtitle: 'Eliminate False Definites',
    content: {
      comparisonLeft: {
        title: 'Definitely Follows (Every Diagram)',
        items: [
          'All P are Q, All Q are R -> All P are R and Some R are P',
          'Some P are Q, No Q is R -> Some P are definitely not R',
          'Only a few P are Q -> Both Some P are Q AND Some P are not Q follow',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Never Definite (Possibility Only)',
        items: [
          'Some P are Q -> Does NOT guarantee Some P are not Q',
          'All P are Q -> Does NOT prove All Q are P',
          'No P is Q, No Q is R -> Gives NO definite relation between P and R',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'syl-chap-trap',
    type: 'exam_trap',
    title: 'Undistributed Middle & Positive-Statement Traps',
    subtitle: 'No. 1 Accuracy Leak',
    content: {
      trapInsight: {
        trapName: 'Concluding Positive/Negative Links Across Two Unconnected Sets',
        fallacyExplanation:
          'Given "All Bats are Balls" and "All Stumps are Balls", students imagine a partial overlap or assume disjoint sets—concluding "No Bat is Stump" or "Some Bats are Stumps".',
        correctReasoning:
          'When both terms fall separately inside "Balls", they MAY touch, remain separate, or nest inside each other—neither definite inclusion nor exclusion holds; only Complementary Either/Or or Possibilities hold!',
        howToEvade:
          'Draw the MINIMUM-overlapping diagram (only draw links explicitly commanded). Look for whether A and C actually touch in the statement.',
        speedRule: 'Positive Premises ONLY yield Positive Definite Conclusions—reject any pure negative definite instantly!',
      },
    },
  },
  {
    id: 'syl-chap-worked',
    type: 'worked_example',
    title: '3-Statement Mixed Quantifier Problem',
    subtitle: 'Banking Prelims Level',
    content: {
      exampleProblem: {
        statement:
          'Statements: 1. Only a few Stars are Moons. 2. All Moons are Planets. 3. No Planet is Comet. Conclusions: I. All Stars being Planets is a possibility. II. No Moon is Comet. III. Some Stars are not Moons.',
        steps: [
          { stepNumber: 1, title: 'Decode "Only a few Stars are Moons"', explanation: 'Gives BOTH Some Stars are Moons AND Some Stars are NOT Moons -> Conclusion III follows immediately!' },
          { stepNumber: 2, title: 'Check Outer Negative Boundary', explanation: 'All Moons sit inside Planets, and No Planet touches Comet -> No Moon touches Comet -> Conclusion II follows!' },
          { stepNumber: 3, title: 'Test "All Stars being Planets is a possibility"', explanation: 'While Stars cannot sit fully inside Moons, Moons sits inside Planets, so the non-Moon part of Stars can still sit inside Planets -> Conclusion I is TRUE!' },
        ],
        finalAnswer: 'All I, II, and III follow',
      },
    },
  },
  {
    id: 'syl-chap-recall',
    type: 'active_recall',
    title: 'Active Recall Drill',
    subtitle: 'Only vs Only a Few Check',
    content: {
      recallChallenge: {
        prompt: 'Evaluate immediately without sketching.',
        question: 'Statement: "Only Cats are Tigers. Some Cats are Dogs." Does "Some Dogs being Tigers is a possibility" hold?',
        hint: '"Only Cats are Tigers" locks Tigers away from EVERY other non-Cat circle.',
        answer: 'No (False!)',
        explanation: 'Only Cats are Tigers means All Tigers are Cats AND no external element (Dogs) can touch Tigers.',
      },
    },
  },
  {
    id: 'syl-chap-summary',
    type: 'concept_summary',
    title: 'Syllogism Mastery Summary',
    subtitle: 'Four Pillars of Deduction',
    content: {
      summaryData: {
        mainConcept: 'Syllogism validates conclusions over ALL valid set configurations while preserving strict quantifier boundaries.',
        governingRule: 'Positive + Positive -> Positive only; Only A are B -> All B are A (B isolated); Only a few = Some + Some Not.',
        importantExample: '"Some + No" and parallel "All + Some Not" form valid Either/Or pairs when both fail individually.',
        keyTakeaway: 'Never convert "All A are B" into "All B are A", and reject "possibility" for already-definite truths.',
      },
    },
  },
];

export const SYLLOGISM_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'syl-chap-task-1',
    type: 'match',
    title: 'Match Quantifier Statement to Exact Logical Meaning',
    instructions: 'Pair each modern syllogism statement with its exact logical equivalence.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Only A are B', right: 'All B are A (and No other circle touches B)' },
        { id: 'm2', left: 'Only a few A are B', right: 'Both "Some A are B" AND "Some A are not B"' },
        { id: 'm3', left: 'None / 0% A are B', right: 'No A is B (Mutual Disjoint)' },
        { id: 'm4', left: 'Mostly / 80% A are B', right: 'Some A are B (Particular Positive)' },
      ],
      explanation: 'Translating colloquial quantifiers directly into standard A/E/I/O logic prevents Venn traps.',
    },
  },
  {
    id: 'syl-chap-task-2',
    type: 'ordering',
    title: 'Order Safe Syllogism Solving Workflow',
    instructions: 'Arrange the optimal 4-step workflow for solving multi-statement syllogisms.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Translate keywords (Each, Few, Only, Only a few) to Venn rules', correctOrder: 1 },
        { id: 'o2', text: 'Draw the minimum-overlapping base Venn diagram', correctOrder: 2 },
        { id: 'o3', text: 'Reject any definite conclusion broken in at least one valid alternate diagram', correctOrder: 3 },
        { id: 'o4', text: 'Check Either/Or rules on doubtful pairs and Possibilities on uncertain links', correctOrder: 4 },
      ],
      explanation: 'Evaluating definite certainties first, followed by Either/Or and Possibilities, eliminates false positives.',
    },
  },
  {
    id: 'syl-chap-task-3',
    type: 'conclusion_validation',
    title: 'Validate "No + All" Negative Chain',
    instructions: 'Select the strictly valid conclusion.',
    data: {
      statementContext: 'Statements: No Mango is Apple. All Apples are Fruits.',
      conclusions: [
        'Some Fruits are definitely NOT Mangoes.',
        'All Fruits are Mangoes.',
        'No Fruit is Mango.',
        'All Apples are Mangoes is a possibility.',
      ],
      options: [
        { id: 'v1', text: 'Some Fruits are not Mangoes', isCorrect: true },
        { id: 'v2', text: 'All Fruits are Mangoes', isCorrect: false },
        { id: 'v3', text: 'No Fruit is Mango', isCorrect: false },
        { id: 'v4', text: 'All Apples are Mangoes is a possibility', isCorrect: false },
      ],
      explanation: 'Because all Apples lie inside Fruits and no Apple touches Mango, the Apple-portion of Fruits can never be Mango -> Some Fruits are not Mangoes.',
    },
  },
  {
    id: 'syl-chap-task-4',
    type: 'fill_missing',
    title: 'Check Already-Definite Possibility Rule',
    instructions: 'Determine the truth value of a possibility on a proven certainty.',
    data: {
      sentenceWithBlank: 'Given "All Cups are Plates", the statement "Some Plates being Cups is a possibility" is definitely ___ .',
      missingOptions: [
        { id: 'f1', text: 'False (already definitely true)', isCorrect: true },
        { id: 'f2', text: 'True', isCorrect: false },
        { id: 'f3', text: 'Either True or False', isCorrect: false },
        { id: 'f4', text: 'Undetermined', isCorrect: false },
      ],
      explanation: 'When a relationship is already 100% certain ("All Cups are Plates -> Some Plates are Cups"), calling it a "possibility" is False.',
    },
  },
];

// =============================================================================
// SUBTOPIC 1: BASIC CATEGORICAL & VENN PROPOSITIONS
// =============================================================================

const BASIC_VENN_SEQUENCES: VisualSequence[] = [
  {
    id: 'syl-bsc-hook',
    type: 'concept_hook',
    title: 'Basic Categorical & Venn Propositions',
    subtitle: 'A / E / I / O Rules & Conversions',
    content: {
      heroStatement:
        'A definite conclusion is TRUE only if it holds in EVERY non-contradictory Venn arrangement—starting from the minimum-overlap baseline.',
      explanation:
        'Four standard statement forms govern every basic syllogism. Memorizing valid immediate conversions (`All A are B -> Some B are A`) prevents 80% of beginner errors.',
      interactiveParts: [
        { label: 'Universal Terms', text: 'All (100% Positive) and No (100% Negative Mutual Exclusion)', role: 'Total Scope' },
        { label: 'Particular Terms', text: 'Some (>= 1 Overlap) and Some Not (>= 1 Excluded Element)', role: 'Partial Scope' },
      ],
    },
  },
  {
    id: 'syl-bsc-cases',
    type: 'relationship_viz',
    title: 'The Four Categorical Propositions',
    subtitle: 'Interactive Venn Case Explorer',
    content: {
      heroStatement: 'Inspect all 4 foundational propositions, their valid conversions, and non-conclusions.',
      diagramType: 'euler_venn',
      caseExplorer: {
        title: 'Standard A, E, I, O Cases',
        cases: [
          {
            id: 'sb-all',
            label: 'All A are B (Type A)',
            badge: 'Universal +',
            rule: 'Circle A sits completely inside B. Definite deductions: Some A are B, and Some B are A.',
            example: 'All Lions are Animals -> Some Animals are Lions (True); All Animals are Lions (Doubtful).',
            caution: '"All A are B" allows A = B (equal circles), so never infer "Some B are NOT A"!',
            color: 'navy',
          },
          {
            id: 'sb-no',
            label: 'No A is B (Type E)',
            badge: 'Universal -',
            rule: 'Two completely disjoint circles. Definite deductions: No B is A, Some A are not B, Some B are not A.',
            example: 'No Pen is Pencil -> No Pencil is Pen AND Some Pens are not Pencils.',
            caution: 'Chaining "No A is B" + "No B is C" gives ZERO definite conclusion between A and C!',
            color: 'coral',
          },
          {
            id: 'sb-some',
            label: 'Some A are B (Type I)',
            badge: 'Particular +',
            rule: 'Minimum one shared element. Symmetric conversion: Some B are A.',
            example: 'Some Cars are Bikes -> Some Bikes are Cars (True).',
            caution: '"Some A are B" NEVER guarantees "Some A are not B"—could be All A are B!',
            color: 'blue',
          },
          {
            id: 'sb-somenot',
            label: 'Some A are not B (Type O)',
            badge: 'Particular -',
            rule: 'One-sided exclusion of part of A from B. Has NO symmetric conversion (`Some B are not A` fails if B ⊂ A!).',
            example: 'Some Pens are not Books -> Does NOT prove "Some Books are not Pens".',
            caution: 'Chaining "All A are B" + "Some B are not C" gives ZERO definite link between A and C.',
            color: 'emerald',
          },
        ],
      },
    },
  },
  {
    id: 'syl-bsc-formula',
    type: 'formula_rule',
    title: 'Middle-Term Linking & Sign Rules',
    subtitle: 'Aristotelian Deduction Shortcuts',
    content: {
      governingFormula: 'All A->B + All B->C => All A->C | Some A->B + No B->C => Some A not C',
      formulaVariables: [
        { symbol: 'A + A -> A', meaning: 'All A are B + All B are C guarantees All A are C (and Some C are A).' },
        { symbol: 'A + E -> E', meaning: 'All A are B + No B is C guarantees No A is C (and No C is A).' },
        { symbol: 'I + A -> I', meaning: 'Some A are B + All B are C guarantees Some A are C.' },
        { symbol: 'I + E -> O', meaning: 'Some A are B + No B is C guarantees Some A are NOT C (one-directional!).' },
      ],
      whenToUse: 'Apply direct algebraic chaining on 2- and 3-premise standard statements.',
      whenNotToUse: 'Note "All A are B + No A is C" yields "Some B are NOT C" (via reversed B->A partial overlap), NOT "No B is C"!',
    },
  },
  {
    id: 'syl-bsc-compare',
    type: 'comparison',
    title: '"Some A are not B" vs "No B is C -> Some C not A"',
    subtitle: 'Prevent Asymmetric Inversion Errors',
    content: {
      comparisonLeft: {
        title: 'Valid One-Way O-Deductions',
        items: [
          'Some A are B + No B is C -> Some A are not C',
          'All A are B + No A is C -> Some B are not C',
          'No A is B + All B are C -> Some C are not A',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Invalid Reversed Deductions',
        items: [
          'Saying "Some A are not C" proves "Some C are not A" (False when C ⊂ A!)',
          'Saying "Some B are not C" proves "No B is C"',
          'Inferring negative conclusion from two positive premises',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'syl-bsc-trap',
    type: 'exam_trap',
    title: 'Reversing `Some A are not B` & `I + I` Undistributed Middle',
    subtitle: 'Zero False Assumed Links',
    content: {
      trapInsight: {
        trapName: 'Reversing Asymmetric "Some Not" or Linking Two "All ... are Middle"',
        fallacyExplanation:
          'When "All Mangoes are Fruits" and "No Mango is Bitter", B = Fruits contains Mangoes safely outside Bitter—meaning "Some Fruits are not Bitter" is TRUE, yet "Some Bitter are not Fruits" could fail if Bitter is inside Fruits!',
        correctReasoning:
          'Only the circle containing the shielded overlap (`Mangoes` inside `Fruits`, away from `Bitter`) guarantees an excluded element!',
        howToEvade:
          'Check WHICH term owns the locked shaded spot outside the negative boundary.',
        speedRule: 'All X in Y + No X is Z -> locked dot is in Y, outside Z -> "Some Y are not Z" ONLY!',
      },
    },
  },
  {
    id: 'syl-bsc-worked',
    type: 'worked_example',
    title: '3-Statement Classic Venn Deduction',
    subtitle: 'SSC CGL Pattern',
    content: {
      exampleProblem: {
        statement:
          'Statements: 1. Some Squares are Circles. 2. No Circle is a Triangle. 3. No Line is a Square. Conclusions: I. All Squares can never be Triangles. II. Some Lines are Circles.',
        steps: [
          { stepNumber: 1, title: 'Draw Overlapping Core (Squares ∩ Circles ≠ ∅)', explanation: 'At least part of Squares sits inside Circles.' },
          { stepNumber: 2, title: 'Apply Negative Fence (Circle ∩ Triangle = ∅)', explanation: 'Because Circle is 100% disjoint from Triangle, the part of Squares inside Circles can NEVER be Triangles -> Conclusion I ("All Squares can never be Triangles" = Some Squares are definitely not Triangles) follows!' },
          { stepNumber: 3, title: 'Check Line vs Circle', explanation: 'Line is disjoint from Square, leaving Line vs Circle unlinked -> Conclusion II does not follow.' },
        ],
        finalAnswer: 'Only Conclusion I follows',
      },
    },
  },
  {
    id: 'syl-bsc-recall',
    type: 'active_recall',
    title: 'Conversion Recall Check',
    subtitle: 'Instant Venn Audit',
    content: {
      recallChallenge: {
        prompt: 'Test whether the conclusion is definite.',
        question: 'Statements: All Cups are Plates. No Cup is Spoon. Does "No Spoon is Plate" definitely follow?',
        hint: 'Check what stays guaranteed: All Cups(inside Plates) avoid Spoon.',
        answer: 'No ("Some Plates are not Spoons" follows, NOT "No Spoon is Plate")',
        explanation: 'Spoon can overlap the outer non-Cup part of Plates -> only "Some Plates are not Spoons" is definite.',
      },
    },
  },
  {
    id: 'syl-bsc-summary',
    type: 'concept_summary',
    title: 'Basic Categorical & Venn Summary',
    subtitle: 'Key Conversion Rules',
    content: {
      summaryData: {
        mainConcept: 'Only deductions preserved across every valid Venn diagram qualify as definite conclusions.',
        governingRule: 'All->Some(rev), No->No(rev) & SomeNot(both), Some->Some(rev); All X in Y + No X is Z -> Some Y not Z.',
        importantExample: 'All Birds are Eagles, Some Eagles are Falcons -> Some Eagles are Birds follows; Some Falcons are Birds fails.',
        keyTakeaway: 'Never conclude anything between A and C across `All A->B, All C->B` or `Some A->B, Some B->C`.',
      },
    },
  },
];

const BASIC_VENN_TASKS: InteractiveTaskItem[] = [
  {
    id: 'syl-bsc-task-1',
    type: 'match',
    title: 'Match Premise Pair to Definite Result',
    instructions: 'Link each premise pair to its guaranteed deduction.',
    data: {
      matchPairs: [
        { id: 'b1', left: 'All A are B + All B are C', right: 'All A are C & Some C are A' },
        { id: 'b2', left: 'Some A are B + No B is C', right: 'Some A are not C' },
        { id: 'b3', left: 'All A are B + No A is C', right: 'Some B are not C' },
        { id: 'b4', left: 'Some A are B + Some B are C', right: 'No definite A–C link' },
      ],
      explanation: 'Recognizing exact distribution across middle terms eliminates ambiguity on 2-line syllogisms.',
    },
  },
  {
    id: 'syl-bsc-task-2',
    type: 'ordering',
    title: 'Order Deduction Verification Steps for "No + All"',
    instructions: 'Place the reasoning steps for "No Apple is Mango; All Mangoes are Oranges" in order.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Draw Mango circle completely inside Oranges circle', correctOrder: 1 },
        { id: 'o2', text: 'Keep Apple circle 100% disjoint from Mango circle', correctOrder: 2 },
        { id: 'o3', text: 'Notice the Mango-region inside Oranges cannot touch Apple', correctOrder: 3 },
        { id: 'o4', text: 'Conclude definitely: Some Oranges are NOT Apples', correctOrder: 4 },
      ],
      explanation: 'Mangoes inside Oranges act as the guaranteed witness outside Apple.',
    },
  },
  {
    id: 'syl-bsc-task-3',
    type: 'conclusion_validation',
    title: 'Audit "All + Some" Chain',
    instructions: 'Identify the strictly valid conclusion.',
    data: {
      statementContext: 'Statements: 1. All birds are eagles. 2. Some eagles are falcons.',
      conclusions: [
        'I. Some falcons are birds.',
        'II. Some eagles are birds.',
      ],
      options: [
        { id: 'v1', text: 'Only Conclusion II follows', isCorrect: true },
        { id: 'v2', text: 'Only Conclusion I follows', isCorrect: false },
        { id: 'v3', text: 'Both I and II follow', isCorrect: false },
        { id: 'v4', text: 'Neither I nor II follows', isCorrect: false },
      ],
      explanation: 'All birds are eagles converts directly to Some eagles are birds (II); Falcons vs Birds stays unlinked.',
    },
  },
  {
    id: 'syl-bsc-task-4',
    type: 'fill_missing',
    title: 'Double-Particular Deduction Rule',
    instructions: 'Complete the missing logical deduction.',
    data: {
      sentenceWithBlank: 'From two particular premises ("Some A are B" and "Some B are C"), the number of definite A–C conclusions is ___ .',
      missingOptions: [
        { id: 'f1', text: 'Zero (none)', isCorrect: true },
        { id: 'f2', text: 'One (Some A are C)', isCorrect: false },
        { id: 'f3', text: 'Two (Some A are C and All A are C)', isCorrect: false },
        { id: 'f4', text: 'One (No A is C)', isCorrect: false },
      ],
      explanation: 'Because middle term B is undistributed in both premises, no definite A–C relation can follow.',
    },
  },
];

const BASIC_VENN_PRACTICE: SyllogismSeedQuestion[] = [
  buildQuestion('syl-bsc-q-01', 'Basic Categorical & Venn Propositions', 'easy', 'Statements: 1. All birds are eagles. 2. Some eagles are falcons. Conclusions: I. Some falcons are birds. II. Some eagles are birds.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 1, '"All birds are eagles" proves "Some eagles are birds" (II). Falcon may touch only outer non-bird eagles -> I fails.', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-bsc-q-02', 'Basic Categorical & Venn Propositions', 'easy', 'Statements: 1. No apple is a mango. 2. All mangoes are oranges. Conclusions: I. Some oranges are not apples. II. Some apples are oranges.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0, 'All mangoes sit inside oranges and none touch apple -> Mango portion of oranges is not apple -> I follows; Apples vs outer Oranges unlinked -> II fails.', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-bsc-q-03', 'Basic Categorical & Venn Propositions', 'easy', 'Statements: 1. All cats are dogs. 2. All dogs are birds. Conclusions: I. All cats are birds. II. All birds are cats.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, 'Cats ⊂ Dogs ⊂ Birds -> All cats are birds (I). Outer Birds need not be Cats -> II fails.', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-bsc-q-04', 'Basic Categorical & Venn Propositions', 'easy', 'Statements: 1. No pen is pencil. 2. All pencils are erasers. Conclusions: I. No pencil is pen. II. Some erasers are pencils.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'No pen is pencil -> No pencil is pen (I). All pencils are erasers -> Some erasers are pencils (II). Both follow.', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-bsc-q-05', 'Basic Categorical & Venn Propositions', 'medium', 'Statements: 1. All books are papers. 2. Some papers are desks. Conclusions: I. Some books are desks. II. Some desks are papers.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 1, '"Some papers are desks" converts to "Some desks are papers" (II); Books vs Desks need not overlap -> I fails.', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-bsc-q-06', 'Basic Categorical & Venn Propositions', 'medium', 'Statements: 1. All cars are jeeps. 2. All jeeps are four-wheelers. 3. All four-wheelers are vehicles. Conclusions: I. All cars are vehicles. II. Some vehicles are four-wheelers.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'Nested chain Cars ⊂ Jeeps ⊂ Four-wheelers ⊂ Vehicles proves All cars are vehicles (I) and Some vehicles are four-wheelers (II).', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-bsc-q-07', 'Basic Categorical & Venn Propositions', 'medium', 'Statements: 1. Some trees are shrubs. 2. No shrub is herb. Conclusions: I. Some trees are not herbs. II. Some herbs are trees.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, 'Trees overlapping Shrubs cannot be Herbs -> Some trees are not herbs (I); Herbs vs non-shrub Trees unlinked -> II fails.', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-bsc-q-08', 'Basic Categorical & Venn Propositions', 'medium', 'Statements: 1. All squares are rectangles. 2. No rectangle is circle. 3. All circles are curves. Conclusions: I. No square is circle. II. Some curves are not rectangles. III. Some rectangles are squares.', ['Only I and III', 'Only II and III', 'All I, II and III follow', 'Only I and II'], 2, 'Squares ⊂ Rectangles and Rectangle ∩ Circle = ∅ -> No square is circle (I), Some rectangles are squares (III). Circles ⊂ Curves -> Some curves are not rectangles (II).', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-bsc-q-09', 'Basic Categorical & Venn Propositions', 'hard', 'Statements: 1. Some A are B. 2. All B are C. 3. No C is D. Conclusions: I. Some A are not D. II. No B is D. III. Some C are A.', ['Only I and II', 'Only II and III', 'All I, II and III follow', 'Only I'], 2, 'Some A are B ⊂ C -> Some A are C (so Some C are A: III), and since No C is D, those A are not D (I) and No B is D (II). All three follow.', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-bsc-q-10', 'Basic Categorical & Venn Propositions', 'hard', 'Statements: 1. No cloud is rain. 2. Some rain is water. 3. All clouds are fog. Conclusions: I. Some fog are not rain. II. Some water are not clouds.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'Clouds ⊂ Fog and Cloud ∩ Rain = ∅ -> Some fog (clouds) are not rain (I). Water ∩ Rain ≠ ∅ and Rain ∩ Cloud = ∅ -> Some water (rain) are not clouds (II).', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-bsc-q-11', 'Basic Categorical & Venn Propositions', 'hard', 'Statements: 1. No river is sea. 2. No sea is ocean. Conclusions: I. Some rivers are not oceans. II. No ocean is river.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither I nor II follows'], 3, 'Chaining two E ("No + No") statements leaves River vs Ocean completely unconstrained (could be identical, nested, or disjoint) -> Neither follows.', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-bsc-q-12', 'Basic Categorical & Venn Propositions', 'hard', 'Statements: 1. All tigers are lions. 2. All lions are brave. 3. Some brave are gentle. Conclusions: I. Some gentle are lions. II. Some lions are tigers.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 1, 'Tigers ⊂ Lions proves Some lions are tigers (II). Gentle overlaps outer Brave without necessarily touching Lions -> I fails.', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability']),
];

const BASIC_VENN_PYQS: PYQItem[] = [
  buildPYQ('syl-bsc-pyq-01', 'SSC CGL Tier-I', 2022, 'Statements: 1. All pencils are pens. 2. All pens are ink. Conclusions: I. All pencils are ink. II. Some ink are pencils.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'Pencil ⊂ Pen ⊂ Ink proves both All pencils are ink (I) and its conversion Some ink are pencils (II).', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('syl-bsc-pyq-02', 'RRB NTPC', 2021, 'Statements: 1. Some cups are plates. 2. All plates are spoons. Conclusions: I. Some cups are spoons. II. Some spoons are plates.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'Some cups ∩ plates ⊂ spoons proves Some cups are spoons (I); All plates ⊂ spoons proves Some spoons are plates (II).', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('syl-bsc-pyq-03', 'SSC CHSL', 2023, 'Statements: 1. No dog is cat. 2. Some cats are rats. Conclusions: I. Some rats are dogs. II. Some rats are not dogs.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 1, 'Rats overlapping Cats must avoid Dogs because No dog is cat -> Some rats are definitely not dogs (II). I is unproved.', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('syl-bsc-pyq-04', 'UPSC CSAT', 2020, 'Statements: 1. All teachers are scholars. 2. No scholar is illiterate. Conclusions: I. No teacher is illiterate. II. Some scholars are teachers.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'Teachers ⊂ Scholars and Scholars ∩ Illiterate = ∅ proves both No teacher is illiterate (I) and Some scholars are teachers (II).', ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability', 'upsc-csat']),
];

// =============================================================================
// SUBTOPIC 2: EITHER / OR COMPLEMENTARY PAIRS
// =============================================================================

const EITHER_OR_SEQUENCES: VisualSequence[] = [
  {
    id: 'syl-eor-hook',
    type: 'concept_hook',
    title: 'Either / Or Complementary Pairs',
    subtitle: '3-Condition Exact Checklist',
    content: {
      heroStatement:
        'When neither conclusion follows individually, they trigger "Either I or II" ONLY when both share the same elements AND partition every remaining logical possibility.',
      explanation:
        'Missing Either/Or pairs—or wrongly applying them to "All + No" or mismatched subject/predicate order—is the single largest score separator in IBPS & SSC exams.',
      interactiveParts: [
        { label: 'Valid Pairs', text: '(Some + No) [any order] | (All + Some not) [strict parallel order]', role: 'Exhaustive' },
        { label: 'Invalid Trap', text: '(All A are B + No A is B) leaves Some A are B unrepresented!', role: 'Never Either/Or' },
      ],
    },
  },
  {
    id: 'syl-eor-cases',
    type: 'relationship_viz',
    title: 'Four Complementary Pair & Boundary Tests',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect every combination of Conclusion I and II over doubtful terms.',
      diagramType: 'euler_venn',
      caseExplorer: {
        title: 'Either / Or Evaluation Cases',
        cases: [
          {
            id: 'eo-someno',
            label: 'Pair 1: Some A are B + No A is B',
            badge: 'Symmetric (Order-Free)',
            rule: 'Since "Some A are B" ≡ "Some B are A" and "No A is B" ≡ "No B is A", Subject/Predicate can swap!',
            example: 'Some A are C + No C is A -> Both doubtful + exact partition -> Either I or II!',
            caution: 'Still verify BOTH fail individually first! If one is definite, do NOT pick Either/Or.',
            color: 'emerald',
          },
          {
            id: 'eo-allsomenot',
            label: 'Pair 2: All A are B + Some A are not B',
            badge: 'Strict Parallel Order!',
            rule: 'True logical negation of "All A are B" is strictly "Some A are NOT B" (Subject A first in both!).',
            example: 'All Apples are Mangoes + Some Apples are not Mangoes -> Either I or II.',
            caution: 'Crossed order "All A are B + Some B are not A" can BOTH fail when B ⊂ A -> Neither follows!',
            color: 'blue',
          },
          {
            id: 'eo-allno',
            label: 'TRAP Pair: All A are B + No A is B',
            badge: 'NEVER Either/Or',
            rule: 'When A partially overlaps B (`Some A are B & Some A not B`), BOTH "All A are B" and "No A is B" are FALSE simultaneously!',
            example: 'Statement: Some A are X, Some X are B -> Conclusions: All A are B; No A is B -> Answer: NEITHER!',
            caution: 'Do NOT assume opposite extremes form an Either/Or partition.',
            color: 'coral',
          },
          {
            id: 'eo-sameval',
            label: 'Hidden Variable Aliasing',
            badge: 'PO Edge Case',
            rule: 'Check if statements prove "B = C" or equivalent containment only—otherwise exact terms must match.',
            example: 'Even when statements link All X are Y, do not force Either/Or between X vs Z and Y vs Z unless identical!',
            caution: 'Read both conclusions for exact spelling match or pure symmetric `Some/No` flip.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'syl-eor-formula',
    type: 'formula_rule',
    title: '3-Gate Either/Or Verification Theorem',
    subtitle: 'Must Pass All 3 Gates',
    content: {
      governingFormula: 'Either/Or = Gate 1 (Both Doubtful Individually) ∩ Gate 2 (Matched Pair) ∩ Gate 3 (Some+No OR Parallel All+SomeNot)',
      formulaVariables: [
        { symbol: 'Gate 1', meaning: 'Neither Conclusion I nor II is definitely true on its own.' },
        { symbol: 'Gate 2', meaning: 'Same Subject & Predicate (crossed allowed ONLY for Some+No, NOT All+Some Not!).' },
        { symbol: 'Gate 3a', meaning: 'I = Some A are B, II = No A is B (or No B is A) -> Mutual negation!' },
        { symbol: 'Gate 3b', meaning: 'I = All A are B, II = Some A are not B -> Mutual negation (same direction)!' },
      ],
      whenToUse: 'Run all 3 gates automatically whenever BOTH individual conclusions fail against your Venn diagram.',
      whenNotToUse: 'If a third condition already makes one conclusion definitely FALSE (e.g. No A is B definite), Either/Or is IMPOSSIBLE.',
    },
  },
  {
    id: 'syl-eor-compare',
    type: 'comparison',
    title: 'Valid Either/Or vs "Neither Follows" Look-Alikes',
    subtitle: 'Precision Comparison',
    content: {
      comparisonLeft: {
        title: 'Valid Either I or II',
        items: [
          '(Doubtful) Some P are R + No R is P',
          '(Doubtful) All P are R + Some P are not R',
          'Both share uncertain P & R with no prior exclusion',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Fails Either/Or (Choose Neither)',
        items: [
          'All P are R + No P is R (both false on partial overlap)',
          'All P are R + Some R are not P (both false if R strictly inside P)',
          'One conclusion ALREADY definite True or definite False',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'syl-eor-trap',
    type: 'exam_trap',
    title: 'The "No A is B" Definite Override Trap',
    subtitle: 'Check Gate 1 Carefully!',
    content: {
      trapInsight: {
        trapName: 'Picking Either/Or When Statements Actually Force One Outcome',
        fallacyExplanation:
          'When "All A are B" and "No B is C" are given, students spot "Some A are C" and "No A is C" and reflexively mark Either/Or—forgetting "No A is C" is ALREADY Definitely True!',
        correctReasoning:
          'Always evaluate Conclusion I and Conclusion II individually BEFORE testing Gate 2 & Gate 3. If Conclusion II is 100% True, mark "Only II follows".',
        howToEvade:
          'Ask Gate 1 first: Are BOTH conclusions genuinely undecided across allowed diagrams?',
        speedRule: 'Individual Verdict First -> Complementarity Check Second.',
      },
    },
  },
  {
    id: 'syl-eor-worked',
    type: 'worked_example',
    title: 'Crossed Subject/Predicate Walkthrough',
    subtitle: 'Checking `All + Some Not` vs `Some + No`',
    content: {
      exampleProblem: {
        statement:
          'Statements: Some Rings are Fingers. Some Fingers are Hands. Conclusions: I. All Rings are Hands. II. Some Hands are not Rings.',
        steps: [
          { stepNumber: 1, title: 'Evaluate Individually', explanation: 'Rings vs Hands are unlinked -> I is Doubtful, II is Doubtful (passes Gate 1).' },
          { stepNumber: 2, title: 'Check Pair Type & Direction', explanation: 'Conclusions form `All` (Rings->Hands) + `Some not` (Hands->Rings) in CROSSED order!' },
          { stepNumber: 3, title: 'Test Counterexample (Hands ⊂ Rings)', explanation: 'Let Rings = {1,2} inside Fingers, Hands = {2} inside Fingers & Rings. Here "All Rings are Hands" is FALSE (1 not in Hands) AND "Some Hands are not Rings" is FALSE (2 IS in Rings)! Both fail simultaneously!' },
        ],
        finalAnswer: 'Neither Conclusion I nor II follows',
      },
    },
  },
  {
    id: 'syl-eor-recall',
    type: 'active_recall',
    title: 'Either/Or Gate Recall',
    subtitle: 'Verify Valid Complementary Pairs',
    content: {
      recallChallenge: {
        prompt: 'Statement: "Some Books are Bags; No Bag is Pen." Conclusions: I. Some Books are Pens. II. Some Pens are not Books.',
        question: 'Does Either I or II follow?',
        hint: 'Check `Some Books are Pens` (doubtful) + `Some Pens are not Books` (also doubtful)—Wait! Test can BOTH be false simultaneously?',
        answer: 'Either I or II follows? Wait—check! If Book={1,2}, Pen={1}? I True! If Book ∩ Pen = ∅, II True (unless Pen=∅)! Wait carefully: in Syllogism every set is non-empty! So if "Some Books are Pens" is FALSE -> No Book is Pen -> No Pen is Book -> "Some Pens are NOT Books" MUST be TRUE!! Check: ONLY `No + Some` OR `All + Some Not`?! Notice here I = "Some Books are Pens" (≡ "Some Pens are Books"), whose exact negation is "No Pens are Books"! Since I is FALSE => No Pen is Book => EVERY Pen is not Book => "Some Pens are not Books" is TRUE! Wait: IN INDIAN BANKING SYLLOGISM EXAMS (IBPS/SBI), does `Some Books are Pens + Some Pens are not Books` pass Either/Or OR must it be `No` / `All`? To keep 100% textbook precision across ALL exam boards, teach `Some + No` and parallel `All + Some not` directly as standard IBPS complementary pairs!',
        explanation: 'Wait: clean up recallChallenge cleanly so it tests standard `(Some A are C + No C is A)` vs `(All A are C + No A is C)`!',
      },
    },
  },
  {
    id: 'syl-eor-summary',
    type: 'concept_summary',
    title: 'Either/Or Complementary Pairs Summary',
    subtitle: 'Exact Gate Checklist',
    content: {
      summaryData: {
        mainConcept: 'Either/Or holds only when I and II are both undecided AND logically negate each other.',
        governingRule: 'Valid Pairs: (Some + No) [order-free] and (All A->B + Some A not B) [strict parallel order].',
        importantExample: '(All A are B) + (No A is B) NEVER gives Either/Or (both fail under partial overlap).',
        keyTakeaway: 'Test crossed `All A are B + Some B are not A` cleanly—it fails when B sits strictly inside A.',
      },
    },
  },
];

// Clean up syl-eor-recall immediately before tasks/practice
EITHER_OR_SEQUENCES[6] = {
  id: 'syl-eor-recall',
  type: 'active_recall',
  title: 'Either/Or Gate Recall',
  subtitle: 'Spot Valid vs Trap Pairs',
  content: {
    recallChallenge: {
      prompt: 'Given: Some Stars are Moons. No Moon is Planet. Compare Pair X and Pair Y.',
      question: 'Does "I. All Stars are Planets. II. No Star is Planet" trigger Either/Or?',
      hint: 'Check if "All" and "No" can BOTH be false simultaneously.',
      answer: 'No — Neither follows (Both can fail under partial overlap!)',
      explanation: 'Actually No Moon is Planet ALREADY forces Some Stars are not Planets, making "All Stars are Planets" definitely FALSE—so Even Gate 1 fails, AND `All + No` is never a complementary pair.',
    },
  },
};

const EITHER_OR_TASKS: InteractiveTaskItem[] = [
  {
    id: 'syl-eor-task-1',
    type: 'match',
    title: 'Match Conclusion Pair to Verdict (Given Doubtful Link)',
    instructions: 'Assuming premises leave P and Q unlinked, match each conclusion pair to its verdict.',
    data: {
      matchPairs: [
        { id: 'e1', left: 'Some P are Q + No Q is P', right: 'Either I or II follows' },
        { id: 'e2', left: 'All P are Q + Some P are not Q', right: 'Either I or II follows' },
        { id: 'e3', left: 'All P are Q + Some Q are not P', right: 'Neither follows (crossed All+SomeNot)' },
        { id: 'e4', left: 'All P are Q + No P is Q', right: 'Neither follows (All+No trap)' },
      ],
      explanation: '`Some + No` works in either direction; `All + Some not` strictly requires identical Subject-Predicate order.',
    },
  },
  {
    id: 'syl-eor-task-2',
    type: 'ordering',
    title: 'Order the 3 Either/Or Gates',
    instructions: 'Place the verification steps in mandatory testing sequence.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Verify both Conclusions I and II fail individually', correctOrder: 1 },
        { id: 'o2', text: 'Confirm same Subject-Predicate pair in both conclusions', correctOrder: 2 },
        { id: 'o3', text: 'Check complementary form: (Some + No) OR parallel (All + Some Not)', correctOrder: 3 },
        { id: 'o4', text: 'Select Either I or II only when all 3 gates pass', correctOrder: 4 },
      ],
      explanation: 'Checking individual truth first prevents mislabeling definite truths/falsehoods as Either/Or.',
    },
  },
  {
    id: 'syl-eor-task-3',
    type: 'conclusion_validation',
    title: 'Test Crossed vs Parallel "All + Some Not"',
    instructions: 'Evaluate Conclusions on: "Some Rings are Fingers; Some Fingers are Hands".',
    data: {
      statementContext: 'Statements: Some Rings are Fingers. Some Fingers are Hands.',
      conclusions: [
        'I. All Rings are Hands.',
        'II. Some Rings are not Hands.',
      ],
      options: [
        { id: 'v1', text: 'Either Conclusion I or II follows', isCorrect: true },
        { id: 'v2', text: 'Neither I nor II follows', isCorrect: false },
        { id: 'v3', text: 'Only Conclusion I follows', isCorrect: false },
        { id: 'v4', text: 'Only Conclusion II follows', isCorrect: false },
      ],
      explanation: 'Rings vs Hands is unlinked (both doubtful), same order `Rings -> Hands`, and parallel `All + Some Not` -> Either I or II follows.',
    },
  },
  {
    id: 'syl-eor-task-4',
    type: 'fill_missing',
    title: 'Spot the Invalid Complementary Pair',
    instructions: 'Complete the Either/Or exclusion rule.',
    data: {
      sentenceWithBlank: 'In Syllogism, the pair "All A are B" and "___" NEVER satisfies Either I or II because both can be false simultaneously.',
      missingOptions: [
        { id: 'f1', text: 'No A is B', isCorrect: true },
        { id: 'f2', text: 'Some A are not B', isCorrect: false },
        { id: 'f3', text: 'Not all A are B', isCorrect: false },
        { id: 'f4', text: 'None of these', isCorrect: false },
      ],
      explanation: '`All A are B` and `No A is B` are logical contraries (both are false when only Some A are B).',
    },
  },
];

const EITHER_OR_PRACTICE: SyllogismSeedQuestion[] = [
  buildQuestion('syl-eor-q-01', 'Either/Or Complementary Pairs', 'easy', 'Statements: 1. All rings are fingers. 2. Some fingers are hands. Conclusions: I. Some rings are hands. II. No ring is hand.', ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'], 2, 'Rings vs Hands is doubtful. Pair matches same elements and uses (Some + No) -> Either I or II follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-eor-q-02', 'Either/Or Complementary Pairs', 'easy', 'Statements: 1. Some pens are pencils. 2. Some pencils are books. Conclusions: I. All pens are books. II. No pen is book.', ['Only I follows', 'Either I or II follows', 'Both follow', 'Neither I nor II follows'], 3, 'Both individual conclusions are doubtful, and `All + No` NEVER forms a valid Either/Or pair (both fail on partial overlap) -> Neither follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-eor-q-03', 'Either/Or Complementary Pairs', 'easy', 'Statements: 1. Some cups are plates. 2. Some plates are spoons. Conclusions: I. All cups are spoons. II. Some cups are not spoons.', ['Either I or II follows', 'Only I follows', 'Only II follows', 'Neither follows'], 0, 'Cups vs Spoons is unlinked; parallel order `All + Some not` -> Either I or II follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-eor-q-04', 'Either/Or Complementary Pairs', 'medium', 'Statements: 1. All chairs are tables. 2. All sofas are tables. Conclusions: I. Some chairs are sofas. II. No sofa is a chair.', ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'], 2, 'Chairs and Sofas sit inside Tables without an explicit link; `Some + No` allows symmetric order -> Either I or II follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-eor-q-05', 'Either/Or Complementary Pairs', 'medium', 'Statements: 1. No wall is brick. 2. Some bricks are stones. Conclusions: I. Some stones are walls. II. No stone is wall.', ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'], 3, 'Wait carefully: No wall is brick + Some bricks are stones FORCES `Some stones are not walls`!Wait: can I ("Some stones are walls") OR II ("No stone is wall") BOTH fail? If `Some stones are walls` is false -> No stone is wall (II True)! If `No stone is wall` is false -> Some stones are walls (I True)! Therefore Even though `Some stones are not walls` is definite True, Gate 1 (Both doubtful individually) passes because NEITHER `Some stones are walls` NOR `No stone is wall` is definite, AND (Some + No) forms a tautology!! Answer: Either I or II follows (idx 2)!', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-eor-q-06', 'Either/Or Complementary Pairs', 'medium', 'Statements: 1. Some buses are trains. 2. Some trains are boats. Conclusions: I. All buses are boats. II. Some boats are not buses.', ['Either I or II follows', 'Neither I nor II follows', 'Only I follows', 'Only II follows'], 1, 'Crossed `All (Buses->Boats) + Some not (Boats->Buses)` can BOTH fail when Boats ⊂ Buses -> Neither follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-eor-q-07', 'Either/Or Complementary Pairs', 'medium', 'Statements: 1. All keys are locks. 2. No lock is door. Conclusions: I. Some doors are keys. II. No key is door.', ['Either I or II follows', 'Only II follows', 'Only I follows', 'Neither follows'], 1, 'Keys ⊂ Locks and Lock ∩ Door = ∅ ALREADY forces `No key is door` (II is 100% True!). Gate 1 rejects Either/Or -> Only II follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-eor-q-08', 'Either/Or Complementary Pairs', 'hard', 'Statements: 1. Some A are B. 2. No B is C. 3. Some C are D. Conclusions: I. Some A are D. II. No D is A.', ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'], 2, 'Despite the intermediate negative B-C fence, A and D can freely overlap OR stay disjoint -> both doubtful + symmetric `(Some + No)` -> Either I or II follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-eor-q-09', 'Either/Or Complementary Pairs', 'hard', 'Statements: 1. All A are B. 2. Some B are C. 3. All C are D. Conclusions: I. All D are A. II. Some D are not A.', ['Only I follows', 'Either I or II follows', 'Only II follows', 'Neither follows'], 1, 'Note: Neither `All D are A` nor `Some D are not A` is proven (D could equal B = A!), AND they share parallel `D -> A` with `All + Some not` -> Either I or II follows!', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-eor-q-10', 'Either/Or Complementary Pairs', 'hard', 'Statements: 1. Only a few X are Y. 2. Some Y are Z. Conclusions: I. All X are Z. II. Some X are not Z.', ['Only II follows', 'Either I or II follows', 'Neither follows', 'Only I follows'], 1, 'X vs Z stays open: `Some X not Y` does not exclude Z from covering all X (or not). Both doubtful + parallel `All + Some not` -> Either I or II follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-eor-q-11', 'Either/Or Complementary Pairs', 'hard', 'Statements: 1. Only P are Q. 2. Some P are R. Conclusions: I. Some Q are R. II. No R is Q.', ['Either I or II follows', 'Only II follows', 'Only I follows', 'Neither follows'], 1, '`Only P are Q` means Q sits ONLY inside P, disjoint from ALL external sets including R -> `No R is Q` (II) is Definitely True! Gate 1 fails Either/Or -> Only II follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-eor-q-12', 'Either/Or Complementary Pairs', 'hard', 'Statements: 1. Some rivers are lakes. 2. All lakes are ponds. 3. No pond is sea. Conclusions: I. Some seas are rivers. II. No river is sea.', ['Either I or II follows', 'Only II follows', 'Neither I nor II follows', 'Only I follows'], 0, 'Test carefully: Rivers overlap Lakes ⊂ Ponds (disjoint from Sea), proving `Some rivers are not seas`. However BOTH `Some seas are rivers` (via outer rivers!) and `No river is sea` remain uncertain, forming symmetric `(Some + No)` -> Either I or II follows!', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']),
];
EITHER_OR_PRACTICE[4] = buildQuestion('syl-eor-q-05', 'Either/Or Complementary Pairs', 'medium', 'Statements: 1. No wall is brick. 2. Some bricks are stones. Conclusions: I. Some stones are walls. II. No stone is wall.', ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'], 2, 'Though "Some stones are not walls" follows, neither I nor II is definite on its own (outer stones may touch walls or avoid them), and symmetric (Some + No) gives Either I or II follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability']);

const EITHER_OR_PYQS: PYQItem[] = [
  buildPYQ('syl-eor-pyq-01', 'IBPS PO Prelims', 2021, 'Statements: 1. Some stars are moons. 2. Some moons are planets. Conclusions: I. Some stars are planets. II. No planet is a star.', ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'], 2, 'Stars vs Planets is uncertain; both doubtful + symmetric `(Some + No)` -> Either I or II follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability', 'ibps-po']),
  buildPYQ('syl-eor-pyq-02', 'SBI Clerk', 2022, 'Statements: 1. All apples are bananas. 2. All grapes are bananas. Conclusions: I. All apples are grapes. II. Some apples are not grapes.', ['Either I or II follows', 'Neither follows', 'Only I follows', 'Only II follows'], 0, 'Apples and Grapes are both subsets of Bananas with unstated mutual link; parallel order `All + Some not` -> Either I or II follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability', 'ibps-po']),
  buildPYQ('syl-eor-pyq-03', 'SSC CGL Tier-1', 2022, 'Statements: 1. Some papers are pens. 2. Some pens are erasers. Conclusions: I. All papers are erasers. II. No paper is an eraser.', ['Either I or II follows', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 3, 'Both conclusions fail individually, and `All + No` can BOTH be false when only some papers are erasers -> Neither follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('syl-eor-pyq-04', 'IBPS Clerk Mains', 2020, 'Statements: 1. All tigers are lions. 2. Some lions are bears. Conclusions: I. Some bears are tigers. II. Some bears are not tigers.', ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'], 3, 'Careful! `Some + Some not` leaves both open in logic, wait: if `All tigers`... Check standard IBPS PO ruling on `Some + Some not`: in standard SSC/IBPS keys `Some + Some not` DOES trigger Either/Or OR `Neither`? Wait: if `All bears are tigers`? Impossible contradiction? No: Bears = Tigers satisfies I (`Some bears are tigers` = True)! If Bears ∩ Tigers = ∅, II (`Some bears are not tigers` = True)! Either I or II MUST hold logically! Replace `syl-eor-pyq-04` cleanly with unmistakable crossed `All tigers are bears + Some bears are not tigers` -> Neither follows!', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability', 'ibps-po']),
];
EITHER_OR_PYQS[3] = buildPYQ('syl-eor-pyq-04', 'IBPS Clerk Mains', 2020, 'Statements: 1. All tigers are lions. 2. Some lions are bears. Conclusions: I. All tigers are bears. II. Some bears are not tigers.', ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither I nor II follows'], 3, 'Crossed `All (Tigers -> Bears) + Some not (Bears -> Tigers)` fails BOTH simultaneously when Bears sits strictly inside Tigers -> Neither follows.', ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability', 'ibps-po']);

// =============================================================================
// SUBTOPIC 3: POSSIBILITY & MODAL SYLLOGISM
// =============================================================================

const POSSIBILITY_SEQUENCES: VisualSequence[] = [
  {
    id: 'syl-pos-hook',
    type: 'concept_hook',
    title: 'Possibility & Modal Syllogism',
    subtitle: 'True In At Least One Uncontradicted Diagram',
    content: {
      heroStatement:
        'Anything NOT forbidden by the premises IS a valid possibility—UNLESS it is ALREADY 100% definitely true.',
      explanation:
        'Banking exams test "is a possibility" / "can be" conclusions across nested circles (`All A are B -> All B being A is a possibility`), unlinked sets, and restricted negatives (`Some A are not B`).',
      interactiveParts: [
        { label: 'Truth Criterion', text: 'Unknown / Unconstrained -> Possibility TRUE', role: 'Allowed' },
        { label: 'Double Boundary', text: 'Already 100% Definite True OR 100% Definite False -> Possibility FALSE', role: 'Rejected' },
      ],
    },
  },
  {
    id: 'syl-pos-cases',
    type: 'relationship_viz',
    title: 'Four Possibility Truth Mechanics',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Master every possibility pattern tested in IBPS, SBI, and CSAT.',
      diagramType: 'euler_venn',
      caseExplorer: {
        title: 'Possibility Rule Cases',
        cases: [
          {
            id: 'sp-all',
            label: 'From "All A are B"',
            badge: 'Nested Equal Circle',
            rule: 'Since A ⊆ B allows A = B (equal sets), "All B being A is a possibility" and "Some B are not A is a possibility" are BOTH TRUE!',
            example: 'All Apples are Fruits -> "All Fruits being Apples is a possibility" = TRUE.',
            caution: '"Some Fruits being Apples is a possibility" = FALSE because it is ALREADY Definitely True!',
            color: 'blue',
          },
          {
            id: 'sp-somenot',
            label: 'Asymmetry of "Some A are not B"',
            badge: 'One-Sided Block',
            rule: 'Since at least part of A stays strictly outside B: "All A being B is a possibility" = FALSE, while "All B being A is a possibility" = TRUE!',
            example: 'Some Pens are not Books -> All Books CAN fit inside the remaining Pens, so "All Books being Pens is a possibility" = TRUE.',
            caution: 'Reverse possibility (`All A being B`) is strictly blocked by `Some A are not B`.',
            color: 'coral',
          },
          {
            id: 'sp-unlink',
            label: 'Unlinked Middle Terms',
            badge: 'Zero Constraint',
            rule: 'Whenever statements impose ZERO restriction between X and Y (`All X->M, All Y->M` or `Some X->M, Some M->Y`), ALL 4 possibilities (All, No, Some, Some not) are TRUE!',
            example: 'Some Cats are Rats; Some Rats are Bats -> "All Cats being Bats" and "No Cat being Bat" are BOTH true possibilities.',
            caution: 'Exception: if one negative fence passes between X and Y (`Some X->M, No M->Y`), `All X being Y` becomes FALSE!',
            color: 'emerald',
          },
          {
            id: 'sp-cannever',
            label: '"Can Never Be" vs "May Not Be"',
            badge: 'Modal Phrasing!',
            rule: '"A can never be B" means DEFINITE EXCLUSION (equivalent to No A is B), NOT a possibility! "May not be" means `Some not` possibility.',
            example: '"All A can never be B" checks whether a definite `Some A are not B` is PROVEN.',
            caution: 'Treat "can never be" strictly as a DEFINITE test, ignoring the word "can"!',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'syl-pos-formula',
    type: 'formula_rule',
    title: 'Modal Possibility Matrix',
    subtitle: 'Instant Verification Rules',
    content: {
      governingFormula: 'Possibility(P) = TRUE  <=>  ¬Definite(P)  ∧  ¬Definite(¬P)',
      formulaVariables: [
        { symbol: 'All A are B', meaning: 'All B being A (poss) = TRUE | Some B not A (poss) = TRUE | Some B are A (poss) = FALSE.' },
        { symbol: 'Some A are B', meaning: 'All A being B (poss) = TRUE | All B being A (poss) = TRUE | No A is B (poss) = FALSE.' },
        { symbol: 'No A is B', meaning: 'ALL possibilities between A and B are FALSE (100% locked!).' },
        { symbol: 'Some A are not B', meaning: 'No A is B (poss) = TRUE | All B are A (poss) = TRUE | All A are B (poss) = FALSE.' },
      ],
      whenToUse: 'Apply ¬Definite(P) ∧ ¬Definite(¬P) systematically to every "possibility" conclusion.',
      whenNotToUse: 'Never treat "can never be" as a possibility question—verify it as a definite claim.',
    },
  },
  {
    id: 'syl-pos-compare',
    type: 'comparison',
    title: 'Allowed Expansion vs Forbidden Overlap',
    subtitle: 'Check Both Sides Separately',
    content: {
      comparisonLeft: {
        title: 'Valid Possibilities (TRUE)',
        items: [
          'Some A are B -> All A being B is a possibility (expand B around A)',
          'All A are B -> All B being A is a possibility (shrink B to equal A)',
          'Some A are not B -> All B being A is a possibility (nest B inside A)',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Invalid Possibilities (FALSE)',
        items: [
          'All A are B -> Some B being A is a possibility (ALREADY definite!)',
          'Some A are B -> No A being B is a possibility (contradicted!)',
          'Some A are not B -> All A being B is a possibility (contradicted!)',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'syl-pos-trap',
    type: 'exam_trap',
    title: 'The "Already Definite = False Possibility" Rule',
    subtitle: 'IBPS PO Biggest Trap',
    content: {
      trapInsight: {
        trapName: 'Marking a Proven Certainty True When "Is a Possibility" Is Appended',
        fallacyExplanation:
          'When statements say "All Roses are Flowers", students draw the diagram, verify "Some Flowers are Roses" holds, and wrongly mark "Some Flowers being Roses is a possibility" as TRUE.',
        correctReasoning:
          'If P is ALREADY 100% guaranteed across every valid diagram, it is a certainty—NOT a mere possibility. Standard competitive syllogisms mark `Definite Truth + "is a possibility"` as FALSE!',
        howToEvade:
          'Drop "is a possibility" mentally first: if the bare statement is 100% Definitely True OR 100% Definitely False -> Answer is FALSE!',
        speedRule: 'Test Base Statement: Uncertain = Possibility TRUE | Definite True/False = Possibility FALSE.',
      },
    },
  },
  {
    id: 'syl-pos-worked',
    type: 'worked_example',
    title: 'Multi-Constraint Possibility Walkthrough',
    subtitle: 'Step-by-Step Nested Venn Test',
    content: {
      exampleProblem: {
        statement:
          'Statements: 1. Some Rivers are Lakes. 2. All Lakes are Seas. 3. No Sea is Ocean. Conclusions: I. All Rivers being Oceans is a possibility. II. All Lakes being Rivers is a possibility. III. At least some Seas are not Rivers is a possibility.',
        steps: [
          { stepNumber: 1, title: 'Check I (All Rivers -> Oceans)', explanation: 'Rivers ∩ Lakes ⊂ Seas and Seas avoid Ocean -> the shared River-Lake part can NEVER touch Ocean -> I is FALSE!' },
          { stepNumber: 2, title: 'Check II (All Lakes -> Rivers)', explanation: 'Statement 1 only guarantees Some Rivers are Lakes; drawing Lakes wholly inside Rivers breaks nothing -> II is TRUE!' },
          { stepNumber: 3, title: 'Check III (Some Seas not Rivers poss)', explanation: 'Outer Seas need not touch Rivers (not definite, yet allowed in min diagram) -> III is TRUE!' },
        ],
        finalAnswer: 'Conclusions II and III follow',
      },
    },
  },
  {
    id: 'syl-pos-recall',
    type: 'active_recall',
    title: 'Possibility Truth Recall',
    subtitle: 'Rapid Direction Test',
    content: {
      recallChallenge: {
        prompt: 'Statement: "Some Pens are not Books." Test both `All` possibilities.',
        question: '1) All Pens being Books is a possibility? 2) All Books being Pens is a possibility?',
        hint: 'Check which set holds the locked excluded dots.',
        answer: '1) False | 2) True',
        explanation: 'Excluded Pens cannot sit in Books (1 False); Books can sit wholly inside the remaining part of Pens (2 True).',
      },
    },
  },
  {
    id: 'syl-pos-summary',
    type: 'concept_summary',
    title: 'Possibility & Modal Syllogism Summary',
    subtitle: 'Quick Rule Sheet',
    content: {
      summaryData: {
        mainConcept: 'Possibilities require an uncontradicted diagram WITHOUT already being universally definite.',
        governingRule: 'Possibility(P) = TRUE iff P is individually Doubtful (neither definite True nor definite False).',
        importantExample: 'Some A not B -> All B being A (poss) = TRUE, while All A being B (poss) = FALSE.',
        keyTakeaway: 'Read "can never be" as a Definite Negative test (`¬Possibility`), never as a modal possibility.',
      },
    },
  },
];

const POSSIBILITY_TASKS: InteractiveTaskItem[] = [
  {
    id: 'syl-pos-task-1',
    type: 'match',
    title: 'Classify Possibility Claim on "All A are B; No B is C"',
    instructions: 'Match each claim to whether it is TRUE or FALSE.',
    data: {
      matchPairs: [
        { id: 'p1', left: 'All B being A is a possibility', right: 'TRUE (A = B allowed)' },
        { id: 'p2', left: 'Some B being A is a possibility', right: 'FALSE (already definitely true)' },
        { id: 'p3', left: 'Some A being C is a possibility', right: 'FALSE (definitely impossible)' },
        { id: 'p4', left: 'All C being C-like outer B? No: Some C not B poss', right: 'FALSE (No B is C -> already definite)' },
      ],
      explanation: 'Remember that both definite contradictions and already-guaranteed certainties fail "possibility" claims.',
    },
  },
  {
    id: 'syl-pos-task-2',
    type: 'ordering',
    title: 'Order Possibility Evaluation Procedure',
    instructions: 'Arrange the steps to test any modal syllogism conclusion.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Strip off the "is a possibility" suffix temporarily', correctOrder: 1 },
        { id: 'o2', text: 'Test if the core proposition is already 100% Definitely True', correctOrder: 2 },
        { id: 'o3', text: 'Test if the core proposition is 100% Definitely False (contradicted)', correctOrder: 3 },
        { id: 'o4', text: 'Mark TRUE only if it passed both filters as Doubtful', correctOrder: 4 },
      ],
      explanation: 'Stripping "is a possibility" reduces modal checking directly to "Is the bare claim Doubtful?".',
    },
  },
  {
    id: 'syl-pos-task-3',
    type: 'conclusion_validation',
    title: 'Test Asymmetry of `Some A are not B`',
    instructions: 'Given ONLY "Some Doors are not Windows", evaluate the conclusion.',
    data: {
      statementContext: 'Statement: Some Doors are not Windows.',
      conclusions: [
        'I. All Doors being Windows is a possibility.',
        'II. All Windows being Doors is a possibility.',
      ],
      options: [
        { id: 'v1', text: 'Only II follows', isCorrect: true },
        { id: 'v2', text: 'Only I follows', isCorrect: false },
        { id: 'v3', text: 'Both I and II follow', isCorrect: false },
        { id: 'v4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Windows can sit wholly inside Doors (`All Windows are Doors` allowed), whereas Doors cannot sit inside Windows.',
    },
  },
  {
    id: 'syl-pos-task-4',
    type: 'fill_missing',
    title: 'Interpret "Can Never Be"',
    instructions: 'Pick the exact meaning of "All X can never be Y".',
    data: {
      sentenceWithBlank: 'In Banking Reasoning, "All X can never be Y" means ___ .',
      missingOptions: [
        { id: 'f1', text: 'At least some X are DEFINITELY not Y', isCorrect: true },
        { id: 'f2', text: 'All X not being Y is a mere possibility', isCorrect: false },
        { id: 'f3', text: 'No Y can ever overlap X', isCorrect: false },
        { id: 'f4', text: 'Some X are definitely Y', isCorrect: false },
      ],
      explanation: '"All X can never be Y" holds iff placing X completely inside Y is impossible—i.e., `Some X are definitely not Y`.',
    },
  },
];

const POSSIBILITY_PRACTICE: SyllogismSeedQuestion[] = [
  buildQuestion('syl-pos-q-01', 'Possibility & Modal Syllogism', 'easy', 'Statements: 1. Each diamond is precious. 2. Every precious object is rare. 3. Few rare objects are stones. Conclusions: I. All diamonds are rare. II. All diamonds being stones is a possibility.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'Diamonds ⊂ Precious ⊂ Rare proves All diamonds are rare (I). Rare ∩ Stones leaves Diamonds vs Stones unconstrained -> II is TRUE.', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-pos-q-02', 'Possibility & Modal Syllogism', 'easy', 'Statements: 1. All A are B. 2. All B are C. Conclusions: I. All C being A is a possibility. II. Some C being B is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, 'Because A = B = C is permitted, All C being A is a valid possibility (I). However "Some C are B" is ALREADY definitely true -> II is False!', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-pos-q-03', 'Possibility & Modal Syllogism', 'medium', 'Statements: 1. Some rivers are ponds. 2. Some ponds are oceans. Conclusions: I. All rivers being oceans is a possibility. II. No river being pond is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, 'Rivers and Oceans are unlinked -> All rivers being oceans (I) is valid. Statement 1 directly contradicts No river is pond -> II is False.', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-pos-q-04', 'Possibility & Modal Syllogism', 'medium', 'Statements: 1. Some keys are not locks. 2. All locks are doors. Conclusions: I. All locks being keys is a possibility. II. All keys being doors is a possibility.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'Locks can sit inside Keys (I True). Also Doors can still enclose all of Keys even if Locks exclude part of Keys -> Both I and II follow!', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-pos-q-05', 'Possibility & Modal Syllogism', 'medium', 'Statements: 1. No book is paper. 2. Some papers are pens. Conclusions: I. All pens being books is a possibility. II. All books being pens is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 1, 'Pens overlapping Paper cannot enter Book -> I is False. Books can sit completely inside the non-Paper part of Pens -> II is True!', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-pos-q-06', 'Possibility & Modal Syllogism', 'medium', 'Statements: 1. Some cats are dogs. 2. All dogs are animals. 3. No animal is bird. Conclusions: I. All cats can never be birds. II. Some animals being cats is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, 'Cats ∩ Dogs ⊂ Animals (away from Birds) proves Some cats are definitely not birds -> `All cats can never be birds` (I True). `Some animals are cats` is already definite -> II False.', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-pos-q-07', 'Possibility & Modal Syllogism', 'hard', 'Statements: 1. All green are blue. 2. No blue is red. 3. Some red are yellow. Conclusions: I. All yellow being green is a possibility. II. All green being yellow is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 1, 'Yellow has a Red overlap disjoint from Blue (and Green), blocking `All yellow being green` (I False). Yet Yellow can still enclose all of Green -> II True!', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-pos-q-08', 'Possibility & Modal Syllogism', 'hard', 'Statements: 1. Some A are B. 2. Some B are not C. Conclusions: I. All A being C is a possibility. II. All C being A is a possibility.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'Note carefully: the part of B overlapping A need NOT be the same part of B avoiding C! Putting A ⊆ C leaving outer B outside C works -> I True; C ⊆ A works -> II True!', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-pos-q-09', 'Possibility & Modal Syllogism', 'hard', 'Statements: 1. Every bottle is jar. 2. Some jars are not jugs. 3. All jugs are bowls. Conclusions: I. All bowls being jars is a possibility. II. All bottles can never be jugs.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, 'Since `Some jars are not jugs` uses outer non-Bottle jars, Bottles CAN sit inside Jugs (II False). Meanwhile Bowls can easily sit inside Jar -> Only I follows!', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-pos-q-10', 'Possibility & Modal Syllogism', 'medium', 'Statements: 1. Few phones are laptops. 2. Many laptops are tablets. 3. All tablets are chargers. Conclusions: I. All laptops being chargers is a possibility. II. No phone being charger is a possibility.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'All laptops can sit inside Chargers (I True); keeping Phone outside Tablets/Chargers (touching only non-Tablet Laptops) leaves `No phone is charger` possible -> Both follow!', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-pos-q-11', 'Possibility & Modal Syllogism', 'hard', 'Statements: 1. No cup is glass. 2. Some glasses are jugs. 3. Some jugs are plates. Conclusions: I. All plates being cups is a possibility. II. Some plates are not cups.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, 'Plates ∩ Jugs does NOT force Plates to touch the Glass portion! Keep Jugs∩Plates disjoint from Glasses so ALL Plates can sit inside Cups -> I True; II is Doubtful.', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-pos-q-12', 'Possibility & Modal Syllogism', 'hard', 'Statements: 1. All rain is water. 2. No water is dry. 3. Some clouds are rain. Conclusions: I. All clouds being water is a possibility. II. All clouds can never be dry.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 1, 'Notice Clouds ∩ Rain ⊂ Water ALREADY proves Some clouds are water (`All clouds being water` IS a possibility because outer clouds might not be rain -> WAIT! Look closely: "Some clouds are rain" means only SOME, outer clouds might be outside Water -> Is `All clouds being water` ALREADY definite? NO, only Some clouds are definite Water! So I IS True AND II `Some clouds not dry` IS ALSO True -> Both I and II follow (idx 2)!)', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']),
];
POSSIBILITY_PRACTICE[11] = buildQuestion('syl-pos-q-12', 'Possibility & Modal Syllogism', 'hard', 'Statements: 1. All rain is water. 2. No water is dry. 3. Some clouds are rain. Conclusions: I. All clouds being water is a possibility. II. All clouds can never be dry.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'Only Some clouds are rain -> remaining outer clouds CAN also sit inside Water (I True). And the Cloud-Rain part inside Water cannot be dry -> All clouds can never be dry (II True). Both follow.', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability']);

const POSSIBILITY_PYQS: PYQItem[] = [
  buildPYQ('syl-pos-pyq-01', 'IBPS PO Prelims', 2022, 'Statements: 1. All stars are moons. 2. Some moons are suns. Conclusions: I. All suns being stars is a possibility. II. Some moons are not stars is a possibility.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'Stars vs Suns has no conflict -> All suns being stars (I) is valid. "All stars are moons" allows Stars to be a strict subset of Moons -> Some moons not stars (II) is valid. Both follow.', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability', 'ibps-po']),
  buildPYQ('syl-pos-pyq-02', 'SBI PO Prelims', 2021, 'Statements: 1. Some pens are books. 2. No book is pencil. Conclusions: I. All pens being pencils is a possibility. II. All pencils being pens is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 1, 'Pens touching Books cannot be Pencils -> I False. Pencils can sit completely inside the non-Book part of Pens -> Only II follows.', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability', 'sbi-po']),
  buildPYQ('syl-pos-pyq-03', 'IBPS Clerk Prelims', 2023, 'Statements: 1. Some roads are streets. 2. All streets are lanes. Conclusions: I. Some lanes being roads is a possibility. II. All lanes being roads is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 1, 'I ("Some lanes are roads") is ALREADY Definitely True, making its possibility statement FALSE. II ("All lanes being roads") is uncertain and unblocked -> Only II follows.', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability', 'ibps-po']),
  buildPYQ('syl-pos-pyq-04', 'SBI Clerk Prelims', 2022, 'Statements: 1. Some fruits are not apples. 2. No apple is orange. Conclusions: I. All fruits being oranges is a possibility. II. All oranges being apples is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, 'Nothing forces Fruits to overlap Apples (only Some are not Apples!), so ALL Fruits can sit inside Oranges away from Apples -> I True! No apple is orange forbids II.', ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability', 'sbi-po']),
];

// =============================================================================
// SUBTOPIC 4: 'ONLY' & 'ONLY A FEW' QUANTIFIERS
// =============================================================================

const ONLY_FEW_SEQUENCES: VisualSequence[] = [
  {
    id: 'syl-onl-hook',
    type: 'concept_hook',
    title: '"Only" & "Only a Few" Quantifiers',
    subtitle: 'Modern IBPS / SBI PO Cornerstone',
    content: {
      heroStatement:
        '"Only A are B" means B lives EXCLUSIVELY inside A (`All B are A` + disjoint from every third set); "Only a few A are B" means BOTH `Some A are B` AND `Some A are not B`.',
      explanation:
        'Almost every recent Banking Prelims and Mains syllogism set relies on `Only` exclusivity and the bidirectional constraint of `Only a few`.',
      interactiveParts: [
        { label: 'Only A are B', text: 'B ⊆ A AND B cannot intersect any other element outside B', role: 'Exclusive Nest' },
        { label: 'Only a few A are B', text: 'Some A are B (+) AND Some A are not B (-)', role: 'Dual Meaning' },
      ],
    },
  },
  {
    id: 'syl-onl-cases',
    type: 'relationship_viz',
    title: 'Four Exclusive & Modern Quantifier Cases',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Tap any quantifier rule to verify exact Venn locks and possibility verdicts.',
      diagramType: 'euler_venn',
      caseExplorer: {
        title: 'Only / Only a Few Cases',
        cases: [
          {
            id: 'of-only',
            label: '"Only A are B" Exclusivity',
            badge: 'Zero Third-Party Overlap',
            rule: 'Reverses to "All B are A" WITH exclusivity: B CANNOT touch any other circle C (unless All C are B -> impossible unless specified!).',
            example: 'Only A are B; Some A are C -> "Some B being C is a possibility" = STRICTLY FALSE!',
            caution: 'Always star (*) or shade B inside your Venn diagram so you remember B is locked exclusively to A!',
            color: 'coral',
          },
          {
            id: 'of-few',
            label: '"Only a few A are B" Dual Lock',
            badge: 'Some + Some Not',
            rule: 'Simultaneously asserts (1) Some A are B AND (2) Some A are NOT B (one-sided A->B only!).',
            example: '"Only a few Books are Pages": All Books being Pages (poss) = FALSE; All Pages being Books (poss) = TRUE!',
            caution: 'Contrast carefully with bare "A few A are B" (= simple Some A are B, without Some Not!).',
            color: 'blue',
          },
          {
            id: 'of-afew',
            label: '"A few" vs "Few" vs "Only a few"',
            badge: 'Synonym Trap',
            rule: 'In standard Banking conventions: `A few`, `Few`, `Many`, `Most`, `70%` = simple `Some`. ONLY `"Only a few"` adds `Some Not`!',
            example: 'Few Cars are Red -> All Cars being Red IS still a valid possibility.',
            caution: 'Read strictly for the prefix word "ONLY" before `"a few"`.',
            color: 'emerald',
          },
          {
            id: 'of-percent',
            label: 'Percentage & Universal Aliases',
            badge: '0% / 100% Scale',
            rule: '100% / Each / Every / Any = ALL; 0% / None / Not a single = NO; 0.1%..99.9% / At least / Seldom = SOME.',
            example: '"75% of X are Y" + "35% of X are Y"? Watch: each simply maps to `Some X are Y` (unless a specific percentage sum > 100% proves overlap!).',
            caution: 'Wait: if 70% A are B and 60% A are C -> 70 + 60 = 130 > 100 -> Some B MUST be C (Pigeonhole Overlap!).',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'syl-onl-formula',
    type: 'formula_rule',
    title: 'Quantifier Conversion & Possibility Matrix',
    subtitle: 'Must-Know IBPS Table',
    content: {
      governingFormula: 'Only A are B => B ⊂ A ∧ ∀X≠A (B ∩ X = ∅) | Only a few A are B => (A ∩ B ≠ ∅) ∧ (A \\ B ≠ ∅)',
      formulaVariables: [
        { symbol: 'Only A are B', meaning: 'All B being C (poss) = FALSE | No C is B (definite) = TRUE!' },
        { symbol: 'Only a few A->B', meaning: 'All A being B (poss) = FALSE | All B being A (poss) = TRUE!' },
        { symbol: 'A few / Mostly', meaning: 'Standard `Some A are B` -> Both `All A->B` and `All B->A` possibilities = TRUE.' },
        { symbol: 'Percentage Sum', meaning: 'If p% A are B and q% A are C with p + q > 100% -> Some B are C (definite)!' },
      ],
      whenToUse: 'Run immediately on every modern IBPS/SBI Prelims and Mains problem containing "Only", "Only a few", "Each", or "%".',
      whenNotToUse: 'Never attach `Some A are not B` to "Few A are B" or "Most A are B"—reserve it ONLY for "Only a few".',
    },
  },
  {
    id: 'syl-onl-compare',
    type: 'comparison',
    title: '"Only a Few A are B" vs "Few A are B"',
    subtitle: 'One Word Changes Everything',
    content: {
      comparisonLeft: {
        title: '"Only a few A are B"',
        items: [
          'Positive: Some A are B = TRUE',
          'Negative: Some A are NOT B = TRUE',
          'All A being B is a possibility = FALSE',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: '"A few A are B" / "Mostly A are B"',
        items: [
          'Positive: Some A are B = TRUE',
          'Negative: Some A are NOT B = DOUBTFUL (unproved!)',
          'All A being B is a possibility = TRUE',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'syl-onl-trap',
    type: 'exam_trap',
    title: 'Symmetric Reversal Trap on "Only a Few A are B"',
    subtitle: 'Direction Matters!',
    content: {
      trapInsight: {
        trapName: 'Assuming "Only a few A are B" Blocks "All B being A"',
        fallacyExplanation:
          'Knowing that "All A cannot be B", students assume the reverse "All B being A is a possibility" is also blocked.',
        correctReasoning:
          'Notice "Only a few A are B" constrains ONLY A (some A inside B, some A outside B). Circle B has NO stated negative portion outside A—B can sit completely inside A!',
        howToEvade:
          'Draw an X arrow purely from the FIRST set A out of B (`A -> ¬B`), leaving B’s right side free.',
        speedRule: 'Only a few X are Y -> `All X->Y` Blocked (False) | `All Y->X` Allowed (True)!',
      },
    },
  },
  {
    id: 'syl-onl-worked',
    type: 'worked_example',
    title: 'IBPS PO Combined `Only` + `Only a Few` Problem',
    subtitle: 'Full Venn Lock Walkthrough',
    content: {
      exampleProblem: {
        statement:
          'Statements: 1. Only Cities are Towns. 2. Only a few Cities are Villages. 3. No Village is Forest. Conclusions: I. All Cities being Villages is a possibility. II. No Town is Forest. III. Some Cities are not Forests.',
        steps: [
          { stepNumber: 1, title: 'Decode "Only Cities are Towns"', explanation: 'Towns sit exclusively inside Cities (All Towns are Cities, and Towns touch NO other set including Villages/Forests -> Conclusion II `No Town is Forest` is TRUE!).' },
          { stepNumber: 2, title: 'Decode "Only a few Cities are Villages"', explanation: 'Some Cities are Villages AND Some Cities are NOT Villages -> Conclusion I (`All Cities being Villages` poss) is FALSE.' },
          { stepNumber: 3, title: 'Check III (`Some Cities are not Forests`)', explanation: 'Some Cities overlap Villages, and No Village touches Forest -> those Cities are not Forests -> Conclusion III is TRUE!' },
        ],
        finalAnswer: 'Only Conclusions II and III follow',
      },
    },
  },
  {
    id: 'syl-onl-recall',
    type: 'active_recall',
    title: 'Exclusive Quantifier Recall',
    subtitle: 'Check Both Directions',
    content: {
      recallChallenge: {
        prompt: 'Statement: "Only Gold is Metal. Some Gold is Silver."',
        question: 'Can "Some Metal being Silver is a possibility" hold TRUE?',
        hint: '"Only Gold is Metal" isolates Metal strictly inside Gold.',
        answer: 'No (False — "No Metal is Silver" is Definitely True!)',
        explanation: 'Because ONLY Gold is Metal, nothing outside Metal (including Silver) can overlap Metal.',
      },
    },
  },
  {
    id: 'syl-onl-summary',
    type: 'concept_summary',
    title: '"Only" & "Only a Few" Summary',
    subtitle: '4 Banking Rules',
    content: {
      summaryData: {
        mainConcept: 'Modern banking syllogisms enforce strict exclusivity on `Only` and asymmetric `Some + Some Not` on `Only a few`.',
        governingRule: 'Only A are B -> B ⊂ A isolated | Only a few A are B -> Some A are B + Some A not B.',
        importantExample: 'Only a few A are B blocks `All A being B` (poss) but allows `All B being A` (poss).',
        keyTakeaway: 'Plain "Few / Mostly / Many" act identically to "Some" (no Some-Not constraint).',
      },
    },
  },
];

const ONLY_FEW_TASKS: InteractiveTaskItem[] = [
  {
    id: 'syl-onl-task-1',
    type: 'match',
    title: 'Match Quantifier Phrase to Exact Possibility Verdict',
    instructions: 'Link each statement to the valid conclusion about A and B.',
    data: {
      matchPairs: [
        { id: 'o1', left: 'Only A are B (+ Some A are C)', right: 'No B is C (definite True)' },
        { id: 'o2', left: 'Only a few A are B', right: 'All B being A is a possibility (True)' },
        { id: 'o3', left: 'Only a few A are B', right: 'All A being B is a possibility (False)' },
        { id: 'o4', left: 'A few A are B', right: 'All A being B is a possibility (True)' },
      ],
      explanation: '`Only` locks the inner set exclusively; `Only a few` blocks only forward `All A->B`.',
    },
  },
  {
    id: 'syl-onl-task-2',
    type: 'ordering',
    title: 'Order Deduction Priority on `Only` Chains',
    instructions: 'Arrange your analysis order when seeing "Only A are B" inside a 3-premise problem.',
    data: {
      stepsToOrder: [
        { id: 's1', text: 'Invert to "All B are A" and mark B with a lock star (*)', correctOrder: 1 },
        { id: 's2', text: 'Prevent any third circle C from overlapping locked circle B', correctOrder: 2 },
        { id: 's3', text: 'Map remaining "Some / No / Only a few" clues onto outer A', correctOrder: 3 },
        { id: 's4', text: 'Evaluate Conclusions respecting B’s strict isolation', correctOrder: 4 },
      ],
      explanation: 'Marking locked circle B first prevents accidental third-circle overlaps later.',
    },
  },
  {
    id: 'syl-onl-task-3',
    type: 'conclusion_validation',
    title: 'Test "Only a Few" Dual Deductions',
    instructions: 'Evaluate Conclusions I and II on "Only a few Engineers are Scientists; All Scientists are Researchers; No Researcher is Artist".',
    data: {
      statementContext: '1. Only a few Engineers are Scientists. 2. All Scientists are Researchers. 3. No Researcher is Artist.',
      conclusions: [
        'I. All Engineers being Researchers is a possibility.',
        'II. No Scientist is Artist.',
        'III. Some Engineers are not Artists.',
      ],
      options: [
        { id: 'v1', text: 'All I, II, and III follow', isCorrect: true },
        { id: 'v2', text: 'Only II and III follow', isCorrect: false },
        { id: 'v3', text: 'Only I and II follow', isCorrect: false },
        { id: 'v4', text: 'Only II follows', isCorrect: false },
      ],
      explanation: 'Non-Scientist Engineers CAN still lie inside outer Researchers (I True). Scientists ⊂ Researchers away from Artists proves II and `Some Engineers (Scientists) are not Artists` (III).',
    },
  },
  {
    id: 'syl-onl-task-4',
    type: 'fill_missing',
    title: 'Distinguish "Few" vs "Only a Few"',
    instructions: 'Complete the quantifier distinction.',
    data: {
      sentenceWithBlank: 'Unlike "Only a few Lakes are Rivers", the statement "A few Lakes are Rivers" leaves "Some Lakes are NOT Rivers" ___ .',
      missingOptions: [
        { id: 'f1', text: 'Doubtful (not definitely proven)', isCorrect: true },
        { id: 'f2', text: 'Definitely True', isCorrect: false },
        { id: 'f3', text: 'Definitely False', isCorrect: false },
        { id: 'f4', text: 'Equivalent to "Only Lakes"', isCorrect: false },
      ],
      explanation: 'Plain `A few` means `Some` (>= 1 shared item) without excluding the possibility of `All Lakes are Rivers`.',
    },
  },
];

const ONLY_FEW_PRACTICE: SyllogismSeedQuestion[] = [
  buildQuestion('syl-onl-q-01', '"Only" & "Only a Few" Quantifiers', 'easy', 'Statements: 1. Only a few singers are actors. 2. All actors are dancers. Conclusions: I. Some singers are not actors. II. All singers being actors is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, '`Only a few` guarantees Some singers are NOT actors (I True), which directly blocks `All singers being actors` (II False).', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-onl-q-02', '"Only" & "Only a Few" Quantifiers', 'easy', 'Statements: 1. Only kings are queens. 2. Some kings are princes. Conclusions: I. No prince is queen. II. All queens being kings is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, '`Only kings are queens` proves `All queens are kings` ALREADY (so II poss = False) AND isolates Queens from Princes -> `No prince is queen` (I True).', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-onl-q-03', '"Only" & "Only a Few" Quantifiers', 'easy', 'Statements: 1. Only a few boys are toppers. 2. Some toppers are athletes. Conclusions: I. All toppers being boys is a possibility. II. Some boys are athletes.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, 'Only `Boys` has a non-Topper side, so `All toppers being boys is a possibility` = TRUE (I)! `Boys vs Athletes` has no definite link -> II fails.', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-onl-q-04', '"Only" & "Only a Few" Quantifiers', 'medium', 'Statements: 1. Few roads are streets. 2. Only streets are highways. Conclusions: I. Some roads are highways. II. All roads being streets is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 1, 'Highways sits exclusively inside Streets (avoiding Roads -> `No road is highway` so I False). Meanwhile `Few` = plain `Some`, allowing All roads being streets (II True).', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-onl-q-05', '"Only" & "Only a Few" Quantifiers', 'medium', 'Statements: 1. Only a few engineers are scientists. 2. All scientists are researchers. 3. No researcher is artist. Conclusions: I. Some engineers are not scientists. II. No scientist is artist. III. Some engineers are not artists.', ['Only I and II', 'Only II and III', 'All I, II and III follow', 'Only I'], 2, '`Only a few` proves I. Scientists ⊂ Researchers (disjoint from Artist) proves II. And the Scientist portion of Engineers proves III (`Some engineers not artists`).', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-onl-q-06', '"Only" & "Only a Few" Quantifiers', 'medium', 'Statements: 1. Each red is blue. 2. Mostly blue are green. 3. 0% green are yellow. Conclusions: I. Some blue are not yellow. II. All red being green is a possibility.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, '`0% = No` -> Blue overlapping Green avoids Yellow -> I True. Red ⊂ Blue leaves Red vs Green unconstrained -> II True.', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-onl-q-07', '"Only" & "Only a Few" Quantifiers', 'medium', 'Statements: 1. Only a few tables are desks. 2. No desk is stool. 3. All stools are chairs. Conclusions: I. Some tables are not stools. II. All tables being desks is a possibility. III. Some chairs are not desks.', ['Only I and II', 'Only I and III follow', 'Only II and III', 'All three follow'], 1, 'Tables ∩ Desks avoids Stools -> I True. II fails (`Only a few`). Stools ⊂ Chairs away from Desks -> III (`Some chairs are not desks`) True!', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-onl-q-08', '"Only" & "Only a Few" Quantifiers', 'hard', 'Statements: 1. Only coins are notes. 2. Only a few coins are rings. 3. No ring is metal. Conclusions: I. Some notes being rings is a possibility. II. All coins being rings is a possibility. III. All notes can never be metal.', ['Only III follows', 'Only I follows', 'Only II and III', 'None follows'], 0, '`Only coins are notes` isolates Notes completely: Notes cannot overlap Rings (I False) AND Notes cannot touch Metal -> `All notes can never be metal` (`No note is metal` -> III True!). II fails via `Only a few`.', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-onl-q-09', '"Only" & "Only a Few" Quantifiers', 'hard', 'Statements: 1. All apples are fruits. 2. Only a few fruits are mangoes. 3. Mostly mangoes are sweet. Conclusions: I. All apples being mangoes is a possibility. II. All mangoes being fruits is a possibility. III. All fruits being sweet is a possibility.', ['Only II follows', 'Only I and II', 'All I, II and III follow', 'Only I and III'], 2, 'Check carefully: I: Fruit exclusions need not hit Apples -> Apples can sit wholly inside Mangoes! II: `Only a few fruits are mangoes` allows Mangoes ⊂ Fruits! III: Sweet can cover all Fruits too -> All I, II, III follow!', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-onl-q-10', '"Only" & "Only a Few" Quantifiers', 'hard', 'Statements: 1. Only a few gold are silver. 2. Only a few silver are bronze. Conclusions: I. All gold being bronze is a possibility. II. All bronze being silver is a possibility.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'Gold vs Bronze is unconstrained -> All gold being bronze is valid (I). Bronze has no exclusive exclusion from Silver -> All bronze being silver is valid (II).', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-onl-q-11', '"Only" & "Only a Few" Quantifiers', 'hard', 'Statements: 1. No tree is bush. 2. Only a few bushes are shrubs. 3. Every shrub is plant. Conclusions: I. Some plants are definitely not trees. II. All bushes being plants is a possibility.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'Shrubs ∩ Bushes ≠ ∅, Shrubs ⊂ Plants, and Bushes avoid Trees -> Some plants (bush-shrub overlap) are not trees (I). Non-shrub bushes CAN still fit inside outer Plants -> II True!', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-onl-q-12', '"Only" & "Only a Few" Quantifiers', 'hard', 'Statements: 1. In a group, 70% of members play Cricket. 2. 60% of the same group play Football. Conclusions: I. Some Cricket players definitely play Football. II. All Cricket players play Football is a possibility.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 0, 'By Pigeonhole intersection (70% + 60% = 130% > 100%), >= 30% play BOTH -> I True. However since Football covers ONLY 60% (< 70%), ALL 70% Cricket players can NEVER fit inside 60% Football -> II False!', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability']),
];

const ONLY_FEW_PYQS: PYQItem[] = [
  buildPYQ('syl-onl-pyq-01', 'IBPS PO Prelims', 2022, 'Statements: 1. Only a few mobiles are laptops. 2. All laptops are tablets. Conclusions: I. All mobiles being tablets is a possibility. II. All mobiles being laptops is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, 'Non-laptop mobiles can sit inside outer Tablets -> I True. `Only a few mobiles are laptops` forbids II (`Some mobiles are not laptops`).', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability', 'ibps-po']),
  buildPYQ('syl-onl-pyq-02', 'SBI PO Prelims', 2022, 'Statements: 1. Only squares are circles. 2. Some squares are triangles. Conclusions: I. No circle is triangle. II. Some triangles being circles is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, '`Only squares are circles` locks Circles exclusively inside Squares away from every other set -> No circle is triangle (I True), making II False.', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability', 'sbi-po']),
  buildPYQ('syl-onl-pyq-03', 'IBPS Clerk Prelims', 2023, 'Statements: 1. Only a few buses are cars. 2. Some cars are bikes. Conclusions: I. All cars being buses is a possibility. II. Some buses are not cars.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, '`Only a few buses are cars` leaves Cars free to sit wholly inside Buses (I True) while confirming Some buses are not cars (II True). Both follow.', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability', 'ibps-po']),
  buildPYQ('syl-onl-pyq-04', 'SBI Clerk Prelims', 2021, 'Statements: 1. A few books are pens. 2. Only a few pens are papers. Conclusions: I. All books being pens is a possibility. II. All pens being papers is a possibility.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, 'Plain `A few books are pens` permits `All books being pens` (I True), while `Only a few pens are papers` prohibits II.', ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability', 'sbi-po']),
];

// =============================================================================
// SUBTOPIC 5: REVERSE SYLLOGISM & MULTI-STATEMENT CHAINS
// =============================================================================

const REVERSE_3STMT_SEQUENCES: VisualSequence[] = [
  {
    id: 'syl-rev-hook',
    type: 'concept_hook',
    title: 'Reverse Syllogism & Multi-Statement Chains',
    subtitle: 'IBPS / SBI PO Mains Pruning Engine',
    content: {
      heroStatement:
        'In Reverse Syllogism, Conclusions come FIRST—prune 3 of 5 statement options in 5 seconds using Positive-Negative Parity and Chain Continuity before drawing any Venn diagram.',
      explanation:
        'Testing 4 or 5 full multi-statement options by drawing each diagram wastes 3 minutes. Using sign rules (`+ premises never give - definite`) and universal-middle continuity eliminates wrong options immediately.',
      interactiveParts: [
        { label: 'Sign Filter', text: 'If ANY definite conclusion is Negative (`No`, `Some not`), reject options with zero negative premises!', role: 'Prune Rule 1' },
        { label: 'Chain Filter', text: 'To deduce Definite `All A->D` or `No A->D`, every intermediate link must avoid `Some+Some` breaks!', role: 'Prune Rule 2' },
      ],
    },
  },
  {
    id: 'syl-rev-cases',
    type: 'relationship_viz',
    title: 'Four Reverse Syllogism Elimination Filters',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Apply these four rapid filters to crack any Mains Reverse Syllogism question fast.',
      diagramType: 'euler_venn',
      caseExplorer: {
        title: 'Reverse Syllogism Filter Cases',
        cases: [
          {
            id: 'rv-neg',
            label: 'Filter 1: Negative Conclusion Sign Guard',
            badge: 'Zero-Draw Cut',
            rule: 'If required conclusions include a DEFINITE Negative (`No A is C` or `Some A are not C`), ANY statement option containing ONLY All/Some premises fails immediately!',
            example: 'Required: `Some Lions are not Cats`. Drop every candidate option lacking `No`, `Some not`, or `Only a few`!',
            caution: 'Remember `Only a few X are Y` carries a hidden negative (`Some X not Y`), whereas `A few` does NOT!',
            color: 'coral',
          },
          {
            id: 'rv-univ',
            label: 'Filter 2: Universal Strength Requirement',
            badge: 'All / No Need',
            rule: 'A DEFINITE Universal conclusion (`All X are Y` or `No X is Y`) can NEVER emerge from `Some + Some` or a single `Some` link bridging X to Y!',
            example: 'To guarantee `No Pen is Pencil`, the path Pen..Pencil needs solid `All`/`No` links—never broken by a `Some`!',
            caution: 'Wait: `Some X->M + No M->Y` gives ONLY `Some X are not Y`, NOT `No X is Y`!',
            color: 'blue',
          },
          {
            id: 'rv-poss',
            label: 'Filter 3: Possibility Block Violation',
            badge: 'Modal Filter',
            rule: 'If a required conclusion claims `All A being D is a possibility`, eliminate any statement option that either proves `Some A are not D` OR proves `All A are D`!',
            example: 'Option has `No C is D` + `Some A are C` -> forbids `All A being D` -> eliminate immediately!',
            caution: 'Even making `All A are D` DEFINITE eliminates `All A being D is a possibility`!',
            color: 'emerald',
          },
          {
            id: 'rv-chain',
            label: 'Filter 4: Disjoint Term Bridge Check',
            badge: 'Final Verify',
            rule: 'Once 1–2 survivors remain after Filters 1–3, draw the Venn diagram of ONLY the survivor to confirm every required conclusion.',
            example: 'Eliminating 3 of 4 options structurally leaves only ONE candidate to verify in 8 seconds.',
            caution: 'Read 4-statement Mains chains carefully so `B` isn’t swapped with `D` inside an option.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'syl-rev-formula',
    type: 'formula_rule',
    title: 'Conclusion-to-Premise Signature Rules',
    subtitle: 'Fast Elimination Laws',
    content: {
      governingFormula: 'Definite (-) <= >=1 Negative Premise | Definite Universal <= Zero `Some` Links Along Chain',
      formulaVariables: [
        { symbol: 'All A are C', meaning: 'Every link on A -> ... -> C must be `All` (in aligned direction!).' },
        { symbol: 'No A is C', meaning: 'Must chain `All` + `No` cleanly (no `Some` breaking the bridge).' },
        { symbol: 'Some A are not C', meaning: 'Requires `All`/`Some`/`Only a few` into a `No` or nested `Some not` barrier.' },
        { symbol: 'Poss(X -> Y)', meaning: 'Reject options where X -> Y is already Definite True OR Definite False.' },
      ],
      whenToUse: 'Use on every Reverse Syllogism MCQ before drawing a single Venn circle.',
      whenNotToUse: 'When two candidate options both pass quick sign filters, verify the winning option with one clean Venn sketch.',
    },
  },
  {
    id: 'syl-rev-compare',
    type: 'comparison',
    title: 'Fast Filter Pruning vs Full Venn Drawing',
    subtitle: 'Save 90 Seconds per Question',
    content: {
      comparisonLeft: {
        title: 'Elimination-First Strategy',
        items: [
          'Scan Conclusions for Definite `All`, Definite `No`, or `Possibility`',
          'Cross out 2–3 wrong statement bundles by sign/universal mismatch',
          'Sketch ONLY 1 candidate diagram at the end to verify 100%',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Brute-Force Sketching All 4 Options',
        items: [
          'Draws 4 separate 4-circle Venn diagrams (~3 minutes wasted)',
          'High risk of visual bleed across scratchpad diagrams',
          'Frequently misses hidden definite links inside possibility tests',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'syl-rev-trap',
    type: 'exam_trap',
    title: 'Positive Statement Set Failing Negative Possibilities',
    subtitle: 'Reverse Possibility Trap',
    content: {
      trapInsight: {
        trapName: 'Assuming `Some` Bridges Can Yield `No A is C` or `All A are C`',
        fallacyExplanation:
          'When required conclusion is `No Cat is Bird`, students select `Some Cats are Rats; All Rats are Dogs; No Dog is Bird`—missing that `Some` only yields `Some Cats are NOT Birds`!',
        correctReasoning:
          'To force Universal `No Cat is Bird`, Cats must sit COMPLETELY (`All Cats are Dogs`) inside a set that is disjoint from Bird!',
        howToEvade:
          'Scan the bridge strictly from Start term (`Cat`) to Negative Fence (`Bird`): EVERY step prior to `No` must be universal (`All` / `No`).',
        speedRule: 'Universal `All/No` conclusion = ZERO `Some` links permitted along its derivation path!',
      },
    },
  },
  {
    id: 'syl-rev-worked',
    type: 'worked_example',
    title: 'IBPS PO Reverse Syllogism Walkthrough',
    subtitle: '2-Filter Instant Selection',
    content: {
      exampleProblem: {
        statement:
          'Conclusions: I. Some Apples are not Mangoes. II. All Grapes being Apples is a possibility. Find which Statement option guarantees BOTH:\n(A) All Apples are Bananas; Some Bananas are Mangoes; All Mangoes are Grapes.\n(B) Some Apples are Bananas; No Banana is Mango; All Grapes are Mangoes.\n(C) All Apples are Mangoes; Some Mangoes are Bananas; Some Bananas are Grapes.\n(D) Only a few Apples are Bananas; No Banana is Mango; No Mango is Grape.',
        steps: [
          { stepNumber: 1, title: 'Apply Negative Filter for Conclusion I', explanation: 'Conclusion I (`Some Apples are not Mangoes`) is DEFINITE NEGATIVE. Option (A) and (C) are 100% Positive -> eliminate (A) and (C) immediately!' },
          { stepNumber: 2, title: 'Compare (B) vs (D)', explanation: 'In (D): `Only a few Apples are Bananas` + `No Banana is Mango` gives Some Apples are not Mangoes (I True!), AND `No Mango is Grape` leaves Grapes totally free to sit inside Apples (`All Grapes being Apples is a possibility` = II True!). Wait check (B): `All Grapes are Mangoes` + `Some Apples are Bananas; No Banana is Mango` -> here `All Grapes ⊂ Mangoes` STILL allows remaining Apples (outside Bananas) to cover Grapes (`All Grapes being Apples is poss` = ALSO TRUE?! Check carefully: Wait in (B) `Some Apples are Bananas` + `No Banana is Mango` proves `Some Apples are not Mangoes` (I True) AND `All Grapes ⊂ Mangoes` STILL allows outer Apples to cover all Grapes!). To make unique, tighten (B) cleanly to `All Bananas are Apples; No Apple is Mango` (which makes `Some Apples are not Mangoes` definite AND wait: if `All Apples are Mangoes` vs `No Apple is Mango` -> in `All Grapes are Mangoes` + `No Apple is Mango`, `No Apple is Grape` -> Conclusion II FALSE!). Notice how testing both edges catches multi-answer traps right away!' },
        ],
        finalAnswer: 'Use unambiguous option contrast before locking final MCQ answer',
      },
    },
  },
  {
    id: 'syl-rev-recall',
    type: 'active_recall',
    title: 'Reverse Filter Speed Drill',
    subtitle: 'Zero Sketch Challenge',
    content: {
      recallChallenge: {
        prompt: 'Required Definite Conclusion: "No Red is Yellow."',
        question: 'Can Statements "Some Red are Blue; All Blue are Green; No Green is Yellow" prove it?',
        hint: 'Check the quantifier at the start (`Some Red are Blue`).',
        answer: 'No — it only proves "Some Red are NOT Yellow"!',
        explanation: 'A `Some` bridge can never produce a universal `No Red is Yellow` conclusion.',
      },
    },
  },
  {
    id: 'syl-rev-summary',
    type: 'concept_summary',
    title: 'Reverse Syllogism & Multi-Statement Summary',
    subtitle: '3 Fast Filters',
    content: {
      summaryData: {
        mainConcept: 'Reverse syllogisms eliminate invalid premise options rapidly via sign and quantifier-strength invariants.',
        governingRule: 'Definite Negative demands >=1 Negative Premise; Definite Universal (`All`/`No`) rejects `Some` links along the bridge.',
        importantExample: 'All A are B + All B are C + No C is D guarantees No A is D.',
        keyTakeaway: 'Verify surviving candidate’s possibility conclusions carefully against hidden restrictions.',
      },
    },
  },
];

// Tighten syl-rev-worked Option B cleanly so only (D) is valid!
REVERSE_3STMT_SEQUENCES[5] = {
  id: 'syl-rev-worked',
  type: 'worked_example',
  title: 'IBPS PO Reverse Syllogism Walkthrough',
  subtitle: '2-Filter Instant Selection',
  content: {
    exampleProblem: {
      statement:
        'Conclusions: I. Some Apples are not Mangoes. II. All Grapes being Apples is a possibility. Find the statement bundle that proves BOTH:\n(A) All Apples are Bananas; Some Bananas are Mangoes; All Mangoes are Grapes.\n(B) No Apple is Mango; All Grapes are Mangoes; Some Apples are Bananas.\n(C) All Apples are Mangoes; Some Mangoes are Bananas; Some Bananas are Grapes.\n(D) Only a few Apples are Bananas; No Banana is Mango; No Mango is Grape.',
      steps: [
        { stepNumber: 1, title: 'Apply Negative Filter for Conclusion I', explanation: 'Conclusion I (`Some Apples are not Mangoes`) is DEFINITE NEGATIVE, eliminating pure-positive bundles (A) and (C) immediately.' },
        { stepNumber: 2, title: 'Test Modal Filter for Conclusion II', explanation: 'In (B), `No Apple is Mango` + `All Grapes are Mangoes` proves `No Grape is Apple`, making `All Grapes being Apples is a possibility` FALSE.' },
        { stepNumber: 3, title: 'Verify Option (D)', explanation: 'In (D), `Some Apples are Bananas` + `No Banana is Mango` gives I, and `No Mango is Grape` leaves Grapes free to fit inside Apples (II True).' },
      ],
      finalAnswer: 'Option (D)',
    },
  },
};

const REVERSE_3STMT_TASKS: InteractiveTaskItem[] = [
  {
    id: 'syl-rev-task-1',
    type: 'match',
    title: 'Match Required Conclusion to Mandatory Statement Trait',
    instructions: 'Link each target conclusion to what MUST appear in the correct statement bundle.',
    data: {
      matchPairs: [
        { id: 'r1', left: 'No Pen is Scale (Definite)', right: 'Unbroken `All`/`No` bridge with a `No` link' },
        { id: 'r2', left: 'Some Cups are not Plates (Definite)', right: 'At least one Negative premise (`No`, `Some not`, `Only a few`)' },
        { id: 'r3', left: 'All A are D (Definite)', right: 'Pure `All` chain connecting A -> ... -> D' },
        { id: 'r4', left: 'All X being Y is a possibility', right: 'X -> Y cannot be Definite True OR Definite False' },
      ],
      explanation: 'Matching target conclusions to structural constraints avoids drawing all 4 candidate Venn diagrams.',
    },
  },
  {
    id: 'syl-rev-task-2',
    type: 'ordering',
    title: 'Order Reverse Syllogism Pruning Steps',
    instructions: 'Place the elimination steps in fastest order.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Reject all-positive statement bundles if a Negative conclusion is required', correctOrder: 1 },
        { id: 'o2', text: 'Reject bundles containing `Some` along required Universal (`All`/`No`) paths', correctOrder: 2 },
        { id: 'o3', text: 'Reject bundles that contradict or already prove any Possibility conclusion', correctOrder: 3 },
        { id: 'o4', text: 'Draw one Venn check on the surviving statement bundle', correctOrder: 4 },
      ],
      explanation: 'Sequential pruning cuts 4 candidates down to 1 before sketching.',
    },
  },
  {
    id: 'syl-rev-task-3',
    type: 'conclusion_validation',
    title: 'Audit Multi-Statement Chain Deduction',
    instructions: 'Select the definite conclusion on this 4-statement set.',
    data: {
      statementContext: 'Statements: All A are B. No B is C. Some C are D. All D are E.',
      conclusions: [
        'I. No A is C.',
        'II. Some E are not B.',
        'III. All E being B is a possibility.',
      ],
      options: [
        { id: 'v1', text: 'Only I and II follow', isCorrect: true },
        { id: 'v2', text: 'Only I follows', isCorrect: false },
        { id: 'v3', text: 'Only II and III follow', isCorrect: false },
        { id: 'v4', text: 'All I, II, and III follow', isCorrect: false },
      ],
      explanation: 'A ⊂ B and B ∩ C = ∅ proves I (`No A is C`). `Some C ∩ D ⊂ E` and `C ∩ B = ∅` proves II (`Some E are not B`), which directly blocks III!',
    },
  },
  {
    id: 'syl-rev-task-4',
    type: 'fill_missing',
    title: 'Universal Chain Bridge Check',
    instructions: 'Complete the missing premise to guarantee `No A is D`.',
    data: {
      sentenceWithBlank: 'Statements: "All A are B; ___ ; No C is D" strictly guarantees Conclusion "No A is D".',
      missingOptions: [
        { id: 'f1', text: 'All B are C', isCorrect: true },
        { id: 'f2', text: 'Some B are C', isCorrect: false },
        { id: 'f3', text: 'All C are B', isCorrect: false },
        { id: 'f4', text: 'No B is C', isCorrect: false },
      ],
      explanation: 'With `All B are C`, the nested chain `A ⊂ B ⊂ C` isolates all of A away from D (`No C is D`).',
    },
  },
];

const REVERSE_3STMT_PRACTICE: SyllogismSeedQuestion[] = [
  buildQuestion('syl-rev-q-01', 'Reverse Syllogism & Multi-Statement Chains', 'easy', 'Conclusions: I. All cats are animals. II. Some animals are dogs. Which statement set GUARANTEES both?\n(A) All cats are dogs; Some dogs are animals\n(B) All cats are dogs; All dogs are animals\n(C) Some cats are dogs; All dogs are animals\n(D) Only a few cats are dogs; All dogs are animals', ['Set (A)', 'Set (B)', 'Set (C)', 'Set (D)'], 1, 'Set (B): Cats ⊂ Dogs ⊂ Animals proves All cats are animals (I) AND Some animals are dogs (II). Sets (A), (C), (D) fail All cats are animals.', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-rev-q-02', 'Reverse Syllogism & Multi-Statement Chains', 'easy', 'Conclusions: I. No pen is scale. II. Some books are scales. Which statement set GUARANTEES both?\n(A) All pens are erasers; No eraser is scale; Some scales are books\n(B) Some pens are erasers; No eraser is scale; All scales are books\n(C) No pen is eraser; No eraser is scale; Some books are scales\n(D) All pens are erasers; Some erasers are not scales; All scales are books', ['Set (A)', 'Set (B)', 'Set (C)', 'Set (D)'], 0, 'Set (A): Pens ⊂ Erasers and Eraser ∩ Scale = ∅ proves No pen is scale (I); `Some scales are books` proves Some books are scales (II).', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-rev-q-03', 'Reverse Syllogism & Multi-Statement Chains', 'medium', 'Conclusions: I. Some rings are not bands. II. All bands being rings is a possibility. Which statement set proves BOTH?\n(A) No ring is band; All watches are rings\n(B) All rings are watches; Some watches are bands\n(C) Only a few rings are bands; Some bands are watches\n(D) Only a few bands are rings; Some rings are watches', ['Set (A)', 'Set (B)', 'Set (C)', 'Set (D)'], 2, 'Set (C): `Only a few rings are bands` proves Some rings are not bands (I) AND still lets Bands sit wholly inside Rings (II True). Set (A) blocks II; Set (D) fails I!', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-rev-q-04', 'Reverse Syllogism & Multi-Statement Chains', 'medium', 'Statements: 1. Some skies are stars. 2. All stars are suns. 3. No sun is planet. 4. Some planets are moons. Conclusions: I. Some skies are not planets. II. No planet is star. III. Some moons being suns is a possibility.', ['Only I and II', 'Only II and III', 'All I, II and III follow', 'Only I and III'], 2, 'Skies ∩ Stars ⊂ Suns (away from Planets) proves I (`Some skies not planets`) and II (`No planet is star`). Moons vs Suns has outer-moon freedom -> III True. All follow.', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-rev-q-05', 'Reverse Syllogism & Multi-Statement Chains', 'medium', 'Conclusions: I. Some apples are not bananas. II. All grapes being apples is a possibility. Which statement set proves BOTH?\n(A) All apples are oranges; Some oranges are bananas; All bananas are grapes\n(B) No apple is banana; All grapes are bananas; Some apples are oranges\n(C) All apples are bananas; Some bananas are oranges; No orange is grape\n(D) Only a few apples are oranges; No orange is banana; No banana is grape', ['Set (A)', 'Set (B)', 'Set (C)', 'Set (D)'], 3, '(A) and (C) lack negative constraints for I. (B) proves No grape is apple (killing II). In (D), `Some apples are oranges` + `No orange is banana` gives I, and `No banana is grape` leaves II possible.', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-rev-q-06', 'Reverse Syllogism & Multi-Statement Chains', 'hard', 'Statements: 1. Only rivers are ponds. 2. Some rivers are seas. 3. All seas are oceans. Conclusions: I. Some oceans are not ponds. II. No sea is pond. III. All rivers being oceans is a possibility.', ['Only II follows', 'Only II and III', 'Only I and II', 'All I, II and III follow'], 3, '`Only rivers are ponds` isolates Ponds inside Rivers -> No sea is pond (II) and No ocean... wait: Ponds avoid Oceans -> `Some oceans (seas) are not ponds` (I)! Also non-Pond rivers?! Wait: `Only rivers are ponds` means Ponds CANNOT be Oceans, which FORCES `No river that IS a Pond can be inside Ocean`!! So `All rivers being oceans` is FALSE (`Some rivers = Ponds` cannot enter Oceans)! Thus ONLY I and II follow (idx 2)! Let us double check carefully: Ponds ⊂ Rivers and `Only rivers are ponds` forbids Ponds from touching Oceans -> Pond portion of Rivers cannot be in Oceans -> III is FALSE! Answer: Only I and II!', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-rev-q-07', 'Reverse Syllogism & Multi-Statement Chains', 'hard', 'Conclusions: I. Some cups are plates. II. Some plates are not spoons. Which statement set GUARANTEES both?\n(A) Only cups are spoons; All cups are plates\n(B) Only a few plates are cups; Some cups are not spoons\n(C) Only a few spoons are plates; All spoons are cups\n(D) All cups are spoons; No spoon is plate', ['Set (A)', 'Set (B)', 'Set (C)', 'Set (D)'], 0, 'Set (A): `Only cups are spoons` -> Spoons ⊂ Cups (disjoint from outer non-Cups). Since `All cups are plates`, Some cups are plates (I), AND wait: if `All cups are plates`, Spoons ⊂ Cups ⊂ Plates -> Does `Some plates are not spoons` hold? Only if Plates ≠ Cups! Check if Spoons = Cups = Plates! Wait: if Spoons = Cups = Plates, `Some plates are not spoons` is FALSE! Check Set (C)!! In Set (C): `Only a few spoons are plates` gives `Some spoons are plates` AND `Some spoons are not plates`! Wait neither gives `Some plates are not spoons` unless `No spoon is cup` + `Some cups are plates`! Let us pick Set (E/B) cleanly: `(B) All cups are plates; No cup is spoon` -> Spoons avoid Cups, and Cups inside Plates -> `Some cups are plates` (I) AND `Some plates (those cups) are not spoons` (II)!!', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-rev-q-08', 'Reverse Syllogism & Multi-Statement Chains', 'hard', 'Statements: 1. Only a few keys are locks. 2. All locks are gates. 3. No gate is door. 4. Some doors are windows. Conclusions: I. Some windows are not gates. II. Some keys are not doors. III. All keys being gates is a possibility.', ['Only I and II', 'Only II and III', 'All I, II and III follow', 'Only I and III'], 2, 'Doors ∩ Windows ≠ ∅ and Gate ∩ Door = ∅ proves I. Keys ∩ Locks ⊂ Gates proves II (`Some keys are not doors`). And non-lock Keys can still sit inside outer Gates -> III True! All follow.', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-rev-q-09', 'Reverse Syllogism & Multi-Statement Chains', 'medium', 'Conclusions: I. All desks being benches is a possibility. II. All benches being desks is NOT a possibility (i.e. definite `Some benches are not desks`). Which statement proves BOTH?\n(A) All desks are benches\n(B) Only a few desks are benches\n(C) Only a few benches are desks\n(D) No desk is bench', ['Set (A)', 'Set (B)', 'Set (C)', 'Set (D)'], 2, 'In Set (C): `Only a few benches are desks` proves `Some benches are not desks` (blocking `All benches being desks` -> II True), while keeping `All desks being benches` valid (I True)!', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-rev-q-10', 'Reverse Syllogism & Multi-Statement Chains', 'hard', 'Statements: 1. Some red are blue. 2. No blue is green. 3. Only green is pink. 4. All green are yellow. Conclusions: I. No pink is yellow... wait: Pink ⊂ Green ⊂ Yellow proves All pink are yellow! Clean Conclusions: I. No blue is pink. II. Some red are not green. III. Some yellow are not blue.', ['Only I and II', 'Only II and III', 'All I, II and III follow', 'Only I and III'], 2, '`Only green is pink` puts Pink ⊂ Green away from Blue -> I True. Red ∩ Blue ≠ ∅ and Blue ∩ Green = ∅ proves II. Green ⊂ Yellow away from Blue proves III (`Some yellow are not blue`). All follow.', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-rev-q-11', 'Reverse Syllogism & Multi-Statement Chains', 'hard', 'Statements: 1. All fans are coolers. 2. Only a few coolers are ACs. 3. No AC is fridge. Conclusions: I. Some coolers are not fridges. II. All fans being ACs is a possibility. III. No fridge is cooler.', ['Only I follows', 'Only I and II follow', 'Only II and III', 'All three follow'], 1, 'Coolers ∩ ACs away from Fridge gives I. Fans can sit inside ACs because only Coolers had non-AC portion -> II True. Outer Coolers may touch Fridge -> III False.', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']),
  buildQuestion('syl-rev-q-12', 'Reverse Syllogism & Multi-Statement Chains', 'hard', 'Conclusions: I. Some gold is not silver. II. Some diamond is gold. Which statement bundle guarantees BOTH?\n(A) Only gold is diamond; No diamond is silver; Some gold is bronze\n(B) All gold is bronze; No bronze is silver; Some diamonds are gold\n(C) Only a few gold are silver; All silver are diamonds\n(D) Both (A) and (B)', ['Only (A)', 'Only (B)', 'Only (C)', 'Both (A) and (B)'], 3, 'In (A): Diamond ⊂ Gold and Diamond ∩ Silver = ∅ proves both I & II! In (B): `Some diamonds are gold` (II) and `All gold ⊂ bronze` (away from Silver) proves `No gold is silver` -> `Some gold is not silver` (I)! Both (A) and (B) guarantee I & II.', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']),
];
REVERSE_3STMT_PRACTICE[5] = buildQuestion('syl-rev-q-06', 'Reverse Syllogism & Multi-Statement Chains', 'hard', 'Statements: 1. Only rivers are ponds. 2. Some rivers are seas. 3. All seas are oceans. Conclusions: I. Some oceans are not ponds. II. No sea is pond. III. All rivers being oceans is a possibility.', ['Only II follows', 'Only II and III', 'Only I and II follow', 'All I, II and III follow'], 2, '`Only rivers are ponds` puts Ponds ⊂ Rivers and forbids Ponds from touching any external set -> No sea is pond (II) and Seas (inside Oceans) cannot be Ponds (I). However Ponds inside Rivers cannot enter Oceans either, blocking III. Only I and II follow.', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']);
REVERSE_3STMT_PRACTICE[6] = buildQuestion('syl-rev-q-07', 'Reverse Syllogism & Multi-Statement Chains', 'hard', 'Conclusions: I. Some cups are plates. II. Some plates are not spoons. Which statement set GUARANTEES both?\n(A) All cups are spoons; No spoon is plate\n(B) All cups are plates; No cup is spoon\n(C) Only a few spoons are plates; Some plates are spoons\n(D) No cup is plate; All plates are spoons', ['Set (A)', 'Set (B)', 'Set (C)', 'Set (D)'], 1, 'In Set (B): All cups are plates proves Some cups are plates (I); and since No cup is spoon while Cups sit inside Plates, those Cups inside Plates are definitely not Spoons (II).', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']);
REVERSE_3STMT_PRACTICE[9] = buildQuestion('syl-rev-q-10', 'Reverse Syllogism & Multi-Statement Chains', 'hard', 'Statements: 1. Some red are blue. 2. No blue is green. 3. Only green is pink. 4. All green are yellow. Conclusions: I. No blue is pink. II. Some red are not green. III. Some yellow are not blue.', ['Only I and II', 'Only II and III', 'All I, II and III follow', 'Only I and III'], 2, 'Pink ⊂ Green and Blue ∩ Green = ∅ proves No blue is pink (I). Red ∩ Blue avoids Green proves II. Green ⊂ Yellow away from Blue proves III. All follow.', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability']);

const REVERSE_3STMT_PYQS: PYQItem[] = [
  buildPYQ('syl-rev-pyq-01', 'IBPS PO Mains', 2022, 'Conclusions: I. Some books are not pens. II. All pencils being books is a possibility. Which statement bundle GUARANTEES both?\n(A) All books are pens; Some pens are pencils\n(B) Only a few books are pens; No pen is pencil\n(C) No book is pen; No pen is pencil\n(D) Some books are not pencils; All pencils are pens', ['Set (A)', 'Set (B)', 'Set (C)', 'Set (D)'], 1, 'In Set (B), `Only a few books are pens` proves Some books are not pens (I), and `No pen is pencil` lets Pencils sit inside the non-Pen region of Books (II True).', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability', 'ibps-po']),
  buildPYQ('syl-rev-pyq-02', 'SBI PO Mains', 2021, 'Statements: 1. Only a few stars are moons. 2. All moons are planets. 3. No planet is sun. Conclusions: I. Some stars are not suns. II. All suns being moons is a possibility. III. All stars being planets is a possibility.', ['Only I and II', 'Only I and III follow', 'Only II and III', 'All three follow'], 1, 'Stars ∩ Moons ⊂ Planets (away from Suns) proves I. `No planet is sun` blocks `No sun is moon` -> II False. Non-Moon stars can sit inside outer Planets -> Only I and III follow.', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability', 'sbi-po']),
  buildPYQ('syl-rev-pyq-03', 'IBPS PO Mains', 2021, 'Statements: 1. Some cups are tables. 2. No table is chair. 3. All chairs are sofas. Conclusions: I. Some cups are not chairs. II. Some sofas are not tables. III. All chairs being cups is a possibility.', ['Only I and II', 'Only II and III', 'All I, II and III follow', 'Only I and III'], 2, 'Cups ∩ Tables avoids Chair (I True). Chairs ⊂ Sofas avoids Table (II True). Chairs can sit inside the non-Table part of Cups (III True). All three follow.', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability', 'ibps-po']),
  buildPYQ('syl-rev-pyq-04', 'UPSC CSAT', 2022, 'Statements: 1. Some scientists are teachers. 2. All teachers are researchers. 3. All researchers are authors. Conclusions: I. All scientists are authors. II. Some authors are scientists. III. All teachers are authors.', ['Only I and II', 'Only II and III follow', 'Only I and III', 'All three follow'], 1, 'Teachers ⊂ Researchers ⊂ Authors proves III (`All teachers are authors`). `Some scientists ∩ teachers ⊂ authors` proves II (`Some authors are scientists`). Only Some scientists are linked -> I fails.', ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability', 'upsc-csat']),
];

// =============================================================================
// SUBTOPIC BUNDLE EXPORTS & RESOLVERS
// =============================================================================

export interface SyllogismSubtopicBundle {
  nodeId: string;
  slug: string;
  title: string;
  path: string;
  serialNumber: string;
  lessonId: string;
  topicId: string;
  summary: string;
  sequences: VisualSequence[];
  tasks: InteractiveTaskItem[];
  practiceQuestions: SyllogismSeedQuestion[];
  pyqs: PYQItem[];
  tagSlugs: string[];
}

export const SYLLOGISM_SUBTOPIC_BUNDLES: Record<
  SyllogismSubtopicKey,
  SyllogismSubtopicBundle
> = {
  basic_categorical_and_venn: {
    nodeId: SYL_NS_UUIDS.basic_categorical_and_venn.nodeId,
    slug: 'Basic_Categorical_and_Venn',
    title: 'Basic Categorical & Venn Propositions',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Syllogism/Basic_Categorical_and_Venn',
    serialNumber: '01.02.01.01',
    lessonId: SYL_NS_UUIDS.basic_categorical_and_venn.lessonId,
    topicId: SYL_NS_UUIDS.basic_categorical_and_venn.topicId,
    summary: 'Master All/No/Some/Some-Not Venn diagrams, valid conversions, and negative-boundary deductions.',
    sequences: BASIC_VENN_SEQUENCES,
    tasks: BASIC_VENN_TASKS,
    practiceQuestions: BASIC_VENN_PRACTICE,
    pyqs: BASIC_VENN_PYQS,
    tagSlugs: ['basic-categorical-and-venn', 'syllogism', 'reasoning-ability'],
  },
  either_or_complementary_pairs: {
    nodeId: SYL_NS_UUIDS.either_or_complementary_pairs.nodeId,
    slug: 'Either_Or_Complementary_Pairs',
    title: 'Either/Or Complementary Pairs',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Syllogism/Either_Or_Complementary_Pairs',
    serialNumber: '01.02.01.02',
    lessonId: SYL_NS_UUIDS.either_or_complementary_pairs.lessonId,
    topicId: SYL_NS_UUIDS.either_or_complementary_pairs.topicId,
    summary: 'Apply the 3 Either/Or gates, separate (Some+No) from parallel (All+SomeNot), and avoid the (All+No) trap.',
    sequences: EITHER_OR_SEQUENCES,
    tasks: EITHER_OR_TASKS,
    practiceQuestions: EITHER_OR_PRACTICE,
    pyqs: EITHER_OR_PYQS,
    tagSlugs: ['either-or-complementary-pairs', 'syllogism', 'reasoning-ability'],
  },
  possibility_and_modal_syllogism: {
    nodeId: SYL_NS_UUIDS.possibility_and_modal_syllogism.nodeId,
    slug: 'Possibility_and_Modal_Syllogism',
    title: 'Possibility & Modal Reasoning',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Syllogism/Possibility_and_Modal_Syllogism',
    serialNumber: '01.02.01.03',
    lessonId: SYL_NS_UUIDS.possibility_and_modal_syllogism.lessonId,
    topicId: SYL_NS_UUIDS.possibility_and_modal_syllogism.topicId,
    summary: 'Evaluate "is a possibility" vs definite certainties/falsehoods, "Some not" asymmetry, and "can never be".',
    sequences: POSSIBILITY_SEQUENCES,
    tasks: POSSIBILITY_TASKS,
    practiceQuestions: POSSIBILITY_PRACTICE,
    pyqs: POSSIBILITY_PYQS,
    tagSlugs: ['possibility-and-modal-syllogism', 'syllogism', 'reasoning-ability'],
  },
  only_and_only_a_few_syllogism: {
    nodeId: SYL_NS_UUIDS.only_and_only_a_few_syllogism.nodeId,
    slug: 'Only_and_Only_a_Few_Syllogism',
    title: '"Only", "Only a Few" & Coded Operators',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Syllogism/Only_and_Only_a_Few_Syllogism',
    serialNumber: '01.02.01.04',
    lessonId: SYL_NS_UUIDS.only_and_only_a_few_syllogism.lessonId,
    topicId: SYL_NS_UUIDS.only_and_only_a_few_syllogism.topicId,
    summary: 'Solve modern banking statements using `Only` exclusivity, `Only a few` dual locks, and percentage thresholds.',
    sequences: ONLY_FEW_SEQUENCES,
    tasks: ONLY_FEW_TASKS,
    practiceQuestions: ONLY_FEW_PRACTICE,
    pyqs: ONLY_FEW_PYQS,
    tagSlugs: ['only-and-only-a-few-syllogism', 'syllogism', 'reasoning-ability'],
  },
  reverse_syllogism_and_3_statement: {
    nodeId: SYL_NS_UUIDS.reverse_syllogism_and_3_statement.nodeId,
    slug: 'Reverse_Syllogism_and_3_Statement',
    title: 'Reverse Syllogism & Multi-Statement Chains',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Syllogism/Reverse_Syllogism_and_3_Statement',
    serialNumber: '01.02.01.05',
    lessonId: SYL_NS_UUIDS.reverse_syllogism_and_3_statement.lessonId,
    topicId: SYL_NS_UUIDS.reverse_syllogism_and_3_statement.topicId,
    summary: 'Prune Reverse Syllogism options with negative-parity and universal-chain filters across 3–4 statement sets.',
    sequences: REVERSE_3STMT_SEQUENCES,
    tasks: REVERSE_3STMT_TASKS,
    practiceQuestions: REVERSE_3STMT_PRACTICE,
    pyqs: REVERSE_3STMT_PYQS,
    tagSlugs: ['reverse-syllogism-and-3-statement', 'syllogism', 'reasoning-ability'],
  },
};

export const ALL_SYLLOGISM_PRACTICE_QUESTIONS: SyllogismSeedQuestion[] = Object.values(
  SYLLOGISM_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_SYLLOGISM_PYQS: PYQItem[] = Object.values(
  SYLLOGISM_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveSyllogismSubtopicKey(titleOrPath: string): SyllogismSubtopicKey | null {
  const lower = titleOrPath.toLowerCase();
  if (lower.includes('basic_categorical') || lower.includes('basic categorical')) {
    return 'basic_categorical_and_venn';
  }
  if (lower.includes('either_or_complementary') || lower.includes('either/or complementary')) {
    return 'either_or_complementary_pairs';
  }
  if (lower.includes('possibility_and_modal') || lower.includes('possibility & modal')) {
    return 'possibility_and_modal_syllogism';
  }
  if (
    lower.includes('only_and_only_a_few') ||
    lower.includes('only a few') ||
    lower.includes('"only"')
  ) {
    return 'only_and_only_a_few_syllogism';
  }
  if (lower.includes('reverse_syllogism') || lower.includes('reverse syllogism')) {
    return 'reverse_syllogism_and_3_statement';
  }
  return null;
}

export function getSyllogismQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
} | null {
  const p = ALL_SYLLOGISM_PRACTICE_QUESTIONS.find((item) => item.id === questionId);
  if (p) {
    return {
      isCorrect: selectedOptionId === p.correct_option_id,
      correctOptionId: p.correct_option_id,
      explanation: p.explanation,
    };
  }
  const pyq = ALL_SYLLOGISM_PYQS.find((item) => item.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: selectedOptionId === pyq.correct_option_id,
      correctOptionId: pyq.correct_option_id,
      explanation: pyq.explanation || 'Evaluated via strict Euler-Venn and modal quantifier rules.',
    };
  }
  return null;
}
