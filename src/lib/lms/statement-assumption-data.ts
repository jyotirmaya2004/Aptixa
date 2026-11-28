import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface StatementAssumptionSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type StatementAssumptionSubtopicKey =
  | 'negation_test_and_implicit_presuppositions'
  | 'advertisements_appeals_and_warnings'
  | 'government_policies_and_executive_decisions'
  | 'extreme_quantifiers_restatement_and_comparison'
  | 'csat_passage_and_multi_clue_assumptions';

const SA_NS_UUIDS = {
  negation_test_and_implicit_presuppositions: {
    nodeId: 'a2000555-1111-4111-8111-111111111101',
    lessonId: 'a2000555-1111-4111-8111-222222222101',
    topicId: 'a2000555-1111-4111-8111-333333333101',
  },
  advertisements_appeals_and_warnings: {
    nodeId: 'a2000555-1111-4111-8111-111111111102',
    lessonId: 'a2000555-1111-4111-8111-222222222102',
    topicId: 'a2000555-1111-4111-8111-333333333102',
  },
  government_policies_and_executive_decisions: {
    nodeId: 'a2000555-1111-4111-8111-111111111103',
    lessonId: 'a2000555-1111-4111-8111-222222222103',
    topicId: 'a2000555-1111-4111-8111-333333333103',
  },
  extreme_quantifiers_restatement_and_comparison: {
    nodeId: 'a2000555-1111-4111-8111-111111111104',
    lessonId: 'a2000555-1111-4111-8111-222222222104',
    topicId: 'a2000555-1111-4111-8111-333333333104',
  },
  csat_passage_and_multi_clue_assumptions: {
    nodeId: 'a2000555-1111-4111-8111-111111111105',
    lessonId: 'a2000555-1111-4111-8111-222222222105',
    topicId: 'a2000555-1111-4111-8111-333333333105',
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
): StatementAssumptionSeedQuestion {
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

const OPT_IMPLICIT: [string, string, string, string] = [
  'Only assumption I is implicit',
  'Only assumption II is implicit',
  'Both assumptions I and II are implicit',
  'Neither assumption I nor II is implicit',
];

// ─── Chapter Overview Slides & Tasks (Statement & Assumption) ─────────────────

export const STATEMENT_ASSUMPTION_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'sa-ch-1',
    type: 'concept_hook',
    title: 'Uncovering the Author’s Unstated Foundation',
    subtitle: 'Backward Reasoning From Statement to Presupposition',
    content: {
      heroStatement:
        'An Assumption sits behind the speaker’s words: it is the hidden premise taken for granted without which the stated sentence loses purpose or logical force.',
      explanation:
        'Unlike a Conclusion (which looks forward from stated evidence), an Assumption reveals what the speaker ALREADY believes to be true when uttering the statement.',
    },
  },
  {
    id: 'sa-ch-2',
    type: 'relationship_viz',
    title: 'Four Pillars of Statement–Assumption Logic',
    subtitle: 'Separating Implicit Beliefs From False Distractors',
    content: {
      heroStatement:
        'Explore the four structural rules governing notices, ads, policies, and CSAT arguments.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'All Statement-Assumption Mechanics',
        cases: [
          {
            id: 'sa-case-neg',
            label: '1. The Negation Test',
            badge: 'Golden Criterion',
            rule: 'Negate the candidate assumption mentally: if the original statement collapses into absurdity or pointlessness, the assumption IS implicit.',
            example: '"Buy Umbrella X for monsoon protection" collapses if people never care about staying dry.',
            color: 'navy',
          },
          {
            id: 'sa-case-notice',
            label: '2. Notices, Appeals & Ads',
            badge: 'Response Expected',
            rule: 'Public notices assume citizens read signs and heed warnings; ads assume buyers respond positively to the advertised benefit.',
            example: '"Do not smoke on platform" assumes warnings help deter platform smoking.',
            color: 'blue',
          },
          {
            id: 'sa-case-restate',
            label: '3. Restatement Rejection',
            badge: 'Not Unstated!',
            rule: 'A statement merely paraphrasing what is already printed explicitly in the prompt is NOT an assumption — an assumption stays unstated.',
            example: '"Prices rose 10%" cannot assume "Prices are higher than before" (that is a restatement/conclusion).',
            color: 'emerald',
          },
          {
            id: 'sa-case-extreme',
            label: '4. Extreme & External Filters',
            badge: 'Reject Only / All',
            rule: 'Reject assumptions introducing "only", "all", "nobody", competitor rankings, or guaranteed 100% perfection unless explicitly required.',
            example: '"Drink Milk for calcium" assumes milk provides calcium, NOT "Only milk contains calcium."',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sa-ch-3',
    type: 'formula_rule',
    title: 'The Assumption Negation Test Formula',
    subtitle: 'Instant 5-Second Filter',
    content: {
      heroStatement: 'Implicit Assumption <==> Negation Breaks Statement Logic',
      governingFormula: 'Step 1: Unstated? -> Step 2: Negate A -> Step 3: Statement Collapses? ==> Implicit',
      formulaVariables: [
        { symbol: 'Unstated', meaning: 'Must be taken for granted behind the scenes, not a verbatim copy of text.' },
        { symbol: 'Negate A', meaning: 'Flip the candidate assumption ("people may respond" -> "nobody ever responds").' },
        { symbol: 'Collapse', meaning: 'If negating A renders the announcement/decision futile, A IS implicit.' },
      ],
      whenToUse: 'Apply to every assumption option after verifying scope matches the speaker’s point of view.',
      whenNotToUse: 'Do NOT use to validate external future consequences — check only what the SPEAKER presupposed.',
    },
  },
  {
    id: 'sa-ch-4',
    type: 'comparison',
    title: 'Speaker’s Presupposition vs Listener’s Conclusion',
    subtitle: 'Preventing Forward/Backward Confusion',
    content: {
      heroStatement: 'Assumptions Sit Behind; Conclusions Follow Ahead',
      comparisonLeft: {
        title: 'Valid Implicit Assumption (Before Speech)',
        items: [
          'Held true in the speaker’s mind before publishing/speaking',
          'Required for the appeal, warning, or policy to make practical sense',
          'Uses realistic calibrated scope ("many people", "may heed", "capable of")',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Invalid Assumption Traps (Reject)',
        items: [
          'Future policy guarantee ("Corruption will vanish 100% next month")',
          'Exclusivity ("Only our product works", "No rival exists")',
          'External Course of Action ("Government should fire ministers")',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sa-ch-5',
    type: 'exam_trap',
    title: 'Two Fatal Assumption Traps',
    subtitle: 'Over-Negating "Some" & Treating Conclusions as Assumptions',
    content: {
      trapInsight: {
        trapName: 'Confusing Restatement Conclusions or Universal Absolutes With Assumptions',
        fallacyExplanation:
          'From "A metro line opened to ease highway congestion", students accept "Highway traffic dropped to zero immediately" (unwarranted perfection) or "All commuters abandoned buses forever" (extreme absolute). Neither is required by the planner!',
        correctReasoning:
          'Planners only assume the metro line CAN ease congestion and commuters are willing to switch to metro — never zero highway cars.',
        howToEvade:
          'Ask: "Can the planner speak this sentence reasonably even if only partial improvement happens?" If yes, reject absolute guarantees.',
        speedRule: 'Planners assume efficacy/feasibility; they NEVER assume 100% guaranteed elimination unless stated.',
      },
    },
  },
  {
    id: 'sa-ch-6',
    type: 'worked_example',
    title: 'Walkthrough: SSC / IBPS Assumption Test',
    subtitle: 'Evaluating Speaker Intent',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Please drop your mobile phones at Locker Desk before entering the examination hall." Assumptions: I. Some examinees may carry mobile phones to the exam center. II. Nobody brings pens inside the examination hall.',
        steps: [
          {
            stepNumber: 1,
            title: 'Apply Negation Test to Assumption I',
            explanation: 'If zero examinees ever carried mobile phones to the center, staffing a Locker Desk for phones would be pointless -> I is implicit.',
          },
          {
            stepNumber: 2,
            title: 'Evaluate Assumption II',
            explanation: 'Pens are completely unmentioned and unrelated -> II is not implicit.',
          },
        ],
        finalAnswer: 'Only assumption I is implicit.',
      },
    },
  },
  {
    id: 'sa-ch-7',
    type: 'active_recall',
    title: 'Active Recall: Exclusivity Trap Check',
    subtitle: 'Apply the Negation Test',
    content: {
      recallChallenge: {
        prompt: 'Judge whether each assumption is implicit:',
        question:
          'Statement: "Enroll in Workshop W for crisp interview communication skills." Assumption I: Some learners wish to improve interview communication skills. Assumption II: Only Workshop W teaches communication skills effectively.',
        hint: 'Ask what happens if Assumption I or II is negated.',
        answer: 'Only assumption I is implicit.',
        explanation:
          'Negating I ("nobody wants to improve") destroys the pitch (implicit). Negating II ("other good workshops also exist") leaves advertising Workshop W completely sensible (not implicit).',
      },
    },
  },
  {
    id: 'sa-ch-8',
    type: 'concept_summary',
    title: 'Statement & Assumption Mastery Blueprint',
    subtitle: 'Precision Checklist',
    content: {
      summaryData: {
        mainConcept: 'Implicit Presupposition & Speaker Perspective',
        governingRule:
          'Accept unstated beliefs necessary for the statement’s purpose (Negation Test); reject restatements, absolutes ("only/all/never"), and unrelated future predictions.',
        importantExample:
          '"Warning: Wet Floor" assumes pedestrians read notices and wet floors risk slipping — never that "Every walker will fall."',
        keyTakeaway:
          'Think FROM the speaker before speaking, NOT from an outside critic.',
      },
    },
  },
];

export const STATEMENT_ASSUMPTION_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sa-ch-task-1',
    type: 'match',
    title: 'Match Candidate Statement to Assumption Verdict',
    instructions: 'Pair each candidate assumption type with its standard competitive-exam verdict.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Unstated prerequisite required by notice', right: 'Implicit (passes Negation Test)' },
        { id: 'm2', left: '"Only our brand can solve this"', right: 'Not implicit (unwarranted exclusivity)' },
        { id: 'm3', left: 'Literal repetition of prompt words', right: 'Not implicit (restatement, not assumption)' },
        { id: 'm4', left: '"Authorities hope policy curbs X"', right: 'Implicit (desired efficacy presumed)' },
      ],
      explanation: 'Recognizing recurring patterns avoids guessing on borderline choices.',
    },
  },
  {
    id: 'sa-ch-task-2',
    type: 'ordering',
    title: 'Order the Negation Test Procedure',
    instructions: 'Arrange the 4 steps to test any candidate assumption cleanly.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Read the statement from the speaker or issuer’s exact standpoint', correctOrder: 1 },
        { id: 'o2', text: 'Check whether candidate A merely copies stated facts (reject restatement)', correctOrder: 2 },
        { id: 'o3', text: 'Mentally negate A ("Some respond" -> "Nobody responds")', correctOrder: 3 },
        { id: 'o4', text: 'Mark Implicit only if negating A collapses the statement’s point', correctOrder: 4 },
      ],
      explanation: 'The Negation Test provides an objective logical stress-test for implicit claims.',
    },
  },
  {
    id: 'sa-ch-task-3',
    type: 'conclusion_validation',
    title: 'Apply the Negation Test',
    instructions: 'Select the assumption implicit in: "Municipal Hospital opened a 24x7 trauma desk to cut emergency triage delays."',
    data: {
      statementContext: 'Statement: Municipal Hospital opened a 24x7 trauma desk to cut emergency triage delays.',
      conclusions: [
        'Reducing emergency triage delays is considered beneficial by hospital management.',
        'All city hospitals completely lacked emergency rooms before.',
        'Patients will never need ambulances again.',
        'Minor colds receive faster care than trauma patients.',
      ],
      options: [
        { id: 'o1', text: 'Reducing emergency triage delays is considered beneficial by hospital management.', isCorrect: true },
        { id: 'o2', text: 'All city hospitals completely lacked emergency rooms before.', isCorrect: false },
        { id: 'o3', text: 'Patients will never need ambulances again.', isCorrect: false },
        { id: 'o4', text: 'Minor colds receive faster care than trauma patients.', isCorrect: false },
      ],
      explanation: 'Opening a desk specifically to cut triage delays collapses unless cutting delays is valued and achievable.',
    },
  },
  {
    id: 'sa-ch-task-4',
    type: 'fill_missing',
    title: 'Distinguish Expectation vs Guarantee',
    instructions: 'Complete the logical rule for government warnings.',
    data: {
      sentenceWithBlank:
        'Posting a safety sign assumes citizens ___ , NOT that violations vanish 100% forever.',
      missingOptions: [
        { id: 'f1', text: 'can read notices and are likely to heed the warning', isCorrect: true },
        { id: 'f2', text: 'never ignore any regulation anywhere', isCorrect: false },
        { id: 'f3', text: 'memorized the entire penal code', isCorrect: false },
        { id: 'f4', text: 'pay fines without visiting the site', isCorrect: false },
      ],
      explanation: 'Every public warning presumes audience comprehension and probable deterrence.',
    },
  },
];

// ─── Subtopic 1: Negation Test & Core Implicit Presuppositions ───────────────

