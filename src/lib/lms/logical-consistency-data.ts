import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface LogicalConsistencySeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type LogicalConsistencySubtopicKey =
  | 'conditional_implication_if_p_then_q'
  | 'contrapositive_equivalence_not_q_implies_not_p'
  | 'either_or_disjunction_and_negation_pairs'
  | 'necessary_vs_sufficient_condition_traps'
  | 'cat_and_management_consistency_pyqs';

const LC_NS_UUIDS = {
  conditional_implication_if_p_then_q: {
    nodeId: 'a2000bbb-1111-4111-8111-111111111101',
    lessonId: 'a2000bbb-1111-4111-8111-222222222101',
    topicId: 'a2000bbb-1111-4111-8111-333333333101',
  },
  contrapositive_equivalence_not_q_implies_not_p: {
    nodeId: 'a2000bbb-1111-4111-8111-111111111102',
    lessonId: 'a2000bbb-1111-4111-8111-222222222102',
    topicId: 'a2000bbb-1111-4111-8111-333333333102',
  },
  either_or_disjunction_and_negation_pairs: {
    nodeId: 'a2000bbb-1111-4111-8111-111111111103',
    lessonId: 'a2000bbb-1111-4111-8111-222222222103',
    topicId: 'a2000bbb-1111-4111-8111-333333333103',
  },
  necessary_vs_sufficient_condition_traps: {
    nodeId: 'a2000bbb-1111-4111-8111-111111111104',
    lessonId: 'a2000bbb-1111-4111-8111-222222222104',
    topicId: 'a2000bbb-1111-4111-8111-333333333104',
  },
  cat_and_management_consistency_pyqs: {
    nodeId: 'a2000bbb-1111-4111-8111-111111111105',
    lessonId: 'a2000bbb-1111-4111-8111-222222222105',
    topicId: 'a2000bbb-1111-4111-8111-333333333105',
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
): LogicalConsistencySeedQuestion {
  const options = opts.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: text,
    option_order: idx + 1,
  }));
  const chosenOption = options[correctIndex] ?? options[0]!;
  return {
    id,
    question_text: stem,
    question_type: 'single_choice',
    difficulty,
    marks: 1,
    negative_marks: 0,
    topic_name: topicName,
    options,
    correct_option_id: chosenOption.id,
    explanation,
    tags: tagSlugs.map((slug) => ({
      id: slug,
      slug,
      name: slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
      tag_type: 'topic',
    })),
  };
}

function buildPyq(
  id: string,
  examName: string,
  year: number,
  topicName: string,
  stem: string,
  opts: [string, string, string, string],
  correctIndex: number,
  explanation: string,
  tagSlugs: string[]
): PYQItem {
  const options = opts.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: text,
    option_order: idx + 1,
  }));
  const chosenOption = options[correctIndex] ?? options[0]!;
  return {
    id,
    question_text: stem,
    exam_name: examName,
    year,
    options,
    correct_option_id: chosenOption.id,
    explanation,
    tags: tagSlugs.map((slug) => ({
      id: slug,
      slug,
      name: slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
      tag_type: 'topic',
    })),
  };
}

