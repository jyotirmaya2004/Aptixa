import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface AssertionReasonSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type AssertionReasonSubtopicKey =
  | 'truth_value_verification_a_and_r'
  | 'causal_explanation_test_because_rule'
  | 'true_statements_without_explanatory_link'
  | 'false_assertion_or_false_reason_cases'
  | 'scientific_and_civic_assertion_pyqs';

const AR_NS_UUIDS = {
  truth_value_verification_a_and_r: {
    nodeId: 'a2000999-1111-4111-8111-111111111101',
    lessonId: 'a2000999-1111-4111-8111-222222222101',
    topicId: 'a2000999-1111-4111-8111-333333333101',
  },
  causal_explanation_test_because_rule: {
    nodeId: 'a2000999-1111-4111-8111-111111111102',
    lessonId: 'a2000999-1111-4111-8111-222222222102',
    topicId: 'a2000999-1111-4111-8111-333333333102',
  },
  true_statements_without_explanatory_link: {
    nodeId: 'a2000999-1111-4111-8111-111111111103',
    lessonId: 'a2000999-1111-4111-8111-222222222103',
    topicId: 'a2000999-1111-4111-8111-333333333103',
  },
  false_assertion_or_false_reason_cases: {
    nodeId: 'a2000999-1111-4111-8111-111111111104',
    lessonId: 'a2000999-1111-4111-8111-222222222104',
    topicId: 'a2000999-1111-4111-8111-333333333104',
  },
  scientific_and_civic_assertion_pyqs: {
    nodeId: 'a2000999-1111-4111-8111-111111111105',
    lessonId: 'a2000999-1111-4111-8111-222222222105',
    topicId: 'a2000999-1111-4111-8111-333333333105',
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
): AssertionReasonSeedQuestion {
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

const STANDARD_AR_OPTS: [string, string, string, string] = [
  'Both A and R are true, and R is the correct explanation of A',
  'Both A and R are true, but R is NOT the correct explanation of A',
  'A is true, but R is false',
  'A is false, but R is true',
];

export const ASSERTION_REASON_PRACTICE_QUESTIONS: AssertionReasonSeedQuestion[] = [
  buildQuestion(
    'ar-q-01',
    'Causal Explanation Test (Because Rule)',
    'easy',
    'Assertion (A): Copper is widely used in electrical wiring.\nReason (R): Copper has very low electrical resistance and high ductility.',
    STANDARD_AR_OPTS,
    0,
    'Correct Answer: A. Both statements are true, and copper is used in wiring specifically BECAUSE it has low electrical resistance and high ductility.',
    ['assertion-reason', 'because-rule']
  ),
  buildQuestion(
    'ar-q-02',
    'True Statements Without Explanatory Link',
    'medium',
    'Assertion (A): India celebrates Republic Day on 26th January every year.\nReason (R): The Constitution of India was adopted by the Constituent Assembly on 26th November 1949.',
    STANDARD_AR_OPTS,
    1,
    'Correct Answer: B. Both A and R are factually true, but R (adoption on 26 Nov 1949) does not explain why Republic Day is on 26 Jan (which was when the Constitution came into force in 1950).',
    ['assertion-reason', 'non-explanatory-link']
  ),
  buildQuestion(
    'ar-q-03',
    'False Assertion or False Reason Cases',
    'easy',
    'Assertion (A): Ploughing agricultural fields helps retain soil moisture.\nReason (R): Ploughing destroys all beneficial soil microorganisms.',
    STANDARD_AR_OPTS,
    2,
    'Correct Answer: C. Assertion A is true (tilling breaks capillary action and aerates soil), whereas Reason R is false.',
    ['assertion-reason', 'truth-verification']
  ),
  buildQuestion(
    'ar-q-04',
    'False Assertion or False Reason Cases',
    'medium',
    'Assertion (A): Sound travels faster in vacuum than in steel.\nReason (R): Steel is a dense solid medium with tightly packed molecules.',
    STANDARD_AR_OPTS,
    3,
    'Correct Answer: D. Assertion A is false because sound is a mechanical wave and cannot travel in a vacuum at all. Reason R is true.',
    ['assertion-reason', 'truth-verification']
  ),
  buildQuestion(
    'ar-q-05',
    'Causal Explanation Test (Because Rule)',
    'medium',
    'Assertion (A): Mountain climbers often carry supplemental oxygen cylinders at high altitudes.\nReason (R): Atmospheric pressure and partial pressure of oxygen decrease as altitude increases.',
    STANDARD_AR_OPTS,
    0,
    'Correct Answer: A. Both A and R are true, and lower partial pressure of oxygen at high altitude directly explains why climbers need supplemental oxygen.',
    ['assertion-reason', 'because-rule']
  ),
  buildQuestion(
    'ar-q-06',
    'True Statements Without Explanatory Link',
    'hard',
    'Assertion (A): The Reserve Bank of India acts as the banker to the Government of India.\nReason (R): Commercial banks must maintain a Cash Reserve Ratio (CRR) with the RBI.',
    STANDARD_AR_OPTS,
    1,
    'Correct Answer: B. Both A and R are true, but CRR maintenance by commercial banks is a monetary policy tool, not the reason RBI is the government’s banker.',
    ['assertion-reason', 'non-explanatory-link']
  ),
  buildQuestion(
    'ar-q-07',
    'Causal Explanation Test (Because Rule)',
    'easy',
    'Assertion (A): Woolen clothes keep the body warm in winter.\nReason (R): Wool fibers trap a layer of air, which is a poor conductor of heat.',
    STANDARD_AR_OPTS,
    0,
    'Correct Answer: A. Both A and R are true, and trapped air acting as a thermal insulator directly explains why wool keeps the body warm.',
    ['assertion-reason', 'because-rule']
  ),
  buildQuestion(
    'ar-q-08',
    'False Assertion or False Reason Cases',
    'medium',
    'Assertion (A): Diamond is the hardest naturally occurring substance.\nReason (R): Carbon atoms in diamond are arranged in a planar hexagonal layered structure.',
    STANDARD_AR_OPTS,
    2,
    'Correct Answer: C. Assertion A is true, but Reason R is false (diamond has a rigid 3D tetrahedral lattice; graphite has planar hexagonal layers).',
    ['assertion-reason', 'truth-verification']
  ),
  buildQuestion(
    'ar-q-09',
    'Causal Explanation Test (Because Rule)',
    'easy',
    'Assertion (A): Railway tracks are laid with small gaps between consecutive steel rails.\nReason (R): Steel expands in summer due to thermal expansion, and gaps prevent buckling.',
    STANDARD_AR_OPTS,
    0,
    'Correct Answer: A. Both A and R are true, and thermal expansion of steel in summer directly explains why expansion gaps are left between rails.',
    ['assertion-reason', 'because-rule']
  ),
  buildQuestion(
    'ar-q-10',
    'True Statements Without Explanatory Link',
    'medium',
    'Assertion (A): The Supreme Court of India is the guardian of the Constitution.\nReason (R): The President of India is the Supreme Commander of the Armed Forces.',
    STANDARD_AR_OPTS,
    1,
    'Correct Answer: B. Both A and R are true constitutional facts, but R does not explain A.',
    ['assertion-reason', 'non-explanatory-link']
  ),
  buildQuestion(
    'ar-q-11',
    'False Assertion or False Reason Cases',
    'hard',
    'Assertion (A): Photosynthesis occurs only during the night in green plants.\nReason (R): Chlorophyll absorbs sunlight to convert carbon dioxide and water into glucose.',
    STANDARD_AR_OPTS,
    3,
    'Correct Answer: D. Assertion A is false (light-dependent reactions require sunlight during the day), while Reason R is true.',
    ['assertion-reason', 'truth-verification']
  ),
  buildQuestion(
    'ar-q-12',
    'Scientific & Civic Assertion PYQs',
    'medium',
    'Assertion (A): Coastal areas experience more moderate temperatures than inland deserts at the same latitude.\nReason (R): Water has a much higher specific heat capacity than land, heating and cooling more slowly.',
    STANDARD_AR_OPTS,
    0,
    'Correct Answer: A. Both A and R are true, and water’s high specific heat capacity directly explains why coastal climates are moderated.',
    ['assertion-reason', 'because-rule']
  ),
];

export const ASSERTION_REASON_PYQS: PYQItem[] = [
  buildPyq(
    'ar-pyq-01',
    'SSC CGL Tier-I',
    2023,
    'Scientific & Civic Assertion PYQs',
    'Assertion (A): Pressure cookers cook food faster than open vessels.\nReason (R): Inside a pressure cooker, increased pressure raises the boiling point of water.',
    STANDARD_AR_OPTS,
    0,
    'Correct Answer: A. Both A and R are true, and the elevated boiling point under higher pressure directly explains faster cooking.',
    ['assertion-reason', 'pyq']
  ),
  buildPyq(
    'ar-pyq-02',
    'RRB NTPC CBT-1',
    2021,
    'Truth-Value Verification (A & R)',
    'Assertion (A): An iron ship floats on water, whereas an iron nail sinks.\nReason (R): The average density of the ship (including hollow air space) is less than that of water.',
    STANDARD_AR_OPTS,
    0,
    'Correct Answer: A. Both A and R are true, and Archimedes’ principle / lower average density of the hollow ship explains why it floats.',
    ['assertion-reason', 'pyq']
  ),
  buildPyq(
    'ar-pyq-03',
    'UPSC CDS',
    2022,
    'True Statements Without Explanatory Link',
    'Assertion (A): The Tropic of Cancer passes through eight Indian states.\nReason (R): India is located entirely in the Northern Hemisphere.',
    STANDARD_AR_OPTS,
    1,
    'Correct Answer: B. Both A and R are true, but being in the Northern Hemisphere does not explain why the Tropic of Cancer specifically passes through eight states.',
    ['assertion-reason', 'pyq']
  ),
  buildPyq(
    'ar-pyq-04',
    'SSC CHSL',
    2022,
    'False Assertion or False Reason Cases',
    'Assertion (A): Carbon dioxide is the primary gas responsible for the greenhouse effect on Earth.\nReason (R): Carbon dioxide absorbs outgoing infrared radiation emitted by the Earth’s surface.',
    STANDARD_AR_OPTS,
    0,
    'Correct Answer: A. Both A and R are true, and absorption of outgoing infrared radiation is the exact mechanism of the greenhouse effect.',
    ['assertion-reason', 'pyq']
  ),
  buildPyq(
    'ar-pyq-05',
    'AFCAT',
    2023,
    'False Assertion or False Reason Cases',
    'Assertion (A): Bats can navigate and hunt in complete darkness.\nReason (R): Bats emit ultrasonic waves and detect their echoes (echolocation).',
    STANDARD_AR_OPTS,
    0,
    'Correct Answer: A. Both A and R are true, and echolocation using ultrasonic waves explains how bats navigate in darkness.',
    ['assertion-reason', 'pyq']
  ),
  buildPyq(
    'ar-pyq-06',
    'SSC CGL Tier-II',
    2022,
    'Scientific & Civic Assertion PYQs',
    'Assertion (A): Clear skies appear blue during the daytime.\nReason (R): Shorter-wavelength blue light is scattered more strongly by atmospheric molecules than longer-wavelength red light (Rayleigh scattering).',
    STANDARD_AR_OPTS,
    0,
    'Correct Answer: A. Both A and R are true, and Rayleigh scattering of shorter wavelengths explains the blue sky.',
    ['assertion-reason', 'pyq']
  ),
  buildPyq(
    'ar-pyq-07',
    'UPSC CAPF',
    2021,
    'True Statements Without Explanatory Link',
    'Assertion (A): Money Bills can be introduced only in the Lok Sabha.\nReason (R): The Rajya Sabha is a permanent house and is not subject to dissolution.',
    STANDARD_AR_OPTS,
    1,
    'Correct Answer: B. Both A and R are true constitutional provisions, but the permanent nature of Rajya Sabha does not explain why Money Bills originate in Lok Sabha.',
    ['assertion-reason', 'pyq']
  ),
  buildPyq(
    'ar-pyq-08',
    'RRB NTPC CBT-2',
    2022,
    'Causal Explanation Test (Because Rule)',
    'Assertion (A): Salt is added to ice when making homemade ice cream.\nReason (R): Adding salt lowers the freezing point of water (freezing-point depression), creating a colder brine.',
    STANDARD_AR_OPTS,
    0,
    'Correct Answer: A. Both A and R are true, and freezing-point depression explains why salt-ice mixtures reach sub-zero temperatures.',
    ['assertion-reason', 'pyq']
  ),
];

export interface AssertionReasonSubtopicBundle {
  key: AssertionReasonSubtopicKey;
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
      subtitle: 'Assertion & Reason Framework',
      content: { heroStatement: coreRule, explanation: coreRule },
    },
    {
      id: `${title.toLowerCase().replace(/\s+/g, '-')}-seq-2`,
      type: 'exam_trap' as const,
      title: 'Common Exam Trap',
      subtitle: 'Option A vs Option B',
      content: { heroStatement: trap, explanation: trap },
    },
  ];
}