const NEGATION_PRESUPPOSITION_SEQUENCES: VisualSequence[] = [
  {
    id: 'sa-np-1',
    type: 'concept_hook',
    title: 'Why the Negation Test Never Lies',
    subtitle: 'Distinguishing Necessary Beliefs From Plausible Ideas',
    content: {
      heroStatement:
        'Many statements look vaguely "consistent" with a prompt, yet only a TRUE assumption is logically necessary: if you deny it, the speaker’s own argument falls apart.',
      explanation:
        'When facing two tempting choices in Banking or CSAT, negate each one carefully to see which sentence leaves the author’s statement meaningless.',
    },
  },
  {
    id: 'sa-np-2',
    type: 'relationship_viz',
    title: 'Four Types of Implicit Presuppositions',
    subtitle: 'What Speakers Take for Granted',
    content: {
      heroStatement: 'Inspect the four core presuppositions tested in Statement–Assumption sets.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Core Presupposition Categories',
        cases: [
          {
            id: 'np-causal',
            label: '1. Causal Feasibility Belief',
            badge: 'Action Can Help',
            rule: 'Whenever a speaker recommends Action X to achieve Goal Y, they assume Action X is capable of aiding Goal Y.',
            example: '"Plant trees along roads to dampen traffic noise" assumes trees attenuate noise.',
            color: 'navy',
          },
          {
            id: 'np-existence',
            label: '2. Existence of Condition',
            badge: 'Problem / Group Real',
            rule: 'Advising or addressing Group G or Problem P presupposes Group G / Problem P actually exists in that domain.',
            example: '"Do not dump toxic dye into Creek L" assumes toxic dumping is a real risk to Creek L.',
            color: 'blue',
          },
          {
            id: 'np-restate',
            label: '3. Restatement Exclusion',
            badge: 'Never An Assumption',
            rule: 'If Candidate A merely repeats an already-explicit clause without going beneath the surface, it fails as an implicit assumption.',
            example: '"Today’s train ran late" cannot assume "The train did not run on time today."',
            color: 'emerald',
          },
          {
            id: 'np-optional',
            label: '4. Merely Helpful vs Required',
            badge: 'Negation Discriminates',
            rule: 'If the speaker’s claim remains intact even when Candidate A is false, Candidate A is NOT implicit.',
            example: '"Take Route B to bypass toll jams" does NOT require "Route B is completely free of potholes."',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sa-np-3',
    type: 'formula_rule',
    title: 'Executing the Negation Test Cleanly',
    subtitle: 'How to Negate Without Overdoing It',
    content: {
      heroStatement: 'Negate "Helps / May / Can" Carefully as "Never Helps / Impossible"',
      governingFormula: 'Logical Negation of "Possibly/Some" = "Impossible/None"; Logical Negation of "All" = "Not All"',
      formulaVariables: [
        { symbol: 'Candidate: "Some respond"', meaning: 'Logical Negation: "Nobody responds" (if prompt fails -> Implicit!).' },
        { symbol: 'Candidate: "All respond"', meaning: 'Logical Negation: "Not all respond" (prompt survives -> NOT Implicit!).' },
        { symbol: 'Key Principle', meaning: 'Weak modest assumptions pass negation easily; arrogant universal ones fail it!' },
      ],
      whenToUse: 'Use to settle borderline choices involving "may", "desirable", or "sufficient" language.',
      whenNotToUse: 'Do not confuse "Negate Candidate A" with twisting Candidate A into a caricature.',
    },
  },
  {
    id: 'sa-np-4',
    type: 'comparison',
    title: 'True Necessary Presupposition vs Plausible Extra Idea',
    subtitle: 'Crucial Screening Habit',
    content: {
      heroStatement: 'Statement: "Install smoke alarms in bedrooms before winter heating begins."',
      comparisonLeft: {
        title: 'True Implicit Assumptions',
        items: [
          'Winter heating introduces or coincides with home fire/smoke hazards',
          'Smoke alarms provide timely alert for bedroom occupants',
          'Installing alarms in advance is practicable',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Plausible Yet Unassumed Ideas',
        items: [
          'Smoke alarms are sold at 50% discount during November',
          'Neighbors already experienced electrical fires last winter',
          'Every house in the country lacks smoke detectors completely',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sa-np-5',
    type: 'exam_trap',
    title: 'Negating Modest Claims Wrongly',
    subtitle: 'Avoid Turning Valid Hints Into Rejection',
    content: {
      trapInsight: {
        trapName: 'Rejecting "X May Attract Passengers" Because "No Guarantee Exists"',
        fallacyExplanation:
          'When Railway Authority runs a tourist train to draw weekend travelers, students reject "Travelers may want to take weekend trips" thinking "maybe nobody will come!" Yet that objection proves WHY it IS the assumption — if travelers wouldn’t come, running the train makes zero sense!',
        correctReasoning:
          'Speakers act on reasonable positive expectations ("may succeed / desirable"), not mathematical certainties.',
        howToEvade:
          'Test what happens if the expectation is DENIED completely ("nobody would ride"): if the action becomes absurd, the assumption IS implicit.',
        speedRule: 'Calibrated expectation ("some people may...", "it is desirable to...") usually PASSES when aligned with the goal.',
      },
    },
  },
  {
    id: 'sa-np-6',
    type: 'worked_example',
    title: 'Walkthrough: Travel Advice Negation Check',
    subtitle: '2-Assumption Verification',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Please avoid carrying heavy cash while travelling in crowded festival buses." Assumptions: I. Pickpockets or theft risks exist on crowded festival buses. II. Festival buses never permit seated luggage.',
        steps: [
          {
            stepNumber: 1,
            title: 'Negate Assumption I',
            explanation: 'If theft/loss risk did NOT exist on crowded festival buses, advising against heavy cash specifically there loses rationale -> I is implicit.',
          },
          {
            stepNumber: 2,
            title: 'Evaluate Assumption II',
            explanation: 'Whether luggage rules exist has zero relevance to warning against heavy cash -> II is not implicit.',
          },
        ],
        finalAnswer: 'Only assumption I is implicit.',
      },
    },
  },
  {
    id: 'sa-np-7',
    type: 'active_recall',
    title: 'Active Recall: Restatement vs Presupposition',
    subtitle: 'Catch Verbatim Restatements',
    content: {
      recallChallenge: {
        prompt: 'Judge why Candidate I or II is NOT an assumption:',
        question:
          'Statement: "Because the bridge collapsed yesterday, commuters must use the ferry today." Candidate I: A bridge collapsed yesterday. Candidate II: The ferry can carry today’s commuters across.',
        hint: 'An assumption must remain UNSTATED rather than stated explicitly.',
        answer: 'Only Assumption II is implicit (Candidate I is an explicit restatement).',
        explanation:
          'Candidate I explicitly appears word-for-word in the first clause (not unstated), while Candidate II is the unstated practical precondition required for ordering ferry use.',
      },
    },
  },
  {
    id: 'sa-np-8',
    type: 'concept_summary',
    title: 'Summary: Negation & Presupposition Mastery',
    subtitle: 'Logical Foundation Checklist',
    content: {
      summaryData: {
        mainConcept: 'Negation Stress-Testing & Non-Restatement Rule',
        governingRule:
          'A valid assumption is unstated, aligned with speaker intent, and renders the prompt incoherent when negated.',
        importantExample:
          '"Take umbrellas because clouds look dark" assumes dark clouds indicate possible rain — never repeats "clouds are dark" as an assumption.',
        keyTakeaway:
          'Reject verbatim restatements and external speculative trivia immediately.',
      },
    },
  },
];

const NEGATION_PRESUPPOSITION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sa-np-task-1',
    type: 'conclusion_validation',
    title: 'Spot Necessary Presupposition',
    instructions: 'Select what the speaker MUST assume when advising: "Drink boiled water during flood alerts."',
    data: {
      statementContext: 'Advice: Drink boiled water during flood alerts.',
      conclusions: [
        'Boiling water reduces waterborne contamination risks present during floods.',
        'Flood water tastes sweeter after boiling.',
        'Everyone in the city lacks running taps all year.',
        'Fuel cylinders are distributed free during every rainstorm.',
      ],
      options: [
        { id: 'o1', text: 'Boiling water reduces waterborne contamination risks present during floods.', isCorrect: true },
        { id: 'o2', text: 'Flood water tastes sweeter after boiling.', isCorrect: false },
        { id: 'o3', text: 'Everyone in the city lacks running taps all year.', isCorrect: false },
        { id: 'o4', text: 'Fuel cylinders are distributed free during every rainstorm.', isCorrect: false },
      ],
      explanation: 'Negating ("boiling never helps reduce contamination") invalidates the advice immediately.',
    },
  },
  {
    id: 'sa-np-task-2',
    type: 'fill_missing',
    title: 'Exclude Explicit Restatements',
    instructions: 'Verify why a verbatim clause does not qualify as an implicit assumption.',
    data: {
      sentenceWithBlank:
        'An option repeating a fact explicitly stated inside the prompt is ___ rather than an implicit assumption.',
      missingOptions: [
        { id: 'f1', text: 'a direct restatement', isCorrect: true },
        { id: 'f2', text: 'the hidden premise', isCorrect: false },
        { id: 'f3', text: 'an administrative mandate', isCorrect: false },
        { id: 'f4', text: 'the strongest presupposition', isCorrect: false },
      ],
      explanation: 'Assumptions are implicit (unstated), not direct repetitions.',
    },
  },
  {
    id: 'sa-np-task-3',
    type: 'conclusion_validation',
    title: 'Test Causal Efficacy Belief',
    instructions: 'From "Director A offered flexi-hours to cut morning attrition", choose the valid assumption.',
    data: {
      statementContext: 'Action: Offered flexi-hours to cut staff attrition.',
      conclusions: [
        'Schedule flexibility may encourage employees to stay longer with the organization.',
        'Staff members demand double overtime wages daily.',
        'Attrition will drop to zero in 48 hours.',
        'Every competitor firm shut down flexible schedules.',
      ],
      options: [
        { id: 'o1', text: 'Schedule flexibility may encourage employees to stay longer with the organization.', isCorrect: true },
        { id: 'o2', text: 'Staff members demand double overtime wages daily.', isCorrect: false },
        { id: 'o3', text: 'Attrition will drop to zero in 48 hours.', isCorrect: false },
        { id: 'o4', text: 'Every competitor firm shut down flexible schedules.', isCorrect: false },
      ],
      explanation: 'Offering flexi-hours specifically to reduce attrition relies on assuming flexi-hours can improve retention.',
    },
  },
  {
    id: 'sa-np-task-4',
    type: 'match',
    title: 'Pair Statement Clue to Required Assumption',
    instructions: 'Match each statement action with the belief taken for granted behind it.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"If hungry, eat Fruit Basket X"', right: 'Fruit Basket X helps satisfy hunger' },
        { id: 'm2', left: '"Submit forms before March 1"', right: 'Some forms can arrive prior to March 1' },
        { id: 'm3', left: '"Beware of wet steps ahead"', right: 'Wet steps pose a slip hazard' },
        { id: 'm4', left: '"Upgrade battery for all-day use"', right: 'Current battery lasts less than users wish' },
      ],
      explanation: 'Every purposeful statement presupposes relevance, capability, and audience awareness.',
    },
  },
];

const NEGATION_PRESUPPOSITION_PRACTICE: StatementAssumptionSeedQuestion[] = [
  buildQuestion(
    'sap-q-01',
    'Negation Test & Presuppositions',
    'easy',
    'Statement: "Please check your change before leaving the ticket counter."\nAssumptions:\nI. Errors in returning correct change can occasionally occur at the ticket counter.\nII. Ticket clerks deliberately overcharge every third passenger.',
    OPT_IMPLICIT,
    0,
    'Negating I ("zero chance of change error") makes checking change pointless -> I is implicit. Deliberate cheating is an unwarranted leap -> II is not implicit.',
    ['statement-assumption', 'sa-negation-test']
  ),
  buildQuestion(
    'sap-q-02',
    'Negation Test & Presuppositions',
    'easy',
    'Statement: "If it rains tomorrow morning, take the covered pedestrian subway instead of the open footbridge."\nAssumptions:\nI. The pedestrian subway shields walkers better from rain than the open footbridge.\nII. It is certain to rain heavily throughout the entire next week.',
    OPT_IMPLICIT,
    0,
    'Advising the subway specifically on rainy mornings assumes it protects against rain (I implicit); weeklong rain is unrelated and uncertain (II not implicit).',
    ['statement-assumption', 'sa-negation-test']
  ),
  buildQuestion(
    'sap-q-03',
    'Negation Test & Presuppositions',
    'easy',
    'Statement: "Priya asked her brother to post the registered letter before noon so it catches today’s dispatch."\nAssumptions:\nI. Letters posted before noon have a realistic chance of entering today’s dispatch.\nII. Courier companies are shutting down across the nation next month.',
    OPT_IMPLICIT,
    0,
    'Timing the drop before noon specifically to catch today’s dispatch requires Assumption I; nation-wide shutdowns are irrelevant (II fails).',
    ['statement-assumption', 'sa-negation-test']
  ),
  buildQuestion(
    'sap-q-04',
    'Negation Test & Presuppositions',
    'easy',
    'Statement: "Buy fresh seasonal mangoes now before monsoon rains spoil the harvest."\nAssumptions:\nI. Monsoon rains can harm the quality or supply of standing mangoes.\nII. Buyers prefer purchasing edible unspoiled mangoes.',
    OPT_IMPLICIT,
    2,
    'Both I (spoilage risk during monsoon) and II (customers desire good mangoes now) are essential to make the urgent advice coherent. Both implicit.',
    ['statement-assumption', 'sa-negation-test']
  ),
  buildQuestion(
    'sap-q-05',
    'Negation Test & Presuppositions',
    'medium',
    'Statement: "Though the textbook costs 600 rupees, Karan bought it immediately for his exam preparation."\nAssumptions:\nI. Karan believes the book’s value for exam preparation justifies spending 600 rupees.\nII. Karan received 600 rupees as a monthly pocket allowance exclusively for books.',
    OPT_IMPLICIT,
    0,
    '"Though costly, bought immediately for exam prep" assumes perceived utility outweighs cost (I implicit). Pocket-money origin is unmentioned (II fails).',
    ['statement-assumption', 'sa-negation-test']
  ),
  buildQuestion(
    'sap-q-06',
    'Negation Test & Presuppositions',
    'medium',
    'Statement: "To master speed arithmetic, practice mental addition for fifteen minutes daily."\nAssumptions:\nI. Daily focused practice helps improve arithmetic calculation speed.\nII. Speed arithmetic automatically guarantees 100% score in Essay Writing.',
    OPT_IMPLICIT,
    0,
    'Negating I ("daily practice never improves speed arithmetic") collapses the advice (I implicit); essay writing is unrelated (II fails).',
    ['statement-assumption', 'sa-negation-test']
  ),
  buildQuestion(
    'sap-q-07',
    'Negation Test & Presuppositions',
    'medium',
    'Statement: "Wait until all three referees approve the draft before sending it to the printer."\nAssumptions:\nI. The printer can act on the draft once referee approvals arrive.\nII. Referees might ask for changes before final printing.',
    OPT_IMPLICIT,
    2,
    'Both printing feasibility post-approval (I) and the point of waiting for referee sign-off rather than printing blind (II) are implicit.',
    ['statement-assumption', 'sa-negation-test']
  ),
  buildQuestion(
    'sap-q-08',
    'Negation Test & Presuppositions',
    'medium',
    'Statement: "The team captain requested an extra spinner on the dry, cracked pitch."\nAssumptions:\nI. Spin bowlers tend to gain helpful turn or advantage on dry, cracked pitches.\nII. Pace bowlers should be banned permanently from cricket.',
    OPT_IMPLICIT,
    0,
    'Linking dry, cracked pitch specifically to selecting an extra spinner requires I; banning pacers is absurd (II fails).',
    ['statement-assumption', 'sa-negation-test']
  ),
  buildQuestion(
    'sap-q-09',
    'Negation Test & Presuppositions',
    'hard',
    'Statement: "If you face persistent insomnia despite regular sleep hours, consult a qualified physician."\nAssumptions:\nI. Regular sleep hours alone do not resolve every case of insomnia.\nII. Qualified physicians may help diagnose or treat persistent insomnia.',
    OPT_IMPLICIT,
    2,
    '"Despite regular sleep hours" presupposes regular hours don’t always cure it (I), and referring to physicians presumes medical help is relevant/effective (II). Both implicit.',
    ['statement-assumption', 'sa-negation-test']
  ),
  buildQuestion(
    'sap-q-10',
    'Negation Test & Presuppositions',
    'hard',
    'Statement: "Send your urgent legal brief via Speed Courier instead of Ordinary Mail, as the tribunal hears the matter Friday."\nAssumptions:\nI. Speed Courier is likely to deliver faster than Ordinary Mail.\nII. Ordinary Mail takes more than ten days for every letter.',
    OPT_IMPLICIT,
    0,
    'Speed advantage over Ordinary Mail is needed to pick Speed Courier for Friday’s urgency (I implicit); "more than ten days for every letter" overclaims cleanly (II fails).',
    ['statement-assumption', 'sa-negation-test']
  ),
  buildQuestion(
    'sap-q-11',
    'Negation Test & Presuppositions',
    'hard',
    'Statement: "Never judge a software engineer’s productivity solely by the daily lines of code committed."\nAssumptions:\nI. Lines-of-code count alone can misrepresent engineering quality or effort.\nII. Engineers who write fewer lines are always smarter than everyone else.',
    OPT_IMPLICIT,
    0,
    'Warning against metric misuse presupposes the metric can mislead (I implicit); sweeping reverse generalization "always smarter" fails (II).',
    ['statement-assumption', 'sa-negation-test']
  ),
  buildQuestion(
    'sap-q-12',
    'Negation Test & Presuppositions',
    'hard',
    'Statement: "Switch off studio microphones during audience Q&A breaks to prevent accidental broadcast of private remarks."\nAssumptions:\nI. Unmuted microphones can pick up private remarks during breaks.\nII. Audience members prefer listening to silent static for twenty minutes.',
    OPT_IMPLICIT,
    0,
    'Preventing accidental broadcast via muting requires risk I; preference for 20-minute static is unassumed (II fails).',
    ['statement-assumption', 'sa-negation-test']
  ),
];

