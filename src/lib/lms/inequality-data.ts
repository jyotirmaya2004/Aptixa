import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface InequalitySeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type InequalitySubtopicKey =
  | 'direct_inequality_and_priority'
  | 'comma_separated_bridge_merging'
  | 'either_or_complementary_inequality'
  | 'coded_inequality_magic_box'
  | 'missing_symbols_reverse_inequality';

const INEQ_NS_UUIDS = {
  direct_inequality_and_priority: {
    nodeId: 'a2000222-1111-4111-8111-111111111101',
    lessonId: 'a2000222-1111-4111-8111-222222222101',
    topicId: 'a2000222-1111-4111-8111-333333333101',
  },
  comma_separated_bridge_merging: {
    nodeId: 'a2000222-1111-4111-8111-111111111102',
    lessonId: 'a2000222-1111-4111-8111-222222222102',
    topicId: 'a2000222-1111-4111-8111-333333333102',
  },
  either_or_complementary_inequality: {
    nodeId: 'a2000222-1111-4111-8111-111111111103',
    lessonId: 'a2000222-1111-4111-8111-222222222103',
    topicId: 'a2000222-1111-4111-8111-333333333103',
  },
  coded_inequality_magic_box: {
    nodeId: 'a2000222-1111-4111-8111-111111111104',
    lessonId: 'a2000222-1111-4111-8111-222222222104',
    topicId: 'a2000222-1111-4111-8111-333333333104',
  },
  missing_symbols_reverse_inequality: {
    nodeId: 'a2000222-1111-4111-8111-111111111105',
    lessonId: 'a2000222-1111-4111-8111-222222222105',
    topicId: 'a2000222-1111-4111-8111-333333333105',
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
): InequalitySeedQuestion {
  const options = opts.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: text,
    option_order: idx + 1,
  }));
  const chosenOption = options[correctIndex] ?? options[0]!;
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
    correct_option_id: chosenOption.id,
    explanation,
  };
}

function buildPYQ(
  id: string,
  examName: string,
  year: number,
  questionText: string,
  opts: [string, string, string, string],
  correctIndex: number,
  explanation: string,
  tagSlugs: string[]
): PYQItem {
  const options = opts.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: text,
  }));
  const chosenOption = options[correctIndex] ?? options[0]!;
  return {
    id,
    question_text: questionText,
    exam_name: examName,
    year,
    options,
    correct_option_id: chosenOption.id,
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

const OPTION_STANDARD: [string, string, string, string] = [
  'Only conclusion I follows',
  'Only conclusion II follows',
  'Both conclusions I and II follow',
  'Neither conclusion I nor II follows',
];

const OPTION_CONCLUDE_WITH_EITHER: [string, string, string, string] = [
  'Only conclusion I follows',
  'Only conclusion II follows',
  'Either conclusion I or II follows',
  'Neither conclusion I nor II follows',
];

const OPTION_FULL_COMBO: [string, string, string, string] = [
  'Only conclusion I follows',
  'Either conclusion I or II follows',
  'Both conclusions I and II follow',
  'Neither conclusion I nor II follows',
];

// ─── Chapter Overview Slides & Tasks (Inequality) ─────────────────────────────

export const INEQUALITY_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'ineq-ch-1',
    type: 'concept_hook',
    title: 'Symbolic Order & Gate Scanning',
    subtitle: 'Reading Relational Chains in Seconds',
    content: {
      heroStatement:
        'Logical Inequality reduces comparison chains into pure directional priority: read open gates like one-way valves and spot sign reversals instantly.',
      explanation:
        'Instead of substituting trial numbers for variables like A > B >= C = D, treat ">" as an open gate, "<" as a reverse barrier, and "=" as a two-way bridge.',
    },
  },
  {
    id: 'ineq-ch-2',
    type: 'relationship_viz',
    title: 'The Four Governing Mechanics',
    subtitle: 'Explore Every Inequality Rule',
    content: {
      heroStatement:
        'Master these four logical patterns to solve direct, comma-bridged, coded, and reverse inequalities reliably.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'All Inequality Core Mechanics',
        cases: [
          {
            id: 'priority-ladder',
            label: '1. Priority Hierarchy',
            badge: '> beats >= beats =',
            rule: 'On any consistent same-direction path, strict (>) wins over compound (>=) and equal (=). Compound (>=) needs every link to be >= or = with at least one >=.',
            example: 'A = B >= C > D implies A > D definitely, while A >= C holds with >=.',
            color: 'navy',
          },
          {
            id: 'opposite-signs',
            label: '2. Opposite Sign Blocker',
            badge: 'Broken Chain',
            rule: 'If at least one ">" and one "<" face each other between X and Y on a single path, no definite comparison can ever be concluded.',
            example: 'P > Q < R leaves P vs R undetermined: >, <, and = are all possible.',
            color: 'blue',
          },
          {
            id: 'either-or-rules',
            label: '3. Complementary Pairs',
            badge: 'Either-Or Trigger',
            rule: 'Two false conclusions between the same entities form Either-Or in two ways: splitting A >= B into (A > B or A = B), OR supplying all 3 signs (<, >, =) when blocked.',
            example: 'A > B < C with conclusions (A > C) and (A <= C) triggers Either-Or.',
            color: 'emerald',
          },
          {
            id: 'magic-box-coded',
            label: '4. Coded Magic Box',
            badge: 'Banking Special',
            rule: 'Map symbolic operators (@, #, $, %, &) onto a 5-slot directional grid placing strict signs on outer corners and compound signs inward, keeping = in the centre.',
            example: 'Decoding once eliminates sign-flip errors across 5 linked questions at once.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'ineq-ch-3',
    type: 'formula_rule',
    title: 'The Open-Gate Priority Rule',
    subtitle: 'Single-Pass Scanning Algorithm',
    content: {
      heroStatement: 'Strict Sign > Compound Sign > Equal Sign',
      governingFormula: 'A > B holds iff the path A -> B has zero reverse gates and at least one ">"',
      formulaVariables: [
        { symbol: '> or <', meaning: 'Strict gate — wins over compound and equals whenever path direction matches.' },
        { symbol: '>= or <=', meaning: 'Compound gate — holds definitely only when every link is compound or equal.' },
        { symbol: '=', meaning: 'Neutral two-way bridge — passes the exact incoming priority across undisturbed.' },
      ],
      whenToUse: 'Walk from the wider-mouth side of the target conclusion toward the pointed side.',
      whenNotToUse: 'Stop and reject immediately whenever two operators turn in opposite directions on the span.',
    },
  },
  {
    id: 'ineq-ch-4',
    type: 'comparison',
    title: 'Definitely False vs Cannot Say',
    subtitle: 'Critical Banking Distinction',
    content: {
      heroStatement: 'Reverse Inequalities Require Proof of Contradiction',
      comparisonLeft: {
        title: 'Definitely False (Proven Opposite)',
        items: [
          'Statement strictly proves the opposite relation (e.g., A <= B contradicts A > B)',
          'From A < B = C, conclusion A >= C is Definitely False',
          'Demands unbroken consistent direction against the conclusion',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Undetermined (Merely False as Definite)',
        items: [
          'Opposite symbols collide between endpoints, leaving truth unknown',
          'From A > B < C, conclusion A > C cannot be proven Definitely False',
          'Can coincide as true for sample real numbers like A=5, B=2, C=3',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ineq-ch-5',
    type: 'exam_trap',
    title: 'Three Classic Inequality Traps',
    subtitle: 'Where Candidates Lose Easy Marks',
    content: {
      trapInsight: {
        trapName: 'Flipped Entity Order & Incomplete Two-Sign Either-Or',
        fallacyExplanation:
          'Candidates reject valid Either-Or pairs like "A > B" and "B >= A" because they forget to flip "B >= A" into "A <= B", or wrongly mark Either-Or on "A > C" and "A < C" across blocked pairs where equality is missing.',
        correctReasoning:
          'Normalize both conclusions to the exact same left-to-right entity order first, and demand {>, <, =} across blocked paths.',
        howToEvade:
          'Rewrite every conclusion starting with the first entity before testing symbol coverage or Either-Or.',
        speedRule: 'Blocked paths always need 3 signs (<, >, =); derived >= splits cleanly via 2 signs (> and =).',
      },
    },
  },
  {
    id: 'ineq-ch-6',
    type: 'worked_example',
    title: 'Walkthrough: Multi-Segment Chain',
    subtitle: 'Linking Comma-Separated Statements',
    content: {
      exampleProblem: {
        statement: 'Statements: P >= Q = R; S < R; T >= Q. Check I: P > S, II: T >= R.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trace P to S through common variable R',
            explanation: 'Reverse S < R to R > S, giving P >= Q = R > S.',
          },
          {
            stepNumber: 2,
            title: 'Apply Priority Rule on P -> S',
            explanation: 'Operators [>=, =, >] face the same direction and strict > is present, proving I (P > S).',
          },
          {
            stepNumber: 3,
            title: 'Trace T to R through common variable Q',
            explanation: 'Chain T >= Q = R uses [>=, =], proving II (T >= R) holds definitely.',
          },
        ],
        finalAnswer: 'Both conclusions I and II follow.',
      },
    },
  },
  {
    id: 'ineq-ch-7',
    type: 'active_recall',
    title: 'Active Recall: Complementary Split',
    subtitle: 'Think Before Revealing',
    content: {
      recallChallenge: {
        prompt: 'What is the exact status of the two conclusions below?',
        question: 'Statement: M >= N = O >= P. Conclusion I: M > P. Conclusion II: P = M.',
        hint: 'Simplify M >= N = O >= P first, then compare I and II.',
        answer: 'Either conclusion I or II follows.',
        explanation:
          'Scanning M to P yields M >= N = O >= P, so M >= P is definitely true. Conclusion I tests M > P and Conclusion II tests M = P; together they exhaust M >= P, triggering Either-Or.',
      },
    },
  },
  {
    id: 'ineq-ch-8',
    type: 'concept_summary',
    title: 'Inequality Mastery Blueprint',
    subtitle: 'Zero-Confusion Checklist',
    content: {
      summaryData: {
        mainConcept: 'Symbolic Inequality & Relational Deduction',
        governingRule:
          'Same-direction chain obeys Priority (> wins over >= wins over =). Opposite directions break definite proof.',
        importantExample:
          'Blocked endpoints need all 3 signs (<, >, =) for Either-Or; derived >= splits via (> and =).',
        keyTakeaway:
          'Check direct truth first, check individual falsity second, and normalize operand order before testing Either-Or.',
      },
    },
  },
];

export const INEQUALITY_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ineq-ch-task-1',
    type: 'match',
    title: 'Match Verbal Phrasing to Logical Operator',
    instructions: 'Pair each coded negation sentence with its exact inequality symbol.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'P is not greater than Q', right: 'P <= Q' },
        { id: 'm2', left: 'P is not smaller than Q', right: 'P >= Q' },
        { id: 'm3', left: 'P is neither greater nor equal to Q', right: 'P < Q' },
        { id: 'm4', left: 'P is neither greater nor smaller than Q', right: 'P = Q' },
      ],
      explanation: 'Eliminating excluded operators from {>, <, =} yields the exact symbolic sign without ambiguity.',
    },
  },
  {
    id: 'ineq-ch-task-2',
    type: 'ordering',
    title: 'Order Fast Inequality Solving Workflow',
    instructions: 'Arrange the optimal 4-step sequence to evaluate any inequality problem accurately.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Decode any coded symbols (@, #, $, %, &) using a translation key', correctOrder: 1 },
        { id: 'o2', text: 'Walk from the wide-mouth variable of Conclusion I through open gates', correctOrder: 2 },
        { id: 'o3', text: 'Reject spans containing opposing > and < barriers immediately', correctOrder: 3 },
        { id: 'o4', text: 'If both conclusions are false with matching entities, test 2-sign or 3-sign Either-Or', correctOrder: 4 },
      ],
      explanation: 'Evaluating definite paths before complementary checks eliminates premature Either-Or guesses.',
    },
  },
  {
    id: 'ineq-ch-task-3',
    type: 'conclusion_validation',
    title: 'Validate Multi-Operator Chain',
    instructions: 'Identify the strictly valid conclusion from the given chain.',
    data: {
      statementContext: 'Statement: W = X >= Y > Z <= V.',
      conclusions: ['W > Z', 'V >= Y', 'W = Y', 'X < V'],
      options: [
        { id: 'v1', text: 'W > Z', isCorrect: true },
        { id: 'v2', text: 'V >= Y', isCorrect: false },
        { id: 'v3', text: 'W = Y', isCorrect: false },
        { id: 'v4', text: 'X < V', isCorrect: false },
      ],
      explanation: 'Path W = X >= Y > Z stays strictly open with > at Y > Z, confirming W > Z.',
    },
  },
  {
    id: 'ineq-ch-task-4',
    type: 'fill_missing',
    title: 'Force "Definitely False" Condition',
    instructions: 'Select the chain that makes "A > D" Definitely False.',
    data: {
      sentenceWithBlank: 'The statement ___ guarantees that conclusion "A > D" is Definitely False.',
      missingOptions: [
        { id: 'f1', text: 'A <= B = C < D', isCorrect: true },
        { id: 'f2', text: 'A > B < C = D', isCorrect: false },
        { id: 'f3', text: 'A >= B = C < D', isCorrect: false },
        { id: 'f4', text: 'A > B >= C <= D', isCorrect: false },
      ],
      explanation: 'A <= B = C < D proves A < D definitely, strictly contradicting A > D.',
    },
  },
];