function makeSubtopicTasks(key: AssertionReasonSubtopicKey): InteractiveTaskItem[] {
  return [
    {
      id: `${key}-task-1`,
      type: 'conclusion_validation' as const,
      title: 'Quick Check',
      data: { explanation: 'Verify the logical relationship before selecting.' },
      instructions: 'Test the "BECAUSE" link: A: Ice floats on water. R: Ice has lower density than liquid water.',
    },
  ];
}

export const ASSERTION_REASON_SUBTOPIC_BUNDLES: Record<AssertionReasonSubtopicKey, AssertionReasonSubtopicBundle> = {
  truth_value_verification_a_and_r: {
    key: 'truth_value_verification_a_and_r',
    ...AR_NS_UUIDS.truth_value_verification_a_and_r,
    title: 'Truth-Value Verification (A & R)',
    slug: 'truth-value-verification-a-and-r',
    visualSequences: makeSubtopicSequences(
      'Truth-Value Verification (A & R)',
      'Always evaluate Assertion (A) and Reason (R) independently for factual accuracy before checking any causal link.',
      'If either A or R is false, you can immediately eliminate Options A and B.'
    ),
    tasks: makeSubtopicTasks('truth_value_verification_a_and_r'),
  },
  causal_explanation_test_because_rule: {
    key: 'causal_explanation_test_because_rule',
    ...AR_NS_UUIDS.causal_explanation_test_because_rule,
    title: 'Causal Explanation Test (Because Rule)',
    slug: 'causal-explanation-test-because-rule',
    visualSequences: makeSubtopicSequences(
      'Causal Explanation Test (Because Rule)',
      'Read "A BECAUSE R". If R provides the direct scientific, logical, or legal mechanism for A, choose Option A.',
      'If "R BECAUSE A" makes sense instead of "A BECAUSE R", then R is NOT the explanation of A (choose Option B).'
    ),
    tasks: makeSubtopicTasks('causal_explanation_test_because_rule'),
  },
  true_statements_without_explanatory_link: {
    key: 'true_statements_without_explanatory_link',
    ...AR_NS_UUIDS.true_statements_without_explanatory_link,
    title: 'True Statements Without Explanatory Link',
    slug: 'true-statements-without-explanatory-link',
    visualSequences: makeSubtopicSequences(
      'True Statements Without Explanatory Link',
      'Option B is the most frequent trap: both A and R are true facts from the same topic, but R does not explain A.',
      'Check whether R merely states a parallel fact rather than the cause of A.'
    ),
    tasks: makeSubtopicTasks('true_statements_without_explanatory_link'),
  },
  false_assertion_or_false_reason_cases: {
    key: 'false_assertion_or_false_reason_cases',
    ...AR_NS_UUIDS.false_assertion_or_false_reason_cases,
    title: 'False Assertion or False Reason Cases',
    slug: 'false-assertion-or-false-reason-cases',
    visualSequences: makeSubtopicSequences(
      'False Assertion or False Reason Cases',
      'Watch for absolute qualifiers ("always", "never", "all", "only") that turn an otherwise plausible statement false.',
      'Double-check Option C (A true, R false) vs Option D (A false, R true) before marking.'
    ),
    tasks: makeSubtopicTasks('false_assertion_or_false_reason_cases'),
  },
  scientific_and_civic_assertion_pyqs: {
    key: 'scientific_and_civic_assertion_pyqs',
    ...AR_NS_UUIDS.scientific_and_civic_assertion_pyqs,
    title: 'Scientific & Civic Assertion PYQs',
    slug: 'scientific-and-civic-assertion-pyqs',
    visualSequences: makeSubtopicSequences(
      'Scientific & Civic Assertion PYQs',
      'Physics, chemistry, biology, geography, and constitutional polity form the core of Assertion-Reason PYQs in SSC, RRB, and UPSC.',
      'Distinguish between a constitutional provision and its historical date.'
    ),
    tasks: makeSubtopicTasks('scientific_and_civic_assertion_pyqs'),
  },
};

export function getAssertionReasonQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): { isCorrect: boolean; correctOptionId: string; explanation: string } | null {
  const all = [...ASSERTION_REASON_PRACTICE_QUESTIONS, ...ASSERTION_REASON_PYQS];
  const found = all.find((q) => q.id === questionId);
  if (!found) return null;
  return {
    isCorrect: found.correct_option_id === selectedOptionId,
    correctOptionId: found.correct_option_id || '',
    explanation: found.explanation || '',
  };
}