const NEGATION_PRESUPPOSITION_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-sap-01',
    'IBPS PO Prelims',
    2021,
    'Statement: "If it does not rain throughout this month, most farmers will be in trouble this year."\nAssumptions:\nI. Timely rain is essential for farming.\nII. Most farmers are generally dependent on rains.',
    OPT_IMPLICIT,
    2,
    'Missing rain placing most farmers in trouble directly presupposes rain is essential for farming (I) and most farmers rely on it (II). Both implicit.',
    ['statement-assumption', 'sa-negation-test', 'pyq']
  ),
  buildPYQ(
    'pyq-sap-02',
    'SSC CGL Tier-I',
    2022,
    'Statement: "Please consult me before deciding to quit this firm — Rahul told Sameer."\nAssumptions:\nI. Sameer may consult Rahul before taking the decision.\nII. Rahul wants to take a proper decision or share advice with Sameer.',
    OPT_IMPLICIT,
    2,
    'In SSC/Banking classics, requesting consultation assumes the listener may comply (I) and the speaker expects his input matters to the decision (II). Both implicit.',
    ['statement-assumption', 'sa-negation-test', 'pyq']
  ),
  buildPYQ(
    'pyq-sap-03',
    'RRB NTPC CBT-1',
    2021,
    'Statement: "We should raise daily production — said a factory manager to workers."\nAssumptions:\nI. The factory has potential or capacity to raise production.\nII. Workers are capable of boosting output if asked.',
    OPT_IMPLICIT,
    2,
    'Urging workers to boost output collapses unless capacity (I) and worker responsiveness/capability (II) are presupposed. Both implicit.',
    ['statement-assumption', 'sa-negation-test', 'pyq']
  ),
  buildPYQ(
    'pyq-sap-04',
    'SBI Clerk Prelims',
    2022,
    'Statement: "Even with a cast of superstar actors, the film bombed badly at the box office."\nAssumptions:\nI. Films featuring superstar actors are generally expected to perform well at the box office.\nII. The audience dislikes every action film.',
    OPT_IMPLICIT,
    0,
    '"Even with superstar actors" signals surprise that broke the speaker’s baseline expectation (I implicit); audience dislike of all action films fails (II).',
    ['statement-assumption', 'sa-negation-test', 'pyq']
  ),
];

// ─── Subtopic 2: Public Notices, Advertisements & Warnings ────────────────────

const AD_NOTICE_SEQUENCES: VisualSequence[] = [
  {
    id: 'sa-an-1',
    type: 'concept_hook',
    title: 'Decoding Advertisements, Notices & Public Appeals',
    subtitle: 'What Persuasive & Cautionary Texts Presuppose',
    content: {
      heroStatement:
        'Public appeals, commercial advertisements, and railway warnings carry textbook assumption rules tested repeatedly across SSC, IBPS, and RRB exams.',
      explanation:
        'Every time you see "Advertisement:", "Notice:", or "Appeal:", standard psychological assumptions apply cleanly — while competitor comparisons and exaggerations remain out of bounds.',
    },
  },
  {
    id: 'sa-an-2',
    type: 'relationship_viz',
    title: 'The Four Notice / Advertisement Rules',
    subtitle: 'Competitive Exam Gold Standards',
    content: {
      heroStatement: 'Inspect the universal logical structure of notices, ads, appeals, and warnings.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Notice, Appeal & Ad Logic',
        cases: [
          {
            id: 'an-ads',
            label: '1. Commercial Advertisements',
            badge: 'Consumer Demand Assumed',
            rule: '"Buy Brand A Shoes for comfort" assumes shoppers seek comfort AND ads influence customer choice; it NEVER assumes no competing comfy shoe exists.',
            example: '"Join Coaching X for Banking Prep" assumes aspirants seek prep and ads reach them.',
            color: 'navy',
          },
          {
            id: 'an-appeals',
            label: '2. Civic Appeals & Charity Drives',
            badge: 'Positive Response Hoped',
            rule: '"Donate generously to Flood Relief Fund" assumes people can donate and appeal language encourages contributions.',
            example: 'Never assume "people are stingy" or "100% will donate everything they own."',
            color: 'blue',
          },
          {
            id: 'an-warnings',
            label: '3. Public Safety Warnings',
            badge: 'Notice Read & Deterring',
            rule: '"Do not cross tracks — Risk of Death" assumes travelers read warning boards, hazard is real, and people prefer avoiding danger.',
            example: 'Also assumes non-warning behavior was common enough to merit signage.',
            color: 'emerald',
          },
          {
            id: 'an-discounts',
            label: '4. Promotional Discounts & Offers',
            badge: 'Price Elasticity',
            rule: '"Flat 30% Off This Weekend" assumes price discounts incentivize customers to buy sooner or in larger numbers.',
            example: 'Does NOT assume the seller is bankrupt or selling defective items!',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sa-an-3',
    type: 'formula_rule',
    title: 'Notice & Ad Validity Matrix',
    subtitle: 'Standard Competitive Consensus',
    content: {
      heroStatement: 'Communication Issued -> Audience Can Read It, Care About Feature, and May Respond',
      governingFormula: 'Implicit: { Audience Reached + Value Desired + Deterrent/Appeal Meaningful }',
      formulaVariables: [
        { symbol: 'Notices', meaning: 'Assume public literacy/visibility AND possible behavioral impact.' },
        { symbol: 'Ads', meaning: 'Assume target feature matters to consumers; never assume monopoly.' },
        { symbol: 'Discounts', meaning: 'Assume lower effective price stimulates demand without implying loss.' },
      ],
      whenToUse: 'Apply systematically to any prompt prefixed with Advertisement, Notice, Warning, or Appeal.',
      whenNotToUse: 'Reject options claiming competitors are fraudulent unless explicitly attacked.',
    },
  },
  {
    id: 'sa-an-4',
    type: 'comparison',
    title: 'Valid Ad Assumption vs Invalid Monopoly Claim',
    subtitle: 'Brand Communication Boundaries',
    content: {
      heroStatement: 'Ad: "Use PureDrop Soap for gentle skin hydration."',
      comparisonLeft: {
        title: 'Implicit Assumptions (Valid)',
        items: [
          'People value gentle skin hydration',
          'Advertisements help draw buyer attention to PureDrop Soap',
          'PureDrop’s makers present it as hydrating',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Invalid Claims (Reject)',
        items: [
          'No other soap on earth hydrates skin',
          'Every person switching to PureDrop develops glowing skin overnight',
          'Competitor soaps contain toxic acid',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sa-an-5',
    type: 'exam_trap',
    title: 'Misreading Warning Compliance',
    subtitle: 'How "Do Not Do X" Prompts Trick Students',
    content: {
      trapInsight: {
        trapName: 'Assuming "Nobody Pays Attention to Warnings Anyway"',
        fallacyExplanation:
          'When asked about "Warning: Smoking injurious to health", students inject cynicism ("People ignore cigarette warnings anyway!"). From the AUTHORITY’S perspective, printing a warning assumes people CAN read it and warnings help caution readers.',
        correctReasoning:
          'Always evaluate from the perspective of whoever posted the notice/ad — if they believed warnings were 100% useless, they wouldn’t post the notice.',
        howToEvade:
          'Step inside the issuer’s shoes ("Why would I print this banner?").',
        speedRule: 'Authorities post warnings assuming readers may heed them; advertisers advertise assuming ads influence buyers.',
      },
    },
  },
  {
    id: 'sa-an-6',
    type: 'worked_example',
    title: 'Walkthrough: Discount & Incentive Offer',
    subtitle: 'Retail Advertisement Analysis',
    content: {
      exampleProblem: {
        statement:
          'Advertisement: "Book train tours three months early and save 25% on sleeper fares." Assumptions: I. Discount incentives encourage travelers to book early. II. Trains run completely empty unless 25% discounts are offered.',
        steps: [
          {
            stepNumber: 1,
            title: 'Test Assumption I',
            explanation: 'Offering 25% savings strictly for early booking relies on buyers valuing savings enough to book earlier -> I is implicit.',
          },
          {
            stepNumber: 2,
            title: 'Test Assumption II',
            explanation: '"Run completely empty unless discounted" exaggerates into absurd extremity -> II fails.',
          },
        ],
        finalAnswer: 'Only assumption I is implicit.',
      },
    },
  },
  {
    id: 'sa-an-7',
    type: 'active_recall',
    title: 'Active Recall: Public Notice Rationale',
    subtitle: 'Railway Caution Check',
    content: {
      recallChallenge: {
        prompt: 'Judge Assumption I & II on a classic warning:',
        question:
          'Notice at Escalator: "Hold the handrail and supervise small children." Assumption I: Leaving children unsupervised on escalators can carry safety risk. Assumption II: Small children travel more frequently than adults.',
        answer: 'Only assumption I is implicit.',
        explanation:
          'Cautioning specifically to supervise small children and hold rails assumes accident risk exists otherwise (I implicit); travel frequency ratios are unrelated (II fails).',
      },
    },
  },
  {
    id: 'sa-an-8',
    type: 'concept_summary',
    title: 'Summary: Notice, Appeal & Ad Logic',
    subtitle: 'Issuer Perspective First',
    content: {
      summaryData: {
        mainConcept: 'Institutional & Persuasive Communication Presuppositions',
        governingRule:
          'Notices assume visibility and possible deterrence; Ads assume consumer demand and ad reach without monopolistic exclusivity.',
        importantExample:
          '"Donate eyes — someone may see" assumes eye donation helps restore vision and appeals motivate donors.',
        keyTakeaway:
          'Never adopt cynical external skepticism against why a sign or ad was printed.',
      },
    },
  },
];

const AD_NOTICE_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sa-an-task-1',
    type: 'conclusion_validation',
    title: 'Evaluate Advertisement Presupposition',
    instructions: 'Select the implicit assumption behind: "Switch to LED Bulb Z — consume 70% less power."',
    data: {
      statementContext: 'Ad: Switch to LED Bulb Z — consume 70% less power.',
      conclusions: [
        'Households care about reducing lighting power consumption.',
        'Other LED brands explode within two weeks.',
        'Electricity supply is free in every apartment.',
        'LED Bulb Z doubles room heating output.',
      ],
      options: [
        { id: 'o1', text: 'Households care about reducing lighting power consumption.', isCorrect: true },
        { id: 'o2', text: 'Other LED brands explode within two weeks.', isCorrect: false },
        { id: 'o3', text: 'Electricity supply is free in every apartment.', isCorrect: false },
        { id: 'o4', text: 'LED Bulb Z doubles room heating output.', isCorrect: false },
      ],
      explanation: 'Highlighting 70% power savings presupposes buyers care about saving electricity.',
    },
  },
  {
    id: 'sa-an-task-2',
    type: 'conclusion_validation',
    title: 'Evaluate Public Warning Logic',
    instructions: 'From "Notice in Forest Reserve: Keep inside vehicles — wild elephants roam free", choose what is implicit.',
    data: {
      statementContext: 'Notice: Keep inside vehicles — wild elephants roam free.',
      conclusions: [
        'Stepping outside vehicles near wild elephants creates danger.',
        'All tourists wish to adopt elephants.',
        'Vehicles move faster than bicycles inside every park.',
        'No bird exists inside the Forest Reserve.',
      ],
      options: [
        { id: 'o1', text: 'Stepping outside vehicles near wild elephants creates danger.', isCorrect: true },
        { id: 'o2', text: 'All tourists wish to adopt elephants.', isCorrect: false },
        { id: 'o3', text: 'Vehicles move faster than bicycles inside every park.', isCorrect: false },
        { id: 'o4', text: 'No bird exists inside the Forest Reserve.', isCorrect: false },
      ],
      explanation: 'Instructing visitors to stay inside vehicles specifically due to roaming elephants assumes stepping out poses danger.',
    },
  },
  {
    id: 'sa-an-task-3',
    type: 'fill_missing',
    title: 'Identify Promotional Appeal Premise',
    instructions: 'Complete the underlying rationale behind civic donation appeals.',
    data: {
      sentenceWithBlank: 'A blood bank issuing an appeal on radio assumes listeners ___ .',
      missingOptions: [
        { id: 'f1', text: 'tune in and some may respond by donating', isCorrect: true },
        { id: 'f2', text: 'are legally jailed unless they donate', isCorrect: false },
        { id: 'f3', text: 'never listen to radio broadcasts', isCorrect: false },
        { id: 'f4', text: 'sell donated blood privately', isCorrect: false },
      ],
      explanation: 'Broadcasting a public appeal presumes audience reach and potential positive participation.',
    },
  },
  {
    id: 'sa-an-task-4',
    type: 'match',
    title: 'Match Persuasive Hook to Assumption',
    instructions: 'Pair each slogan with the exact premise it takes for granted.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"Early-Bird Fee Waiver Until Friday"', right: 'Fee savings encourage early registration' },
        { id: 'm2', left: '"Caution: Slippery Wet Tiles"', right: 'Pedestrians notice signs and avoid slipping' },
        { id: 'm3', left: '"No Outside Food Inside Cinema"', right: 'Moviegoers sometimes bring outside snacks' },
        { id: 'm4', left: '"Help Save Migratory Wetland Birds"', right: 'Public support helps conservation goals' },
      ],
      explanation: 'Every targeted message responds to a real tendency and assumes audience responsiveness.',
    },
  },
];

const AD_NOTICE_PRACTICE: StatementAssumptionSeedQuestion[] = [
  buildQuestion(
    'san-q-01',
    'Notices, Appeals & Advertisements',
    'easy',
    'Statement (Ad): "Read Newspaper D — for verified financial insights every morning."\nAssumptions:\nI. Some readers look for verified financial news each morning.\nII. Newspaper D is the only daily newspaper printed in English.',
    OPT_IMPLICIT,
    0,
    'Targeting morning financial-insight seekers assumes demand exists (I implicit). "Only daily newspaper" is unassumed monopoly boasting (II fails).',
    ['statement-assumption', 'sa-ads-notices']
  ),
  buildQuestion(
    'san-q-02',
    'Notices, Appeals & Advertisements',
    'easy',
    'Statement (Notice): "Please switch off engines at red lights exceeding 30 seconds to save fuel and reduce exhaust."\nAssumptions:\nI. Turning off idling engines at longer red signals saves fuel.\nII. Motorists notice traffic advice boards and may act on them.',
    OPT_IMPLICIT,
    2,
    'Both causal effectiveness (I) and motorist notice comprehension/responsiveness (II) are required to justify posting the sign. Both implicit.',
    ['statement-assumption', 'sa-ads-notices']
  ),
  buildQuestion(
    'san-q-03',
    'Notices, Appeals & Advertisements',
    'easy',
    'Statement (Appeal): "Contribute used warm coats at Ward Office for winter shelter residents."\nAssumptions:\nI. Residents in the neighborhood possess spare warm coats they can donate.\nII. Shelter residents need warm clothing during winter.',
    OPT_IMPLICIT,
    2,
    'Issuing a coat drive assumes local donors may spare coats (I) and shelter residents benefit from winter warmth (II). Both implicit.',
    ['statement-assumption', 'sa-ads-notices']
  ),
  buildQuestion(
    'san-q-04',
    'Notices, Appeals & Advertisements',
    'easy',
    'Statement (Warning): "Passengers are requested not to stand on railway coach footsteps while the train is in motion."\nAssumptions:\nI. Standing on moving train footsteps is unsafe.\nII. Passengers generally pay attention to safety warnings.',
    OPT_IMPLICIT,
    2,
    'Posting the warning presupposes footstep riding is dangerous (I) and public requests encourage safer behavior (II). Both implicit.',
    ['statement-assumption', 'sa-ads-notices']
  ),
  buildQuestion(
    'san-q-05',
    'Notices, Appeals & Advertisements',
    'medium',
    'Statement (Ad): "Join Academy S for guaranteed personal mentorship in Quantitative Aptitude."\nAssumptions:\nI. Many aspirants value personal mentorship while preparing for Quantitative Aptitude.\nII. Aspirants can never clear any exam without coaching academies.',
    OPT_IMPLICIT,
    0,
    'Highlighting mentorship assumes buyers value it (I implicit). Claiming self-study aspirants can never pass is unwarranted (II fails).',
    ['statement-assumption', 'sa-ads-notices']
  ),
  buildQuestion(
    'san-q-06',
    'Notices, Appeals & Advertisements',
    'medium',
    'Statement (Notice): "Use Dustbins Provided — Help Keep Platform Clean."\nAssumptions:\nI. Using dustbins assists in maintaining platform cleanliness.\nII. Without dustbins or signs, some litter might otherwise drop onto the platform.',
    OPT_IMPLICIT,
    2,
    'Direct causal utility of dustbins (I) and the risk of littering otherwise (II) both underpin posting the sign. Both implicit.',
    ['statement-assumption', 'sa-ads-notices']
  ),
  buildQuestion(
    'san-q-07',
    'Notices, Appeals & Advertisements',
    'medium',
    'Statement (Ad): "Exchange your old refrigerator for Brand CoolMax and enjoy zero-cost EMI."\nAssumptions:\nI. Zero-cost EMI and exchange offers attract customers looking to upgrade old refrigerators.\nII. Nobody ever purchases refrigerators with upfront cash.',
    OPT_IMPLICIT,
    0,
    'Offering trade-in + EMI assumes buyers find those payment incentives attractive (I implicit). Claiming zero cash purchases fails (II).',
    ['statement-assumption', 'sa-ads-notices']
  ),
  buildQuestion(
    'san-q-08',
    'Notices, Appeals & Advertisements',
    'medium',
    'Statement (Hospital Sign): "Visitors restricted to one attendant per ward patient during ICU recovery hours."\nAssumptions:\nI. Excess visitors in ICU recovery rooms may disturb patient rest or hygiene.\nII. Visitors can understand and follow ward restriction notices.',
    OPT_IMPLICIT,
    2,
    'Limiting visitors specifically during ICU recovery presupposes crowding harms recovery/hygiene (I) and visitors comply with signs (II). Both implicit.',
    ['statement-assumption', 'sa-ads-notices']
  ),
  buildQuestion(
    'san-q-09',
    'Notices, Appeals & Advertisements',
    'hard',
    'Statement (Notice in Zoo): "Do not tease animals; penalty Rs. 1,000."\nAssumptions:\nI. Without strict penalties, some visitors might still tease zoo animals.\nII. Wild animals never attack unless teased by visitors.',
    OPT_IMPLICIT,
    0,
    'Adding a Rs. 1,000 fine assumes deterrence is needed for some visitors (I implicit). Absolute claim about animal attacks under all conditions goes too far (II fails).',
    ['statement-assumption', 'sa-ads-notices']
  ),
  buildQuestion(
    'san-q-10',
    'Notices, Appeals & Advertisements',
    'hard',
    'Statement (Ad): "Book domestic flights Tuesday night for flash festive rebates — seats limited!"\nAssumptions:\nI. Scarcity and festive rebates motivate travelers to book tickets promptly.\nII. Nobody flies domestically on any other day of the week.',
    OPT_IMPLICIT,
    0,
    '"Flash rebates + limited seats" banks on urgency driving bookings (I implicit). Tuesday being the sole travel day globally is nonsensical (II fails).',
    ['statement-assumption', 'sa-ads-notices']
  ),
  buildQuestion(
    'san-q-11',
    'Notices, Appeals & Advertisements',
    'hard',
    'Statement (City Poster): "Report leaking water mains promptly on Helpline 1916 — every drop counts."\nAssumptions:\nI. Citizens notice street pipeline leaks and can contact Helpline 1916.\nII. Helpline 1916 staff are in a position to respond to leak reports.',
    OPT_IMPLICIT,
    2,
    'Both citizen reporting capability (I) and utility/actionability of Helpline 1916 (II) are indispensable; negating either renders the poster futile. Both implicit.',
    ['statement-assumption', 'sa-ads-notices']
  ),
  buildQuestion(
    'san-q-12',
    'Notices, Appeals & Advertisements',
    'hard',
    'Statement (Publisher Flyer): "Second revised edition of Atlas Pro covers updated 2025 borders and highway links."\nAssumptions:\nI. Buyers of an atlas value updated geographic borders and transport links.\nII. No updates happened in world geography prior to 2025.',
    OPT_IMPLICIT,
    0,
    'Advertising updated 2025 maps assumes map buyers care about current accuracy (I implicit). Claiming geography stood frozen before 2025 is false (II).',
    ['statement-assumption', 'sa-ads-notices']
  ),
];

const AD_NOTICE_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-san-01',
    'IBPS PO Prelims',
    2022,
    'Statement (Notice): "Do not lean out of the door of a moving train — Railway Warning."\nAssumptions:\nI. Leaning out of a moving train is dangerous.\nII. People are likely to pay attention to such railway notices.',
    OPT_IMPLICIT,
    2,
    'Classic railway warning PYQ: hazard of leaning (I) and probable reader attention (II) are both implicit.',
    ['statement-assumption', 'sa-ads-notices', 'pyq']
  ),
  buildPYQ(
    'pyq-san-02',
    'SSC CGL Tier-I',
    2023,
    'Statement (Advertisement): "If you are a software developer looking for challenging cloud projects, apply to TechNova."\nAssumptions:\nI. TechNova offers challenging cloud projects.\nII. Some software developers look for challenging cloud work.',
    OPT_IMPLICIT,
    2,
    'TechNova must possess cloud projects to pitch them (I), and skilled developers seeking them must exist (II). Both implicit.',
    ['statement-assumption', 'sa-ads-notices', 'pyq']
  ),
  buildPYQ(
    'pyq-san-03',
    'RRB NTPC CBT-2',
    2022,
    'Statement (Bank Notice): "Customers are advised to update KYC details before May 31 to keep accounts active."\nAssumptions:\nI. Updating KYC is necessary to maintain uninterrupted account activation.\nII. Every customer has already closed their bank account.',
    OPT_IMPLICIT,
    0,
    'Warning that inaction affects account activity assumes I cleanly; II directly contradicts active-customer guidance.',
    ['statement-assumption', 'sa-ads-notices', 'pyq']
  ),
  buildPYQ(
    'pyq-san-04',
    'SBI Clerk Prelims',
    2021,
    'Statement (Appeal): "Please drop your charitable contributions inside sealed donation boxes only."\nAssumptions:\nI. Unsealed or informal collection risks diversion or misuse of charitable funds.\nII. Zero people contribute money to charities.',
    OPT_IMPLICIT,
    0,
    'Specifying "sealed donation boxes only" addresses security/integrity risk (I implicit); "zero donors" negates the entire appeal (II fails).',
    ['statement-assumption', 'sa-ads-notices', 'pyq']
  ),
];