// ─── Subtopic 1: Direct Inequality & Priority Hierarchy ─────────────────────────

const DIRECT_SEQUENCES: VisualSequence[] = [
  {
    id: 'ineq-dir-1',
    type: 'concept_hook',
    title: 'Direct Chains & Open Gates',
    subtitle: 'Zero Paperwork Comparison',
    content: {
      heroStatement:
        'A single-line inequality statement is a corridor of one-way doors: read left-to-right or right-to-left seamlessly using the open-mouth metaphor.',
      explanation:
        'Imagine ">" as a funnel open on the left and closed on the right. You can step through whenever the mouth faces you, and cross freely when "=" links two terms.',
    },
  },
  {
    id: 'ineq-dir-2',
    type: 'relationship_viz',
    title: 'All Four Chain Outcomes',
    subtitle: 'Priority Ladder Explorer',
    content: {
      heroStatement: 'Inspect which relational operator wins across every type of direct segment.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Direct Inequality Cases',
        cases: [
          {
            id: 'dir-strict-win',
            label: 'Strict Winner (>)',
            badge: 'At least one >',
            rule: 'If all operators face the same way and even ONE strict operator (>) appears, the overall relation simplifies to strict >.',
            example: 'A >= B = C > D >= E resolves strictly to A > E.',
            color: 'navy',
          },
          {
            id: 'dir-compound-hold',
            label: 'Compound Hold (>=)',
            badge: 'Only >= and =',
            rule: 'Compound >= survives from start to finish only when EVERY symbol in the span is >= or = (with at least one >=).',
            example: 'P >= Q = R >= S gives P >= S, NOT definite P > S.',
            color: 'blue',
          },
          {
            id: 'dir-pure-equality',
            label: 'Pure Equality (=)',
            badge: 'All = only',
            rule: 'Equality holds definitely only when zero > or >= symbols appear between the two target entities.',
            example: 'M = N = O = P supports M = P, M >= P, and M <= P.',
            color: 'emerald',
          },
          {
            id: 'dir-blocked-collision',
            label: 'Collision Blocker (> <)',
            badge: 'Undetermined',
            rule: 'Any pair of opposing operators (> and <, >= and <=) facing each other breaks all definite conclusions.',
            example: 'K >= L < M = N blocks any definite comparison between K and N.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'ineq-dir-3',
    type: 'formula_rule',
    title: 'Symbol Precedence Hierarchy',
    subtitle: 'First / Second / Third Family',
    content: {
      heroStatement: 'Strict (>, <) beats Compound (>=, <=) beats Equal (=)',
      governingFormula: 'Path Winner = Highest-Precedence Symbol in Uniform Direction',
      formulaVariables: [
        { symbol: '>', meaning: 'Tier 1 Priority — dominates >= and = wherever direction aligns.' },
        { symbol: '>=', meaning: 'Tier 2 Priority — requires absence of strict > along the same-direction path.' },
        { symbol: '=', meaning: 'Tier 3 Priority — definite equality holds only if no other operator appears.' },
      ],
      whenToUse: 'Use across every single-segment inequality without substituting sample integers.',
      whenNotToUse: 'Never apply priority once two symbols face opposite directions inside the target range.',
    },
  },
  {
    id: 'ineq-dir-4',
    type: 'comparison',
    title: '>= in Statement vs > in Conclusion',
    subtitle: 'Most Frequent Beginner Mistake',
    content: {
      heroStatement: 'Possibility Is Not Certainty',
      comparisonLeft: {
        title: 'Given: A >= B > C (Strict Proof)',
        items: [
          'Strict drop B > C locks A strictly above C',
          'Conclusion "A > C" is definitely TRUE',
          'Conclusion "A >= C" does not follow as definite because equality A = C is impossible',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Given: A >= B >= C (Compound Chain)',
        items: [
          'Allows A = C as well as A > C',
          'Concluding "A > C" alone is FALSE (uncertain)',
          'Only compound "A >= C" follows definitely',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ineq-dir-5',
    type: 'exam_trap',
    title: 'Hidden Reverse Conclusions',
    subtitle: 'Reading Right-to-Left Carefully',
    content: {
      trapInsight: {
        trapName: 'Concluding Compound >= When Strict > Is Guaranteed',
        fallacyExplanation:
          'When statement P > Q >= R strictly establishes P > R, candidates mark conclusion "P >= R" as true thinking ">= includes >". In reasoning exams, "P >= R" requires that equality P = R remain possible, OR is rejected against a strict proof.',
        correctReasoning:
          'Distinguish strict conclusions (P > R) from compound ones (P >= R): strict statement chains yield strict conclusions, while pure >=/= chains yield compound conclusions.',
        howToEvade:
          'Scan from the open mouth of each conclusion and verify whether the derived priority tier matches the conclusion symbol.',
        speedRule: 'Reversed conclusions like "E < A" mean exact same as "A > E" — flip mentally before scanning.',
      },
    },
  },
  {
    id: 'ineq-dir-6',
    type: 'worked_example',
    title: 'Solved Direct Chain',
    subtitle: 'Two-Conclusion Scan',
    content: {
      exampleProblem: {
        statement: 'Statement: L = M < N <= O > P = Q. Conclusions I: O > L, II: M < Q.',
        steps: [
          {
            stepNumber: 1,
            title: 'Scan O -> L for Conclusion I',
            explanation: 'Walking O >= N > M = L encounters only open gates with strict > at N > M, so O > L is true.',
          },
          {
            stepNumber: 2,
            title: 'Scan Q -> M for Conclusion II',
            explanation: 'Path M < N <= O > P = Q contains opposing signs (< at M < N and > at O > P), blocking II.',
          },
        ],
        finalAnswer: 'Only conclusion I follows.',
      },
    },
  },
  {
    id: 'ineq-dir-7',
    type: 'active_recall',
    title: 'Active Recall: Priority Scan',
    subtitle: 'Instant Verification Drill',
    content: {
      recallChallenge: {
        prompt: 'Evaluate both conclusions mentally:',
        question: 'Statement: H <= I = J < K <= L. Conclusion I: L > H. Conclusion II: K >= I.',
        answer: 'Only conclusion I follows.',
        explanation:
          'Scanning L to H gives L >= K > J = I >= H (same direction with strict > present, so L > H is true). Between K and I, K > I holds strictly, so compound K >= I does not follow.',
      },
    },
  },
  {
    id: 'ineq-dir-8',
    type: 'concept_summary',
    title: 'Summary: Direct Priority Scanning',
    subtitle: 'High-Speed Execution',
    content: {
      summaryData: {
        mainConcept: 'Priority Hierarchy & Gate Scanning',
        governingRule:
          'Start from the open-mouth variable in the conclusion; stop on sign reversal; match priority level cleanly.',
        importantExample:
          'Strict chain A > B = C proves A > C; compound chain A >= B = C proves A >= C.',
        keyTakeaway:
          'Never skip checking every symbol between the conclusion endpoints.',
      },
    },
  },
];

const DIRECT_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ineq-dir-task-1',
    type: 'conclusion_validation',
    title: 'Identify Definite Outcome',
    instructions: 'Select the conclusion that follows definitely from the compound chain.',
    data: {
      statementContext: 'Statement: A >= B = C >= D = E.',
      conclusions: ['A >= E', 'A > E', 'B = D', 'A = E'],
      options: [
        { id: 'o1', text: 'A >= E', isCorrect: true },
        { id: 'o2', text: 'A > E', isCorrect: false },
        { id: 'o3', text: 'B = D', isCorrect: false },
        { id: 'o4', text: 'A = E', isCorrect: false },
      ],
      explanation: 'Every symbol between A and E is >= or =, establishing compound A >= E only.',
    },
  },
  {
    id: 'ineq-dir-task-2',
    type: 'conclusion_validation',
    title: 'Evaluate Dual Conclusions',
    instructions: 'Determine which conclusions follow from P < Q <= R > S = T.',
    data: {
      statementContext: 'Conclusions: I. R > P, II. T < Q.',
      conclusions: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
      options: [
        { id: 'o1', text: 'Only I follows', isCorrect: true },
        { id: 'o2', text: 'Only II follows', isCorrect: false },
        { id: 'o3', text: 'Both follow', isCorrect: false },
        { id: 'o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'R >= Q > P proves R > P (I true); Q <= R > S = T flips direction at R, blocking II.',
    },
  },
  {
    id: 'ineq-dir-task-3',
    type: 'fill_missing',
    title: 'Complete Strict Chain Inference',
    instructions: 'Select the guaranteed deduction from U = V < W < X.',
    data: {
      sentenceWithBlank: 'From U = V < W < X, the strictly definite inequality is ___ .',
      missingOptions: [
        { id: 'f1', text: 'X > U', isCorrect: true },
        { id: 'f2', text: 'W = V', isCorrect: false },
        { id: 'f3', text: 'U > W', isCorrect: false },
        { id: 'f4', text: 'X <= W', isCorrect: false },
      ],
      explanation: 'Two strict < operators place X strictly above U.',
    },
  },
  {
    id: 'ineq-dir-task-4',
    type: 'match',
    title: 'Match Span Signature to Result',
    instructions: 'Pair each path symbol combination with its guaranteed output.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'All = symbols on span', right: 'Definite Equality (=)' },
        { id: 'm2', left: 'Mix of >= and = (same direction)', right: 'Compound Inequality (>=)' },
        { id: 'm3', left: 'Includes at least one > (same direction)', right: 'Strict Inequality (>)' },
        { id: 'm4', left: 'Contains both > and < inside span', right: 'No Definite Relation' },
      ],
      explanation: 'Matching symbol sets directly determines the outcome in milliseconds.',
    },
  },
];

const DIRECT_PRACTICE: InequalitySeedQuestion[] = [
  buildQuestion(
    'ip-q-01',
    'Direct Inequality & Priority',
    'easy',
    'Statement: A > B >= C = D < E\nConclusions:\nI. A > D\nII. C < E',
    OPTION_STANDARD,
    2,
    'From A to D: A > B >= C = D gives A > D (I true). From C to E: C = D < E gives C < E (II true). Both follow.',
    ['inequality', 'ineq-direct-priority']
  ),
  buildQuestion(
    'ip-q-02',
    'Direct Inequality & Priority',
    'easy',
    'Statement: P >= Q = R >= S > T\nConclusions:\nI. P >= S\nII. R > T',
    OPTION_STANDARD,
    2,
    'P -> S has [>=, =, >=], confirming P >= S (I true). R -> T has [>=, >], confirming R > T (II true).',
    ['inequality', 'ineq-direct-priority']
  ),
  buildQuestion(
    'ip-q-03',
    'Direct Inequality & Priority',
    'easy',
    'Statement: M < N <= O = P < Q\nConclusions:\nI. Q > N\nII. M < P',
    OPTION_STANDARD,
    2,
    'N <= O = P < Q yields Q > N (I true). M < N <= O = P yields M < P (II true).',
    ['inequality', 'ineq-direct-priority']
  ),
  buildQuestion(
    'ip-q-04',
    'Direct Inequality & Priority',
    'easy',
    'Statement: K >= L > M = N <= O\nConclusions:\nI. K > N\nII. L <= O',
    OPTION_STANDARD,
    0,
    'K >= L > M = N confirms K > N (I true). Between L and O, signs > and <= conflict (II false).',
    ['inequality', 'ineq-direct-priority']
  ),
  buildQuestion(
    'ip-q-05',
    'Direct Inequality & Priority',
    'medium',
    'Statement: R = S <= T = U < V <= W\nConclusions:\nI. W > S\nII. R <= U',
    OPTION_STANDARD,
    2,
    'S <= T = U < V <= W gives W > S (I true). R = S <= T = U gives R <= U (II true).',
    ['inequality', 'ineq-direct-priority']
  ),
  buildQuestion(
    'ip-q-06',
    'Direct Inequality & Priority',
    'medium',
    'Statement: D > E >= F = G > H >= I\nConclusions:\nI. D > G\nII. F >= I',
    OPTION_STANDARD,
    0,
    'D > E >= F = G proves D > G (I true). F = G > H >= I proves F > I strictly, so F >= I does not follow.',
    ['inequality', 'ineq-direct-priority']
  ),
  buildQuestion(
    'ip-q-07',
    'Direct Inequality & Priority',
    'medium',
    'Statement: X <= Y < Z = A >= B > C\nConclusions:\nI. A > X\nII. Z > C',
    OPTION_STANDARD,
    2,
    'X <= Y < Z = A yields A > X (I true). Z = A >= B > C yields Z > C (II true).',
    ['inequality', 'ineq-direct-priority']
  ),
  buildQuestion(
    'ip-q-08',
    'Direct Inequality & Priority',
    'medium',
    'Statement: B = C >= D = E >= F\nConclusions:\nI. B > F\nII. C >= E',
    OPTION_STANDARD,
    1,
    'B -> F has only >= and =, so B >= F holds rather than definite B > F (I false). C >= D = E yields C >= E (II true).',
    ['inequality', 'ineq-direct-priority']
  ),
  buildQuestion(
    'ip-q-09',
    'Direct Inequality & Priority',
    'hard',
    'Statement: T < U <= V = W <= X < Y = Z\nConclusions:\nI. Z > U\nII. V < Y',
    OPTION_STANDARD,
    2,
    'U <= V = W <= X < Y = Z confirms Z > U (I true) and Y > V (II true).',
    ['inequality', 'ineq-direct-priority']
  ),
  buildQuestion(
    'ip-q-10',
    'Direct Inequality & Priority',
    'hard',
    'Statement: H > J = K <= L = M < N >= O\nConclusions:\nI. H > M\nII. N > J',
    OPTION_STANDARD,
    1,
    'H > J = K <= L = M flips direction at K, blocking I. J = K <= L = M < N proves N > J (II true).',
    ['inequality', 'ineq-direct-priority']
  ),
  buildQuestion(
    'ip-q-11',
    'Direct Inequality & Priority',
    'hard',
    'Statement: G >= H = I > J = K >= L\nConclusions:\nI. G > K\nII. H = L',
    OPTION_STANDARD,
    0,
    'G >= H = I > J = K gives G > K (I true). H = I > J = K >= L forces H > L, making H = L false.',
    ['inequality', 'ineq-direct-priority']
  ),
  buildQuestion(
    'ip-q-12',
    'Direct Inequality & Priority',
    'hard',
    'Statement: Q = R >= S = T <= U < V = W\nConclusions:\nI. W > T\nII. Q >= T',
    OPTION_STANDARD,
    2,
    'T <= U < V = W gives W > T (I true). Q = R >= S = T gives Q >= T (II true).',
    ['inequality', 'ineq-direct-priority']
  ),
];

const DIRECT_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-id-01',
    'IBPS Clerk Prelims',
    2023,
    'Statement: P >= Q > R = S <= T < U\nConclusions:\nI. P > S\nII. U > R',
    OPTION_STANDARD,
    2,
    'P >= Q > R = S confirms P > S (I true). R = S <= T < U confirms U > R (II true).',
    ['inequality', 'ineq-direct-priority', 'pyq']
  ),
  buildPYQ(
    'pyq-id-02',
    'SBI Clerk Prelims',
    2022,
    'Statement: M < N = O >= P > Q = R\nConclusions:\nI. O > R\nII. N >= P',
    OPTION_STANDARD,
    2,
    'O >= P > Q = R proves O > R (I true). N = O >= P proves N >= P (II true).',
    ['inequality', 'ineq-direct-priority', 'pyq']
  ),
  buildPYQ(
    'pyq-id-03',
    'RRB NTPC CBT-2',
    2022,
    'Statement: A = B <= C < D = E >= F\nConclusions:\nI. E > A\nII. C < F',
    OPTION_STANDARD,
    0,
    'A = B <= C < D = E confirms E > A (I true). C < D = E >= F flips signs at E, blocking II.',
    ['inequality', 'ineq-direct-priority', 'pyq']
  ),
  buildPYQ(
    'pyq-id-04',
    'SSC CGL Tier-II',
    2023,
    'Statement: Z > Y >= X = W > V <= U\nConclusions:\nI. Z > W\nII. Y >= U',
    OPTION_STANDARD,
    0,
    'Z > Y >= X = W gives Z > W (I true). Y >= X = W > V <= U conflicts at V, blocking II.',
    ['inequality', 'ineq-direct-priority', 'pyq']
  ),
];

// ─── Subtopic 2: Comma-Separated & Multi-Segment Bridges ──────────────────────

const BRIDGE_SEQUENCES: VisualSequence[] = [
  {
    id: 'ineq-br-1',
    type: 'concept_hook',
    title: 'Bridging Disjoint Statements',
    subtitle: 'Connecting Through Anchor Variables',
    content: {
      heroStatement:
        'Comma-separated statements hide a shared bridge variable: locate the anchor letter connecting source to destination without rewriting the whole chain.',
      explanation:
        'Exams split long chains into 2, 3, or 4 fragments. Anchor jumping cuts solve time below 15 seconds per problem.',
    },
  },
  {
    id: 'ineq-br-2',
    type: 'relationship_viz',
    title: 'Four Bridge Merging Archetypes',
    subtitle: 'Path-Stitching Techniques',
    content: {
      heroStatement: 'Inspect each pattern of comma-separated fragments and how to traverse them safely.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Statement Bridging Cases',
        cases: [
          {
            id: 'br-direct-tail',
            label: 'Tail-to-Head Join',
            badge: 'Same Order',
            rule: 'Second fragment begins with the same variable that ends the first fragment; merge directly without flipping signs.',
            example: 'A > B >= C; C = D > E merges cleanly to A > B >= C = D > E.',
            color: 'navy',
          },
          {
            id: 'br-tail-tail-flip',
            label: 'Tail-to-Tail Reversal',
            badge: 'Sign Flip Required',
            rule: 'If anchor variable appears on the right side of the second fragment, invert every operator while linking mentally.',
            example: 'A > B; C <= B flips to B >= C, giving A > B >= C.',
            color: 'blue',
          },
          {
            id: 'br-two-hop-bridge',
            label: '3-Fragment Relay',
            badge: 'Two Bridges',
            rule: 'Trace consecutively through shared anchors linking fragment 1 -> fragment 2 -> fragment 3, verifying gate openness at each hop.',
            example: 'P >= Q; R = Q; S < R chains P >= Q = R > S.',
            color: 'emerald',
          },
          {
            id: 'br-dead-branch',
            label: 'Closed-Bridge Decoy',
            badge: 'Broken Path',
            rule: 'Even when an anchor links two fragments, an opposing gate on either side immediately voids any definite proof.',
            example: 'K > L; M > L yields K > L < M, leaving K vs M undetermined.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'ineq-br-3',
    type: 'formula_rule',
    title: 'Mental Anchor-Hopping Formula',
    subtitle: 'No Rewriting Needed',
    content: {
      heroStatement: 'Source  ->  Anchor 1  ->  (Anchor 2)  ->  Target',
      governingFormula: 'Open Gate Across Hop? Retain Highest Priority : Terminate Immediately',
      formulaVariables: [
        { symbol: 'Anchor', meaning: 'Shared letter appearing in two comma-separated fragments.' },
        { symbol: 'Flip Rule', meaning: 'Stepping right-to-left across a fragment inverts > to < and >= to <=.' },
        { symbol: 'Result', meaning: 'Combine priorities across hops exactly like a single-line statement.' },
      ],
      whenToUse: 'Use whenever 2 to 4 comma-separated statements are given.',
      whenNotToUse: 'Do not trace further once any hop hits a closed gate.',
    },
  },
  {
    id: 'ineq-br-4',
    type: 'comparison',
    title: 'Full Merge vs Direct Anchor Jump',
    subtitle: 'Speed Comparison Under Timed Pressure',
    content: {
      heroStatement: 'Jump Directly Using Anchor Gates',
      comparisonLeft: {
        title: 'Direct Anchor Scanning',
        items: [
          'Reads Source -> Anchor gate directly, then Anchor -> Target gate in one pass',
          'Avoids transcription errors across 8-letter statements',
          'Finishes in ~8 seconds per question',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Full Chain Rewriting',
        items: [
          'Rewrites every fragment onto rough sheet before checking Conclusion I',
          'Prone to reversing signs while stitching 4 branches',
          'Wastes 25+ seconds per question set',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ineq-br-5',
    type: 'exam_trap',
    title: 'Bridge Reversal & Sign-Flip Mistakes',
    subtitle: 'Common Multi-Segment Errors',
    content: {
      trapInsight: {
        trapName: 'Concatenating Fragments Without Checking Anchor Side',
        fallacyExplanation:
          'In "A >= B; D > B", students spot two ">" operators pointing right and wrongly chain them into A >= B > D, missing that BOTH A and D exceed anchor B.',
        correctReasoning:
          'Always ask whether the shared anchor is BIGGER or SMALLER than each connected branch.',
        howToEvade:
          'Flip right-hand anchors mentally before moving from fragment 1 to fragment 2.',
        speedRule: 'Two branches both opening away from a shared letter ("A > B" and "D > B") ALWAYS collide!',
      },
    },
  },
  {
    id: 'ineq-br-6',
    type: 'worked_example',
    title: 'Walkthrough: 3-Fragment Comma Chain',
    subtitle: 'Anchor Traversal in Action',
    content: {
      exampleProblem: {
        statement: 'Statements: F >= G > H; I < H; J >= G. Check I: F > I, II: J > H.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify I (F > I) via Anchor H',
            explanation: 'F >= G > H joins I < H (flipped to H > I), giving F >= G > H > I -> I follows.',
          },
          {
            stepNumber: 2,
            title: 'Verify II (J > H) via Anchor G',
            explanation: 'J >= G joins G > H cleanly, giving J >= G > H -> II follows.',
          },
        ],
        finalAnswer: 'Both conclusions I and II follow.',
      },
    },
  },
  {
    id: 'ineq-br-7',
    type: 'active_recall',
    title: 'Active Recall: 4-Piece Bridge',
    subtitle: 'Mental Linking Exercise',
    content: {
      recallChallenge: {
        prompt: 'Link these four comma fragments mentally:',
        question: 'Statements: P = Q; S > R; Q <= R; T < S. Does "T < P" follow?',
        hint: 'Check how both P and T relate to S.',
        answer: 'No, Conclusion does not follow.',
        explanation:
          'P = Q <= R < S puts S > P, while T < S puts S > T. Both P and T sit below S, colliding at S with no definite link.',
      },
    },
  },
  {
    id: 'ineq-br-8',
    type: 'concept_summary',
    title: 'Summary: Comma-Bridge Mastery',
    subtitle: 'Fast Multi-Segment Scanning',
    content: {
      summaryData: {
        mainConcept: 'Anchor-Based Multi-Segment Bridging',
        governingRule:
          'Follow open mouths through shared variables; invert operators whenever stepping right-to-left across a fragment.',
        importantExample:
          'From A >= B and C <= B, B bridges them cleanly as A >= B >= C.',
        keyTakeaway:
          'Never join fragments by text position alone — preserve which side owns the open mouth.',
      },
    },
  },
];

const BRIDGE_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ineq-br-task-1',
    type: 'conclusion_validation',
    title: 'Bridge Through Equal & Strict Anchors',
    instructions: 'Select the definite deduction across the three fragments.',
    data: {
      statementContext: 'Statements: M > N = O; P >= O; Q < N.',
      conclusions: ['M > Q', 'P >= M', 'P < Q', 'O > M'],
      options: [
        { id: 'o1', text: 'M > Q', isCorrect: true },
        { id: 'o2', text: 'P >= M', isCorrect: false },
        { id: 'o3', text: 'P < Q', isCorrect: false },
        { id: 'o4', text: 'O > M', isCorrect: false },
      ],
      explanation: 'M > N paired with Q < N (N > Q) establishes M > N > Q, confirming M > Q.',
    },
  },
  {
    id: 'ineq-br-task-2',
    type: 'fill_missing',
    title: 'Spot Colliding Comma Bridge',
    instructions: 'Determine what K <= L; M > N; L = M proves between K and N.',
    data: {
      sentenceWithBlank: 'Joining K <= L, L = M, and M > N yields ___ between K and N.',
      missingOptions: [
        { id: 'f1', text: 'No definite relation (undetermined)', isCorrect: true },
        { id: 'f2', text: 'K < N', isCorrect: false },
        { id: 'f3', text: 'K > N', isCorrect: false },
        { id: 'f4', text: 'K = N', isCorrect: false },
      ],
      explanation: 'K <= L = M > N reverses sign direction at M, leaving K vs N undetermined.',
    },
  },
  {
    id: 'ineq-br-task-3',
    type: 'ordering',
    title: 'Order Fragment Traversal Steps',
    instructions: 'Order the steps to verify "W > Z" from "W >= X; Z < Y; Y = X".',
    data: {
      stepsToOrder: [
        { id: 's1', text: 'Start at W >= X in fragment 1', correctOrder: 1 },
        { id: 's2', text: 'Step through equal bridge X = Y (right-to-left)', correctOrder: 2 },
        { id: 's3', text: 'Invert Z < Y into Y > Z to connect Z', correctOrder: 3 },
        { id: 's4', text: 'Combine W >= X = Y > Z to confirm W > Z', correctOrder: 4 },
      ],
      explanation: 'Stepping backwards through = keeps signs unchanged, and flipping Z < Y confirms strict W > Z.',
    },
  },
  {
    id: 'ineq-br-task-4',
    type: 'match',
    title: 'Match Bridge Pattern to Joined Chain',
    instructions: 'Pair each statement fragment pair with its accurate merged inequality.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'A > B; B >= C', right: 'A > B >= C (A > C)' },
        { id: 'm2', left: 'A > B; C <= B', right: 'A > B >= C (flip C <= B)' },
        { id: 'm3', left: 'A > B; C > B', right: 'A > B < C (Blocked)' },
        { id: 'm4', left: 'A = B; B <= C', right: 'A = B <= C (A <= C)' },
      ],
      explanation: 'Checking which side of anchor B opens the mouth immediately settles valid vs blocked merges.',
    },
  },
];

const BRIDGE_PRACTICE: InequalitySeedQuestion[] = [
  buildQuestion(
    'ib-q-01',
    'Comma-Separated Bridges',
    'easy',
    'Statements: A > B = C; D >= C; E < B\nConclusions:\nI. A > E\nII. D >= B',
    OPTION_STANDARD,
    2,
    'A > B > E confirms A > E (I true). D >= C = B confirms D >= B (II true).',
    ['inequality', 'ineq-comma-bridges']
  ),
  buildQuestion(
    'ib-q-02',
    'Comma-Separated Bridges',
    'easy',
    'Statements: P <= Q < R; S >= R; T = Q\nConclusions:\nI. S > T\nII. P < R',
    OPTION_STANDARD,
    2,
    'S >= R > Q = T gives S > T (I true). P <= Q < R gives P < R (II true).',
    ['inequality', 'ineq-comma-bridges']
  ),
  buildQuestion(
    'ib-q-03',
    'Comma-Separated Bridges',
    'easy',
    'Statements: K >= L; M < L; N = K\nConclusions:\nI. N > M\nII. L <= N',
    OPTION_STANDARD,
    2,
    'N = K >= L > M confirms N > M (I true) and N >= L (L <= N, II true).',
    ['inequality', 'ineq-comma-bridges']
  ),
  buildQuestion(
    'ib-q-04',
    'Comma-Separated Bridges',
    'easy',
    'Statements: G < H = I; J > I; K <= G\nConclusions:\nI. J > K\nII. H > K',
    OPTION_STANDARD,
    2,
    'J > I = H > G >= K gives J > K (I true) and H > K (II true).',
    ['inequality', 'ineq-comma-bridges']
  ),
  buildQuestion(
    'ib-q-05',
    'Comma-Separated Bridges',
    'medium',
    'Statements: M >= N; O = P; N < O; Q > P\nConclusions:\nI. Q > N\nII. M < P',
    OPTION_STANDARD,
    0,
    'Q > P = O > N gives Q > N (I true). Between M and P: M >= N < O = P blocks comparison (II false).',
    ['inequality', 'ineq-comma-bridges']
  ),
  buildQuestion(
    'ib-q-06',
    'Comma-Separated Bridges',
    'medium',
    'Statements: R <= S = T; U < T; V >= S\nConclusions:\nI. V > U\nII. R <= V',
    OPTION_STANDARD,
    2,
    'V >= S = T > U proves V > U (I true). R <= S <= V proves R <= V (II true).',
    ['inequality', 'ineq-comma-bridges']
  ),
  buildQuestion(
    'ib-q-07',
    'Comma-Separated Bridges',
    'medium',
    'Statements: X = Y >= Z; A > X; B < Y; C >= Z\nConclusions:\nI. A > B\nII. A > Z',
    OPTION_STANDARD,
    2,
    'A > X = Y > B confirms A > B (I true). A > X = Y >= Z confirms A > Z (II true).',
    ['inequality', 'ineq-comma-bridges']
  ),
  buildQuestion(
    'ib-q-08',
    'Comma-Separated Bridges',
    'medium',
    'Statements: D > E; F = G; H <= E; G >= D\nConclusions:\nI. F > H\nII. G > E',
    OPTION_STANDARD,
    2,
    'F = G >= D > E >= H gives F > H (I true) and G > E (II true).',
    ['inequality', 'ineq-comma-bridges']
  ),
  buildQuestion(
    'ib-q-09',
    'Comma-Separated Bridges',
    'hard',
    'Statements: L >= M; N > M; P = O; N <= O; Q < L\nConclusions:\nI. P > M\nII. O > Q',
    OPTION_STANDARD,
    0,
    'P = O >= N > M proves P > M (I true). Path O -> Q goes O >= N > M <= L > Q, colliding at M <= L (II false).',
    ['inequality', 'ineq-comma-bridges']
  ),
  buildQuestion(
    'ib-q-10',
    'Comma-Separated Bridges',
    'hard',
    'Statements: W <= X; Y = Z; X < Y; U >= W; V > Z\nConclusions:\nI. V > W\nII. U <= Y',
    OPTION_STANDARD,
    0,
    'V > Z = Y > X >= W proves V > W (I true). U >= W <= X < Y blocks U vs Y (II false).',
    ['inequality', 'ineq-comma-bridges']
  ),
  buildQuestion(
    'ib-q-11',
    'Comma-Separated Bridges',
    'hard',
    'Statements: C = D >= E; F <= G; E < F; H > G\nConclusions:\nI. H > E\nII. C <= F',
    OPTION_STANDARD,
    0,
    'H > G >= F > E proves H > E (I true). C = D >= E < F collides at E (II false).',
    ['inequality', 'ineq-comma-bridges']
  ),
  buildQuestion(
    'ib-q-12',
    'Comma-Separated Bridges',
    'hard',
    'Statements: B >= A > K; L <= K; M = A; N < L\nConclusions:\nI. B > N\nII. M > N',
    OPTION_STANDARD,
    2,
    'B >= A > K >= L > N gives B > N (I true), and M = A > K >= L > N gives M > N (II true).',
    ['inequality', 'ineq-comma-bridges']
  ),
];

const BRIDGE_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-ib-01',
    'IBPS PO Prelims',
    2023,
    'Statements: K >= L > M; N = L; O < M; P >= K\nConclusions:\nI. P > O\nII. N >= M',
    OPTION_STANDARD,
    0,
    'P >= K >= L > M > O gives P > O (I true). N = L > M gives N > M strictly, so N >= M does not follow (II false).',
    ['inequality', 'ineq-comma-bridges', 'pyq']
  ),
  buildPYQ(
    'pyq-ib-02',
    'SBI PO Prelims',
    2022,
    'Statements: A < B <= C; D = B; E > C; F <= A\nConclusions:\nI. E > F\nII. D < E',
    OPTION_STANDARD,
    2,
    'E > C >= B > A >= F gives E > F (I true). E > C >= B = D gives E > D, i.e., D < E (II true).',
    ['inequality', 'ineq-comma-bridges', 'pyq']
  ),
  buildPYQ(
    'pyq-ib-03',
    'RRB Clerk Prelims',
    2023,
    'Statements: S = T >= U; W < U; V > S\nConclusions:\nI. V > W\nII. W < T',
    OPTION_STANDARD,
    2,
    'V > S = T >= U > W yields both V > W and T > W (W < T).',
    ['inequality', 'ineq-comma-bridges', 'pyq']
  ),
  buildPYQ(
    'pyq-ib-04',
    'SSC CGL Tier-II',
    2024,
    'Statements: P > Q; R <= Q; S = R; T > S\nConclusions:\nI. P > S\nII. T > Q',
    OPTION_STANDARD,
    0,
    'P > Q >= R = S gives P > S (I true). Q >= R = S < T blocks Q vs T (II false).',
    ['inequality', 'ineq-comma-bridges', 'pyq']
  ),
];

// ─── Subtopic 3: Either-Or & Complementary Pairs ──────────────────────────────

const EITHER_SEQUENCES: VisualSequence[] = [
  {
    id: 'ineq-eo-1',
    type: 'concept_hook',
    title: 'When Two False Statements Form One Truth',
    subtitle: 'Mastering Either-Or Logic',
    content: {
      heroStatement:
        'An Either-Or conclusion never relies on intuition: it triggers strictly when two individually uncertain claims completely partition all surviving possibilities.',
      explanation:
        'In banking and SSC exams, missing Either-Or is the single biggest source of negative marks in Inequality. Master the 2-symbol split and 3-symbol blocked laws.',
    },
  },
  {
    id: 'ineq-eo-2',
    type: 'relationship_viz',
    title: 'The Four Either-Or Scenarios',
    subtitle: '2-Symbol vs 3-Symbol Exhaustive Cases',
    content: {
      heroStatement: 'Compare valid Either-Or triggers against look-alike traps.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'All Either-Or Mechanics',
        cases: [
          {
            id: 'eo-2sign-split',
            label: '1. Compound Split (>=)',
            badge: 'Case 1: 2 Symbols',
            rule: 'When statement definitely yields A >= B, conclusions (A > B) and (A = B) fail alone yet exhaustively cover >= -> Either I or II follows.',
            example: 'P >= Q = R with I: P > R, II: R = P triggers Either-Or.',
            color: 'navy',
          },
          {
            id: 'eo-3sign-blocked',
            label: '2. Blocked Pair (<, >, =)',
            badge: 'Case 2: 3 Symbols',
            rule: 'When A and B have opposite signs (undetermined), ALL THREE relations (>, <, =) must appear between A and B across the two conclusions.',
            example: 'A > B < C with I: A > C, II: A <= C supplies >, <, and = -> Either-Or.',
            color: 'blue',
          },
          {
            id: 'eo-2sign-trap',
            label: '3. Incomplete Blocked Trap',
            badge: 'Neither Follows',
            rule: 'Across a blocked pair, (A > C) paired with (A < C) omits equality (=), so Either-Or fails and the answer is Neither.',
            example: 'A > B < C permits A = C (e.g., A=5, B=2, C=5), breaking (A > C or A < C).',
            color: 'emerald',
          },
          {
            id: 'eo-equal-sub',
            label: '4. Equality Substitution',
            badge: 'Hidden Same Entities',
            rule: 'Even when conclusion II names C instead of B, an explicit equality B = C in the statement unites both conclusions onto identical terms.',
            example: 'M >= N = O with I: M > N, II: M = O forms Either-Or via N = O.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'ineq-eo-3',
    type: 'formula_rule',
    title: 'Two Ironclad Laws of Either-Or',
    subtitle: 'Decision Tree Before Answering Neither',
    content: {
      heroStatement: 'Law 1 (Derived >=): (> and =). Law 2 (Blocked): All 3 (<, >, =).',
      governingFormula: 'Step 1: Both false -> Step 2: Same subjects (or equal alias) -> Step 3: Law 1 or Law 2',
      formulaVariables: [
        { symbol: 'Compound Split', meaning: 'Derived A >= B triggers Either-Or only for {A > B, A = B}.' },
        { symbol: 'Trichotomy Split', meaning: 'Blocked A ? B triggers Either-Or for any pair covering {>, <, =}.' },
        { symbol: 'Normalization', meaning: 'Always write both conclusions as A _ B before counting signs.' },
      ],
      whenToUse: 'Run immediately whenever BOTH conclusions test false independently and name the same entities.',
      whenNotToUse: 'Never consider Either-Or if either conclusion holds true on its own.',
    },
  },
  {
    id: 'ineq-eo-4',
    type: 'comparison',
    title: 'Reversed Order Illusion',
    subtitle: 'Checking Symbol Coverage Correctly',
    content: {
      heroStatement: 'Always Rewrite Both Conclusions Starting With the Same Entity',
      comparisonLeft: {
        title: 'Valid Trio: "A > B" and "B >= A"',
        items: [
          'Flip second conclusion to A <= B',
          'Combined operator set between A and B: {>, <=} = {>, <, =}',
          'Triggers valid 3-symbol Either-Or over blocked A and B',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Duplicate Decoy: "A > B" and "B < A"',
        items: [
          'Flip second conclusion to A > B',
          'Both conclusions repeat the exact same claim',
          'Omits < and =, yielding Neither follows',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ineq-eo-5',
    type: 'exam_trap',
    title: 'Subtle Either-Or Mistakes',
    subtitle: 'Guaranteed Exam Filters',
    content: {
      trapInsight: {
        trapName: 'Missing Equality Aliases or Rejecting {>=, <=} Over Blocked Pairs',
        fallacyExplanation:
          'When P > Q < R yields conclusions "P >= R" and "P <= R", students assume repeated "=" disqualifies Either-Or. In real numbers, at least one of P >= R or P <= R MUST hold!',
        correctReasoning:
          'Whenever all three operators (>, <, =) are distributed across the two conclusions between blocked entities, Either-Or holds even if "=" appears twice.',
        howToEvade:
          'Substitute all direct equalities first, normalize entity order, and verify symbol coverage.',
        speedRule: 'Over blocked terms: {>=, <=} = {>, <=} = {>=, <} = Either-Or; {>, <} = Neither.',
      },
    },
  },
  {
    id: 'ineq-eo-6',
    type: 'worked_example',
    title: 'Walkthrough: Equality Alias Either-Or',
    subtitle: 'Subtle IBPS PO Pattern',
    content: {
      exampleProblem: {
        statement: 'Statements: D >= E = F > G; H = D. Conclusions I: H > F, II: F = D.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify individual uncertainty',
            explanation: 'H = D >= E = F proves D >= F only, so neither H > F nor F = D is definitely true.',
          },
          {
            stepNumber: 2,
            title: 'Apply equality substitution H = D',
            explanation: 'Rewrite I (H > F) as D > F, and normalize II (F = D) as D = F.',
          },
          {
            stepNumber: 3,
            title: 'Check Compound Split Rule',
            explanation: 'D > F and D = F completely partition derived D >= F -> Either I or II follows.',
          },
        ],
        finalAnswer: 'Either conclusion I or II follows.',
      },
    },
  },
  {
    id: 'ineq-eo-7',
    type: 'active_recall',
    title: 'Active Recall: Blocked Symbol Check',
    subtitle: 'Test Your Normalized Order Skill',
    content: {
      recallChallenge: {
        prompt: 'Statement: P > Q <= R < S. Decide the exact verdict:',
        question: 'Conclusion I: P > S. Conclusion II: S >= P.',
        hint: 'Rewrite S >= P starting with P.',
        answer: 'Either conclusion I or II follows.',
        explanation:
          'P > Q <= R < S blocks comparison between P and S. Normalizing S >= P gives P <= S. Paired with P > S, all three operators (>, <, =) are covered.',
      },
    },
  },
  {
    id: 'ineq-eo-8',
    type: 'concept_summary',
    title: 'Summary: Either-Or Decision Protocol',
    subtitle: 'Zero Ambiguity Checklist',
    content: {
      summaryData: {
        mainConcept: 'Complementary Conclusion Pairs',
        governingRule:
          'Check individual falsity first, substitute equals, align subject order, then verify Compound Split (> + =) or Blocked Trio (<, >, =).',
        importantExample:
          'Over blocked terms, (P > S & P < S) is Neither, whereas (P > S & S >= P) is Either-Or.',
        keyTakeaway:
          'Normalize every conclusion into X _ Y before counting covered operators.',
      },
    },
  },
];

const EITHER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ineq-eo-task-1',
    type: 'conclusion_validation',
    title: 'Compound Split Verification',
    instructions: 'Evaluate the conclusions from A >= B = C.',
    data: {
      statementContext: 'Statement: A >= B = C. Conclusions: I. A > C, II. A = C.',
      conclusions: [
        'Either I or II follows',
        'Neither I nor II follows',
        'Both I and II follow',
        'Only I follows',
      ],
      options: [
        { id: 'o1', text: 'Either I or II follows', isCorrect: true },
        { id: 'o2', text: 'Neither I nor II follows', isCorrect: false },
        { id: 'o3', text: 'Both I and II follow', isCorrect: false },
        { id: 'o4', text: 'Only I follows', isCorrect: false },
      ],
      explanation: 'A >= C exhaustively splits into A > C or A = C.',
    },
  },
  {
    id: 'ineq-eo-task-2',
    type: 'conclusion_validation',
    title: 'Spot Missing-Equality Trap',
    instructions: 'Evaluate K > L < M with strictly opposing conclusions.',
    data: {
      statementContext: 'Statement: K > L < M. Conclusions: I. K > M, II. K < M.',
      conclusions: [
        'Neither I nor II follows',
        'Either I or II follows',
        'Only I follows',
        'Only II follows',
      ],
      options: [
        { id: 'o1', text: 'Neither I nor II follows', isCorrect: true },
        { id: 'o2', text: 'Either I or II follows', isCorrect: false },
        { id: 'o3', text: 'Only I follows', isCorrect: false },
        { id: 'o4', text: 'Only II follows', isCorrect: false },
      ],
      explanation: 'K and M are blocked, leaving K = M possible. Omitting equality fails Either-Or.',
    },
  },
  {
    id: 'ineq-eo-task-3',
    type: 'fill_missing',
    title: 'Flip Reversed Conclusion Order',
    instructions: 'Evaluate P > Q <= R with I: P >= R and II: R > P.',
    data: {
      sentenceWithBlank: 'Normalizing R > P to P < R paired with P >= R yields ___ .',
      missingOptions: [
        { id: 'f1', text: 'Either I or II follows', isCorrect: true },
        { id: 'f2', text: 'Neither I nor II follows', isCorrect: false },
        { id: 'f3', text: 'Only I follows', isCorrect: false },
        { id: 'f4', text: 'Only II follows', isCorrect: false },
      ],
      explanation: 'P >= R and P < R cover all three symbols {>, =, <} across blocked P and R.',
    },
  },
  {
    id: 'ineq-eo-task-4',
    type: 'match',
    title: 'Match Conclusion Pair to Verdict (Given Blocked A ? C)',
    instructions: 'Assuming A and C sit across opposing gates, match each conclusion pair to its verdict.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'I: A > C, II: C >= A', right: 'Either I or II (covers >, <, =)' },
        { id: 'm2', left: 'I: A > C, II: A < C', right: 'Neither follows (missing =)' },
        { id: 'm3', left: 'I: A >= C, II: A <= C', right: 'Either I or II (trichotomy holds)' },
        { id: 'm4', left: 'I: A > C, II: C < A', right: 'Neither follows (duplicate statements)' },
      ],
      explanation: 'Checking operator set coverage after normalizing subject order catches every trap.',
    },
  },
];

const EITHER_PRACTICE: InequalitySeedQuestion[] = [
  buildQuestion(
    'ie-q-01',
    'Either-Or Complementary Pairs',
    'easy',
    'Statement: A >= B = C <= D\nConclusions:\nI. A > C\nII. A = C',
    OPTION_CONCLUDE_WITH_EITHER,
    2,
    'A >= B = C implies A >= C, which exhaustively splits into A > C (I) or A = C (II). Either follows.',
    ['inequality', 'ineq-either-or']
  ),
  buildQuestion(
    'ie-q-02',
    'Either-Or Complementary Pairs',
    'easy',
    'Statement: P > Q < R = S\nConclusions:\nI. P > S\nII. P <= S',
    OPTION_CONCLUDE_WITH_EITHER,
    2,
    'P and S are blocked (opposite signs > and <). Conclusions supply > and <= (covering >, <, =). Either follows.',
    ['inequality', 'ineq-either-or']
  ),
  buildQuestion(
    'ie-q-03',
    'Either-Or Complementary Pairs',
    'easy',
    'Statement: K > L <= M = N\nConclusions:\nI. K > N\nII. K < N',
    OPTION_CONCLUDE_WITH_EITHER,
    3,
    'Between blocked K and N, K = N is also possible, so missing equality (=) means Neither follows.',
    ['inequality', 'ineq-either-or']
  ),
  buildQuestion(
    'ie-q-04',
    'Either-Or Complementary Pairs',
    'easy',
    'Statement: T = U <= V = W\nConclusions:\nI. W > T\nII. T = W',
    OPTION_CONCLUDE_WITH_EITHER,
    2,
    'W >= T holds from T = U <= V = W. Conclusions I (W > T) and II (W = T) form a valid compound split.',
    ['inequality', 'ineq-either-or']
  ),
  buildQuestion(
    'ie-q-05',
    'Either-Or Complementary Pairs',
    'medium',
    'Statements: B > C; D >= C; E = B\nConclusions:\nI. E > D\nII. D >= E',
    OPTION_CONCLUDE_WITH_EITHER,
    2,
    'E = B > C <= D breaks definite E vs D comparison. Flipping II (D >= E) gives E <= D, covering all 3 signs (>, <, =) with I (E > D).',
    ['inequality', 'ineq-either-or']
  ),
  buildQuestion(
    'ie-q-06',
    'Either-Or Complementary Pairs',
    'medium',
    'Statement: G >= H = I > J\nConclusions:\nI. G > I\nII. G = H',
    OPTION_CONCLUDE_WITH_EITHER,
    2,
    'Using H = I, Conclusions I (G > I) and II (G = I) both evaluate against G >= I -> Either I or II follows.',
    ['inequality', 'ineq-either-or']
  ),
  buildQuestion(
    'ie-q-07',
    'Either-Or Complementary Pairs',
    'medium',
    'Statement: M < N = O >= P\nConclusions:\nI. M >= P\nII. M <= P',
    OPTION_CONCLUDE_WITH_EITHER,
    2,
    'Between blocked M and P, any real pair satisfies M >= P or M <= P (covering >, =, <). Either I or II follows.',
    ['inequality', 'ineq-either-or']
  ),
  buildQuestion(
    'ie-q-08',
    'Either-Or Complementary Pairs',
    'medium',
    'Statement: R > S = T <= U\nConclusions:\nI. R > U\nII. U < R',
    OPTION_CONCLUDE_WITH_EITHER,
    3,
    'Conclusion II (U < R) rewrites to R > U, duplicating Conclusion I. Blocked R and U therefore yield Neither follows.',
    ['inequality', 'ineq-either-or']
  ),
  buildQuestion(
    'ie-q-09',
    'Either-Or Complementary Pairs',
    'hard',
    'Statements: A = B <= C; D = C; E > F; D < F\nConclusions:\nI. F > A\nII. E >= D',
    OPTION_STANDARD,
    0,
    'Since F > D = C >= B = A, conclusion I (F > A) holds definitely. Because E > F > D strictly proves E > D, compound conclusion II (E >= D) does not follow. Only I follows.',
    ['inequality', 'ineq-either-or']
  ),
  buildQuestion(
    'ie-q-10',
    'Either-Or Complementary Pairs',
    'hard',
    'Statements: X >= Y = Z; P = Z; Q > X\nConclusions:\nI. Q > P\nII. X = P',
    OPTION_STANDARD,
    0,
    'Q > X >= Y = Z = P strictly implies Q > P (I true). II (X = P) cannot be concluded from X >= P.',
    ['inequality', 'ineq-either-or']
  ),
  buildQuestion(
    'ie-q-11',
    'Either-Or Complementary Pairs',
    'hard',
    'Statements: L <= M = N; O >= N; P = O\nConclusions:\nI. P > M\nII. P = N',
    OPTION_CONCLUDE_WITH_EITHER,
    2,
    'P = O >= N = M establishes P >= M. With N = M, Conclusion I (P > M) and Conclusion II (P = M) split P >= M into Either-Or.',
    ['inequality', 'ineq-either-or']
  ),
  buildQuestion(
    'ie-q-12',
    'Either-Or Complementary Pairs',
    'hard',
    'Statements: H > I <= J = K; L >= K\nConclusions:\nI. H > L\nII. L >= H',
    OPTION_CONCLUDE_WITH_EITHER,
    2,
    'H and L have opposing signs along H > I <= J = K <= L. Conclusion I (H > L) and II (H <= L) supply all 3 signs -> Either I or II follows.',
    ['inequality', 'ineq-either-or']
  ),
];

const EITHER_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-ie-01',
    'IBPS PO Prelims',
    2022,
    'Statement: A >= B = C <= D < E\nConclusions:\nI. A > C\nII. C = A',
    OPTION_CONCLUDE_WITH_EITHER,
    2,
    'A >= B = C yields A >= C. Neither A > C nor C = A is independently guaranteed, yet together they exhaust A >= C -> Either I or II follows.',
    ['inequality', 'ineq-either-or', 'pyq']
  ),
  buildPYQ(
    'pyq-ie-02',
    'SBI Clerk Prelims',
    2023,
    'Statement: P < Q >= R = S > T\nConclusions:\nI. P >= S\nII. P < S',
    OPTION_CONCLUDE_WITH_EITHER,
    2,
    'Opposite signs lie between P and S. Conclusions I (P >= S) and II (P < S) cover all three operators (>, =, <) -> Either I or II follows.',
    ['inequality', 'ineq-either-or', 'pyq']
  ),
  buildPYQ(
    'pyq-ie-03',
    'SSC CGL Tier-II',
    2023,
    'Statement: M = N >= O < P = Q\nConclusions:\nI. Q > M\nII. Q < M',
    OPTION_CONCLUDE_WITH_EITHER,
    3,
    'M and Q are blocked across O < P. Missing equality (Q = M) prevents Either-Or -> Neither conclusion I nor II follows.',
    ['inequality', 'ineq-either-or', 'pyq']
  ),
  buildPYQ(
    'pyq-ie-04',
    'IBPS RRB PO Prelims',
    2023,
    'Statements: F <= G = H; K = F; J > H\nConclusions:\nI. J > K\nII. H = K',
    OPTION_FULL_COMBO,
    0,
    'J > H = G >= F = K strictly yields J > K (I true). H >= K makes H = K uncertain (II false). Only I follows.',
    ['inequality', 'ineq-either-or', 'pyq']
  ),
];

// ─── Subtopic 4: Coded Inequality & Magic Box Method ──────────────────────────

const CODED_SEQUENCES: VisualSequence[] = [
  {
    id: 'ineq-cd-1',
    type: 'concept_hook',
    title: 'Decoding Symbolic Inequalities',
    subtitle: 'From @ # $ % & to Pure Speed',
    content: {
      heroStatement:
        'Coded Inequality disguises standard operators behind symbols like @, #, $, %, & — solve five linked questions from one Magic Box grid.',
      explanation:
        'Constructing one compact 5-slot Magic Box at the start eliminates per-question symbol rewriting errors and cuts solve time sharply.',
    },
  },
  {
    id: 'ineq-cd-2',
    type: 'relationship_viz',
    title: 'All Four Coded Translation Rules',
    subtitle: 'Negation Phrases & Grid Placement',
    content: {
      heroStatement: 'Inspect every phrasing rule and Magic Box symmetry property.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Magic Box & Coding Rules',
        cases: [
          {
            id: 'cd-negation-map',
            label: '1. Double Negations',
            badge: 'Exact Sign Mapping',
            rule: '"Not greater than" maps to <=; "Not smaller than" maps to >=; "Neither greater than nor equal to" maps to <; "Neither greater nor smaller" maps to =.',
            example: '"A @ B means A is neither smaller nor equal to B" maps @ to >.',
            color: 'navy',
          },
          {
            id: 'cd-box-layout',
            label: '2. Magic Box Layout',
            badge: '5-Slot Visual Grid',
            rule: 'Place > and >= on the top row (left strict, right compound), < and <= directly below on the bottom row, and = in the center.',
            example: 'Priority flows strictly left within each row; top vs bottom rows collide.',
            color: 'blue',
          },
          {
            id: 'cd-operand-flip',
            label: '3. Reversed Operand Trap',
            badge: 'Second Variable First',
            rule: 'Always check whether "P @ Q" defines P first or Q first. If "P @ Q means Q is greater than P", flip it into P < Q before decoding.',
            example: '"A # B means B is not less than A" means A <= B, NOT A >= B.',
            color: 'emerald',
          },
          {
            id: 'cd-dollar-either',
            label: '4. Coded Either-Or',
            badge: 'Row Check',
            rule: 'When derived compound >= fails, matching (strict >) + (equal =) symbols triggers Either-Or cleanly.',
            example: 'If >= is %, > is $, and = is *, uncertain (% deduction) + ($ and *) gives Either-Or.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'ineq-cd-3',
    type: 'formula_rule',
    title: 'Negative Phrasing Dictionary',
    subtitle: 'Zero-Error Symbolic Decoding',
    content: {
      heroStatement: 'Remaining Possibilities After Exclusion = Actual Operator',
      governingFormula: 'Trichotomy Universe = { >, <, = }',
      formulaVariables: [
        { symbol: 'Not greater', meaning: 'Strike > -> { <, = } remains -> <= .' },
        { symbol: 'Not smaller', meaning: 'Strike < -> { >, = } remains -> >= .' },
        { symbol: 'Neither > nor =', meaning: 'Strike > and = -> only < remains.' },
      ],
      whenToUse: 'Build a clean 5-symbol translation table at the top of rough work before touching Question 1.',
      whenNotToUse: 'Never guess symbol meanings halfway through solving.',
    },
  },
  {
    id: 'ineq-cd-4',
    type: 'comparison',
    title: 'Standard vs Reversed Legend Definition',
    subtitle: 'First Thing to Check in Banking Mains',
    content: {
      heroStatement: 'Inspect Subject Position in Legend Text',
      comparisonLeft: {
        title: 'Forward: "P @ Q means P is..."',
        items: [
          'Left variable P acts as grammatical subject',
          '"P not smaller than Q" translates directly as P >= Q',
          'Map @ straight to >= in the Magic Box',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Reversed: "P @ Q means Q is..."',
        items: [
          'Right variable Q acts as grammatical subject',
          '"Q is greater than P" translates backwards to P < Q',
          'Must flip relation before entering Magic Box',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ineq-cd-5',
    type: 'exam_trap',
    title: 'Coded Inequality Pitfalls',
    subtitle: 'Silent Score Killers',
    content: {
      trapInsight: {
        trapName: 'Mixed Forward & Reversed Rules Inside a Single Legend',
        fallacyExplanation:
          'Mains exams sometimes define four symbols forward ("P @ Q means P is...") and flip the fifth symbol silently ("P % Q means Q is..."), inverting every deduction using %.',
        correctReasoning:
          'Underline the grammatical subject on EVERY legend bullet before drawing the Magic Box.',
        howToEvade:
          'Write each translation explicitly with P on the left: P [symbol] Q.',
        speedRule: 'Spend 15 seconds locking the legend once, then solve all 5 questions accurately.',
      },
    },
  },
  {
    id: 'ineq-cd-6',
    type: 'worked_example',
    title: 'Walkthrough: Full Coded Set Decode',
    subtitle: 'Legend to Conclusion in 4 Steps',
    content: {
      exampleProblem: {
        statement: 'Legend: @ (<=), # (>), $ (=), % (>=). Statements: A # B, B % C, C $ D. Check I: A # D, II: B % D.',
        steps: [
          {
            stepNumber: 1,
            title: 'Decode statements into standard signs',
            explanation: 'A > B, B >= C, C = D joins smoothly into A > B >= C = D.',
          },
          {
            stepNumber: 2,
            title: 'Evaluate Conclusion I (A # D => A > D)',
            explanation: 'A > B >= C = D holds with strict > dominating -> I follows.',
          },
          {
            stepNumber: 3,
            title: 'Evaluate Conclusion II (B % D => B >= D)',
            explanation: 'B >= C = D gives compound B >= D -> II follows.',
          },
        ],
        finalAnswer: 'Both conclusions I and II follow.',
      },
    },
  },
  {
    id: 'ineq-cd-7',
    type: 'active_recall',
    title: 'Active Recall: Double Negative Phrase',
    subtitle: 'Instant Translation Check',
    content: {
      recallChallenge: {
        prompt: 'Decode this definition immediately:',
        question: 'If "P © Q" means "P is neither smaller than nor greater than Q", what does "©" stand for?',
        hint: 'Eliminate both < and > from {>, <, =}.',
        answer: 'Equal to (=).',
        explanation: 'Excluding both smaller (<) and greater (>) from {>, <, =} leaves only Equality (=).',
      },
    },
  },
  {
    id: 'ineq-cd-8',
    type: 'concept_summary',
    title: 'Summary: Magic Box Workflow',
    subtitle: '5-Question Banking Accelerator',
    content: {
      summaryData: {
        mainConcept: 'Coded Symbolic Inequality & Trichotomy Exclusion',
        governingRule:
          'Exclude forbidden operators from {>, <, =}, verify subject order (P vs Q), then resolve chains via standard priority.',
        importantExample:
          '"Not smaller than" maps to >=; "Neither greater nor equal" maps to <.',
        keyTakeaway:
          'Lock the 5-symbol translation key upfront so every follow-up resolves in seconds.',
      },
    },
  },
];

const CODED_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ineq-cd-task-1',
    type: 'fill_missing',
    title: 'Decode Negative Phrase',
    instructions: 'Map the exclusion statement to its standard operator.',
    data: {
      sentenceWithBlank: 'If "A $ B" means "A is neither greater than nor equal to B", then "$" equals ___ .',
      missingOptions: [
        { id: 'f1', text: '<', isCorrect: true },
        { id: 'f2', text: '<=', isCorrect: false },
        { id: 'f3', text: '>', isCorrect: false },
        { id: 'f4', text: '=', isCorrect: false },
      ],
      explanation: 'Excluding > and = from {>, <, =} leaves strict <.',
    },
  },
  {
    id: 'ineq-cd-task-2',
    type: 'fill_missing',
    title: 'Handle Reversed Subject Legend',
    instructions: 'Identify the true left-to-right operator between A and B.',
    data: {
      sentenceWithBlank: 'If "A @ B" means "B is not smaller than A", then A ___ B.',
      missingOptions: [
        { id: 'f1', text: '<=', isCorrect: true },
        { id: 'f2', text: '>=', isCorrect: false },
        { id: 'f3', text: '<', isCorrect: false },
        { id: 'f4', text: '>', isCorrect: false },
      ],
      explanation: 'B >= A inverted from A perspective becomes A <= B.',
    },
  },
  {
    id: 'ineq-cd-task-3',
    type: 'conclusion_validation',
    title: 'Resolve Decoded Statement',
    instructions: 'Given @ = >, # = >=, $ = =, evaluate M @ N # O $ P.',
    data: {
      statementContext: 'Decoded chain from M @ N # O $ P.',
      conclusions: ['M @ P (M > P)', 'M $ P (M = P)', 'P @ M (P > M)', 'M vs P blocked'],
      options: [
        { id: 'o1', text: 'M @ P (M > P)', isCorrect: true },
        { id: 'o2', text: 'M $ P (M = P)', isCorrect: false },
        { id: 'o3', text: 'P @ M (P > M)', isCorrect: false },
        { id: 'o4', text: 'M vs P blocked', isCorrect: false },
      ],
      explanation: 'M > N >= O = P simplifies strictly to M > P (M @ P).',
    },
  },
  {
    id: 'ineq-cd-task-4',
    type: 'match',
    title: 'Magic Box Slot Placement',
    instructions: 'Match each Magic Box cell position to its canonical mathematical operator.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Top-Left Outer Corner', right: 'Strict Greater (>)' },
        { id: 'm2', left: 'Top-Right Inner Slot', right: 'Greater or Equal (>=)' },
        { id: 'm3', left: 'Center Bridge Cell', right: 'Equal To (=)' },
        { id: 'm4', left: 'Bottom-Left Outer Corner', right: 'Strict Smaller (<)' },
      ],
      explanation: 'Strict operators sit on outer corners; compound operators sit inward around center "=".',
    },
  },
];

const CODED_PRACTICE: InequalitySeedQuestion[] = [
  buildQuestion(
    'ic-q-01',
    'Coded Inequality & Magic Box',
    'easy',
    'P @ Q: P > Q | P # Q: P < Q | P $ Q: P = Q | P % Q: P >= Q | P * Q: P <= Q.\nStatements: A % B, B $ C, C @ D\nConclusions:\nI. A @ D\nII. B @ D',
    OPTION_STANDARD,
    2,
    'Decoded: A >= B = C > D. Thus A > D (A @ D) holds and B > D (B @ D) holds. Both follow.',
    ['inequality', 'ineq-coded']
  ),
  buildQuestion(
    'ic-q-02',
    'Coded Inequality & Magic Box',
    'easy',
    'Use: @ (>), # (<), $ (=), % (>=), * (<=).\nStatements: M * N, N # O, O $ P\nConclusions:\nI. P @ M\nII. N * P',
    OPTION_STANDARD,
    0,
    'Decoded: M <= N < O = P. Thus P > M (I true). Between N and P, N < P strictly holds, so N <= P (II) does NOT follow.',
    ['inequality', 'ineq-coded']
  ),
  buildQuestion(
    'ic-q-03',
    'Coded Inequality & Magic Box',
    'easy',
    'A © B means A <= B; A % B means A > B; A $ B means A = B.\nStatements: K % L, L © M, M $ N\nConclusions:\nI. K % N\nII. L © N',
    OPTION_STANDARD,
    1,
    'Decoded: K > L <= M = N. K vs N collides at L (I false). L <= M = N confirms L <= N (L © N, II true). Only II follows.',
    ['inequality', 'ineq-coded']
  ),
  buildQuestion(
    'ic-q-04',
    'Coded Inequality & Magic Box',
    'easy',
    'Legend: @ (>), # (>=), $ (=), % (<), * (<=).\nStatements: J # K, K $ L, M % L\nConclusions:\nI. J # M\nII. K @ M',
    OPTION_STANDARD,
    1,
    'Decoded: J >= K = L > M. Conclusion I says J >= M (does not follow since strict > holds), Conclusion II says K > M (true). Only II follows.',
    ['inequality', 'ineq-coded']
  ),
  buildQuestion(
    'ic-q-05',
    'Coded Inequality & Magic Box',
    'medium',
    'Legend: A & B (A >= B), A ^ B (A <= B), A @ B (A = B), A # B (A > B), A ! B (A < B).\nStatements: R & S, S ! T, T @ U\nConclusions:\nI. U # S\nII. R # U',
    OPTION_STANDARD,
    0,
    'Decoded: R >= S < T = U. Thus U > S (U # S) is true. R >= S < U collides at S (II false).',
    ['inequality', 'ineq-coded']
  ),
  buildQuestion(
    'ic-q-06',
    'Coded Inequality & Magic Box',
    'medium',
    'Use: & (>=), ^ (<=), @ (=), # (>), ! (<).\nStatements: D # E, F ^ E, G & F\nConclusions:\nI. D # F\nII. G # D',
    OPTION_STANDARD,
    0,
    'Decoded: D > E >= F <= G. Thus D > F (I true). Between G and D, signs collide at F (II false).',
    ['inequality', 'ineq-coded']
  ),
  buildQuestion(
    'ic-q-07',
    'Coded Inequality & Magic Box',
    'medium',
    'Reversed Legend! X @ Y means Y > X; X # Y means Y = X; X $ Y means Y <= X; X % Y means Y < X.\nStatements: P @ Q, Q # R, R $ S\nConclusions:\nI. S % P\nII. R % P',
    OPTION_STANDARD,
    1,
    'Decoded: P < Q = R >= S. Conclusion I tests S > P (blocked at R). Conclusion II tests R > P (since P < Q = R, true). Only II follows.',
    ['inequality', 'ineq-coded']
  ),
  buildQuestion(
    'ic-q-08',
    'Coded Inequality & Magic Box',
    'medium',
    'Legend: @ (>), # (>=), $ (=), % (<), * (<=).\nStatements: V # W, W $ X, X * Y\nConclusions:\nI. V @ Y\nII. Y # W',
    OPTION_STANDARD,
    1,
    'Decoded: V >= W = X <= Y. V vs Y collides at X (I false). W = X <= Y yields Y >= W (II true).',
    ['inequality', 'ineq-coded']
  ),
  buildQuestion(
    'ic-q-09',
    'Coded Inequality & Magic Box',
    'hard',
    'Legend: @ (>), # (>=), $ (=), % (<), * (<=).\nStatements: A # B, B $ C, D * C\nConclusions:\nI. A @ D\nII. A $ D',
    OPTION_CONCLUDE_WITH_EITHER,
    2,
    'Decoded: A >= B = C >= D => A >= D. Conclusion I (A > D) and Conclusion II (A = D) form Either I or II.',
    ['inequality', 'ineq-coded']
  ),
  buildQuestion(
    'ic-q-10',
    'Coded Inequality & Magic Box',
    'hard',
    'Legend: P @ Q (P > Q), P # Q (P >= Q), P $ Q (P = Q), P % Q (P < Q), P * Q (P <= Q).\nStatements: E % F, F $ G, H @ G, K # H\nConclusions:\nI. K @ E\nII. H @ F',
    OPTION_STANDARD,
    2,
    'Decoded: E < F = G < H <= K. Thus K > E (I true) and H > F (II true). Both follow.',
    ['inequality', 'ineq-coded']
  ),
  buildQuestion(
    'ic-q-11',
    'Coded Inequality & Magic Box',
    'hard',
    'Legend: P @ Q (P > Q), P # Q (P >= Q), P $ Q (P = Q), P % Q (P < Q), P * Q (P <= Q).\nStatements: M @ N, O * N, P % O, Q $ M\nConclusions:\nI. Q @ P\nII. N # P',
    OPTION_STANDARD,
    0,
    'Decoded: Q = M > N >= O > P. Q > P (I true). Because N > P strictly holds, compound N >= P (II) does not follow. Only I follows.',
    ['inequality', 'ineq-coded']
  ),
  buildQuestion(
    'ic-q-12',
    'Coded Inequality & Magic Box',
    'hard',
    'Legend: P @ Q (P <= Q), P # Q (P > Q), P $ Q (P = Q), P % Q (P < Q), P * Q (P >= Q).\nStatements: T * U, U $ V, W % V\nConclusions:\nI. T # W\nII. W $ T',
    OPTION_STANDARD,
    0,
    'Decoded: T >= U = V > W => T > W strictly. Conclusion I (T > W) follows; II (W = T) fails.',
    ['inequality', 'ineq-coded']
  ),
];

const CODED_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-ic-01',
    'IBPS PO Mains',
    2022,
    'P @ Q (P >= Q), P # Q (P < Q), P $ Q (P = Q), P % Q (P <= Q), P & Q (P > Q).\nStatements: B & D, E % D, E $ F\nConclusions:\nI. B & F\nII. F % D',
    OPTION_STANDARD,
    2,
    'Decoded: B > D >= E = F. Both B > F (B & F) and F <= D (F % D) follow.',
    ['inequality', 'ineq-coded', 'pyq']
  ),
  buildPYQ(
    'pyq-ic-02',
    'SBI PO Mains',
    2021,
    'Use: @ (>=), # (<), $ (=), % (<=), & (>).\nStatements: A $ K, K % L, L # M\nConclusions:\nI. M & A\nII. A % L',
    OPTION_STANDARD,
    2,
    'Decoded: A = K <= L < M. Thus M > A (I true) and A <= L (II true).',
    ['inequality', 'ineq-coded', 'pyq']
  ),
  buildPYQ(
    'pyq-ic-03',
    'IBPS RRB PO Mains',
    2022,
    'Use: @ (>), # (<=), $ (=), % (<), & (>=).\nStatements: R & S, S # T, U % T\nConclusions:\nI. R @ U\nII. T & U',
    OPTION_STANDARD,
    3,
    'Decoded: R >= S <= T > U. R vs U collides at S (I false). T > U strictly makes compound T >= U (II) false. Neither follows.',
    ['inequality', 'ineq-coded', 'pyq']
  ),
  buildPYQ(
    'pyq-ic-04',
    'OPSC CSAT',
    2023,
    'If A + B means A > B, A - B means A <= B, A * B means A = B:\nStatements: P + Q, Q * R, R - S\nConclusions:\nI. S > Q\nII. P + R',
    OPTION_STANDARD,
    1,
    'Decoded: P > Q = R <= S. S >= R = Q leaves S > Q uncertain (I false). P > Q = R confirms P > R (P + R, II true).',
    ['inequality', 'ineq-coded', 'pyq']
  ),
];

// ─── Subtopic 5: Missing Symbols & Reverse Deduction ──────────────────────────

const REVERSE_SEQUENCES: VisualSequence[] = [
  {
    id: 'ineq-rv-1',
    type: 'concept_hook',
    title: 'Reverse & Blank-Slot Inequalities',
    subtitle: 'Designing Statements to Force Conclusions',
    content: {
      heroStatement:
        'Instead of reading what follows from a statement, Banking Mains asks which operators placed in blank slots guarantee or contradict a given conclusion.',
      explanation:
        'Missing-symbol items test whether you understand overlap bridges and exact negation requirements.',
    },
  },
  {
    id: 'ineq-rv-2',
    type: 'relationship_viz',
    title: 'The Four Reverse Inequality Objectives',
    subtitle: 'Guaranteed Truth vs Forced Falsehood',
    content: {
      heroStatement: 'Inspect how each reverse question objective constrains candidate options.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Reverse Inequality Archetypes',
        cases: [
          {
            id: 'rv-fill-single',
            label: '1. Fill Missing Operators',
            badge: 'Option Elimination',
            rule: 'To guarantee two target relations simultaneously, prune any option inserting a closed gate or sign flip inside either span.',
            example: 'A _ B = C _ D requiring A > D eliminates any < or <= inside those blanks.',
            color: 'navy',
          },
          {
            id: 'rv-def-true',
            label: '2. Definitely True',
            badge: 'Full Proof Required',
            rule: 'Scan candidate expressions and select ONLY the expression where target relation follows unambiguously.',
            example: 'To prove K > M definitely, reject K >= L >= M and K > L < M.',
            color: 'blue',
          },
          {
            id: 'rv-def-false',
            label: '3. Definitely False',
            badge: 'Contradiction Needed',
            rule: 'A claim "A > B" is Definitely False ONLY when the expression proves A <= B (A < B, A <= B, or A = B) — never across opposite signs.',
            example: 'K < L = M proves K > M is Definitely False; K > L < M leaves it uncertain.',
            color: 'emerald',
          },
          {
            id: 'rv-which-false',
            label: '4. Multi-Blank Constraints',
            badge: 'Shared Equal Bridge',
            rule: 'When two opposite-direction targets overlap on Q _ R (such as P > R AND Q < S), the shared overlap MUST equal "=" to avoid closing one side.',
            example: 'In P _ Q _ R _ S forcing P > R and Q < S, center slot Q _ R locks at "=".',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'ineq-rv-3',
    type: 'formula_rule',
    title: 'Contradiction Chart for "Definitely False"',
    subtitle: 'Opposite Gate vs Blocked Gate',
    content: {
      heroStatement: 'Definitely False(A > B) <==> Proven(A <= B)',
      governingFormula: 'Disprove X >= Y definitely ==> prove strict X < Y',
      formulaVariables: [
        { symbol: 'Disprove A > B', meaning: 'Prove A <= B, A < B, or A = B without opposing gates.' },
        { symbol: 'Disprove A >= B', meaning: 'Prove strict A < B cleanly.' },
        { symbol: 'Disprove A = B', meaning: 'Prove strict A > B or strict A < B.' },
      ],
      whenToUse: 'Apply whenever a prompt asks which conclusion or expression is "Definitely False".',
      whenNotToUse: 'Never treat opposite signs (blocked comparison) as Definitely False.',
    },
  },
  {
    id: 'ineq-rv-4',
    type: 'comparison',
    title: 'Disproving Strict vs Compound Claims',
    subtitle: 'Subtle Edge Case in Reverse Mains',
    content: {
      heroStatement: 'Check Exact Truth-Table Contradiction for X >= Y',
      comparisonLeft: {
        title: 'Statement: X < Y (Strict Opposite)',
        items: [
          'Makes X > Y Definitely False',
          'Makes X >= Y Definitely False',
          'Makes X = Y Definitely False',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Statement: X > Z < Y (Blocked Path)',
        items: [
          'Makes no comparison impossible',
          'Neither X > Y nor X < Y is Definitely False',
          'Eliminate blocked expressions first on "Definitely False" questions',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ineq-rv-5',
    type: 'exam_trap',
    title: 'Picking "Blocked" Instead of "Definitely False"',
    subtitle: 'No. 1 Reverse Inequality Trap',
    content: {
      trapInsight: {
        trapName: 'Confusing Undetermined Conclusions with Definitely False',
        fallacyExplanation:
          'When asked which expression makes "A < D" Definitely False, picking A > B < C < D is incorrect because sample values like A=5, B=1, C=8, D=9 satisfy the statement while making A < D true.',
        correctReasoning:
          'Always demand an uninterrupted reverse proof (such as A >= B = C > D) that makes A < D impossible for all real values.',
        howToEvade:
          'Test candidate expressions left-to-right; reject immediately if opposing signs appear inside the target endpoints.',
        speedRule: 'Undetermined means "Possibly True / Possibly False", never "Definitely False".',
      },
    },
  },
  {
    id: 'ineq-rv-6',
    type: 'worked_example',
    title: 'Walkthrough: Dual Blank Constraint',
    subtitle: 'SBI PO Pattern',
    content: {
      exampleProblem: {
        statement: 'Template: P _ Q _ R _ S. Select operators guaranteeing BOTH "P > R" and "Q < S".',
        steps: [
          {
            stepNumber: 1,
            title: 'Identify overlapping slot Q _ R',
            explanation: 'P > R requires P -> R open leftward; Q < S requires Q -> S open rightward.',
          },
          {
            stepNumber: 2,
            title: 'Lock overlap at "="',
            explanation: 'Putting > or < in Q _ R blocks one of the two conclusions, forcing Q = R.',
          },
          {
            stepNumber: 3,
            title: 'Complete outer strict gates',
            explanation: 'Set P > Q and R < S, giving P > Q = R < S.',
          },
        ],
        finalAnswer: 'Operator sequence: >, =, <.',
      },
    },
  },
  {
    id: 'ineq-rv-7',
    type: 'active_recall',
    title: 'Active Recall: Finding Definite Falsehood',
    subtitle: 'Identify the True Contradiction',
    content: {
      recallChallenge: {
        prompt: 'Which expression makes "M >= P" Definitely False?',
        question: 'Compare Expression X: M = N > O >= P vs Expression Y: M <= N < O = P.',
        hint: 'To disprove M >= P definitely, look for strict M < P.',
        answer: 'Expression Y: M <= N < O = P.',
        explanation:
          'Expression X yields M > P, which satisfies M >= P. Expression Y proves M < P strictly, contradicting both M > P and M = P so M >= P is Definitely False.',
      },
    },
  },
  {
    id: 'ineq-rv-8',
    type: 'concept_summary',
    title: 'Summary: Reverse & Missing-Symbol Tactics',
    subtitle: 'Full Control of Operator Constraints',
    content: {
      summaryData: {
        mainConcept: 'Blank-Slot Fitting & Definite Falsehood',
        governingRule:
          'Overlap slots between opposite-direction targets require "="; Definitely False requires unbroken strict/compound contradiction.',
        importantExample:
          'Making P > R AND Q < S in P _ Q _ R _ S forces center link Q = R.',
        keyTakeaway:
          'Prune opposite-sign chains immediately in both Definitely True and Definitely False prompts.',
      },
    },
  },
];

const REVERSE_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ineq-rv-task-1',
    type: 'fill_missing',
    title: 'Fit Simultaneous Conclusions',
    instructions: 'Select the operator sequence making both A > C and B < D true.',
    data: {
      sentenceWithBlank: 'In A _ B _ C _ D, placing ___ guarantees BOTH A > C and B < D.',
      missingOptions: [
        { id: 'f1', text: '>, =, <', isCorrect: true },
        { id: 'f2', text: '<, =, >', isCorrect: false },
        { id: 'f3', text: '>, >, <', isCorrect: false },
        { id: 'f4', text: '>=, <, =', isCorrect: false },
      ],
      explanation: 'A > B = C < D guarantees A > C and B < D simultaneously.',
    },
  },
  {
    id: 'ineq-rv-task-2',
    type: 'conclusion_validation',
    title: 'Select Definite Contradiction',
    instructions: 'Choose the expression making "P > S" Definitely False.',
    data: {
      statementContext: 'Target condition: "P > S" is Definitely False.',
      conclusions: ['P <= Q = R < S', 'P > Q < R = S', 'P = Q > R >= S', 'P >= Q >= R > S'],
      options: [
        { id: 'o1', text: 'P <= Q = R < S', isCorrect: true },
        { id: 'o2', text: 'P > Q < R = S', isCorrect: false },
        { id: 'o3', text: 'P = Q > R >= S', isCorrect: false },
        { id: 'o4', text: 'P >= Q >= R > S', isCorrect: false },
      ],
      explanation: 'P <= Q = R < S proves P < S, strictly contradicting P > S.',
    },
  },
  {
    id: 'ineq-rv-task-3',
    type: 'conclusion_validation',
    title: 'Disprove Strict Equality Definitely',
    instructions: 'Identify which chain proves "X = Z" is Definitely False.',
    data: {
      statementContext: 'Target condition: "X = Z" is Definitely False.',
      conclusions: ['X >= Y > Z', 'X >= Y = Z', 'X > Y < Z', 'X <= Y >= Z'],
      options: [
        { id: 'o1', text: 'X >= Y > Z', isCorrect: true },
        { id: 'o2', text: 'X >= Y = Z', isCorrect: false },
        { id: 'o3', text: 'X > Y < Z', isCorrect: false },
        { id: 'o4', text: 'X <= Y >= Z', isCorrect: false },
      ],
      explanation: 'X >= Y > Z proves X > Z strictly, eliminating equality.',
    },
  },
  {
    id: 'ineq-rv-task-4',
    type: 'fill_missing',
    title: 'Single-Slot Direction Lock',
    instructions: 'Complete "W >= X _ Y > Z" to prove W > Z.',
    data: {
      sentenceWithBlank: 'Replacing the blank in W >= X _ Y > Z with ___ guarantees W > Z.',
      missingOptions: [
        { id: 'f1', text: '=', isCorrect: true },
        { id: 'f2', text: '<', isCorrect: false },
        { id: 'f3', text: '<=', isCorrect: false },
        { id: 'f4', text: 'No single symbol works', isCorrect: false },
      ],
      explanation: 'W >= X = Y > Z keeps direction unbroken and proves W > Z.',
    },
  },
];

const REVERSE_PRACTICE: InequalitySeedQuestion[] = [
  buildQuestion(
    'ir-q-01',
    'Missing Symbols & Reverse',
    'easy',
    'Which symbol placed in the blank makes "P > S" definitely true in: P >= Q _ R > S?',
    ['=', '<', '<=', 'Cannot be true with any symbol'],
    0,
    'Putting "=" gives P >= Q = R > S, which proves P > S. Using "<" or "<=" would reverse the chain.',
    ['inequality', 'ineq-reverse']
  ),
  buildQuestion(
    'ir-q-02',
    'Missing Symbols & Reverse',
    'easy',
    'Which operator sequence fits A _ B _ C _ D so that BOTH "A > C" and "B < D" are definitely true?',
    ['>, =, <', '<, =, >', '>, <, <', '=, >, <'],
    0,
    'The shared span B _ C must be "=" so A > B = C < D satisfies both A > C and B < D.',
    ['inequality', 'ineq-reverse']
  ),
  buildQuestion(
    'ir-q-03',
    'Missing Symbols & Reverse',
    'easy',
    'In which expression will "M < P" be definitely true?',
    ['M <= N < O = P', 'M > N = O <= P', 'M = N <= O >= P', 'M < N > O = P'],
    0,
    'M <= N < O = P gives uninterrupted direction with strict <, proving M < P.',
    ['inequality', 'ineq-reverse']
  ),
  buildQuestion(
    'ir-q-04',
    'Missing Symbols & Reverse',
    'easy',
    'In which expression is "K > N" Definitely False?',
    ['K = L <= M < N', 'K > L < M = N', 'K >= L = M >= N', 'K > L >= M > N'],
    0,
    'K = L <= M < N proves K < N strictly, making K > N Definitely False.',
    ['inequality', 'ineq-reverse']
  ),
  buildQuestion(
    'ir-q-05',
    'Missing Symbols & Reverse',
    'medium',
    'In which expression are BOTH "R >= U" and "S > V" definitely true?',
    ['R >= S = T = U > V', 'R > S = T < U < V', 'R = S <= T >= U > V', 'R >= S > T >= U < V'],
    0,
    'In R >= S = T = U > V, R >= U holds and S = T = U > V gives S > V.',
    ['inequality', 'ineq-reverse']
  ),
  buildQuestion(
    'ir-q-06',
    'Missing Symbols & Reverse',
    'medium',
    'What should replace blanks (1) and (2) in "D >= E _(1)_ F <= G _(2)_ H" so that BOTH "D > F" and "F < H" hold?',
    ['(1) >, (2) <', '(1) =, (2) <=', '(1) >, (2) =', '(1) >=, (2) <'],
    0,
    'With (1) = ">" we get D >= E > F -> D > F. With (2) = "<" we get F <= G < H -> F < H.',
    ['inequality', 'ineq-reverse']
  ),
  buildQuestion(
    'ir-q-07',
    'Missing Symbols & Reverse',
    'medium',
    'Which expression makes "X = A" Definitely False?',
    ['X <= Y < Z = A', 'X <= Y = Z <= A', 'X > Y < Z = A', 'X >= Y <= Z = A'],
    0,
    'X <= Y < Z = A forces X < A strictly, guaranteeing X = A is Definitely False.',
    ['inequality', 'ineq-reverse']
  ),
  buildQuestion(
    'ir-q-08',
    'Missing Symbols & Reverse',
    'medium',
    'What set of operators in "T _ U _ V _ W _ X" makes BOTH "T >= V" and "U < X" definitely true?',
    ['>=, =, =, <', '=, >, <=, <', '<, =, >=, >', '>, >=, =, <='],
    0,
    'In T >= U = V = W < X, T >= U = V confirms T >= V, and U = V = W < X confirms U < X.',
    ['inequality', 'ineq-reverse']
  ),
  buildQuestion(
    'ir-q-09',
    'Missing Symbols & Reverse',
    'hard',
    'If "P > R" and "R = T" both follow from "P _ Q _ R _ S _ T", which operator tuple fills the blanks?',
    ['>, >=, =, =', '<, =, <=, =', '>=, =, >, =', '=, >=, =, <'],
    0,
    'Substituting (>, >=, =, =) yields P > Q >= R = S = T, establishing both P > R and R = T.',
    ['inequality', 'ineq-reverse']
  ),
  buildQuestion(
    'ir-q-10',
    'Missing Symbols & Reverse',
    'hard',
    'In which expression does "Either A > D or A = D" follow?',
    ['A >= B = C >= D < E', 'A > B = C >= D < E', 'A >= B < C = D < E', 'A = B >= C > D = E'],
    0,
    'A >= B = C >= D establishes A >= D, so A > D and A = D form Either-Or.',
    ['inequality', 'ineq-reverse']
  ),
  buildQuestion(
    'ir-q-11',
    'Missing Symbols & Reverse',
    'hard',
    'Which expression makes "B <= E" Definitely False?',
    ['B >= C > D = E', 'B <= C = D < E', 'B > C < D = E', 'B = C >= D <= E'],
    0,
    'B >= C > D = E forces B > E strictly, making B <= E impossible (Definitely False).',
    ['inequality', 'ineq-reverse']
  ),
  buildQuestion(
    'ir-q-12',
    'Missing Symbols & Reverse',
    'hard',
    'Suppose "H > K" must be Definitely False and "J <= L" must be Definitely True in H _ I _ J _ K _ L. Which fills the blanks?',
    ['<, =, =, >=', '=, <, <=, <=', '>, =, <, >=', '<, >, =, >='],
    1,
    'Choosing (=, <, <=, <=) forms H = I < J <= K <= L: H < K forces H > K Definitely False, and J <= K <= L confirms J <= L.',
    ['inequality', 'ineq-reverse']
  ),
];

const REVERSE_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-ir-01',
    'SBI PO Prelims',
    2023,
    'Which symbols placed in the blanks make BOTH "A > D" and "E > C" definitely true?\nA _ B = C _ D _ E',
    ['>, =, <', '<, =, >', '>=, <, <', '=, <=, >'],
    0,
    'Substituting (>, =, <) creates A > B = C = D < E, guaranteeing both A > D and E > C.',
    ['inequality', 'ineq-reverse', 'pyq']
  ),
  buildPYQ(
    'pyq-ir-02',
    'IBPS PO Prelims',
    2022,
    'In which of the following expressions is "L > P" definitely true?',
    ['L >= M > N = O >= P', 'L >= M < N = O >= P', 'L = M <= N < O = P', 'L > M = N <= O > P'],
    0,
    'L >= M > N = O >= P has all gates open toward L with strict >, proving L > P.',
    ['inequality', 'ineq-reverse', 'pyq']
  ),
  buildPYQ(
    'pyq-ir-03',
    'IBPS RRB PO Prelims',
    2023,
    'Which expression guarantees "K >= N" is definitely true?',
    ['K >= L = M >= N', 'K > L = M >= N', 'K >= L < M = N', 'K = L <= M >= N'],
    0,
    'K >= L = M >= N has only >= and = throughout, confirming K >= N.',
    ['inequality', 'ineq-reverse', 'pyq']
  ),
  buildPYQ(
    'pyq-ir-04',
    'SBI Clerk Mains',
    2022,
    'Which expression makes "R > V" Definitely False?',
    ['R = S < T <= U = V', 'R > S = T < U = V', 'R >= S = T >= U > V', 'R < S > T = U < V'],
    0,
    'R = S < T <= U = V proves R < V strictly, rendering R > V Definitely False.',
    ['inequality', 'ineq-reverse', 'pyq']
  ),
];

// ─── Subtopic Bundle Registry ─────────────────────────────────────────────────

export interface InequalitySubtopicBundle {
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
  practiceQuestions: InequalitySeedQuestion[];
  pyqs: PYQItem[];
  tagSlugs: string[];
}

export const INEQUALITY_SUBTOPIC_BUNDLES: Record<
  InequalitySubtopicKey,
  InequalitySubtopicBundle
> = {
  direct_inequality_and_priority: {
    nodeId: INEQ_NS_UUIDS.direct_inequality_and_priority.nodeId,
    slug: 'direct_inequality_and_priority',
    title: 'Direct Inequality & Priority Hierarchy',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Inequality/direct_inequality_and_priority',
    serialNumber: '01.02.02.01',
    lessonId: INEQ_NS_UUIDS.direct_inequality_and_priority.lessonId,
    topicId: INEQ_NS_UUIDS.direct_inequality_and_priority.topicId,
    summary:
      'Priority ladder (> beats >= beats =), open-gate path scanning, and opposite-sign blockers.',
    sequences: DIRECT_SEQUENCES,
    tasks: DIRECT_TASKS,
    practiceQuestions: DIRECT_PRACTICE,
    pyqs: DIRECT_PYQS,
    tagSlugs: ['inequality', 'ineq-direct-priority', 'inequality-format'],
  },
  comma_separated_bridge_merging: {
    nodeId: INEQ_NS_UUIDS.comma_separated_bridge_merging.nodeId,
    slug: 'comma_separated_bridge_merging',
    title: 'Comma-Separated & Multi-Segment Bridges',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Inequality/comma_separated_bridge_merging',
    serialNumber: '01.02.02.02',
    lessonId: INEQ_NS_UUIDS.comma_separated_bridge_merging.lessonId,
    topicId: INEQ_NS_UUIDS.comma_separated_bridge_merging.topicId,
    summary:
      'Joining disjoint fragments via shared variables, flipping reversed segments, and avoiding decoy forks.',
    sequences: BRIDGE_SEQUENCES,
    tasks: BRIDGE_TASKS,
    practiceQuestions: BRIDGE_PRACTICE,
    pyqs: BRIDGE_PYQS,
    tagSlugs: ['inequality', 'ineq-comma-bridges', 'inequality-format'],
  },
  either_or_complementary_inequality: {
    nodeId: INEQ_NS_UUIDS.either_or_complementary_inequality.nodeId,
    slug: 'either_or_complementary_inequality',
    title: 'Either-Or & Complementary Pairs',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Inequality/either_or_complementary_inequality',
    serialNumber: '01.02.02.03',
    lessonId: INEQ_NS_UUIDS.either_or_complementary_inequality.lessonId,
    topicId: INEQ_NS_UUIDS.either_or_complementary_inequality.topicId,
    summary:
      'Splitting compound >= into > or =, enforcing all 3 signs (<, >, =) over blocked pairs, and equality aliases.',
    sequences: EITHER_SEQUENCES,
    tasks: EITHER_TASKS,
    practiceQuestions: EITHER_PRACTICE,
    pyqs: EITHER_PYQS,
    tagSlugs: ['inequality', 'ineq-either-or', 'inequality-format'],
  },
  coded_inequality_magic_box: {
    nodeId: INEQ_NS_UUIDS.coded_inequality_magic_box.nodeId,
    slug: 'coded_inequality_magic_box',
    title: 'Coded Inequality & Magic Box Method',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Inequality/coded_inequality_magic_box',
    serialNumber: '01.02.02.04',
    lessonId: INEQ_NS_UUIDS.coded_inequality_magic_box.lessonId,
    topicId: INEQ_NS_UUIDS.coded_inequality_magic_box.topicId,
    summary:
      'Translating double-negation verbal definitions, spotting reversed operand legends, and Magic Box grid solving.',
    sequences: CODED_SEQUENCES,
    tasks: CODED_TASKS,
    practiceQuestions: CODED_PRACTICE,
    pyqs: CODED_PYQS,
    tagSlugs: ['inequality', 'ineq-coded', 'inequality-format'],
  },
  missing_symbols_reverse_inequality: {
    nodeId: INEQ_NS_UUIDS.missing_symbols_reverse_inequality.nodeId,
    slug: 'missing_symbols_reverse_inequality',
    title: 'Missing Symbols & Reverse Deduction',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Inequality/missing_symbols_reverse_inequality',
    serialNumber: '01.02.02.05',
    lessonId: INEQ_NS_UUIDS.missing_symbols_reverse_inequality.lessonId,
    topicId: INEQ_NS_UUIDS.missing_symbols_reverse_inequality.topicId,
    summary:
      'Fitting blank operator slots to satisfy dual constraints and proving Definitely True vs Definitely False.',
    sequences: REVERSE_SEQUENCES,
    tasks: REVERSE_TASKS,
    practiceQuestions: REVERSE_PRACTICE,
    pyqs: REVERSE_PYQS,
    tagSlugs: ['inequality', 'ineq-reverse', 'inequality-format'],
  },
};

export const ALL_INEQUALITY_PRACTICE_QUESTIONS: InequalitySeedQuestion[] = Object.values(
  INEQUALITY_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_INEQUALITY_PYQS: PYQItem[] = Object.values(
  INEQUALITY_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveInequalitySubtopicKey(titleOrPath: string): InequalitySubtopicKey | null {
  const s = titleOrPath.toLowerCase();
  if (
    s.includes('poverty_and_inequality') ||
    s.includes('02_quantitative_aptitude') ||
    s.includes('03_mathematics') ||
    s.includes('04_general_studies') ||
    s.includes('mathematical_operations')
  ) {
    return null;
  }
  if (s.includes('direct_inequality_and_priority') || s.includes('priority hierarchy')) {
    return 'direct_inequality_and_priority';
  }
  if (
    s.includes('comma_separated_bridge_merging') ||
    s.includes('multi-segment bridges') ||
    s.includes('comma-separated')
  ) {
    return 'comma_separated_bridge_merging';
  }
  if (
    s.includes('either_or_complementary_inequality') ||
    (s.includes('either-or') && s.includes('inequality'))
  ) {
    return 'either_or_complementary_inequality';
  }
  if (s.includes('coded_inequality_magic_box') || s.includes('magic box')) {
    return 'coded_inequality_magic_box';
  }
  if (
    s.includes('missing_symbols_reverse_inequality') ||
    (s.includes('missing symbols') && s.includes('reverse deduction'))
  ) {
    return 'missing_symbols_reverse_inequality';
  }
  return null;
}

export function getInequalityQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  explanation: string | null;
  correctOptionId: string;
} | null {
  const practice = ALL_INEQUALITY_PRACTICE_QUESTIONS.find((q) => q.id === questionId);
  if (practice) {
    return {
      isCorrect: practice.correct_option_id === selectedOptionId,
      explanation: practice.explanation,
      correctOptionId: practice.correct_option_id,
    };
  }
  const pyq = ALL_INEQUALITY_PYQS.find((q) => q.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: pyq.correct_option_id === selectedOptionId,
      explanation: pyq.explanation ?? null,
      correctOptionId: pyq.correct_option_id,
    };
  }
  return null;
}
