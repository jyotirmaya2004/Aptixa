import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface SeriesSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type SeriesSubtopicKey =
  | 'number_series'
  | 'alphabet_series'
  | 'alphanumeric_series'
  | 'continuous_pattern_series'
  | 'wrong_term_series';

const SERIES_NS_UUIDS = {
  number_series: {
    nodeId: 'b7e40111-1111-4111-8111-111111111101',
    lessonId: 'b7e40111-1111-4111-8111-222222222101',
    topicId: 'b7e40111-1111-4111-8111-333333333101',
  },
  alphabet_series: {
    nodeId: 'b7e40111-1111-4111-8111-111111111102',
    lessonId: 'b7e40111-1111-4111-8111-222222222102',
    topicId: 'b7e40111-1111-4111-8111-333333333102',
  },
  alphanumeric_series: {
    nodeId: 'b7e40111-1111-4111-8111-111111111103',
    lessonId: 'b7e40111-1111-4111-8111-222222222103',
    topicId: 'b7e40111-1111-4111-8111-333333333103',
  },
  continuous_pattern_series: {
    nodeId: 'b7e40111-1111-4111-8111-111111111104',
    lessonId: 'b7e40111-1111-4111-8111-222222222104',
    topicId: 'b7e40111-1111-4111-8111-333333333104',
  },
  wrong_term_series: {
    nodeId: 'b7e40111-1111-4111-8111-111111111105',
    lessonId: 'b7e40111-1111-4111-8111-222222222105',
    topicId: 'b7e40111-1111-4111-8111-333333333105',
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
): SeriesSeedQuestion {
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
// CHAPTER LEVEL OVERVIEW (Series Completion)
// =============================================================================

export const SERIES_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'ser-chap-hook',
    type: 'concept_hook',
    title: 'Series Completion',
    subtitle: 'All 5 Core Formats',
    content: {
      heroStatement: 'Every sequence obeys a repeatable growth, shift, or cycle rule.',
      explanation: 'Measure step rate first: gentle growth means differences; steep growth means multiplication or powers.',
      interactiveParts: [
        { label: 'Step Growth', text: 'Differences Δ₁ -> Δ₂ reveal polynomial rules', role: 'Arithmetic / AP' },
        { label: 'Jump & Cycle', text: 'Multiplication, powers, or repeating blocks', role: 'Geometric / Cyclic' },
      ],
    },
  },
  {
    id: 'ser-chap-cases',
    type: 'relationship_viz',
    title: 'All 5 Series Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any Series variation to inspect its governing rule and shortcut.',
      caseExplorer: {
        title: 'All Series Formats',
        cases: [
          {
            id: 'sc-num',
            label: 'Number Series',
            badge: 'Quantitative',
            rule: 'Check Difference Pyramid (Δ₁, Δ₂), ×n ± k, n²/n³ offsets, and Alternating sub-series.',
            example: '3, 7, 15, 31, 63, ? -> ×2 + 1 each step -> 127.',
            caution: 'Always verify at least 3 consecutive transitions before locking the rule.',
            color: 'blue',
          },
          {
            id: 'sc-alpha',
            label: 'Alphabet Series',
            badge: 'EJOTY',
            rule: 'Convert every letter to 1..26 (Z=26->A=1) and track column-wise rank steps.',
            example: 'ACE, FHJ, KMO, ? -> each position shifts +5 (+5,+5,+5) -> PRT.',
            caution: 'Remember cyclic wrap past Z (26 + 3 = 29 -> 3 = C).',
            color: 'emerald',
          },
          {
            id: 'sc-alnum',
            label: 'Alphanumeric Series',
            badge: 'Hybrid',
            rule: 'Decode letter streams and embedded numbers independently, then check letter-rank links.',
            example: 'B2E, D6H, F12K, ? -> Letters +2/+3; Number = 1st × constant or AP -> H20N.',
            caution: 'Verify whether the middle number equals Left+Right ranks or progressive AP.',
            color: 'coral',
          },
          {
            id: 'sc-cont',
            label: 'Continuous Pattern',
            badge: 'Blank Fill',
            rule: 'Count total positions (letters + blanks), factor into equal cycles (12 -> 3×4 or 4×3).',
            example: 'a_bc_ab_c -> 9 positions (3×3) repeating "abc" -> a b c | a b c | a b c.',
            caution: 'Watch for growing/cyclic patterns like a, ab, abc, abcd.',
            color: 'navy',
          },
          {
            id: 'sc-wrong',
            label: 'Wrong Term Series',
            badge: 'IBPS / SSC',
            rule: 'Locate which transition breaks two neighboring differences; the shared term is faulty.',
            example: '2, 5, 10, 18, 26, 37 -> Differences +3,+5,+8,+8,+11 should be +3,+5,+7,+9,+11 -> 18 is wrong (17).',
            caution: 'A single wrong term corrupts BOTH differences adjacent to it.',
            color: 'blue',
          },
        ],
      },
    },
  },
  {
    id: 'ser-chap-formula',
    type: 'formula_rule',
    title: 'Growth Rate Recognition Law',
    subtitle: '3-Second Diagnostic',
    content: {
      heroStatement: 'Match visual growth speed to the exact mathematical family',
      governingFormula: '\\Delta_k = T_{k+1} - T_k \\quad\\Big|\\quad \\text{Slow } \\Delta \\implies +,\\;\\; \\text{Fast Jump} \\implies \\times / n^p',
      formulaVariables: [
        { symbol: 'Δ₁, Δ₂', meaning: 'First and second differences expose AP or quadratic patterns' },
        { symbol: 'Alternating', meaning: 'Up-down-up oscillation splits into Odd and Even position tracks' },
      ],
      whenToUse: 'First 5 seconds on any Number or Wrong-Term Series.',
      whenNotToUse: 'Do not force single differences on rising-falling zigzag series.',
      simpleExample: '2, 6, 12, 20, 30 -> Δ₁ = 4, 6, 8, 10 (Δ₂ = +2) -> Next = 30 + 12 = 42',
    },
  },
  {
    id: 'ser-chap-comparison',
    type: 'comparison',
    title: 'Single Track vs Alternating',
    subtitle: 'Structural Diagnostic',
    content: {
      heroStatement: 'If a series rises and drops, split into alternating sub-series immediately.',
      comparisonLeft: {
        title: 'Monotonic Single Track',
        status: 'positive',
        items: [
          'Terms rise or fall smoothly',
          'Test Δ₁ -> Δ₂ pyramid or ×n ± k',
          'Every adjacent pair links directly',
        ],
      },
      comparisonRight: {
        title: 'Alternating Dual Track',
        status: 'negative',
        items: [
          'Values jump up then dip down',
          'Split T₁, T₃, T₅ and T₂, T₄, T₆',
          'Each odd/even track obeys its own rule',
        ],
      },
    },
  },
  {
    id: 'ser-chap-example',
    type: 'worked_example',
    title: 'Solved Chapter Problem',
    subtitle: 'SSC Diagnostic',
    content: {
      heroStatement: 'Solve a classic multiplicative progression in two passes',
      exampleProblem: {
        statement: 'Find the next term: 4, 9, 19, 39, 79, ?',
        steps: [
          { stepNumber: 1, title: 'Check Growth Ratio', explanation: 'Divide T₄ / T₃ (~2x) to detect ×2 multiplication immediately.' },
          { stepNumber: 2, title: 'Verify Exact Formula', explanation: '4×2+1=9, 9×2+1=19, 19×2+1=39, 39×2+1=79.', takeaway: '79 × 2 + 1 = 159' },
        ],
        finalAnswer: '159',
      },
    },
  },
  {
    id: 'ser-chap-summary',
    type: 'concept_summary',
    title: 'Series Completion Summary',
    subtitle: 'Quick Revision',
    content: {
      summaryData: {
        mainConcept: 'Read Growth Speed Before Guessing',
        governingRule: 'Use Δ₁/Δ₂ for gradual series, ×n±k for steep jumps, and block factoring for continuous letter strings.',
        importantExample: 'ab_a_ba_ -> 8 chars (4×2): abba | abba or 2-step mirror.',
        keyTakeaway: 'Verify at least three consecutive steps so an accidental early coincidence is eliminated.',
      },
    },
  },
];

export const SERIES_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ser-chap-task-1',
    type: 'match',
    title: 'Match Series Clue to Method',
    instructions: 'Pair each visual cue with its fastest solving method.',
    data: {
      matchPairs: [
        { id: 'sct1', left: 'Up-down oscillation', right: 'Split odd & even positions' },
        { id: 'sct2', left: 'Rapid 2x to 4x surge', right: 'Test ×n ± k multiplication' },
        { id: 'sct3', left: '12 blanks & letters', right: 'Factor into 3×4 or 4×3 cycles' },
        { id: 'sct4', left: 'Two adjacent wrong Δ steps', right: 'Inspect shared middle term' },
      ],
      explanation: 'Match growth behavior to the right solving family first.',
    },
  },
  {
    id: 'ser-chap-task-2',
    type: 'fill_missing',
    title: 'Quick Series Completion',
    instructions: 'Complete the multiplicative chain: 5, 11, 23, 47, ?',
    data: {
      sentenceWithBlank: '5 -> 11 -> 23 -> 47 -> [ ___ ]',
      missingOptions: [
        { id: 'sct2-o1', text: '91', isCorrect: false },
        { id: 'sct2-o2', text: '95', isCorrect: true },
        { id: 'sct2-o3', text: '96', isCorrect: false },
        { id: 'sct2-o4', text: '94', isCorrect: false },
      ],
      explanation: 'Each step follows ×2 + 1: 47 × 2 + 1 = 95.',
    },
  },
  {
    id: 'ser-chap-task-3',
    type: 'ordering',
    title: 'Rank Series Diagnostic Priority',
    instructions: 'Order the diagnostic checks from fastest initial glance to deeper tests:',
    data: {
      stepsToOrder: [
        { id: 'sci1', text: 'Scan for up-down oscillation (Alternating split)', correctOrder: 1 },
        { id: 'sci2', text: 'Check last term vs first term ratio (Slow Δ vs Fast ×n)', correctOrder: 2 },
        { id: 'sci3', text: 'Compute First & Second Difference Pyramid (Δ₁ -> Δ₂)', correctOrder: 3 },
        { id: 'sci4', text: 'Test Cube/Square landmarks (n³ ± n, n² ± n)', correctOrder: 4 },
      ],
      explanation: 'Visual oscillation and ratio scan eliminate brute-force arithmetic immediately.',
    },
  },
  {
    id: 'ser-chap-task-4',
    type: 'fill_missing',
    title: 'Continuous Block Factoring',
    instructions: 'Choose the cleanest equal partition sizes for a 15-character continuous letter series:',
    data: {
      sentenceWithBlank: '15 positions cleanly split into [ ___ ] equal cyclic blocks',
      missingOptions: [
        { id: 'sct4-o1', text: '4 × 4', isCorrect: false },
        { id: 'sct4-o2', text: '2 × 7', isCorrect: false },
        { id: 'sct4-o3', text: '3 × 5 or 5 × 3', isCorrect: true },
        { id: 'sct4-o4', text: '6 × 3', isCorrect: false },
      ],
      explanation: 'Factor total length 15 = 3 × 5 or 5 × 3 to expose repeating cycle blocks.',
    },
  },
];

// =============================================================================
// 1. NUMBER SERIES
// =============================================================================