// ─── Subtopic 3: Government Policies & Executive Decisions ────────────────────

const POLICY_DECISION_SEQUENCES: VisualSequence[] = [
  {
    id: 'sa-pd-1',
    type: 'concept_hook',
    title: 'Administrative Measures, Bans & Budgets',
    subtitle: 'What Policymakers Assume When Deciding',
    content: {
      heroStatement:
        'When a government board, university, or company executes a major decision ("hiked fares", "banned plastic", "opened evening shift"), it assumes operational feasibility, targeted need, and desired benefit — never instant global utopia.',
      explanation:
        'Banking and State PSC papers test policy rationale heavily: evaluate whether the decision-maker needed that assumption for the policy to make administrative sense.',
    },
  },
  {
    id: 'sa-pd-2',
    type: 'relationship_viz',
    title: 'Four Executive Policy Presuppositions',
    subtitle: 'Feasibility, Impact & Proportionality',
    content: {
      heroStatement: 'Inspect the four rational pillars behind public or corporate decisions.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Policy Decision Assumptions',
        cases: [
          {
            id: 'pd-capacity',
            label: '1. Operational Feasibility',
            badge: 'Can Execute',
            rule: 'Announcing an expansion ("Adding 50 electric buses") presupposes sufficient drivers, depots, and procurement paths exist or can be arranged.',
            example: '"Shifted 100% exams online" presupposes computers/centers are deployable.',
            color: 'navy',
          },
          {
            id: 'pd-problem',
            label: '2. Targeted Need / Rationale',
            badge: 'Why Act Now',
            rule: 'Cutting fees, giving subsidies, or cracking down on hoarding assumes those bottlenecks matter to the target sector.',
            example: '"Subsidized drip kits for arid belts" presupposes water scarcity challenges farmers there.',
            color: 'blue',
          },
          {
            id: 'pd-desired-effect',
            label: '3. Expected Partial Improvement',
            badge: 'Desirable Direction',
            rule: 'Policies assume they MAY improve outcomes (ease rush, curb pollution), NOT that they erase 100% of every flaw forever.',
            example: '"Fined illegal parking" assumes deterrence lowers violations, NOT zero violations globally.',
            color: 'emerald',
          },
          {
            id: 'pd-backlash',
            label: '4. Unproven Public Revolt Trap',
            badge: 'Reject Speculation',
            rule: 'Assuming "Citizens will riot tomorrow" or "Opposition will boycott parliament" injects external cynicism unless implied by the statement.',
            example: 'A 10% toll hike assumes commuters can still pay or adjust, NOT guaranteed violent strikes.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sa-pd-3',
    type: 'formula_rule',
    title: 'Policy Rationale Test',
    subtitle: '3 Checks Behind Executive Orders',
    content: {
      heroStatement: 'Order Issued -> Feasibility Assumed + Goal Valued + Target Group Responsive',
      governingFormula: 'Decision(P) Requires: Practical(P) AND RelevantToGoal(P)',
      formulaVariables: [
        { symbol: 'Practical(P)', meaning: 'Authority believes the logistics/resources for P can be handled.' },
        { symbol: 'Relevant(P)', meaning: 'Authority links P causally toward easing the problem or serving demand.' },
        { symbol: 'Overclaim', meaning: 'Reject "only policy possible" or "immediate 100% perfection" guesses.' },
      ],
      whenToUse: 'Use for government orders, salary hikes, exam eligibility changes, and municipal bylaws.',
      whenNotToUse: 'Never validate external political motives unless hinted in the prompt.',
    },
  },
  {
    id: 'sa-pd-4',
    type: 'comparison',
    title: 'Valid Administrative Belief vs Invalid Political Guess',
    subtitle: 'Distinguishing Intent From Cynical Commentary',
    content: {
      heroStatement: 'Decision: "Metro Corporation raised student pass discounts from 25% to 40%."',
      comparisonLeft: {
        title: 'Implicit Assumptions',
        items: [
          'Deeper fare relief helps make metro travel more affordable for students',
          'Metro Corporation can financially/operationally sustain the 40% student rebate',
          'Some students use metro services or may join due to lower fares',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Invalid External Guesses',
        items: [
          'Private cab drivers will go on strike next Monday',
          'Non-student passengers stopped riding the metro completely',
          'Metro Corporation intends to make every route free next year',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sa-pd-5',
    type: 'exam_trap',
    title: 'Assuming Prior Total Failure Before a Reform',
    subtitle: 'All-or-Nothing History Fallacy',
    content: {
      trapInsight: {
        trapName: 'Concluding "Zero Work Was Done Previously" Whenever an Upgrade Is Announced',
        fallacyExplanation:
          'When Board B announces "Introduced biometric verification to speed up pension disbursal", students assume "Earlier pensioners never received any pension at all!" Reforms aim to IMPROVE efficiency, not prove total prior non-existence.',
        correctReasoning:
          'An upgrade assumes room for improvement exists (delays or verification friction occurred), NEVER complete prior collapse.',
        howToEvade:
          'Watch out for "never worked", "zero efficiency", and "total failure" in response to improvement measures.',
        speedRule: 'Reform = Scope for improvement exists; NOT zero prior functioning.',
      },
    },
  },
  {
    id: 'sa-pd-6',
    type: 'worked_example',
    title: 'Walkthrough: Municipal Tax Penalty Order',
    subtitle: 'Checking Feasibility & Deterrence',
    content: {
      exampleProblem: {
        statement:
          'Statement: "The Municipal Board decided to disconnect illegal water taps immediately without prior individual notices." Assumptions: I. Illegal water connections are draining municipal supply or violating bylaws. II. Immediate disconnection without individual notice is legally/administratively actionable by the Board.',
        steps: [
          {
            stepNumber: 1,
            title: 'Test Assumption I',
            explanation: 'Targeting illegal taps presupposes unauthorized connections exist as a concern -> I implicit.',
          },
          {
            stepNumber: 2,
            title: 'Test Assumption II',
            explanation: 'Ordering "immediately without prior individual notice" relies on the Board having capacity/authority to execute it -> II implicit.',
          },
        ],
        finalAnswer: 'Both assumptions I and II are implicit.',
      },
    },
  },
  {
    id: 'sa-pd-7',
    type: 'active_recall',
    title: 'Active Recall: Capacity Expansion Check',
    subtitle: 'Educational Policy Evaluation',
    content: {
      recallChallenge: {
        prompt: 'Evaluate cleanly:',
        question:
          'Statement: "The State University added an evening postgraduate law batch for working professionals." Assumption I: Some working professionals wish to study law without leaving day jobs. Assumption II: Daytime law faculty were fired permanently.',
        answer: 'Only assumption I is implicit.',
        explanation:
          'Launching an evening batch tailored specifically for working professionals requires assuming demand from working learners (I implicit); daytime staff layoffs are unassumed (II fails).',
      },
    },
  },
  {
    id: 'sa-pd-8',
    type: 'concept_summary',
    title: 'Summary: Policy & Executive Presuppositions',
    subtitle: 'Capacity + Need + Proportion',
    content: {
      summaryData: {
        mainConcept: 'Executive Policy & Administrative Decision Logic',
        governingRule:
          'Executive orders assume administrative capacity, real need/room for improvement, and plausible effectiveness.',
        importantExample:
          '"Adding 20 ICU beds" assumes existing ICU capacity needed reinforcement and staffing can support the beds.',
        keyTakeaway:
          'Reject external protest predictions, prior-zero caricatures, and 100%-cure guarantees.',
      },
    },
  },
];

const POLICY_DECISION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sa-pd-task-1',
    type: 'conclusion_validation',
    title: 'Identify Corporate Policy Rationale',
    instructions: 'Select what management assumes in: "Firm Q outsourced payroll software to focus engineers on core product work."',
    data: {
      statementContext: 'Decision: Outsourced payroll software to free engineers for core product tasks.',
      conclusions: [
        'Reducing internal payroll maintenance frees engineering bandwidth for core product delivery.',
        'Payroll staff should take early retirement.',
        'Third-party payroll vendors never charge fees.',
        'Core products sell better even with broken software.',
      ],
      options: [
        { id: 'o1', text: 'Reducing internal payroll maintenance frees engineering bandwidth for core product delivery.', isCorrect: true },
        { id: 'o2', text: 'Payroll staff should take early retirement.', isCorrect: false },
        { id: 'o3', text: 'Third-party payroll vendors never charge fees.', isCorrect: false },
        { id: 'o4', text: 'Core products sell better even with broken software.', isCorrect: false },
      ],
      explanation: 'Outsourcing explicitly aims at freeing engineering bandwidth, assuming that frees focus for product.',
    },
  },
  {
    id: 'sa-pd-task-2',
    type: 'conclusion_validation',
    title: 'Test Prior-Zero Fallacy',
    instructions: 'Evaluate: "Transport Ministry introduced expressways with automated tolling to reduce wait times." Which holds?',
    data: {
      statementContext: 'Policy: Added automated tolling to reduce wait times.',
      conclusions: [
        'Manual or existing toll queues suffered noticeable wait times worth reducing.',
        'Zero vehicles ever crossed highways before automation.',
        'Drivers receive cash prizes at every plaza.',
        'Highway speed limits no longer apply.',
      ],
      options: [
        { id: 'o1', text: 'Manual or existing toll queues suffered noticeable wait times worth reducing.', isCorrect: true },
        { id: 'o2', text: 'Zero vehicles ever crossed highways before automation.', isCorrect: false },
        { id: 'o3', text: 'Drivers receive cash prizes at every plaza.', isCorrect: false },
        { id: 'o4', text: 'Highway speed limits no longer apply.', isCorrect: false },
      ],
      explanation: 'Aiming to "reduce wait times" assumes wait times existed, NOT zero prior highway traffic.',
    },
  },
  {
    id: 'sa-pd-task-3',
    type: 'fill_missing',
    title: 'Verify Resource Capacity Assumption',
    instructions: 'Identify what extending school library hours till 8 PM presupposes.',
    data: {
      sentenceWithBlank: 'Extending library hours till 8 PM assumes ___ .',
      missingOptions: [
        { id: 'f1', text: 'staffing/lighting arrangements and student evening demand can align', isCorrect: true },
        { id: 'f2', text: 'morning classes will be permanently abolished', isCorrect: false },
        { id: 'f3', text: 'every student reads ten novels per night', isCorrect: false },
        { id: 'f4', text: 'public transport shuts down at 5 PM', isCorrect: false },
      ],
      explanation: 'Operational feasibility and student demand are integral to running evening library hours.',
    },
  },
  {
    id: 'sa-pd-task-4',
    type: 'match',
    title: 'Match Policy Measure to Presupposition',
    instructions: 'Pair each administrative decision with its underlying assumption.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"Hiked fine for helmetless riding"', right: 'Stiffer penalties discourage helmetless riding' },
        { id: 'm2', left: '"Added wheelchair ramps in all stations"', right: 'Mobility-impaired passengers need step-free access' },
        { id: 'm3', left: '"Published question papers in 12 languages"', right: 'Candidates benefit from regional language choice' },
        { id: 'm4', left: '"Created buffer grain stock before winter"', right: 'Winter supply shocks may require reserves' },
      ],
      explanation: 'Policy measures always connect an operational capability with an intended social/operational need.',
    },
  },
];

const POLICY_DECISION_PRACTICE: StatementAssumptionSeedQuestion[] = [
  buildQuestion(
    'sad-q-01',
    'Policies & Executive Decisions',
    'easy',
    'Statement: "The School Principal mandated morning assembly attendance checks to curb chronic first-period tardiness."\nAssumptions:\nI. Chronic first-period tardiness has been affecting the school.\nII. Attendance checks during assembly can help encourage punctual arrival.',
    OPT_IMPLICIT,
    2,
    'Intervening specifically to "curb chronic tardiness" assumes tardiness exists (I) and morning checks help deter it (II). Both implicit.',
    ['statement-assumption', 'sa-policies-decisions']
  ),
  buildQuestion(
    'sad-q-02',
    'Policies & Executive Decisions',
    'easy',
    'Statement: "Company M introduced free shuttle buses from Metro Station to its suburban campus."\nAssumptions:\nI. Some employees commute via Metro Station to reach Company M’s suburban campus.\nII. Shuttle services may make commuting easier for those employees.',
    OPT_IMPLICIT,
    2,
    'Without metro commuters (I) or commuting benefit (II), funding free shuttles makes zero business sense. Both implicit.',
    ['statement-assumption', 'sa-policies-decisions']
  ),
  buildQuestion(
    'sad-q-03',
    'Policies & Executive Decisions',
    'easy',
    'Statement: "The City Zoo shifted noisy construction repairs strictly to non-visiting hours."\nAssumptions:\nI. Construction noise during visiting hours can disturb visitors or animals.\nII. Repair crews can schedule work during non-visiting windows.',
    OPT_IMPLICIT,
    2,
    'Both the disturbance concern (I) and scheduling feasibility (II) underpin the policy cleanly. Both implicit.',
    ['statement-assumption', 'sa-policies-decisions']
  ),
  buildQuestion(
    'sad-q-04',
    'Policies & Executive Decisions',
    'easy',
    'Statement: "The Telecom Regulator barred unsolicited promotional calls between 9 PM and 9 AM."\nAssumptions:\nI. Many subscribers find promotional calls late at night or early morning intrusive.\nII. Subscribers welcome promotional sales calls for two hours every afternoon unconditionally.',
    OPT_IMPLICIT,
    0,
    'Night/early-morning quiet hours reflect disturbance sensitivity (I implicit); unconditional welcome during afternoon is unassumed (II fails).',
    ['statement-assumption', 'sa-policies-decisions']
  ),
  buildQuestion(
    'sad-q-05',
    'Policies & Executive Decisions',
    'medium',
    'Statement: "State Tourism Board reduced off-season hotel taxes by 50% in hill towns to boost monsoon footfall."\nAssumptions:\nI. Lower accommodation costs may encourage tourists to visit hill towns during monsoon.\nII. Tourism hotels in hill towns will immediately become twice as crowded as capital cities.',
    OPT_IMPLICIT,
    0,
    'Price stimulus encouraging off-season travel is core policy logic (I implicit); surpassing capital cities in crowding is wild overclaim (II fails).',
    ['statement-assumption', 'sa-policies-decisions']
  ),
  buildQuestion(
    'sad-q-06',
    'Policies & Executive Decisions',
    'medium',
    'Statement: "Department P banned plastic water bottles inside government committee meetings in favor of glass carafes."\nAssumptions:\nI. Sufficient glass carafes and washing arrangements can serve meeting rooms.\nII. Reducing single-use plastic in official meetings is viewed positively by Department P.',
    OPT_IMPLICIT,
    2,
    'Replacing bottles with carafes presupposes operational availability (I) and plastic reduction preference (II). Both implicit.',
    ['statement-assumption', 'sa-policies-decisions']
  ),
  buildQuestion(
    'sad-q-07',
    'Policies & Executive Decisions',
    'medium',
    'Statement: "The Municipal Authority installed solar streetlamps along Rural Link Road K, where frequent grid blackouts left stretches dark."\nAssumptions:\nI. Solar streetlamps can keep illuminating Road K even during power-grid blackouts.\nII. Grid electricity lines are disconnected permanently across every state road.',
    OPT_IMPLICIT,
    0,
    'Choosing solar specifically due to grid blackouts assumes off-grid independence (I implicit); national disconnection fails (II).',
    ['statement-assumption', 'sa-policies-decisions']
  ),
  buildQuestion(
    'sad-q-08',
    'Policies & Executive Decisions',
    'medium',
    'Statement: "Bank Z launched voice-assisted ATM booths after receiving accessibility feedback from visually impaired patrons."\nAssumptions:\nI. Voice guidance assists visually impaired users during ATM transactions.\nII. Visually impaired individuals previously held bank accounts or wish to access ATM services independently.',
    OPT_IMPLICIT,
    2,
    'Acting on user accessibility feedback presupposes both voice assistance utility (I) and real demand among visually impaired patrons (II). Both implicit.',
    ['statement-assumption', 'sa-policies-decisions']
  ),
  buildQuestion(
    'sad-q-09',
    'Policies & Executive Decisions',
    'hard',
    'Statement: "The Examination Board decided to conduct re-tests only in centers where biometric irregularities were verified."\nAssumptions:\nI. Biometric verification logs allow distinguishing affected centers from clean ones.\nII. Holding a nationwide blanket re-test is unnecessary if irregularities remain localized.',
    OPT_IMPLICIT,
    2,
    'Targeting re-tests strictly to verified irregular centers presupposes logs separate them (I) and localized remedies suffice over blanket cancellations (II). Both implicit.',
    ['statement-assumption', 'sa-policies-decisions']
  ),
  buildQuestion(
    'sad-q-10',
    'Policies & Executive Decisions',
    'hard',
    'Statement: "Municipal Planners widened footpaths along Market Street even though car parking slots decreased by 20%."\nAssumptions:\nI. Pedestrian movement or safety on Market Street carries higher priority than retaining all car parking slots.\nII. Zero shoppers ever arrive near Market Street by walking.',
    OPT_IMPLICIT,
    0,
    'Accepting a 20% parking trade-off strictly prioritizes pedestrians (I implicit); "zero shoppers walk" negates why footpaths matter (II fails).',
    ['statement-assumption', 'sa-policies-decisions']
  ),
  buildQuestion(
    'sad-q-11',
    'Policies & Executive Decisions',
    'hard',
    'Statement: "To counter seasonal onion price spikes, Cooperative Board procured reserve cold-storage buffers during peak harvest."\nAssumptions:\nI. Cold storage helps preserve harvested onions until lean off-season months.\nII. Onion farmers earned zero income during peak harvest.',
    OPT_IMPLICIT,
    0,
    'Pre-buying buffer stock into cold storage requires storage preservation (I implicit); zero farmer income is unstated exaggeration (II fails).',
    ['statement-assumption', 'sa-policies-decisions']
  ),
  buildQuestion(
    'sad-q-12',
    'Policies & Executive Decisions',
    'hard',
    'Statement: "University R waived application fees for first-generation college applicants from remote districts."\nAssumptions:\nI. Application fees can pose a barrier or burden for first-generation remote applicants.\nII. Remote-district students always score higher marks than urban students.',
    OPT_IMPLICIT,
    0,
    'Fee waivers specifically target financial barriers (I implicit); relative score generalizations fail (II).',
    ['statement-assumption', 'sa-policies-decisions']
  ),
];

const POLICY_DECISION_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-sad-01',
    'IBPS PO Prelims',
    2022,
    'Statement: "The municipal corporation decided to increase water charges by 20% to recover infrastructure maintenance costs."\nAssumptions:\nI. Citizens may be able to bear the 20% increase in water charges.\nII. Existing revenue was insufficient to fully cover maintenance expenses.',
    OPT_IMPLICIT,
    2,
    'Hike to recover maintenance cost assumes revenue fell short (II) and pricing remains bearable without total default (I). Both implicit.',
    ['statement-assumption', 'sa-policies-decisions', 'pyq']
  ),
  buildPYQ(
    'pyq-sad-02',
    'SBI PO Prelims',
    2021,
    'Statement: "To improve discipline, the school banned carrying expensive smartphones inside classrooms."\nAssumptions:\nI. Expensive smartphones in classrooms can distract students or harm discipline.\nII. Students will stop attending classes completely.',
    OPT_IMPLICIT,
    0,
    'Banning phones specifically for discipline presupposes distraction risk (I implicit); total school boycott is extreme nonsense (II fails).',
    ['statement-assumption', 'sa-policies-decisions', 'pyq']
  ),
  buildPYQ(
    'pyq-sad-03',
    'SSC CGL Tier-II',
    2023,
    'Statement: "The State Electricity Board opened online complaint counters so rural consumers avoid long district-office queues."\nAssumptions:\nI. Rural consumers are able to access online complaint mechanisms.\nII. Queues at district offices previously caused inconvenience for rural consumers.',
    OPT_IMPLICIT,
    2,
    'Both accessibility/usability of online counters (I) and earlier queue inconvenience (II) underpin the policy cleanly. Both implicit.',
    ['statement-assumption', 'sa-policies-decisions', 'pyq']
  ),
  buildPYQ(
    'pyq-sad-04',
    'OPSC CSAT',
    2022,
    'Statement: "Municipal Library waived late fines for one week to recover overdue books pending since last year."\nAssumptions:\nI. Fine waiver may motivate borrowers holding overdue books to return them.\nII. Borrowers will steal twice as many books during the waiver week.',
    OPT_IMPLICIT,
    0,
    'Fines amnesty expects overdue returns to respond positively (I implicit); anticipating doubled theft contradicts why amnesty ran (II fails).',
    ['statement-assumption', 'sa-policies-decisions', 'pyq']
  ),
];

