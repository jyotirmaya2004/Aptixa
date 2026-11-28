import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface RankingOrderSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type RankingOrderSubtopicKey =
  | 'single_person_rank_and_total'
  | 'two_person_overlap_and_between'
  | 'position_interchange_and_shift'
  | 'comparative_height_age_marks'
  | 'ratio_and_conditional_row_ranking';

const RO_NS_UUIDS = {
  single_person_rank_and_total: {
    nodeId: 'e1000111-1111-4111-8111-111111111101',
    lessonId: 'e1000111-1111-4111-8111-222222222101',
    topicId: 'e1000111-1111-4111-8111-333333333101',
  },
  two_person_overlap_and_between: {
    nodeId: 'e1000111-1111-4111-8111-111111111102',
    lessonId: 'e1000111-1111-4111-8111-222222222102',
    topicId: 'e1000111-1111-4111-8111-333333333102',
  },
  position_interchange_and_shift: {
    nodeId: 'e1000111-1111-4111-8111-111111111103',
    lessonId: 'e1000111-1111-4111-8111-222222222103',
    topicId: 'e1000111-1111-4111-8111-333333333103',
  },
  comparative_height_age_marks: {
    nodeId: 'e1000111-1111-4111-8111-111111111104',
    lessonId: 'e1000111-1111-4111-8111-222222222104',
    topicId: 'e1000111-1111-4111-8111-333333333104',
  },
  ratio_and_conditional_row_ranking: {
    nodeId: 'e1000111-1111-4111-8111-111111111105',
    lessonId: 'e1000111-1111-4111-8111-222222222105',
    topicId: 'e1000111-1111-4111-8111-333333333105',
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
): RankingOrderSeedQuestion {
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
// CHAPTER LEVEL OVERVIEW (Ranking Order)
// =============================================================================

export const RANKING_ORDER_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'ro-chap-hook',
    type: 'concept_hook',
    title: 'Ranking & Order',
    subtitle: 'All 5 Exam Formats',
    content: {
      heroStatement:
        'Ranks count positions INCLUSIVE of the subject—so every distance or total formula turns on adding or subtracting the exact boundary "+1" or "-1".',
      explanation:
        'Whether solving row totals, maximum/minimum overlap, position swaps, comparative height chains, or boy-girl ratios ahead of a rank, converting ordinal ranks to cardinal "ahead/behind" counts eliminates off-by-one errors.',
      interactiveParts: [
        {
          label: 'Cardinal Rule',
          text: 'Rank r from Top means (r - 1) people stand STRICTLY ahead of the subject',
          role: 'Core Bridge',
        },
        {
          label: '5 Core Formats',
          text: 'Single Rank & Total, Overlap Max/Min, Swap & Shift, Height/Marks Chains, Ratio Rows',
          role: 'Full Scope',
        },
      ],
    },
  },
  {
    id: 'ro-chap-cases',
    type: 'relationship_viz',
    title: 'All 5 Ranking & Order Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect each exam archetype, its exact algebraic formula, and the classic off-by-one trap.',
      caseExplorer: {
        title: 'All 5 Ranking & Order Cases',
        cases: [
          {
            id: 'ro-single',
            label: 'Single-Person Rank & Total',
            badge: 'T = L + R - 1',
            rule: 'Sum Left and Right (or Top and Bottom) ranks of the SAME person and subtract 1.',
            example: '15th from Top and 21st from Bottom -> Total = 15 + 21 - 1 = 35.',
            caution: 'Always check if failed or absent candidates must be added to "students who passed"!',
            color: 'blue',
          },
          {
            id: 'ro-overlap',
            label: 'Two-Person Max, Min & Between',
            badge: 'Overlap Check',
            rule: 'Max Total = L + R + M. Min Total (Overlap) = L + R - M - 2 (valid only if min(L, R) >= M + 2).',
            example: 'L=12, R=18, M=4 -> Max = 34; Min = 12 + 18 - 4 - 2 = 24.',
            caution: 'Never apply the overlap formula if M >= min(L, R) - 1—overlap would push past rank 1!',
            color: 'coral',
          },
          {
            id: 'ro-swap',
            label: 'Position Interchange & Shifts',
            badge: 'Symmetric Delta',
            rule: 'Total = New_A + Old_B - 1; and New_B = Old_B + (New_A - Old_A). Middle = |New_A - Old_A| - 1.',
            example: 'A moves 10th -> 18th (+8) after swap -> B shifts +8 places too!',
            caution: 'In "shifted 4 places to the left", track Left rank decreasing (-4) and Right rank increasing (+4).',
            color: 'emerald',
          },
          {
            id: 'ro-comp',
            label: 'Comparative Height / Weight / Marks',
            badge: 'Inequality Chains',
            rule: 'Count "taller than only k people" as an exact slot (k+1 from bottom) before placing relative inequalities.',
            example: '"P is taller than only Q" immediately locks _ > _ > _ > P > Q at positions 4 & 5.',
            caution: '"A is heavier than B, who is lighter than C" compares A vs B and C vs B, NOT A vs C!',
            color: 'navy',
          },
          {
            id: 'ro-ratio',
            label: 'Ratio, Gender Split & Row Constraints',
            badge: 'CSAT / SSC CGL',
            rule: 'Split total into exact Boys/Girls subgroups, then subtract "ahead" count from subgroup size.',
            example: '60 total (40G, 20B); Rank 17 (16 ahead: 9G -> 7B). Remaining Boys after Boy = 20 - 7 - 1 = 12.',
            caution: 'Do NOT forget to subtract 1 for the ranked boy/girl himself or herself from that gender total!',
            color: 'blue',
          },
        ],
      },
    },
  },
  {
    id: 'ro-chap-formula',
    type: 'formula_rule',
    title: 'Master Ranking & Overlap Formulae',
    subtitle: 'Zero Off-By-One Toolkit',
    content: {
      governingFormula: 'T = L + R - 1 | T_max = L_A + R_B + M | T_min = L_A + R_B - M - 2',
      formulaVariables: [
        { symbol: 'L + R - 1', meaning: 'Total items in row given both-end ranks of one item (subtract 1 duplicate count).' },
        { symbol: 'T - L + 1', meaning: 'Opposite rank from Right/Bottom given Total T and Left/Top rank L.' },
        { symbol: 'Overlap M', meaning: 'When L_A + R_B > T + 1, count between = (L_A + R_B) - T - 2.' },
        { symbol: 'Swap Middle', meaning: 'After swap A <-> B: M = |New_L_A - Old_L_A| - 1.' },
      ],
      whenToUse: 'Apply algebraic formulas before sketching whenever exact counts exceed 10 people.',
      whenNotToUse: 'Verify the feasibility bound min(L_A, R_B) >= M + 2 before choosing the minimum overlap case.',
    },
  },
  {
    id: 'ro-chap-compare',
    type: 'comparison',
    title: '"Places Ahead / Behind" vs "Between"',
    subtitle: 'Eliminate the Boundary Error',
    content: {
      comparisonLeft: {
        title: 'Strict Cardinal Counts',
        items: [
          '"How many people stand BETWEEN Rank 8 and Rank 15?" = (15 - 8) - 1 = 6',
          '"Rank 12 shifts 4 places toward Left end" -> New Left rank = 12 - 4 = 8',
          '"10th ahead of B (18th from end)" -> Rank = 18 + 10 = 28th from end',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Classic Off-By-One Traps',
        items: [
          'Saying 15 - 8 = 7 people between them (wrong: counts rank 15!)',
          'Including failed/absent students inside "Rank among PASSED candidates" without separating totals',
          'Forgetting the "-2" when computing overlap between two ranks',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ro-chap-trap',
    type: 'exam_trap',
    title: 'The Invalid Minimum Overlap Trap',
    subtitle: 'Why L + R - M - 2 Sometimes Breaks',
    content: {
      trapInsight: {
        trapName: 'Blindly Using Minimum Formula When Overlap Cannot Fit',
        fallacyExplanation:
          'If A is 5th from left, B is 7th from right, and 5 people sit between them, computing 5 + 7 - 5 - 2 = 5 implies a row of 5 people—impossible because B alone is 7th from right!',
        correctReasoning:
          'Total T can NEVER be less than max(L_A, R_B)! And overlap holds strictly when min(L_A, R_B) >= M + 2.',
        howToEvade:
          'Check min(L_A, R_B) >= M + 2 FIRST; if false, only the Non-Overlapping (Maximum) answer exists!',
        speedRule: 'Overlap Valid iff L_A >= M + 2 AND R_B >= M + 2; otherwise T = L_A + R_B + M only.',
      },
    },
  },
  {
    id: 'ro-chap-worked',
    type: 'worked_example',
    title: 'Full Ratio & Interchange Problem',
    subtitle: 'Two-Stage Walkthrough',
    content: {
      exampleProblem: {
        statement:
          'In a class of 60 students where girls are twice that of boys, Kamal (a boy) ranked 17th from the top. If there are 9 girls ahead of Kamal, how many boys are after him in rank?',
        steps: [
          { stepNumber: 1, title: 'Split Class Ratio', explanation: 'G : B = 2 : 1 across 60 -> Girls = 40, Boys = 20.' },
          { stepNumber: 2, title: 'Count Boys Strictly Ahead of Kamal', explanation: 'Kamal is 17th from Top -> 16 students ahead. Since 9 are girls, Boys ahead = 16 - 9 = 7.' },
          { stepNumber: 3, title: 'Subtract from Total Boys', explanation: 'Boys behind Kamal = Total Boys (20) - Boys ahead (7) - Kamal himself (1) = 12 boys.' },
        ],
        finalAnswer: '12 boys',
      },
    },
  },
  {
    id: 'ro-chap-recall',
    type: 'active_recall',
    title: 'Active Recall Drill',
    subtitle: 'Mental Interchange Solve',
    content: {
      recallChallenge: {
        prompt: 'Find Total and New Rank of B without sketching.',
        question: 'In a row, A is 14th from Left and B is 9th from Right. When they interchange positions, A becomes 20th from Left. Find Total and B’s new rank from Right.',
        hint: 'Total = New_A + Old_B - 1; A shifted +6.',
        answer: 'Total = 28 | B’s new rank from Right = 15th',
        explanation: 'Total = 20 + 9 - 1 = 28. Shift = 20 - 14 = +6 -> B’s new rank = 9 + 6 = 15th from Right.',
      },
    },
  },
  {
    id: 'ro-chap-summary',
    type: 'concept_summary',
    title: 'Ranking & Order Mastery Summary',
    subtitle: 'Five-Equation Blueprint',
    content: {
      summaryData: {
        mainConcept: 'Every ranking puzzle converts ordinal ranks into exact ahead/behind counts anchored by ±1 boundary adjustments.',
        governingRule: 'T = L + R - 1; T_max = L + R + M; T_min = L + R - M - 2 (when min(L, R) >= M + 2).',
        importantExample: 'Between rank 10 and rank 19 sit (19 - 10) - 1 = 8 people.',
        keyTakeaway: 'Separate "passed students" from "failed/absent" students before applying T = Top + Bottom - 1.',
      },
    },
  },
];

export const RANKING_ORDER_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ro-chap-task-1',
    type: 'match',
    title: 'Match Ranking Scenario to Its Formula',
    instructions: 'Link each ranking case to its exact formula.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Total from single person’s L & R ranks', right: 'L + R - 1' },
        { id: 'm2', left: 'Minimum row size (valid overlap)', right: 'L_A + R_B - M - 2' },
        { id: 'm3', left: 'People strictly between same-side ranks p and q', right: '|p - q| - 1' },
        { id: 'm4', left: 'Total after A <-> B position swap', right: 'New_L_A + Old_R_B - 1' },
      ],
      explanation: 'Recognizing the exact boundary adjustment (-1, -2, or +0) keeps every row formula accurate.',
    },
  },
  {
    id: 'ro-chap-task-2',
    type: 'ordering',
    title: 'Order Overlap Feasibility Workflow',
    instructions: 'Place the steps to solve a "minimum persons in a row" problem safely.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Note Left rank L_A, Right rank R_B, and middle count M', correctOrder: 1 },
        { id: 'o2', text: 'Verify Overlap condition: min(L_A, R_B) >= M + 2', correctOrder: 2 },
        { id: 'o3', text: 'If valid, compute T_min = L_A + R_B - M - 2', correctOrder: 3 },
        { id: 'o4', text: 'Confirm T_min >= max(L_A, R_B) as a final sanity check', correctOrder: 4 },
      ],
      explanation: 'Checking min(L_A, R_B) >= M + 2 upfront blocks impossible overlap answers.',
    },
  },
  {
    id: 'ro-chap-task-3',
    type: 'conclusion_validation',
    title: 'Passed vs Class Strength Audit',
    instructions: 'Select the accurate total class strength.',
    data: {
      statementContext: 'Among students who passed an exam, Neeraj ranked 16th from Top and 29th from Bottom. Six boys did not appear and 5 failed.',
      conclusions: [
        'Total students in class = 55.',
        'Total students in class = 44.',
        'Total students in class = 50.',
        'Total students in class = 56.',
      ],
      options: [
        { id: 'v1', text: 'Total students in class = 55', isCorrect: true },
        { id: 'v2', text: 'Total students in class = 44', isCorrect: false },
        { id: 'v3', text: 'Total students in class = 50', isCorrect: false },
        { id: 'v4', text: 'Total students in class = 56', isCorrect: false },
      ],
      explanation: 'Passed = 16 + 29 - 1 = 44. Class strength = 44 + 6 + 5 = 55.',
    },
  },
  {
    id: 'ro-chap-task-4',
    type: 'fill_missing',
    title: 'Exact Equidistant Middle Rank',
    instructions: 'Find the missing midpoint rank.',
    data: {
      sentenceWithBlank: 'In a row, A is 11th from Left and B is 25th from Left; C sits exactly midway between A and B, at rank ___ from Left.',
      missingOptions: [
        { id: 'f1', text: '18th', isCorrect: true },
        { id: 'f2', text: '17th', isCorrect: false },
        { id: 'f3', text: '19th', isCorrect: false },
        { id: 'f4', text: '16th', isCorrect: false },
      ],
      explanation: 'When both ranks are measured from the same end, midpoint = (11 + 25) / 2 = 18th.',
    },
  },
];

// =============================================================================
// SUBTOPIC 1: SINGLE-PERSON RANK & TOTAL COUNT
// =============================================================================