export const LOGICAL_CONSISTENCY_PRACTICE_QUESTIONS: LogicalConsistencySeedQuestion[] = [
  buildQuestion(
    'lc-q-01',
    'Conditional Implication (If P then Q)',
    'easy',
    'Main Statement: "If it rains, the cricket match is cancelled."\nWhich of the following is logically consistent with the main statement?',
    [
      'It rained, and the cricket match was cancelled.',
      'It rained, and the cricket match was played.',
      'The cricket match was cancelled, so it must have rained.',
      'It did not rain, so the cricket match was definitely played.',
    ],
    0,
    'Correct Answer: A. "If P then Q" means whenever P (rain) occurs, Q (cancellation) must occur. Option B violates P -> Q. Options C and D commit the converse and inverse fallacies.',
    ['logical-consistency', 'conditional-implication']
  ),
  buildQuestion(
    'lc-q-02',
    'Contrapositive Equivalence (~Q -> ~P)',
    'medium',
    'Main Statement: "If a candidate clears the cutoff, they receive an interview call."\nWhich statement is logically equivalent to the main statement?',
    [
      'If a candidate receives an interview call, they cleared the cutoff.',
      'If a candidate does not clear the cutoff, they do not receive an interview call.',
      'If a candidate does not receive an interview call, they did not clear the cutoff.',
      'A candidate receives an interview call only if they do not clear the cutoff.',
    ],
    2,
    'Correct Answer: C. The contrapositive of "If P then Q" is "If not Q then not P", which is always logically equivalent.',
    ['logical-consistency', 'contrapositive']
  ),
  buildQuestion(
    'lc-q-03',
    'Either-Or Disjunction & Negation Pairs',
    'medium',
    'Main Statement: "Either Arjun takes the morning flight or he misses the keynote."\nWhich pair of statements is logically consistent with the main statement?',
    [
      'Arjun did not take the morning flight; he did not miss the keynote.',
      'Arjun did not take the morning flight; therefore, he missed the keynote.',
      'Arjun took the morning flight; therefore, he missed the keynote.',
      'None of the above.',
    ],
    1,
    'Correct Answer: B. In "Either A or B" (A v B), if A is false (~A), then B must be true.',
    ['logical-consistency', 'disjunction']
  ),
  buildQuestion(
    'lc-q-04',
    'Necessary vs Sufficient Condition Traps',
    'hard',
    'Main Statement: "You can enter the laboratory only if you wear safety goggles."\nWhich of the following is definitely true?',
    [
      'If you wear safety goggles, you can enter the laboratory.',
      'If you enter the laboratory, you are wearing safety goggles.',
      'If you do not enter the laboratory, you are not wearing safety goggles.',
      'Wearing safety goggles is sufficient for entering the laboratory.',
    ],
    1,
    'Correct Answer: B. "P only if Q" translates to "If P then Q" (P -> Q). Wearing goggles is a necessary condition, not a sufficient one.',
    ['logical-consistency', 'necessary-sufficient']
  ),
  buildQuestion(
    'lc-q-05',
    'CAT & Management Consistency PYQs',
    'hard',
    'Main Statement: "Whenever the central bank cuts rates, bond prices rise."\nStatements:\nI. The central bank cut rates.\nII. Bond prices did not rise.\nIII. Bond prices rose.\nIV. The central bank did not cut rates.\nWhich ordered pair is logically consistent?',
    [
      'I followed by II',
      'III followed by IV',
      'II followed by IV',
      'IV followed by II',
    ],
    2,
    'Correct Answer: C (II followed by IV). By contrapositive (~Q -> ~P), if bond prices did not rise (II), then the central bank did not cut rates (IV).',
    ['logical-consistency', 'cat-pyq']
  ),
  buildQuestion(
    'lc-q-06',
    'Conditional Implication (If P then Q)',
    'medium',
    'Main Statement: "All mammals are warm-blooded."\nWhich of the following is logically consistent with the main statement?',
    [
      'Whales are mammals, so whales are warm-blooded.',
      'All warm-blooded animals are mammals.',
      'Birds are warm-blooded, so birds are mammals.',
      'Snakes are not mammals, so snakes are warm-blooded.',
    ],
    0,
    'Correct Answer: A. By universal instantiation (All M are W; x is M |- x is W), whales being mammals implies they are warm-blooded.',
    ['logical-consistency', 'conditional-implication']
  ),
  buildQuestion(
    'lc-q-07',
    'Contrapositive Equivalence (~Q -> ~P)',
    'medium',
    'Main Statement: "If the battery is dead, the phone will not turn on."\nWhich of the following is logically equivalent?',
    [
      'If the phone turns on, the battery is not dead.',
      'If the battery is not dead, the phone will turn on.',
      'If the phone does not turn on, the battery is dead.',
      'The phone turns on only if the battery is dead.',
    ],
    0,
    'Correct Answer: A. Contrapositive of "Dead -> Not On" is "On -> Not Dead".',
    ['logical-consistency', 'contrapositive']
  ),
  buildQuestion(
    'lc-q-08',
    'Either-Or Disjunction & Negation Pairs',
    'hard',
    'Main Statement: "Either Meera attends the workshop or she submits the report."\nGiven: Meera did not submit the report.\nWhich conclusion is logically valid?',
    [
      'Meera attended the workshop.',
      'Meera did not attend the workshop.',
      'Meera neither attended nor submitted.',
      'Cannot be determined.',
    ],
    0,
    'Correct Answer: A. By disjunctive syllogism (A v B, ~B |- A), since she did not submit the report, she must have attended the workshop.',
    ['logical-consistency', 'disjunction']
  ),
  buildQuestion(
    'lc-q-09',
    'Necessary vs Sufficient Condition Traps',
    'hard',
    'Main Statement: "No entry without a valid ID card."\nWhich of the following is logically equivalent?',
    [
      'If you have a valid ID card, you will be allowed entry.',
      'If you are allowed entry, you have a valid ID card.',
      'If you do not have a valid ID card, you may still enter.',
      'Having a valid ID card is sufficient for entry.',
    ],
    1,
    'Correct Answer: B. "No entry without ID" means Entry -> Valid ID (having a valid ID is a necessary condition for entry).',
    ['logical-consistency', 'necessary-sufficient']
  ),
];