// ─── Subtopic 4: Extreme Words, Restatements & Out-of-Scope Traps ─────────────

const EXTREME_REJECTION_SEQUENCES: VisualSequence[] = [
  {
    id: 'sa-er-1',
    type: 'concept_hook',
    title: 'Four Universal Rejection Filters',
    subtitle: 'Spot Bad Assumptions in Under 5 Seconds',
    content: {
      heroStatement:
        'Nearly 70% of invalid assumptions in SSC and Banking exams repeat four predictable flaws: Extreme Absolutes ("only/always"), Verbatim Restatements, Out-of-Scope Competitors, and Impossible Guarantees.',
      explanation:
        'Training your eye to flag these four structural defects saves enormous exam time without sacrificing accuracy.',
    },
  },
  {
    id: 'sa-er-2',
    type: 'relationship_viz',
    title: 'The Four Disqualifying Assumption Traps',
    subtitle: 'Automatic Red-Flag Taxonomy',
    content: {
      heroStatement: 'Inspect why each red-flag pattern invalidates candidate assumptions immediately.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Four Auto-Reject Assumption Flaws',
        cases: [
          {
            id: 'er-only-always',
            label: '1. Extreme Modifiers',
            badge: 'Only / All / Never',
            rule: 'Words like "only method", "nobody else", "every single citizen", or "always fails" overreach well beyond realistic assumptions.',
            example: '"Eat Oats for soluble fiber" never assumes "ONLY Oats contain fiber."',
            color: 'navy',
          },
          {
            id: 'er-restate',
            label: '2. Direct Restatement',
            badge: 'Zero Hidden Premise',
            rule: 'If Candidate A simply rephrases facts stated openly in the prompt, it is a restatement (or literal conclusion), NOT an unstated assumption.',
            example: '"Ticket costs rose 10%" does not "assume" "Tickets became costlier than before."',
            color: 'blue',
          },
          {
            id: 'er-rival-attack',
            label: '3. Competitor / Out-of-Scope Slurs',
            badge: 'Unmentioned Sector',
            rule: 'Praising Brand X never assumes Brand Y is broken, dishonest, or shutting down.',
            example: '"Airline A flies non-stop to City K" does NOT assume "Airline B crashes frequently."',
            color: 'emerald',
          },
          {
            id: 'er-perfection',
            label: '4. Guaranteed Total Cure',
            badge: 'Certainty Overclaim',
            rule: 'Policies/warnings aim to help or deter; assuming "100% of problems vanish tomorrow" fails automatically.',
            example: '"Traffic cameras added" never assumes "Zero traffic violations occur forever after."',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sa-er-3',
    type: 'formula_rule',
    title: 'Instant Red-Flag Screening Checklist',
    subtitle: 'Scope & Certainty Calibration',
    content: {
      heroStatement: 'Implicit = Unstated + Proportionate + Within Domain',
      governingFormula: 'Disqualify If: Restatement OR ExtremeAbsolute OR AlienComparison OR FutureCertainty',
      formulaVariables: [
        { symbol: 'Only / Sole', meaning: 'Eliminates valid alternatives unmentioned in statement -> Reject.' },
        { symbol: 'Every / All', meaning: 'Turns modest expectation into zero-exception rule -> Reject.' },
        { symbol: 'Word Copy', meaning: 'Repeats premise instead of exposing prerequisite -> Reject.' },
      ],
      whenToUse: 'Run quickly across both I and II before committing to any choice.',
      whenNotToUse: 'Be careful: if the prompt itself literally says "Only doctors...", restricting to doctors CAN be implicit!',
    },
  },
  {
    id: 'sa-er-4',
    type: 'comparison',
    title: 'Calibrated Word ("Some / May") vs Absolute ("Only / All")',
    subtitle: 'Fine Verbal Distinction',
    content: {
      heroStatement: 'Statement: "Bank launched mobile app for instant utility bill payments."',
      comparisonLeft: {
        title: 'Calibrated Assumptions (Valid)',
        items: [
          '"Many customers own smartphones capable of running banking apps"',
          '"Some customers may appreciate faster bill payment on mobile"',
          'Modest, realistic, and strictly aligned with bank’s goal',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Overclaimed Absolutes (Reject)',
        items: [
          '"Every single customer owns a smartphone and high-speed Wi-Fi"',
          '"Utility bills can ONLY be paid through mobile apps anymore"',
          'Violates non-exclusivity and partial-adoption reality',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sa-er-5',
    type: 'exam_trap',
    title: 'False Contrast Assuming Negative Opposite',
    subtitle: '"Best Seller" != "Everything Else Sells Zero"',
    content: {
      trapInsight: {
        trapName: 'Concluding "All Rivals Failed" From One Brand’s Strength',
        fallacyExplanation:
          'Prompt says "Train Rajdhani offers punctual overnight comfort between X and Y". Students accept "Bus services between X and Y are dirty and always late". Praise for X never presupposes failure of Y unless contrasted directly.',
        correctReasoning:
          'Keep inferences focused cleanly on Train Rajdhani and travelers seeking overnight comfort.',
        howToEvade:
          'Check whether the competitor entity (Bus/Rival B) even appeared in the speaker’s comparison.',
        speedRule: 'Praise for A never proves contempt for unmentioned B.',
      },
    },
  },
  {
    id: 'sa-er-6',
    type: 'worked_example',
    title: 'Walkthrough: Spotting Red-Flag Flaws',
    subtitle: 'Restatement vs Exclusivity Rejection',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Because Train #14 departed two hours late, passengers missed their connecting ferry." Candidate Assumptions: I. Train #14 left behind schedule by two hours (Explicit Restatement). II. No alternative road transport exists anywhere in the nation (Extreme Leap).',
        steps: [
          {
            stepNumber: 1,
            title: 'Prune Candidate I (Explicit Restatement)',
            explanation: '"Train #14 departed two hours late" is already stated verbatim — not an unstated assumption.',
          },
          {
            stepNumber: 2,
            title: 'Prune Candidate II (Extreme Scope Leap)',
            explanation: 'Missing one ferry never requires zero road transport across the entire nation.',
          },
        ],
        finalAnswer: 'Neither assumption I nor II is implicit.',
      },
    },
  },
  {
    id: 'sa-er-7',
    type: 'active_recall',
    title: 'Active Recall: Competitor Comparison Trap',
    subtitle: 'Instant Red-Flag Drill',
    content: {
      recallChallenge: {
        prompt: 'Test whether either assumption survives:',
        question:
          'Statement: "Visit GreenHills Eco-Resort for serene mountain views." Assumption I: GreenHills Eco-Resort is superior to every beach resort in Asia. Assumption II: Only mountain resorts provide peaceful vacations.',
        answer: 'Neither assumption I nor II is implicit.',
        explanation:
          'I compares unmentioned Asia-wide beach resorts; II uses the extreme exclusive "Only mountain resorts". Both fail.',
      },
    },
  },
  {
    id: 'sa-er-8',
    type: 'concept_summary',
    title: 'Summary: Instant Rejection Guards',
    subtitle: 'Zero-Flaw Elimination',
    content: {
      summaryData: {
        mainConcept: 'Screening Extreme Modifiers, Restatements & Alien Rivals',
        governingRule:
          'Automatically suspect "only", "all", "never", verbatim copies of premise lines, and unprovoked attacks on rivals.',
        importantExample:
          '"Learn Python for data jobs" NEVER assumes "Only Python works for data" or "Java is obsolete."',
        keyTakeaway:
          'Wait for exact proportionality: good assumptions match the speaker’s claim size without inflating it.',
      },
    },
  },
];

const EXTREME_REJECTION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sa-er-task-1',
    type: 'conclusion_validation',
    title: 'Catch Extreme Word Disqualifier',
    instructions: 'Identify which candidate FAILS because of an unwarranted absolute modifier.',
    data: {
      statementContext: 'Statement: "Electric metro feeder vans cut last-mile pollution in Zone A."',
      conclusions: [
        'Electric feeder vans are the ONLY way any city can reduce pollution.',
        'Last-mile commuters travel inside Zone A.',
        'Cutting last-mile pollution in Zone A is considered desirable.',
        'Feeder vans emit less tailpipe pollution than older diesel autos.',
      ],
      options: [
        { id: 'o1', text: 'Electric feeder vans are the ONLY way any city can reduce pollution.', isCorrect: true },
        { id: 'o2', text: 'Last-mile commuters travel inside Zone A.', isCorrect: false },
        { id: 'o3', text: 'Cutting last-mile pollution in Zone A is considered desirable.', isCorrect: false },
        { id: 'o4', text: 'Feeder vans emit less tailpipe pollution than older diesel autos.', isCorrect: false },
      ],
      explanation: '"ONLY way any city can reduce pollution" introduces universal exclusivity absent from Zone A’s measure.',
    },
  },
  {
    id: 'sa-er-task-2',
    type: 'fill_missing',
    title: 'Filter Competitor Attack Fallacy',
    instructions: 'Identify why "Competitor Brand B fails within a week" is invalid.',
    data: {
      sentenceWithBlank:
        'Promoting Brand A’s 5-year warranty does NOT imply Rival B ___ because unmentioned alternatives cannot be condemned by implication.',
      missingOptions: [
        { id: 'f1', text: 'produces defective items that break within a week', isCorrect: true },
        { id: 'f2', text: 'sells products in completely unrelated industries', isCorrect: false },
        { id: 'f3', text: 'shares a warehouse with Brand A', isCorrect: false },
        { id: 'f4', text: 'publishes financial audits every June', isCorrect: false },
      ],
      explanation: 'Highlighting one brand’s strength assumes buyers care about durability, not that competitors fail.',
    },
  },
  {
    id: 'sa-er-task-3',
    type: 'conclusion_validation',
    title: 'Reject Restatement Claim',
    instructions: 'Spot the option that fails because it is merely stated explicitly, NOT unstated.',
    data: {
      statementContext: 'Statement: "Since electricity tariffs climbed 15% in May, cold-storage operators raised monthly locker rent."',
      conclusions: [
        'Electricity tariffs increased in May (Explicit verbatim fact!).',
        'Cold storage operations consume significant electricity.',
        'Operators pass part of higher power expenses into rent.',
        'Maintaining profitability matters to cold-storage operators.',
      ],
      options: [
        { id: 'o1', text: 'Electricity tariffs increased in May (Explicit verbatim fact!).', isCorrect: true },
        { id: 'o2', text: 'Cold storage operations consume significant electricity.', isCorrect: false },
        { id: 'o3', text: 'Operators pass part of higher power expenses into rent.', isCorrect: false },
        { id: 'o4', text: 'Maintaining profitability matters to cold-storage operators.', isCorrect: false },
      ],
      explanation: 'An assumption must be implicit (unstated), not repeated verbatim.',
    },
  },
  {
    id: 'sa-er-task-4',
    type: 'match',
    title: 'Match Invalid Claim to Exact Flaw',
    instructions: 'Pair each disqualified candidate assumption with the rule it breaks.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"Only our app prevents errors"', right: 'Extreme Exclusivity ("only")' },
        { id: 'm2', left: '"All errors vanished permanently"', right: 'Guaranteed 100% Perfection' },
        { id: 'm3', left: '"Rival banks steal deposits"', right: 'Out-of-Scope Competitor Slur' },
        { id: 'm4', left: '"Sales fell by 20% (same as text)"', right: 'Explicit Restatement' },
      ],
      explanation: 'Sorting bad assumptions by flaw type locks accuracy above 95%.',
    },
  },
];

