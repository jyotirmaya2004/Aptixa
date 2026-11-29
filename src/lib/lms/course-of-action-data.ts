import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface CourseOfActionSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type CourseOfActionSubtopicKey =
  | 'feasibility_and_problem_resolution_test'
  | 'extreme_or_harsh_action_elimination'
  | 'preventive_vs_remedial_actions'
  | 'administrative_and_civic_crisis_cases'
  | 'multi_action_banking_and_upsc_pyqs';

const COA_NS_UUIDS = {
  feasibility_and_problem_resolution_test: {
    nodeId: 'a2000aaa-1111-4111-8111-111111111101',
    lessonId: 'a2000aaa-1111-4111-8111-222222222101',
    topicId: 'a2000aaa-1111-4111-8111-333333333101',
  },
  extreme_or_harsh_action_elimination: {
    nodeId: 'a2000aaa-1111-4111-8111-111111111102',
    lessonId: 'a2000aaa-1111-4111-8111-222222222102',
    topicId: 'a2000aaa-1111-4111-8111-333333333102',
  },
  preventive_vs_remedial_actions: {
    nodeId: 'a2000aaa-1111-4111-8111-111111111103',
    lessonId: 'a2000aaa-1111-4111-8111-222222222103',
    topicId: 'a2000aaa-1111-4111-8111-333333333103',
  },
  administrative_and_civic_crisis_cases: {
    nodeId: 'a2000aaa-1111-4111-8111-111111111104',
    lessonId: 'a2000aaa-1111-4111-8111-222222222104',
    topicId: 'a2000aaa-1111-4111-8111-333333333104',
  },
  multi_action_banking_and_upsc_pyqs: {
    nodeId: 'a2000aaa-1111-4111-8111-111111111105',
    lessonId: 'a2000aaa-1111-4111-8111-222222222105',
    topicId: 'a2000aaa-1111-4111-8111-333333333105',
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
): CourseOfActionSeedQuestion {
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

const STANDARD_COA_OPTS: [string, string, string, string] = [
  'Only I follows',
  'Only II follows',
  'Neither I nor II follows',
  'Both I and II follow',
];

export const COURSE_OF_ACTION_PRACTICE_QUESTIONS: CourseOfActionSeedQuestion[] = [
  buildQuestion(
    'coa-q-01',
    'Feasibility & Problem-Resolution Test',
    'easy',
    'Statement: A severe outbreak of dengue has been reported in several wards of the city.\nCourses of Action:\nI. The municipal health department should immediately launch fogging and larvicide spraying drives in affected wards.\nII. All schools and offices in the city should be permanently closed.',
    STANDARD_COA_OPTS,
    0,
    'Correct Answer: A (Only I follows). Fogging and larvicide spraying directly target mosquito breeding. Permanently closing all schools and offices is extreme and impractical.',
    ['course-of-action', 'feasibility-test']
  ),
  buildQuestion(
    'coa-q-02',
    'Extreme or Harsh Action Elimination',
    'medium',
    'Statement: Several cases of food poisoning were reported after a local street food festival.\nCourses of Action:\nI. The food safety authority should inspect the stalls, test samples, and penalize violators.\nII. Street food vending should be banned permanently across the entire country.',
    STANDARD_COA_OPTS,
    0,
    'Correct Answer: A (Only I follows). Inspection and penalizing violators is targeted and proportionate. A nationwide permanent ban is disproportionate and creates livelihood crises.',
    ['course-of-action', 'extreme-elimination']
  ),
  buildQuestion(
    'coa-q-03',
    'Preventive vs Remedial Actions',
    'medium',
    'Statement: Traffic congestion at the main railway crossing has doubled over the past year, causing frequent ambulance delays.\nCourses of Action:\nI. Traffic police should deploy additional personnel at peak hours to regulate flow.\nII. The civic body should initiate construction of a road overbridge (ROB) at the crossing.',
    STANDARD_COA_OPTS,
    3,
    'Correct Answer: D (Both I and II follow). Deploying traffic police provides immediate remedial relief, while constructing an ROB is a viable long-term preventive solution.',
    ['course-of-action', 'preventive-remedial']
  ),
  buildQuestion(
    'coa-q-04',
    'Administrative & Civic Crisis Cases',
    'medium',
    'Statement: A major cyberattack compromised customer data at a regional cooperative bank.\nCourses of Action:\nI. The bank should immediately isolate affected servers, notify customers to reset credentials, and engage forensic experts.\nII. The bank should shut down all its physical branches indefinitely.',
    STANDARD_COA_OPTS,
    0,
    'Correct Answer: A (Only I follows). Isolating servers, alerting customers, and forensic investigation directly address the cyber breach without disrupting essential banking.',
    ['course-of-action', 'civic-crisis']
  ),
  buildQuestion(
    'coa-q-05',
    'Multi-Action Banking & UPSC PYQs',
    'hard',
    'Statement: Dropout rates among girls in rural secondary schools have risen sharply over the last two years.\nCourses of Action:\nI. The state should investigate root causes such as transport, sanitation, and financial barriers.\nII. Targeted scholarships and safe transport facilities should be introduced for rural girl students.',
    STANDARD_COA_OPTS,
    3,
    'Correct Answer: D (Both I and II follow). Investigating root causes and providing targeted scholarships/transport are both constructive, feasible policy actions.',
    ['course-of-action', 'policy-action']
  ),
  buildQuestion(
    'coa-q-06',
    'Feasibility & Problem-Resolution Test',
    'easy',
    'Statement: Long queues at the city’s main passport office are causing 4-hour wait times for applicants.\nCourses of Action:\nI. The office should introduce staggered online appointment slots and open additional verification counters.\nII. Citizens should be barred from applying for new passports for six months.',
    STANDARD_COA_OPTS,
    0,
    'Correct Answer: A (Only I follows). Staggered slots and extra counters directly reduce wait times; barring citizens is extreme and impractical.',
    ['course-of-action', 'feasibility-test']
  ),
  buildQuestion(
    'coa-q-07',
    'Preventive vs Remedial Actions',
    'medium',
    'Statement: Several old residential buildings in the seismic zone have developed structural cracks.\nCourses of Action:\nI. Structural engineers should immediately inspect the buildings and evacuate unsafe structures.\nII. Strict seismic building codes should be enforced for all future constructions and retrofitting.',
    STANDARD_COA_OPTS,
    3,
    'Correct Answer: D (Both I and II follow). Immediate inspection/evacuation is remedial, while enforcing seismic codes is preventive.',
    ['course-of-action', 'preventive-remedial']
  ),
  buildQuestion(
    'coa-q-08',
    'Extreme or Harsh Action Elimination',
    'medium',
    'Statement: A few students were caught using unauthorized smartwatches during a university entrance exam.\nCourses of Action:\nI. The university should cancel the entire entrance exam for all 50,000 candidates.\nII. The caught candidates should be disqualified per exam rules and metal-detector screening tightened.',
    STANDARD_COA_OPTS,
    1,
    'Correct Answer: B (Only II follows). Disqualifying the guilty candidates and tightening screening is proportionate; cancelling the exam for 50,000 honest candidates is extreme.',
    ['course-of-action', 'extreme-elimination']
  ),
  buildQuestion(
    'coa-q-09',
    'Administrative & Civic Crisis Cases',
    'hard',
    'Statement: Urban air pollution has crossed hazardous levels due to vehicular emissions and construction dust.\nCourses of Action:\nI. Construction sites must enforce dust-suppression nets and water sprinkling.\nII. Public transport frequency should be increased to encourage commuters to leave private cars at home.',
    STANDARD_COA_OPTS,
    3,
    'Correct Answer: D (Both I and II follow). Both dust suppression at construction sites and expanding public transit directly mitigate urban air pollution.',
    ['course-of-action', 'civic-crisis']
  ),
];

export const COURSE_OF_ACTION_PYQS: PYQItem[] = [
  buildPyq(
    'coa-pyq-01',
    'IBPS PO Mains',
    2023,
    'Multi-Action Banking & UPSC PYQs',
    'Statement: A large number of people in the city are diagnosed with waterborne diseases after consuming contaminated tap water.\nCourses of Action:\nI. The municipal corporation should immediately supply safe drinking water through tankers to affected areas.\nII. The civic body should inspect and repair damaged water pipelines.',
    STANDARD_COA_OPTS,
    3,
    'Correct Answer: D (Both I and II follow). Tanker supply provides immediate relief, and pipeline repair fixes the root cause.',
    ['course-of-action', 'pyq']
  ),
  buildPyq(
    'coa-pyq-02',
    'SBI PO Mains',
    2022,
    'Extreme or Harsh Action Elimination',
    'Statement: Despite repeated warnings, a factory continues to discharge untreated chemical waste into a nearby river.\nCourses of Action:\nI. The pollution control board should immediately suspend the factory’s operating license until treatment plants are installed.\nII. The government should arrest all factory workers.',
    STANDARD_COA_OPTS,
    0,
    'Correct Answer: A (Only I follows). Suspending the operating license targets the erring management; arresting all workers is unjust and irrelevant.',
    ['course-of-action', 'pyq']
  ),
  buildPyq(
    'coa-pyq-03',
    'RRB NTPC CBT-2',
    2022,
    'Feasibility & Problem-Resolution Test',
    'Statement: Frequent derailments of goods trains have been reported on a particular hilly railway section.\nCourses of Action:\nI. Railway engineers should conduct a thorough track and signalling audit of the section.\nII. All train services on that route should be cancelled permanently.',
    STANDARD_COA_OPTS,
    0,
    'Correct Answer: A (Only I follows). Auditing tracks and signalling resolves the safety issue; permanent cancellation is extreme.',
    ['course-of-action', 'pyq']
  ),
  buildPyq(
    'coa-pyq-04',
    'IBPS Clerk Mains',
    2021,
    'Preventive vs Remedial Actions',
    'Statement: Online banking frauds involving phishing links have increased by 40% in the last six months.\nCourses of Action:\nI. Banks should run regular customer awareness campaigns about not sharing OTPs or clicking unknown links.\nII. Banks should strengthen two-factor authentication and real-time fraud detection.',
    STANDARD_COA_OPTS,
    3,
    'Correct Answer: D (Both I and II follow). Both customer awareness and technical security upgrades are practical, complementary measures.',
    ['course-of-action', 'pyq']
  ),
  buildPyq(
    'coa-pyq-05',
    'UPSC CSAT',
    2020,
    'Administrative & Civic Crisis Cases',
    'Statement: Groundwater levels in several agricultural districts have fallen to critical depths.\nCourses of Action:\nI. Farmers should be incentivized to adopt micro-irrigation (drip/sprinkler) and less water-intensive crops.\nII. Borewell drilling should be regulated with strict licensing and rainwater harvesting.',
    STANDARD_COA_OPTS,
    3,
    'Correct Answer: D (Both I and II follow). Demand-side efficiency (micro-irrigation) and supply-side regulation (rainwater harvesting/licensing) both address groundwater depletion.',
    ['course-of-action', 'pyq']
  ),
  buildPyq(
    'coa-pyq-06',
    'IBPS PO Mains',
    2021,
    'Multi-Action Banking & UPSC PYQs',
    'Statement: Non-performing assets (NPAs) in the MSME lending portfolio of public sector banks have risen by 12%.\nCourses of Action:\nI. Banks should strengthen credit appraisal and early-warning monitoring systems for MSME loans.\nII. Banks should completely stop lending to all MSMEs.',
    STANDARD_COA_OPTS,
    0,
    'Correct Answer: A (Only I follows). Strengthening credit appraisal and monitoring reduces defaults; halting all MSME lending harms the economy.',
    ['course-of-action', 'pyq']
  ),
  buildPyq(
    'coa-pyq-07',
    'SBI Clerk Mains',
    2022,
    'Feasibility & Problem-Resolution Test',
    'Statement: A sudden strike by sanitation workers has led to garbage piling up across residential neighborhoods.\nCourses of Action:\nI. The civic body should hold urgent talks with union leaders to resolve grievances.\nII. Temporary contingency teams should be deployed to clear biomedical and high-risk waste.',
    STANDARD_COA_OPTS,
    3,
    'Correct Answer: D (Both I and II follow). Dialogue resolves the strike while contingency clearance prevents public health hazards.',
    ['course-of-action', 'pyq']
  ),
];

export interface CourseOfActionSubtopicBundle {
  key: CourseOfActionSubtopicKey;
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
      subtitle: 'Course of Action Framework',
      content: { heroStatement: coreRule, explanation: coreRule },
    },
    {
      id: `${title.toLowerCase().replace(/\s+/g, '-')}-seq-2`,
      type: 'exam_trap' as const,
      title: 'Common Exam Trap',
      subtitle: 'Harsh or Irrelevant Actions',
      content: { heroStatement: trap, explanation: trap },
    },
  ];
}