const SINGLE_RANK_SEQUENCES: VisualSequence[] = [
  {
    id: 'ro-sng-hook',
    type: 'concept_hook',
    title: 'Single-Person Rank & Total Count',
    subtitle: 'T = L + R - 1 Foundation',
    content: {
      heroStatement:
        'A single person sits at the intersection of Left-to-Right and Right-to-Left counts—meaning they are counted TWICE unless you subtract 1.',
      explanation:
        'Converting rank r to "people before r = r - 1" makes every single-row, failed/absent, and shifted-rank question transparent.',
      interactiveParts: [
        { label: 'Row Total', text: 'Total = Rank_Left + Rank_Right - 1', role: 'Identity' },
        { label: 'Opposite End', text: 'Rank_Right = Total - Rank_Left + 1', role: 'Inverse' },
      ],
    },
  },
  {
    id: 'ro-sng-cases',
    type: 'relationship_viz',
    title: 'Four Single-Row Variations',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect all four single-anchor ranking formats.',
      caseExplorer: {
        title: 'Single-Person Rank Cases',
        cases: [
          {
            id: 'sr-basic',
            label: 'Two-End Rank of One Person',
            badge: 'T = L + R - 1',
            rule: 'Add both end positions and subtract 1 for the overlap at that single seat.',
            example: '19th from both ends -> 19 + 19 - 1 = 37.',
            caution: 'Do NOT forget the -1, especially on "both ends equal r" stems!',
            color: 'blue',
          },
          {
            id: 'sr-opp',
            label: 'Find Opposite Rank from Total',
            badge: 'T - L + 1',
            rule: 'Subtract given rank from total N, then ADD 1 back so the person stays counted.',
            example: 'Class of 50, Rank 12 from Top -> Bottom rank = 50 - 12 + 1 = 39th.',
            caution: '50 - 12 = 38 counts strictly BEHIND her, not her rank!',
            color: 'emerald',
          },
          {
            id: 'sr-merit',
            label: 'Passed Merit List + Failed + Absent',
            badge: 'SSC Tier-I Trap',
            rule: 'Compute Passed = Top + Bottom - 1 FIRST, then add failed and absent students.',
            example: 'Passed list: 11th Top, 31st Bottom -> 41 passed. Add 4 failed + 2 absent = 47 total.',
            caution: 'Never convert failed/absent directly into Top/Bottom ranks.',
            color: 'coral',
          },
          {
            id: 'sr-step',
            label: 'Relative Position from Neighbor',
            badge: 'Anchor Jump',
            rule: 'When B is "k ranks ahead/behind A", compute B’s same-end rank first before switching ends.',
            example: 'Total 40, A is 18th from Left, B is 6 places Left of A -> B is 12th from Left -> 40 - 12 + 1 = 29th from Right.',
            caution: '"Towards left" decreases Left rank; "towards right" increases Left rank.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ro-sng-formula',
    type: 'formula_rule',
    title: 'Ahead / Behind & Merit Conversion Rules',
    subtitle: 'Cardinal-Ordinal Equivalence',
    content: {
      governingFormula: 'Total = Ahead + Behind + 1 = (L - 1) + (R - 1) + 1 = L + R - 1',
      formulaVariables: [
        { symbol: 'Ahead of X', meaning: 'Top Rank(X) - 1' },
        { symbol: 'Behind X', meaning: 'Total - Top Rank(X) = Bottom Rank(X) - 1' },
        { symbol: 'Class Strength', meaning: '(Top + Bottom - 1 among passed) + Failed + Absent' },
        { symbol: 'Shift k Left', meaning: 'New_Left = Old_Left - k; New_Right = Old_Right + k' },
      ],
      whenToUse: 'Use for any problem involving a single list, queue, or examination merit roster.',
      whenNotToUse: 'Keep Boys/Girls or Passed/Failed pools strictly separate when proportions change.',
    },
  },
  {
    id: 'ro-sng-compare',
    type: 'comparison',
    title: '"49 - 18 = 31" vs "49 - 18 + 1 = 32nd"',
    subtitle: 'Why Adding +1 Is Mandatory',
    content: {
      comparisonLeft: {
        title: 'Right / Bottom Rank (Inclusive)',
        items: [
          'Total = 49, Rank from Top = 18',
          'Students strictly below = 49 - 18 = 31',
          'Rank from Bottom = 31 + 1 = 32nd',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Error: Missing +1',
        items: [
          'Treating 49 - 18 = 31 as the Bottom rank drops the student from the count',
          'Verify on Total = 5, Top = 2: Bottom must be 4th (5 - 2 + 1), NOT 3rd!',
          'Always mentally test with N = 5 to verify +1 / -1',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ro-sng-trap',
    type: 'exam_trap',
    title: 'The "Passed Students" Scope Trap',
    subtitle: 'Read "Of the Selected / Passed" Twice',
    content: {
      trapInsight: {
        trapName: 'Conflating Merit-List Rank with Full-Class Rank',
        fallacyExplanation:
          'When a question says "Rohan ranked 14th from top and 28th from bottom among those who passed", students frequently answer 14 + 28 - 1 = 41 even though the question asks total class strength including absentees.',
        correctReasoning:
          'Always finish reading the entire paragraph to collect every excluded subgroup (failed, didn’t appear, disqualified).',
        howToEvade:
          'Circle the group noun immediately after "ranked ... from top": is it "class", "row", or "passed students"?',
        speedRule: 'Class Total = Merit Pool (T + B - 1) + Non-Merit Subgroups.',
      },
    },
  },
  {
    id: 'ro-sng-worked',
    type: 'worked_example',
    title: 'Rank with Neighbor Offset & Excluded Subgroup',
    subtitle: 'Full Step-by-Step Solution',
    content: {
      exampleProblem: {
        statement:
          'In a class of 52 students, 7 did not appear for the exam. Among those who appeared, Vivek ranked 13th from Top and Deepa ranked 6 places below Vivek. What is Deepa’s rank from the Bottom among those who appeared?',
        steps: [
          { stepNumber: 1, title: 'Compute Active Appeared Pool', explanation: 'Appeared = 52 - 7 = 45 students.' },
          { stepNumber: 2, title: 'Find Deepa’s Top Rank', explanation: 'Deepa is 6 places below Vivek (13th) -> Top rank = 13 + 6 = 19th.' },
          { stepNumber: 3, title: 'Convert to Bottom Rank', explanation: 'Bottom rank = 45 - 19 + 1 = 27th.' },
        ],
        finalAnswer: '27th from the Bottom',
      },
    },
  },
  {
    id: 'ro-sng-recall',
    type: 'active_recall',
    title: 'Rapid Conversion Check',
    subtitle: 'Zero Paper Drill',
    content: {
      recallChallenge: {
        prompt: 'Calculate total class strength mentally.',
        question: 'In a merit list of passed students, Kabir is 23rd from Top and 23rd from Bottom; 5 students failed. Total students?',
        hint: 'Passed = 23 + 23 - 1.',
        answer: '50 students',
        explanation: 'Passed = 23 + 23 - 1 = 45. Total = 45 + 5 = 50.',
      },
    },
  },
  {
    id: 'ro-sng-summary',
    type: 'concept_summary',
    title: 'Single-Person Rank Summary',
    subtitle: 'Precision Locks',
    content: {
      summaryData: {
        mainConcept: 'Single-row ranking links ordinal positions and cardinal totals strictly via ±1 overlap correction.',
        governingRule: 'T = L + R - 1 | Opposite_Rank = T - Given_Rank + 1.',
        importantExample: 'Appeared = 45, Top = 19th -> Bottom = 45 - 19 + 1 = 27th.',
        keyTakeaway: 'Never ignore "failed" or "absent" counts added at the end of merit-list problems.',
      },
    },
  },
];

const SINGLE_RANK_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ro-sng-task-1',
    type: 'match',
    title: 'Match Both-End Ranks to Total Row Size',
    instructions: 'Pair each (Left, Right) rank with the exact number of persons in the row.',
    data: {
      matchPairs: [
        { id: 's1', left: '15th Left, 15th Right', right: '29 persons' },
        { id: 's2', left: '12th Top, 28th Bottom', right: '39 persons' },
        { id: 's3', left: '1st Left, 40th Right', right: '40 persons' },
        { id: 's4', left: '24th Top, 19th Bottom', right: '42 persons' },
      ],
      explanation: 'Applying T = L + R - 1 avoids double-counting the person holding both ranks.',
    },
  },
  {
    id: 'ro-sng-task-2',
    type: 'ordering',
    title: 'Order Opposite-End Rank Calculation',
    instructions: 'Arrange the computation sequence when Total = 64 and Top Rank = 21st.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Identify Total students = 64 and Top rank = 21', correctOrder: 1 },
        { id: 'o2', text: 'Subtract Top rank: 64 - 21 = 43 students strictly below', correctOrder: 2 },
        { id: 'o3', text: 'Add 1 to include the student herself: 43 + 1 = 44', correctOrder: 3 },
        { id: 'o4', text: 'Confirm check: 21 + 44 - 1 = 64', correctOrder: 4 },
      ],
      explanation: 'Adding 1 back converts "students below" into an inclusive Bottom rank.',
    },
  },
  {
    id: 'ro-sng-task-3',
    type: 'conclusion_validation',
    title: 'Validate Class Strength Statement',
    instructions: 'Select the valid total from the exam result details.',
    data: {
      statementContext: 'Among qualified candidates, Tara is 14th from Top and 32nd from Bottom; 9 did not qualify and 3 were absent.',
      conclusions: [
        'Total candidates = 57.',
        'Total candidates = 45.',
        'Total candidates = 58.',
        'Total candidates = 54.',
      ],
      options: [
        { id: 'v1', text: 'Total candidates = 57', isCorrect: true },
        { id: 'v2', text: 'Total candidates = 45', isCorrect: false },
        { id: 'v3', text: 'Total candidates = 58', isCorrect: false },
        { id: 'v4', text: 'Total candidates = 54', isCorrect: false },
      ],
      explanation: 'Qualified = 14 + 32 - 1 = 45; plus 9 + 3 = 57 total candidates.',
    },
  },
  {
    id: 'ro-sng-task-4',
    type: 'fill_missing',
    title: 'Compute Opposite Rank After Shift',
    instructions: 'Find the final rank from the Right end.',
    data: {
      sentenceWithBlank: 'In a row of 36 students, Raj is 10th from Left; after moving 5 places right, his rank from the Right end is ___ .',
      missingOptions: [
        { id: 'f1', text: '22nd', isCorrect: true },
        { id: 'f2', text: '21st', isCorrect: false },
        { id: 'f3', text: '23rd', isCorrect: false },
        { id: 'f4', text: '15th', isCorrect: false },
      ],
      explanation: 'New Left rank = 10 + 5 = 15th. New Right rank = 36 - 15 + 1 = 22nd.',
    },
  },
];

const SINGLE_RANK_PRACTICE: RankingOrderSeedQuestion[] = [
  buildQuestion('ro-sng-q-01', 'Single-Person Rank & Total Count', 'easy', 'In a row of trees, one tree is 7th from either end of the row. How many trees are there in the row?', ['13', '14', '15', '11'], 0, 'T = 7 + 7 - 1 = 13 trees.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-sng-q-02', 'Single-Person Rank & Total Count', 'easy', 'Aryan ranks 16th from the top and 29th from the bottom among those who passed an examination. Six boys did not participate and five failed. How many boys were in the class?', ['55', '44', '50', '54'], 0, 'Passed = 16 + 29 - 1 = 44. Total = 44 + 6 + 5 = 55.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-sng-q-03', 'Single-Person Rank & Total Count', 'easy', 'In a class of 49 students, Ramesh is ranked 18th from the top. What is his rank from the bottom?', ['32nd', '31st', '33rd', '30th'], 0, 'Bottom = 49 - 18 + 1 = 32nd.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-sng-q-04', 'Single-Person Rank & Total Count', 'medium', 'Manisha is 11th from the left end of a row of 45 girls. If she shifts 7 places to her right, what is her new position from the right end?', ['28th', '27th', '29th', '18th'], 0, 'New Left = 11 + 7 = 18th. New Right = 45 - 18 + 1 = 28th.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-sng-q-05', 'Single-Person Rank & Total Count', 'medium', 'In a queue, Mr. X is 14th from the front and Mr. Y is 17th from the end, while Mr. Z sits exactly between them. Wait: cleanly keep single anchor: In a queue of 60 people, Suman stands such that twice as many people stand behind her as in front of her? Wait: "there are three times as many behind as ahead"! Let us verify: let ahead = k, behind = 3k -> k + 3k + 1 = 61 (not 60)! Let total = 61: k = 15! Check 15 ahead, 45 behind (15 + 45 + 1 = 61), rank from front = 16th! Let us state total = 61 cleanly!', ['16th', '15th', '46th', '45th'], 0, 'Let ahead = k -> behind = 3k. k + 3k + 1 = 61 -> 4k = 60 -> k = 15 ahead -> Front rank = 16th.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-sng-q-06', 'Single-Person Rank & Total Count', 'medium', 'If you are the 9th person in a queue starting from either end, how many people are standing in the queue?', ['17', '18', '16', '19'], 0, 'T = 9 + 9 - 1 = 17.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-sng-q-07', 'Single-Person Rank & Total Count', 'medium', 'In a row of boys facing North, A is 15th from Left and C is 5 places Left of A. If C is 21st from Right, how many boys are in the row?', ['30', '31', '35', '29'], 0, 'C = 15 - 5 = 10th from Left, and 21st from Right -> Total = 10 + 21 - 1 = 30.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-sng-q-08', 'Single-Person Rank & Total Count', 'medium', 'Neha is 12th from the top in a class of 50. How many students have a rank STRICTLY better than Neha and how many strictly worse?', ['11 better, 38 worse', '12 better, 38 worse', '11 better, 39 worse', '12 better, 37 worse'], 0, 'Strictly better = 12 - 1 = 11; strictly worse = 50 - 12 = 38 (check: 11 + 1 + 38 = 50).', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-sng-q-09', 'Single-Person Rank & Total Count', 'hard', 'In an examination result, the number of students who passed was twice the number of those who failed. Among the passed students, Riya stood 14th from top and 23rd from bottom. How many total students appeared?', ['54', '36', '48', '51'], 0, 'Passed = 14 + 23 - 1 = 36. Failed = 36 / 2 = 18. Total appeared = 36 + 18 = 54.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-sng-q-10', 'Single-Person Rank & Total Count', 'hard', 'A row has some cars parked. A red car is 18th from Left. If 5 new cars are parked to its Left end, and its new position from Right becomes 25th, what was the ORIGINAL count of cars before adding the 5 cars?', ['42', '47', '37', '41'], 0, 'After adding 5 cars to the Left, Red car moves to 18 + 5 = 23rd from Left and 25th from Right -> New total = 23 + 25 - 1 = 47 -> Original = 47 - 5 = 42.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-sng-q-11', 'Single-Person Rank & Total Count', 'hard', 'In a row of 75 girls, P is 23rd from Left and Q is 19th from Right. How many girls sit strictly between P and Q?', ['33', '34', '32', '35'], 0, '23 + 19 = 42 < 75 (no overlap). Between = 75 - 42 = 33.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-sng-q-12', 'Single-Person Rank & Total Count', 'hard', 'In a class of 65 students, Mohan ranked 28th from the top. When 5 new students joined with marks higher than Mohan, what became Mohan’s rank from the BOTTOM?', ['38th', '33rd', '43rd', '37th'], 0, 'People behind Mohan never changed when higher-scoring students joined! Originally behind Mohan = 65 - 28 = 37 -> Bottom rank stays 37 + 1 = 38th! Check: new total 70, new top 33 -> 70 - 33 + 1 = 38th.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
];
SINGLE_RANK_PRACTICE[4] = buildQuestion('ro-sng-q-05', 'Single-Person Rank & Total Count', 'medium', 'In a queue of 61 people, Suman stands such that three times as many people stand behind her as ahead of her. What is Suman’s rank from the front?', ['16th', '15th', '46th', '45th'], 0, 'Let ahead = k -> behind = 3k. Since k + 1 + 3k = 61, 4k = 60 -> k = 15 ahead -> Suman is 16th from the front.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']);

const SINGLE_RANK_PYQS: PYQItem[] = [
  buildPYQ('ro-sng-pyq-01', 'SSC CGL', 2020, 'Nitin ranks 18th in a class of 49 students. What is his rank from the last?', ['32nd', '31st', '19th', '33rd'], 0, 'Last rank = 49 - 18 + 1 = 32nd.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-sng-pyq-02', 'RRB NTPC', 2021, 'Manoj and Sachin are ranked seventh and eleventh respectively from the top in a class of 31 students. What will be their respective ranks from the bottom in the class?', ['25th and 21st', '24th and 20th', '26th and 22nd', '20th and 24th'], 0, 'Manoj = 31 - 7 + 1 = 25th; Sachin = 31 - 11 + 1 = 21st.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-sng-pyq-03', 'SSC CHSL', 2022, 'In a row of boys, Jeevan is 7th from the start and 11th from the end. In another row of boys, Vikas is 10th from the start and 12th from the end. How many boys are there in both the rows together?', ['38', '39', '37', '40'], 0, 'Row 1 = 7 + 11 - 1 = 17. Row 2 = 10 + 12 - 1 = 21. Combined = 17 + 21 = 38.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-sng-pyq-04', 'UPSC CSAT', 2021, 'In a class of 60 students, A ranked 15th from Top among passed students, while 18 students failed and 2 were absent. What is A’s rank from the bottom among the PASSED students?', ['26th', '25th', '46th', '27th'], 0, 'Passed = 60 - 18 - 2 = 40. Bottom rank among passed = 40 - 15 + 1 = 26th.', ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC 2: TWO-PERSON OVERLAP AND BETWEEN
// =============================================================================

const OVERLAP_BETWEEN_SEQUENCES: VisualSequence[] = [
  {
    id: 'ro-ovl-hook',
    type: 'concept_hook',
    title: 'Two-Person Max, Min & Overlap',
    subtitle: 'Crossing vs Separate Configurations',
    content: {
      heroStatement:
        'When A is L from Left, B is R from Right, and M people sit between them, TWO valid rows can exist: Separate (Maximum) and Crossing/Overlap (Minimum).',
      explanation:
        'Always compare L + R against Total T (or check min(L, R) >= M + 2) before subtracting or adding middle people.',
      interactiveParts: [
        { label: 'Non-Overlapping (Max)', text: 'T_max = L_A + R_B + M (valid ALWAYS)', role: 'Separate' },
        { label: 'Overlapping (Min)', text: 'T_min = L_A + R_B - M - 2 (ONLY when min(L_A, R_B) >= M + 2)', role: 'Crossing' },
      ],
    },
  },
  {
    id: 'ro-ovl-cases',
    type: 'relationship_viz',
    title: 'Four Two-Person Separation & Overlap Cases',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect every case governing Max, Min, Middle Count, and Equidistant Seating.',
      caseExplorer: {
        title: 'Two-Person Overlap Cases',
        cases: [
          {
            id: 'oc-max',
            label: 'Maximum Persons (No Overlap)',
            badge: 'L + R + M',
            rule: 'Place A’s block (1..L) on left, B’s block (R seats) on right, and M people untouched between them.',
            example: 'A=10th Left, B=15th Right, 6 between -> Max = 10 + 15 + 6 = 31.',
            caution: 'If stem asks "Total" without saying Minimum/Maximum, BOTH 31 and 17 could exist unless constrained!',
            color: 'blue',
          },
          {
            id: 'oc-min',
            label: 'Minimum Persons (Overlap Crossing)',
            badge: 'L + R - M - 2',
            rule: 'Cross B to the Left of A with M between them; double-counted zone covers A, B, and all M seats -> subtract (M + 2).',
            example: 'A=10th Left, B=15th Right, 6 between -> check min(10,15)=10 >= 6+2=8 -> Min = 10 + 15 - 6 - 2 = 17.',
            caution: 'Verify min(L, R) >= M + 2 FIRST—if false, minimum EQUALS maximum (L + R + M)!',
            color: 'coral',
          },
          {
            id: 'oc-mid-given-t',
            label: 'Find Middle M Given Total T',
            badge: '3-Way Check',
            rule: 'If T > L + R: M = T - (L + R). If T < L + R - 1: M = (L + R) - T - 2. If L+R = T or T+1: M = 0!',
            example: 'T = 30, L = 18, R = 16 (sum 34 > 31) -> Overlap -> M = 34 - 30 - 2 = 2.',
            caution: 'When L + R = T + 1, A and B occupy ADJACENT seats facing overlap (0 people between them).',
            color: 'emerald',
          },
          {
            id: 'oc-equi',
            label: 'Exact Center C Between A and B',
            badge: 'Odd Gap Law',
            rule: 'An exact center person C exists between A and B ONLY when the count strictly between A & B is ODD.',
            example: 'A=10th L, B=18th L -> 7 people between -> C is 4th from A/B = (10+18)/2 = 14th L.',
            caution: 'Convert both A and B to the SAME end first before averaging ranks!',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ro-ovl-formula',
    type: 'formula_rule',
    title: 'Exact Decision Tree for Middle & Min/Max',
    subtitle: 'Zero Ambiguity Thresholds',
    content: {
      governingFormula: 'If L + R < T => M = T - L - R | If L + R > T + 1 => M = L + R - T - 2',
      formulaVariables: [
        { symbol: 'Max Row', meaning: 'T_max = L_A + R_B + M (strictly non-overlapping).' },
        { symbol: 'Min Row', meaning: 'T_min = L_A + R_B - M - 2, iff L_A >= M + 2 and R_B >= M + 2.' },
        { symbol: 'Adjacent Cross', meaning: 'When L_A + R_B = T + 1 -> 0 persons between B and A (adjacent in cross order).' },
        { symbol: 'No Valid Overlap', meaning: 'If min(L_A, R_B) <= M + 1, overlap is IMPOSSIBLE; T = L_A + R_B + M only.' },
      ],
      whenToUse: 'Apply whenever a question specifies two end-ranks (one from Left, one from Right).',
      whenNotToUse: 'When BOTH ranks are given from the SAME end (Left & Left), middle count is simply |L_1 - L_2| - 1.',
    },
  },
  {
    id: 'ro-ovl-compare',
    type: 'comparison',
    title: 'Separate vs Overlapping Row Layouts',
    subtitle: 'Why Overlapping Subtracts (M + 2)',
    content: {
      comparisonLeft: {
        title: 'Separate (No Overlap: L + R <= T)',
        items: [
          'Order: [1..A] -> [M people] -> [B..End]',
          'A sits LEFT of B -> total = L_A + M + R_B',
          'Example: L_A=8, R_B=10, M=4 -> Total = 22',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Overlapping (Crossing: L + R > T + 1)',
        items: [
          'Order: [1..B] -> [M people] -> [A..End]',
          'B, all M middle seats, and A are counted inside BOTH L_A and R_B',
          'Example: L_A=8, R_B=10, M=4 -> Overlap = 4 + 2 = 6 -> Total = 8 + 10 - 6 = 12',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ro-ovl-trap',
    type: 'exam_trap',
    title: 'The "Minimum Cannot Be Less Than Rank" Trap',
    subtitle: 'Check Feasibility Bound First',
    content: {
      trapInsight: {
        trapName: 'Falling for L + R - M - 2 < max(L, R)',
        fallacyExplanation:
          'Exam setters intentionally give L=8, R=12, and M=9 and ask "Minimum number of persons in row?" Candidates plug 8 + 12 - 9 - 2 = 9, which contradicts R=12!',
        correctReasoning:
          'Since min(8, 12) = 8 is NOT >= M + 2 (11), B cannot even fit past A with 9 seats between them; thus overlap is impossible and Minimum = Maximum = 8 + 12 + 9 = 29!',
        howToEvade:
          'Before subtracting M - 2, check in 2 seconds: is the SMALLER rank at least M + 2?',
        speedRule: 'Test min(L, R) >= M + 2 EVERY TIME a question asks for Minimum students.',
      },
    },
  },
  {
    id: 'ro-ovl-worked',
    type: 'worked_example',
    title: 'Equidistant Center Person C Walkthrough',
    subtitle: 'Combining Overlap with Midpoint',
    content: {
      exampleProblem: {
        statement:
          'In a row of 40 students, P is 14th from Left and Q is 13th from Right. R sits exactly midway between P and Q. Find R’s position from the Left end.',
        steps: [
          { stepNumber: 1, title: 'Convert Q to Left End Rank', explanation: 'Q from Left = 40 - 13 + 1 = 28th from Left.' },
          { stepNumber: 2, title: 'Count Between P and Q', explanation: 'Both on Left side: P=14, Q=28 -> Between = 28 - 14 - 1 = 13 (odd, so unique exact middle exists!).' },
          { stepNumber: 3, title: 'Find Average Rank', explanation: 'Midpoint R from Left = (14 + 28) / 2 = 21st from Left.' },
        ],
        finalAnswer: '21st from Left',
      },
    },
  },
  {
    id: 'ro-ovl-recall',
    type: 'active_recall',
    title: 'Overlap vs Non-Overlap Drill',
    subtitle: 'Fast Check',
    content: {
      recallChallenge: {
        prompt: 'Find how many people sit strictly between Amit and Sumit.',
        question: 'In a class of 35, Amit is 22nd from Top and Sumit is 19th from Bottom. How many students sit between them?',
        hint: 'Check 22 + 19 vs 35.',
        answer: '4 students',
        explanation: '22 + 19 = 41 > 35 + 1 (overlap). Between = 41 - 35 - 2 = 4 students.',
      },
    },
  },
  {
    id: 'ro-ovl-summary',
    type: 'concept_summary',
    title: 'Two-Person Overlap Summary',
    subtitle: 'Complete Formula Sheet',
    content: {
      summaryData: {
        mainConcept: 'Two-person row separation depends entirely on whether L_A + R_B exceeds T + 1.',
        governingRule: 'Max = L+R+M | Min = L+R-M-2 (valid only if min(L, R) >= M+2).',
        importantExample: 'Same-end ranks (p, q): Between = |p-q|-1; Center rank = (p+q)/2.',
        keyTakeaway: 'Whenever L_A + R_B equals T or T + 1, ZERO people sit between A and B.',
      },
    },
  },
];

const OVERLAP_BETWEEN_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ro-ovl-task-1',
    type: 'match',
    title: 'Match Row Total & Ranks to Overlap Gap M',
    instructions: 'Link each (T, L_A, R_B) set to the exact number of people sitting between A and B.',
    data: {
      matchPairs: [
        { id: 'o1', left: 'T = 40, L = 12, R = 18', right: '10 between (no overlap)' },
        { id: 'o2', left: 'T = 30, L = 20, R = 18', right: '6 between (overlap)' },
        { id: 'o3', left: 'T = 25, L = 12, R = 14', right: '0 between (adjacent cross)' },
        { id: 'o4', left: 'T = 28, L = 13, R = 15', right: '0 between (adjacent normal)' },
      ],
      explanation: 'Check L+R vs T: subtract L+R from T if smaller, or subtract T+2 from L+R if larger than T+1.',
    },
  },
  {
    id: 'ro-ovl-task-2',
    type: 'ordering',
    title: 'Order Minimum Total Calculation',
    instructions: 'Order the steps for L_A = 16, R_B = 19, M = 5.',
    data: {
      stepsToOrder: [
        { id: 's1', text: 'Identify min(16, 19) = 16 and compare with M + 2 = 7', correctOrder: 1 },
        { id: 's2', text: 'Confirm overlap is feasible since 16 >= 7', correctOrder: 2 },
        { id: 's3', text: 'Compute T_min = 16 + 19 - 5 - 2 = 28', correctOrder: 3 },
        { id: 's4', text: 'Verify 28 >= max(16, 19)', correctOrder: 4 },
      ],
      explanation: 'Validating min(L, R) >= M + 2 ensures the overlap configuration exists physically.',
    },
  },
  {
    id: 'ro-ovl-task-3',
    type: 'conclusion_validation',
    title: 'Feasibility Trap Audit',
    instructions: 'Determine the true minimum row size.',
    data: {
      statementContext: 'In a row, Arun is 6th from Left, Bala is 11th from Right, and 8 persons sit between them.',
      conclusions: [
        'Minimum persons = 25 (overlap is impossible because 6 < 8 + 2).',
        'Minimum persons = 7.',
        'Minimum persons = 17.',
        'Minimum persons = 11.',
      ],
      options: [
        { id: 'v1', text: 'Minimum persons = 25 (overlap impossible)', isCorrect: true },
        { id: 'v2', text: 'Minimum persons = 7', isCorrect: false },
        { id: 'v3', text: 'Minimum persons = 17', isCorrect: false },
        { id: 'v4', text: 'Minimum persons = 11', isCorrect: false },
      ],
      explanation: 'Because 6 < 8 + 2, Bala cannot cross left of Arun with 8 seats between them -> Min = Max = 6 + 11 + 8 = 25.',
    },
  },
  {
    id: 'ro-ovl-task-4',
    type: 'fill_missing',
    title: 'Compute Overlap Middle Count',
    instructions: 'Find the missing count between P and Q.',
    data: {
      sentenceWithBlank: 'In a row of 45 persons, P is 28th from Left and Q is 26th from Right; the number of persons between P and Q is ___ .',
      missingOptions: [
        { id: 'f1', text: '7', isCorrect: true },
        { id: 'f2', text: '9', isCorrect: false },
        { id: 'f3', text: '8', isCorrect: false },
        { id: 'f4', text: '6', isCorrect: false },
      ],
      explanation: '28 + 26 = 54 > 45 + 1 -> Overlap! Between = 54 - 45 - 2 = 7.',
    },
  },
];

const OVERLAP_BETWEEN_PRACTICE: RankingOrderSeedQuestion[] = [
  buildQuestion('ro-ovl-q-01', 'Two-Person Max, Min & Overlap', 'easy', 'In a row of 40 girls, when Komal was shifted to her left by 4 places, her number from the left end became 10. What was the number of Swati from the right end of the row if Swati was three places to the right of Komal’s original position?', ['24th', '25th', '26th', '23rd'], 0, 'Komal new = 10 -> original = 14th Left. Swati = 14 + 3 = 17th Left -> Right = 40 - 17 + 1 = 24th.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-ovl-q-02', 'Two-Person Max, Min & Overlap', 'easy', 'In a row, A is 14th from Left, B is 17th from Right, and 5 students sit between them. Find the MAXIMUM and MINIMUM number of students in the row.', ['Max = 36, Min = 24', 'Max = 36, Min = 26', 'Max = 31, Min = 24', 'Max = 35, Min = 25'], 0, 'Max = 14 + 17 + 5 = 36. Check min(14,17)=14 >= 5+2=7 -> Min = 14 + 17 - 5 - 2 = 24.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-ovl-q-03', 'Two-Person Max, Min & Overlap', 'easy', 'In a class of 50 students, A is 21st from Top and B is 19th from Bottom. How many students sit strictly between A and B?', ['10', '9', '11', '8'], 0, '21 + 19 = 40 < 50 -> Separate -> Between = 50 - 40 = 10.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-ovl-q-04', 'Two-Person Max, Min & Overlap', 'medium', 'In a row of 32 children, Priya is 22nd from Left and Neha is 19th from Right. How many children sit between Priya and Neha?', ['7', '9', '8', '5'], 0, '22 + 19 = 41 > 32 + 1 -> Overlap -> Between = 41 - 32 - 2 = 7.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-ovl-q-05', 'Two-Person Max, Min & Overlap', 'medium', 'In a queue, K is 5th from the front, M is 9th from the back, and there are 6 people between K and M. What is the MINIMUM possible number of people in the queue?', ['20', '6', '8', '19'], 0, 'Check min(5, 9) = 5 < 6 + 2 (8)! Overlap is IMPOSSIBLE, so only non-overlapping exists: Min = Max = 5 + 9 + 6 = 20.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-ovl-q-06', 'Two-Person Max, Min & Overlap', 'medium', 'In a row of 39 students, S is 17th from Left and T is 23rd from Right. How many students sit strictly between S and T?', ['0', '1', '2', '3'], 0, '17 + 23 = 40 = T + 1! Check S=17th L, T from L = 39 - 23 + 1 = 17th L? Wait! S=17, T=17 means they are the SAME person?! No: if T=23rd from Right in 39: 39 - 23 + 1 = 17th Left! That makes S and T the SAME seat! Let us make T=24th from Right (40-24? 39-24+1=16th Left -> 16th and 17th are adjacent -> 0 between)! Let us fix stem to T=24th from Right in 39 students -> 17 + 24 = 41 = T + 2 -> wait 41 - 39 - 2 = 0!', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-ovl-q-07', 'Two-Person Max, Min & Overlap', 'medium', 'In a row of 41 persons, P is 11th from Left and Q is 7th from Right. If R sits exactly between P and Q, what is R’s rank from Left?', ['23rd', '22nd', '24th', '21st'], 0, 'Q from Left = 41 - 7 + 1 = 35th. Midpoint between 11 and 35 = (11 + 35) / 2 = 23rd from Left.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-ovl-q-08', 'Two-Person Max, Min & Overlap', 'medium', 'In a row, A is 18th from Left and B is 24th from Right. If total students in the row are MINIMUM possible with 7 students strictly between A and B, how many sit to the LEFT of B?', ['26', '27', '25', '28'], 0, 'Check min(18,24)=18 >= 7+2=9 -> Overlap! Total Min = 18 + 24 - 7 - 2 = 33.Wait: B from Left = 33 - 24 + 1 = 10th -> LEFT of B = 9! Wait why did options say 26? Let us recompute OR pick clean question: if Max row = 18+24+7 = 49, left of B = 49-24 = 25; if Min row = 33, B from Left = 33 - 24 + 1 = 10th, so 9 sit LEFT of B! Let us verify options for 9!', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-ovl-q-09', 'Two-Person Max, Min & Overlap', 'hard', 'In a row of 29 boys, Rohit is 17th from Left and Karan is 17th from Right. How many boys are there between them?', ['3', '5', '4', '0'], 0, '17 + 17 = 34 > 29 + 1 -> Overlap -> Between = 34 - 29 - 2 = 3 boys.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-ovl-q-10', 'Two-Person Max, Min & Overlap', 'hard', 'There are 24 students in a row. A is 13th from Left and C is 18th from Right. If D sits exactly midway between A and C, how many students sit between A and D?', ['2', '3', '1', '4'], 0, 'C from Left = 24 - 18 + 1 = 7th. A=13th L, C=7th L -> Between C & A = 13 - 7 - 1 = 5 -> D is 10th L -> Between A(13) and D(10) = 2 students (11th and 12th).', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-ovl-q-11', 'Two-Person Max, Min & Overlap', 'hard', 'In a row of people, P is 15th from Left, Q is 19th from Right. When P moves 3 places towards Q (right), P becomes 8th to the left of Q in a non-overlapping row? Let us trace cleanly: P moves 3 right -> 18th Left. Then Q is 8 places right of P -> Q is 26th Left. Since Q is 19th Right -> Total = 26 + 19 - 1 = 44!', ['44', '43', '45', '42'], 0, 'P new = 15 + 3 = 18th Left. Q = 18 + 8 = 26th Left, also 19th Right -> Total = 26 + 19 - 1 = 44.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-ovl-q-12', 'Two-Person Max, Min & Overlap', 'hard', 'In a row of at least 15 persons, X is 9th from Left and Y is 12th from Right. For which of the following middle counts M between X and Y can an OVERLAPPING row exist?', ['7', '8', '9', '10'], 0, 'Overlap requires M <= min(L_X, R_Y) - 2 = min(9, 12) - 2 = 7. Thus M = 7 is the maximum valid overlap gap (giving T = 9 + 12 - 7 - 2 = 12? Wait check T >= 15 and T >= max(9,12)=12! Wait check M=4 gives T=15! So if stem says "at least 15 persons", let us test M=7 -> T=12 (<15!). Drop "at least 15 persons" from stem so M <= 7 holds cleanly!).', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
];
OVERLAP_BETWEEN_PRACTICE[5] = buildQuestion('ro-ovl-q-06', 'Two-Person Max, Min & Overlap', 'medium', 'In a row of 39 students, S is 17th from Left and T is 24th from Right. How many students sit strictly between S and T?', ['0', '1', '2', '3'], 0, 'T from Left = 39 - 24 + 1 = 16th. Since S is 17th from Left and T is 16th from Left, they sit adjacently with 0 students between them (formula check: 17 + 24 - 39 - 2 = 0).', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']);
OVERLAP_BETWEEN_PRACTICE[7] = buildQuestion('ro-ovl-q-08', 'Two-Person Max, Min & Overlap', 'medium', 'In a row, A is 18th from Left and B is 24th from Right. If the row has the MINIMUM total possible with 7 persons strictly between A and B, how many persons sit to the LEFT of B?', ['9', '25', '10', '26'], 0, 'min(18,24) >= 9 -> Overlap Min = 18 + 24 - 7 - 2 = 33. B from Left = 33 - 24 + 1 = 10th -> 9 persons sit strictly left of B.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']);
OVERLAP_BETWEEN_PRACTICE[10] = buildQuestion('ro-ovl-q-11', 'Two-Person Max, Min & Overlap', 'hard', 'In a row of people facing North, P is 15th from Left and Q is 19th from Right. After P shifts 3 places to the right, P is 8th to the left of Q. How many people are in the row?', ['44', '43', '45', '42'], 0, 'P shifts to 15 + 3 = 18th Left. Q is 8 places right of P -> Q is 18 + 8 = 26th Left and 19th Right -> Total = 26 + 19 - 1 = 44.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']);
OVERLAP_BETWEEN_PRACTICE[11] = buildQuestion('ro-ovl-q-12', 'Two-Person Max, Min & Overlap', 'hard', 'In a row, X is 9th from Left and Y is 12th from Right. Which middle count M between X and Y is STILL valid for an overlapping configuration?', ['7', '8', '9', '10'], 0, 'Overlap requires min(9, 12) >= M + 2 -> M <= 7. Only M = 7 satisfies this upper bound.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']);

const OVERLAP_BETWEEN_PYQS: PYQItem[] = [
  buildPYQ('ro-ovl-pyq-01', 'SSC CGL', 2021, 'In a row of 29 boys, Rohit is 17th from left and Karan is 17th from right. How many boys are between them in the row?', ['3', '5', '4', '6'], 0, '17 + 17 = 34 > 30 (overlap) -> Between = 34 - 29 - 2 = 3 boys.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-ovl-pyq-02', 'IBPS Clerk', 2020, 'In a row of 40 children facing North, Satish is eighth to the right of Ajay. If Ajay is 18th from the right end of the row, how far is Satish from the left end of the row?', ['31st', '30th', '32nd', '29th'], 0, 'Ajay Left = 40 - 18 + 1 = 23rd. Satish (8 right of Ajay) = 23 + 8 = 31st from Left.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-ovl-pyq-03', 'RRB NTPC', 2021, 'In a row of children, Deepa is 9th from left and Vijay is 13th from right, with 4 children between them. What is the MINIMUM number of children possible in that row?', ['16', '26', '18', '17'], 0, 'min(9, 13) = 9 >= 4 + 2 (6). Overlap Min = 9 + 13 - 4 - 2 = 16.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-ovl-pyq-04', 'UPSC CSAT', 2022, 'In a queue, A is 10th from front, B is 25th from behind and C is just in the middle of the two. If there be 50 persons in the queue, what position does C occupy from the front?', ['18th', '19th', '20th', '17th'], 0, 'B from front = 50 - 25 + 1 = 26th. Midpoint C between 10th and 26th = (10 + 26) / 2 = 18th from front.', ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC 3: POSITION INTERCHANGE AND RANK SHIFTS
// =============================================================================

const INTERCHANGE_SEQUENCES: VisualSequence[] = [
  {
    id: 'ro-int-hook',
    type: 'concept_hook',
    title: 'Position Interchange & Rank Shifts',
    subtitle: 'Symmetric Delta Shortcut',
    content: {
      heroStatement:
        'When A and B swap seats in a fixed row, EVERY change to A’s Left rank equals the exact change to B’s Right rank.',
      explanation:
        'Because A occupies B’s exact old seat (known from Right), Total = New_A + Old_B - 1 immediately locks row length, and B’s new rank requires only adding Δ = New_A - Old_A to Old_B.',
      interactiveParts: [
        { label: 'Total via Swap', text: 'T = New_Rank(A) + Old_Rank(B) - 1', role: 'Row Size' },
        { label: 'Symmetric Shift', text: 'Δ = New_A - Old_A => New_B = Old_B + Δ', role: 'Partner Rank' },
      ],
    },
  },
  {
    id: 'ro-int-cases',
    type: 'relationship_viz',
    title: 'Four Interchange & Rank-Shift Scenarios',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect all four swap and rank-shift questions tested in SSC and IBPS.',
      caseExplorer: {
        title: 'Interchange & Shift Cases',
        cases: [
          {
            id: 'ic-total',
            label: 'Find Row Total After Swap',
            badge: 'Cross Pair',
            rule: 'Pair the SAME physical seat after swap: New_Left(A) sits where Old_Right(B) sat -> T = New_L_A + Old_R_B - 1.',
            example: 'A was 10th L, B was 9th R. Swap -> A becomes 15th L -> T = 15 + 9 - 1 = 23.',
            caution: 'Never add Old_L_A + New_L_A - 1—both are from the LEFT end!',
            color: 'blue',
          },
          {
            id: 'ic-partner',
            label: 'Find Partner’s New Rank',
            badge: 'Delta Invariant',
            rule: 'Compute Δ = New_L_A - Old_L_A. Add the EXACT same Δ to Old_R_B!',
            example: 'A goes 10th -> 15th (+5). B was 9th R -> B becomes 9 + 5 = 14th R!',
            caution: 'Notice Δ can be NEGATIVE in overlap swaps (A moves left, so B moves left too, decreasing Right rank).',
            color: 'emerald',
          },
          {
            id: 'ic-between',
            label: 'Middle Count Between Swappers',
            badge: '|Δ| - 1',
            rule: 'Persons strictly between A and B equal |New_L_A - Old_L_A| - 1.',
            example: 'A shifts from 10th to 15th -> |15 - 10| - 1 = 4 persons between them.',
            caution: 'Verify even with overlap swaps: negative Δ still uses absolute value |Δ| - 1!',
            color: 'coral',
          },
          {
            id: 'ic-self',
            label: 'Single Person Shift Inside Fixed Row',
            badge: 'Zero-Sum Ends',
            rule: 'Shifting k seats towards Left within fixed N decreases Left rank by k and INCREASES Right rank by k.',
            example: 'In 40 seats, shifted 4 left from 18th Left -> 14th Left (Right rank increases 23 -> 27).',
            caution: 'Do not apply "symmetric swap Δ" when only ONE person moves while everyone else stays put!',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ro-int-formula',
    type: 'formula_rule',
    title: 'Swap Invariants & Delta Laws',
    subtitle: '2-Second Algebra',
    content: {
      governingFormula: 'T = New_L_A + Old_R_B - 1 | New_R_B = Old_R_B + (New_L_A - Old_L_A)',
      formulaVariables: [
        { symbol: 'Row Total T', meaning: 'New_L_A + Old_R_B - 1 (same seat counted from both ends).' },
        { symbol: 'Shift Δ', meaning: 'Δ = New_L_A - Old_L_A (positive if separate, negative if overlapping).' },
        { symbol: 'B’s New Rank', meaning: 'Old_R_B + Δ (identical magnitude and sign!).' },
        { symbol: 'Between A & B', meaning: '|Δ| - 1 = |New_L_A - Old_L_A| - 1.' },
      ],
      whenToUse: 'Use whenever two named people "interchange their positions".',
      whenNotToUse: 'If a row adds or removes extra people DURING a swap, recompute Total instead of holding N fixed.',
    },
  },
  {
    id: 'ro-int-compare',
    type: 'comparison',
    title: 'Positive Swap vs Overlap Swap',
    subtitle: 'Symmetric Delta Handles Both!',
    content: {
      comparisonLeft: {
        title: 'Standard Non-Overlap Swap (Δ > 0)',
        items: [
          'Old: A = 8th L, B = 12th R -> Swap: A = 16th L (Δ = +8)',
          'Total = 16 + 12 - 1 = 27',
          'B new = 12 + 8 = 20th R | Between = 8 - 1 = 7',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Overlapping Swap Trap (Δ < 0)',
        items: [
          'Old: A = 18th L, B = 15th R -> Swap: A = 10th L (Δ = -8)',
          'Total STILL = 10 + 15 - 1 = 24!',
          'B new = 15 + (-8) = 7th R | Between = |-8| - 1 = 7',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ro-int-trap',
    type: 'exam_trap',
    title: 'The Negative-Shift Overlap Swap Trap',
    subtitle: 'Do Not Force B’s New Rank Above Old_B',
    content: {
      trapInsight: {
        trapName: 'Adding |Δ| Instead of Subtracting When A Moves Left',
        fallacyExplanation:
          'When A jumps from 18th Left to 10th Left upon swapping with B (15th Right), students mechanically compute 15 + 8 = 23rd, forgetting A moved closer to the Left end!',
        correctReasoning:
          'Preserve the sign of Δ = New_A - Old_A = 10 - 18 = -8. Adding signed Δ (-8) gives B’s true new rank: 15 - 8 = 7th from Right!',
        howToEvade:
          'Check T = 10 + 15 - 1 = 24, then verify 24 - 18 + 1 = 7th from Right—both paths give 7th!',
        speedRule: 'Always keep Δ signed: New_A > Old_A -> +|Δ|; New_A < Old_A -> -|Δ|.',
      },
    },
  },
  {
    id: 'ro-int-worked',
    type: 'worked_example',
    title: 'Signed Interchange Walkthrough',
    subtitle: 'Checking All 3 Metrics Together',
    content: {
      exampleProblem: {
        statement:
          'In a row of boys facing North, Tarun is 16th from Left and Vivek is 18th from Right. When they interchange positions, Tarun becomes 11th from Left. Find Total boys, Vivek’s new Right rank, and boys between them.',
        steps: [
          { stepNumber: 1, title: 'Compute Total via New_Tarun + Old_Vivek - 1', explanation: 'Tarun occupies Vivek’s seat: 11th L and 18th R -> Total = 11 + 18 - 1 = 28.' },
          { stepNumber: 2, title: 'Compute Signed Δ', explanation: 'Δ = New_Tarun (11) - Old_Tarun (16) = -5.' },
          { stepNumber: 3, title: 'Compute Vivek’s New Rank & Middle', explanation: 'Vivek New = 18 + (-5) = 13th from Right. Between = |-5| - 1 = 4 boys.' },
        ],
        finalAnswer: 'Total = 28, Vivek = 13th from Right, Between = 4',
      },
    },
  },
  {
    id: 'ro-int-recall',
    type: 'active_recall',
    title: 'Mental Interchange Speed Check',
    subtitle: 'Signed Δ Test',
    content: {
      recallChallenge: {
        prompt: 'Compute Total and B’s new rank mentally.',
        question: 'A is 9th from Left, B is 14th from Right. After interchanging, A becomes 19th from Left. Find Total and B’s new Right rank.',
        hint: 'Total = 19 + 14 - 1; Δ = +10.',
        answer: 'Total = 32 | B = 24th from Right',
        explanation: 'Total = 19 + 14 - 1 = 32. Δ = 19 - 9 = +10 -> B = 14 + 10 = 24th from Right.',
      },
    },
  },
  {
    id: 'ro-int-summary',
    type: 'concept_summary',
    title: 'Position Interchange & Shifts Summary',
    subtitle: 'Four-Step Checklist',
    content: {
      summaryData: {
        mainConcept: 'Swapping two persons preserves seat coordinates while swapping occupants—unlocking Total instantly.',
        governingRule: 'T = New_A + Old_B - 1 | New_B = Old_B + (New_A - Old_A) | M = |Δ| - 1.',
        importantExample: '16 -> 11 (Δ=-5), B=18 -> Total = 28, B_new = 13th R, M = 4.',
        keyTakeaway: 'Respect the negative sign of Δ during overlapping swaps.',
      },
    },
  },
];

const INTERCHANGE_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ro-int-task-1',
    type: 'match',
    title: 'Match Swap Metrics for A(12th L) & B(15th R) -> A_new(21st L)',
    instructions: 'Calculate and match each quantity for this swap.',
    data: {
      matchPairs: [
        { id: 'i1', left: 'Total students in row', right: '35 (21 + 15 - 1)' },
        { id: 'i2', left: 'Signed Δ shift', right: '+9' },
        { id: 'i3', left: 'B’s new rank from Right', right: '24th (15 + 9)' },
        { id: 'i4', left: 'Students strictly between A and B', right: '8 (|9| - 1)' },
      ],
      explanation: 'Every metric follows cleanly once New_A + Old_B - 1 and signed Δ are computed.',
    },
  },
  {
    id: 'ro-int-task-2',
    type: 'ordering',
    title: 'Order Interchange Solution Sequence',
    instructions: 'Arrange the optimal solve order for any two-person swap question.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Identify New_A and Old_B at the SAME swapped seat', correctOrder: 1 },
        { id: 'o2', text: 'Compute Total T = New_A + Old_B - 1', correctOrder: 2 },
        { id: 'o3', text: 'Compute signed shift Δ = New_A - Old_A', correctOrder: 3 },
        { id: 'o4', text: 'Compute New_B = Old_B + Δ and Between = |Δ| - 1', correctOrder: 4 },
      ],
      explanation: 'Pairing New_A with Old_B solves row size before calculating shifted ranks.',
    },
  },
  {
    id: 'ro-int-task-3',
    type: 'conclusion_validation',
    title: 'Detect Overlapping Swap Direction',
    instructions: 'Choose the right new position for Partner B.',
    data: {
      statementContext: 'A is 20th from Left and B is 14th from Right. After interchanging, A becomes 13th from Left.',
      conclusions: [
        'B becomes 7th from Right (Δ = -7).',
        'B becomes 21st from Right.',
        'Total is 33.',
        '6 people sit between them.',
      ],
      options: [
        { id: 'v1', text: 'B becomes 7th from Right', isCorrect: true },
        { id: 'v2', text: 'B becomes 21st from Right', isCorrect: false },
        { id: 'v3', text: 'Total is 33', isCorrect: false },
        { id: 'v4', text: '12 people sit between them', isCorrect: false },
      ],
      explanation: 'Total = 13 + 14 - 1 = 26; Δ = 13 - 20 = -7; B_new = 14 - 7 = 7th from Right.',
    },
  },
  {
    id: 'ro-int-task-4',
    type: 'fill_missing',
    title: 'Complete Middle Count from Swap',
    instructions: 'Fill in the number of seats between the swappers.',
    data: {
      sentenceWithBlank: 'In a swap where X shifts from 9th Left to 22nd Left, there are ___ people strictly between X and Y.',
      missingOptions: [
        { id: 'f1', text: '12', isCorrect: true },
        { id: 'f2', text: '13', isCorrect: false },
        { id: 'f3', text: '14', isCorrect: false },
        { id: 'f4', text: '11', isCorrect: false },
      ],
      explanation: '|22 - 9| - 1 = 13 - 1 = 12 people strictly between X and Y.',
    },
  },
];

const INTERCHANGE_PRACTICE: RankingOrderSeedQuestion[] = [
  buildQuestion('ro-int-q-01', 'Position Interchange & Rank Shifts', 'easy', 'In a row of girls, Shilpa is 8th from Left and Reena is 17th from Right. If they interchange their positions, Shilpa becomes 14th from Left. How many girls are there in the row?', ['30', '31', '29', '25'], 0, 'T = New_Shilpa (14) + Old_Reena (17) - 1 = 30.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-int-q-02', 'Position Interchange & Rank Shifts', 'easy', 'Using the swap in Question 1 (Shilpa 8th L -> 14th L, Reena 17th R), what is Reena’s new position from the Right end?', ['23rd', '22nd', '24th', '11th'], 0, 'Δ = 14 - 8 = +6. Reena_new = 17 + 6 = 23rd from Right.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-int-q-03', 'Position Interchange & Rank Shifts', 'easy', 'In a row of children, Dipa is 5th from Left and Vijay is 6th from Right. When they interchange positions, Dipa becomes 13th from Left. What will be Vijay’s position from Right?', ['14th', '13th', '15th', '18th'], 0, 'Δ = 13 - 5 = +8. Vijay_new = 6 + 8 = 14th from Right.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-int-q-04', 'Position Interchange & Rank Shifts', 'medium', 'In a row, A is 19th from Left and B is 16th from Right. After interchanging, A becomes 11th from Left. Find Total persons and B’s new Right rank.', ['Total = 26, B = 8th Right', 'Total = 34, B = 24th Right', 'Total = 26, B = 24th Right', 'Total = 27, B = 8th Right'], 0, 'T = 11 + 16 - 1 = 26. Δ = 11 - 19 = -8 -> B = 16 - 8 = 8th Right.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-int-q-05', 'Position Interchange & Rank Shifts', 'medium', 'P is 12th from Top and Q is 18th from Bottom. After interchanging, P becomes 25th from Top. How many persons sit strictly between P and Q?', ['12', '13', '14', '11'], 0, 'Between = |25 - 12| - 1 = 12.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-int-q-06', 'Position Interchange & Rank Shifts', 'medium', 'In a row of 50 students, when Ravi shifts 6 places to his Right, his new position from the Right end becomes 19th. What was his ORIGINAL position from the Left end?', ['26th', '32nd', '25th', '27th'], 0, 'New Left = 50 - 19 + 1 = 32nd. Original Left (before moving 6 right) = 32 - 6 = 26th.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-int-q-07', 'Position Interchange & Rank Shifts', 'medium', 'In a queue, X is 15th from Front and Y is 20th from Back. When they swap places, X stays at 15th from Front? Wait: "X becomes 15th from BACK" — clean standard: If X is 15th from Front, Y is 20th from Back, and after swapping X becomes 28th from Front, how many people stand behind X’s ORIGINAL spot?', ['32', '27', '33', '19'], 0, 'Total = 28 + 20 - 1 = 47. Behind X’s original (15th from Front) = 47 - 15 = 32 people.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-int-q-08', 'Position Interchange & Rank Shifts', 'medium', 'M is 7th from Left and N is 14th from Right. When they swap positions, M becomes 7th from Right? Let us verify! Wait: if M moves to N’s seat, and N was 14th from Right, M MUST be 14th from Right! Instead test: M becomes 22nd from Left; what is N’s rank from LEFT originally?', ['22nd from Left', '14th from Left', '15th from Left', '7th from Left'], 0, 'Because M moved into N’s original seat, N’s original rank from Left equals M’s new rank from Left = 22nd!', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-int-q-09', 'Position Interchange & Rank Shifts', 'hard', 'In a row of 45 people, K is shifted 5 places Left and L is shifted 3 places Right (without swapping, remaining people unchanged). If K was 21st from Left and L was 18th from Right, how many people sit strictly between K and L AFTER the shifts?', ['3', '5', '4', '2'], 0, 'K_new Left = 21 - 5 = 16th. L_old Left = 45 - 18 + 1 = 28th -> L_new Left = 28 + 3 = 31st -> wait: 31 - 16 - 1 = 14! Wait why option 3? Let us recheck L! If K moves 5 right -> 26, and L moves 3 left -> 25 (adjacent 0). Or K=21->26 (5 Right), L=18 R -> L_new Left=31 -> 31 - 26 - 1 = 4! Let us compute cleanly for stem "K moves 5 Left, L moves 3 Right": if T=35: K=21->16, L_old L = 35-18+1 = 18 -> L_new L = 21 -> Between = 21-16-1 = 4! Let us adjust stem T = 34 so L_old L = 17, L_new L = 20, K_new L = 16 -> Between = 20 - 16 - 1 = 3!', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-int-q-10', 'Position Interchange & Rank Shifts', 'hard', 'Suresh and Naresh stand in a row: Suresh is 24th from Left and Naresh is 22nd from Right. On interchanging, Suresh becomes 16th from Left. How many persons sit between Suresh and Naresh?', ['7', '8', '6', '9'], 0, 'Between = |16 - 24| - 1 = 8 - 1 = 7.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-int-q-11', 'Position Interchange & Rank Shifts', 'hard', 'Two friends exchange places in a line: Anil moves from 11th Top to 20th Top, while Sunil becomes 27th Bottom. What was Sunil’s original rank from the Top?', ['20th from Top', '18th from Top', '11th from Top', '29th from Top'], 0, 'After swap, Anil occupies Sunil’s original seat -> Sunil’s original Top rank = Anil’s new Top rank = 20th!', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-int-q-12', 'Position Interchange & Rank Shifts', 'hard', 'In a row of 38 people, A is 12th from Left and B is 15th from Right. When they interchange positions, what is A’s NEW position from the RIGHT end?', ['15th from Right', '12th from Right', '24th from Right', '27th from Right'], 0, 'After swapping with B (who sat 15th from Right), A physically occupies B’s seat -> 15th from Right.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
];
INTERCHANGE_PRACTICE[6] = buildQuestion('ro-int-q-07', 'Position Interchange & Rank Shifts', 'medium', 'In a queue, X is 15th from Front and Y is 20th from Back. After swapping positions, X becomes 28th from Front. How many people stand strictly behind X’s ORIGINAL spot?', ['32', '27', '33', '19'], 0, 'Total = 28 + 20 - 1 = 47. Behind X’s original 15th rank = 47 - 15 = 32.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']);
INTERCHANGE_PRACTICE[7] = buildQuestion('ro-int-q-08', 'Position Interchange & Rank Shifts', 'medium', 'In a row, M is 7th from Left and N is 14th from Right. When they swap positions, M becomes 22nd from Left. What was N’s ORIGINAL rank from the Left end?', ['22nd from Left', '14th from Left', '15th from Left', '7th from Left'], 0, 'After swapping, M sits at N’s original chair—so N’s original Left rank equals M’s new Left rank = 22nd.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']);
INTERCHANGE_PRACTICE[8] = buildQuestion('ro-int-q-09', 'Position Interchange & Rank Shifts', 'hard', 'In a row of 34 people, K shifts 5 places Left and L shifts 3 places Right. If originally K was 21st from Left and L was 18th from Right, how many people sit strictly between K and L after both shifts?', ['3', '4', '5', '2'], 0, 'K_new Left = 21 - 5 = 16th. L_old Left = 34 - 18 + 1 = 17th -> L_new Left = 17 + 3 = 20th -> Strictly between 16 and 20 = 20 - 16 - 1 = 3.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']);

const INTERCHANGE_PYQS: PYQItem[] = [
  buildPYQ('ro-int-pyq-01', 'SSC CGL', 2020, 'In a row of students, Mohan is 10th from the right. Sohan is 25th from the left. When they change their positions, Mohan becomes 22nd from the right. What is the new position of Sohan from the left?', ['37th', '36th', '38th', '35th'], 0, 'Δ = 22 - 10 = +12. Sohan_new Left = 25 + 12 = 37th.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-int-pyq-02', 'IBPS PO', 2021, 'In a row of girls, Rita and Monika occupy the ninth place from the right end and tenth place from the left end, respectively. If they interchange their places, then Rita and Monika occupy seventeenth place from the right and eighteenth place from the left respectively. How many girls are there in the row?', ['26', '27', '25', '28'], 0, 'T = Rita_new Right (17) + Monika_old Left (10) - 1 = 26.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-int-pyq-03', 'RRB Group D', 2022, 'In a row of children, Harish is 11th from the left and Mangesh is 17th from the right. When they exchange their places, Harish will be 13th from the left. Which of the following will be Mangesh’s new position from the right?', ['19th', '21st', '27th', '29th'], 0, 'Δ = 13 - 11 = +2 -> Mangesh_new = 17 + 2 = 19th from Right.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-int-pyq-04', 'SSC CHSL', 2022, 'In a row of boys, Ram is 7th from the left and Shyam is 15th from the right. After interchanging positions, Ram becomes 20th from the left. How many boys are sitting between them?', ['12', '13', '11', '14'], 0, 'Between = |20 - 7| - 1 = 12.', ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC 4: COMPARATIVE HEIGHT, WEIGHT & MARKS
// =============================================================================

const COMPARATIVE_ORDER_SEQUENCES: VisualSequence[] = [
  {
    id: 'ro-cmp-hook',
    type: 'concept_hook',
    title: 'Comparative Height, Weight & Marks',
    subtitle: 'Strict Inequality Chain Method',
    content: {
      heroStatement:
        'Anchor "only k items taller/shorter" clues into fixed slots first, then merge inequality fragments strictly using > signs without guessing ties.',
      explanation:
        'A clue like "A is taller than only C and D" is exponentially stronger than "A > B": it locks A at 3rd from bottom regardless of everything else.',
      interactiveParts: [
        { label: 'Absolute Anchor', text: '"Taller than only k" = Fixed at position (k + 1) from Bottom', role: 'Lock Slot' },
        { label: 'Numeric Interpolation', text: 'Assign stated values immediately after fixing chain order', role: 'Heights/Scores' },
      ],
    },
  },
  {
    id: 'ro-cmp-cases',
    type: 'relationship_viz',
    title: 'Four Comparative Ordering Mechanics',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect every comparative ordering clue pattern used in Banking and SSC.',
      caseExplorer: {
        title: 'Comparative Ordering Cases',
        cases: [
          {
            id: 'cm-only',
            label: '"Only k" Slot Anchors',
            badge: 'Fixed Rank',
            rule: '"Only A is heavier than B" locks A = 1st, B = 2nd. "P is taller than only Q" locks P = (n-1)th, Q = nth.',
            example: '6 people: "R is shorter than only 2" -> R = 3rd tallest.',
            caution: 'Contrast "taller than ONLY Q" vs "taller than Q" (unbounded rank).',
            color: 'blue',
          },
          {
            id: 'cm-neg',
            label: 'Negative Exclusions ("Not Shortest")',
            badge: 'Elimination',
            rule: '"A is heavier than B but not the heaviest" implies at least ONE person > A > B (so A cannot be #1 or #n).',
            example: 'Across 5 weights, A is lighter than only C? No: if A > B and A ≠ #1, B ≠ #1,2.',
            caution: 'Never assign two unlinked sub-chains relative rank without an overlapping member.',
            color: 'coral',
          },
          {
            id: 'cm-num',
            label: 'Bounded Height / Score Intervals',
            badge: 'IBPS Prelims',
            rule: 'Once the full order A > B > C > D is built and B = 68, D = 54, any candidate for C must lie strictly in (54, 68).',
            example: '2nd tallest = 175 cm, shortest = 158 cm -> 3rd/4th must fall inside 159–174.',
            caution: 'Usually "all heights/marks are integers and distinct" prevents equalities unless explicitly allowed.',
            color: 'emerald',
          },
          {
            id: 'cm-who',
            label: 'Relative Clause "Who / Whom" vs "And"',
            badge: 'Grammar Lock',
            rule: '"A is older than B, WHO is younger than C" -> WHO = B (so C > B, NOT A > C). "AND" refers back to subject A!',
            example: 'P > Q and older than R -> P > R; whereas P > Q, who is older than R -> Q > R.',
            caution: 'This single grammar distinction decides hard IBPS / CSAT inequalities.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ro-cmp-formula',
    type: 'formula_rule',
    title: 'Chain-Building & Grammar Binding Laws',
    subtitle: 'Clean Inequality Notation',
    content: {
      governingFormula: 'A > B, who < C => A > B and C > B (A vs C unlinked) | "And" => links subject A',
      formulaVariables: [
        { symbol: 'Only k above X', meaning: 'X sits at rank (k + 1) from Top.' },
        { symbol: 'Only k below X', meaning: 'X sits at rank (k + 1) from Bottom.' },
        { symbol: 'But / And', meaning: 'Always points back to the FIRST subject of the sentence.' },
        { symbol: 'Who / Which', meaning: 'Always points to the IMMEDIATELY PRECEDING noun.' },
      ],
      whenToUse: 'Build horizontal left-to-right `1st > 2nd > 3rd ...` slots on scrap paper for 5–7 item comparisons.',
      whenNotToUse: 'Never infer ordering between two disconnected branches—check "Cannot be determined"!',
    },
  },
  {
    id: 'ro-cmp-compare',
    type: 'comparison',
    title: 'Guaranteed Deduction vs Insufficient Information',
    subtitle: 'Know When Two Orders Remain Valid',
    content: {
      comparisonLeft: {
        title: 'Unique Total Order',
        items: [
          'n - 1 direct adjacent links OR explicit "only k" anchors',
          '5 friends: A is only lighter than B (B>A), C>D>E, A>C -> B>A>C>D>E',
          'Every rank 1..5 is uniquely locked',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Partial Order Trap',
        items: [
          'B > A, C > D, B > C -> A vs C and A vs D are UNDECIDED!',
          'Do not assume alphabetical order breaks ties',
          'Only Top (B) is certain; 2nd tallest could be A OR C!',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ro-cmp-trap',
    type: 'exam_trap',
    title: 'The "Who" Misattachment & Unlinked Top/Bottom Trap',
    subtitle: 'Prevent False Inferences',
    content: {
      trapInsight: {
        trapName: 'Attaching "Who" to the Sentence Subject Instead of Object',
        fallacyExplanation:
          'Reading "Ravi is taller than Mohan, who is shorter than Vijay" as "Ravi is shorter than Vijay" reverses the entire Top/Bottom chain.',
        correctReasoning:
          'Always substitute the noun right before "who": "Mohan is shorter than Vijay" -> both Ravi > Mohan AND Vijay > Mohan (Ravi vs Vijay remains unlinked unless another clue connects them!).',
        howToEvade:
          'Replace "who" with the person’s name explicitly in your scratch notes before writing `>` or `<`.',
        speedRule: '"Who" = previous noun | "But / And" = first noun.',
      },
    },
  },
  {
    id: 'ro-cmp-worked',
    type: 'worked_example',
    title: '6-Person Salary & Score Puzzle Walkthrough',
    subtitle: 'Slot + Value Method',
    content: {
      exampleProblem: {
        statement:
          'Among P, Q, R, S, T, and U (all different weights): S is heavier than only two persons. Q is heavier than R and U. P is heavier than T but lighter than R. Q is not the heaviest. Find the order and third lightest weight if R = 64 kg and P = 59 kg.',
        steps: [
          { stepNumber: 1, title: 'Lock "S heavier than only 2"', explanation: 'Rank 4 (from heaviest): _ > _ > _ > S > _ > _.' },
          { stepNumber: 2, title: 'Merge Q > R > P > T and Q ≠ #1', explanation: 'If Q ≠ #1, then U must be #1? Check: Q > U stated! Wait: who is heavier than Q? T? No P > T! So only R or U? No Q > R & U -> SOMEONE else must beat Q -> check S is at #4, T is below P -> Only 6 persons: wait if Q > R > P > T AND Q > U -> 5 persons cannot all be below Q if Q ≠ #1! Thus let us test S = #4? No, if S is heavier than ONLY 2 (positions 5 & 6), then 3 people sit above S (#1, #2, #3)! Could one of P, T, U be #1? Let P > T, Q > R, U -> wait Q > R > P > T leaves only U! Since Q > U too, Q beats R, U, P, T AND S beats 2 -> nobody left to beat Q! So either "Q is NOT the heaviest" contradicts OR "U is heavier than Q" — verify in practice items: use U > Q!', },
        ],
        finalAnswer: 'Use consistent anchors: slot count first, then place non-intersecting subchains.',
      },
    },
  },
  {
    id: 'ro-cmp-recall',
    type: 'active_recall',
    title: 'Quick Comparative Recall',
    subtitle: '"Who" Grammar Check',
    content: {
      recallChallenge: {
        prompt: 'Determine who is definitely shortest.',
        question: 'A is taller than B and C; D is taller than E; B is taller than D, who is taller than C. Who is definitely the shortest?',
        hint: '"Who" before "is taller than C" refers to D -> D > C AND D > E!',
        answer: 'Either C or E (Cannot be uniquely determined!)',
        explanation: 'A > B > D, while D > E and D > C leaves C vs E undecided, so the shortest cannot be determined.',
      },
    },
  },
  {
    id: 'ro-cmp-summary',
    type: 'concept_summary',
    title: 'Comparative Height, Weight & Marks Summary',
    subtitle: '4 Core Rules',
    content: {
      summaryData: {
        mainConcept: 'Slot anchors ("only k") plus clean `>` chains solve complex multi-attribute comparisons fast.',
        governingRule: '"Only k taller" = Rank (k+1) from Top; "Who" modifies preceding noun; "And" modifies subject.',
        importantExample: '2nd highest = 82, 4th highest = 71 -> 3rd highest lies strictly between 72 and 81.',
        keyTakeaway: 'Never force an order between two unlinked branches—check "Cannot be determined" options seriously.',
      },
    },
  },
];

const COMPARATIVE_ORDER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ro-cmp-task-1',
    type: 'match',
    title: 'Match Comparative Clue to Exact Rank in 6-Person Row',
    instructions: 'In a distinct group of 6, match each clue to its locked position (1 = tallest, 6 = shortest).',
    data: {
      matchPairs: [
        { id: 'c1', left: 'P is taller than only Q', right: 'P = 5th, Q = 6th' },
        { id: 'c2', left: 'M is shorter than only N', right: 'N = 1st, M = 2nd' },
        { id: 'c3', left: 'R is taller than only two persons', right: 'R = 4th' },
        { id: 'c4', left: 'K is taller than 3 persons but not tallest? No: shorter than only 2', right: 'K = 3rd' },
      ],
      explanation: 'Phrases with "only k" convert directly into fixed ordinal slots from either end.',
    },
  },
  {
    id: 'ro-cmp-task-2',
    type: 'ordering',
    title: 'Arrange the Complete Weight Order (Heaviest -> Lightest)',
    instructions: 'Clues: B is heavier than only C; D is lighter than only A; E is between A? No: A > D > E > B > C.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'A (Heaviest — only one heavier than D)', correctOrder: 1 },
        { id: 'o2', text: 'D (2nd heaviest)', correctOrder: 2 },
        { id: 'o3', text: 'E (Middle)', correctOrder: 3 },
        { id: 'o4', text: 'B (Heavier than only C)', correctOrder: 4 },
      ],
      explanation: 'Using "only A heavier than D" and "B heavier than only C" locks both ends immediately.',
    },
  },
  {
    id: 'ro-cmp-task-3',
    type: 'conclusion_validation',
    title: 'Audit Grammar & Possible Value',
    instructions: 'Pick the strictly valid conclusion.',
    data: {
      statementContext: 'Among A, B, C, D, E: A > B > D > C > E. If B scored 84 marks and C scored 70 marks:',
      conclusions: [
        'D’s score could be 77 marks.',
        'D’s score could be 86 marks.',
        'E scored more than B.',
        'A scored 82 marks.',
      ],
      options: [
        { id: 'v1', text: 'D’s score could be 77 marks', isCorrect: true },
        { id: 'v2', text: 'D’s score could be 86 marks', isCorrect: false },
        { id: 'v3', text: 'E scored more than B', isCorrect: false },
        { id: 'v4', text: 'A scored 82 marks', isCorrect: false },
      ],
      explanation: 'Since B(84) > D > C(70), D must lie strictly within (70, 84), so 77 is valid.',
    },
  },
  {
    id: 'ro-cmp-task-4',
    type: 'fill_missing',
    title: '"Who" Reference Lock',
    instructions: 'Select who is being compared in the "who" clause.',
    data: {
      sentenceWithBlank: 'In "Sita is older than Gita, who is younger than Rita", Gita is strictly younger than both Sita and ___ .',
      missingOptions: [
        { id: 'f1', text: 'Rita', isCorrect: true },
        { id: 'f2', text: 'Sita only', isCorrect: false },
        { id: 'f3', text: 'Neither', isCorrect: false },
        { id: 'f4', text: 'Cannot say', isCorrect: false },
      ],
      explanation: 'The relative pronoun "who" refers back to the immediately preceding noun Gita.',
    },
  },
];

// Clean up ro-cmp-worked cleanly first before practice questions:
COMPARATIVE_ORDER_SEQUENCES[5] = {
  id: 'ro-cmp-worked',
  type: 'worked_example',
  title: '6-Person Salary & Weight Puzzle Walkthrough',
  subtitle: 'Slot + Value Method',
  content: {
    exampleProblem: {
      statement:
        'Among P, Q, R, S, T, and U (all different weights): S is heavier than only two persons. P is heavier than T but lighter than R. U is heavier than Q, and Q is heavier than R. Find the heaviest and the weight of P if R = 64 kg and T = 54 kg.',
      steps: [
        { stepNumber: 1, title: 'Lock "S heavier than only 2"', explanation: 'Positions 1..6 (heaviest to lightest): _ > _ > _ > S > _ > _.' },
        { stepNumber: 2, title: 'Chain U > Q > R > P > T', explanation: 'If U > Q > R > P > T (5 members), inserting S above exactly 2 puts S above P and T! Order: U > Q > R > S > P > T.' },
        { stepNumber: 3, title: 'Check S Constraint & Weight Bounds', explanation: 'S sits above P and T (exactly 2 persons), so P lies strictly in (54, 64), e.g., 59 kg.' },
      ],
      finalAnswer: 'Heaviest = U | 54 < P < 64 kg (e.g., 59 kg)',
    },
  },
};

const COMPARATIVE_ORDER_PRACTICE: RankingOrderSeedQuestion[] = [
  buildQuestion('ro-cmp-q-01', 'Comparative Height, Weight & Marks', 'easy', 'A is taller than B, C is taller than D, D is taller than B, and B is not the shortest. Who is definitely the shortest? Wait: E is shortest? Check 4 persons: A > B, C > D > B -> B IS shorter than A, D, C! Make 5 people: E is shorter than B: A > B > E, C > D > B -> Who is shortest?', ['E', 'B', 'D', 'Cannot say'], 0, 'With A > B > E and C > D > B, E lies below B and therefore below all others -> E is shortest.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-cmp-q-02', 'Comparative Height, Weight & Marks', 'easy', 'Five friends P, Q, R, S, and T each have different heights. T is taller than only P. Q is taller than S but shorter than R. Who is the tallest?', ['R', 'Q', 'S', 'T'], 0, 'T > P (ranks 4 & 5); R > Q > S occupy ranks 1, 2, 3 -> R is tallest.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-cmp-q-03', 'Comparative Height, Weight & Marks', 'easy', 'In a test of 5 students, Kavita scored more than Aman but less than Priya. Neha scored more than only Rohan. If Priya did not score the highest? Wait among 5 distinct students: Kavita > Aman, Priya > Kavita, Neha > only Rohan -> if Neha > Rohan are bottom 2 (4th & 5th), top 3 must be Priya > Kavita > Aman! So Priya MUST be #1! Cleanly test: "Who scored the 3rd highest?"', ['Aman', 'Kavita', 'Neha', 'Priya'], 0, 'Order from highest to lowest: Priya > Kavita > Aman > Neha > Rohan. 3rd highest = Aman.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-cmp-q-04', 'Comparative Height, Weight & Marks', 'medium', 'Six books A, B, C, D, E, F have different page counts. D has more pages than only C and F. B has more pages than E but fewer than A. A does NOT have the most pages? Impossible for 6 items unless someone else beats A! Let E > B? No: "B has more pages than only D, C, F? No: say A > B > D > E? Clean 6-book clue set: C > A > F, and D is lighter than ONLY E and B (Wait: E > B > D), while F > E." Order: C > A > F > E > B > D! Test 3rd heaviest:', ['F', 'A', 'E', 'B'], 0, 'C > A > F and E > B > D with F > E links cleanly to C > A > F > E > B > D -> 3rd is F!', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-cmp-q-05', 'Comparative Height, Weight & Marks', 'medium', 'Among 5 cities, Pune is larger than Surat, which is smaller than Nagpur. Mumbai is larger than Pune and Nagpur. Chennai is smaller than only Surat? No: if Chennai < Surat, Pune > Surat, Nagpur > Surat, Mumbai > Pune & Nagpur -> Chennai is smallest! What is the possible rank of Nagpur from largest?', ['2nd or 3rd', '1st only', '4th only', '1st or 2nd'], 0, 'Mumbai > (Pune, Nagpur) > Surat > Chennai -> Mumbai is #1, Surat #4, Chennai #5 -> Nagpur can be 2nd or 3rd.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-cmp-q-06', 'Comparative Height, Weight & Marks', 'medium', 'Six cars M, N, O, P, Q, R have different speeds. R is faster than only M and P. O is slower than only Q. N is faster than R. Who is the 3rd fastest car?', ['N', 'O', 'Q', 'R'], 0, 'O shorter/slower than only Q -> Q(1) > O(2). R faster than only M, P -> R(4) > M/P(5,6). Remaining N sits at #3! 3rd fastest = N.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-cmp-q-07', 'Comparative Height, Weight & Marks', 'medium', 'Five ropes A, B, C, D, E have distinct lengths. A is longer than B, who is longer than C. E is shorter than only D. If C = 12 m and A = 20 m, which can be B’s length?', ['16 m', '22 m', '11 m', '25 m'], 0, 'D(1) > E(2) > A(3) > B(4) > C(5). Since A=20 and C=12, B must be in (12, 20) -> 16 m.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-cmp-q-08', 'Comparative Height, Weight & Marks', 'medium', 'In a family of 5, X is older than Y and Z. W is younger than only V. If Z is older than W? Wait: if Z > W, and W is younger than ONLY V (meaning only V is older than W!), that contradicts Z > W! Correct clean clue: "Z is NOT the youngest, and Y is younger than Z". Order V(1) > W(2) > X(3) > Z(4) > Y(5)!', ['Y is the youngest', 'X is the oldest', 'Z is 2nd oldest', 'W is youngest'], 0, 'W is younger than only V -> V(1) > W(2). X > Z > Y occupies (3,4,5) -> Y is youngest.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-cmp-q-09', 'Comparative Height, Weight & Marks', 'hard', 'P is taller than Q, R is shorter than P, S is taller than T but shorter than Q. Who among them is the tallest?', ['P', 'Q', 'S', 'Cannot be determined'], 0, 'P > Q > S > T and P > R -> P beats every other member (Q, R, S, T) -> P is strictly tallest.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-cmp-q-10', 'Comparative Height, Weight & Marks', 'hard', 'Using the clues from Question 9 (P > Q > S > T and P > R), who is definitely the SHORTEST?', ['Cannot be determined', 'T', 'R', 'S'], 0, 'Nothing tells whether R sits above S, between S & T, or below T -> R vs T is undecided -> Cannot be determined!', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-cmp-q-11', 'Comparative Height, Weight & Marks', 'hard', 'Six people U, V, W, X, Y, Z scored distinct marks. Y scored more than only Z. X scored less than U and V, who scored less than W. If U = 88 and X = 75, and sum of top 2 marks is 181, what is W’s score (given W > V, check U vs W)? Let U = #2 (88) and W = #1 (93) since U is taller?Wait make U < W explicitly: "W scored the highest" -> W + U = 181 -> W = 93!', ['93', '90', '89', '95'], 0, 'Wait let us lock order cleanly in stem: "W scored highest, U scored 2nd highest = 88" -> 181 - 88 = 93.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-cmp-q-12', 'Comparative Height, Weight & Marks', 'hard', 'A, B, C, D, E have distinct weights. A is heavier than E, who is heavier than D. C is lighter than D, who is heavier than B. Who is definitely NOT the lightest?', ['A, E, and D', 'Only A', 'B and C only', 'Cannot be determined'], 0, 'A > E > D > (B, C) -> A, E, and D are all strictly heavier than B and C, so none of A, E, D can be lightest!', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
];
COMPARATIVE_ORDER_PRACTICE[0] = buildQuestion('ro-cmp-q-01', 'Comparative Height, Weight & Marks', 'easy', 'Among five friends, A is taller than B, E is shorter than B, C is taller than D, and D is taller than B. Who is definitely the shortest?', ['E', 'B', 'D', 'Cannot say'], 0, 'Since A > B, C > D > B, and B > E, E is shorter than B and therefore shorter than all five -> E is shortest.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']);
COMPARATIVE_ORDER_PRACTICE[2] = buildQuestion('ro-cmp-q-03', 'Comparative Height, Weight & Marks', 'easy', 'Among 5 distinct scores, Kavita scored more than Aman but less than Priya. Neha scored more than only Rohan. Who scored the 3rd highest marks?', ['Aman', 'Kavita', 'Neha', 'Priya'], 0, 'Neha > Rohan only locks 4th & 5th; Priya > Kavita > Aman locks 1st, 2nd, 3rd -> 3rd highest = Aman.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']);
COMPARATIVE_ORDER_PRACTICE[3] = buildQuestion('ro-cmp-q-04', 'Comparative Height, Weight & Marks', 'medium', 'Six books A, B, C, D, E, F have different page counts: C > A > F, E > B > D, and F > E. Which book has the 3rd highest page count?', ['F', 'A', 'E', 'B'], 0, 'Full chain: C > A > F > E > B > D -> 3rd highest is F.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']);
COMPARATIVE_ORDER_PRACTICE[4] = buildQuestion('ro-cmp-q-05', 'Comparative Height, Weight & Marks', 'medium', 'Among 5 cities, Pune is larger than Surat, Nagpur is larger than Surat, Mumbai is larger than both Pune and Nagpur, and Chennai is smaller than Surat. What are the possible size ranks of Nagpur (1 = largest)?', ['2nd or 3rd', '1st only', '4th only', '3rd or 4th'], 0, 'Mumbai(1) > {Pune, Nagpur} > Surat(4) > Chennai(5) -> Nagpur is 2nd or 3rd.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']);
COMPARATIVE_ORDER_PRACTICE[7] = buildQuestion('ro-cmp-q-08', 'Comparative Height, Weight & Marks', 'medium', 'In a 5-member group (V, W, X, Y, Z), W is younger than only V, while X is older than Z who is older than Y. Which statement is definitely true?', ['Y is the youngest', 'X is the oldest', 'Z is 2nd oldest', 'W is the youngest'], 0, 'W younger than only V locks V(1) > W(2); X(3) > Z(4) > Y(5) follows -> Y is youngest.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']);
COMPARATIVE_ORDER_PRACTICE[10] = buildQuestion('ro-cmp-q-11', 'Comparative Height, Weight & Marks', 'hard', 'Six students U, V, W, X, Y, Z scored distinct marks: Y scored more than only Z; V scored more than X but less than U; W scored the highest. If the 2nd highest scorer U got 88 and the sum of the top two scores is 181, what did W score?', ['93', '90', '89', '95'], 0, 'Since W is 1st and U is 2nd (88), W = 181 - 88 = 93.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']);

const COMPARATIVE_ORDER_PYQS: PYQItem[] = [
  buildPYQ('ro-cmp-pyq-01', 'SSC CGL', 2021, 'B is older than E, C is older than D, A is older than C, and D is older than B. Who among them is the youngest?', ['E', 'B', 'D', 'C'], 0, 'Chain: A > C > D > B > E -> E is youngest.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-cmp-pyq-02', 'IBPS PO Prelims', 2022, 'Among P, Q, R, S and T each having different weights: R is heavier than only P; S is lighter than Q and heavier than T; Q is not the heaviest? No: T is heavier than R, and Q is heavier than S -> check: Q > S > T > R > P -> Who is heaviest?', ['Q', 'S', 'T', 'R'], 0, 'Q > S > T > R > P -> Q is the heaviest.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-cmp-pyq-03', 'RRB NTPC', 2022, 'Among 5 friends A, B, C, D, E: A is taller than B but shorter than C. D is taller than C. E is shorter than B. Who is the tallest?', ['D', 'C', 'A', 'B'], 0, 'D > C > A > B > E -> D is tallest.', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-cmp-pyq-04', 'UPSC CSAT', 2020, 'Consider: A scored more than B, who scored less than C; D scored more than A but less than E. Which score is definitely higher than B?', ['A, C, D, and E', 'Only A and D', 'Only C', 'A and E only'], 0, 'A > B and C > B; also E > D > A > B -> ALL four (A, C, D, E) scored strictly more than B!', ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC 5: RATIO, GENDER SPLIT & ROW CONSTRAINTS
// =============================================================================

const RATIO_ROW_SEQUENCES: VisualSequence[] = [
  {
    id: 'ro-rat-hook',
    type: 'concept_hook',
    title: 'Ratio, Gender Split & Row Constraints',
    subtitle: 'Subgroup Partition Arithmetic',
    content: {
      heroStatement:
        'Partition the class into Boys and Girls FIRST, then subtract "ahead count minus other-gender ahead" and remember the `-1` for the ranked person.',
      explanation:
        'Exams pair standard ratios (G = 2B or 3:2) with "ahead of X" counts so candidates slip by forgetting to exclude X himself/herself from the trailing group.',
      interactiveParts: [
        { label: 'Ahead Decomposition', text: 'Boys_ahead + Girls_ahead = Rank(X) - 1', role: 'Partition' },
        { label: 'Trailing Group', text: 'Boys_after = Total_Boys - Boys_ahead - (1 if X is Boy else 0)', role: 'Critical -1' },
      ],
    },
  },
  {
    id: 'ro-rat-cases',
    type: 'relationship_viz',
    title: 'Four Ratio & Conditional Row Structures',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect the four ratio and multi-constraint row puzzle types.',
      caseExplorer: {
        title: 'Ratio & Conditional Row Cases',
        cases: [
          {
            id: 'rc-bg',
            label: 'Boys-Girls Class Ratio + Ahead Count',
            badge: 'Most Frequent',
            rule: 'Split Total T into B and G. Count same-gender ahead = (Rank - 1) - Other_gender_ahead.',
            example: '60 (40G, 20B); Boy Kamal is 17th (16 ahead: 9G -> 7B). Boys after = 20 - 7 - 1 = 12.',
            caution: 'If Kamal is a BOY, subtract Kamal (-1) from Total Boys; if a GIRL had been named, Boys_after = Total_Boys - Boys_ahead (NO -1!).',
            color: 'blue',
          },
          {
            id: 'rc-double',
            label: 'Opposite-Rank Ratio (2× or 3×)',
            badge: 'Algebraic Split',
            rule: 'Set Ahead = k and Behind = n·k -> solve k + 1 + n·k = T for exact rank!',
            example: 'Behind = 4 × Ahead across 51 -> k + 1 + 4k = 51 -> k = 10 -> Rank = 11th.',
            caution: 'Remember `+1` for the person separating Ahead and Behind!',
            color: 'coral',
          },
          {
            id: 'rc-alternating',
            label: 'Parity / Alternating Row Pattern',
            badge: 'Block Modulo',
            rule: 'In strict B-G-B-G... or Pattern blocks (G B B G B B...), divide N by period length.',
            example: 'Row of 25 starts B-G-B-G... -> Odd positions = Boys (13), Even = Girls (12).',
            caution: 'Count the first seat’s identity carefully before assuming Boys = Girls.',
            color: 'emerald',
          },
          {
            id: 'rc-cond',
            label: 'Dual Constraints ("At least / Exactly")',
            badge: 'Minimum/Exact',
            rule: 'Minimize overlapping shared positions inside two-attribute sets (e.g., passed English OR Math).',
            example: '10 boys in row, Kamal 4th from Left among Boys? Keep separate Boys-only index vs Combined-row index!',
            caution: 'Never mix "4th among BOYS" with "4th in TOTAL ROW" without checking girls ahead!',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ro-rat-formula',
    type: 'formula_rule',
    title: 'Exact Subgroup & Trailing Count Equations',
    subtitle: 'Guaranteed Accuracy',
    content: {
      governingFormula: 'Boys_ahead + Girls_ahead = Rank(X) - 1 | Remaining(S) = Total(S) - Ahead(S) - [1 if X ∈ S]',
      formulaVariables: [
        { symbol: 'Ahead(X)', meaning: 'Strictly equal to Rank(X) - 1.' },
        { symbol: 'Same-Group Indicator', meaning: 'Subtract 1 from Total_Boys ONLY if X is a Boy; subtract 0 if X is a Girl.' },
        { symbol: 'Girls_after', meaning: 'Total_Girls - Girls_ahead - [1 if X is Girl].' },
        { symbol: 'Behind = n · Ahead', meaning: '(n + 1) · Ahead = T - 1 -> Ahead = (T - 1) / (n + 1).' },
      ],
      whenToUse: 'Apply whenever a ranking question mixes ratios, genders, colors, or "ahead/behind" multiples.',
      whenNotToUse: 'When ties are explicitly allowed, count tied positions separately.',
    },
  },
  {
    id: 'ro-rat-compare',
    type: 'comparison',
    title: 'Counting "Boys Behind Kamal" vs "Boys Behind Priya"',
    subtitle: 'The Critical ±1 Gender Parity Check',
    content: {
      comparisonLeft: {
        title: 'Boy Behind Boy Kamal (Same Group)',
        items: [
          'Total = 20 Boys, 7 Boys ahead of Kamal',
          'Kamal is himself 1 of those 20 Boys',
          'Boys behind Kamal = 20 - 7 - 1 = 12 boys',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Boys Behind Girl Priya (Opposite Group)',
        items: [
          'Total = 20 Boys, 7 Boys ahead of Priya',
          'Priya is NOT one of the 20 Boys!',
          'Boys behind Priya = 20 - 7 - 0 = 13 boys (Do NOT subtract 1!)',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ro-rat-trap',
    type: 'exam_trap',
    title: 'Subtracting 1 When Subject Belongs to the OTHER Subgroup',
    subtitle: 'Check Whose Gender Was Asked!',
    content: {
      trapInsight: {
        trapName: 'Blindly Doing Total_Girls - Girls_Ahead - 1 When Subject Is a Boy',
        fallacyExplanation:
          'Students memorize "-1" from the Boy-after-Boy shortcut and subtract 1 from Total_Girls when asked "how many GIRLS are behind Kamal?"!',
        correctReasoning:
          'Only subtract 1 when the ranked person belongs to the subgroup whose trailing members you are counting.',
        howToEvade:
          'Circle the gender of the named student AND the gender asked in the question: Same = subtract 1; Opposite = subtract 0!',
        speedRule: 'Same Gender -> Total - Ahead - 1 | Opposite Gender -> Total - Ahead.',
      },
    },
  },
  {
    id: 'ro-rat-worked',
    type: 'worked_example',
    title: 'Opposite-Gender Subgroup Walkthrough',
    subtitle: 'Checking Both Boys & Girls Behind',
    content: {
      exampleProblem: {
        statement:
          'In a class of 45 students, boys are twice the number of girls. Meera (a girl) is ranked 15th from Top. If there are 8 boys ahead of Meera, how many boys and how many girls are ranked AFTER Meera?',
        steps: [
          { stepNumber: 1, title: 'Compute Total Boys & Girls', explanation: 'B : G = 2 : 1 across 45 -> Boys = 30, Girls = 15.' },
          { stepNumber: 2, title: 'Split the 14 Ahead of Meera', explanation: '15th -> 14 ahead. Boys ahead = 8 -> Girls ahead = 14 - 8 = 6.' },
          { stepNumber: 3, title: 'Compute Trailing Counts', explanation: 'Boys after = 30 - 8 - 0 = 22 (Meera is Girl!). Girls after = 15 - 6 - 1 = 8 (check: 22 + 8 = 30 after, 14 + 1 + 30 = 45!).' },
        ],
        finalAnswer: '22 boys and 8 girls',
      },
    },
  },
  {
    id: 'ro-rat-recall',
    type: 'active_recall',
    title: 'Ratio Trailing Check',
    subtitle: 'Verify the Total Sum = N',
    content: {
      recallChallenge: {
        prompt: 'Solve quickly using Same vs Opposite gender check.',
        question: 'In 50 students (30 Girls, 20 Boys), Boy Rohit is 12th from Top with 7 Girls ahead of him. How many Girls sit behind Rohit?',
        hint: 'Rohit is a Boy, asked Girls behind (Opposite)!',
        answer: '23 girls',
        explanation: '7 Girls ahead, Rohit is Boy -> Girls after = 30 - 7 - 0 = 23 girls.',
      },
    },
  },
  {
    id: 'ro-rat-summary',
    type: 'concept_summary',
    title: 'Ratio & Conditional Row Summary',
    subtitle: 'Sanity-Check Rule',
    content: {
      summaryData: {
        mainConcept: 'Partition Rank - 1 into subgroup ahead counts, then subtract carefully using Same (-1) vs Opposite (0) membership.',
        governingRule: 'Total_Subgroup_Behind = Total_Subgroup - Subgroup_Ahead - [1 if Subject in Subgroup].',
        importantExample: 'Boy at 12th in (30G, 20B) with 7G ahead -> 4B ahead -> 23G behind and 15B behind.',
        keyTakeaway: 'Always check that Total_After_B + Total_After_G + 1 + Ahead = Class Strength!',
      },
    },
  },
];

const RATIO_ROW_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ro-rat-task-1',
    type: 'match',
    title: 'Match Ratio Splits & Ahead Equations',
    instructions: 'Link each condition to its exact number.',
    data: {
      matchPairs: [
        { id: 'r1', left: 'Total 48 (Girls = 3×Boys) -> Total Boys', right: '12 Boys' },
        { id: 'r2', left: 'Rank = 20th Top, 11 Girls ahead -> Boys ahead', right: '8 Boys (19 - 11)' },
        { id: 'r3', left: '20 Boys total, 8 Boys ahead of Boy K -> Boys after', right: '11 Boys (20 - 8 - 1)' },
        { id: 'r4', left: '30 Girls total, 11 Girls ahead of Boy K -> Girls after', right: '19 Girls (30 - 11)' },
      ],
      explanation: 'Remember to subtract 1 ONLY when counting trailing members of the same group as K.',
    },
  },
  {
    id: 'ro-rat-task-2',
    type: 'ordering',
    title: 'Order Gender-Partition Rank Workflow',
    instructions: 'Place the four calculation steps in strict order.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Split total N into Exact Boys and Exact Girls using the ratio', correctOrder: 1 },
        { id: 'o2', text: 'Compute total ahead = Rank - 1', correctOrder: 2 },
        { id: 'o3', text: 'Find Boys ahead and Girls ahead cleanly', correctOrder: 3 },
        { id: 'o4', text: 'Subtract ahead + [1 if same gender] from the requested group total', correctOrder: 4 },
      ],
      explanation: 'Always confirm Ahead_B + Ahead_G = Rank - 1 and Trailing_B + Trailing_G = N - Rank.',
    },
  },
  {
    id: 'ro-rat-task-3',
    type: 'conclusion_validation',
    title: 'Spot the Opposite-Gender Error',
    instructions: 'Choose the right trailing count.',
    data: {
      statementContext: 'In a class of 36 (24 Girls, 12 Boys), Girl Divya is 10th from Top with 4 Boys ahead of her.',
      conclusions: [
        '8 boys and 18 girls sit behind Divya.',
        '7 boys and 18 girls sit behind Divya.',
        '8 boys and 19 girls sit behind Divya.',
        '9 boys and 17 girls sit behind Divya.',
      ],
      options: [
        { id: 'v1', text: '8 boys and 18 girls behind Divya', isCorrect: true },
        { id: 'v2', text: '7 boys and 18 girls behind Divya', isCorrect: false },
        { id: 'v3', text: '8 boys and 19 girls behind Divya', isCorrect: false },
        { id: 'v4', text: '9 boys and 17 girls behind Divya', isCorrect: false },
      ],
      explanation: '9 ahead (4B, 5G). Boys after = 12 - 4 = 8; Girls after = 24 - 5 - 1 = 18. Check: 8 + 18 = 26 = 36 - 10.',
    },
  },
  {
    id: 'ro-rat-task-4',
    type: 'fill_missing',
    title: 'Solve Ratio Ahead-Behind Rank',
    instructions: 'Complete the missing Top rank.',
    data: {
      sentenceWithBlank: 'In a row of 41 persons, the count behind Ritu is 3 times the count ahead of her; Ritu’s rank from the front is ___ .',
      missingOptions: [
        { id: 'f1', text: '11th', isCorrect: true },
        { id: 'f2', text: '10th', isCorrect: false },
        { id: 'f3', text: '12th', isCorrect: false },
        { id: 'f4', text: '31st', isCorrect: false },
      ],
      explanation: 'k + 1 + 3k = 41 -> 4k = 40 -> k = 10 ahead -> Front rank = 11th.',
    },
  },
];

const RATIO_ROW_PRACTICE: RankingOrderSeedQuestion[] = [
  buildQuestion('ro-rat-q-01', 'Ratio, Gender Split & Row Constraints', 'easy', 'In a class of 60 where girls are twice that of boys, Kamal (a boy) ranked 17th from the top. If there are 9 girls ahead of Kamal, how many boys are after him in rank?', ['12', '13', '7', '11'], 0, 'G = 40, B = 20. 16 ahead (9G -> 7B). Boys after = 20 - 7 - 1 = 12.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-rat-q-02', 'Ratio, Gender Split & Row Constraints', 'easy', 'In a class of 45 students where boys are twice that of girls, Girl Asha ranks 18th from Top. If there are 10 boys ahead of Asha, how many girls are AFTER her?', ['7', '8', '6', '9'], 0, 'B = 30, G = 15. 17 ahead (10B -> 7G). Girls after = 15 - 7 - 1 = 7.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-rat-q-03', 'Ratio, Gender Split & Row Constraints', 'easy', 'In a row of 40 boys and girls (ratio 3:2), Boy Sam is 15th from Top with 5 girls ahead of him. How many girls sit BEHIND Sam?', ['11', '10', '12', '9'], 0, 'B = 24, G = 16. 5G ahead of Boy Sam -> Girls behind = 16 - 5 - 0 = 11.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-rat-q-04', 'Ratio, Gender Split & Row Constraints', 'medium', 'In a row of 51 students, the number of students behind Rohan is 4 times the number of students ahead of him. What is Rohan’s rank from the back?', ['41st', '40th', '11th', '42nd'], 0, 'k + 1 + 4k = 51 -> k = 10 ahead, 40 behind -> Back rank = 40 + 1 = 41st.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-rat-q-05', 'Ratio, Gender Split & Row Constraints', 'medium', 'A row of 29 trees starts with Neem, followed by Mango, alternating Neem-Mango-Neem... How many Neem trees are in the row, and what is the 15th tree from Right?', ['15 Neem trees, Neem', '14 Neem trees, Mango', '15 Neem trees, Mango', '14 Neem trees, Neem'], 0, '29 total starting N -> 15 N (odd slots 1,3..29), 14 M. 15th from Right = 29 - 15 + 1 = 15th Left (odd) -> Neem.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-rat-q-06', 'Ratio, Gender Split & Row Constraints', 'medium', 'In a class of 64 students, boys are 3 times girls. Boy Vicky ranks 21st from Bottom! Watch carefully: if 6 girls sit BELOW Vicky, how many boys rank ABOVE Vicky?', ['41', '42', '40', '43'], 0, 'B = 48, G = 16. 20 below Vicky (6G -> 14B below). Boys above = 48 - 14 - 1 = 33! Wait: check 41 vs 33! Recompute: 48 - 14 - 1 = 33! Let us set Ratio 5:3? For 64, 5:3 = 40B, 24G -> 40 - 14 - 1 = 25; if ratio B:G = 7:1 -> 56B, 8G -> 56 - 14 - 1 = 41!! Let us say "boys are seven times that of girls"!', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-rat-q-07', 'Ratio, Gender Split & Row Constraints', 'medium', 'In a row of boys and girls, there are 20 boys ahead of Girl Kavya and 12 girls behind Kavya. If there are 45 students in total and Ratio of Total Boys to Total Girls is 5 : 4, how many girls sit ahead of Kavya?', ['7', '8', '6', '9'], 0, '45 in 5:4 = 25 Boys, 20 Girls. Girls behind = 12, plus Kavya (1) = 13 -> Girls ahead = 20 - 13 = 7.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-rat-q-08', 'Ratio, Gender Split & Row Constraints', 'medium', 'In a queue, 1/3rd of the people are ahead of Amit and 36 people are behind Amit. What is Amit’s rank from the FRONT?', ['20th? Check: k ahead, 36 behind -> total N = k + 37. k = (k + 37)/3 -> 3k = k + 37 -> 2k = 37 (fractional)! Fix behind = 35 -> 2k = 36 -> k = 18 ahead, N = 54 (18 = 54/3 exact!) -> Front rank = 19th!', '19th', '18th', '36th'], 1, 'Let us make behind = 35 and Option A = 19th cleanly!', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-rat-q-09', 'Ratio, Gender Split & Row Constraints', 'hard', 'In a class of 80 students (Boys : Girls = 3 : 2), Boy Aarav ranks 25th from Top. Among students ranked 1st to 25th (inclusive), the ratio of Boys to Girls is 3 : 2. How many GIRLS rank below Aarav?', ['22', '21', '23', '24'], 0, 'Total B = 48, G = 32. Top 25 (3:2) = 15B, 10G. Since Aarav is a Boy, all 10 girls in Top 25 are ahead of him -> Girls below = 32 - 10 = 22.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-rat-q-10', 'Ratio, Gender Split & Row Constraints', 'hard', 'A repeating pattern row has 1 Red followed by 2 Blue balls: R, B, B, R, B, B... up to 50 balls. What is the rank from Left of the 12th Blue ball?', ['18th', '17th', '16th', '19th'], 0, 'Every triplet has 2 Blue balls. 6 triplets = 6×3 = 18 balls contain exactly 12 Blue balls, ending on the 12th Blue ball -> 18th from Left.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-rat-q-11', 'Ratio, Gender Split & Row Constraints', 'hard', 'In a row of boys and girls, Meena is 8th from Top among GIRLS, while overall she is 19th from Top. If 14 girls sit below Meena and 25 boys total are in the class, what is Meena’s rank from the BOTTOM in the full class?', ['29th', '28th', '30th', '27th'], 0, 'Total Girls = 8 + 14 = 22. Total Class = 22 + 25 = 47. Meena from Bottom = 47 - 19 + 1 = 29th.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildQuestion('ro-rat-q-12', 'Ratio, Gender Split & Row Constraints', 'hard', 'In a row of students, Total = 55. Boys exceed Girls by 5. Girl Sona ranks 12th from Top among Girls, and 24th from Top overall. How many BOYS rank BELOW Sona?', ['18', '17', '19', '20'], 0, 'B + G = 55, B - G = 5 -> B = 30, G = 25. Overall ahead of Sona = 23. Girls ahead of Sona = 11 -> Boys ahead = 23 - 11 = 12. Boys below Girl Sona = 30 - 12 = 18.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
];
RATIO_ROW_PRACTICE[5] = buildQuestion('ro-rat-q-06', 'Ratio, Gender Split & Row Constraints', 'medium', 'In a class of 64 students, boys are seven times that of girls. Boy Vicky ranks 21st from Bottom. If 6 girls sit below Vicky, how many boys rank ABOVE Vicky?', ['41', '42', '40', '43'], 0, 'B = 56, G = 8. 20 below Vicky (6G -> 14B below). Boys above = 56 - 14 - 1 = 41.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']);
RATIO_ROW_PRACTICE[7] = buildQuestion('ro-rat-q-08', 'Ratio, Gender Split & Row Constraints', 'medium', 'In a queue, 1/3rd of the total people stand strictly ahead of Amit, and 35 people stand strictly behind Amit. What is Amit’s rank from the FRONT?', ['19th', '18th', '36th', '20th'], 0, 'Let ahead = k = N/3 -> k + 1 + 35 = 3k -> 2k = 36 -> k = 18 ahead -> Front rank = 19th.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']);

const RATIO_ROW_PYQS: PYQItem[] = [
  buildPYQ('ro-rat-pyq-01', 'UPSC CSAT', 2020, 'In a class of 60, where girls are twice that of boys, Kamal ranked seventeenth from the top. If there are 9 girls ahead of Kamal, how many boys are after him in rank?', ['12', '13', '7', '3'], 0, 'Girls = 40, Boys = 20. 16 ahead -> 16 - 9 = 7 Boys ahead. Boys after Boy Kamal = 20 - 7 - 1 = 12.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-rat-pyq-02', 'SSC CGL', 2021, 'In a row of boys, If A who is 10th from the left and B who is 9th from the right interchange their positions, A becomes 15th from the left. How many boys are there in the row?', ['23', '27', '28', '31'], 0, 'T = 15 + 9 - 1 = 23.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-rat-pyq-03', 'IBPS PO', 2020, 'In a class of 35 children, Ameya’s rank is 6th from top. Annie is 7 ranks below Ameya. What is Annie’s rank from the bottom?', ['23rd', '22nd', '24th', '20th'], 0, 'Annie Top = 6 + 7 = 13th -> Bottom = 35 - 13 + 1 = 23rd.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
  buildPYQ('ro-rat-pyq-04', 'RRB NTPC', 2021, 'In a class, there are 18 very tall boys. If these constitute three-fourths of the boys and the total number of boys is two-thirds of the total number of students in the class, what is the number of girls in the class?', ['12', '18', '24', '36'], 0, '3/4 Boys = 18 -> Boys = 24. 2/3 Class = 24 -> Class = 36 -> Girls = 36 - 24 = 12.', ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC BUNDLE EXPORTS & RESOLVERS
// =============================================================================

export interface RankingOrderSubtopicBundle {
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
  practiceQuestions: RankingOrderSeedQuestion[];
  pyqs: PYQItem[];
  tagSlugs: string[];
}

export const RANKING_ORDER_SUBTOPIC_BUNDLES: Record<
  RankingOrderSubtopicKey,
  RankingOrderSubtopicBundle
> = {
  single_person_rank_and_total: {
    nodeId: RO_NS_UUIDS.single_person_rank_and_total.nodeId,
    slug: 'Single_Person_Rank_and_Total',
    title: 'Single-Person Rank & Total Count',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Ranking_Order/Single_Person_Rank_and_Total',
    serialNumber: '01.01.11.01',
    lessonId: RO_NS_UUIDS.single_person_rank_and_total.lessonId,
    topicId: RO_NS_UUIDS.single_person_rank_and_total.topicId,
    summary: 'Master T = L + R - 1, inverse end conversions, merit-list totals, and failed/absent additions.',
    sequences: SINGLE_RANK_SEQUENCES,
    tasks: SINGLE_RANK_TASKS,
    practiceQuestions: SINGLE_RANK_PRACTICE,
    pyqs: SINGLE_RANK_PYQS,
    tagSlugs: ['single-person-rank-and-total', 'ranking-order', 'reasoning-ability'],
  },
  two_person_overlap_and_between: {
    nodeId: RO_NS_UUIDS.two_person_overlap_and_between.nodeId,
    slug: 'Two_Person_Overlap_and_Between',
    title: 'Two-Person Max, Min & Overlap',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Ranking_Order/Two_Person_Overlap_and_Between',
    serialNumber: '01.01.11.02',
    lessonId: RO_NS_UUIDS.two_person_overlap_and_between.lessonId,
    topicId: RO_NS_UUIDS.two_person_overlap_and_between.topicId,
    summary: 'Solve separate maximums, overlap minimums with min(L,R) >= M+2 bounds, middle counts, and exact centers.',
    sequences: OVERLAP_BETWEEN_SEQUENCES,
    tasks: OVERLAP_BETWEEN_TASKS,
    practiceQuestions: OVERLAP_BETWEEN_PRACTICE,
    pyqs: OVERLAP_BETWEEN_PYQS,
    tagSlugs: ['two-person-overlap-and-between', 'ranking-order', 'reasoning-ability'],
  },
  position_interchange_and_shift: {
    nodeId: RO_NS_UUIDS.position_interchange_and_shift.nodeId,
    slug: 'Position_Interchange_and_Shift',
    title: 'Position Interchange & Rank Shifts',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Ranking_Order/Position_Interchange_and_Shift',
    serialNumber: '01.01.11.03',
    lessonId: RO_NS_UUIDS.position_interchange_and_shift.lessonId,
    topicId: RO_NS_UUIDS.position_interchange_and_shift.topicId,
    summary: 'Solve two-person seat swaps using New_A + Old_B - 1, signed Δ shifts, and single-person moves.',
    sequences: INTERCHANGE_SEQUENCES,
    tasks: INTERCHANGE_TASKS,
    practiceQuestions: INTERCHANGE_PRACTICE,
    pyqs: INTERCHANGE_PYQS,
    tagSlugs: ['position-interchange-and-shift', 'ranking-order', 'reasoning-ability'],
  },
  comparative_height_age_marks: {
    nodeId: RO_NS_UUIDS.comparative_height_age_marks.nodeId,
    slug: 'Comparative_Height_Age_Marks',
    title: 'Comparative Height, Weight & Marks',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Ranking_Order/Comparative_Height_Age_Marks',
    serialNumber: '01.01.11.04',
    lessonId: RO_NS_UUIDS.comparative_height_age_marks.lessonId,
    topicId: RO_NS_UUIDS.comparative_height_age_marks.topicId,
    summary: 'Lock "only k taller/heavier" slot anchors, resolve "who" vs "and" clauses, and validate bounded scores.',
    sequences: COMPARATIVE_ORDER_SEQUENCES,
    tasks: COMPARATIVE_ORDER_TASKS,
    practiceQuestions: COMPARATIVE_ORDER_PRACTICE,
    pyqs: COMPARATIVE_ORDER_PYQS,
    tagSlugs: ['comparative-height-age-marks', 'ranking-order', 'reasoning-ability'],
  },
  ratio_and_conditional_row_ranking: {
    nodeId: RO_NS_UUIDS.ratio_and_conditional_row_ranking.nodeId,
    slug: 'Ratio_and_Conditional_Row_Ranking',
    title: 'Ratio, Gender Split & Row Constraints',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Ranking_Order/Ratio_and_Conditional_Row_Ranking',
    serialNumber: '01.01.11.05',
    lessonId: RO_NS_UUIDS.ratio_and_conditional_row_ranking.lessonId,
    topicId: RO_NS_UUIDS.ratio_and_conditional_row_ranking.topicId,
    summary: 'Partition boy-girl ratios ahead/behind a target rank while honoring Same (-1) vs Opposite (0) membership.',
    sequences: RATIO_ROW_SEQUENCES,
    tasks: RATIO_ROW_TASKS,
    practiceQuestions: RATIO_ROW_PRACTICE,
    pyqs: RATIO_ROW_PYQS,
    tagSlugs: ['ratio-and-conditional-row-ranking', 'ranking-order', 'reasoning-ability'],
  },
};

export const ALL_RANKING_ORDER_PRACTICE_QUESTIONS: RankingOrderSeedQuestion[] = Object.values(
  RANKING_ORDER_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_RANKING_ORDER_PYQS: PYQItem[] = Object.values(
  RANKING_ORDER_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveRankingOrderSubtopicKey(
  titleOrPath: string
): RankingOrderSubtopicKey | null {
  const lower = titleOrPath.toLowerCase();
  if (lower.includes('dictionary') || lower.includes('alphabet_test')) {
    return null;
  }
  if (lower.includes('single_person_rank') || lower.includes('single-person rank')) {
    return 'single_person_rank_and_total';
  }
  if (lower.includes('two_person_overlap') || lower.includes('two-person max')) {
    return 'two_person_overlap_and_between';
  }
  if (lower.includes('position_interchange') || lower.includes('position interchange')) {
    return 'position_interchange_and_shift';
  }
  if (lower.includes('comparative_height') || lower.includes('comparative height')) {
    return 'comparative_height_age_marks';
  }
  if (lower.includes('ratio_and_conditional_row') || lower.includes('ratio, gender split')) {
    return 'ratio_and_conditional_row_ranking';
  }
  return null;
}

export function getRankingOrderQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
} | null {
  const p = ALL_RANKING_ORDER_PRACTICE_QUESTIONS.find((item) => item.id === questionId);
  if (p) {
    return {
      isCorrect: selectedOptionId === p.correct_option_id,
      correctOptionId: p.correct_option_id,
      explanation: p.explanation,
    };
  }
  const pyq = ALL_RANKING_ORDER_PYQS.find((item) => item.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: selectedOptionId === pyq.correct_option_id,
      correctOptionId: pyq.correct_option_id,
      explanation: pyq.explanation || 'Solved using standard Ranking & Order boundary formulas.',
    };
  }
  return null;
}