const EXTREME_REJECTION_PRACTICE: StatementAssumptionSeedQuestion[] = [
  buildQuestion(
    'sac-q-01',
    'Extreme Words & Restatement Traps',
    'easy',
    'Statement: "Drink Herbal Tea H twice daily to aid comfortable digestion."\nAssumptions:\nI. Herbal Tea H is the ONLY beverage anywhere that supports digestion.\nII. Some readers wish to maintain comfortable digestion.',
    OPT_IMPLICIT,
    1,
    '"ONLY beverage anywhere" commits an extreme exclusivity leap (I fails). Targeting digestive comfort presupposes some readers want it (II implicit).',
    ['statement-assumption', 'sa-extreme-restatement']
  ),
  buildQuestion(
    'sac-q-02',
    'Extreme Words & Restatement Traps',
    'easy',
    'Statement: "Because Monsoon arrived early in June, reservoir water storage crossed 80% capacity."\nAssumptions:\nI. Monsoon arrived early in June.\nII. Rainwater from the monsoon feeds reservoir storage levels.',
    OPT_IMPLICIT,
    1,
    'Candidate I explicitly appears inside the opening clause (restatement, not assumption), whereas II is the unstated causal link connecting monsoon timing to reservoir level.',
    ['statement-assumption', 'sa-extreme-restatement']
  ),
  buildQuestion(
    'sac-q-03',
    'Extreme Words & Restatement Traps',
    'easy',
    'Statement: "Airlines should deploy fuel-efficient jets to lower operating emissions."\nAssumptions:\nI. Fuel-efficient jets consume less fuel per trip, reducing emissions.\nII. All older jets automatically catch fire mid-air.',
    OPT_IMPLICIT,
    0,
    'Causal fuel-efficiency benefit is required (I implicit); "all older jets catch fire" is absurd exaggeration (II fails).',
    ['statement-assumption', 'sa-extreme-restatement']
  ),
  buildQuestion(
    'sac-q-04',
    'Extreme Words & Restatement Traps',
    'easy',
    'Statement: "Try Stationery Store B for wide collections of drafting compasses and rulers."\nAssumptions:\nI. Every other stationery store in the country went bankrupt.\nII. All architects shop at Store B exclusively every morning.',
    OPT_IMPLICIT,
    3,
    'Both I (competitor bankruptcy) and II ("all/exclusively every morning") fail due to unstated slurs and extreme absolutes -> Neither is implicit.',
    ['statement-assumption', 'sa-extreme-restatement']
  ),
  buildQuestion(
    'sac-q-05',
    'Extreme Words & Restatement Traps',
    'medium',
    'Statement: "Many college graduates opt for short coding bootcamps to sharpen practical programming skills."\nAssumptions:\nI. Short coding bootcamps can strengthen practical programming skills.\nII. Regular college degrees never teach any mathematics or computer concepts.',
    OPT_IMPLICIT,
    0,
    'Opting for bootcamps specifically for practical skills presumes I; dismissing college degrees completely ("never teach any") exaggerates cleanly (II fails).',
    ['statement-assumption', 'sa-extreme-restatement']
  ),
  buildQuestion(
    'sac-q-06',
    'Extreme Words & Restatement Traps',
    'medium',
    'Statement: "Take regular brisk evening walks to keep blood pressure steady."\nAssumptions:\nI. Regular brisk walks can help maintain steady blood pressure.\nII. Everyone who walks in the evening lives past 100 years without illness.',
    OPT_IMPLICIT,
    0,
    'Health benefit link is required (I implicit); immortality/100-year guarantee fails wildly (II).',
    ['statement-assumption', 'sa-extreme-restatement']
  ),
  buildQuestion(
    'sac-q-07',
    'Extreme Words & Restatement Traps',
    'medium',
    'Statement: "Wear noise-cancelling ear muffs inside Generator Room 2 where decibels exceed 95 dB."\nAssumptions:\nI. Noise levels above 95 dB in Generator Room 2 can harm unprotected ears.\nII. Generator Room 2 runs silent as a library throughout every weekend.',
    OPT_IMPLICIT,
    0,
    'Protective rule requires noise-hazard risk (I implicit); silent weekend contradiction is irrelevant/false (II fails).',
    ['statement-assumption', 'sa-extreme-restatement']
  ),
  buildQuestion(
    'sac-q-08',
    'Extreme Words & Restatement Traps',
    'medium',
    'Statement: "City T’s weekend farmers market opens at 6 AM for buyers seeking fresh orchard produce."\nAssumptions:\nI. Fresh orchard produce is likely to be available at the 6 AM weekend market.\nII. No supermarkets exist anywhere inside City T.',
    OPT_IMPLICIT,
    0,
    'Fresh produce availability justifies recommending 6 AM shopping (I implicit); zero supermarkets is out-of-scope exaggeration (II fails).',
    ['statement-assumption', 'sa-extreme-restatement']
  ),
  buildQuestion(
    'sac-q-09',
    'Extreme Words & Restatement Traps',
    'hard',
    'Statement: "Although Hotel Peak sits ten kilometres from the station, weekend occupancy exceeds 90% due to forest views."\nAssumptions:\nI. Scenic forest views draw guests enough to offset a ten-kilometre station distance.\nII. All travelers hate staying within two kilometres of any railway station.',
    OPT_IMPLICIT,
    0,
    'Explaining 90% occupancy DESPITE distance requires views outweighing distance (I implicit); hating station hotels everywhere fails (II).',
    ['statement-assumption', 'sa-extreme-restatement']
  ),
  buildQuestion(
    'sac-q-10',
    'Extreme Words & Restatement Traps',
    'hard',
    'Statement: "Upgrade your router firmware whenever security patches release to block known network vulnerabilities."\nAssumptions:\nI. Every older router already experienced total hard-drive failure yesterday.\nII. Updating firmware guarantees routers will remain immune to every future unknown exploit forever.',
    OPT_IMPLICIT,
    3,
    'Notice prompt targets "known vulnerabilities" — assuming universal hard-drive failure (I) and immunity to EVERY unknown future exploit forever (II) both fail -> Neither.',
    ['statement-assumption', 'sa-extreme-restatement']
  ),
  buildQuestion(
    'sac-q-11',
    'Extreme Words & Restatement Traps',
    'hard',
    'Statement: "Please queue along the blue line so boarding finishes smoothly within ten minutes."\nAssumptions:\nI. Orderly queuing along the blue line speeds up or smooths boarding.\nII. Without queues, zero passengers would ever buy tickets for travel.',
    OPT_IMPLICIT,
    0,
    'Queue efficiency supports smoother 10-minute boarding (I implicit); ticketing stops completely without queues fails (II).',
    ['statement-assumption', 'sa-extreme-restatement']
  ),
  buildQuestion(
    'sac-q-12',
    'Extreme Words & Restatement Traps',
    'hard',
    'Statement: "Chef Mira added roasted cumin specifically to enhance the aroma of Lentil Soup L."\nAssumptions:\nI. Roasted cumin contributes desirable aroma to dishes like Lentil Soup L.\nII. Roasted cumin is banned in every restaurant across Europe.',
    OPT_IMPLICIT,
    0,
    'Adding cumin specifically for aroma presupposes I; irrelevant extreme ban fails (II).',
    ['statement-assumption', 'sa-extreme-restatement']
  ),
];