export const NUMBER_SERIES_SEQUENCES: VisualSequence[] = [
  {
    id: 'ns-hook',
    type: 'concept_hook',
    title: 'Number Series',
    subtitle: '5 Core Numerical Engines',
    content: {
      heroStatement: 'Every SSC, Banking, and CSAT number series comes from 5 structural engines.',
      explanation: 'Stop brute-forcing arithmetic—classify the growth shape in 3 seconds.',
      interactiveParts: [
        { label: 'Step Differences', text: 'AP Δ₁ or Quadratic Δ₂ pyramid', role: 'Slow Growth' },
        { label: 'Hybrid & Powers', text: '×n ± k, n²/n³ ± n, or Alternating', role: 'Fast / Zigzag' },
      ],
    },
  },
  {
    id: 'ns-all-cases',
    type: 'relationship_viz',
    title: 'All Number Series Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Explore all 5 Number Series exam templates.',
      caseExplorer: {
        title: '5 Number Series Types',
        cases: [
          {
            id: 'ns-diff',
            label: 'Double Difference (Δ₂)',
            badge: 'Most Common',
            rule: 'When first differences Δ₁ are not constant, take second differences Δ₂.',
            example: '2, 5, 11, 20, 32, ? -> Δ₁ = +3, +6, +9, +12 (+3 step) -> +15 -> 47.',
            caution: 'Always go down to Δ₂ before abandoning difference checks.',
            color: 'blue',
          },
          {
            id: 'ns-mult',
            label: 'Multiply & Offset (×n ± k)',
            badge: 'Steep Growth',
            rule: 'Check fixed multiplier (×2 ± k) or rising multiplier (×1+1, ×2+2, ×3+3).',
            example: '3, 4, 10, 33, 136, ? -> ×1+1, ×2+2, ×3+3, ×4+4 -> 136×5+5 = 685.',
            caution: 'Rising fractional multipliers (×0.5, ×1, ×1.5, ×2) dip between T₁ and T₂!',
            color: 'coral',
          },
          {
            id: 'ns-pow',
            label: 'Square & Cube Offsets',
            badge: 'High Frequency',
            rule: 'Memorize n² ± n and n³ ± n near landmarks (2, 6, 12, 20, 30; 0, 7, 26, 63, 124).',
            example: '2, 12, 36, 80, 150, ? -> n³ + n²: 1+1, 8+4, 27+9, 64+16, 125+25 -> 6³+6² = 252.',
            caution: 'Spotting 12, 30, 68, 130, 222 instantly saves 40 seconds.',
            color: 'emerald',
          },
          {
            id: 'ns-alt',
            label: 'Alternating Sub-Series',
            badge: 'Zigzag Clue',
            rule: 'Follow Odd positions (T₁, T₃, T₅) and Even positions (T₂, T₄, T₆) separately.',
            example: '10, 22, 13, 19, 16, 16, ? -> Odd +3 (10,13,16,19), Even -3 (22,19,16) -> 19.',
            caution: 'Alternating series always alternate up-down or repeat adjacent anchor values.',
            color: 'navy',
          },
          {
            id: 'ns-prime',
            label: 'Prime & Fibonacci Chains',
            badge: 'CSAT Favorite',
            rule: 'Primes (+2,+3,+5,+7,+11) or previous-two sum (Tₙ = Tₙ₋₁ + Tₙ₋₂).',
            example: '4, 5, 9, 14, 23, 37, ? -> 23 + 37 = 60.',
            caution: 'When differences equal prior terms of the series itself, it is Fibonacci.',
            color: 'blue',
          },
        ],
      },
    },
  },
  {
    id: 'ns-formula',
    type: 'formula_rule',
    title: 'Benchmark Number Series Laws',
    subtitle: 'Must-Know Shortcuts',
    content: {
      heroStatement: 'Three algebraic shortcuts cover over 70% of SSC and IBPS series',
      governingFormula: 'T_n = n^2 \\pm n \\quad\\Big|\\quad T_n = n^3 \\pm n \\quad\\Big|\\quad T_{n+1} = T_n \\cdot k \\pm d',
      formulaVariables: [
        { symbol: 'n² + n', meaning: '2, 6, 12, 20, 30, 42, 56, 72 (Product of consecutive integers n(n+1))' },
        { symbol: 'n³ - n', meaning: '0, 6, 24, 60, 120, 210, 336 (Consecutive triplet product (n-1)n(n+1))' },
      ],
      whenToUse: 'Whenever series jumps cleanly past 100 within 4-5 terms.',
      whenNotToUse: 'Not needed if Δ₁ is already a small prime or even AP.',
      simpleExample: '0, 6, 24, 60, 120 -> 1³-1, 2³-2, 3³-3, 4³-4, 5³-5 -> 6³-6 = 210',
    },
  },
  {
    id: 'ns-comparison',
    type: 'comparison',
    title: 'Rising Integer vs 0.5 Step',
    subtitle: 'Banking Trap Check',
    content: {
      heroStatement: 'If T₂ drops cleanly to ~half of T₁ and then climbs rapidly, test ×0.5, ×1, ×1.5, ×2.',
      comparisonLeft: {
        title: 'Dip-Then-Surge (×0.5 Pattern)',
        status: 'positive',
        items: [
          'T₂ is equal to or slightly less than T₁',
          'Example: 12, 6, 6, 9, 18, 45',
          'Multipliers increase by +0.5 each step',
        ],
      },
      comparisonRight: {
        title: 'Uniform Growth (×1, ×2, ×3)',
        status: 'negative',
        items: [
          'Terms grow strictly larger every step',
          'Example: 4, 5, 12, 39, 160',
          'Multipliers are ×1+1, ×2+2, ×3+3, ×4+4',
        ],
      },
    },
  },
  {
    id: 'ns-worked',
    type: 'worked_example',
    title: 'Solved Double-Difference & Power',
    subtitle: 'SSC CGL Model',
    content: {
      exampleProblem: {
        statement: 'Find the missing number: 3, 10, 29, 66, 127, ?',
        steps: [
          { stepNumber: 1, title: 'Compare Cube Landmarks', explanation: '1³+2=3, 2³+2=10, 3³+2=29, 4³+2=66, 5³+2=127.' },
          { stepNumber: 2, title: 'Apply Next Term (n=6)', explanation: '6³ + 2 = 216 + 2 = 218.', takeaway: 'Check ±2 distance from cubes on sight.' },
        ],
        finalAnswer: '218',
      },
    },
  },
  {
    id: 'ns-recall',
    type: 'active_recall',
    title: 'Speed Recall Check',
    subtitle: 'Mental Pattern Test',
    content: {
      recallChallenge: {
        prompt: 'Analyze: 12, 6, 6, 9, 18, ?',
        question: 'Why does T₂ drop to half of T₁ here?',
        answer: 'Half-step progressive multiplication: ×0.5, ×1, ×1.5, ×2, ×2.5',
        explanation: '12×0.5=6, 6×1=6, 6×1.5=9, 9×2=18 -> 18 × 2.5 = 45.',
      },
    },
  },
  {
    id: 'ns-summary',
    type: 'concept_summary',
    title: 'Number Series Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Difference Pyramid -> Multiplication -> Cube Landmarks',
        governingRule: 'Check Δ₁/Δ₂ first; test ×k±d when last term > 5× first term; split alternating zigzags.',
        importantExample: '1, 2, 6, 15, 31, 56 -> Δ₁ = 1², 2², 3², 4², 5² -> 56 + 36 = 92.',
        keyTakeaway: 'Square differences (+1, +4, +9, +16, +25) are among the top 3 exam patterns.',
      },
    },
  },
];