export const LOGICAL_CONSISTENCY_PYQS: PYQItem[] = [
  buildPyq(
    'lc-pyq-01',
    'CAT',
    2022,
    'CAT & Management Consistency PYQs',
    'Main Statement: "If you work hard, you will succeed."\nWhich of the following is the contrapositive of this statement?',
    [
      'If you do not work hard, you will not succeed.',
      'If you succeed, you worked hard.',
      'If you do not succeed, you did not work hard.',
      'You will succeed only if you work hard.',
    ],
    2,
    'Correct Answer: C. Contrapositive of P -> Q is ~Q -> ~P: "If you do not succeed, you did not work hard."',
    ['logical-consistency', 'pyq']
  ),
  buildPyq(
    'lc-pyq-02',
    'SNAP',
    2021,
    'Either-Or Disjunction & Negation Pairs',
    'Main Statement: "Either the server is down or the password is incorrect."\nGiven: The server is not down.\nWhat follows?',
    [
      'The password is correct.',
      'The password is incorrect.',
      'Both server is down and password is incorrect.',
      'Cannot be determined.',
    ],
    1,
    'Correct Answer: B. By disjunctive syllogism (A v B, ~A |- B), if the server is not down, the password must be incorrect.',
    ['logical-consistency', 'pyq']
  ),
  buildPyq(
    'lc-pyq-03',
    'XAT',
    2022,
    'Necessary vs Sufficient Condition Traps',
    'Main Statement: "A project is approved only if the budget is balanced."\nWhich of the following is logically equivalent?',
    [
      'If the budget is balanced, the project is approved.',
      'If the project is approved, the budget is balanced.',
      'If the project is not approved, the budget is not balanced.',
      'Balancing the budget is sufficient for project approval.',
    ],
    1,
    'Correct Answer: B. "P only if Q" means P -> Q: "If the project is approved, the budget is balanced."',
    ['logical-consistency', 'pyq']
  ),
  buildPyq(
    'lc-pyq-04',
    'UPSC CSAT',
    2021,
    'Contrapositive Equivalence (~Q -> ~P)',
    'Statement: "Unless you submit the form before Friday, your application will be rejected."\nWhich of the following is logically equivalent?',
    [
      'If you submit the form before Friday, your application will not be rejected.',
      'If your application is not rejected, you submitted the form before Friday.',
      'If your application is rejected, you did not submit the form before Friday.',
      'Submitting before Friday guarantees acceptance.',
    ],
    1,
    'Correct Answer: B. "Unless P, Q" means "If not P, then Q" (~P -> Q). Its contrapositive is "If not Q, then P": if not rejected, you submitted before Friday.',
    ['logical-consistency', 'pyq']
  ),
  buildPyq(
    'lc-pyq-05',
    'CAT',
    2020,
    'CAT & Management Consistency PYQs',
    'Main Statement: "Whenever it snows, the mountain pass is closed."\nWhich ordered pair is logically consistent with the statement?\nI. It snowed.\nII. The pass was not closed.\nIII. The pass was closed.\nIV. It did not snow.',
    [
      'I followed by II',
      'II followed by IV',
      'III followed by I',
      'IV followed by III',
    ],
    1,
    'Correct Answer: B (II followed by IV). By contrapositive (~Q -> ~P), if the pass was not closed (II), then it did not snow (IV).',
    ['logical-consistency', 'pyq']
  ),
  buildPyq(
    'lc-pyq-06',
    'SNAP',
    2022,
    'Either-Or Disjunction & Negation Pairs',
    'Main Statement: "Either the train is late or my watch is fast."\nGiven: The train is not late.\nWhat follows?',
    [
      'My watch is not fast.',
      'My watch is fast.',
      'Both are false.',
      'Cannot be determined.',
    ],
    1,
    'Correct Answer: B. By disjunctive syllogism (A v B, ~A |- B), if the train is not late, my watch is fast.',
    ['logical-consistency', 'pyq']
  ),
];

export interface LogicalConsistencySubtopicBundle {
  key: LogicalConsistencySubtopicKey;
  nodeId: string;
  lessonId: string;
  topicId: string;
  title: string;
  slug: string;
  visualSequences: VisualSequence[];
  tasks: InteractiveTaskItem[];
}

function makeSubtopicSequences(title: string, coreRule: string, trap: string): VisualSequence[] {
  return [
    {
      id: `${title.toLowerCase().replace(/\s+/g, '-')}-seq-1`,
      type: 'concept_hook' as const,
      title,
      subtitle: 'Propositional Logic & Consistency',
      content: { heroStatement: coreRule, explanation: coreRule },
    },
    {
      id: `${title.toLowerCase().replace(/\s+/g, '-')}-seq-2`,
      type: 'exam_trap' as const,
      title: 'Common Exam Trap',
      subtitle: 'Converse & Inverse Fallacies',
      content: { heroStatement: trap, explanation: trap },
    },
  ];
}