const EXTREME_REJECTION_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-sac-01',
    'IBPS Clerk Prelims',
    2022,
    'Statement (Ad): "Use "X" cream to keep your skin clear and pimple-free."\nAssumptions:\nI. People desire clear, pimple-free skin.\nII. "X" cream is the only skin cream sold in the market.',
    OPT_IMPLICIT,
    0,
    'Consumer demand for clear skin is presupposed (I implicit), while "only cream in market" fails extreme exclusivity (II).',
    ['statement-assumption', 'sa-extreme-restatement', 'pyq']
  ),
  buildPYQ(
    'pyq-sac-02',
    'SSC CHSL Tier-I',
    2023,
    'Statement: "Although she spent five years studying music, Meera could not clear Stage 1 of the audition."\nAssumptions:\nI. Five years of music study is generally expected to help pass Stage 1.\nII. Nobody who studies music for five years ever clears an audition.',
    OPT_IMPLICIT,
    0,
    '"Although" signals unexpected outcome against expectation I; universal failure "nobody clears" contradicts the premise tone (II fails).',
    ['statement-assumption', 'sa-extreme-restatement', 'pyq']
  ),
  buildPYQ(
    'pyq-sac-03',
    'RRB NTPC CBT-1',
    2021,
    'Statement: "Detergent WashMax cleans stubborn grease stains effortlessly — Advertisement."\nAssumptions:\nI. Other detergents spoil clothes permanently.\nII. Customers find removing stubborn grease stains useful.',
    OPT_IMPLICIT,
    1,
    'I attacks competitors unfairly (not implicit); II captures the genuine customer need targeted by the ad (Only II implicit).',
    ['statement-assumption', 'sa-extreme-restatement', 'pyq']
  ),
  buildPYQ(
    'pyq-sac-04',
    'SBI PO Prelims',
    2022,
    'Statement: "A warning posted outside Construction Zone K: Hard hats compulsory."\nAssumptions:\nI. Working/walking inside Zone K carries head-injury risks.\nII. Every citizen outside Zone K wears a hard hat 24 hours a day.',
    OPT_IMPLICIT,
    0,
    'Head-injury hazard in Zone K justifies hard-hat rules (I implicit); 24-hour use everywhere fails absurdly (II).',
    ['statement-assumption', 'sa-extreme-restatement', 'pyq']
  ),
];

// ─── Subtopic 5: CSAT Passage & Multi-Clue Assumptions ────────────────────────

const CSAT_ASSUMPTION_SEQUENCES: VisualSequence[] = [
  {
    id: 'sa-cs-1',
    type: 'concept_hook',
    title: 'UPSC CSAT & Mains Passage Assumptions',
    subtitle: 'Bridging Author Arguments Without External Bias',
    content: {
      heroStatement:
        'UPSC CSAT passages ask: "Which of the following is/are the most valid assumption(s) that the author relies on?" — never confuse what the passage explicitly recommends with what MUST be true for the argument to work.',
      explanation:
        'CSAT tests deep critical comprehension across economy, environment, governance, and science using tightly crafted two-statement pairs ("1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2").',
    },
  },
  {
    id: 'sa-cs-2',
    type: 'relationship_viz',
    title: 'Four CSAT Passage Assumption Techniques',
    subtitle: 'Logical Gaps & Bridge Premises',
    content: {
      heroStatement: 'Inspect the four diagnostic methods for solving UPSC CSAT assumption questions.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'CSAT Passage Assumption Frameworks',
        cases: [
          {
            id: 'cs-bridge-gap',
            label: '1. Missing Premise Bridge',
            badge: 'Evidence -> Claim',
            rule: 'When Premise talks about X ("rainfall timing shifted") and Claim talks about Y ("food prices spike"), the assumption bridges X -> Y ("shifting rain hurts crop yields that set food prices").',
            example: 'Locate any new concept appearing in the conclusion not yet linked in evidence!',
            color: 'navy',
          },
          {
            id: 'cs-scope-match',
            label: '2. Scope & Region Lock',
            badge: 'Zero Over-Extension',
            rule: 'If a passage discusses tropical coastal mangroves, reject options claiming "Arctic glaciers" or "all human diseases."',
            example: 'CSAT loves sneaking global/permanent leaps into Choice 2.',
            color: 'blue',
          },
          {
            id: 'cs-anti-normative',
            label: '3. Action vs Underlying Premise',
            badge: 'Avoid Should-Prescriptions',
            rule: 'Choices beginning with "The government ought to ban..." describe policy Courses of Action, NOT logical assumptions underlying the author’s factual claim.',
            example: 'Look for descriptive preconditions ("is possible / affects / limits"), not orders.',
            color: 'emerald',
          },
          {
            id: 'cs-neg-fail',
            label: '4. CSAT Negation Check',
            badge: 'Falsify Argument',
            rule: 'Test: if Candidate Statement were completely FALSE in reality, would the author’s final judgment fail?',
            example: 'If denying Candidate destroys the passage’s closing claim, it IS a true assumption.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sa-cs-3',
    type: 'formula_rule',
    title: 'The Bridge-Term Gap Formula',
    subtitle: 'Evidence -> Gap -> Conclusion',
    content: {
      heroStatement: 'Premise Uses Concept P; Claim Uses Concept Q  ==>  Assumption Bridges (P <-> Q)',
      governingFormula: 'Necessary Assumption = Missing Link Bridging Evidence P to Claim Q',
      formulaVariables: [
        { symbol: 'Evidence P', meaning: 'Explicit observation or statistic printed in passage.' },
        { symbol: 'Claim Q', meaning: 'Author’s main warning, judgment, or prediction.' },
        { symbol: 'Bridge', meaning: 'Unstated factual link without which P cannot justify Q.' },
      ],
      whenToUse: 'Essential for 4–6 sentence UPSC CSAT passages on climate, agriculture, technology, or public policy.',
      whenNotToUse: 'Never treat a minor supporting detail as sufficient to overturn the central bridge.',
    },
  },
  {
    id: 'sa-cs-4',
    type: 'comparison',
    title: 'Underlying Assumption vs Policy Recommendation',
    subtitle: 'Most Common CSAT Trap',
    content: {
      heroStatement: 'Passage: "Monoculture crops lose fertility and invite pest outbreaks across Zone P."',
      comparisonLeft: {
        title: 'Valid Passage Assumptions',
        items: [
          'Crop diversity helps sustain soil nutrients or limit uniform pest spread',
          'Soil fertility and pest control affect long-term agricultural stability in Zone P',
          'Describes underlying causal reality relied on by the author',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Invalid "Should" Courses of Action',
        items: [
          'Farmers should be jailed for growing rice two years straight',
          'All chemical fertilizers across Asia must be banned immediately',
          'Injects unstated coercive mandates not assumed in the critique',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sa-cs-5',
    type: 'exam_trap',
    title: 'Selecting an Option Because "It Sounds Like Good Advice"',
    subtitle: 'No. 1 UPSC CSAT Mistake',
    content: {
      trapInsight: {
        trapName: 'Falling for Socially Noble Platitudes Unanchored to Passage Logic',
        fallacyExplanation:
          'CSAT often wraps an environmental or social truism ("Education transforms society forever" or "Clean governance is vital for democracy") as Statement 2 when the passage specifically argued about rainwater harvesting!',
        correctReasoning:
          'A valid assumption MUST tie tightly to the exact mechanism inside the passage.',
        howToEvade:
          'Verify that negating the statement damages THAT specific passage’s conclusion — not just civilization in general.',
        speedRule: 'Broad moral truisms unrelated to the passage mechanism are always invalid CSAT distractors.',
      },
    },
  },
  {
    id: 'sa-cs-6',
    type: 'worked_example',
    title: 'Walkthrough: Multi-Clue Economic Passage',
    subtitle: 'CSAT Format Verification',
    content: {
      exampleProblem: {
        statement:
          'Passage: "Simply wiring rural bank branches to fibre internet has not boosted formal savings unless local residents trust digital passbooks and can resolve errors swiftly nearby." Assumptions: 1. Infrastructure connectivity alone is insufficient to drive sustained formal digital banking adoption. 2. Trust and local grievance redressal shape whether rural users adopt digital banking.',
        steps: [
          {
            stepNumber: 1,
            title: 'Test Assumption 1',
            explanation: '"Wiring fibre alone has not boosted savings unless..." explicitly rests on infrastructure alone being insufficient -> 1 valid.',
          },
          {
            stepNumber: 2,
            title: 'Test Assumption 2',
            explanation: 'Conditioning adoption strictly on trust and swift error resolution assumes both affect usage -> 2 valid.',
          },
        ],
        finalAnswer: 'Both 1 and 2 follow.',
      },
    },
  },
  {
    id: 'sa-cs-7',
    type: 'active_recall',
    title: 'Active Recall: Gap-Bridge Discovery',
    subtitle: 'Identify the Unstated Causal Link',
    content: {
      recallChallenge: {
        prompt: 'Spot the hidden link required by this argument:',
        question:
          'Passage: "Early-warning coastal sirens fail to cut cyclone casualties if evacuees have no elevated concrete shelters within walking distance." Assumption I: Safe accessible shelters reduce casualties when evacuation warnings arrive. Assumption II: Coastal storms happen every Tuesday.',
        answer: 'Only assumption I is implicit.',
        explanation:
          'Linking sirens -> shelter access -> reduced casualties presupposes accessible elevated shelters save warned evacuees (I implicit); storm schedule claims are absurd (II).',
      },
    },
  },
  {
    id: 'sa-cs-8',
    type: 'concept_summary',
    title: 'Summary: CSAT Assumption Precision',
    subtitle: 'Tight Bridge Validation',
    content: {
      summaryData: {
        mainConcept: 'Gap-Bridging & Anti-Truism Discipline',
        governingRule:
          'Select assumptions that connect passage evidence to author claim cleanly and pass negation — discard external truisms and heavy mandates.',
        importantExample:
          'Connecting soil bacteria loss -> lower yield presupposes soil microbes affect crop nutrition.',
        keyTakeaway:
          'Stay anchored strictly inside the passage’s exact causal boundary.',
      },
    },
  },
];

const CSAT_ASSUMPTION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sa-cs-task-1',
    type: 'conclusion_validation',
    title: 'Bridge Passage Evidence to Claim',
    instructions: 'Select the assumption bridging: "Cold storage shortages force small growers to sell tomatoes cheap right at harvest."',
    data: {
      statementContext:
        'Passage: Cold storage shortages force small growers to dump perishable tomatoes right at harvest.',
      conclusions: [
        'Accessible cold storage could help small growers preserve harvest past peak-glut price drops.',
        'Large supermarket chains never buy tomatoes.',
        'All tomatoes grow without water or sunlight.',
        'Tomato exports should be prohibited by law.',
      ],
      options: [
        { id: 'o1', text: 'Accessible cold storage could help small growers preserve harvest past peak-glut price drops.', isCorrect: true },
        { id: 'o2', text: 'Large supermarket chains never buy tomatoes.', isCorrect: false },
        { id: 'o3', text: 'All tomatoes grow without water or sunlight.', isCorrect: false },
        { id: 'o4', text: 'Tomato exports should be prohibited by law.', isCorrect: false },
      ],
      explanation: 'Saying shortages FORCE immediate cheap sales presupposes storage access would enable holding beyond harvest glut.',
    },
  },
  {
    id: 'sa-cs-task-2',
    type: 'fill_missing',
    title: 'Prune Prescriptive & Platitude Traps',
    instructions: 'Identify why sweeping slogans fail CSAT assumption questions.',
    data: {
      sentenceWithBlank:
        'Unrelated social slogans ("Every citizen should love nature") fail CSAT tests because they neither bridge passage facts nor ___ .',
      missingOptions: [
        { id: 'f1', text: 'break the author’s specific argument when negated', isCorrect: true },
        { id: 'f2', text: 'use more than twelve English words', isCorrect: false },
        { id: 'f3', text: 'mention agricultural yields in hectares', isCorrect: false },
        { id: 'f4', text: 'cite government budget numbers', isCorrect: false },
      ],
      explanation: 'Valid assumptions are strictly necessary to the passage’s specific reasoning chain.',
    },
  },
  {
    id: 'sa-cs-task-3',
    type: 'conclusion_validation',
    title: 'Distinguish Causal Prerequisite',
    instructions: 'Given: "Rising ocean temperatures bleach coral reefs, shrinking coastal fish nurseries." What is assumed?',
    data: {
      statementContext: 'Chain: Warming ocean -> bleached coral -> shrinking coastal fish nurseries.',
      conclusions: [
        'Healthy coral ecosystems support juvenile coastal fish survival.',
        'Every deep-sea whale feeds exclusively on bleached coral.',
        'Oceans are colder near the equator than at the poles.',
        'Fishing trawlers caused global volcanic eruptions.',
      ],
      options: [
        { id: 'o1', text: 'Healthy coral ecosystems support juvenile coastal fish survival.', isCorrect: true },
        { id: 'o2', text: 'Every deep-sea whale feeds exclusively on bleached coral.', isCorrect: false },
        { id: 'o3', text: 'Oceans are colder near the equator than at the poles.', isCorrect: false },
        { id: 'o4', text: 'Fishing trawlers caused global volcanic eruptions.', isCorrect: false },
      ],
      explanation: 'Saying coral bleaching shrinks fish nurseries directly presupposes coral health sustains fish nurseries.',
    },
  },
  {
    id: 'sa-cs-task-4',
    type: 'match',
    title: 'Pair CSAT Clue With Assumption Check',
    instructions: 'Match each CSAT text feature with the right logical guard.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"X alone fails unless Y holds"', right: 'Both X insufficiency and Y relevance assumed' },
        { id: 'm2', left: 'Evidence = Rain, Claim = Inflation', right: 'Demand bridge Rain -> Crops -> Prices' },
        { id: 'm3', left: '"Government ought to..." choice', right: 'Course of Action (usually invalid as assumption)' },
        { id: 'm4', left: '"Always / Across all nations"', right: 'Scope exaggeration (Reject)' },
      ],
      explanation: 'Structural checks protect accuracy on dense UPSC & Mains passages.',
    },
  },
];

const CSAT_ASSUMPTION_PRACTICE: StatementAssumptionSeedQuestion[] = [
  buildQuestion(
    'saf-q-01',
    'CSAT Passage Assumptions',
    'easy',
    'Passage: "Building wide highways without safe feeder bus networks locks suburban commuters into private cars."\nAssumptions:\nI. Accessible feeder transit shapes whether suburban residents shift away from private cars.\nII. Wide highways alone automatically replace commuter rail everywhere.',
    OPT_IMPLICIT,
    0,
    'Claiming missing feeder buses lock people into cars assumes feeder transit influences mode shift (I implicit); claiming highways replace rail contradicts the argument (II fails).',
    ['statement-assumption', 'sa-csat-passage']
  ),
  buildQuestion(
    'saf-q-02',
    'CSAT Passage Assumptions',
    'easy',
    'Passage: "Antibiotics lose effectiveness over time when used indiscriminately in routine poultry feed."\nAssumptions:\nI. Indiscriminate antibiotic use promotes biological resistance or lowers later efficacy.\nII. Chickens do not require shelter or drinking water.',
    OPT_IMPLICIT,
    0,
    'Linking routine overuse to lost effectiveness directly assumes biological resistance buildup (I implicit); unrelated shelter trivia fails (II).',
    ['statement-assumption', 'sa-csat-passage']
  ),
  buildQuestion(
    'saf-q-03',
    'CSAT Passage Assumptions',
    'easy',
    'Passage: "Expanding urban green wetlands buffers city neighbourhoods during sudden cloudbursts better than concrete storm drains alone."\nAssumptions:\nI. Natural wetlands absorb or slow flood runoff effectively.\nII. Urban drainage planning faces cloudburst flooding risks.',
    OPT_IMPLICIT,
    2,
    'Buffering during cloudbursts presupposes wetland absorption capacity (I) and urban cloudburst flood relevance (II). Both implicit.',
    ['statement-assumption', 'sa-csat-passage']
  ),
  buildQuestion(
    'saf-q-04',
    'CSAT Passage Assumptions',
    'easy',
    'Passage: "Subsidizing electricity without metering farm tube-wells encourages groundwater over-extraction in arid basins."\nAssumptions:\nI. Unpriced unmetered electricity removes financial restraint on continuous water pumping.\nII. Every farm across every wetland enjoys excessive floods year-round.',
    OPT_IMPLICIT,
    0,
    'Linking un-metered subsidies to over-extraction relies cleanly on I; contradicting arid-basin context fails (II).',
    ['statement-assumption', 'sa-csat-passage']
  ),
  buildQuestion(
    'saf-q-05',
    'CSAT Passage Assumptions',
    'medium',
    'Passage: "Publishing municipal audit dashboards online strengthens accountability only if citizens can interpret basic budget tables."\nAssumptions:\nI. Public understanding of audit data determines how effectively online transparency yields accountability.\nII. Mere online upload without comprehension does not guarantee accountability by itself.',
    OPT_IMPLICIT,
    2,
    '"Strengthens ONLY if citizens interpret tables" directly requires both citizen comprehension impact (I) and insufficiency of passive uploading alone (II). Both implicit.',
    ['statement-assumption', 'sa-csat-passage']
  ),
  buildQuestion(
    'saf-q-06',
    'CSAT Passage Assumptions',
    'medium',
    'Passage: "Replacing diverse native forests with single-species timber plantations lowers biodiversity even when overall canopy cover stays flat."\nAssumptions:\nI. Canopy percentage alone does not measure ecological biodiversity.\nII. Native forests support varied species differently from monoculture plantations.',
    OPT_IMPLICIT,
    2,
    'Both the distinction between canopy % and biodiversity (I) and differential habitat richness (II) underpin the ecological argument. Both implicit.',
    ['statement-assumption', 'sa-csat-passage']
  ),
  buildQuestion(
    'saf-q-07',
    'CSAT Passage Assumptions',
    'medium',
    'Passage: "Strict fuel-economy norms yield smaller oil savings if consumers simultaneously shift toward heavier SUVs."\nAssumptions:\nI. Heavier vehicle mix offsets efficiency gains achieved per vehicle class.\nII. Heavy SUVs consume zero petroleum products.',
    OPT_IMPLICIT,
    0,
    'Rebound via heavier SUVs offsetting fuel-economy norms requires heavier SUVs demanding higher fuel (I implicit); zero fuel contradicts the premise (II fails).',
    ['statement-assumption', 'sa-csat-passage']
  ),
  buildQuestion(
    'saf-q-08',
    'CSAT Passage Assumptions',
    'medium',
    'Passage: "Digitizing land title records eliminates duplicate sales only where biometric boundary surveys precede data entry."\nAssumptions:\nI. Digitizing unverified paper disputes without boundary checks fails to stop duplicate sales.\nII. Biometric boundary surveys help establish unambiguous parcel claims.',
    OPT_IMPLICIT,
    2,
    'Conditioning error-free digitization strictly on verified surveys assumes unverified data carries error risk (I) and surveys improve accuracy (II). Both implicit.',
    ['statement-assumption', 'sa-csat-passage']
  ),
  buildQuestion(
    'saf-q-09',
    'CSAT Passage Assumptions',
    'hard',
    'Passage: "Encouraging millet cultivation across semi-arid zones strengthens climate resilience, provided assured procurement reaches rural mandis."\nAssumptions:\nI. Guaranteed market uptake influences farmers’ willingness to adopt climate-resilient millets.\nII. Millets tolerate semi-arid weather variability better than fragile water-intensive crops.',
    OPT_IMPLICIT,
    2,
    'Both assured market incentive (I) and agro-climatic resilience of millets in semi-arid belts (II) are indispensable prerequisites. Both implicit.',
    ['statement-assumption', 'sa-csat-passage']
  ),
  buildQuestion(
    'saf-q-10',
    'CSAT Passage Assumptions',
    'hard',
    'Passage: "Automated grading accelerates university exam results yet struggles to evaluate nuanced open-ended ethics essays."\nAssumptions:\nI. Evaluating nuanced open-ended reasoning requires judgment beyond current automated grading checks.\nII. All universities should abolish ethics courses immediately.',
    OPT_IMPLICIT,
    0,
    'Explaining where automation struggles relies on judgment complexity (I implicit); abolishing ethics courses is absurd external advice (II fails).',
    ['statement-assumption', 'sa-csat-passage']
  ),
  buildQuestion(
    'saf-q-11',
    'CSAT Passage Assumptions',
    'hard',
    'Passage: "Heavy import tariffs protect domestic steel mills temporarily yet raise input costs for local engineering exporters."\nAssumptions:\nI. Local engineering exporters utilize steel as a manufacturing input.\nII. Domestic steel tariffs influence prices paid by downstream engineering firms.',
    OPT_IMPLICIT,
    2,
    'Both downstream steel usage (I) and tariff price transmission (II) are strictly necessary for steel tariffs to raise engineering export input costs. Both implicit.',
    ['statement-assumption', 'sa-csat-passage']
  ),
  buildQuestion(
    'saf-q-12',
    'CSAT Passage Assumptions',
    'hard',
    'Passage: "Preventive primary healthcare clinics cut catastrophic hospital bills far more affordably than building tertiary trauma centers alone."\nAssumptions:\nI. Early primary diagnosis can avert costly medical escalations later.\nII. Building tertiary trauma centers alone costs more per prevented crisis than early primary intervention.',
    OPT_IMPLICIT,
    2,
    'Early prevention averting escalation (I) and comparative cost-effectiveness over standalone tertiary expansion (II) form the exact core premise pair. Both implicit.',
    ['statement-assumption', 'sa-csat-passage']
  ),
];

const CSAT_ASSUMPTION_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-saf-01',
    'UPSC CSAT',
    2021,
    'Passage: "With rising groundwater salinity, small coastal farmers face shrinking rice yields unless salt-tolerant varieties replace fragile hybrids."\nWhich assumption is most valid?',
    [
      'Salt-tolerant varieties can maintain coastal rice output better under rising soil salinity.',
      'Coastal rice growers refuse every agricultural innovation.',
      'Sea water should be pumped onto mountain farms.',
      'All inland rivers carry pure drinking water indefinitely.',
    ],
    0,
    'Recommending salt-tolerant replacement specifically under salinity stress presupposes salt-tolerant breeds perform better under saline soil.',
    ['statement-assumption', 'sa-csat-passage', 'pyq']
  ),
  buildPYQ(
    'pyq-saf-02',
    'UPSC CSAT',
    2022,
    'Passage: "Merely increasing classroom tablet distribution rarely lifts learning outcomes without teacher training in interactive pedagogy."\nAssumptions:\nI. Hardware distribution alone is not sufficient to transform classroom learning.\nII. Teacher capability in pedagogical use amplifies educational technology outcomes.',
    OPT_IMPLICIT,
    2,
    'Both insufficiency of hardware alone (I) and pivotal role of teacher training (II) are direct preconditions of the passage claim. Both implicit.',
    ['statement-assumption', 'sa-csat-passage', 'pyq']
  ),
  buildPYQ(
    'pyq-saf-03',
    'IBPS PO Mains',
    2022,
    'Passage: "Extending credit guarantees to women-led micro-enterprises unlocks rural income only when collateral rules stop excluding lease-holders."\nAssumptions:\nI. Collateral barriers can prevent women micro-entrepreneurs from accessing formal guarantees.\nII. Non-landowning lease-holders run viable rural enterprises.',
    OPT_IMPLICIT,
    2,
    'Conditioning success on reforming collateral exclusions assumes collateral currently blocks viable entrepreneurs (I) and lease-holders operate real enterprises (II). Both implicit.',
    ['statement-assumption', 'sa-csat-passage', 'pyq']
  ),
  buildPYQ(
    'pyq-saf-04',
    'OPSC CSAT',
    2023,
    'Passage: "Plastic packaging restrictions falter unless affordable biodegradable alternatives scale up simultaneously across neighbourhood groceries."\nWhich assumption holds cleanly?',
    [
      'Availability and affordability of alternatives affect practical compliance with plastic bans.',
      'Groceries never pack dry grains or vegetables.',
      'Biodegradable materials cost zero rupees globally.',
      'Supermarkets operate only inside capital airports.',
    ],
    0,
    'Linking restriction failure directly to affordable scalable alternatives assumes supply/affordability shapes grocery compliance.',
    ['statement-assumption', 'sa-csat-passage', 'pyq']
  ),
];