export const NUMBER_SERIES_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ns-task-1',
    type: 'match',
    title: 'Match Sequence to Formula',
    instructions: 'Link each classic sequence stem to its exact rule.',
    data: {
      matchPairs: [
        { id: 'nst1', left: '0, 6, 24, 60, 120', right: 'n³ - n' },
        { id: 'nst2', left: '16, 8, 8, 12, 24', right: '×0.5, ×1, ×1.5, ×2' },
        { id: 'nst3', left: '2, 6, 12, 20, 30', right: 'n² + n' },
        { id: 'nst4', left: '3, 5, 8, 13, 21', right: 'Fibonacci Sum' },
      ],
      explanation: 'Recognize cube landmarks (n³-n) and fractional steps immediately.',
    },
  },
  {
    id: 'ns-task-2',
    type: 'fill_missing',
    title: 'Square Difference Series',
    instructions: 'Solve by computing first differences Δ₁:',
    data: {
      sentenceWithBlank: '4, 5, 9, 18, 34, [ ___ ]',
      missingOptions: [
        { id: 'nst2-o1', text: '58', isCorrect: false },
        { id: 'nst2-o2', text: '61', isCorrect: false },
        { id: 'nst2-o3', text: '59', isCorrect: true },
        { id: 'nst2-o4', text: '64', isCorrect: false },
      ],
      explanation: 'Differences are +1 (1²), +4 (2²), +9 (3²), +16 (4²) -> next is +25 (5²) -> 34 + 25 = 59.',
    },
  },
  {
    id: 'ns-task-3',
    type: 'conclusion_validation',
    title: 'Verify Series Growth Logic',
    instructions: 'Evaluate conclusions on the sequence: 10, 5, 5, 7.5, 15, ?',
    data: {
      statementContext: 'Series: 10, 5, 5, 7.5, 15, ?',
      conclusions: ['I. Pattern multiplies by 0.5, 1, 1.5, 2, 2.5', 'II. Next term is 37.5'],
      options: [
        { id: 'nst3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'nst3-o2', text: 'Both I and II follow', isCorrect: true },
        { id: 'nst3-o3', text: 'Only Conclusion II', isCorrect: false },
        { id: 'nst3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: '15 × 2.5 = 37.5, so both the multiplier step and final output follow.',
    },
  },
  {
    id: 'ns-task-4',
    type: 'fill_missing',
    title: 'Alternating Two-Track Series',
    instructions: 'Find the missing value using odd/even positions:',
    data: {
      sentenceWithBlank: '7, 25, 11, 21, 15, 17, [ ___ ]',
      missingOptions: [
        { id: 'nst4-o1', text: '13', isCorrect: false },
        { id: 'nst4-o2', text: '19', isCorrect: true },
        { id: 'nst4-o3', text: '18', isCorrect: false },
        { id: 'nst4-o4', text: '21', isCorrect: false },
      ],
      explanation: 'Odd track (7, 11, 15, ?) increases by +4 each time -> 15 + 4 = 19.',
    },
  },
];

export const NUMBER_SERIES_PRACTICE: SeriesSeedQuestion[] = [
  buildQuestion('ns-q-01', 'Number Series', 'easy', 'Find the missing number: 5, 9, 17, 29, 45, ?', ['60', '65', '68', '70'], 1, 'First differences are +4, +8, +12, +16 (+4 AP) -> next +20 -> 45 + 20 = 65.', ['number-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('ns-q-02', 'Number Series', 'easy', 'Find the missing number: 3, 10, 29, 66, 127, ?', ['216', '218', '220', '224'], 1, 'Rule is n³ + 2: 1³+2=3, 2³+2=10, 3³+2=29, 4³+2=66, 5³+2=127 -> 6³+2 = 218.', ['number-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('ns-q-03', 'Number Series', 'easy', 'Complete the series: 7, 14, 42, 168, ?', ['840', '672', '750', '504'], 0, 'Multipliers step by +1: ×2, ×3, ×4, ×5 -> 168 × 5 = 840.', ['number-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('ns-q-04', 'Number Series', 'medium', 'Find the missing term: 4, 18, 48, 100, 180, ?', ['294', '280', '290', '256'], 0, 'Rule is n³ - n²: 2³-2²=4, 3³-3²=18, 4³-4²=48, 5³-5²=100, 6³-6²=180 -> 7³-7² = 343 - 49 = 294.', ['number-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('ns-q-05', 'Number Series', 'medium', 'Complete the series: 12, 6, 6, 9, 18, ?', ['36', '42', '45', '54'], 2, 'Multipliers grow by +0.5: ×0.5, ×1, ×1.5, ×2, ×2.5 -> 18 × 2.5 = 45.', ['number-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('ns-q-06', 'Number Series', 'medium', 'Find the missing number: 2, 5, 11, 23, 47, ?', ['93', '95', '96', '99'], 1, 'Each term doubles and adds 1 (×2 + 1): 47 × 2 + 1 = 95.', ['number-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('ns-q-07', 'Number Series', 'medium', 'Complete the alternating series: 8, 24, 12, 36, 18, 54, ?', ['27', '30', '24', '21'], 0, 'Pattern alternates ×3 then ÷2: 8×3=24, 24÷2=12, 12×3=36, 36÷2=18, 18×3=54 -> 54÷2 = 27.', ['number-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('ns-q-08', 'Number Series', 'hard', 'Find the next number: 2, 6, 21, 88, 445, ?', ['2676', '2670', '2225', '2664'], 0, 'Every step follows ×k + k for k = 2, 3, 4, 5, 6: 2×2+2=6, 6×3+3=21, 21×4+4=88, 88×5+5=445 -> 445×6+6 = 2676.', ['number-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('ns-q-09', 'Number Series', 'hard', 'Find the missing number: 6, 13, 28, 59, ?', ['118', '120', '122', '124'], 2, 'Progressive addition to ×2: 6×2+1=13, 13×2+2=28, 28×2+3=59 -> 59×2+4 = 122.', ['number-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('ns-q-10', 'Number Series', 'hard', 'Find the next prime-gap term: 11, 13, 16, 21, 28, ?', ['37', '39', '41', '35'], 1, 'Differences are consecutive primes: +2, +3, +5, +7 -> next +11 -> 28 + 11 = 39.', ['number-series', 'series-completion', 'reasoning-ability']),
];

export const NUMBER_SERIES_PYQS: PYQItem[] = [
  buildPYQ('ns-pyq-01', 'SSC CGL Tier-1', 2023, 'Which number will replace the question mark (?) in the following series? 14, 17, 23, 32, 44, ?', ['58', '59', '60', '61'], 1, 'Differences are +3, +6, +9, +12 (+3 arithmetic progression) -> next +15 -> 44 + 15 = 59.', ['number-series', 'series-completion', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('ns-pyq-02', 'SSC CHSL', 2023, 'Select the missing number: 5, 12, 26, 54, 110, ?', ['220', '222', '224', '218'], 1, 'Each step is ×2 + 2: 5×2+2=12, 12×2+2=26, 26×2+2=54, 54×2+2=110 -> 110×2+2 = 222.', ['number-series', 'series-completion', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('ns-pyq-03', 'IBPS PO Prelims', 2022, 'What will come in place of question mark (?)? 18, 9, 9, 13.5, 27, ?', ['67.5', '54', '81', '64.5'], 0, 'Multipliers step by +0.5: ×0.5, ×1, ×1.5, ×2, ×2.5 -> 27 × 2.5 = 67.5.', ['number-series', 'series-completion', 'reasoning-ability', 'ibps-po']),
  buildPYQ('ns-pyq-04', 'UPSC CSAT', 2022, 'Consider the sequence: 2, 6, 12, 20, 30, 42, ?. What is the next term?', ['52', '54', '56', '58'], 2, 'Pattern n(n+1): 1×2, 2×3, 3×4, 4×5, 5×6, 6×7 -> next is 7×8 = 56.', ['number-series', 'series-completion', 'reasoning-ability', 'upsc-csat']),
];

// =============================================================================
// 2. ALPHABET SERIES
// =============================================================================

export const ALPHABET_SERIES_SEQUENCES: VisualSequence[] = [
  {
    id: 'as-hook',
    type: 'concept_hook',
    title: 'Alphabet Series',
    subtitle: 'Column-Wise Rank Progression',
    content: {
      heroStatement: 'Multi-letter series are simply parallel single-number streams.',
      explanation: 'Never compare adjacent letters inside the first term—track Position 1 across terms, then Position 2, then Position 3.',
      interactiveParts: [
        { label: 'Vertical Alignment', text: 'Track 1st->1st->1st before reading horizontally', role: 'Fast Scan' },
        { label: 'Wrap Arithmetic', text: '26 + k wraps cleanly past Z back to A', role: 'Cyclic Mod-26' },
      ],
    },
  },
  {
    id: 'as-all-cases',
    type: 'relationship_viz',
    title: 'All Alphabet Series Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any Alphabet Series template to see its positional pattern.',
      caseExplorer: {
        title: '5 Alphabet Series Variations',
        cases: [
          {
            id: 'as-uniform',
            label: 'Uniform Rank Shift',
            badge: 'Direct',
            rule: 'Every column shifts by a fixed step (+k or -k) across all terms.',
            example: 'BCE, FHJ, JMO -> Col1 (+4), Col2 (+5), Col3 (+5) -> NRT.',
            caution: 'Do not assume all 3 columns share the same step size.',
            color: 'blue',
          },
          {
            id: 'as-prog',
            label: 'Progressive Gap (+1,+2,+3)',
            badge: 'Ascending Gap',
            rule: 'Gaps expand step-by-step across consecutive terms.',
            example: 'A, B, D, G, K, ? -> +1, +2, +3, +4, +5 -> P(16).',
            caution: 'Write exact ranks whenever an early gap looks irregular.',
            color: 'emerald',
          },
          {
            id: 'as-chain',
            label: 'End-to-Start Linking',
            badge: 'Chained Blocks',
            rule: 'The last letter of one cluster feeds the first letter of the next.',
            example: 'ABC, CDE, EFG, GHI -> starts on previous cluster end -> GHI.',
            caution: 'Check overlap transitions between successive clusters.',
            color: 'coral',
          },
          {
            id: 'as-opp',
            label: 'Opposite Pair Drift',
            badge: 'Sum 27',
            rule: '1st and 2nd letters remain opposite complements while advancing (+k, -k).',
            example: 'AZ, CX, EV, GT -> +2 / -2 -> IR.',
            caution: 'Notice +k on forward letter guarantees -k on its complement.',
            color: 'navy',
          },
          {
            id: 'as-cyc',
            label: 'Cyclic Wrap Past Z',
            badge: 'Mod-26',
            rule: 'Add shift to Z(26) and subtract 26 cleanly to continue past A(1).',
            example: 'W(23), B(2), G(7), L(12) -> constant +5 wrap -> next Q(17).',
            caution: 'Z + 1 = A (rank 27 -> 1), not 0.',
            color: 'blue',
          },
        ],
      },
    },
  },
  {
    id: 'as-formula',
    type: 'formula_rule',
    title: 'EJOTY Columnar Mapping Law',
    subtitle: 'Mod-26 Positional Arithmetic',
    content: {
      heroStatement: 'Convert multi-letter clusters column-by-column using mod-26 shift math',
      governingFormula: 'R_{next} = ((R_{curr} - 1 + s) \\bmod 26) + 1',
      formulaVariables: [
        { symbol: 'EJOTY', meaning: 'Anchor letters: E(5), J(10), O(15), T(20), Y(25)' },
        { symbol: 's', meaning: 'Column step (may be constant, alternating, or +1/+2/+3 progressive)' },
      ],
      whenToUse: 'All 1-letter to 4-letter Alphabet Series questions.',
      whenNotToUse: 'If blanks appear between repeated single letters like a_bb_, use Block Factoring.',
      simpleExample: 'X(24) + 5 = 29 -> 29 - 26 = 3 (C)',
    },
  },
  {
    id: 'as-comparison',
    type: 'comparison',
    title: 'Column Shift vs Internal Word Gap',
    subtitle: 'Speed Strategy',
    content: {
      heroStatement: 'Solve column 1 first—it eliminates 2 to 3 distractors immediately.',
      comparisonLeft: {
        title: 'Column-First Decoding (Best)',
        status: 'positive',
        items: [
          'Compares 1st->1st->1st vertically',
          'Catches +3 / -2 mixed columns fast',
          'Eliminates 3 options using only letter 1',
        ],
      },
      comparisonRight: {
        title: 'Within-Word Decoding',
        status: 'negative',
        items: [
          'Checks internal gaps inside each cluster',
          'Leaves multiple distractors matching gaps',
          'Slower under 45-second SSC pacing',
        ],
      },
    },
  },
  {
    id: 'as-worked',
    type: 'worked_example',
    title: 'Solved Wrap + Mixed Sign Problem',
    subtitle: 'SSC Tier-1 Style',
    content: {
      exampleProblem: {
        statement: 'Complete: BYA, DWZ, FUY, HSX, ?',
        steps: [
          { stepNumber: 1, title: 'Column 1 Shift (+2)', explanation: 'B(2), D(4), F(6), H(8) -> J(10).' },
          { stepNumber: 2, title: 'Columns 2 & 3 (-2 and -1)', explanation: 'Col2: Y, W, U, S -> Q(17); Col3: A, Z, Y, X -> W.', takeaway: 'Combined cluster: JQW' },
        ],
        finalAnswer: 'JQW',
      },
    },
  },
  {
    id: 'as-recall',
    type: 'active_recall',
    title: 'Cyclic Wrap Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Cyclic Mod-26 Check',
        question: 'In a +4 forward alphabet series, what letter immediately follows Y(25)?',
        answer: 'C (rank 3)',
        explanation: 'Y(25) + 4 = 29 -> 29 - 26 = 3 -> C.',
      },
    },
  },
  {
    id: 'as-summary',
    type: 'concept_summary',
    title: 'Alphabet Series Summary',
    subtitle: 'Quick Revision',
    content: {
      summaryData: {
        mainConcept: 'Columnar Rank Arithmetic',
        governingRule: 'Track Col 1, Col 2, and Col 3 separately using EJOTY ranks and mod-26 wrap.',
        importantExample: 'AZ, CX, EV, GT -> Col1 +2 (I), Col2 -2 (R) -> IR.',
        keyTakeaway: 'Eliminate wrong options early right after decoding Column 1.',
      },
    },
  },
];

export const ALPHABET_SERIES_TASKS: InteractiveTaskItem[] = [
  {
    id: 'as-task-1',
    type: 'match',
    title: 'Match Cluster Series to Rule',
    instructions: 'Connect each letter sequence with its positional transition.',
    data: {
      matchPairs: [
        { id: 'ast1', left: 'A, D, G, J', right: 'Constant +3 forward' },
        { id: 'ast2', left: 'Z, W, T, Q', right: 'Constant -3 backward' },
        { id: 'ast3', left: 'A, B, D, G, K', right: 'Progressive +1,+2,+3,+4' },
        { id: 'ast4', left: 'AZ, CX, EV, GT', right: 'Opposite Pair +2/-2' },
      ],
      explanation: 'Verify step direction across 3 consecutive terms.',
    },
  },
  {
    id: 'as-task-2',
    type: 'fill_missing',
    title: 'Cyclic Wrap Series',
    instructions: 'Compute the next letter wrapping around Z:',
    data: {
      sentenceWithBlank: 'W, A, E, I, [ ___ ]',
      missingOptions: [
        { id: 'ast2-o1', text: 'N', isCorrect: false },
        { id: 'ast2-o2', text: 'M', isCorrect: true },
        { id: 'ast2-o3', text: 'L', isCorrect: false },
        { id: 'ast2-o4', text: 'O', isCorrect: false },
      ],
      explanation: 'Constant +4 with Z->A wrap: I(9) + 4 = M(13).',
    },
  },
  {
    id: 'as-task-3',
    type: 'ordering',
    title: 'Sort Letter Ranks Ascending',
    instructions: 'Arrange the EJOTY anchor milestones in increasing positional rank (5 to 25):',
    data: {
      stepsToOrder: [
        { id: 'asi1', text: 'E (5)', correctOrder: 1 },
        { id: 'asi2', text: 'J (10)', correctOrder: 2 },
        { id: 'asi3', text: 'O (15)', correctOrder: 3 },
        { id: 'asi4', text: 'T (20)', correctOrder: 4 },
        { id: 'asi5', text: 'Y (25)', correctOrder: 5 },
      ],
      explanation: 'EJOTY gives 5-letter spacing across the entire alphabet.',
    },
  },
  {
    id: 'as-task-4',
    type: 'fill_missing',
    title: 'Three-Column Transition',
    instructions: 'Find the next cluster using column shifts:',
    data: {
      sentenceWithBlank: 'CEG, FHL, IKQ, [ ___ ]',
      missingOptions: [
        { id: 'ast4-o1', text: 'LMW', isCorrect: false },
        { id: 'ast4-o2', text: 'KNV', isCorrect: false },
        { id: 'ast4-o3', text: 'LNV', isCorrect: true },
        { id: 'ast4-o4', text: 'LNT', isCorrect: false },
      ],
      explanation: 'Col1 +3 (I->L), Col2 +3 (K->N), Col3 +5 (G->L->Q->V) -> LNV.',
    },
  },
];

export const ALPHABET_SERIES_PRACTICE: SeriesSeedQuestion[] = [
  buildQuestion('as-q-01', 'Alphabet Series', 'easy', 'Complete the series: ACE, FHJ, KMO, ?', ['PRT', 'PSU', 'QRT', 'ORT'], 0, 'Each column steps by +5: K(11)+5=P(16), M(13)+5=R(18), O(15)+5=T(20) -> PRT.', ['alphabet-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('as-q-02', 'Alphabet Series', 'easy', 'Find the next letter: A, C, F, J, O, ?', ['T', 'U', 'V', 'S'], 1, 'Gaps increase progressively: +2, +3, +4, +5 -> next +6 -> O(15)+6 = U(21).', ['alphabet-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('as-q-03', 'Alphabet Series', 'easy', 'Complete the opposite-pair series: AZ, CX, EV, GT, ?', ['HS', 'IR', 'JQ', 'KP'], 1, 'Col 1 steps +2 (A,C,E,G -> I); Col 2 steps -2 (Z,X,V,T -> R) -> IR.', ['alphabet-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('as-q-04', 'Alphabet Series', 'medium', 'Complete the wrap-around series: U, Z, E, J, ?', ['O', 'P', 'N', 'Q'], 0, 'Constant +5 step with Z wrap: U(21)+5=Z(26), Z+5=E(5), E+5=J(10), J+5 = O(15).', ['alphabet-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('as-q-05', 'Alphabet Series', 'medium', 'Find the missing cluster: BDF, HJL, NPR, ?', ['TVX', 'SUV', 'UWY', 'SVX'], 0, 'All 3 columns advance by +6: N(14)+6=T(20), P(16)+6=V(22), R(18)+6=X(24) -> TVX.', ['alphabet-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('as-q-06', 'Alphabet Series', 'medium', 'Complete the mixed-direction series: ZAY, XCW, VEU, ?', ['TGS', 'THS', 'SGR', 'UFT'], 0, 'Col 1: -2 (V->T), Col 2: +2 (E->G), Col 3: -2 (U->S) -> TGS.', ['alphabet-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('as-q-07', 'Alphabet Series', 'medium', 'Find the next cluster: ADG, GJM, MPS, ?', ['SVY', 'SUX', 'TVY', 'SWY'], 0, 'Every column shifts +6 across clusters (and internal gaps are +3,+3): M+6=S, P+6=V, S+6=Y -> SVY.', ['alphabet-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('as-q-08', 'Alphabet Series', 'hard', 'Complete the sequence: KMN, OLQ, SKT, WJW, ?', ['AIZ', 'BIZ', 'AHY', 'ZJY'], 0, 'Col1 +4 (W23+4=A1), Col2 -1 (J10-1=I9), Col3 +3 (W23+3=Z26) -> AIZ.', ['alphabet-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('as-q-09', 'Alphabet Series', 'hard', 'Find the missing term: AB, DE, HI, MN, ?', ['ST', 'RS', 'TU', 'UV'], 0, 'Starts jump +3,+4,+5,+6 (A1+3=D4+4=H8+5=M13+6=S19) with +1 consecutive second letter -> ST.', ['alphabet-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('as-q-10', 'Alphabet Series', 'hard', 'Complete the series: QPO, NML, KJI, ?, EDC', ['HGF', 'IHG', 'GFE', 'JIH'], 0, 'Col steps by -3 vertically while reversing 3 consecutive letters inside: HGF.', ['alphabet-series', 'series-completion', 'reasoning-ability']),
];

export const ALPHABET_SERIES_PYQS: PYQItem[] = [
  buildPYQ('as-pyq-01', 'SSC CGL Tier-1', 2023, 'Select the letter-cluster that replaces (?): BYW, DUX, FQY, HMZ, ?', ['JIA', 'KIB', 'JJA', 'IJA'], 0, 'Col1 +2 (H->J), Col2 -4 (M13-4=I9), Col3 +1 wrap (Z->A) -> JIA.', ['alphabet-series', 'series-completion', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('as-pyq-02', 'SSC CHSL', 2022, 'Which letter will replace (?)? B, E, I, N, T, ?', ['A', 'Z', 'B', 'Y'], 0, 'Gaps +3, +4, +5, +6 -> next +7 -> T(20) + 7 = 27 -> A(1).', ['alphabet-series', 'series-completion', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('as-pyq-03', 'RRB NTPC', 2021, 'Complete the letter series: CX, FU, IR, LO, ?', ['OL', 'NM', 'PK', 'MN'], 0, 'Col1 +3 (L12+3=O15) and Col2 -3 (O15-3=L12) keeping sum 27 -> OL.', ['alphabet-series', 'series-completion', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('as-pyq-04', 'UPSC CSAT', 2023, 'Consider the sequence ABC, BDF, CFI, DHL, ?. Find the missing term:', ['EJO', 'EIM', 'FJO', 'EKP'], 0, 'Term k uses multiples k, 2k, 3k -> 5th term uses 5(E), 10(J), 15(O) -> EJO.', ['alphabet-series', 'series-completion', 'reasoning-ability', 'upsc-csat']),
];

// =============================================================================
// 3. ALPHANUMERIC SERIES
// =============================================================================

export const ALPHANUMERIC_SERIES_SEQUENCES: VisualSequence[] = [
  {
    id: 'an-hook',
    type: 'concept_hook',
    title: 'Alphanumeric Series',
    subtitle: 'Coupled Stream Decoding',
    content: {
      heroStatement: 'Separate Letters, Numbers, and Symbols—then check if the number derives from letter ranks.',
      explanation: 'Sometimes streams advance independently; harder SSC/Banking sets compute the number directly from letter EJOTY ranks.',
      interactiveParts: [
        { label: 'Independent Tracks', text: 'Letters follow +2 while numbers follow ×2 or AP', role: 'Parallel Mode' },
        { label: 'Linked Formula', text: 'Middle number = Sum, Product, or Difference of outer letters', role: 'Derived Mode' },
      ],
    },
  },
  {
    id: 'an-all-cases',
    type: 'relationship_viz',
    title: 'All Alphanumeric Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any Alphanumeric variation to see how letters and numbers interact.',
      caseExplorer: {
        title: '4 Alphanumeric Models',
        cases: [
          {
            id: 'an-ind',
            label: 'Parallel Independent Tracks',
            badge: 'SSC CGL',
            rule: 'Letter column shifts by +k/-k while the number column obeys its own AP/square/cube.',
            example: 'A4C, D9F, G16I -> Letters +3; Numbers 2², 3², 4² -> J25L.',
            caution: 'Always check number stream first if all options use the same starting letter.',
            color: 'blue',
          },
          {
            id: 'an-sum',
            label: 'Derived Rank Sum / Product',
            badge: 'Hard Tier',
            rule: 'Embedded integer equals Sum or Product of accompanying letter ranks.',
            example: 'B(2)E(5) -> B7E, D(4)G(7) -> D11G, F(6)I(9) -> F15I.',
            caution: 'Test outer-letter rank sum whenever numbers look irregular across terms.',
            color: 'coral',
          },
          {
            id: 'an-mat',
            label: 'IBPS String Scanning',
            badge: 'Banking',
            rule: 'Answer positional queries ("5th to the left of 12th from right") on mixed symbol strings.',
            example: 'Same direction -> Subtract positions; Opposite directions -> Add positions.',
            caution: 'Always count from the direction mentioned at the END of the English sentence.',
            color: 'emerald',
          },
          {
            id: 'an-alt',
            label: 'Swapping Letter-Number Order',
            badge: 'Positional Shift',
            rule: 'Letter and number trade left/right slots step-by-step.',
            example: 'A2, 4C, E8, 16G -> Alternating L-N / N-L order +2 letters / ×2 numbers -> I32.',
            caution: 'Notice order flip (A2 vs 4C) before choosing options.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'an-formula',
    type: 'formula_rule',
    title: 'IBPS String Direction Rule',
    subtitle: '0-Error Scanning Shortcut',
    content: {
      heroStatement: 'Combine Left/Right distances mathematically before touching the string',
      governingFormula: '\\text{Opposite (Left + Right)} \\implies \\text{ADD} \\quad\\Big|\\quad \\text{Same (L-L / R-R)} \\implies \\text{SUBTRACT}',
      formulaVariables: [
        { symbol: 'Anchor End', meaning: 'Always count final position from the LAST direction stated in the question' },
        { symbol: 'Rank Link', meaning: 'Number in L_n R clusters often equals rank(L) + rank(R) or difference' },
      ],
      whenToUse: 'Any Banking Alphanumeric-Symbol string question.',
      whenNotToUse: 'Only valid when positions count from ends of one fixed string.',
      simpleExample: '"4th left of 10th from right" (Opposite) -> 4 + 10 = 14th from RIGHT',
    },
  },
  {
    id: 'an-comparison',
    type: 'comparison',
    title: 'Same End vs Opposite Ends',
    subtitle: 'Banking String Trap',
    content: {
      heroStatement: 'Opposite = Add; Same = Subtract; always count from the final phrase direction.',
      comparisonLeft: {
        title: 'Opposite Sides (Add)',
        status: 'positive',
        items: [
          '4th to the LEFT of 11th from RIGHT',
          'Operation: 11 + 4 = 15th from RIGHT',
          'Positions cross inward without canceling',
        ],
      },
      comparisonRight: {
        title: 'Same Side (Subtract)',
        status: 'negative',
        items: [
          '4th to the RIGHT of 11th from RIGHT',
          'Operation: 11 - 4 = 7th from RIGHT',
          'Always subtract from the anchor end distance',
        ],
      },
    },
  },
  {
    id: 'an-worked',
    type: 'worked_example',
    title: 'Solved Coupled Rank Problem',
    subtitle: 'Step-by-Step',
    content: {
      exampleProblem: {
        statement: 'Complete: C8E, F14H, I20K, ?',
        steps: [
          { stepNumber: 1, title: 'Track Letter Streams', explanation: 'Col1 +3 -> L(12); Col3 +3 -> N(14).' },
          { stepNumber: 2, title: 'Verify Number Link', explanation: 'Center equals outer sum: 3+5=8, 6+8=14, 9+11=20 -> 12+14 = 26.', takeaway: 'L26N' },
        ],
        finalAnswer: 'L26N',
      },
    },
  },
  {
    id: 'an-recall',
    type: 'active_recall',
    title: 'Direction Recall Check',
    subtitle: 'IBPS Speed Rule',
    content: {
      recallChallenge: {
        prompt: 'IBPS Same-End Rule',
        question: 'What single position corresponds to "6th to the left of 15th from the left end"?',
        answer: '9th from the LEFT end',
        explanation: 'Same direction (Left + Left) -> Subtract: 15 - 6 = 9th from the LEFT end.',
      },
    },
  },
  {
    id: 'an-summary',
    type: 'concept_summary',
    title: 'Alphanumeric Summary',
    subtitle: 'Quick Revision',
    content: {
      summaryData: {
        mainConcept: 'Decompose Streams & Scan Strings by End-Rule',
        governingRule: 'Track Letter 1, Middle Number, and Letter 2 independently; for fixed strings use Opposite=Add / Same=Subtract.',
        importantExample: 'B2D -> D4F -> F6H -> H8J.',
        keyTakeaway: 'Let the fastest stream (usually the number) narrow down your options first.',
      },
    },
  },
];

export const ALPHANUMERIC_SERIES_TASKS: InteractiveTaskItem[] = [
  {
    id: 'an-task-1',
    type: 'match',
    title: 'Match String Instruction to Count',
    instructions: 'Compute the exact single position to count in an IBPS string.',
    data: {
      matchPairs: [
        { id: 'ant1', left: '3rd left of 10th from left', right: '7th from Left' },
        { id: 'ant2', left: '3rd left of 10th from right', right: '13th from Right' },
        { id: 'ant3', left: '5th right of 12th from right', right: '7th from Right' },
        { id: 'ant4', left: '5th right of 12th from left', right: '17th from Left' },
      ],
      explanation: 'Same sides subtract; opposite sides add, anchoring to the final end.',
    },
  },
  {
    id: 'an-task-2',
    type: 'fill_missing',
    title: 'Triad Stream Completion',
    instructions: 'Solve by decoding letters and numbers together:',
    data: {
      sentenceWithBlank: 'D4H, G9K, J16N, [ ___ ]',
      missingOptions: [
        { id: 'ant2-o1', text: 'N25R', isCorrect: false },
        { id: 'ant2-o2', text: 'M24Q', isCorrect: false },
        { id: 'ant2-o3', text: 'M25Q', isCorrect: true },
        { id: 'ant2-o4', text: 'L25P', isCorrect: false },
      ],
      explanation: 'Col1 +3 (J->M), Middle squares 2²,3²,4² -> 5²=25, Col3 +3 (N->Q) -> M25Q.',
    },
  },
  {
    id: 'an-task-3',
    type: 'conclusion_validation',
    title: 'String Condition Audit',
    instructions: 'Check conclusions on: R @ 4 # K 7 % M',
    data: {
      statementContext: 'String: R @ 4 # K 7 % M',
      conclusions: ['I. K is immediately preceded by a symbol (#)', 'II. Exactly two digits appear between @ and %'],
      options: [
        { id: 'ant3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'ant3-o2', text: 'Both I and II follow', isCorrect: true },
        { id: 'ant3-o3', text: 'Only Conclusion II', isCorrect: false },
        { id: 'ant3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: '# precedes K cleanly, and only 4 & 7 are digits between @ and %.',
    },
  },
  {
    id: 'an-task-4',
    type: 'fill_missing',
    title: 'Derived Rank Product',
    instructions: 'Notice how the center number links to the flanking letters:',
    data: {
      sentenceWithBlank: 'B6C, C12D, D20E, [ ___ ]',
      missingOptions: [
        { id: 'ant4-o1', text: 'E28F', isCorrect: false },
        { id: 'ant4-o2', text: 'E30F', isCorrect: true },
        { id: 'ant4-o3', text: 'F30G', isCorrect: false },
        { id: 'ant4-o4', text: 'E25F', isCorrect: false },
      ],
      explanation: 'Middle number = Product of outer letter ranks: E(5) × F(6) = 30 -> E30F.',
    },
  },
];

export const ALPHANUMERIC_SERIES_PRACTICE: SeriesSeedQuestion[] = [
  buildQuestion('an-q-01', 'Alphanumeric Series', 'easy', 'Complete the series: A1B, D4E, G9H, J16K, ?', ['M25N', 'M20N', 'N25O', 'L25M'], 0, 'Letters +3 (J->M, K->N); Numbers are squares 1², 2², 3², 4² -> 5² = 25 -> M25N.', ['alphanumeric-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('an-q-02', 'Alphanumeric Series', 'easy', 'Find the missing term: Z26, X24, V22, T20, ?', ['R18', 'S19', 'Q17', 'R19'], 0, 'Letter drops by -2 and carries its exact EJOTY rank: R is 18 -> R18.', ['alphanumeric-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('an-q-03', 'Alphanumeric Series', 'easy', 'Complete the sequence: C3E, F6H, I9K, L12N, ?', ['O15Q', 'O16Q', 'P15R', 'N15P'], 0, 'Col1 +3 (O), Middle +3 (15), Col3 +3 (Q) -> O15Q.', ['alphanumeric-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('an-q-04', 'Alphanumeric Series', 'medium', 'Find the missing term: 2B, 4C, 8E, 14H, ?', ['22L', '20K', '24L', '22K'], 0, 'Numbers add +2, +4, +6 -> +8 (14+8=22); Letters shift +1, +2, +3 -> +4 (H8+4=L12) -> 22L.', ['alphanumeric-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('an-q-05', 'Alphanumeric Series', 'medium', 'Complete the derived-rank series: B7E, D11G, F15I, ?', ['H19K', 'H21K', 'I19L', 'G19J'], 0, 'Col1 +2 (H8), Col3 +2 (K11), Center = sum of letter ranks = 8 + 11 = 19 -> H19K.', ['alphanumeric-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('an-q-06', 'Alphanumeric Series', 'medium', 'In the string "M 3 @ P 8 $ K 5 % R 2 T", which element is 3rd to the left of the 6th element from the right?', ['P', '@', '8', '3'], 0, 'Opposite directions add: 6 + 3 = 9th from the RIGHT. Counting from right: T(1), 2(2), R(3), %(4), 5(5), K(6), $(7), 8(8), P(9) -> P.', ['alphanumeric-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('an-q-07', 'Alphanumeric Series', 'medium', 'Complete the alternating-order series: A1, 4C, E9, 16G, ?', ['I25', '25I', 'I32', '25H'], 0, 'Odd positions follow Letter + Square (A1, E9, I25); Letters shift +2 each step.', ['alphanumeric-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('an-q-08', 'Alphanumeric Series', 'hard', 'Complete: Q1F, S2E, U6D, W21C, ?', ['Y88B', 'Y84B', 'Z88B', 'Y66B'], 0, 'Col1 +2 (Y), Col3 -1 (B), Middle = ×1+1=2, ×2+2=6, ×3+3=21 -> 21×4+4 = 88 -> Y88B.', ['alphanumeric-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('an-q-09', 'Alphanumeric Series', 'hard', 'Find the missing term: P3C, R5F, T8I, V12L, ?', ['X17O', 'X16O', 'W17N', 'Y17O'], 0, 'Col1 +2 (X), Col3 +3 (O), Center adds +2,+3,+4 -> +5 (12+5=17) -> X17O.', ['alphanumeric-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('an-q-10', 'Alphanumeric Series', 'hard', 'Complete: D25U, G36R, J49O, ?', ['M64L', 'M64K', 'N64L', 'L64M'], 0, 'Col1 +3 (M), Middle squares 5², 6², 7² -> 8² = 64, Col3 -3 (L) -> M64L.', ['alphanumeric-series', 'series-completion', 'reasoning-ability']),
];

export const ALPHANUMERIC_SERIES_PYQS: PYQItem[] = [
  buildPYQ('an-pyq-01', 'SSC CGL Tier-1', 2022, 'Complete the alphanumeric series: B2E, D5H, F12K, H27N, ?', ['J58Q', 'J54Q', 'I58P', 'J56Q'], 0, 'Col1 +2 (J), Col3 +3 (Q), Number follows ×2 + 1, ×2 + 2, ×2 + 3, ×2 + 4: 27×2+4 = 58 -> J58Q.', ['alphanumeric-series', 'series-completion', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('an-pyq-02', 'IBPS Clerk Prelims', 2023, 'In "A 4 # K 9 @ B 2 $ M 7 & D", which element is 4th to the left of the 6th element from the right?', ['K', '#', '4', '9'], 0, 'Opposite directions add: 6 + 4 = 10th from RIGHT -> D(1), &(2), 7(3), M(4), $(5), 2(6), B(7), @(8), 9(9), K(10) -> K.', ['alphanumeric-series', 'series-completion', 'reasoning-ability', 'ibps-po']),
  buildPYQ('an-pyq-03', 'RRB NTPC', 2022, 'Find the missing cluster: K5M, M8O, O13Q, Q20S, ?', ['S29U', 'S27U', 'T29U', 'R29T'], 0, 'Letters +2 each (S, U); Numbers add odd series +3, +5, +7 -> +9 (20+9=29) -> S29U.', ['alphanumeric-series', 'series-completion', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('an-pyq-04', 'SSC CHSL', 2022, 'Complete: E5V, G7T, J10Q, N14M, ?', ['S19H', 'S18H', 'R19I', 'T19G'], 0, 'Col1 +2,+3,+4 -> +5 (N14+5=S19); Number = rank of Col1 (19); Col3 = 27-complement of Col1 (27-19=H) -> S19H.', ['alphanumeric-series', 'series-completion', 'reasoning-ability', 'ssc-chsl']),
];

// =============================================================================
// 4. CONTINUOUS PATTERN SERIES
// =============================================================================

export const CONTINUOUS_PATTERN_SEQUENCES: VisualSequence[] = [
  {
    id: 'cp-hook',
    type: 'concept_hook',
    title: 'Continuous Pattern Series',
    subtitle: 'Factor-And-Compare Method',
    content: {
      heroStatement: 'Count total positions (filled letters + blanks), factor into equal blocks, and align vertically.',
      explanation: 'Randomly plugging option choices into long strings wastes 90 seconds and invites eye errors.',
      interactiveParts: [
        { label: 'Step 1 — Count Total N', text: '12 -> 3×4 or 4×3 | 16 -> 4×4 | 15 -> 3×5 or 5×3', role: 'Block Size' },
        { label: 'Step 2 — Vertical Align', text: 'Letters in one block immediately reveal blanks in every other block', role: 'Auto-Fill' },
      ],
    },
  },
  {
    id: 'cp-all-cases',
    type: 'relationship_viz',
    title: 'All Continuous Pattern Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Explore the 4 structural block patterns used in SSC & Railways.',
      caseExplorer: {
        title: '4 Continuous Block Models',
        cases: [
          {
            id: 'cp-pure',
            label: 'Exact Block Repetition',
            badge: '70% of PYQs',
            rule: 'Identical K-letter block repeats verbatim across all groups.',
            example: 'abc | abc | abc | abc (12 chars = 3×4).',
            caution: 'Always count BOTH letters and underscores when finding N.',
            color: 'blue',
          },
          {
            id: 'cp-cyc',
            label: 'Cyclic Rotation (abc -> bca -> cab)',
            badge: 'SSC CGL',
            rule: 'First letter rotates to the back on each subsequent block.',
            example: 'abc | bca | cab | abc.',
            caution: 'Check when total length fits 3×k or 4×k cleanly.',
            color: 'coral',
          },
          {
            id: 'cp-grow',
            label: 'Growing Run Series',
            badge: 'Asymmetric',
            rule: 'Letter counts grow smoothly (a | ab | abc OR ab | aabb | aaabbb).',
            example: 'ab | aabb | aaabbb (length 14 cannot use uniform identical blocks of 4).',
            caution: 'Prime totals (13, 17, 19) or runs like aaa almost always signal a growing-run series.',
            color: 'emerald',
          },
          {
            id: 'cp-alt',
            label: 'Alternating Twin Blocks (P Q P Q)',
            badge: 'Mirror Pair',
            rule: 'Odd blocks share pattern P while even blocks mirror or reverse to Q.',
            example: 'aab | bba | aab | bba.',
            caution: 'Check Blocks 1 & 3 together if Block 2 flips characters.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'cp-formula',
    type: 'formula_rule',
    title: 'Total Length Block-Factoring Rule',
    subtitle: 'Systematic Partition',
    content: {
      heroStatement: 'Let total characters N determine candidate block sizes automatically',
      governingFormula: 'N = k \\times m \\quad (\\text{12} \\to 3{\\times}4 \\text{ or } 4{\\times}3,\\;\\; \\text{15} \\to 5{\\times}3,\\;\\; \\text{16} \\to 4{\\times}4)',
      formulaVariables: [
        { symbol: 'Alphabet Count', meaning: 'If 3 distinct letters (a,b,c) appear, try block size 3 or 6 first' },
        { symbol: '4 Distinct', meaning: 'If 4 letters (a,b,c,d) appear, try block size 4 first' },
      ],
      whenToUse: 'Every continuous blank-fill alphabet sequence.',
      whenNotToUse: 'If a single letter stretches longer than other blocks, test Growing Run.',
      simpleExample: 'N = 12 with {a, b, c} -> test 3-letter or 4-letter block cuts first.',
    },
  },
  {
    id: 'cp-comparison',
    type: 'comparison',
    title: 'Uniform Block vs Growing Run',
    subtitle: 'Instant Structural Clues',
    content: {
      heroStatement: 'Let the number of distinct letters + total length N decide the block cut.',
      comparisonLeft: {
        title: 'Uniform Equal Blocks',
        status: 'positive',
        items: [
          'Total length N splits evenly (12, 15, 16, 18, 20)',
          'Same anchor letter starts every slice (or cyclic shift)',
          'Solved in 10 seconds by aligning slices vertically',
        ],
      },
      comparisonRight: {
        title: 'Expanding Growing Runs',
        status: 'negative',
        items: [
          'Total N is odd/irregular (14, 17, 18 asymmetric)',
          'Contains escalating clusters like a, aa, aaa',
          'Solve from the longest visible run backward/forward',
        ],
      },
    },
  },
  {
    id: 'cp-worked',
    type: 'worked_example',
    title: 'Solved 12-Position Partition',
    subtitle: 'Step-by-Step',
    content: {
      exampleProblem: {
        statement: 'Fill the blanks: a _ c b _ b c _ a b _ b',
        steps: [
          { stepNumber: 1, title: 'Count N = 12 & Distinct {a,b,c}', explanation: 'Split into 3 blocks of 4: [a _ c b] | [_ b c _] | [a b _ b].' },
          { stepNumber: 2, title: 'Compare Stacked Columns', explanation: 'Col1=a, Col2=b, Col3=c, Col4=b -> Repeating block = "abcb".', takeaway: 'Fill order: b, a, b, c' },
        ],
        finalAnswer: 'b, a, b, c',
      },
    },
  },
  {
    id: 'cp-recall',
    type: 'active_recall',
    title: 'Partition Recall',
    subtitle: 'Fast Factoring',
    content: {
      recallChallenge: {
        prompt: 'Length Factoring Check',
        question: 'You count 20 characters using 4 distinct letters (p, q, r, s). What block split do you draw first?',
        answer: '5 blocks of 4 (4 × 5)',
        explanation: '20 ÷ 4 distinct letters = 5 uniform 4-letter blocks.',
      },
    },
  },
  {
    id: 'cp-summary',
    type: 'concept_summary',
    title: 'Continuous Pattern Summary',
    subtitle: '3-Step Method',
    content: {
      summaryData: {
        mainConcept: 'Count N -> Split into Blocks -> Read Filled Slots Vertically',
        governingRule: 'Use distinct letter count + total N to cut blocks before testing any option.',
        importantExample: 'ab_c_bc_ab_ -> 12 positions -> abbc | abbc | abbc.',
        keyTakeaway: 'Never read a 16-letter blank string horizontally when 4 stacked rows of 4 show the answer immediately.',
      },
    },
  },
];

export const CONTINUOUS_PATTERN_TASKS: InteractiveTaskItem[] = [
  {
    id: 'cp-task-1',
    type: 'match',
    title: 'Match Series Length to Split',
    instructions: 'Pair each string length + alphabet count with its primary block size.',
    data: {
      matchPairs: [
        { id: 'cpt1', left: '12 chars, 3 letters {a,b,c}', right: 'Blocks of 3 or 4' },
        { id: 'cpt2', left: '16 chars, 4 letters {p,q,r,s}', right: 'Blocks of 4 (4×4)' },
        { id: 'cpt3', left: '15 chars, 3 letters {x,y,z}', right: 'Blocks of 3 or 5' },
        { id: 'cpt4', left: 'Growing runs (a, aa, aaa)', right: 'Variable Increasing Blocks' },
      ],
      explanation: 'Let total length divisors match the number of distinct symbols.',
    },
  },
  {
    id: 'cp-task-2',
    type: 'fill_missing',
    title: 'Identical Block Fill',
    instructions: 'Find the repeating 3-letter unit in "m _ o m n _ _ n o m _ o":',
    data: {
      sentenceWithBlank: '12 chars (3×4) repeat cleanly as: [ ___ ]',
      missingOptions: [
        { id: 'cpt2-o1', text: 'm o n', isCorrect: false },
        { id: 'cpt2-o2', text: 'm n o', isCorrect: true },
        { id: 'cpt2-o3', text: 'n m o', isCorrect: false },
        { id: 'cpt2-o4', text: 'o m n', isCorrect: false },
      ],
      explanation: 'Cut every 3 chars: m _ o | m n _ | _ n o | m _ o -> every group completes to "m n o".',
    },
  },
  {
    id: 'cp-task-3',
    type: 'ordering',
    title: 'Order Cyclic Block Rotation',
    instructions: 'Arrange the cyclic rotation stages starting with "abc":',
    data: {
      stepsToOrder: [
        { id: 'cpi1', text: 'a b c', correctOrder: 1 },
        { id: 'cpi2', text: 'b c a', correctOrder: 2 },
        { id: 'cpi3', text: 'c a b', correctOrder: 3 },
        { id: 'cpi4', text: 'a b c (Cycle Restarts)', correctOrder: 4 },
      ],
      explanation: 'Cyclic series move the leading symbol to the tail of the next block.',
    },
  },
  {
    id: 'cp-task-4',
    type: 'fill_missing',
    title: 'Complete Cyclic Shift',
    instructions: 'Find the 3rd cyclic block in: x y z | y z x | ___',
    data: {
      sentenceWithBlank: 'Next cyclic block: [ ___ ]',
      missingOptions: [
        { id: 'cpt4-o1', text: 'x z y', isCorrect: false },
        { id: 'cpt4-o2', text: 'y x z', isCorrect: false },
        { id: 'cpt4-o3', text: 'z x y', isCorrect: true },
        { id: 'cpt4-o4', text: 'z y x', isCorrect: false },
      ],
      explanation: 'Front letter moves to back each cycle: xyz -> yzx -> zxy.',
    },
  },
];

export const CONTINUOUS_PATTERN_PRACTICE: SeriesSeedQuestion[] = [
  buildQuestion('cp-q-01', 'Continuous Pattern Series', 'easy', 'Complete the series: a b _ c a _ b c _ b b c a b b _', ['b, b, a, c', 'b, a, a, c', 'a, b, a, c', 'b, b, c, c'], 0, 'Total 16 chars split into 4×4 blocks of "abbc": [ab(b)c] [a(b)bc] [(a)bbc] [abb(c)] -> b, b, a, c.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('cp-q-02', 'Continuous Pattern Series', 'easy', 'Find the missing letters: _ a b b _ a b b _ a b _', ['a, a, a, b', 'a, b, a, b', 'b, a, a, b', 'a, a, b, b'], 0, 'Total 12 chars split into 3×4 blocks of "aabb": [(a)abb] [(a)abb] [(a)ab(b)] -> a, a, a, b.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('cp-q-03', 'Continuous Pattern Series', 'easy', 'Complete: p q _ r p _ r r p q r _ p _ r r', ['r, q, r, q', 'q, r, r, q', 'r, r, q, q', 'q, q, r, r'], 0, 'Split 16 chars into 4×4 blocks of "pqrr": [pq(r)r] [p(q)rr] [pqr(r)] [p(q)rr] -> r, q, r, q.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('cp-q-04', 'Continuous Pattern Series', 'medium', 'Complete the cyclic rotation series: a b _ b c _ c a _ a b c', ['c, a, b', 'b, a, c', 'a, c, b', 'c, b, a'], 0, '12 chars split into 4 blocks of 3 rotating front->back (abc | bca | cab | abc): [ab(c)] [bc(a)] [ca(b)] [abc] -> c, a, b.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('cp-q-05', 'Continuous Pattern Series', 'medium', 'Find the missing letters: m _ o p m n _ p _ n o p m n o _', ['n, o, m, p', 'o, n, m, p', 'n, m, o, p', 'm, o, n, p'], 0, '16 positions in 4×4 blocks of "mnop": [m(n)op] [mn(o)p] [(m)nop] [mno(p)] -> n, o, m, p.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('cp-q-06', 'Continuous Pattern Series', 'medium', 'Complete: x y _ x _ z x y z _ y z', ['z, y, x', 'y, z, x', 'z, x, y', 'x, y, z'], 0, '12 positions split 4×3 of "xyz": [xy(z)] [x(y)z] [xyz] [(x)yz] -> z, y, x.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('cp-q-07', 'Continuous Pattern Series', 'medium', 'Complete the alternating mirror series: a _ b b b _ a a _ b b _', ['a, a, b, a', 'b, a, b, a', 'a, b, a, b', 'b, b, a, a'], 0, '12 chars alternating P="aab" and Q="bba": [a(a)b] [bb(a)] [aa(b)] [bb(a)] -> a, a, b, a.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('cp-q-08', 'Continuous Pattern Series', 'hard', 'Complete the growing-run series: a _ a _ b a a _ b a a a _ b', ['b, a, a, a', 'a, b, a, a', 'b, b, a, a', 'b, a, b, a'], 0, 'Blocks expand by one extra "a" each group (ab | aab | aaab | aaaab): a(b) | a(a)b | aa(a)b | aaa(a)b -> b, a, a, a.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('cp-q-09', 'Continuous Pattern Series', 'hard', 'Find the missing letters: k _ m n k l _ n k l m _ k _ m n', ['l, m, n, l', 'm, l, n, l', 'l, n, m, l', 'n, m, l, k'], 0, '16 chars split 4×4 "klmn": [k(l)mn] [kl(m)n] [klm(n)] [k(l)mn] -> l, m, n, l.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('cp-q-10', 'Continuous Pattern Series', 'hard', 'Complete: d _ f e d e _ e d e f _ d e _ e', ['e, f, e, f', 'f, e, f, e', 'e, e, f, f', 'f, f, e, e'], 0, '16 chars split 4×4 "defe": [d(e)fe] [de(f)e] [def(e)] [de(f)e] -> e, f, e, f.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability']),
];

export const CONTINUOUS_PATTERN_PYQS: PYQItem[] = [
  buildPYQ('cp-pyq-01', 'SSC CGL Tier-1', 2023, 'Select the combination of letters that completes: c _ b a c _ b a c c _ a _ c b a', ['c, c, b, c', 'c, b, c, c', 'b, c, b, c', 'c, c, c, b'], 0, '16 positions split 4×4 repeating "ccba": [c(c)ba] [c(c)ba] [cc(b)a] [(c)cba] -> c, c, b, c.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('cp-pyq-02', 'SSC CHSL', 2022, 'Complete the series: _ b c _ c a _ a b _ b c', ['a, b, c, a', 'a, c, b, a', 'b, a, c, a', 'a, b, b, c'], 0, '12 chars in cyclic blocks of 3 (abc | bca | cab | abc): (a)bc | (b)ca | (c)ab | (a)bc -> a, b, c, a.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('cp-pyq-03', 'RRB NTPC', 2021, 'Fill the blanks: p _ q q p r _ q p _ q q _ r q q', ['r, q, r, p', 'q, r, r, p', 'r, r, q, p', 'p, q, r, q'], 0, '16 chars in 4×4 blocks of "prqq": [p(r)qq] [pr(q)q] [p(r)qq] [(p)rqq] -> r, q, r, p.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('cp-pyq-04', 'SSC MTS', 2022, 'Complete: a _ b a _ b a _ b a _ b', ['b, b, b, b', 'a, b, a, b', 'b, a, b, a', 'a, a, a, a'], 0, '12 chars split into 4×3 repeating "abb": a(b)b | a(b)b | a(b)b | a(b)b -> b, b, b, b.', ['continuous-pattern-series', 'series-completion', 'reasoning-ability']),
];

// =============================================================================
// 5. WRONG TERM SERIES
// =============================================================================

export const WRONG_TERM_SEQUENCES: VisualSequence[] = [
  {
    id: 'wt-hook',
    type: 'concept_hook',
    title: 'Wrong Term Series',
    subtitle: '2-Neighbor Glitch Detection',
    content: {
      heroStatement: 'One wrong term ruins TWO adjacent transitions—always inspect the bridge term shared by both glitches.',
      explanation: 'Banking Prelims (IBPS / SBI) asks 5 Wrong-Term questions per set; difference isolation solves them in 20 seconds.',
      interactiveParts: [
        { label: 'Double Glitch Rule', text: 'Two broken consecutive differences pinpoint their shared middle term', role: 'Middle Glitch' },
        { label: 'Endpoint Glitch', text: 'If ONLY the first or last difference breaks, suspect T₁ or Tₙ', role: 'Edge Glitch' },
      ],
    },
  },
  {
    id: 'wt-all-cases',
    type: 'relationship_viz',
    title: 'All Wrong Term Patterns',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any Wrong-Term failure type to learn how Banking papers hide the glitch.',
      caseExplorer: {
        title: '4 Wrong-Term Scenarios',
        cases: [
          {
            id: 'wt-mid',
            label: 'Shared Middle Glitch',
            badge: '75% Cases',
            rule: 'Expected differences stay smooth until two consecutive gaps deviate in opposite directions (e.g., +1 then -1).',
            example: '10, 14, 21, 25, 34 -> Δ = +4, +7, +4, +9; should be +4, +6, +8, +10 -> 21 should be 20!',
            caution: 'Remember Δ₁ before and after a wrong term deviate with equal opposite magnitude (+k, -k).',
            color: 'coral',
          },
          {
            id: 'wt-mult',
            label: 'Multiplication Drift',
            badge: '×n ± k',
            rule: 'Once a term fails ×n + k, check whether the NEXT term aligns back to the true corrected value.',
            example: '3, 7, 16, 35, 72 -> 3×2+1=7, 7×2+2=16, 16×2+3=35 -> next should be 35×2+4=74 (72 is wrong).',
            caution: 'Always carry the rule FROM the majority clean end forward or backward.',
            color: 'blue',
          },
          {
            id: 'wt-pow',
            label: 'Exact Square / Cube Outlier',
            badge: 'Power Shift',
            rule: 'Check if every number except one fits n² + k or n³ - k.',
            example: '2, 9, 28, 64, 126 -> Cubes + 1: 1³+1, 2³+1, 3³+1, 4³+1=65 (not 64!), 5³+1.',
            caution: 'Perfect cube 64 looks right alone, making it a classic distractor inside n³+1!',
            color: 'emerald',
          },
          {
            id: 'wt-end',
            label: 'First / Last Edge Outlier',
            badge: 'High Trap',
            rule: 'When the last 4 differences match cleanly and ONLY the very first step fails, T₁ is the wrong term.',
            example: '5, 10, 17, 26, 37 -> Backward diffs -11, -9, -7 -> expect -5 before 10 (= 5 ok), if 6 -> T₁ is wrong.',
            caution: 'Never trust T₂ - T₁ blindly without confirming from Tₙ backward.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'wt-formula',
    type: 'formula_rule',
    title: 'Zero-Sum Glitch Compensation Law',
    subtitle: 'IBPS Speed Shortcut',
    content: {
      heroStatement: 'An error +e at Tₖ shifts Δₖ by +e and Δₖ₊₁ by -e',
      governingFormula: '\\Delta_k\' = \\Delta_k + e \\quad\\land\\quad \\Delta_{k+1}\' = \\Delta_{k+1} - e',
      formulaVariables: [
        { symbol: 'Δₖ + Δₖ₊₁', meaning: 'Total span across a wrong middle term remains EXACT even when both individual diffs look broken' },
        { symbol: 'Anchor Side', meaning: 'Always determine the clean rule from the side with 3 consecutive matching gaps' },
      ],
      whenToUse: 'Every difference-based Wrong Term Series.',
      whenNotToUse: 'In pure multiplicative series, test exact products from Tₙ backward as well as forward.',
      simpleExample: 'Δ = 4, [7, 4], 9 -> 7 + 4 = 11 is wrong -> true 5 + 6 = 11 -> middle number is +1 too high',
    },
  },
  {
    id: 'wt-comparison',
    type: 'comparison',
    title: 'Internal Error vs Edge Error',
    subtitle: 'Isolate the Culprit Fast',
    content: {
      heroStatement: 'Two broken neighbors = middle term; one broken end = first or last term.',
      comparisonLeft: {
        title: 'Two Adjacent Broken Diffs',
        status: 'positive',
        items: [
          'Error sits strictly BETWEEN the two glitches',
          'Sum of the two broken diffs equals true span',
          'Guaranteed interior index Tₖ',
        ],
      },
      comparisonRight: {
        title: 'Single First/Last Broken Diff',
        status: 'negative',
        items: [
          'Every other difference matches seamlessly',
          'Error must sit at extreme edge T₁ or Tₙ',
          'Verify from the intact middle backwards',
        ],
      },
    },
  },
  {
    id: 'wt-worked',
    type: 'worked_example',
    title: 'Solved IBPS PO Wrong Term',
    subtitle: 'Step-by-Step',
    content: {
      exampleProblem: {
        statement: 'Find the wrong number: 4, 10, 22, 46, 96, 190',
        steps: [
          { stepNumber: 1, title: 'Check Forward Rule', explanation: '4×2+2=10, 10×2+2=22, 22×2+2=46.' },
          { stepNumber: 2, title: 'Verify Break & Recovery', explanation: '46×2+2 = 94 (not 96!), and 94×2+2 = 190 matches last term.', takeaway: '96 is faulty -> 94' },
        ],
        finalAnswer: '96 (correct value: 94)',
      },
    },
  },
  {
    id: 'wt-recall',
    type: 'active_recall',
    title: 'Glitch Sum Check',
    subtitle: 'Concept Check',
    content: {
      recallChallenge: {
        prompt: 'Difference Anomaly Check',
        question: 'In a +3 AP difference series, differences print as: +3, +6, +12, +9, +15. Which term is wrong?',
        answer: 'The term sitting between +12 and +9',
        explanation: 'Expected diffs are +3, +6, +9, +12, +15. Only +12 and +9 deviate (+3 and -3), locating the +3 error directly between them.',
      },
    },
  },
  {
    id: 'wt-summary',
    type: 'concept_summary',
    title: 'Wrong Term Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Find 3 Clean Steps, Then Isolate the Bridge Error',
        governingRule: 'Use Δ₁ differences (or ratio chain) to find the longest unbroken run, then spot where two steps fail together.',
        importantExample: '12, 14, 18, 26, 38, 62 -> diffs +2,+4,+8,+12,+24 vs +2,+4,+8,+16,+32 -> 26+16=42 (38 is wrong).',
        keyTakeaway: 'Plug your corrected value back in to confirm the very next term recovers seamlessly.',
      },
    },
  },
];

export const WRONG_TERM_TASKS: InteractiveTaskItem[] = [
  {
    id: 'wt-task-1',
    type: 'match',
    title: 'Match Glitch Pattern to Target',
    instructions: 'Pair each difference observation with the guilty index.',
    data: {
      matchPairs: [
        { id: 'wtt1', left: 'Diffs: 2, 4, 7, 7, 10 (expect +2 AP)', right: 'Term between 7 & 7' },
        { id: 'wtt2', left: 'Diffs: 9, 4, 6, 8, 10 (expect +2 AP)', right: 'First Term T₁' },
        { id: 'wtt3', left: 'Diffs: 2, 4, 6, 8, 13 (expect +2 AP)', right: 'Last Term Tₙ' },
        { id: 'wtt4', left: 'Powers: 1, 8, 27, 65, 125', right: '65 (4³ + 1 outlier)' },
      ],
      explanation: 'Double anomalies bracket an interior error; single edge anomalies pinpoint T₁ or Tₙ.',
    },
  },
  {
    id: 'wt-task-2',
    type: 'fill_missing',
    title: 'Replace the Faulty Value',
    instructions: 'Rule follows ×2+k (k=1..5) in: 5, 11, 24, 51, 106, 219. What replaces 219?',
    data: {
      sentenceWithBlank: '106 × 2 + 5 = [ ___ ]',
      missingOptions: [
        { id: 'wtt2-o1', text: '215', isCorrect: false },
        { id: 'wtt2-o2', text: '217', isCorrect: true },
        { id: 'wtt2-o3', text: '219', isCorrect: false },
        { id: 'wtt2-o4', text: '221', isCorrect: false },
      ],
      explanation: 'Formula follows ×2+k (k=1..5): 106 × 2 + 5 = 217 (not 219).',
    },
  },
  {
    id: 'wt-task-3',
    type: 'conclusion_validation',
    title: 'Audit Wrong-Term Candidate',
    instructions: 'Check conclusions on: 12, 16, 22, 30, 41, 52',
    data: {
      statementContext: 'Series: 12, 16, 22, 30, 41, 52',
      conclusions: ['I. True differences add +4, +6, +8, +10, +12', 'II. 41 should be replaced by 40'],
      options: [
        { id: 'wtt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'wtt3-o2', text: 'Both I and II follow', isCorrect: true },
        { id: 'wtt3-o3', text: 'Only Conclusion II', isCorrect: false },
        { id: 'wtt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Replacing 41 with 40 restores +10 and +12 cleanly up to 52.',
    },
  },
  {
    id: 'wt-task-4',
    type: 'fill_missing',
    title: 'Recover Double Glitch',
    instructions: 'True differences step by +5 (+5, +10, +15, +20). Spot the lone wrong term in: 10, 15, 26, 40, 60',
    data: {
      sentenceWithBlank: 'Faulty term to replace with 25 is [ ___ ]',
      missingOptions: [
        { id: 'wtt4-o1', text: '15', isCorrect: false },
        { id: 'wtt4-o2', text: '40', isCorrect: false },
        { id: 'wtt4-o3', text: '26', isCorrect: true },
        { id: 'wtt4-o4', text: '60', isCorrect: false },
      ],
      explanation: '10+5=15, 15+10=25 (given 26), 25+15=40, 40+20=60 -> 26 is the wrong term.',
    },
  },
];

export const WRONG_TERM_PRACTICE: SeriesSeedQuestion[] = [
  buildQuestion('wt-q-01', 'Wrong Term Series', 'easy', 'Find the wrong number in the series: 4, 9, 16, 26, 36, 49', ['9', '16', '26', '36'], 2, 'Squares 2², 3², 4², 5², 6², 7² -> 5² = 25 (26 is wrong).', ['wrong-term-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('wt-q-02', 'Wrong Term Series', 'easy', 'Identify the wrong term: 5, 11, 23, 46, 95, 191', ['11', '23', '46', '95'], 2, 'Rule is ×2 + 1: 23×2 + 1 = 47 (46 is wrong; next 47×2+1 = 95).', ['wrong-term-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('wt-q-03', 'Wrong Term Series', 'easy', 'Find the wrong number: 12, 16, 22, 30, 41, 52', ['16', '22', '30', '41'], 3, 'Differences are +4, +6, +8, +10, +12 -> 30 + 10 = 40 (41 is wrong; 40 + 12 = 52).', ['wrong-term-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('wt-q-04', 'Wrong Term Series', 'medium', 'Spot the wrong term: 2, 9, 28, 64, 126, 217', ['9', '28', '64', '126'], 2, 'Rule is n³ + 1: 1³+1=2, 2³+1=9, 3³+1=28, 4³+1 = 65 (64 is wrong), 5³+1=126.', ['wrong-term-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('wt-q-05', 'Wrong Term Series', 'medium', 'Find the wrong number: 7, 14, 28, 56, 110, 224', ['14', '28', '110', '224'], 2, 'Geometric progression ×2: 56 × 2 = 112 (110 is wrong; 112 × 2 = 224).', ['wrong-term-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('wt-q-06', 'Wrong Term Series', 'medium', 'Find the wrong term (check first edge carefully): 6, 10, 15, 22, 31, 42', ['6', '10', '15', '22'], 0, 'Working backward from 42: Δ = -11, -9, -7 -> next -5 from 15 = 10 -> next -3 from 10 = 7 (6 is wrong!).', ['wrong-term-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('wt-q-07', 'Wrong Term Series', 'medium', 'Identify the wrong term: 3, 5, 11, 29, 85, 245', ['5', '11', '29', '85'], 3, 'Actually verify ×3-4 or powers of 3 + 2: 3⁰+2=3, 3¹+2=5, 3²+2=11, 3³+2=29, 3⁴+2 = 83 (given 85!), 3⁵+2 = 245.', ['wrong-term-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('wt-q-08', 'Wrong Term Series', 'hard', 'Find the wrong number: 24, 12, 12, 18, 36, 92', ['12 (third term)', '18', '36', '92'], 3, 'Multipliers step by +0.5: ×0.5, ×1, ×1.5, ×2, ×2.5 -> 36 × 2.5 = 90 (92 is wrong).', ['wrong-term-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('wt-q-09', 'Wrong Term Series', 'hard', 'Find the wrong term: 1, 2, 6, 21, 88, 444', ['6', '21', '88', '444'], 3, 'Formula ×k + k: 1×1+1=2, 2×2+2=6, 6×3+3=21, 21×4+4=88 -> 88×5+5 = 445 (444 is wrong).', ['wrong-term-series', 'series-completion', 'reasoning-ability']),
  buildQuestion('wt-q-10', 'Wrong Term Series', 'hard', 'Find the wrong number: 15, 16, 20, 29, 46, 70', ['16', '20', '29', '46'], 3, 'Square differences: +1 (1²), +4 (2²), +9 (3²), +16 (4²) = 45 (46 is wrong; 45+25 = 70).', ['wrong-term-series', 'series-completion', 'reasoning-ability']),
];

export const WRONG_TERM_PYQS: PYQItem[] = [
  buildPYQ('wt-pyq-01', 'IBPS PO Prelims', 2023, 'Find the wrong number in the following series: 12, 14, 18, 26, 40, 74', ['14', '18', '40', '74'], 2, 'Doubling differences: +2, +4, +8, +16, +32 -> 26 + 16 = 42 (40 is wrong; 42 + 32 = 74).', ['wrong-term-series', 'series-completion', 'reasoning-ability', 'ibps-po']),
  buildPYQ('wt-pyq-02', 'SSC CGL Tier-1', 2022, 'Identify the wrong number in the series: 8, 15, 29, 57, 112, 225', ['15', '29', '57', '112'], 3, 'Rule ×2 - 1: 8×2-1=15, 15×2-1=29, 29×2-1=57 -> 57×2-1 = 113 (112 is wrong; 113×2-1 = 225).', ['wrong-term-series', 'series-completion', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('wt-pyq-03', 'SBI PO Prelims', 2022, 'Find the wrong term: 5, 10, 30, 120, 600, 3500', ['10', '30', '600', '3500'], 3, 'Factorial multiplier: ×2, ×3, ×4, ×5, ×6 -> 600 × 6 = 3600 (3500 is wrong).', ['wrong-term-series', 'series-completion', 'reasoning-ability', 'ibps-po']),
  buildPYQ('wt-pyq-04', 'RRB NTPC', 2021, 'Find the wrong number in the series: 2, 6, 12, 20, 32, 42', ['6', '12', '32', '42'], 2, 'Product n(n+1): 1×2, 2×3, 3×4, 4×5, 5×6 = 30 (32 is wrong), 6×7=42.', ['wrong-term-series', 'series-completion', 'reasoning-ability', 'rrb-ntpc']),
];

export const SERIES_SUBTOPIC_BUNDLES: Record<
  SeriesSubtopicKey,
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
    practiceQuestions: SeriesSeedQuestion[];
    pyqs: PYQItem[];
    tagSlugs: string[];
  }
> = {
  number_series: {
    nodeId: SERIES_NS_UUIDS.number_series.nodeId,
    slug: 'Number_Series',
    title: 'Number Series',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Series_Completion/Number_Series',
    serialNumber: '01.01.03.01',
    lessonId: SERIES_NS_UUIDS.number_series.lessonId,
    topicId: SERIES_NS_UUIDS.number_series.topicId,
    summary: 'Master difference pyramids, ×n±k multiplication, cube/square landmarks, and alternating dual-track sequences.',
    sequences: NUMBER_SERIES_SEQUENCES,
    tasks: NUMBER_SERIES_TASKS,
    practiceQuestions: NUMBER_SERIES_PRACTICE,
    pyqs: NUMBER_SERIES_PYQS,
    tagSlugs: ['number-series', 'series-completion', 'reasoning-ability'],
  },
  alphabet_series: {
    nodeId: SERIES_NS_UUIDS.alphabet_series.nodeId,
    slug: 'Alphabet_Series',
    title: 'Alphabet Series',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Series_Completion/Alphabet_Series',
    serialNumber: '01.01.03.02',
    lessonId: SERIES_NS_UUIDS.alphabet_series.lessonId,
    topicId: SERIES_NS_UUIDS.alphabet_series.topicId,
    summary: 'Decode single and multi-column letter progressions using EJOTY ranks, mod-26 wrap, and opposite mirrors.',
    sequences: ALPHABET_SERIES_SEQUENCES,
    tasks: ALPHABET_SERIES_TASKS,
    practiceQuestions: ALPHABET_SERIES_PRACTICE,
    pyqs: ALPHABET_SERIES_PYQS,
    tagSlugs: ['alphabet-series', 'series-completion', 'reasoning-ability'],
  },
  alphanumeric_series: {
    nodeId: SERIES_NS_UUIDS.alphanumeric_series.nodeId,
    slug: 'Alphanumeric_Series',
    title: 'Alphanumeric Series',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Series_Completion/Alphanumeric_Series',
    serialNumber: '01.01.03.03',
    lessonId: SERIES_NS_UUIDS.alphanumeric_series.lessonId,
    topicId: SERIES_NS_UUIDS.alphanumeric_series.topicId,
    summary: 'Solve coupled letter-number progressions and IBPS directional string-scanning challenges.',
    sequences: ALPHANUMERIC_SERIES_SEQUENCES,
    tasks: ALPHANUMERIC_SERIES_TASKS,
    practiceQuestions: ALPHANUMERIC_SERIES_PRACTICE,
    pyqs: ALPHANUMERIC_SERIES_PYQS,
    tagSlugs: ['alphanumeric-series', 'series-completion', 'reasoning-ability'],
  },
  continuous_pattern_series: {
    nodeId: SERIES_NS_UUIDS.continuous_pattern_series.nodeId,
    slug: 'Continuous_Pattern_Series',
    title: 'Continuous Pattern Series',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Series_Completion/Continuous_Pattern_Series',
    serialNumber: '01.01.03.04',
    lessonId: SERIES_NS_UUIDS.continuous_pattern_series.lessonId,
    topicId: SERIES_NS_UUIDS.continuous_pattern_series.topicId,
    summary: 'Use length factoring and vertical block alignment to solve continuous repeat, cyclic, and growing-run strings.',
    sequences: CONTINUOUS_PATTERN_SEQUENCES,
    tasks: CONTINUOUS_PATTERN_TASKS,
    practiceQuestions: CONTINUOUS_PATTERN_PRACTICE,
    pyqs: CONTINUOUS_PATTERN_PYQS,
    tagSlugs: ['continuous-pattern-series', 'series-completion', 'reasoning-ability'],
  },
  wrong_term_series: {
    nodeId: SERIES_NS_UUIDS.wrong_term_series.nodeId,
    slug: 'Wrong_Term_Series',
    title: 'Wrong Term Series',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Series_Completion/Wrong_Term_Series',
    serialNumber: '01.01.03.05',
    lessonId: SERIES_NS_UUIDS.wrong_term_series.lessonId,
    topicId: SERIES_NS_UUIDS.wrong_term_series.topicId,
    summary: 'Isolate faulty middle or edge terms using two-neighbor difference glitches and verified multipliers.',
    sequences: WRONG_TERM_SEQUENCES,
    tasks: WRONG_TERM_TASKS,
    practiceQuestions: WRONG_TERM_PRACTICE,
    pyqs: WRONG_TERM_PYQS,
    tagSlugs: ['wrong-term-series', 'series-completion', 'reasoning-ability'],
  },
};

export const ALL_SERIES_PRACTICE_QUESTIONS: SeriesSeedQuestion[] = Object.values(
  SERIES_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_SERIES_PYQS: PYQItem[] = Object.values(
  SERIES_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveSeriesSubtopicKey(titleOrPath: string): SeriesSubtopicKey | null {
  const lower = titleOrPath.toLowerCase();
  if (!lower.includes('series')) return null;
  if (lower.includes('alphanumeric')) return 'alphanumeric_series';
  if (lower.includes('alphabet_series') || lower.includes('alphabet series')) return 'alphabet_series';
  if (lower.includes('number_series') || lower.includes('number series')) return 'number_series';
  if (lower.includes('continuous')) return 'continuous_pattern_series';
  if (lower.includes('wrong')) return 'wrong_term_series';
  return null;
}

export function getSeriesQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
} | null {
  const p = ALL_SERIES_PRACTICE_QUESTIONS.find((item) => item.id === questionId);
  if (p) {
    return {
      isCorrect: selectedOptionId === p.correct_option_id,
      correctOptionId: p.correct_option_id,
      explanation: p.explanation,
    };
  }
  const pyq = ALL_SERIES_PYQS.find((item) => item.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: selectedOptionId === pyq.correct_option_id,
      correctOptionId: pyq.correct_option_id,
      explanation: pyq.explanation || 'Solved using standard sequence pattern.',
    };
  }
  return null;
}