function makeSubtopicTasks(key: LogicalConsistencySubtopicKey): InteractiveTaskItem[] {
  return [
    {
      id: `${key}-task-1`,
      type: 'conclusion_validation' as const,
      title: 'Quick Check',
      data: { explanation: 'Verify the logical relationship before selecting.' },
      instructions: 'Given: "If it is a square (P), then it is a rectangle (Q)." Which is equivalent?',
    },
  ];
}

export const LOGICAL_CONSISTENCY_SUBTOPIC_BUNDLES: Record<LogicalConsistencySubtopicKey, LogicalConsistencySubtopicBundle> = {
  conditional_implication_if_p_then_q: {
    key: 'conditional_implication_if_p_then_q',
    ...LC_NS_UUIDS.conditional_implication_if_p_then_q,
    title: 'Conditional Implication (If P then Q)',
    slug: 'conditional-implication-if-p-then-q',
    visualSequences: makeSubtopicSequences(
      'Conditional Implication (If P then Q)',
      'In P -> Q, P is the sufficient condition and Q is the necessary condition. The only way P -> Q is false is when P is true and Q is false.',
      'Knowing Q is true does NOT tell you whether P is true.'
    ),
    tasks: makeSubtopicTasks('conditional_implication_if_p_then_q'),
  },
  contrapositive_equivalence_not_q_implies_not_p: {
    key: 'contrapositive_equivalence_not_q_implies_not_p',
    ...LC_NS_UUIDS.contrapositive_equivalence_not_q_implies_not_p,
    title: 'Contrapositive Equivalence (~Q -> ~P)',
    slug: 'contrapositive-equivalence-not-q-implies-not-p',
    visualSequences: makeSubtopicSequences(
      'Contrapositive Equivalence (~Q -> ~P)',
      'To form the contrapositive of "If P then Q", negate both parts and reverse their order: "If not Q then not P".',
      'Students often negate without reversing (~P -> ~Q), which is the invalid inverse.'
    ),
    tasks: makeSubtopicTasks('contrapositive_equivalence_not_q_implies_not_p'),
  },
  either_or_disjunction_and_negation_pairs: {
    key: 'either_or_disjunction_and_negation_pairs',
    ...LC_NS_UUIDS.either_or_disjunction_and_negation_pairs,
    title: 'Either-Or Disjunction & Negation Pairs',
    slug: 'either-or-disjunction-and-negation-pairs',
    visualSequences: makeSubtopicSequences(
      'Either-Or Disjunction & Negation Pairs',
      '"Either A or B" (A v B) is logically equivalent to "If not A, then B" (~A -> B) and "If not B, then A" (~B -> A).',
      'In inclusive disjunction, both A and B can be true, so knowing A is true does not falsify B.'
    ),
    tasks: makeSubtopicTasks('either_or_disjunction_and_negation_pairs'),
  },
  necessary_vs_sufficient_condition_traps: {
    key: 'necessary_vs_sufficient_condition_traps',
    ...LC_NS_UUIDS.necessary_vs_sufficient_condition_traps,
    title: 'Necessary vs Sufficient Condition Traps',
    slug: 'necessary-vs-sufficient-condition-traps',
    visualSequences: makeSubtopicSequences(
      'Necessary vs Sufficient Condition Traps',
      '"P only if Q" translates to P -> Q. "Unless P, Q" translates to ~P -> Q.',
      'Do not reverse "P only if Q" into Q -> P.'
    ),
    tasks: makeSubtopicTasks('necessary_vs_sufficient_condition_traps'),
  },
  cat_and_management_consistency_pyqs: {
    key: 'cat_and_management_consistency_pyqs',
    ...LC_NS_UUIDS.cat_and_management_consistency_pyqs,
    title: 'CAT & Management Consistency PYQs',
    slug: 'cat-and-management-consistency-pyqs',
    visualSequences: makeSubtopicSequences(
      'CAT & Management Consistency PYQs',
      'CAT, XAT, SNAP, and CSAT test multi-statement ordered pairs where you must match P -> Q or ~Q -> ~P.',
      'Always convert "when", "whenever", "only if", and "unless" into standard P -> Q form first.'
    ),
    tasks: makeSubtopicTasks('cat_and_management_consistency_pyqs'),
  },
};

export function getLogicalConsistencyQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): { isCorrect: boolean; correctOptionId: string; explanation: string } | null {
  const all = [...LOGICAL_CONSISTENCY_PRACTICE_QUESTIONS, ...LOGICAL_CONSISTENCY_PYQS];
  const found = all.find((q) => q.id === questionId);
  if (!found) return null;
  return {
    isCorrect: found.correct_option_id === selectedOptionId,
    correctOptionId: found.correct_option_id || '',
    explanation: found.explanation || '',
  };
}
