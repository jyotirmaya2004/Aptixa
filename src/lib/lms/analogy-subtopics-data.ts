import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';
import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import { inferTagType, formatTagName } from '@/lib/question-bank/tags';

export type AnalogySubtopicKey =
  | 'number_analogy'
  | 'alphabet_analogy'
  | 'semantic_analogy'
  | 'functional_analogy';

export interface SubtopicSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

function makeTags(slugs: string[]) {
  return slugs.map((slug) => ({
    id: `tag-${slug}`,
    name: formatTagName(slug),
    slug,
    tag_type: inferTagType(slug),
  }));
}

function buildQuestion(
  id: string,
  topicName: string,
  difficulty: 'easy' | 'medium' | 'hard',
  questionText: string,
  options: [string, string, string, string],
  correctIdx: 0 | 1 | 2 | 3,
  explanation: string,
  tagSlugs: string[]
): SubtopicSeedQuestion {
  const mapped = options.map((opt, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: opt,
    option_order: idx + 1,
  }));
  return {
    id,
    question_text: questionText,
    difficulty,
    question_type: 'single_choice',
    topic_name: topicName,
    tags: makeTags(tagSlugs),
    options: mapped,
    correct_option_id: mapped[correctIdx]!.id,
    explanation,
  };
}

function buildPYQ(
  id: string,
  examName: string,
  year: number,
  questionText: string,
  options: [string, string, string, string],
  correctIdx: 0 | 1 | 2 | 3,
  explanation: string,
  tagSlugs: string[]
): PYQItem {
  const mapped = options.map((opt, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: opt,
  }));
  return {
    id,
    exam_name: examName,
    year,
    question_text: questionText,
    options: mapped,
    correct_option_id: mapped[correctIdx]!.id,
    explanation,
    tags: makeTags([...tagSlugs, 'pyq']),
  };
}

// =============================================================================
// 1. NUMBER ANALOGY
// =============================================================================

