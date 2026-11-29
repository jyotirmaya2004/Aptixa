import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface CauseEffectSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type CauseEffectSubtopicKey =
  | 'direct_cause_and_immediate_effect'
  | 'common_cause_and_independent_causes'
  | 'reverse_causality_and_temporal_order'
  | 'multi_factor_and_economic_causality'
  | 'exam_case_pairs_and_elimination';

const CE_NS_UUIDS = {
  direct_cause_and_immediate_effect: {
    nodeId: 'a2000888-1111-4111-8111-111111111101',
    lessonId: 'a2000888-1111-4111-8111-222222222101',
    topicId: 'a2000888-1111-4111-8111-333333333101',
  },
  common_cause_and_independent_causes: {
    nodeId: 'a2000888-1111-4111-8111-111111111102',
    lessonId: 'a2000888-1111-4111-8111-222222222102',
    topicId: 'a2000888-1111-4111-8111-333333333102',
  },
  reverse_causality_and_temporal_order: {
    nodeId: 'a2000888-1111-4111-8111-111111111103',
    lessonId: 'a2000888-1111-4111-8111-222222222103',
    topicId: 'a2000888-1111-4111-8111-333333333103',
  },
  multi_factor_and_economic_causality: {
    nodeId: 'a2000888-1111-4111-8111-111111111104',
    lessonId: 'a2000888-1111-4111-8111-222222222104',
    topicId: 'a2000888-1111-4111-8111-333333333104',
  },
  exam_case_pairs_and_elimination: {
    nodeId: 'a2000888-1111-4111-8111-111111111105',
    lessonId: 'a2000888-1111-4111-8111-222222222105',
    topicId: 'a2000888-1111-4111-8111-333333333105',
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
): CauseEffectSeedQuestion {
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

const STANDARD_CE_OPTS: [string, string, string, string] = [
  'Statement I is the cause and Statement II is its effect',
  'Statement II is the cause and Statement I is its effect',
  'Both Statements I and II are effects of independent causes',
  'Both Statements I and II are effects of some common cause',
];

export const CAUSE_EFFECT_PRACTICE_QUESTIONS: CauseEffectSeedQuestion[] = [
  buildQuestion(
    'ce-q-01',
    'Direct Cause & Immediate Effect',
    'easy',
    'Statement I: Heavy unseasonal rainfall lashed the coastal district for 48 hours.\nStatement II: Several low-lying residential areas in the district were flooded, forcing temporary evacuation.',
    STANDARD_CE_OPTS,
    0,
    'Correct Answer: A. Intense 48-hour rainfall directly leads to waterlogging and flooding in low-lying areas. Therefore, Statement I is the cause and Statement II is its immediate effect.',
    ['cause-effect', 'direct-causality']
  ),
  buildQuestion(
    'ce-q-02',
    'Direct Cause & Immediate Effect',
    'easy',
    'Statement I: The municipal corporation hiked parking fees in the central business district by 200%.\nStatement II: Commuters increasingly shifted to metro rail and bus services for daily travel to the central district.',
    STANDARD_CE_OPTS,
    0,
    'Correct Answer: A. A steep hike in private vehicle parking fees makes driving costly, directly prompting commuters to shift to public transit.',
    ['cause-effect', 'direct-causality']
  ),
  buildQuestion(
    'ce-q-03',
    'Reverse Causality & Temporal Order',
    'medium',
    'Statement I: Many IT companies reported a 15% rise in employee attrition during the last quarter.\nStatement II: Global tech firms announced aggressive hiring drives with 30% salary hikes in the preceding quarter.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. Aggressive hiring with higher pay in the preceding quarter (Statement II) induced employees to leave their current firms, resulting in higher attrition (Statement I).',
    ['cause-effect', 'reverse-causality']
  ),
  buildQuestion(
    'ce-q-04',
    'Common Cause & Independent Causes',
    'medium',
    'Statement I: Prices of tomatoes and onions surged by 60% in local retail markets this week.\nStatement II: Supply of fresh leafy vegetables to urban wholesale mandis dropped sharply.',
    STANDARD_CE_OPTS,
    3,
    'Correct Answer: D. Both price surges in tomatoes/onions and reduced supply of leafy vegetables point to a shared underlying cause, such as crop damage from adverse weather or a transport strike.',
    ['cause-effect', 'common-cause']
  ),
  buildQuestion(
    'ce-q-05',
    'Common Cause & Independent Causes',
    'medium',
    'Statement I: The state government declared a public holiday on account of a regional festival.\nStatement II: A major software firm announced its quarterly dividend payout.',
    STANDARD_CE_OPTS,
    2,
    'Correct Answer: C. A government festival holiday and a private company dividend announcement have no causal link and do not stem from a common cause; they are effects of independent causes.',
    ['cause-effect', 'independent-causes']
  ),
  buildQuestion(
    'ce-q-06',
    'Multi-Factor & Economic Causality',
    'medium',
    'Statement I: The central bank raised the repo rate by 50 basis points.\nStatement II: Commercial banks increased interest rates on home and auto loans.',
    STANDARD_CE_OPTS,
    0,
    'Correct Answer: A. When the central bank raises the repo rate, borrowing costs for commercial banks rise, directly causing them to hike retail loan interest rates.',
    ['cause-effect', 'economic-causality']
  ),
  buildQuestion(
    'ce-q-07',
    'Multi-Factor & Economic Causality',
    'hard',
    'Statement I: Domestic airlines reduced ticket fares on major trunk routes by 20%.\nStatement II: Aviation turbine fuel (ATF) prices fell to a three-year low in the international market.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. Lower ATF prices (Statement II) reduce airline operating costs, enabling airlines to cut ticket fares (Statement I).',
    ['cause-effect', 'economic-causality']
  ),
  buildQuestion(
    'ce-q-08',
    'Exam Case Pairs & Elimination',
    'hard',
    'Statement I: The university postponed all semester examinations by two weeks.\nStatement II: Heavy snowfall blocked major highways connecting the university town to nearby districts.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. Blocked highways due to heavy snowfall prevented students and staff from reaching campus, causing the university to postpone examinations.',
    ['cause-effect', 'exam-case-pairs']
  ),
  buildQuestion(
    'ce-q-09',
    'Direct Cause & Immediate Effect',
    'easy',
    'Statement I: A major telecom operator launched unlimited 5G data plans at zero extra cost.\nStatement II: Mobile data consumption per subscriber doubled within three months.',
    STANDARD_CE_OPTS,
    0,
    'Correct Answer: A. Offering unlimited 5G data at zero extra cost directly incentivized subscribers to consume significantly more mobile data.',
    ['cause-effect', 'direct-causality']
  ),
  buildQuestion(
    'ce-q-10',
    'Common Cause & Independent Causes',
    'medium',
    'Statement I: Coastal fishermen were advised not to venture into the sea for 72 hours.\nStatement II: All ferry services between the mainland and island settlements were suspended.',
    STANDARD_CE_OPTS,
    3,
    'Correct Answer: D. Both the fishermen advisory and ferry suspension are precautionary effects of a common cause (such as a cyclonic storm warning).',
    ['cause-effect', 'common-cause']
  ),
  buildQuestion(
    'ce-q-11',
    'Reverse Causality & Temporal Order',
    'medium',
    'Statement I: E-commerce platforms reported a 45% jump in smartphone sales during October.\nStatement II: Major banks offered 10% instant cashback and zero-cost EMI on festival-season electronics purchases.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. Bank cashback and zero-cost EMI offers (Statement II) lowered the effective purchase barrier, driving the surge in smartphone sales (Statement I).',
    ['cause-effect', 'reverse-causality']
  ),
  buildQuestion(
    'ce-q-12',
    'Multi-Factor & Economic Causality',
    'hard',
    'Statement I: Export of basmati rice from the country declined by 25% this quarter.\nStatement II: The government imposed a minimum export price (MEP) on basmati rice to curb domestic inflation.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. Imposing a minimum export price (Statement II) made exports less competitive globally, causing export volumes to decline (Statement I).',
    ['cause-effect', 'economic-causality']
  ),
  buildQuestion(
    'ce-q-13',
    'Common Cause & Independent Causes',
    'easy',
    'Statement I: A leading software company opened a new R&D center in Hyderabad.\nStatement II: The national cricket team won the bilateral T20 series.',
    STANDARD_CE_OPTS,
    2,
    'Correct Answer: C. Corporate expansion in Hyderabad and a cricket series victory are unrelated events caused by independent factors.',
    ['cause-effect', 'independent-causes']
  ),
  buildQuestion(
    'ce-q-14',
    'Direct Cause & Immediate Effect',
    'medium',
    'Statement I: The state transport department made FASTag mandatory at all toll plazas.\nStatement II: Average waiting time for vehicles at highway toll plazas dropped from 12 minutes to under 2 minutes.',
    STANDARD_CE_OPTS,
    0,
    'Correct Answer: A. Mandatory electronic toll collection via FASTag (Statement I) eliminated cash-handling delays, directly reducing toll plaza waiting times (Statement II).',
    ['cause-effect', 'direct-causality']
  ),
  buildQuestion(
    'ce-q-15',
    'Exam Case Pairs & Elimination',
    'hard',
    'Statement I: Several private coaching institutes shifted their classes entirely online.\nStatement II: Commercial office rents in the city’s education hub rose by 40% in a single year.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. A steep 40% rise in commercial rents (Statement II) made physical classrooms unviable, prompting institutes to shift online (Statement I).',
    ['cause-effect', 'exam-case-pairs']
  ),
];

export const CAUSE_EFFECT_PYQS: PYQItem[] = [
  buildPyq(
    'ce-pyq-01',
    'IBPS PO Prelims',
    2023,
    'Direct Cause & Immediate Effect',
    'Statement I: The prices of petrol and diesel in the domestic market have remained unchanged for the past few months.\nStatement II: The crude oil prices in the international market have gone up substantially in the last few months.',
    [
      'Statement I is the cause and Statement II is its effect',
      'Statement II is the cause and Statement I is its effect',
      'Both Statements I and II are independent causes',
      'Both Statements I and II are effects of independent causes',
    ],
    3,
    'Correct Answer: D (Both are effects of independent causes). Domestic fuel prices remaining unchanged (due to government/OMC pricing policy) and international crude oil rising (due to global supply-demand) are effects of separate, independent factors.',
    ['cause-effect', 'pyq']
  ),
  buildPyq(
    'ce-pyq-02',
    'SBI PO Mains',
    2022,
    'Common Cause & Independent Causes',
    'Statement I: The literacy rate in the district has been increasing for the last four years.\nStatement II: The district administration has conducted extensive training programmes for workers involved in the literacy drive.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. Extensive training programmes by the district administration (Statement II) improved the effectiveness of the literacy drive, directly causing the literacy rate to rise (Statement I).',
    ['cause-effect', 'pyq']
  ),
  buildPyq(
    'ce-pyq-03',
    'RRB NTPC CBT-2',
    2022,
    'Direct Cause & Immediate Effect',
    'Statement I: The local traders association called for a one-day bandh in the city.\nStatement II: The municipal authority decided to seal all unauthorized commercial establishments.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. The municipal decision to seal unauthorized shops (Statement II) provoked the traders association to call a bandh (Statement I).',
    ['cause-effect', 'pyq']
  ),
  buildPyq(
    'ce-pyq-04',
    'SSC CGL Tier-II',
    2023,
    'Common Cause & Independent Causes',
    'Statement I: Police resorted to lathi-charge to disperse an unruly mob.\nStatement II: The civic administration imposed Section 144 in the sensitive area.',
    STANDARD_CE_OPTS,
    3,
    'Correct Answer: D. Both police lathi-charge and imposition of Section 144 are administrative/law-and-order responses to a common cause: escalating communal or civil unrest in the area.',
    ['cause-effect', 'pyq']
  ),
  buildPyq(
    'ce-pyq-05',
    'IBPS Clerk Mains',
    2021,
    'Multi-Factor & Economic Causality',
    'Statement I: Rural households reported higher disposable income this season.\nStatement II: The country received a well-distributed monsoon leading to a bumper kharif harvest.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. A well-distributed monsoon and bumper harvest (Statement II) boosted agricultural earnings, resulting in higher rural disposable income (Statement I).',
    ['cause-effect', 'pyq']
  ),
  buildPyq(
    'ce-pyq-06',
    'UPSC CSAT',
    2021,
    'Reverse Causality & Temporal Order',
    'Statement I: Air quality index (AQI) in the metro city deteriorated to the severe category.\nStatement II: Hospitals recorded a sharp spike in patients complaining of acute respiratory distress.',
    STANDARD_CE_OPTS,
    0,
    'Correct Answer: A. Severe air pollution (Statement I) directly triggers respiratory illnesses, leading to the spike in hospital visits (Statement II).',
    ['cause-effect', 'pyq']
  ),
  buildPyq(
    'ce-pyq-07',
    'IBPS PO Mains',
    2022,
    'Common Cause & Independent Causes',
    'Statement I: The government has decided to make all primary schools in rural areas residential.\nStatement II: The dropout rate of students from rural primary schools has been alarmingly high.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. Alarmingly high dropout rates (Statement II) prompted the government to convert rural primary schools into residential ones (Statement I).',
    ['cause-effect', 'pyq']
  ),
  buildPyq(
    'ce-pyq-08',
    'SBI Clerk Mains',
    2023,
    'Direct Cause & Immediate Effect',
    'Statement I: Majority of the citizens in the locality decided to install rooftop solar panels.\nStatement II: The state electricity board announced a 50% subsidy on residential solar installations.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. The 50% subsidy (Statement II) incentivized citizens to install rooftop solar panels (Statement I).',
    ['cause-effect', 'pyq']
  ),
  buildPyq(
    'ce-pyq-09',
    'RRB ALP',
    2022,
    'Common Cause & Independent Causes',
    'Statement I: The school management decided to prepone the summer vacation by two weeks.\nStatement II: Daytime temperatures in the region crossed 46°C for five consecutive days.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. Extreme heatwave conditions (Statement II) forced the school management to prepone summer vacation (Statement I).',
    ['cause-effect', 'pyq']
  ),
  buildPyq(
    'ce-pyq-10',
    'SSC CPO',
    2023,
    'Multi-Factor & Economic Causality',
    'Statement I: Domestic steel manufacturers reported record quarterly profits.\nStatement II: Infrastructure spending by the government increased by 30% this fiscal year.',
    STANDARD_CE_OPTS,
    1,
    'Correct Answer: B. Higher government infrastructure spending (Statement II) boosted steel demand, resulting in record profits (Statement I).',
    ['cause-effect', 'pyq']
  ),
];

export interface CauseEffectSubtopicBundle {
  key: CauseEffectSubtopicKey;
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
      subtitle: 'Cause & Effect Logic',
      content: { heroStatement: coreRule, explanation: coreRule },
    },
    {
      id: `${title.toLowerCase().replace(/\s+/g, '-')}-seq-2`,
      type: 'exam_trap' as const,
      title: 'Common Exam Trap',
      subtitle: 'Correlation vs Causation',
      content: { heroStatement: trap, explanation: trap },
    },
  ];
}