// ─── Subtopic Bundle Registry ─────────────────────────────────────────────────

export interface StatementAssumptionSubtopicBundle {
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
  practiceQuestions: StatementAssumptionSeedQuestion[];
  pyqs: PYQItem[];
  tagSlugs: string[];
}

export const STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES: Record<
  StatementAssumptionSubtopicKey,
  StatementAssumptionSubtopicBundle
> = {
  negation_test_and_implicit_presuppositions: {
    nodeId: SA_NS_UUIDS.negation_test_and_implicit_presuppositions.nodeId,
    slug: 'negation_test_and_implicit_presuppositions',
    title: 'The Negation Test & Implicit Presuppositions',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Assumption/negation_test_and_implicit_presuppositions',
    serialNumber: '01.02.05.01',
    lessonId: SA_NS_UUIDS.negation_test_and_implicit_presuppositions.lessonId,
    topicId: SA_NS_UUIDS.negation_test_and_implicit_presuppositions.topicId,
    summary:
      'Isolating necessary unstated beliefs via the Negation Test, causal feasibility checks, and restatement filtering.',
    sequences: NEGATION_PRESUPPOSITION_SEQUENCES,
    tasks: NEGATION_PRESUPPOSITION_TASKS,
    practiceQuestions: NEGATION_PRESUPPOSITION_PRACTICE,
    pyqs: NEGATION_PRESUPPOSITION_PYQS,
    tagSlugs: ['statement-assumption', 'sa-negation-test', 'statement-assumption-format'],
  },
  advertisements_appeals_and_warnings: {
    nodeId: SA_NS_UUIDS.advertisements_appeals_and_warnings.nodeId,
    slug: 'advertisements_appeals_and_warnings',
    title: 'Public Notices, Advertisements & Warnings',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Assumption/advertisements_appeals_and_warnings',
    serialNumber: '01.02.05.02',
    lessonId: SA_NS_UUIDS.advertisements_appeals_and_warnings.lessonId,
    topicId: SA_NS_UUIDS.advertisements_appeals_and_warnings.topicId,
    summary:
      'Evaluating commercial ads, safety banners, discount offers, and donation drives from the issuer’s perspective.',
    sequences: AD_NOTICE_SEQUENCES,
    tasks: AD_NOTICE_TASKS,
    practiceQuestions: AD_NOTICE_PRACTICE,
    pyqs: AD_NOTICE_PYQS,
    tagSlugs: ['statement-assumption', 'sa-ads-notices', 'statement-assumption-format'],
  },
  government_policies_and_executive_decisions: {
    nodeId: SA_NS_UUIDS.government_policies_and_executive_decisions.nodeId,
    slug: 'government_policies_and_executive_decisions',
    title: 'Administrative Decisions, Bans & Policies',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Assumption/government_policies_and_executive_decisions',
    serialNumber: '01.02.05.03',
    lessonId: SA_NS_UUIDS.government_policies_and_executive_decisions.lessonId,
    topicId: SA_NS_UUIDS.government_policies_and_executive_decisions.topicId,
    summary:
      'Checking feasibility, targeted room for improvement, and desired outcomes behind government and corporate policies.',
    sequences: POLICY_DECISION_SEQUENCES,
    tasks: POLICY_DECISION_TASKS,
    practiceQuestions: POLICY_DECISION_PRACTICE,
    pyqs: POLICY_DECISION_PYQS,
    tagSlugs: ['statement-assumption', 'sa-policies-decisions', 'statement-assumption-format'],
  },
  extreme_quantifiers_restatement_and_comparison: {
    nodeId: SA_NS_UUIDS.extreme_quantifiers_restatement_and_comparison.nodeId,
    slug: 'extreme_quantifiers_restatement_and_comparison',
    title: 'Extreme Words, Restatements & Out-of-Scope Traps',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Assumption/extreme_quantifiers_restatement_and_comparison',
    serialNumber: '01.02.05.04',
    lessonId: SA_NS_UUIDS.extreme_quantifiers_restatement_and_comparison.lessonId,
    topicId: SA_NS_UUIDS.extreme_quantifiers_restatement_and_comparison.topicId,
    summary:
      'Eliminating "only/all/never" leaps, literal restatements, competitor slurs, and 100%-perfection overclaims.',
    sequences: EXTREME_REJECTION_SEQUENCES,
    tasks: EXTREME_REJECTION_TASKS,
    practiceQuestions: EXTREME_REJECTION_PRACTICE,
    pyqs: EXTREME_REJECTION_PYQS,
    tagSlugs: ['statement-assumption', 'sa-extreme-restatement', 'statement-assumption-format'],
  },
  csat_passage_and_multi_clue_assumptions: {
    nodeId: SA_NS_UUIDS.csat_passage_and_multi_clue_assumptions.nodeId,
    slug: 'csat_passage_and_multi_clue_assumptions',
    title: 'CSAT Passages & Multi-Clue Assumptions',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Assumption/csat_passage_and_multi_clue_assumptions',
    serialNumber: '01.02.05.05',
    lessonId: SA_NS_UUIDS.csat_passage_and_multi_clue_assumptions.lessonId,
    topicId: SA_NS_UUIDS.csat_passage_and_multi_clue_assumptions.topicId,
    summary:
      'Bridging evidence-to-claim gaps in UPSC CSAT & Banking Mains passages while rejecting prescriptive truisms.',
    sequences: CSAT_ASSUMPTION_SEQUENCES,
    tasks: CSAT_ASSUMPTION_TASKS,
    practiceQuestions: CSAT_ASSUMPTION_PRACTICE,
    pyqs: CSAT_ASSUMPTION_PYQS,
    tagSlugs: ['statement-assumption', 'sa-csat-passage', 'statement-assumption-format'],
  },
};

export const ALL_STATEMENT_ASSUMPTION_PRACTICE_QUESTIONS: StatementAssumptionSeedQuestion[] =
  Object.values(STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES).flatMap((b) => b.practiceQuestions);

export const ALL_STATEMENT_ASSUMPTION_PYQS: PYQItem[] = Object.values(
  STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveStatementAssumptionSubtopicKey(
  titleOrPath: string
): StatementAssumptionSubtopicKey | null {
  const s = titleOrPath.toLowerCase();
  if (s.includes('04_critical_reasoning') || s.includes('assumption_identification')) {
    return null;
  }
  if (
    s.includes('negation_test_and_implicit_presuppositions') ||
    s.includes('negation test & implicit presuppositions')
  ) {
    return 'negation_test_and_implicit_presuppositions';
  }
  if (
    s.includes('advertisements_appeals_and_warnings') ||
    s.includes('public notices, advertisements & warnings')
  ) {
    return 'advertisements_appeals_and_warnings';
  }
  if (
    s.includes('government_policies_and_executive_decisions') ||
    s.includes('administrative decisions, bans & policies')
  ) {
    return 'government_policies_and_executive_decisions';
  }
  if (
    s.includes('extreme_quantifiers_restatement_and_comparison') ||
    s.includes('extreme words, restatements & out-of-scope')
  ) {
    return 'extreme_quantifiers_restatement_and_comparison';
  }
  if (
    s.includes('csat_passage_and_multi_clue_assumptions') ||
    s.includes('csat passages & multi-clue assumptions')
  ) {
    return 'csat_passage_and_multi_clue_assumptions';
  }
  return null;
}

export function getStatementAssumptionQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  explanation: string | null;
  correctOptionId: string;
} | null {
  const practice = ALL_STATEMENT_ASSUMPTION_PRACTICE_QUESTIONS.find((q) => q.id === questionId);
  if (practice) {
    return {
      isCorrect: practice.correct_option_id === selectedOptionId,
      explanation: practice.explanation,
      correctOptionId: practice.correct_option_id,
    };
  }
  const pyq = ALL_STATEMENT_ASSUMPTION_PYQS.find((q) => q.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: pyq.correct_option_id === selectedOptionId,
      explanation: pyq.explanation ?? null,
      correctOptionId: pyq.correct_option_id,
    };
  }
  return null;
}