export const NUMBER_ANALOGY_SEQUENCES: VisualSequence[] = [
  {
    id: 'num-hook',
    type: 'concept_hook',
    title: 'Number Analogy',
    subtitle: 'Numerical Patterns',
    content: {
      heroStatement: 'Number analogy tests the exact mathematical transform mapping A to B.',
      explanation: 'Check power transforms (squares/cubes) before falling back to simple addition.',
      interactiveParts: [
        { label: 'Priority 1: Cubes & Squares', text: 'n² ± n, n³ ± n, n² ± k', role: 'High Weightage' },
        { label: 'Priority 2: Multiplication & Digits', text: 'A × k ± c, digit sum / product', role: 'Exam Staple' },
      ],
    },
  },
  {
    id: 'num-all-cases',
    type: 'relationship_viz',
    title: 'All Number Analogy Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect every numerical pattern priority used in competitive exams.',
      caseExplorer: {
        title: 'All Number Analogy Cases',
        cases: [
          {
            id: 'nc-cube',
            label: 'n³ ± n / n² ± n',
            badge: 'Priority 1',
            rule: 'Cube or square the base number, then add or subtract n or constant.',
            example: '5 : 130 :: 6 : 222  (n³ + n => 6³ + 6 = 222)',
            caution: 'Always test powers before raw differences.',
            color: 'coral',
          },
          {
            id: 'nc-mult',
            label: 'Factor & Offset',
            badge: 'Priority 2',
            rule: 'Multiply by a small integer and add or subtract a fixed offset.',
            example: '12 : 38 :: 15 : 47  (A × 3 + 2)',
            caution: 'Check if multiplier links digits like 12 × (1+2).',
            color: 'blue',
          },
          {
            id: 'nc-prime',
            label: 'Prime / Consecutive',
            badge: 'Priority 3',
            rule: 'Next prime, skipped prime, or prime index shifts.',
            example: '11 : 17 :: 19 : 29  (+1 skipped prime)',
            caution: 'Verify primality cleanly (avoid assuming odd = prime).',
            color: 'emerald',
          },
          {
            id: 'nc-digit',
            label: 'Digit Operations',
            badge: 'Priority 4',
            rule: 'Sum, product, or square-sum of individual digits of A forms B.',
            example: '24 : 20 :: 35 : 34  (2² + 4² = 20; 3² + 5² = 34)',
            caution: 'Look for big number -> small number drops.',
            color: 'navy',
          },
          {
            id: 'nc-triplet',
            label: 'Set / Triplet (A, B, C)',
            badge: 'SSC Staple',
            rule: 'Combine outer numbers (A, C) via arithmetic or root to produce middle B.',
            example: '(4, 25, 1) -> (4 + 1)² = 25',
            caution: 'Operate across full numbers, not splitting digits arbitrarily.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'num-gallery',
    type: 'relationship_viz',
    title: 'Core Number Benchmarks',
    subtitle: 'Visual Equations',
    content: {
      heroStatement: 'Tap any pair to inspect its exact mathematical rule.',
      relationPairs: [
        { termA: '6', termB: '222', relation: 'n³ + n', note: '6³ + 6 = 216 + 6 = 222' },
        { termA: '9', termB: '90', relation: 'n² + n', note: '9² + 9 = 81 + 9 = 90' },
        { termA: '7', termB: '341', relation: 'n³ - 2', note: '7³ - 2 = 343 - 2 = 341' },
        { termA: '24', termB: '20', relation: 'a² + b²', note: '2² + 4² = 4 + 16 = 20' },
        { termA: '45', termB: '81', relation: '(sum)²', note: '(4 + 5)² = 9² = 81' },
        { termA: '14', termB: '98', relation: 'n² / 2', note: '14 × (14 / 2) = 98' },
      ],
    },
  },
  {
    id: 'num-formula',
    type: 'formula_rule',
    title: 'Number Priority Rule',
    subtitle: 'Solving Formula',
    content: {
      heroStatement: 'Follow strict transform priority before choosing',
      governingFormula: '\\text{Prime} \\;\\to\\; n^3 \\pm k \\;\\to\\; n^2 \\pm k \\;\\to\\; A \\times m \\pm c \\;\\to\\; \\text{Digits} \\;\\to\\; \\pm c',
      formulaVariables: [
        { symbol: 'n³ ± n', meaning: 'Test cubes first for steep jumps (e.g. 6 -> 222)' },
        { symbol: 'n² ± n', meaning: 'Test squares next for medium jumps (e.g. 9 -> 90)' },
        { symbol: 'Digits', meaning: 'Use digit sum or digit square-sum when B < A (e.g. 24 -> 20)' },
      ],
      whenToUse: 'Whenever A and B differ sharply or 2 options both seem arithmetic.',
      whenNotToUse: 'Never pick raw addition (+c) if a square/cube rule satisfies both pairs.',
      simpleExample: '8 : 504 -> 8³ - 8 = 504; apply 9³ - 9 = 720',
    },
  },
  {
    id: 'num-example',
    type: 'worked_example',
    title: 'Worked Example',
    subtitle: 'Step-by-Step',
    content: {
      heroStatement: 'Solve a high-frequency SSC number analogy',
      exampleProblem: {
        statement: '8 : 504 :: 11 : ?',
        steps: [
          { stepNumber: 1, title: 'Compare Magnitude', explanation: '504 is right below 8³ (512).' },
          { stepNumber: 2, title: 'Build Formula', explanation: '512 - 8 = 504 => Formula is n³ - n.' },
          { stepNumber: 3, title: 'Apply to 11', explanation: '11³ - 11 = 1331 - 11 = 1320.' },
        ],
        finalAnswer: '1320',
      },
    },
  },
  {
    id: 'num-trap',
    type: 'exam_trap',
    title: 'The Weak Addition Trap',
    subtitle: 'Exam Trap',
    content: {
      heroStatement: 'Example: 4 : 16 :: 6 : ?  (Could be +12 => 18 OR n² => 36)',
      trapInsight: {
        trapName: 'Priority Order Violation (Addition vs Powers)',
        fallacyExplanation: 'Examiners include both 18 (+12) and 36 (n²). Raw addition is lowest priority.',
        howToEvade: 'Hierarchy: Prime -> Cube -> Square -> Multiply/Divide -> Add/Subtract.',
        speedRule: 'Powers & multiplication always beat linear addition.',
      },
    },
  },
  {
    id: 'num-recall',
    type: 'active_recall',
    title: 'Quick Check',
    subtitle: 'Active Recall',
    content: {
      recallChallenge: {
        prompt: 'Find the missing value using square-sum logic.',
        question: '25 : 29 :: 43 : ?',
        hint: 'Square each digit and add.',
        answer: '25',
        explanation: '2² + 5² = 4 + 25 = 29. Similarly, 4² + 3² = 16 + 9 = 25.',
      },
    },
  },
  {
    id: 'num-summary',
    type: 'concept_summary',
    title: 'Number Analogy Summary',
    subtitle: 'Key Takeaway',
    content: {
      summaryData: {
        mainConcept: 'Priority Hierarchy Rule',
        governingRule: 'Prime -> Cube -> Square -> Product/Ratio -> Digit Rule -> Add/Subtract.',
        importantExample: '6 : 222 :: 7 : 350 (n³ + n)',
        keyTakeaway: 'Memorize squares up to 30 and cubes up to 15 for instant recognition.',
      },
    },
  },
];

export const NUMBER_ANALOGY_TASKS: InteractiveTaskItem[] = [
  {
    id: 'na-task-1',
    type: 'match',
    title: 'Pattern Identifier',
    instructions: 'Match each number pair with its governing algebraic rule.',
    data: {
      matchPairs: [
        { id: 'na-m1', left: '6 : 222', right: 'n³ + n' },
        { id: 'na-m2', left: '9 : 90', right: 'n² + n' },
        { id: 'na-m3', left: '24 : 20', right: 'Sum of digit squares' },
        { id: 'na-m4', left: '14 : 44', right: '3n + 2' },
      ],
      explanation: '6³+6 = 222, 9²+9 = 90, 2²+4² = 20, and 14×3+2 = 44.',
    },
  },
  {
    id: 'na-task-2',
    type: 'fill_missing',
    title: 'Cube Transform',
    instructions: 'Select the number that completes the cubic analogy.',
    data: {
      sentenceWithBlank: '5 : 120 :: 7 : _______',
      missingOptions: [
        { id: 'na-f2', text: '343', isCorrect: false },
        { id: 'na-f1', text: '336', isCorrect: true },
        { id: 'na-f3', text: '350', isCorrect: false },
        { id: 'na-f4', text: '322', isCorrect: false },
      ],
      explanation: 'Rule is n³ - n: 5³ - 5 = 120; 7³ - 7 = 343 - 7 = 336.',
    },
  },
  {
    id: 'na-task-3',
    type: 'ordering',
    title: 'Rule Priority Order',
    instructions: 'Order the number analogy checks from highest to lowest exam priority.',
    data: {
      stepsToOrder: [
        { id: 'na-s1', text: 'Check Prime number shifts.', correctOrder: 1 },
        { id: 'na-s2', text: 'Check Cube and Square transforms.', correctOrder: 2 },
        { id: 'na-s3', text: 'Check Multiplication and Division.', correctOrder: 3 },
        { id: 'na-s4', text: 'Check simple Addition or Subtraction.', correctOrder: 4 },
      ],
      explanation: 'SSC/RRB always prioritize Prime -> Powers -> Multiplication -> Addition.',
    },
  },
  {
    id: 'na-task-4',
    type: 'conclusion_validation',
    title: 'Digit Operation Check',
    instructions: 'Identify the rule linking 48 : 32 :: 73 : ?',
    data: {
      statementContext: '48 : 32 :: 73 : 21',
      options: [
        { id: 'na-o2', text: 'Subtract 16 from left value', isCorrect: false },
        { id: 'na-o1', text: 'Multiply the two digits (4×8 = 32, 7×3 = 21)', isCorrect: true },
        { id: 'na-o3', text: 'Divide by 1.5', isCorrect: false },
        { id: 'na-o4', text: 'Sum of squares minus 1', isCorrect: false },
      ],
      explanation: 'Multiplying the digits directly yields 4×8 = 32 and 7×3 = 21.',
    },
  },
];

export const NUMBER_ANALOGY_PRACTICE_QUESTIONS: SubtopicSeedQuestion[] = [
  buildQuestion('na-q-01', 'Number Analogy', 'easy', '6 : 222 :: 7 : ?', ['343', '350', '336', '357'], 1, 'Rule: n³ + n. 6³ + 6 = 222; 7³ + 7 = 343 + 7 = 350.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('na-q-02', 'Number Analogy', 'easy', '9 : 90 :: 12 : ?', ['144', '132', '156', '160'], 2, 'Rule: n² + n. 9² + 9 = 90; 12² + 12 = 144 + 12 = 156.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('na-q-03', 'Number Analogy', 'easy', '8 : 504 :: 5 : ?', ['120', '125', '130', '115'], 0, 'Rule: n³ - n. 8³ - 8 = 504; 5³ - 5 = 125 - 5 = 120.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('na-q-04', 'Number Analogy', 'medium', '14 : 98 :: 18 : ?', ['144', '162', '180', '126'], 1, 'Rule: n × (n / 2). 14 × 7 = 98; 18 × 9 = 162.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('na-q-05', 'Number Analogy', 'medium', '25 : 29 :: 43 : ?', ['21', '25', '49', '16'], 1, 'Digit square sum: 2² + 5² = 29; 4² + 3² = 16 + 9 = 25.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('na-q-06', 'Number Analogy', 'medium', '36 : 81 :: 45 : ?', ['64', '81', '100', '49'], 1, 'Square of digit sum: (3 + 6)² = 81; (4 + 5)² = 9² = 81.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('na-q-07', 'Number Analogy', 'medium', '11 : 17 :: 19 : ?', ['23', '25', '29', '31'], 2, 'Prime progression skipping 1 prime: 11 -> (13) -> 17; 19 -> (23) -> 29.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('na-q-08', 'Number Analogy', 'hard', '15 : 256 :: 12 : ?', ['144', '169', '121', '196'], 1, 'Rule: (n + 1)². (15 + 1)² = 256; (12 + 1)² = 13² = 169.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('na-q-09', 'Number Analogy', 'hard', '42 : 20 :: 64 : ?', ['31', '32', '24', '28'], 0, 'Rule: (n / 2) - 1. 42/2 - 1 = 20; 64/2 - 1 = 31.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('na-q-10', 'Number Analogy', 'hard', '(4, 25, 1) shares the same relationship as:', ['(3, 49, 4)', '(5, 36, 2)', '(6, 64, 3)', '(2, 16, 1)'], 0, 'Middle term = (First + Third)². Check: (4+1)² = 25 and (3+4)² = 49.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
];

export const NUMBER_ANALOGY_PYQS: PYQItem[] = [
  buildPYQ('na-pyq-01', 'SSC CGL Tier-1', 2023, '12 : 140 :: 15 : ?', ['225', '221', '219', '216'], 1, 'Rule: n² - 4. 12² - 4 = 144 - 4 = 140; 15² - 4 = 225 - 4 = 221.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('na-pyq-02', 'SSC CHSL', 2023, '7 : 341 :: 9 : ?', ['727', '729', '731', '720'], 0, 'Rule: n³ - 2. 7³ - 2 = 343 - 2 = 341; 9³ - 2 = 729 - 2 = 727.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('na-pyq-03', 'RRB NTPC', 2022, '21 : 3 :: 574 : ?', ['82', '97', '23', '113'], 0, 'Rule: Divide by 7. 21 / 7 = 3; 574 / 7 = 82.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('na-pyq-04', 'SSC CGL Tier-1', 2022, '16 : 68 :: 28 : ?', ['116', '112', '120', '124'], 0, 'Rule: (n × 4) + 4. 16×4 + 4 = 68; 28×4 + 4 = 112 + 4 = 116.', ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'ssc-cgl']),
];

// =============================================================================
// 2. ALPHABET ANALOGY
// =============================================================================

export const ALPHABET_ANALOGY_SEQUENCES: VisualSequence[] = [
  {
    id: 'alpha-hook',
    type: 'concept_hook',
    title: 'Alphabet Analogy',
    subtitle: 'Positional Coding',
    content: {
      heroStatement: 'Alphabet analogy is pure arithmetic masked inside letters A(1) to Z(26).',
      explanation: 'Convert letters to EJOTY numeric ranks first, then spot shifts or sum-27 pairs.',
      interactiveParts: [
        { label: 'EJOTY Anchor', text: 'E=5, J=10, O=15, T=20, Y=25', role: 'Speed Rank' },
        { label: 'Opposite Pairs', text: 'Left + Right = 27 (A+Z, B+Y, C+X)', role: '27 Rule' },
      ],
    },
  },
  {
    id: 'alpha-all-cases',
    type: 'relationship_viz',
    title: 'All Alphabet Analogy Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Every letter transformation pattern tested in competitive exams.',
      caseExplorer: {
        title: 'All Alphabet Analogy Cases',
        cases: [
          {
            id: 'ac-shift',
            label: 'Uniform / Progressive Shift',
            badge: '+k / +1,+2,+3',
            rule: 'Add or subtract fixed or increasing steps to each letter rank.',
            example: 'CAT (+2) -> ECV  |  DOG (+1,+2,+3) -> EQJ',
            caution: 'Wrap past Z (26) smoothly back to A (1).',
            color: 'blue',
          },
          {
            id: 'ac-opp',
            label: 'Opposite Letters (Sum 27)',
            badge: '27 - Pos',
            rule: 'Replace letter at rank k with letter at rank (27 - k).',
            example: 'AZ : BY :: CX : DW  (C=3, 27-3=24=X)',
            caution: 'Sometimes opposites are written in reverse order of the word.',
            color: 'coral',
          },
          {
            id: 'ac-cross',
            label: 'Cross / Reversed Coding',
            badge: 'Swap + Shift',
            rule: 'Reverse halves or cross-swap outer pairs before shifting.',
            example: 'LAMP -> PMAL (Reverse) then +1 -> QNBM',
            caution: 'Check last letter first to spot cross patterns quickly.',
            color: 'emerald',
          },
          {
            id: 'ac-vowel',
            label: 'Vowel vs Consonant Split',
            badge: 'Parity Rule',
            rule: 'Vowels (A,E,I,O,U) shift differently from consonants (+1 vs -1).',
            example: 'IDEA -> ODEA (next vowel)',
            caution: 'Spot isolated opposite signs (+ on vowels, - on consonants).',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'alpha-gallery',
    type: 'relationship_viz',
    title: 'Key Mnemonic & Opposite Pairs',
    subtitle: '27-Complement Matrix',
    content: {
      heroStatement: 'Tap any opposite letter pair (Rank Sum = 27).',
      relationPairs: [
        { termA: 'A (1)', termB: 'Z (26)', relation: 'sum 27', note: 'AZad mnemonic' },
        { termA: 'B (2)', termB: 'Y (25)', relation: 'sum 27', note: 'BoY mnemonic' },
        { termA: 'C (3)', termB: 'X (24)', relation: 'sum 27', note: 'CruX mnemonic' },
        { termA: 'D (4)', termB: 'W (23)', relation: 'sum 27', note: 'DeW mnemonic' },
        { termA: 'E (5)', termB: 'V (22)', relation: 'sum 27', note: 'EVen mnemonic' },
        { termA: 'G (7)', termB: 'T (20)', relation: 'sum 27', note: 'GT Road mnemonic' },
      ],
    },
  },
  {
    id: 'alpha-example',
    type: 'worked_example',
    title: 'Worked Example',
    subtitle: 'EJOTY Solve',
    content: {
      heroStatement: 'Decode the positional transformation cleanly',
      exampleProblem: {
        statement: 'BDFH : YWUS :: ACEG : ?',
        steps: [
          { stepNumber: 1, title: 'Convert Ranks', explanation: 'B(2) D(4) F(6) H(8) vs Y(25) W(23) U(21) S(19).' },
          { stepNumber: 2, title: 'Sum Ranks', explanation: '2+25=27, 4+23=27, 6+21=27, 8+19=27 -> Exact Opposite Pair.' },
          { stepNumber: 3, title: 'Apply to ACEG', explanation: 'A(1)->Z(26), C(3)->X(24), E(5)->V(22), G(7)->T(20).' },
        ],
        finalAnswer: 'ZXVT',
      },
    },
  },
  {
    id: 'alpha-formula',
    type: 'formula_rule',
    title: 'EJOTY & 27-Complement Rule',
    subtitle: 'Decoding Formula',
    content: {
      heroStatement: 'Convert letter positions to integers in seconds',
      governingFormula: '\\text{Opposite}(L) = 27 - \\text{Rank}(L) \\quad|\\quad \\text{Wrap}(k > 26) = k - 26',
      formulaVariables: [
        { symbol: 'E J O T Y', meaning: 'Anchor ranks: 5, 10, 15, 20, 25' },
        { symbol: 'Sum = 27', meaning: 'Opposite letter pairs: A(1)+Z(26), C(3)+X(24), M(13)+N(14)' },
      ],
      whenToUse: 'All alphabet series, opposite letter pairs, and cyclic shift analogies.',
      whenNotToUse: 'Word-meaning analogies (use Semantic domain bridge instead).',
      simpleExample: 'Y(25) + 4 = 29 -> 29 - 26 = 3 (C)',
    },
  },
  {
    id: 'alpha-trap',
    type: 'exam_trap',
    title: 'Forward vs Reverse Mirror Trap',
    subtitle: 'Exam Trap',
    content: {
      heroStatement: 'Example: LOGIC : BHFNK :: CLERK : ?',
      trapInsight: {
        trapName: 'Ignoring Word Reversal Before Shift',
        fallacyExplanation: 'Subtracting 1 from L -> B fails directly; the word must be reversed first (CIGOL -> BHFNK).',
        howToEvade: 'Compare First-to-First AND First-to-Last ranks before locking shift constant.',
        speedRule: 'Test direct shift, then cross-reverse shift.',
      },
    },
  },
  {
    id: 'alpha-recall',
    type: 'active_recall',
    title: 'Quick Check',
    subtitle: 'Active Recall',
    content: {
      recallChallenge: {
        prompt: 'Find the missing 27-complement block.',
        question: 'ABDG : ZYWT :: CEFH : ?',
        hint: 'Subtract each rank from 27.',
        answer: 'XVUS',
        explanation: 'C(3)->X(24), E(5)->V(22), F(6)->U(21), H(8)->S(19) => XVUS.',
      },
    },
  },
  {
    id: 'alpha-summary',
    type: 'concept_summary',
    title: 'Alphabet Analogy Summary',
    subtitle: 'Key Takeaway',
    content: {
      summaryData: {
        mainConcept: 'Letters = Numbers (1 to 26)',
        governingRule: 'Use EJOTY to decode ranks; check Opposite (Sum 27), Progressive Shift, and Cross-Swap.',
        importantExample: 'AZ : BY :: CX : DW',
        keyTakeaway: 'Always check Opposite Pairs before computing multi-step shifts.',
      },
    },
  },
];

export const ALPHABET_ANALOGY_TASKS: InteractiveTaskItem[] = [
  {
    id: 'aa-task-1',
    type: 'match',
    title: 'Opposite Letter Pairs (Sum 27)',
    instructions: 'Match each letter with its 27-complement opposite letter.',
    data: {
      matchPairs: [
        { id: 'aa-m1', left: 'G (7)', right: 'T (20)' },
        { id: 'aa-m2', left: 'H (8)', right: 'S (19)' },
        { id: 'aa-m3', left: 'K (11)', right: 'P (16)' },
        { id: 'aa-m4', left: 'M (13)', right: 'N (14)' },
      ],
      explanation: '7+20=27, 8+19=27, 11+16=27, 13+14=27.',
    },
  },
  {
    id: 'aa-task-2',
    type: 'fill_missing',
    title: 'Progressive Shift',
    instructions: 'Complete the shifted letter group.',
    data: {
      sentenceWithBlank: 'ACE : FHJ :: OQS : _______',
      missingOptions: [
        { id: 'aa-f2', text: 'TVY', isCorrect: false },
        { id: 'aa-f3', text: 'SUW', isCorrect: false },
        { id: 'aa-f1', text: 'TVX', isCorrect: true },
        { id: 'aa-f4', text: 'UVX', isCorrect: false },
      ],
      explanation: 'Every letter shifts +5: O(15)+5=T(20), Q(17)+5=V(22), S(19)+5=X(24).',
    },
  },
  {
    id: 'aa-task-3',
    type: 'ordering',
    title: 'Alphabet Decoding Pipeline',
    instructions: 'Order the steps to decode an alphabet analogy fast.',
    data: {
      stepsToOrder: [
        { id: 'aa-s1', text: 'Write A-Z ranks (1 to 26) using EJOTY.', correctOrder: 1 },
        { id: 'aa-s2', text: 'Test sum = 27 (Opposite letter pairs).', correctOrder: 2 },
        { id: 'aa-s3', text: 'Measure + / - numeric differences per letter.', correctOrder: 3 },
        { id: 'aa-s4', text: 'Apply exact rank shift to the target term.', correctOrder: 4 },
      ],
      explanation: 'Rank conversion -> Opposite check -> Difference check -> Apply to target.',
    },
  },
  {
    id: 'aa-task-4',
    type: 'conclusion_validation',
    title: 'Cyclic Wrap Verification',
    instructions: 'Identify the rule connecting XZA : BCE :: YAB : ?',
    data: {
      statementContext: 'XZA -> BCE (+4 cyclic wrap)',
      options: [
        { id: 'aa-o2', text: 'DEF', isCorrect: false },
        { id: 'aa-o1', text: 'CEF', isCorrect: true },
        { id: 'aa-o3', text: 'CDF', isCorrect: false },
        { id: 'aa-o4', text: 'CEG', isCorrect: false },
      ],
      explanation: '+4 wrap past Z: Y(25)+4 = 29 -> C(3), A(1)+4 = E(5), B(2)+4 = F(6) => CEF.',
    },
  },
];

export const ALPHABET_ANALOGY_PRACTICE_QUESTIONS: SubtopicSeedQuestion[] = [
  buildQuestion('aa-q-01', 'Alphabet Analogy', 'easy', 'BDFH : YWUS :: ACEG : ?', ['ZXVT', 'ZXVU', 'YWVT', 'ZWTU'], 0, 'Opposite letter pairs (sum 27): A->Z, C->X, E->V, G->T.', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('aa-q-02', 'Alphabet Analogy', 'easy', 'CAT : FDW :: DOG : ?', ['GRJ', 'GSJ', 'FRJ', 'HSL'], 0, 'Uniform +3 shift: D+3=G, O+3=R, G+3=J => GRJ.', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('aa-q-03', 'Alphabet Analogy', 'easy', 'MNOP : RQPO :: EFGH : ?', ['HGFE', 'JIHH', 'JIHG', 'IHGF'], 2, 'Reverse the 4-letter block and shift each letter +2: MNOP -> PONM (+2) => RQPO; EFGH -> HGFE (+2) => JIHG.', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('aa-q-04', 'Alphabet Analogy', 'medium', 'ACFJ : ZXUQ :: EGJN : ?', ['VTQM', 'VTQL', 'USQM', 'WUQM'], 0, 'Exact opposite pairs (sum = 27): E(5)->V(22), G(7)->T(20), J(10)->Q(17), N(14)->M(13).', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('aa-q-05', 'Alphabet Analogy', 'medium', 'GREAT : 25 :: NUMBER : ?', ['36', '25', '49', '30'], 0, 'Square of total letters: GREAT has 5 letters (5²=25); NUMBER has 6 letters (6²=36).', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('aa-q-06', 'Alphabet Analogy', 'medium', 'DE : 10 :: HI : ?', ['26', '36', '42', '48'], 1, 'Half the product of letter ranks: D(4)×E(5)/2 = 10; H(8)×I(9)/2 = 72/2 = 36.', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('aa-q-07', 'Alphabet Analogy', 'medium', 'FAST : GCVX :: SLOW : ?', ['TNRA', 'TNRB', 'UMRA', 'UNSB'], 0, 'Progressive shift (+1, +2, +3, +4): S+1=T, L+2=N, O+3=R, W(23)+4=A(27->1).', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('aa-q-08', 'Alphabet Analogy', 'hard', 'LOGIC : BHFNK :: CLERK : ?', ['XVRPH', 'JQDKB', 'XVRPG', 'KQDLC'], 1, 'Reverse + (-1 shift): LOGIC reversed = CIGOL -> -1 => BHFNK. CLERK reversed = KRELC -> -1 => JQDKB.', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('aa-q-09', 'Alphabet Analogy', 'hard', 'MINT : GMRN :: ROSE : ?', ['VHLU', 'VSLI', 'VSLH', 'VHLI'], 3, 'Reverse word + take 27-Opposite letters: MINT -> reversed TNIM -> opposites G(T) M(N) R(I) N(M). ROSE -> reversed ESOR -> opposites V(E) H(S) L(O) I(R) = VHLI.', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('aa-q-10', 'Alphabet Analogy', 'hard', 'BRAIN : CSBJO :: HEART : ?', ['IFBSU', 'IFBST', 'IGBSU', 'JFBSU'], 0, 'Uniform +1 shift per letter: H+1=I, E+1=F, A+1=B, R+1=S, T+1=U => IFBSU.', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
];

export const ALPHABET_ANALOGY_PYQS: PYQItem[] = [
  buildPYQ('aa-pyq-01', 'SSC CGL Tier-1', 2023, 'PRLN : XZTV :: JLFH : ?', ['RTNP', 'NPRU', 'RTVP', 'NTRP'], 0, 'Each letter shifts +8 forward: J(10)+8=R(18), L(12)+8=T(20), F(6)+8=N(14), H(8)+8=P(16) => RTNP.', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('aa-pyq-02', 'SSC CHSL', 2023, 'ABDG : ZYWT :: CEFH : ?', ['XVUS', 'XUUS', 'YWVT', 'XVTR'], 0, 'Exact 27-Complement opposites: C(3)->X(24), E(5)->V(22), F(6)->U(21), H(8)->S(19) => XVUS.', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('aa-pyq-03', 'RRB NTPC', 2021, 'AZBY : CXDW :: EVFU : ?', ['GTHS', 'GSHR', 'GTIR', 'HTGS'], 0, 'Successive adjacent opposite pairs: E-V, F-U followed by G(7)-T(20), H(8)-S(19) => GTHS.', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('aa-pyq-04', 'SSC MTS', 2022, 'CUP : 40 :: KITE : ?', ['45', '46', '42', '48'], 0, 'Sum of alphabetical ranks: C(3)+U(21)+P(16) = 40; K(11)+I(9)+T(20)+E(5) = 45.', ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
];

// =============================================================================
// 3. SEMANTIC ANALOGY
// =============================================================================

export const SEMANTIC_ANALOGY_SEQUENCES: VisualSequence[] = [
  {
    id: 'sem-hook',
    type: 'concept_hook',
    title: 'Semantic Analogy',
    subtitle: 'Meaning & Scale',
    content: {
      heroStatement: 'Semantic analogy maps exact lexical meaning, intensity scale, or conceptual domain.',
      explanation: 'Distinguish synonyms, degree shifts, antonyms, and study disciplines before choosing.',
      interactiveParts: [
        { label: 'Scale & Intensity', text: 'Warm -> Hot, Drizzle -> Downpour', role: 'Degree Shift' },
        { label: 'Polarity & Class', text: 'Synonym vs Antonym, Genus vs Species', role: 'Taxonomic Tier' },
      ],
    },
  },
  {
    id: 'sem-all-cases',
    type: 'relationship_viz',
    title: 'All Semantic Analogy Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Explore all meaning-based semantic relations across exams.',
      caseExplorer: {
        title: 'All Semantic Analogy Cases',
        cases: [
          {
            id: 'sc-deg',
            label: 'Intensity / Degree Scale',
            badge: 'Scale +',
            rule: 'First term is mild state; second term is extreme form of the same feeling/action.',
            example: 'Anger : Rage :: Error : Blunder',
            caution: 'Do not confuse extreme intensity with opposite meaning.',
            color: 'coral',
          },
          {
            id: 'sc-syn',
            label: 'Synonym / Antonym Polarity',
            badge: 'Lexical',
            rule: 'Preserve exact part of speech (Noun:Noun, Adj:Adj) and same/opposite polarity.',
            example: 'Abundant : Scarce :: Transparent : Opaque',
            caution: 'Keep grammatical form aligned.',
            color: 'blue',
          },
          {
            id: 'sc-study',
            label: 'Science / -Ology',
            badge: 'GK Overlap',
            rule: 'Scientific discipline mapped to its exact subject of study.',
            example: 'Ornithology : Birds :: Entomology : Insects',
            caution: 'Distinguish Mycology (Fungi) vs Phycology (Algae).',
            color: 'emerald',
          },
          {
            id: 'sc-cause',
            label: 'Cause -> Effect',
            badge: 'Directional',
            rule: 'Left triggers Right; keep strict cause-to-effect direction.',
            example: 'Spark : Fire :: Negligence : Accident',
            caution: 'Avoid Effect -> Cause reversals.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'sem-gallery',
    type: 'relationship_viz',
    title: 'High-Yield Semantic Taxonomies',
    subtitle: 'Visual Relations',
    content: {
      heroStatement: 'Tap any semantic pair to verify its exact link.',
      relationPairs: [
        { termA: 'Drizzle', termB: 'Downpour', relation: 'intensifies to', note: 'Mild rain -> heavy rain' },
        { termA: 'Error', termB: 'Blunder', relation: 'intensifies to', note: 'Small slip -> gross mistake' },
        { termA: 'Ornithology', termB: 'Birds', relation: 'studies', note: 'Zoology sub-discipline' },
        { termA: 'Pedology', termB: 'Soil', relation: 'studies', note: 'Earth science domain' },
        { termA: 'Whisper', termB: 'Shout', relation: 'scales up to', note: 'Volume degree polarity' },
        { termA: 'Timid', termB: 'Bold', relation: 'antonym', note: 'Adjective opposite pair' },
      ],
    },
  },
  {
    id: 'sem-example',
    type: 'worked_example',
    title: 'Worked Example',
    subtitle: 'Degree Analysis',
    content: {
      heroStatement: 'Resolve semantic degree vs category distractors',
      exampleProblem: {
        statement: 'Pleased : Ecstatic :: Dislike : ?',
        steps: [
          { stepNumber: 1, title: 'Measure Polarity', explanation: 'Both Pleased and Ecstatic express positive joy.' },
          { stepNumber: 2, title: 'Measure Intensity', explanation: 'Ecstatic is the extreme degree of Pleased.' },
          { stepNumber: 3, title: 'Apply to Dislike', explanation: 'The extreme negative degree of Dislike is Abhor / Detest.' },
        ],
        finalAnswer: 'Abhor',
      },
    },
  },
  {
    id: 'sem-compare',
    type: 'comparison',
    title: 'Degree Shift vs Opposite Polarity',
    subtitle: 'Distinction',
    content: {
      heroStatement: 'Separate extreme synonyms from pure antonyms',
      comparisonLeft: {
        title: 'Degree Escalation',
        items: ['Same emotion/trait polarized upward (Anger -> Rage)', 'Error -> Blunder, Drizzle -> Downpour', 'Preserve weak-to-strong order'],
        status: 'positive',
      },
      comparisonRight: {
        title: 'Antonym Confusion',
        items: ['Mixing Warm : Hot with Warm : Cold', 'Choosing opposite word just because topic fits', 'Reversing extreme -> mild order'],
        status: 'negative',
      },
    },
  },
  {
    id: 'sem-trap',
    type: 'exam_trap',
    title: 'Theme Association Trap',
    subtitle: 'Exam Trap',
    content: {
      heroStatement: 'Example: Oasis : Desert :: Island : ?',
      trapInsight: {
        trapName: 'Loose Topic Association Over Structural Containment',
        fallacyExplanation: 'Examiners offer Sand, Palm Tree, or Water. Oasis sits surrounded by Desert; Island sits surrounded by Ocean.',
        howToEvade: 'Build exact containment sentence: "X is an isolated spot inside Y".',
        speedRule: 'Structural relationship beats loose word association.',
      },
    },
  },
  {
    id: 'sem-recall',
    type: 'active_recall',
    title: 'Quick Check',
    subtitle: 'Active Recall',
    content: {
      recallChallenge: {
        prompt: 'Identify the matching science domain.',
        question: 'Mycology : Fungi :: Phycology : ?',
        hint: 'Marine/freshwater photosynthetic organisms.',
        answer: 'Algae',
        explanation: 'Mycology studies Fungi; Phycology (Algology) studies Algae.',
      },
    },
  },
  {
    id: 'sem-summary',
    type: 'concept_summary',
    title: 'Semantic Analogy Summary',
    subtitle: 'Key Takeaway',
    content: {
      summaryData: {
        mainConcept: 'Precision Over Association',
        governingRule: 'Match Polarity (Synonym/Antonym), Intensity Scale, and Grammar Class.',
        importantExample: 'Warm : Scorching :: Cool : Freezing',
        keyTakeaway: 'Never pick an option just because it shares the same theme; match exact degree.',
      },
    },
  },
];

export const SEMANTIC_ANALOGY_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sa-task-1',
    type: 'match',
    title: 'Science & -Ology Matcher',
    instructions: 'Match each scientific study with its subject.',
    data: {
      matchPairs: [
        { id: 'sa-m1', left: 'Ornithology', right: 'Birds' },
        { id: 'sa-m2', left: 'Entomology', right: 'Insects' },
        { id: 'sa-m3', left: 'Mycology', right: 'Fungi' },
        { id: 'sa-m4', left: 'Seismology', right: 'Earthquakes' },
      ],
      explanation: 'Ornithology studies birds; Entomology insects; Mycology fungi; Seismology earthquakes.',
    },
  },
  {
    id: 'sa-task-2',
    type: 'fill_missing',
    title: 'Intensity Completer',
    instructions: 'Choose the term matching the intensity jump.',
    data: {
      sentenceWithBlank: 'Simmer : Boil :: Breeze : _______',
      missingOptions: [
        { id: 'sa-f2', text: 'Calm', isCorrect: false },
        { id: 'sa-f1', text: 'Gale', isCorrect: true },
        { id: 'sa-f3', text: 'Cloud', isCorrect: false },
        { id: 'sa-f4', text: 'Rain', isCorrect: false },
      ],
      explanation: 'Boil is intense heating vs Simmer; Gale is intense wind vs gentle Breeze.',
    },
  },
  {
    id: 'sa-task-3',
    type: 'ordering',
    title: 'Semantic Elimination Sequence',
    instructions: 'Order the checks for solving lexical analogies.',
    data: {
      stepsToOrder: [
        { id: 'sa-s1', text: 'Check part of speech (Noun, Verb, Adjective).', correctOrder: 1 },
        { id: 'sa-s2', text: 'Determine synonym, antonym, or degree link.', correctOrder: 2 },
        { id: 'sa-s3', text: 'Eliminate options with reversed degree order.', correctOrder: 3 },
        { id: 'sa-s4', text: 'Confirm domain precision on remaining choice.', correctOrder: 4 },
      ],
      explanation: 'Grammar -> Polarity/Scale -> Reverse Elimination -> Domain confirmation.',
    },
  },
  {
    id: 'sa-task-4',
    type: 'conclusion_validation',
    title: 'Cause-Effect Symmetry',
    instructions: 'Identify the valid semantic link for Sleep : Refreshment :: Hunger : ?',
    data: {
      statementContext: 'Sleep removes fatigue and brings Refreshment.',
      options: [
        { id: 'sa-o2', text: 'Exercise', isCorrect: false },
        { id: 'sa-o3', text: 'Fasting', isCorrect: false },
        { id: 'sa-o1', text: 'Nourishment / Food', isCorrect: true },
        { id: 'sa-o4', text: 'Sleepiness', isCorrect: false },
      ],
      explanation: 'Sleep satisfies tiredness with refreshment; Food/Nourishment satisfies hunger.',
    },
  },
];

export const SEMANTIC_ANALOGY_PRACTICE_QUESTIONS: SubtopicSeedQuestion[] = [
  buildQuestion('sa-q-01', 'Semantic Analogy', 'easy', 'Anger : Rage :: Error : ?', ['Blunder', 'Success', 'Virtue', 'Truth'], 0, 'Intensity scale: Rage is extreme Anger; Blunder is a gross Error.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('sa-q-02', 'Semantic Analogy', 'easy', 'Ornithology : Birds :: Entomology : ?', ['Plants', 'Insects', 'Fossils', 'Snakes'], 1, 'Ornithology studies birds; Entomology studies insects.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'sciences-and-studies']),
  buildQuestion('sa-q-03', 'Semantic Analogy', 'easy', 'Abundant : Scarce :: Ephemeral : ?', ['Brief', 'Permanent', 'Fragile', 'Rare'], 1, 'Antonym pair: Abundant is opposite of Scarce; Ephemeral (short-lived) is opposite of Permanent.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('sa-q-04', 'Semantic Analogy', 'medium', 'Mycology : Fungi :: Phycology : ?', ['Moss', 'Algae', 'Viruses', 'Bacteria'], 1, 'Mycology is study of Fungi; Phycology is study of Algae.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'general-science', 'sciences-and-studies']),
  buildQuestion('sa-q-05', 'Semantic Analogy', 'medium', 'Warm : Scorching :: Cool : ?', ['Chilly', 'Freezing', 'Mild', 'Breezy'], 1, 'Extreme temperature scale: Warm -> Scorching; Cool -> Freezing.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('sa-q-06', 'Semantic Analogy', 'medium', 'Pleased : Ecstatic :: Dislike : ?', ['Ignore', 'Tolerate', 'Abhor', 'Avoid'], 2, 'Degree of intensity: Ecstatic = extreme Pleased; Abhor = extreme Dislike.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('sa-q-07', 'Semantic Analogy', 'medium', 'Monologue : One :: Dialogue : ?', ['Three', 'Two', 'Zero', 'Many'], 1, 'Greek roots: Mono = One; Dia (between two) = Two.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('sa-q-08', 'Semantic Analogy', 'hard', 'Nephrology : Kidney :: Cardiology : ?', ['Lung', 'Brain', 'Heart', 'Liver'], 2, 'Medical specialist domain: Nephrology -> Kidney; Cardiology -> Heart.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'general-science']),
  buildQuestion('sa-q-09', 'Semantic Analogy', 'hard', 'Frugal : Parsimonious :: Generous : ?', ['Stingy', 'Extravagant', 'Miserly', 'Careless'], 1, 'Degree escalation in the same trait: Frugal -> excessive (Parsimonious); Generous -> excessive (Extravagant).', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('sa-q-10', 'Semantic Analogy', 'hard', 'Oasis : Desert :: Island : ?', ['Forest', 'Ocean', 'Mountain', 'Valley'], 1, 'Fertile/inhabitable spot surrounded by barren expanse: Oasis inside Desert; Island inside Ocean.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'geography']),
];

export const SEMANTIC_ANALOGY_PYQS: PYQItem[] = [
  buildPYQ('sa-pyq-01', 'SSC CGL Tier-1', 2023, 'Pedology : Soil :: Seismology : ?', ['Water', 'Earthquakes', 'Plants', 'Rocks'], 1, 'Pedology is the scientific study of soil; Seismology is the study of earthquakes.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'general-science', 'ssc-cgl']),
  buildPYQ('sa-pyq-02', 'SSC CHSL', 2022, 'Whisper : Shout :: Walk : ?', ['Sit', 'Run', 'Stand', 'Crawl'], 1, 'Low-intensity vs high-intensity action: Whisper -> Shout; Walk -> Run.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('sa-pyq-03', 'RRB NTPC', 2021, 'Cataract : Eye :: Jaundice : ?', ['Kidney', 'Heart', 'Liver', 'Brain'], 2, 'Pathological target organ: Cataract affects Eye; Jaundice affects Liver.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'general-science', 'rrb-ntpc']),
  buildPYQ('sa-pyq-04', 'OPSC CSAT', 2022, 'Truthfulness : Mendacity :: Courage : ?', ['Bravery', 'Cowardice', 'Boldness', 'Pride'], 1, 'Antonym pair: Mendacity (untruthfulness) vs Truthfulness; Cowardice vs Courage.', ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'opsc']),
];

// =============================================================================
// 4. FUNCTIONAL ANALOGY
// =============================================================================

export const FUNCTIONAL_ANALOGY_SEQUENCES: VisualSequence[] = [
  {
    id: 'func-hook',
    type: 'concept_hook',
    title: 'Functional Analogy',
    subtitle: 'Role & Action',
    content: {
      heroStatement: 'Functional analogy pairs an agent, tool, or device with its primary purpose.',
      explanation: 'Always check whether the right term is the Tool, Action, Substrate, or Product.',
      interactiveParts: [
        { label: 'Worker -> Tool', text: 'Sculptor -> Chisel, Surgeon -> Scalpel', role: 'Agent : Implement' },
        { label: 'Device -> Function', text: 'Ammeter -> Current, Rudder -> Steering', role: 'Mechanism : Role' },
      ],
    },
  },
  {
    id: 'func-all-cases',
    type: 'relationship_viz',
    title: 'All Functional Analogy Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect every functional role-to-purpose pattern.',
      caseExplorer: {
        title: 'All Functional Analogy Cases',
        cases: [
          {
            id: 'fc-wt',
            label: 'Worker -> Tool',
            badge: 'Agent -> Tool',
            rule: 'Specialist paired with their signature manual instrument.',
            example: 'Mason : Trowel :: Carpenter : Saw',
            caution: 'Reject raw material (Brick/Wood) and final product (Wall).',
            color: 'coral',
          },
          {
            id: 'fc-ta',
            label: 'Tool -> Action',
            badge: 'Verb Link',
            rule: 'Implement mapped to the physical action it executes.',
            example: 'Knife : Cut :: Shovel : Dig',
            caution: 'Keep Noun : Verb order strictly aligned.',
            color: 'blue',
          },
          {
            id: 'fc-of',
            label: 'Organ -> Function',
            badge: 'Biology',
            rule: 'Body organ mapped directly to its physiological job.',
            example: 'Heart : Pump :: Kidney : Filter',
            caution: 'Avoid picking body system names instead of physiological verb.',
            color: 'emerald',
          },
          {
            id: 'fc-wp',
            label: 'Worker -> Workplace',
            badge: 'Location',
            rule: 'Practitioner paired with their specialized operational venue.',
            example: 'Lawyer : Court :: Chef : Kitchen',
            caution: 'Distinguish Workplace (Stage) from Product (Play).',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'func-gallery',
    type: 'relationship_viz',
    title: 'Tools, Workers & Roles',
    subtitle: 'Visual Reference',
    content: {
      heroStatement: 'Tap any functional pairing to highlight its exact action.',
      relationPairs: [
        { termA: 'Sculptor', termB: 'Chisel', relation: 'uses tool', note: 'Carves marble/stone' },
        { termA: 'Surgeon', termB: 'Scalpel', relation: 'uses tool', note: 'Performs surgical incision' },
        { termA: 'Needle', termB: 'Stitch', relation: 'performs', note: 'Joins cloth with thread' },
        { termA: 'Rudder', termB: 'Steer', relation: 'controls', note: 'Directs vessel heading' },
        { termA: 'Chef', termB: 'Kitchen', relation: 'works in', note: 'Operational workplace' },
        { termA: 'Dramatist', termB: 'Play', relation: 'creates', note: 'Author -> Written product' },
      ],
    },
  },
  {
    id: 'func-compare',
    type: 'comparison',
    title: 'Tool vs Material vs Output',
    subtitle: 'Role Distinction',
    content: {
      heroStatement: 'Classify right-hand roles cleanly in 3 seconds',
      comparisonLeft: {
        title: 'Operative Tool / Function',
        items: ['Sculptor -> Chisel (held tool)', 'Knife -> Cut (active verb)', 'Heart -> Circulation (organ job)'],
        status: 'positive',
      },
      comparisonRight: {
        title: 'Distractor Slots',
        items: ['Sculptor -> Stone (raw substrate)', 'Architect -> Bricks (material)', 'Chef -> Hunger (unrelated effect)'],
        status: 'negative',
      },
    },
  },
  {
    id: 'func-example',
    type: 'worked_example',
    title: 'Worked Example',
    subtitle: 'Slot Verification',
    content: {
      heroStatement: 'Distinguish creator outputs vs instruments',
      exampleProblem: {
        statement: 'Architect : Blueprint :: Author : ?',
        steps: [
          { stepNumber: 1, title: 'Inspect Term B', explanation: 'Blueprint is the initial design/draft created, not a drawing pen.' },
          { stepNumber: 2, title: 'Eliminate Tools', explanation: 'Reject Pen or Keyboard (tools) and Printer (machine).' },
          { stepNumber: 3, title: 'Match Draft Slot', explanation: 'Manuscript is the direct draft authored before printing.' },
        ],
        finalAnswer: 'Manuscript',
      },
    },
  },
  {
    id: 'func-trap',
    type: 'exam_trap',
    title: 'Tool vs Raw Material Trap',
    subtitle: 'Exam Trap',
    content: {
      heroStatement: 'Sculptor : Chisel :: Cobbler : ? (Leather vs Awl vs Shoe)',
      trapInsight: {
        trapName: 'Conflating Implement with Substrate or Product',
        fallacyExplanation: 'Leather is the substrate; Shoe is the product. Only Awl is the Cobbler’s hand tool.',
        howToEvade: 'Ask: "Does the craftsman HOLD this object to work?"',
        speedRule: 'Holdable tool satisfies Worker : Tool; reject materials and outputs.',
      },
    },
  },
  {
    id: 'func-recall',
    type: 'active_recall',
    title: 'Quick Check',
    subtitle: 'Active Recall',
    content: {
      recallChallenge: {
        prompt: 'Verify Worker -> Tool without raw material distractors.',
        question: 'Tailor : Scissors :: Lumberjack : ?',
        hint: 'Cutting implement used on timber.',
        answer: 'Axe',
        explanation: 'Tailor cuts with Scissors; Lumberjack fells trees with Axe (Forest/Timber are workspace/material).',
      },
    },
  },
  {
    id: 'func-summary',
    type: 'concept_summary',
    title: 'Functional Analogy Summary',
    subtitle: 'Key Takeaway',
    content: {
      summaryData: {
        mainConcept: 'Exact Functional Slot',
        governingRule: 'Verify Tool vs Action vs Substrate vs Product vs Workplace.',
        importantExample: 'Blacksmith : Anvil :: Painter : Brush',
        keyTakeaway: 'Never mix up what someone MAKES with what they USE.',
      },
    },
  },
];

export const FUNCTIONAL_ANALOGY_TASKS: InteractiveTaskItem[] = [
  {
    id: 'fa-task-1',
    type: 'match',
    title: 'Worker & Workplace Matcher',
    instructions: 'Match each specialist with their operational workplace.',
    data: {
      matchPairs: [
        { id: 'fa-m1', left: 'Astronomer', right: 'Observatory' },
        { id: 'fa-m2', left: 'Mechanic', right: 'Garage' },
        { id: 'fa-m3', left: 'Umpire', right: 'Pitch / Field' },
        { id: 'fa-m4', left: 'Sailor', right: 'Ship' },
      ],
      explanation: 'Astronomer -> Observatory, Mechanic -> Garage, Umpire -> Pitch/Field, Sailor -> Ship.',
    },
  },
  {
    id: 'fa-task-2',
    type: 'fill_missing',
    title: 'Implement Role Completer',
    instructions: 'Select the hand tool matching the Worker : Tool relationship.',
    data: {
      sentenceWithBlank: 'Carpenter : Saw :: Cobbler : _______',
      missingOptions: [
        { id: 'fa-f2', text: 'Leather', isCorrect: false },
        { id: 'fa-f3', text: 'Shoe', isCorrect: false },
        { id: 'fa-f1', text: 'Awl', isCorrect: true },
        { id: 'fa-f4', text: 'Polish', isCorrect: false },
      ],
      explanation: 'Awl is the piercing tool held by a Cobbler; Leather is raw material and Shoe is output.',
    },
  },
  {
    id: 'fa-task-3',
    type: 'ordering',
    title: 'Functional Analysis Steps',
    instructions: 'Arrange the steps to verify a functional analogy.',
    data: {
      stepsToOrder: [
        { id: 'fa-s1', text: 'Classify A as Agent, Tool, or Organ.', correctOrder: 1 },
        { id: 'fa-s2', text: 'Identify exact functional verb connecting A to B.', correctOrder: 2 },
        { id: 'fa-s3', text: 'Reject raw-material or finished-product distractors.', correctOrder: 3 },
        { id: 'fa-s4', text: 'Confirm left-to-right role parity on option.', correctOrder: 4 },
      ],
      explanation: 'Role classification -> Functional verb -> Distractor rejection -> Direction parity.',
    },
  },
  {
    id: 'fa-task-4',
    type: 'conclusion_validation',
    title: 'Action Consistency',
    instructions: 'Evaluate the valid function for Knife : Cut :: Sieve : ?',
    data: {
      statementContext: 'A Knife performs the action Cut.',
      options: [
        { id: 'fa-o2', text: 'Flour', isCorrect: false },
        { id: 'fa-o1', text: 'Filter / Sift', isCorrect: true },
        { id: 'fa-o3', text: 'Wire', isCorrect: false },
        { id: 'fa-o4', text: 'Kitchen', isCorrect: false },
      ],
      explanation: 'Sieve is paired with its verb function (Filter / Sift), not Flour (substance).',
    },
  },
];

export const FUNCTIONAL_ANALOGY_PRACTICE_QUESTIONS: SubtopicSeedQuestion[] = [
  buildQuestion('fa-q-01', 'Functional Analogy', 'easy', 'Carpenter : Saw :: Cobbler : ?', ['Leather', 'Shoe', 'Awl', 'Rubber'], 2, 'Worker -> Tool: Awl is the Cobbler’s hand tool (Leather is substrate, Shoe is product).', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'tools-and-workers']),
  buildQuestion('fa-q-02', 'Functional Analogy', 'easy', 'Knife : Cut :: Shovel : ?', ['Dig', 'Soil', 'Metal', 'Garden'], 0, 'Tool -> Action: Knife cuts; Shovel digs.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('fa-q-03', 'Functional Analogy', 'easy', 'Chef : Kitchen :: Scientist : ?', ['Theory', 'Laboratory', 'Chemicals', 'Microscope'], 1, 'Worker -> Workplace: Chef works in Kitchen; Scientist works in Laboratory.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('fa-q-04', 'Functional Analogy', 'medium', 'Architect : Blueprint :: Author : ?', ['Pen', 'Manuscript', 'Paper', 'Printer'], 1, 'Creator -> Output draft: Architect produces Blueprint; Author produces Manuscript.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('fa-q-05', 'Functional Analogy', 'medium', 'Heart : Circulation :: Kidney : ?', ['Excretion', 'Digestion', 'Respiration', 'Locomotion'], 0, 'Organ -> Physiological Function: Heart handles Circulation; Kidney handles Excretion.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'general-science']),
  buildQuestion('fa-q-06', 'Functional Analogy', 'medium', 'Rudder : Ship :: Steering Wheel : ?', ['Road', 'Car', 'Driver', 'Brake'], 1, 'Directional control component -> Vehicle: Rudder steers a Ship; Steering Wheel steers a Car.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('fa-q-07', 'Functional Analogy', 'medium', 'Odometer : Distance :: Anemometer : ?', ['Wind Speed', 'Humidity', 'Pressure', 'Current'], 0, 'Instrument -> Measurement: Anemometer measures wind speed.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'instruments-and-measurements', 'general-science']),
  buildQuestion('fa-q-08', 'Functional Analogy', 'hard', 'Tailor : Scissors :: Lumberjack : ?', ['Forest', 'Timber', 'Axe', 'Woodcutter'], 2, 'Worker -> Tool: Tailor cuts cloth with Scissors; Lumberjack fells timber with Axe.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'tools-and-workers']),
  buildQuestion('fa-q-09', 'Functional Analogy', 'hard', 'Waiter : Restaurant :: Sailor : ?', ['Ocean', 'Anchor', 'Ship', 'Port'], 2, 'Worker -> Operational Venue: Waiter serves in a Restaurant; Sailor serves aboard a Ship.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability']),
  buildQuestion('fa-q-10', 'Functional Analogy', 'hard', 'Spectacles : Vision :: Hearing Aid : ?', ['Sound', 'Audition', 'Ear', 'Noise'], 1, 'Corrective device -> Restored faculty: Spectacles restore Vision; Hearing Aid restores Audition/Hearing.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'general-science']),
];

export const FUNCTIONAL_ANALOGY_PYQS: PYQItem[] = [
  buildPYQ('fa-pyq-01', 'SSC CGL Tier-1', 2023, 'Mason : Plumbline :: Surgeon : ?', ['Medicine', 'Scalpel', 'Hospital', 'Patient'], 1, 'Worker -> Signature Tool: Mason uses Plumbline; Surgeon uses Scalpel.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'tools-and-workers', 'ssc-cgl']),
  buildPYQ('fa-pyq-02', 'SSC CHSL', 2022, 'Needle : Sew :: Auger : ?', ['Bore', 'Grind', 'Sweep', 'Write'], 0, 'Tool -> Action: Needle is used to sew; Auger is used to bore holes.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('fa-pyq-03', 'RRB NTPC', 2021, 'Choreographer : Dance :: Dramatist : ?', ['Play', 'Stage', 'Actor', 'Music'], 0, 'Creator -> Work produced: Choreographer creates Dance; Dramatist creates Play.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('fa-pyq-04', 'IBPS PO Prelims', 2022, 'Thermostat : Temperature :: Carburetor : ?', ['Air-Fuel Mix', 'Voltage', 'Speed', 'Friction'], 0, 'Device -> Controlled parameter: Thermostat regulates temperature; Carburetor regulates air-fuel mix.', ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability', 'ibps-po']),
];

export const ANALOGY_SUBTOPIC_BUNDLES: Record<
  AnalogySubtopicKey,
  {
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
    practiceQuestions: SubtopicSeedQuestion[];
    pyqs: PYQItem[];
    tagSlugs: string[];
  }
> = {
  number_analogy: {
    nodeId: '59b77a65-6302-5b0d-9c97-c89dcce49fdc',
    slug: 'Number_Analogy',
    title: 'Number Analogy',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Analogy/Number_Analogy',
    serialNumber: '01.01.01.02',
    lessonId: 'adcb0000-0000-0000-0000-000000000012',
    topicId: 'adcb0000-0000-0000-0000-000000000011',
    summary: 'Powers, primes, ratios, digit transforms, and set analogies.',
    sequences: NUMBER_ANALOGY_SEQUENCES,
    tasks: NUMBER_ANALOGY_TASKS,
    practiceQuestions: NUMBER_ANALOGY_PRACTICE_QUESTIONS,
    pyqs: NUMBER_ANALOGY_PYQS,
    tagSlugs: ['number-analogy', 'analogy', 'analogy-format', 'reasoning-ability'],
  },
  alphabet_analogy: {
    nodeId: '2a7da100-9c74-5fff-9de9-c7b23632768d',
    slug: 'Alphabet_Analogy',
    title: 'Alphabet Analogy',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Analogy/Alphabet_Analogy',
    serialNumber: '01.01.01.03',
    lessonId: 'adcb0000-0000-0000-0000-000000000022',
    topicId: 'adcb0000-0000-0000-0000-000000000021',
    summary: 'EJOTY ranks, 27-complement opposites, progressive shifts, and cross swaps.',
    sequences: ALPHABET_ANALOGY_SEQUENCES,
    tasks: ALPHABET_ANALOGY_TASKS,
    practiceQuestions: ALPHABET_ANALOGY_PRACTICE_QUESTIONS,
    pyqs: ALPHABET_ANALOGY_PYQS,
    tagSlugs: ['alphabet-analogy', 'analogy', 'analogy-format', 'reasoning-ability'],
  },
  semantic_analogy: {
    nodeId: '2a3c4bd0-8342-5c2a-83ba-b67782efbc4a',
    slug: 'Semantic_Analogy',
    title: 'Semantic Analogy',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Analogy/Semantic_Analogy',
    serialNumber: '01.01.01.04',
    lessonId: 'adcb0000-0000-0000-0000-000000000032',
    topicId: 'adcb0000-0000-0000-0000-000000000031',
    summary: 'Degree escalation, synonym/antonym polarity, disciplines, and cause-effect links.',
    sequences: SEMANTIC_ANALOGY_SEQUENCES,
    tasks: SEMANTIC_ANALOGY_TASKS,
    practiceQuestions: SEMANTIC_ANALOGY_PRACTICE_QUESTIONS,
    pyqs: SEMANTIC_ANALOGY_PYQS,
    tagSlugs: ['semantic-analogy', 'analogy', 'analogy-format', 'reasoning-ability'],
  },
  functional_analogy: {
    nodeId: 'e1cdc72b-876d-5e04-90be-616c4c1b4ddf',
    slug: 'Functional_Analogy',
    title: 'Functional Analogy',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Analogy/Functional_Analogy',
    serialNumber: '01.01.01.05',
    lessonId: 'adcb0000-0000-0000-0000-000000000042',
    topicId: 'adcb0000-0000-0000-0000-000000000041',
    summary: 'Worker-tool, tool-action, organ-function, creator-product, and venue mappings.',
    sequences: FUNCTIONAL_ANALOGY_SEQUENCES,
    tasks: FUNCTIONAL_ANALOGY_TASKS,
    practiceQuestions: FUNCTIONAL_ANALOGY_PRACTICE_QUESTIONS,
    pyqs: FUNCTIONAL_ANALOGY_PYQS,
    tagSlugs: ['functional-analogy', 'analogy', 'analogy-format', 'reasoning-ability'],
  },
};

export function resolveAnalogySubtopicKey(titleOrPath: string): AnalogySubtopicKey | null {
  const lower = titleOrPath.toLowerCase();
  if (lower.includes('number_analogy') || lower.includes('number analogy')) return 'number_analogy';
  if (lower.includes('alphabet_analogy') || lower.includes('alphabet analogy')) return 'alphabet_analogy';
  if (lower.includes('semantic_analogy') || lower.includes('semantic analogy')) return 'semantic_analogy';
  if (lower.includes('functional_analogy') || lower.includes('functional analogy')) return 'functional_analogy';
  return null;
}

export function getAnalogySubtopicQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): { isCorrect: boolean; explanation: string | null; correctOptionId: string } | null {
  for (const bundle of Object.values(ANALOGY_SUBTOPIC_BUNDLES)) {
    const pq = bundle.practiceQuestions.find((q) => q.id === questionId);
    if (pq) {
      return {
        isCorrect: pq.correct_option_id === selectedOptionId,
        explanation: pq.explanation,
        correctOptionId: pq.correct_option_id,
      };
    }
    const pyq = bundle.pyqs.find((q) => q.id === questionId);
    if (pyq && pyq.correct_option_id) {
      return {
        isCorrect: pyq.correct_option_id === selectedOptionId,
        explanation: pyq.explanation || null,
        correctOptionId: pyq.correct_option_id,
      };
    }
  }
  return null;
}