function makeSubtopicTasks(key: CauseEffectSubtopicKey): InteractiveTaskItem[] {
  return [
    {
      id: `${key}-task-1`,
      type: 'conclusion_validation' as const,
      title: 'Quick Check',
      data: { explanation: 'Verify the logical relationship before selecting.' },
      instructions: 'Evaluate: "I: Power supply failed across the city. II: Metro train services were suspended for 2 hours."',
    },
  ];
}

export const CAUSE_EFFECT_SUBTOPIC_BUNDLES: Record<CauseEffectSubtopicKey, CauseEffectSubtopicBundle> = {
  direct_cause_and_immediate_effect: {
    key: 'direct_cause_and_immediate_effect',
    ...CE_NS_UUIDS.direct_cause_and_immediate_effect,
    title: 'Direct Cause & Immediate Effect',
    slug: 'direct-cause-and-immediate-effect',
    visualSequences: makeSubtopicSequences(
      'Direct Cause & Immediate Effect',
      'A direct cause is an event or action that immediately and necessarily produces a measurable outcome in the second statement.',
      'Do not confuse a mere chronological sequence with causation unless there is a clear logical mechanism.'
    ),
    tasks: makeSubtopicTasks('direct_cause_and_immediate_effect'),
  },
  common_cause_and_independent_causes: {
    key: 'common_cause_and_independent_causes',
    ...CE_NS_UUIDS.common_cause_and_independent_causes,
    title: 'Common Cause & Independent Causes',
    slug: 'common-cause-and-independent-causes',
    visualSequences: makeSubtopicSequences(
      'Common Cause & Independent Causes',
      'When two statements share a domain (e.g., both prices rise, or both schools and offices close) without one causing the other, look for a common underlying cause.',
      'If two statements belong to unrelated domains, they are effects of independent causes.'
    ),
    tasks: makeSubtopicTasks('common_cause_and_independent_causes'),
  },
  reverse_causality_and_temporal_order: {
    key: 'reverse_causality_and_temporal_order',
    ...CE_NS_UUIDS.reverse_causality_and_temporal_order,
    title: 'Reverse Causality & Temporal Order',
    slug: 'reverse-causality-and-temporal-order',
    visualSequences: makeSubtopicSequences(
      'Reverse Causality & Temporal Order',
      'Statement II can be the cause of Statement I. Always check which event happened first or triggered the other.',
      'Never assume Statement I is always the cause just because it appears first.'
    ),
    tasks: makeSubtopicTasks('reverse_causality_and_temporal_order'),
  },
  multi_factor_and_economic_causality: {
    key: 'multi_factor_and_economic_causality',
    ...CE_NS_UUIDS.multi_factor_and_economic_causality,
    title: 'Multi-Factor & Economic Causality',
    slug: 'multi-factor-and-economic-causality',
    visualSequences: makeSubtopicSequences(
      'Multi-Factor & Economic Causality',
      'Policy changes (repo rate, tariffs, subsidies) act as upstream causes for market pricing, consumer demand, and corporate behavior.',
      'Check if both statements are parallel responses to a macro-economic shock.'
    ),
    tasks: makeSubtopicTasks('multi_factor_and_economic_causality'),
  },
  exam_case_pairs_and_elimination: {
    key: 'exam_case_pairs_and_elimination',
    ...CE_NS_UUIDS.exam_case_pairs_and_elimination,
    title: 'Exam Case Pairs & Elimination',
    slug: 'exam-case-pairs-and-elimination',
    visualSequences: makeSubtopicSequences(
      'Exam Case Pairs & Elimination',
      'Use the 2-step elimination: (1) Test I -> II, (2) Test II -> I, (3) If neither, test Common Cause vs Independent Causes.',
      'Read option wording carefully—some exams swap "independent causes" and "effects of independent causes".'
    ),
    tasks: makeSubtopicTasks('exam_case_pairs_and_elimination'),
  },
};

export function getCauseEffectQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): { isCorrect: boolean; correctOptionId: string; explanation: string } | null {
  const all = [...CAUSE_EFFECT_PRACTICE_QUESTIONS, ...CAUSE_EFFECT_PYQS];
  const found = all.find((q) => q.id === questionId);
  if (!found) return null;
  return {
    isCorrect: found.correct_option_id === selectedOptionId,
    correctOptionId: found.correct_option_id || '',
    explanation: found.explanation || '',
  };
}