function makeSubtopicTasks(key: CourseOfActionSubtopicKey): InteractiveTaskItem[] {
  return [
    {
      id: `${key}-task-1`,
      type: 'conclusion_validation' as const,
      title: 'Quick Check',
      data: { explanation: 'Verify the logical relationship before selecting.' },
      instructions: 'Problem: Rising road accidents at night on a highway. Action: Install LED streetlights and reflective signage.',
    },
  ];
}

export const COURSE_OF_ACTION_SUBTOPIC_BUNDLES: Record<CourseOfActionSubtopicKey, CourseOfActionSubtopicBundle> = {
  feasibility_and_problem_resolution_test: {
    key: 'feasibility_and_problem_resolution_test',
    ...COA_NS_UUIDS.feasibility_and_problem_resolution_test,
    title: 'Feasibility & Problem-Resolution Test',
    slug: 'feasibility-and-problem-resolution-test',
    visualSequences: makeSubtopicSequences(
      'Feasibility & Problem-Resolution Test',
      'Every valid course of action must be administratively, financially, and legally feasible within real-world constraints.',
      'Idealistic or vague wishes without an actionable mechanism do not qualify as valid courses of action.'
    ),
    tasks: makeSubtopicTasks('feasibility_and_problem_resolution_test'),
  },
  extreme_or_harsh_action_elimination: {
    key: 'extreme_or_harsh_action_elimination',
    ...COA_NS_UUIDS.extreme_or_harsh_action_elimination,
    title: 'Extreme or Harsh Action Elimination',
    slug: 'extreme-or-harsh-action-elimination',
    visualSequences: makeSubtopicSequences(
      'Extreme or Harsh Action Elimination',
      'Eliminate actions that impose blanket bans, permanent closures, or disproportionate punishments on innocent parties.',
      'Watch for words like "permanently ban", "dismiss all", or "shut down completely".'
    ),
    tasks: makeSubtopicTasks('extreme_or_harsh_action_elimination'),
  },
  preventive_vs_remedial_actions: {
    key: 'preventive_vs_remedial_actions',
    ...COA_NS_UUIDS.preventive_vs_remedial_actions,
    title: 'Preventive vs Remedial Actions',
    slug: 'preventive-vs-remedial-actions',
    visualSequences: makeSubtopicSequences(
      'Preventive vs Remedial Actions',
      'Both immediate remedial steps (relief, containment) and long-term preventive steps (audits, infrastructure) can validly follow together.',
      'Do not reject a long-term solution just because an immediate relief action is also listed.'
    ),
    tasks: makeSubtopicTasks('preventive_vs_remedial_actions'),
  },
  administrative_and_civic_crisis_cases: {
    key: 'administrative_and_civic_crisis_cases',
    ...COA_NS_UUIDS.administrative_and_civic_crisis_cases,
    title: 'Administrative & Civic Crisis Cases',
    slug: 'administrative-and-civic-crisis-cases',
    visualSequences: makeSubtopicSequences(
      'Administrative & Civic Crisis Cases',
      'In civic crises (epidemics, cyber breaches, floods), prioritize containment, investigation, and public communication.',
      'Avoid actions that cause panic or halt essential public services unnecessarily.'
    ),
    tasks: makeSubtopicTasks('administrative_and_civic_crisis_cases'),
  },
  multi_action_banking_and_upsc_pyqs: {
    key: 'multi_action_banking_and_upsc_pyqs',
    ...COA_NS_UUIDS.multi_action_banking_and_upsc_pyqs,
    title: 'Multi-Action Banking & UPSC PYQs',
    slug: 'multi-action-banking-and-upsc-pyqs',
    visualSequences: makeSubtopicSequences(
      'Multi-Action Banking & UPSC PYQs',
      'Banking Mains and UPSC CSAT test balanced policy responses combining awareness, regulation, and technical safeguards.',
      'Always evaluate each course of action independently against the given problem.'
    ),
    tasks: makeSubtopicTasks('multi_action_banking_and_upsc_pyqs'),
  },
};

export function getCourseOfActionQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): { isCorrect: boolean; correctOptionId: string; explanation: string } | null {
  const all = [...COURSE_OF_ACTION_PRACTICE_QUESTIONS, ...COURSE_OF_ACTION_PYQS];
  const found = all.find((q) => q.id === questionId);
  if (!found) return null;
  return {
    isCorrect: found.correct_option_id === selectedOptionId,
    correctOptionId: found.correct_option_id || '',
    explanation: found.explanation || '',
  };
}
