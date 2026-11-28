import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface StatementInferenceSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type StatementInferenceSubtopicKey =
  | 'inference_vs_conclusion_and_fact_grounding'
  | 'probable_truth_definitely_true_and_false_scales'
  | 'quantitative_ratio_and_trend_inferences'
  | 'conditional_scope_and_overgeneralization_traps'
  | 'multi_premise_policy_and_csat_inference';

const SINF_NS_UUIDS = {
  inference_vs_conclusion_and_fact_grounding: {
    nodeId: 'a2000777-1111-4111-8111-111111111101',
    lessonId: 'a2000777-1111-4111-8111-222222222101',
    topicId: 'a2000777-1111-4111-8111-333333333101',
  },
  probable_truth_definitely_true_and_false_scales: {
    nodeId: 'a2000777-1111-4111-8111-111111111102',
    lessonId: 'a2000777-1111-4111-8111-222222222102',
    topicId: 'a2000777-1111-4111-8111-333333333102',
  },
  quantitative_ratio_and_trend_inferences: {
    nodeId: 'a2000777-1111-4111-8111-111111111103',
    lessonId: 'a2000777-1111-4111-8111-222222222103',
    topicId: 'a2000777-1111-4111-8111-333333333103',
  },
  conditional_scope_and_overgeneralization_traps: {
    nodeId: 'a2000777-1111-4111-8111-111111111104',
    lessonId: 'a2000777-1111-4111-8111-222222222104',
    topicId: 'a2000777-1111-4111-8111-333333333104',
  },
  multi_premise_policy_and_csat_inference: {
    nodeId: 'a2000777-1111-4111-8111-111111111105',
    lessonId: 'a2000777-1111-4111-8111-222222222105',
    topicId: 'a2000777-1111-4111-8111-333333333105',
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
): StatementInferenceSeedQuestion {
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

const OPT_INF_PAIR: [string, string, string, string] = [
  'Only inference I follows',
  'Only inference II follows',
  'Both inferences I and II follow',
  'Neither inference I nor II follows',
];

const OPT_TRUTH_SCALE: [string, string, string, string] = [
  'Definitely true',
  'Probably true',
  'Data inadequate',
  'Definitely false',
];

// ─── Chapter Overview Slides & Tasks (Statement & Inference) ──────────────────

export const STATEMENT_INFERENCE_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'sinf-ch-1',
    type: 'concept_hook',
    title: 'Reading Between Facts Without Leaving the Evidence',
    subtitle: 'Strict Logical Deduction vs Unfounded Speculation',
    content: {
      heroStatement:
        'An Inference is an unstated truth compelled (or strongly supported) solely by the given facts. It sits one reasoned step forward from the text — never behind the text like an Assumption, and never beyond the facts like an Opinion.',
      explanation:
        'Mastering Statement & Inference requires shutting off outside general knowledge and verifying whether every word in the proposed inference can be justified strictly from the premises.',
    },
  },
  {
    id: 'sinf-ch-2',
    type: 'relationship_viz',
    title: 'Four Pillars of Statement–Inference Analysis',
    subtitle: 'Distinguishing Deduction from Traps',
    content: {
      heroStatement:
        'Inspect the four structural inference rules tested across UPSC CSAT, Banking Mains, SSC, and RBI.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'All Statement–Inference Resolution Cases',
        cases: [
          {
            id: 'sinf-case-1',
            label: '1. Necessary Entailment',
            badge: 'Zero Outside Facts',
            rule: 'If premise A strictly forces consequence B even without stating B word-for-word, inference B is Definitely True.',
            example: '"All metro coaches in Line-4 lack baggage racks." -> Passengers carrying suitcases cannot store them on overhead Line-4 racks.',
            color: 'navy',
          },
          {
            id: 'sinf-case-2',
            label: '2. Probabilistic Scale (Banking 4-Choice)',
            badge: 'True / Probably / False',
            rule: 'Separate what is forced (Definitely True), plausible trend extension (Probably True), contradicted (Definitely False), or unsupported (Data Inadequate).',
            example: '"Rainfall fell 40% in July across District X." -> Total July harvest income probably fell OR data is inadequate if irrigation offsets exist.',
            color: 'blue',
          },
          {
            id: 'sinf-case-3',
            label: '3. Ratio vs Aggregate Guard',
            badge: 'Denominator Trap',
            rule: 'A higher percentage never automatically proves a larger absolute count unless denominators are equal or larger.',
            example: '"Village A raised literacy from 40% to 60%" does NOT prove Village A added more literate adults than City B.',
            color: 'emerald',
          },
          {
            id: 'sinf-case-4',
            label: '4. Conditional & Scope Boundary',
            badge: 'Only / All Trap',
            rule: '"If P then Q" proves "If not Q then not P", never "If Q then P" or "Only P produces Q".',
            example: '"If rain exceeds 80 mm, the causeway floods" does NOT prove a flooded causeway received over 80 mm rain.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sinf-ch-3',
    type: 'formula_rule',
    title: 'Three-Gate Inference Verification Test',
    subtitle: 'Fast Elimination Formula',
    content: {
      heroStatement: 'Valid Inference = Strictly Grounded + Directionally Forward + Scope-Respecting',
      governingFormula: 'Reject Immediately If: UsesOutsideWorldFact OR OvergeneralizesQuantifier OR ReversesConditional',
      formulaVariables: [
        { symbol: 'Evidence Lock', meaning: 'Every noun, limit, and timeframe must anchor to explicit passage data.' },
        { symbol: 'Modality Match', meaning: 'Match certainty words ("must", "always") only when premises use universal certainty.' },
        { symbol: 'No Hidden Advice', meaning: 'Policy wishes ("Government should...") are Courses of Action, not passive Inferences.' },
      ],
      whenToUse: 'Apply systematically to CSAT comprehension corollaries and Banking/SSC dual-inference stems.',
      whenNotToUse: 'Never judge a sentence true merely because it aligns with real-world headlines.',
    },
  },
  {
    id: 'sinf-ch-4',
    type: 'comparison',
    title: 'Valid Inference vs Common Distractor Confusion',
    subtitle: 'Inference vs Assumption vs Policy Recommendation',
    content: {
      heroStatement: 'Premise: "Evening metro trains run at 94% capacity, whereas midday trains run at 38%."',
      comparisonLeft: {
        title: 'Valid Grounded Inferences',
        items: [
          'Passenger demand is substantially higher during evening hours than at midday',
          'Unused seat availability is markedly greater on midday trips than on evening trips',
          'Flows directly from comparing 94% vs 38% occupancy',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Invalid Overreaches & Prescriptions',
        items: [
          'The metro board should offer 50% off midday fares immediately (Course of Action, not Inference)',
          'All evening passengers work in IT offices (Unsupported outside guess)',
          'Midday trains earn zero operating revenue overall (Unsupported leap)',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sinf-ch-5',
    type: 'exam_trap',
    title: 'Three Classic Inference Scoring Traps',
    subtitle: 'Why Real-World Common Sense Costs Marks',
    content: {
      trapInsight: {
        trapName: 'Importing Outside General Knowledge or Confusing "Could Be" with "Must Follow"',
        fallacyExplanation:
          'When a passage states a real-world symptom — like rising urban air pollution or declining rural post-office visits — candidates accept plausible solutions or true real-world facts that the paragraph itself never established.',
        correctReasoning:
          'A standardized Inference test measures strictly what follows from THIS text alone: a true real-world statement ungrounded in the text is STILL invalid.',
        howToEvade:
          'Mentally prefix every option with "Solely from the facts given above, it follows that..." and check each modifier word for overreach.',
        speedRule: 'True in real life != Proven by this paragraph.',
      },
    },
  },
  {
    id: 'sinf-ch-6',
    type: 'worked_example',
    title: 'Walkthrough: Dual-Inference Resolution',
    subtitle: 'Bank PO & CSAT Style Verification',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Despite tightening loan-eligibility norms this quarter, State Bank Y posted an 11% rise in new housing-loan disbursals over last quarter." Inferences: I. Housing-loan demand or ticket size stayed strong enough to outweigh stricter screening. II. State Bank Y eliminated every non-performing mortgage from its balance sheet.',
        steps: [
          {
            stepNumber: 1,
            title: 'Check Inference I against the mathematical tension',
            explanation: 'If stricter screening alone governed outcomes, volume would usually fall; since disbursals rose 11%, demand or average loan sizes remained sufficient -> Inference I follows.',
          },
          {
            stepNumber: 2,
            title: 'Check Inference II for extreme scope leap',
            explanation: 'New disbursal growth says nothing about past bad loans or eliminating "every" NPA -> Inference II fails.',
          },
        ],
        finalAnswer: 'Only inference I follows.',
      },
    },
  },
  {
    id: 'sinf-ch-7',
    type: 'active_recall',
    title: 'Active Recall: Sufficient vs Necessary Reversal',
    subtitle: 'Instant Logic Check',
    content: {
      recallChallenge: {
        prompt: 'Judge both proposed inferences against the conditional statement:',
        question:
          'Statement: "Only candidates clearing Paper-II with at least 65% receive interview calls." Inference I: Ravi got an interview call, so he scored at least 65% in Paper-II. Inference II: Meera scored 78% in Paper-II, so she will definitely get an interview call.',
        answer: 'Only inference I follows.',
        explanation:
          '"Only candidates scoring >=65%" makes >=65% a necessary gate (so getting a call proves >=65%, I holds), NOT a guaranteed sufficient condition (other rules like Paper-I cutoffs or seat limits could bar Meera, II fails).',
      },
    },
  },
  {
    id: 'sinf-ch-8',
    type: 'concept_summary',
    title: 'Statement & Inference Mastery Blueprint',
    subtitle: 'Precision Within Boundaries',
    content: {
      summaryData: {
        mainConcept: 'Text-Bound Logical Inference',
        governingRule:
          'An inference follows only when the given premises leave no logical alternative — or, in Banking 4-scale items, rank cleanly along Definitely True, Probably True, Data Inadequate, or Definitely False.',
        importantExample:
          'From "All X are costly; some imported goods are X", we strictly infer "Some imported goods are costly", never "All imported goods are costly".',
        keyTakeaway:
          'Stay loyal to the text, police quantifiers ("some" vs "all"), and never substitute policy wishes for proof.',
      },
    },
  },
];

export const STATEMENT_INFERENCE_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sinf-ch-task-1',
    type: 'match',
    title: 'Classify Inference vs Distractor Type',
    instructions: 'Match each candidate statement type to its logical diagnosis.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"Therefore city buses must buy electric fleets tomorrow"', right: 'Course of Action (Prescription, not Inference)' },
        { id: 'm2', left: '"Only 20% joined -> Some did not join"', right: 'Valid Inference (Forced directly from complement)' },
        { id: 'm3', left: '"If P then Q" -> "Q happened, so P happened"', right: 'Converse Error (Invalid reversal)' },
        { id: 'm4', left: '"50% growth in Town A > 20% in City B count"', right: 'Base-Rate Trap (Missing denominators)' },
      ],
      explanation: 'Recognizing why wrong options fail prevents falling for realistic-sounding distractors.',
    },
  },
  {
    id: 'sinf-ch-task-2',
    type: 'ordering',
    title: 'Order Safe Statement–Inference Workflow',
    instructions: 'Arrange the 4-step workflow for solving Banking & CSAT inference prompts.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Extract all exact quantities, conditionals ("only if", "unless"), and timeframes', correctOrder: 1 },
        { id: 'o2', text: 'Eliminate options introducing unmentioned advice, wishes, or external facts', correctOrder: 2 },
        { id: 'o3', text: 'Verify quantifier boundaries ("all", "most", "some", "none") without inflation', correctOrder: 3 },
        { id: 'o4', text: 'Test whether premises strictly necessitate the remaining claim or leave alternatives', correctOrder: 4 },
      ],
      explanation: 'Filtering out advice and external claims first cuts resolution time sharply.',
    },
  },
  {
    id: 'sinf-ch-task-3',
    type: 'conclusion_validation',
    title: 'Pick the Strictly Compelled Inference',
    instructions: 'Given: "No electric scooter sold by Brand K comes with lead-acid batteries; every commuter scooter in Fleet M was bought from Brand K." Pick what strictly follows.',
    data: {
      statementContext: 'Brand K sells zero lead-acid electric scooters; all Fleet M commuter scooters are Brand K units.',
      conclusions: [
        'If Fleet M consists of electric scooters from Brand K, none of those electric units use lead-acid batteries.',
        'Fleet M saves more fuel than every other fleet in Asia.',
        'Brand K is the oldest EV maker in the country.',
        'Lead-acid batteries should be banned across all trucks.',
      ],
      options: [
        { id: 'o1', text: 'If Fleet M consists of electric scooters from Brand K, none of those electric units use lead-acid batteries.', isCorrect: true },
        { id: 'o2', text: 'Fleet M saves more fuel than every other fleet in Asia.', isCorrect: false },
        { id: 'o3', text: 'Brand K is the oldest EV maker in the country.', isCorrect: false },
        { id: 'o4', text: 'Lead-acid batteries should be banned across all trucks.', isCorrect: false },
      ],
      explanation: 'Notice careful scope: the rule restricts Brand K electric scooters specifically without speculating on trucks or national rankings.',
    },
  },
  {
    id: 'sinf-ch-task-4',
    type: 'fill_missing',
    title: 'Anchor Percentage Growth to Base Counts',
    instructions: 'Complete the quantitative inference rule.',
    data: {
      sentenceWithBlank:
        'A higher percentage increase in Group A than in Group B never guarantees a larger absolute increase unless we know ___.',
      missingOptions: [
        { id: 'f1', text: 'the starting baseline sizes of Group A and Group B', isCorrect: true },
        { id: 'f2', text: 'the alphabetical order of both group names', isCorrect: false },
        { id: 'f3', text: 'whether Group A operates on weekends', isCorrect: false },
        { id: 'f4', text: 'how many newspapers reported the data', isCorrect: false },
      ],
      explanation: 'Percentage changes cannot convert into absolute counts without baseline denominators.',
    },
  },
];

// ─── Subtopic 1: Direct vs Hidden Inference & Fact Grounding ──────────────────

const FACT_GROUNDING_SEQUENCES: VisualSequence[] = [
  {
    id: 'sinf-fg-1',
    type: 'concept_hook',
    title: 'Fact Grounding & Logical Step Forward',
    subtitle: 'What Separates an Inference from Restatements or Assumptions',
    content: {
      heroStatement:
        'An Assumption is what the speaker ALREADY took for granted BEFORE speaking. An Inference is what a neutral listener CAN SAFELY CONCLUDE AFTER hearing the statement.',
      explanation:
        'Meanwhile, a literal word-for-word paraphrase is just a Restatement, whereas an unsupported moral wish ("should/ought") belongs to Course of Action, not Inference.',
    },
  },
  {
    id: 'sinf-fg-2',
    type: 'relationship_viz',
    title: 'Four Structural Diagnostic Checks',
    subtitle: 'Distinguishing Inference vs Near-Neighbors',
    content: {
      heroStatement: 'Inspect all four ways exam setters build deceptive options around a premise.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Fact-Grounding Diagnostic Map',
        cases: [
          {
            id: 'fg-1',
            label: '1. Implicit Logical Step (Valid Inference)',
            badge: 'Derived Truth',
            rule: 'Combines stated facts to yield an unstated consequence forced by those facts.',
            example: '"Ticket window closes at 4 PM; Ravi arrived at 4:25 PM." -> Ravi arrived after closing.',
            color: 'navy',
          },
          {
            id: 'fg-2',
            label: '2. Backward Premise (Assumption)',
            badge: 'Speaker Belief',
            rule: 'Describes why the speaker thought an action/warning would work, rather than what follows from facts.',
            example: '"Buy Acme soap" -> Buyers care about skin care (Assumption, not deduced fact).',
            color: 'blue',
          },
          {
            id: 'fg-3',
            label: '3. Normative Prescription (Action)',
            badge: '"Must / Should" Leap',
            rule: 'Recommending policies or moral duties goes beyond describing what follows empirically.',
            example: '"Water levels dropped 15%." != "City must triple tariffs today."',
            color: 'emerald',
          },
          {
            id: 'fg-4',
            label: '4. Extrapolated Real-World Fact',
            badge: 'Outside Scope',
            rule: 'Bringing unmentioned causes, motives, or general knowledge fails strict closed-world inference.',
            example: '"Solar output peaked in May" != "All wind turbines broke down."',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sinf-fg-3',
    type: 'formula_rule',
    title: 'Closed-World Grounding Equation',
    subtitle: 'Never Use Information Absent From the Prompt',
    content: {
      heroStatement: 'Closed-World Validity = (Statement Facts + Elementary Arithmetic/Logic) |= Candidate Inference',
      governingFormula: 'Reject When Counterexample Exists Compatible With All Stated Facts',
      formulaVariables: [
        { symbol: 'Text Anchor', meaning: 'Can you point directly to the words forcing the inference?' },
        { symbol: 'Scenario Test', meaning: 'Imagine all premises true AND candidate inference false — if still coherent, reject!' },
        { symbol: 'Neutrality', meaning: 'Avoid importing unstated motives ("greed", "laziness", "corruption").' },
      ],
      whenToUse: 'Use the Counterexample Test whenever an inference sounds persuasive but smells unforced.',
      whenNotToUse: 'Never treat "could happen" as "can be inferred as certain" unless options ask for Possibility.',
    },
  },
  {
    id: 'sinf-fg-4',
    type: 'comparison',
    title: 'Forced Complement vs Unforced Motive',
    subtitle: 'Example: Public Notice Analysis',
    content: {
      heroStatement: 'Statement: "Of 120 trainees seated in Hall A, exactly 90 submitted digital assignments before noon."',
      comparisonLeft: {
        title: 'Valid Grounded Inferences',
        items: [
          'Exactly 30 trainees in Hall A did not submit digital assignments before noon',
          'At least three-quarters of Hall A trainees submitted before noon (90/120 = 75%)',
          'Mathematically forced by stated counts',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Invalid Motive & Outside Inferences',
        items: [
          'The remaining 30 trainees neglected their coursework due to poor motivation',
          'All 90 noon submissions scored above 80% marks',
          'Server failure blocked afternoon uploads for everyone',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sinf-fg-5',
    type: 'exam_trap',
    title: 'Trap: Confusing "No Mention of Exception" with "Zero Exceptions"',
    subtitle: 'Absence of Evidence != Evidence of Absence',
    content: {
      trapInsight: {
        trapName: 'Concluding Absence Simply Because Text Stayed Silent',
        fallacyExplanation:
          'When a report says "Metro ridership jumped in Sector 4 after new feeders opened", candidates infer "Sector 4 previously had no buses" — even though the text never said buses were absent.',
        correctReasoning:
          'Silence on X implies neither presence nor absence of X; infer only what the stated contrast/change strictly implies.',
        howToEvade:
          'Check if the text contains an explicit negation ("only", "for the first time", "previously absent") before accepting an absence claim.',
        speedRule: 'Text silence on buses != zero buses existed.',
      },
    },
  },
  {
    id: 'sinf-fg-6',
    type: 'worked_example',
    title: 'Walkthrough: Closed-World Check',
    subtitle: 'Filtering Unstated Causes',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Ever since Library West extended evening closing from 6 PM to 10 PM, total daily footfall rose 45%, while morning borrowing remained unchanged." Inferences: I. The 45% footfall surge occurred primarily outside morning hours (such as evening access). II. Extending hours till midnight will raise footfall another 45%.',
        steps: [
          {
            stepNumber: 1,
            title: 'Test Inference I',
            explanation: 'Morning borrowing stayed flat while total footfall jumped 45% after evening extension, so non-morning demand drove the rise -> Inference I follows.',
          },
          {
            stepNumber: 2,
            title: 'Test Inference II',
            explanation: 'Linear extrapolation past 10 PM assumes unstated late-night demand and identical growth -> Inference II fails.',
          },
        ],
        finalAnswer: 'Only inference I follows.',
      },
    },
  },
  {
    id: 'sinf-fg-7',
    type: 'active_recall',
    title: 'Active Recall: Counterexample Check',
    subtitle: 'Spot the Unforced Motive',
    content: {
      recallChallenge: {
        prompt: 'Decide which inference holds strictly:',
        question:
          'Statement: "Three senior engineers resigned from Firm Z within two months after a mandatory biometric clock-in policy began." Inference I: All three engineers resigned exclusively because of biometric clock-ins. Inference II: Biometric clock-in policy began at Firm Z prior to or around those three resignations.',
        answer: 'Only inference II follows.',
        explanation:
          'Sequence in time supports temporal order (II), whereas attributing exclusive causation ignores salary, relocation, or competing offers (I fails).',
      },
    },
  },
  {
    id: 'sinf-fg-8',
    type: 'concept_summary',
    title: 'Subtopic 1 Summary: Fact Grounding',
    subtitle: 'Anchor Every Claim to the Prompt',
    content: {
      summaryData: {
        mainConcept: 'Strict Closed-World Grounding',
        governingRule:
          'Accept an inference only when stated premises leave no compatible counterexample; reject unstated causes, motives, and "should" recommendations.',
        importantExample:
          '120 total and 90 on-time strictly infers 30 not on-time, never why those 30 missed.',
        keyTakeaway:
          'Check chronology, arithmetic complements, and explicit negations first.',
      },
    },
  },
];

const FACT_GROUNDING_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sinf-fg-task-1',
    type: 'match',
    title: 'Sort Text-Bound Claims vs Extrapolations',
    instructions: 'Match each claim relative to: "40 of 100 applicants cleared Round 1; all Round 1 qualifiers hold B.Sc. degrees."',
    data: {
      matchPairs: [
        { id: 'm1', left: '60 applicants did not clear Round 1', right: 'Valid Inference (Direct arithmetic complement)' },
        { id: 'm2', left: 'At least 40 applicants hold B.Sc. degrees', right: 'Valid Inference (Deduced via subset link)' },
        { id: 'm3', left: 'All 100 applicants hold B.Sc. degrees', right: 'Invalid Leap (Unknown for the 60 non-qualifiers)' },
        { id: 'm4', left: 'Round 1 questions were unfairly difficult', right: 'Invalid Extrapolation (Unstated value judgment)' },
      ],
      explanation: 'Notice how subset reasoning proves "at least 40 hold B.Sc." without jumping to "all 100".',
    },
  },
  {
    id: 'sinf-fg-task-2',
    type: 'ordering',
    title: 'Sequence Counterexample Falsification',
    instructions: 'Order the 4 steps to prove a suspicious inference invalid.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Assume every factual clause in the prompt statement is 100% true', correctOrder: 1 },
        { id: 'o2', text: 'Read the candidate inference looking for extra causes, motives, or extreme words', correctOrder: 2 },
        { id: 'o3', text: 'Construct one realistic alternate scenario keeping all premises true', correctOrder: 3 },
        { id: 'o4', text: 'If the inference turns false inside that valid scenario, eliminate the inference', correctOrder: 4 },
      ],
      explanation: 'A single logically consistent counterexample destroys a "must follow" inference.',
    },
  },
  {
    id: 'sinf-fg-task-3',
    type: 'conclusion_validation',
    title: 'Filter Recommendation Out of Inferences',
    instructions: 'Given: "Urban groundwater fell 3 metres over five summers across Zone B due to unmetered borewells." Pick the valid inference.',
    data: {
      statementContext: 'Zone B urban groundwater dropped 3m in five summers alongside unmetered borewell extraction.',
      conclusions: [
        'Water table decline occurred alongside unmetered borewell usage over that five-summer span.',
        'Municipal authorities must seal every private borewell tomorrow.',
        'Zone A experienced identical 3-metre depletion.',
        'Monsoon rainfall stopped completely across the entire nation.',
      ],
      options: [
        { id: 'o1', text: 'Water table decline occurred alongside unmetered borewell usage over that five-summer span.', isCorrect: true },
        { id: 'o2', text: 'Municipal authorities must seal every private borewell tomorrow.', isCorrect: false },
        { id: 'o3', text: 'Zone A experienced identical 3-metre depletion.', isCorrect: false },
        { id: 'o4', text: 'Monsoon rainfall stopped completely across the entire nation.', isCorrect: false },
      ],
      explanation: 'Policies ("must seal") and unmentioned regions (Zone A) fail strict inference.',
    },
  },
  {
    id: 'sinf-fg-task-4',
    type: 'fill_missing',
    title: 'Distinguish Assumption vs Inference Direction',
    instructions: 'Complete the directional contrast rule.',
    data: {
      sentenceWithBlank:
        'An Assumption represents what the speaker presupposes ___ making the statement, whereas an Inference is derived ___ the facts stated.',
      missingOptions: [
        { id: 'f1', text: 'before; after and strictly from', isCorrect: true },
        { id: 'f2', text: 'after; completely independent of', isCorrect: false },
        { id: 'f3', text: 'against; by inventing new numbers outside', isCorrect: false },
        { id: 'f4', text: 'without knowing; in contradiction to', isCorrect: false },
      ],
      explanation: 'Directionality ("before statement" vs "forward from facts") separates assumptions cleanly from inferences.',
    },
  },
];

const FACT_GROUNDING_PRACTICE: StatementInferenceSeedQuestion[] = [
  buildQuestion(
    'sid-q-01',
    'Direct vs Hidden Inference',
    'easy',
    'Statement: "Only ticketed passengers above age 12 are allowed inside Heritage Gallery." Rajesh is inside Heritage Gallery.\nInferences:\nI. Rajesh holds a valid ticket.\nII. Rajesh is older than 12 years.',
    OPT_INF_PAIR,
    2,
    'The word "Only" states two mandatory requirements (ticketed AND above 12). Since Rajesh is inside, both conditions strictly hold. Both follow.',
    ['statement-inference', 'sinf-fact-grounding']
  ),
  buildQuestion(
    'sid-q-02',
    'Direct vs Hidden Inference',
    'easy',
    'Statement: "Of 80 books on Shelf R, 52 are paperback editions and the rest are hardcover editions."\nInferences:\nI. Shelf R holds 28 hardcover books.\nII. Paperback books on Shelf R outnumber hardcover books.',
    OPT_INF_PAIR,
    2,
    '80 - 52 = 28 hardcover books (I), and 52 > 28 (II). Both follow directly from arithmetic.',
    ['statement-inference', 'sinf-fact-grounding']
  ),
  buildQuestion(
    'sid-q-03',
    'Direct vs Hidden Inference',
    'easy',
    'Statement: "After shifting final exams to an open-book format, average marks in Course 204 climbed from 61 to 74."\nInferences:\nI. Students scored higher on average in the open-book format than under the prior exam setup.\nII. Every individual student in Course 204 scored 74 marks.',
    OPT_INF_PAIR,
    0,
    '74 > 61 proves higher group mean (I), whereas an average of 74 never forces every student to score 74 (II fails).',
    ['statement-inference', 'sinf-fact-grounding']
  ),
  buildQuestion(
    'sid-q-04',
    'Direct vs Hidden Inference',
    'easy',
    'Statement: "Notice at City Pool: Lifeguards go off duty at 7:00 PM sharp."\nInferences:\nI. Swimming after 7:00 PM lacks lifeguard supervision on duty.\nII. City Pool closes permanently next month.',
    OPT_INF_PAIR,
    0,
    'Lifeguards leaving at 7:00 PM directly implies no on-duty lifeguards after 7:00 PM (I); permanent closure next month is ungrounded (II).',
    ['statement-inference', 'sinf-fact-grounding']
  ),
  buildQuestion(
    'sid-q-05',
    'Direct vs Hidden Inference',
    'medium',
    'Statement: "Every courier parcel booked under Express-24 reaches its hub by morning unless flood warnings close highway bridges."\nInferences:\nI. An Express-24 parcel delayed past morning indicates flood warnings may have closed highway bridges — OR it implies that when no bridges closed due to flood warnings, Express-24 parcels reach by morning.\nII. Standard non-Express parcels never arrive on time.',
    OPT_INF_PAIR,
    0,
    'Under clean highway bridges without flood closures, Express-24 delivers by morning (I follows); non-Express parcels are outside the premise (II fails).',
    ['statement-inference', 'sinf-fact-grounding']
  ),
  buildQuestion(
    'sid-q-06',
    'Direct vs Hidden Inference',
    'medium',
    'Statement: "Sales of umbrellas in Town P doubled every July during the past decade, except during the dry spell of 2021."\nInferences:\nI. Heavy demand conditions tied to regular July weather (excluding 2021) coincided with surging umbrella sales.\nII. Raincoats outsold umbrellas in Town P every August.',
    OPT_INF_PAIR,
    0,
    'Doubling every regular July except the 2021 dry spell grounds I cleanly; raincoats in August are wholly unmentioned (II fails).',
    ['statement-inference', 'sinf-fact-grounding']
  ),
  buildQuestion(
    'sid-q-07',
    'Direct vs Hidden Inference',
    'medium',
    'Statement: "No visitor wearing metallic boots passed the museum scanner alarm silently; Amit walked right through without triggering any sound."\nInferences:\nI. Amit was not wearing metallic boots.\nII. Amit works as a museum curator.',
    OPT_INF_PAIR,
    0,
    'Contrapositive: Metallic boots -> triggers alarm; no sound -> not wearing metallic boots (I follows). Amit’s occupation is unknown (II fails).',
    ['statement-inference', 'sinf-fact-grounding']
  ),
  buildQuestion(
    'sid-q-08',
    'Direct vs Hidden Inference',
    'medium',
    'Statement: "Although Store K spent zero rupees on billboard ads this year, repeat referrals lifted footfall 22%."\nInferences:\nI. Footfall growth does not strictly require billboard advertising expenditure.\nII. Store K should fire its entire marketing department permanently.',
    OPT_INF_PAIR,
    0,
    'Achieving 22% growth with zero billboard ads proves billboard spend is unnecessary (I); firing staff is an unstated prescription (II fails).',
    ['statement-inference', 'sinf-fact-grounding']
  ),
  buildQuestion(
    'sid-q-09',
    'Direct vs Hidden Inference',
    'hard',
    'Statement: "Among all applicants for Chief Actuary, only those holding Fellowship certification reached the final panel; neither Vikram nor Anita holds Fellowship certification."\nInferences:\nI. Neither Vikram nor Anita reached the final panel.\nII. Every Fellow applicant selected by the screening desk was hired as Chief Actuary.',
    OPT_INF_PAIR,
    0,
    'Missing a mandatory gate bars both Vikram and Anita from the final panel (I follows); reaching the final panel does not guarantee being hired (II fails).',
    ['statement-inference', 'sinf-fact-grounding']
  ),
  buildQuestion(
    'sid-q-10',
    'Direct vs Hidden Inference',
    'hard',
    'Statement: "Plant M manufactures exactly two products: ceramic insulators and copper coils. Every export shipment from Plant M requires customs clearance; no copper coils shipped out of Plant M underwent customs clearance last quarter."\nInferences:\nI. No copper coils were exported from Plant M last quarter.\nII. At least one batch of ceramic insulators was exported from Plant M last quarter.',
    OPT_INF_PAIR,
    0,
    'Export -> clearance; no clearance on copper coils -> no copper coils exported (I follows). Premises never state any export occurred at all last quarter (II fails).',
    ['statement-inference', 'sinf-fact-grounding']
  ),
  buildQuestion(
    'sid-q-11',
    'Direct vs Hidden Inference',
    'hard',
    'Statement: "Three distinct train announcements ran at Platform 2: Train A departed earlier than Train B; Train C departed neither first nor last among the three."\nInferences:\nI. Train C departed second, strictly between Train A and Train B.\nII. Train B carried more passengers than Train A.',
    OPT_INF_PAIR,
    0,
    'Among 3 trains, not first and not last forces Train C to rank 2nd (and with A before B, order is A -> C -> B, I follows); passenger counts are unmentioned (II fails).',
    ['statement-inference', 'sinf-fact-grounding']
  ),
  buildQuestion(
    'sid-q-12',
    'Direct vs Hidden Inference',
    'hard',
    'Statement: "Every district library that digitized catalogs saw member loans climb, yet four rural branches still rely solely on handwritten ledgers."\nInferences:\nI. Those four rural branches have not yet digitized their catalogs.\nII. Those four rural branches experienced declining member loans.',
    OPT_INF_PAIR,
    0,
    'Relying solely on handwritten ledgers proves catalog digitization has not occurred there (I follows); whether their loans climbed, stayed flat, or dropped is unstated (II fails).',
    ['statement-inference', 'sinf-fact-grounding']
  ),
];

const FACT_GROUNDING_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-sid-01',
    'UPSC CSAT',
    2022,
    'Statement: "A study shows that 80% of fatal two-wheeler crashes in District D occurred among riders without fastened helmets; overall two-wheeler registrations doubled over five years."\nInferences:\nI. Unfastened or absent helmets feature heavily in fatal two-wheeler crashes in District D.\nII. Doubling of registrations directly caused riders to stop buying helmets.',
    OPT_INF_PAIR,
    0,
    'Direct statistic supports high concentration among unhelmeted fatal crashes (I); linking registrations causally to helmet non-purchase is unfounded (II).',
    ['statement-inference', 'sinf-fact-grounding', 'pyq']
  ),
  buildPYQ(
    'pyq-sid-02',
    'IBPS PO Mains',
    2022,
    'Statement: "Private coaching centres claim top ranks stem solely from their mock tests, yet over half of this year’s merit holders studied exclusively at public college libraries."\nInferences:\nI. Classroom or private-coaching mock tests are not indispensable for securing top merit ranks.\nII. Every public college library charges high monthly entrance fees.',
    OPT_INF_PAIR,
    0,
    'Over half succeeding purely via public libraries disproves the "solely" necessity claim (I follows); library fees are unmentioned (II fails).',
    ['statement-inference', 'sinf-fact-grounding', 'pyq']
  ),
  buildPYQ(
    'pyq-sid-03',
    'SSC CGL Tier-II',
    2023,
    'Statement: "Company T restricts Saturday access to staff possessing blue RFID cards; Maya entered the office building on Saturday afternoon."\nInferences:\nI. Maya possessed a blue RFID card during Saturday entry.\nII. All Company T staff live within five kilometres of the office.',
    OPT_INF_PAIR,
    0,
    'Entry under restricted Saturday policy entails holding a blue RFID card (I); residential distance is irrelevant/unstated (II).',
    ['statement-inference', 'sinf-fact-grounding', 'pyq']
  ),
  buildPYQ(
    'pyq-sid-04',
    'RRB NTPC CBT-2',
    2022,
    'Statement: "After automated parcel lockers opened at Central Station, counter queues dropped 35% despite stable daily parcel volume."\nInferences:\nI. A substantial share of station users shifted parcel pickups from manned counters to automated lockers.\nII. Manned counters should be demolished immediately.',
    OPT_INF_PAIR,
    0,
    'Steady total volume plus 35% drop in counter queues points directly to diversion toward lockers (I); demolition is an unstated Course of Action (II).',
    ['statement-inference', 'sinf-fact-grounding', 'pyq']
  ),
];

// ─── Subtopic 2: Four-Way Truth Scales (Definitely / Probably / Inadequate / False) ─

const TRUTH_SCALE_SEQUENCES: VisualSequence[] = [
  {
    id: 'sinf-ts-1',
    type: 'concept_hook',
    title: 'Calibrating Degrees of Logical Certainty',
    subtitle: 'Definitely True · Probably True · Data Inadequate · Definitely False',
    content: {
      heroStatement:
        'Banking Mains & RBI Grade B exams frequently give one rich paragraph followed by single statements rated on a 4-point truth ladder instead of binary Yes/No.',
      explanation:
        'Knowing the exact hairline border between "Definitely True" (forced), "Probably True" (strongly indicated by trend/context), "Data Inadequate" (silent/missing link), and "Definitely False" (contradicted) stops 80% of Mains errors.',
    },
  },
  {
    id: 'sinf-ts-2',
    type: 'relationship_viz',
    title: 'The Four-Level Certainty Spectrum',
    subtitle: 'Classification Matrix for Banking Inference',
    content: {
      heroStatement: 'Inspect the exact threshold defining each of the four Banking verdict buckets.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Truth-Scale Verdict Thresholds',
        cases: [
          {
            id: 'ts-1',
            label: '1. Definitely True',
            badge: '100% Entailed',
            rule: 'Guaranteed strictly by deductive logic, exact arithmetic, or explicit statement paraphrase.',
            example: '"Exports fell 12% while imports stayed flat." -> Trade gap widened or surplus narrowed.',
            color: 'navy',
          },
          {
            id: 'ts-2',
            label: '2. Probably True',
            badge: 'High Likelihood (>50%)',
            rule: 'Consistent with every premise AND strongly backed by cited majority trend, stated goal, or dominant causal hint, though a rare exception remains possible.',
            example: '"Monsoon reached 125% normal across grain-belt states." -> Farm output in those states probably rose.',
            color: 'blue',
          },
          {
            id: 'ts-3',
            label: '3. Data Inadequate',
            badge: 'Neutral / Missing Info',
            rule: 'Text neither tilts toward nor against the claim; missing variables leave truth genuinely open.',
            example: '"Bank X merged two rural offices." -> Staff salaries at Bank X rose (Unconnected variable).',
            color: 'emerald',
          },
          {
            id: 'ts-4',
            label: '4. Definitely False (or Probably False)',
            badge: 'Direct Contradiction',
            rule: 'Violates stated numbers, explicit negations, or reverses clear directional outcomes.',
            example: '"All 50 buses run on CNG." -> Two buses in that fleet run on diesel (Contradicted).',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sinf-ts-3',
    type: 'formula_rule',
    title: 'Truth-Scale Decision Tree',
    subtitle: 'Three Questions Before Picking a Bucket',
    content: {
      heroStatement: 'Step 1: Contradicted? -> Definitely False | Step 2: Forced? -> Definitely True | Step 3: Trend-Supported vs Silent?',
      governingFormula: 'Contradiction => False ; Deduction => Definitely True ; Majority-Plausible => Probably True ; Unrelated => Inadequate',
      formulaVariables: [
        { symbol: 'Check False First', meaning: 'Spot explicit opposites ("rose" vs "fell", "all" vs "none") first.' },
        { symbol: 'Test Necessity', meaning: 'Ask if a counterexample breaks strict certainty; if YES yet trend favors claim -> Probably True.' },
        { symbol: 'Guard Scope', meaning: 'If subject changes to another country, product, or future decade without trend clue -> Data Inadequate.' },
      ],
      whenToUse: 'Mandatory on IBPS/SBI PO Mains passage-plus-4-inference questions.',
      whenNotToUse: 'Avoid picking Probably True when the text contains zero bridge to the topic (Data Inadequate).',
    },
  },
  {
    id: 'sinf-ts-4',
    type: 'comparison',
    title: 'Probably True vs Data Inadequate',
    subtitle: 'Where Most Mains Candidates Slip',
    content: {
      heroStatement: 'Passage: "82% of IT freshers recruited from Campus Q completed a cloud certification before final interviews."',
      comparisonLeft: {
        title: 'Probably True (Strong Odds > 50%)',
        items: [
          'A randomly picked IT fresher recruited from Campus Q holds a cloud certification (82% prior odds)',
          'Cloud certification aligns favorably with technical screening preferences at recruiters visiting Campus Q',
          'Backed directly by the 82% skew',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Data Inadequate (Missing Bridge)',
        items: [
          'Recruiters paid Campus Q freshers higher starting salaries than mechanical engineers received',
          'Non-certified applicants came mainly from hostel B',
          'Zero textual evidence connects certification to comparative cross-branch pay or hostels',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sinf-ts-5',
    type: 'exam_trap',
    title: 'Trap: Calling "Probably True" Definitely True',
    subtitle: 'Ignoring the Remaining 10%–20% Margin',
    content: {
      trapInsight: {
        trapName: 'Upgrading Majority Likelihood into Absolute Certainty',
        fallacyExplanation:
          'When a passage states "Most exporters welcomed the tariff cut" or "90% of commuters chose metro after fare cuts", candidates mark "Every exporter profited" or "A specific commuter took metro" as Definitely True.',
        correctReasoning:
          '"Most" or "90%" supports Probably True for individual/typical cases — NEVER Definitely True unless 100% / "all" is proven.',
        howToEvade:
          'Scan immediately for hedging words ("most", "largely", "generally", "likely") — hedging breaks "Definitely True".',
        speedRule: 'Partial evidence ("most/often") maxes out at Probably True.',
      },
    },
  },
  {
    id: 'sinf-ts-6',
    type: 'worked_example',
    title: 'Walkthrough: Classifying a Banking Passage Statement',
    subtitle: 'Step-by-Step 4-Bucket Elimination',
    content: {
      exampleProblem: {
        statement:
          'Passage: "City Metro reported record daily ridership of 1.8 million last month after slashing off-peak fares by 30%, yet peak-hour overcrowding worsened slightly." Inference: Off-peak riders accounted for a meaningful share of the ridership jump.',
        steps: [
          {
            stepNumber: 1,
            title: 'Check contradiction or certainty',
            explanation: 'Nothing contradicts off-peak riders rising. Could ALL 1.8M growth have been peak-hour despite off-peak fare cuts? Theoretically conceivable if another unstated event happened, so not 100% Definitely True.',
          },
          {
            stepNumber: 2,
            title: 'Measure probabilistic tilt',
            explanation: 'Targeted 30% off-peak price cut paired with record total ridership strongly tilts toward off-peak volume responding -> Probably True.',
          },
        ],
        finalAnswer: 'Probably true.',
      },
    },
  },
  {
    id: 'sinf-ts-7',
    type: 'active_recall',
    title: 'Active Recall: Inadequate vs False',
    subtitle: 'Rapid Distinction Check',
    content: {
      recallChallenge: {
        prompt: 'Classify the statement below among the four scales:',
        question:
          'Passage: "Hospital N cut average emergency triage waiting time from 28 minutes to 11 minutes after doubling triage nurses." Inference: "Patient intake volume dropped by half at Hospital N."',
        answer: 'Data inadequate.',
        explanation:
          'Faster triage could result entirely from doubling staff while intake stayed constant or rose — nor is declining volume forced or disproved, so Data Inadequate.',
      },
    },
  },
  {
    id: 'sinf-ts-8',
    type: 'concept_summary',
    title: 'Subtopic 2 Summary: Four-Way Truth Scales',
    subtitle: 'Precise Epistemic Discipline',
    content: {
      summaryData: {
        mainConcept: 'Graded Inference Calibration',
        governingRule:
          'Assign Definitely True only when counterexamples are impossible, Probably True when odds/mechanisms strongly lean positive, Data Inadequate when silent, and Definitely False when contradicted.',
        importantExample:
          '"Most branches met targets" makes "Branch K met targets" Probably True, not Definitely True.',
        keyTakeaway:
          'Check contradiction first, deductive necessity second, probabilistic skew third.',
      },
    },
  },
];

const TRUTH_SCALE_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sinf-ts-task-1',
    type: 'match',
    title: 'Assign Statements to 4-Bucket Truth Scale',
    instructions: 'Passage: "Nine out of ten retail banks raised digital KYC completion speed after adopting video verification." Match each claim.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Most retail banks in the group accelerated KYC', right: 'Definitely True (9/10 > half)' },
        { id: 'm2', left: 'Bank Alpha (one of the ten retail banks) sped up KYC', right: 'Probably True (90% odds)' },
        { id: 'm3', left: 'Retail banks reduced branch electricity usage', right: 'Data Inadequate (Unrelated metric)' },
        { id: 'm4', left: 'Zero retail banks improved KYC speed after video KYC', right: 'Definitely False (Contradicts 9/10)' },
      ],
      explanation: 'Evaluating each claim cleanly prevents mixing 90% likelihood with 100% necessity or silence.',
    },
  },
  {
    id: 'sinf-ts-task-2',
    type: 'ordering',
    title: 'Order Truth-Bucket Triage',
    instructions: 'Rank the verification sequence for 4-scale passage inferences.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Verify whether the claim clashes directly with any passage figure or negation (False)', correctOrder: 1 },
        { id: 'o2', text: 'Check whether deductive logic or arithmetic makes the claim inescapable (Definitely True)', correctOrder: 2 },
        { id: 'o3', text: 'Judge whether a stated majority trend strongly supports the claim without full certainty (Probably True)', correctOrder: 3 },
        { id: 'o4', text: 'Classify genuinely unbridged variables cleanly as Data Inadequate', correctOrder: 4 },
      ],
      explanation: 'Eliminating False and Definitely True edges leaves only the Probably vs Inadequate judgment.',
    },
  },
  {
    id: 'sinf-ts-task-3',
    type: 'conclusion_validation',
    title: 'Spot the "Definitely False" Distractor',
    instructions: 'Given: "None of the spice shipments passing through Port V failed moisture inspections in Q3." Select Definitely False.',
    data: {
      statementContext: 'Zero spice shipments at Port V failed Q3 moisture checks.',
      conclusions: [
        'At least three spice shipments failed moisture checks at Port V in Q3.',
        'Port V inspects spice moisture alongside tea exports.',
        'Port V handled fewer ships in Q4.',
        'Spice exporters prefer Port V over Port W.',
      ],
      options: [
        { id: 'o1', text: 'At least three spice shipments failed moisture checks at Port V in Q3.', isCorrect: true },
        { id: 'o2', text: 'Port V inspects spice moisture alongside tea exports.', isCorrect: false },
        { id: 'o3', text: 'Port V handled fewer ships in Q4.', isCorrect: false },
        { id: 'o4', text: 'Spice exporters prefer Port V over Port W.', isCorrect: false },
      ],
      explanation: 'Claiming three shipments failed directly collides with "none failed".',
    },
  },
  {
    id: 'sinf-ts-task-4',
    type: 'fill_missing',
    title: 'Guard the Threshold Between Certain and Probable',
    instructions: 'Complete the standard Banking Mains scoring rule.',
    data: {
      sentenceWithBlank:
        'An inference supported by an 85% group trend rather than a 100% universal rule must be classified as ___.',
      missingOptions: [
        { id: 'f1', text: 'Probably true (never Definitely true)', isCorrect: true },
        { id: 'f2', text: 'Definitely false automatically', isCorrect: false },
        { id: 'f3', text: 'Definitely true unconditionally', isCorrect: false },
        { id: 'f4', text: 'Outside logic completely', isCorrect: false },
      ],
      explanation: 'Leaving 15% counterexamples open keeps the statement in Probably True.',
    },
  },
];

const TRUTH_SCALE_PRACTICE: StatementInferenceSeedQuestion[] = [
  buildQuestion(
    'sit-q-01',
    'Four-Way Truth Scales',
    'easy',
    'Passage: "Every Brand E showroom opened in 2024 features an on-site battery swapping bay. Brand E opened branches at Pune and Surat in July 2024."\nInference: The Pune branch features an on-site battery swapping bay.',
    OPT_TRUTH_SCALE,
    0,
    'Every 2024 Brand E showroom has a swapping bay and Pune opened in July 2024 -> deductively forced (Definitely true).',
    ['statement-inference', 'sinf-truth-scale']
  ),
  buildQuestion(
    'sit-q-02',
    'Four-Way Truth Scales',
    'easy',
    'Passage: "Out of 500 surveyed commuters on Corridor 3, 440 stated they switched to electric shuttle buses due to cleaner air-conditioned seating."\nInference: A randomly selected Corridor 3 commuter in that survey switched because of cleaner air-conditioned seating.',
    OPT_TRUTH_SCALE,
    1,
    '440 out of 500 equals 88% — strongly tilting likelihood positive while 60 commuters did not, so Probably true.',
    ['statement-inference', 'sinf-truth-scale']
  ),
  buildQuestion(
    'sit-q-03',
    'Four-Way Truth Scales',
    'easy',
    'Passage: "State Museum attendance rose by 18% this winter after entry became free for school groups on Wednesdays."\nInference: The museum spent more on electric lighting bills than on security guards last year.',
    OPT_TRUTH_SCALE,
    2,
    'Attendance and free Wednesday school entry carry zero information on lighting vs security budgets -> Data inadequate.',
    ['statement-inference', 'sinf-truth-scale']
  ),
  buildQuestion(
    'sit-q-04',
    'Four-Way Truth Scales',
    'easy',
    'Passage: "During the entire 2023 fiscal year, not a single cargo vessel bypassed Port M due to fog delays."\nInference: Several cargo vessels bypassed Port M because of dense fog in November 2023.',
    OPT_TRUTH_SCALE,
    3,
    'Directly contradicts "not a single cargo vessel bypassed Port M due to fog delays" across all of 2023 -> Definitely false.',
    ['statement-inference', 'sinf-truth-scale']
  ),
  buildQuestion(
    'sit-q-05',
    'Four-Way Truth Scales',
    'medium',
    'Passage: "Rainfall in Basin Y stayed 35% below normal for three consecutive months, dropping reservoir levels to 24% capacity ahead of summer sowing."\nInference: Farmers relying solely on Basin Y canal irrigation will probably face tighter water allocations this season.',
    OPT_TRUTH_SCALE,
    1,
    'With reservoirs down to 24% capacity prior to sowing, tighter water allocation is strongly likely (Probably true), barring unstated groundwater/emergency transfers.',
    ['statement-inference', 'sinf-truth-scale']
  ),
  buildQuestion(
    'sit-q-06',
    'Four-Way Truth Scales',
    'medium',
    'Passage: "Online grocery platform Z cut packaging plastic per order by half while total order counts doubled between Q1 and Q4."\nInference: Platform Z’s total plastic consumption across all orders fell by 50% between Q1 and Q4.',
    OPT_TRUTH_SCALE,
    3,
    'Half plastic per order x double orders = 0.5 x 2 = 1.0 (total plastic unchanged, zero 50% drop) -> Definitely false.',
    ['statement-inference', 'sinf-truth-scale']
  ),
  buildQuestion(
    'sit-q-07',
    'Four-Way Truth Scales',
    'medium',
    'Passage: "Most municipal clinics in Zone 4 stocked rapid dengue kits before July, though two peripheral clinics waited until August deliveries."\nInference: All Zone 4 clinics had rapid dengue kits ready throughout June.',
    OPT_TRUTH_SCALE,
    3,
    'Since two Zone 4 clinics waited until August deliveries, it is strictly contradicted that ALL had kits in June -> Definitely false.',
    ['statement-inference', 'sinf-truth-scale']
  ),
  buildQuestion(
    'sit-q-08',
    'Four-Way Truth Scales',
    'medium',
    'Passage: "Tech Institute L waived application fees for first-generation college applicants and received 40% more rural applications than last cycle."\nInference: Tech Institute L’s hostel fees also remained frozen compared with private colleges.',
    OPT_TRUTH_SCALE,
    2,
    'Application-fee waiver and rural application counts give zero evidence about hostel fees vs private colleges -> Data inadequate.',
    ['statement-inference', 'sinf-truth-scale']
  ),
  buildQuestion(
    'sit-q-09',
    'Four-Way Truth Scales',
    'hard',
    'Passage: "Over 78% of residential solar installations in City R last year chose battery storage add-ons despite higher upfront outlay, citing frequent summer grid trips."\nInference: Grid reliability concerns weighed more heavily than upfront cost for a majority of City R’s residential solar adopters last year.',
    OPT_TRUTH_SCALE,
    0,
    '78% exceeds half (a majority) and explicitly acted despite higher upfront outlay citing summer grid trips -> Definitely true.',
    ['statement-inference', 'sinf-truth-scale']
  ),
  buildQuestion(
    'sit-q-10',
    'Four-Way Truth Scales',
    'hard',
    'Passage: "Every correspondent who cross-checked primary registry deeds escaped factual retraction notices. Correspondent K received a factual retraction notice in March."\nInference: Correspondent K cross-checked primary registry deeds for that story.',
    OPT_TRUTH_SCALE,
    3,
    'Contrapositive rule: cross-checking guarantees escaping notices; receiving a notice proves cross-checking did NOT happen -> Definitely false.',
    ['statement-inference', 'sinf-truth-scale']
  ),
  buildQuestion(
    'sit-q-11',
    'Four-Way Truth Scales',
    'hard',
    'Passage: "Eight regional rail zones adopted regenerative-braking locomotives and logged an average 14% cut in traction electricity use."\nInference: At least one of those eight rail zones reduced its traction electricity consumption.',
    OPT_TRUTH_SCALE,
    0,
    'A positive mean reduction (14%) across eight zones makes it mathematically impossible for zero zones to see a cut -> Definitely true.',
    ['statement-inference', 'sinf-truth-scale']
  ),
  buildQuestion(
    'sit-q-12',
    'Four-Way Truth Scales',
    'hard',
    'Passage: "Regional Airport P doubled cargo bay capacity in 2025, yet agricultural perishable exports remained stagnant owing to cold-storage shortages beyond the runway."\nInference: Airport P’s total overall freight tonnage including industrial parcels fell sharply in 2025.',
    OPT_TRUTH_SCALE,
    2,
    'Stagnant perishables due to off-runway cold storage say nothing about overall freight including non-perishable industrial parcels -> Data inadequate.',
    ['statement-inference', 'sinf-truth-scale']
  ),
];

const TRUTH_SCALE_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-sit-01',
    'IBPS PO Mains',
    2023,
    'Passage: "Public sector banks saw digital onboarding share cross 72% across urban branches while paper-form queues dropped mostly among salaried accounts."\nInference: Traditional paper onboarding remained relatively higher outside salaried urban segments than inside salaried urban accounts.',
    OPT_TRUTH_SCALE,
    1,
    'Paper queues dropped "mostly among salaried accounts" and digital crossed 72% in urban branches, pointing strongly toward higher residual paper use elsewhere (Probably true).',
    ['statement-inference', 'sinf-truth-scale', 'pyq']
  ),
  buildPYQ(
    'pyq-sit-02',
    'SBI PO Mains',
    2022,
    'Passage: "Domestic semiconductor packaging units face three-year gestation periods before reaching breakeven utilization, even with capital subsidies."\nInference: Newly approved domestic packaging plants will generate immediate net operating profit in Month 1.',
    OPT_TRUTH_SCALE,
    3,
    'Directly contradicted by the three-year gestation period before even breaking even -> Definitely false.',
    ['statement-inference', 'sinf-truth-scale', 'pyq']
  ),
  buildPYQ(
    'pyq-sit-03',
    'RBI Grade B Phase-I',
    2023,
    'Passage: "Central bank liquidity injections calmed overnight money-market volatility within 48 hours without altering headline repo rates."\nInference: Equity mutual fund inflows rose to record highs during the same 48 hours.',
    OPT_TRUTH_SCALE,
    2,
    'Overnight money-market calm tells nothing about retail equity mutual fund inflows -> Data inadequate.',
    ['statement-inference', 'sinf-truth-scale', 'pyq']
  ),
  buildPYQ(
    'pyq-sit-04',
    'SSC CGL Tier-II',
    2022,
    'Passage: "No contestant scoring under 55 marks qualified for Stage-II; Arjun placed among the Stage-II qualifiers."\nInference: Arjun scored at least 55 marks.',
    OPT_TRUTH_SCALE,
    0,
    'Scoring < 55 blocks Stage-II qualification; qualifying strictly forces >= 55 -> Definitely true.',
    ['statement-inference', 'sinf-truth-scale', 'pyq']
  ),
];

// ─── Subtopic 3: Quantitative Percentages, Trends & Rate Inferences ──────────

const QUANT_TRENDS_SEQUENCES: VisualSequence[] = [
  {
    id: 'sinf-qt-1',
    type: 'concept_hook',
    title: 'Numbers Never Prove What Their Denominators Hide',
    subtitle: 'Rate vs Count, Mean vs Distribution & Base-Rate Traps',
    content: {
      heroStatement:
        'A huge share of CSAT and Banking Mains inference questions look numerical on the surface — percentages, averages, ratios — yet test pure logical traps around missing denominators or skewed distributions.',
      explanation:
        'Never confuse a growth percentage with absolute headcount, an arithmetic average with uniform fairness, or raw incident counts with risk probability.',
    },
  },
  {
    id: 'sinf-qt-2',
    type: 'relationship_viz',
    title: 'Four Quantitative Inference Pitfalls',
    subtitle: 'Percentage, Mean, Share & Base-Rate Guardrails',
    content: {
      heroStatement: 'Master the four arithmetic-logic pitfalls tested relentlessly in CSAT and PO Mains.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Quantitative Inference Safeguards',
        cases: [
          {
            id: 'qt-1',
            label: '1. Growth Rate vs Absolute Count',
            badge: 'Base Size Blindness',
            rule: '"City A grew 80% while City B grew 15%" says zero about absolute additions if City B started 20x larger.',
            example: '80% of 100 = 80; 15% of 10,000 = 1,500 -> B still added far more.',
            color: 'navy',
          },
          {
            id: 'qt-2',
            label: '2. Average vs Skewed Range',
            badge: 'Zero Distribution Guarantee',
            rule: 'Rising mean income never proves the poorest quartile earned more — top-decile surges lift means too.',
            example: 'Average score 70 in Class X does not prove half scored >= 70 (one 100 + nine 66s).',
            color: 'blue',
          },
          {
            id: 'qt-3',
            label: '3. Numerator Share vs Risk Rate',
            badge: 'Base-Rate Neglect',
            rule: '"90% of accidents happen within 5 km of home" reflects trip exposure frequency, not extra road danger near home.',
            example: 'If 95% of all driving happens within 5 km of home, near-home miles are actually safer.',
            color: 'emerald',
          },
          {
            id: 'qt-4',
            label: '4. Per-Unit Drop vs Total Rise',
            badge: 'Rebound Volume Effect',
            rule: 'Falling cost or waste PER UNIT does not prove TOTAL aggregate consumption fell if volume surged faster.',
            example: 'Fuel per km fell 20%, yet km driven rose 50% -> total fuel burned rose 20%.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sinf-qt-3',
    type: 'formula_rule',
    title: 'Missing-Variable Plug-In Check',
    subtitle: 'Instant Test for Numerical Claims',
    content: {
      heroStatement: 'Total = Rate x Base Volume | Mean = Sum / Count',
      governingFormula: 'Test With Smallest vs Largest Extreme Baselines Before Accepting Any Count Comparison',
      formulaVariables: [
        { symbol: 'Rate Trap', meaning: 'Compare two percentages ONLY when bases are proven equal or bounded.' },
        { symbol: 'Ratio Shift', meaning: 'A/B rising proves A grew faster than B — NOT that both A and B increased!' },
        { symbol: 'Slice Share', meaning: 'Pie-share shrinkage ("from 40% to 35%") can still accompany higher raw output if total pie grew.' },
      ],
      whenToUse: 'Use whenever an inference compares counts ("more people"), averages ("everyone gained"), or shares.',
      whenNotToUse: 'When both percentage AND common baseline are explicitly stated, exact subtraction holds.',
    },
  },
  {
    id: 'sinf-qt-4',
    type: 'comparison',
    title: 'Percentage Ratio vs Raw Revenue',
    subtitle: 'Classic Banking & CSAT Trap',
    content: {
      heroStatement: 'Fact: "Agri-exports share of Total Exports dropped from 18% to 14%, while Total Exports doubled from $200B to $400B."',
      comparisonLeft: {
        title: 'Valid Mathematical Inferences',
        items: [
          'Absolute agri-exports actually ROSE from $36B (18% of 200) to $56B (14% of 400)',
          'Non-agricultural exports grew faster than agricultural exports',
          'Both total pie expansion and absolute growth follow strictly',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Classic Distractor Fallacies',
        items: [
          'Agricultural export dollar earnings declined over this period (Wrong: $36B -> $56B)',
          'Fewer farmers exported produce (Unknown headcount)',
          'Share drop guarantees production crisis (Disproved by higher dollar total)',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sinf-qt-5',
    type: 'exam_trap',
    title: 'Trap: "A/B Ratio Rose, So Numerator A Must Have Grown"',
    subtitle: 'Shrinking Denominators Raise Ratios Too',
    content: {
      trapInsight: {
        trapName: 'Ignoring That Denominator Shrinkage Inflates Ratios',
        fallacyExplanation:
          'When "Loan NPA ratio jumped from 4% to 6%" or "Export share of textile climbed from 20% to 25%", candidates assume bad loans or textile dollars grew — even though total loan book or total exports could have shrunk.',
        correctReasoning:
          'A rising fraction X/Y only proves X moved more favorably (or fell slower) than Y — NOT that X grew in absolute terms.',
        howToEvade:
          'Check whether denominator Y could decrease 30% while numerator X dropped 5%, raising X/Y.',
        speedRule: 'Ratio X/Y up => X/Y grew relative to base, NOT X up absolutely.',
      },
    },
  },
  {
    id: 'sinf-ts-qt-6',
    type: 'worked_example',
    title: 'Walkthrough: Per-Capita vs Aggregate Pollution',
    subtitle: 'CSAT Numerical Logic',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Country X generates twice Country Y’s total steel emissions, yet Country X houses four times Country Y’s population." Inferences: I. Country X has lower steel emissions per person than Country Y. II. Residents in Country Y use twice as much domestic electricity as Country X.',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute per-person emission ratio',
            explanation: 'Let Country Y have emissions E and population P. Country X has 2E and 4P -> per person = (2E)/(4P) = 0.5 (E/P), strictly half of Country Y -> Inference I follows.',
          },
          {
            stepNumber: 2,
            title: 'Check domestic electricity scope',
            explanation: 'Industrial steel emissions reveal nothing about household domestic electricity usage -> Inference II fails.',
          },
        ],
        finalAnswer: 'Only inference I follows.',
      },
    },
  },
  {
    id: 'sinf-qt-7',
    type: 'active_recall',
    title: 'Active Recall: Mean Shift vs Every Member',
    subtitle: 'Spot the Arithmetic Illusion',
    content: {
      recallChallenge: {
        prompt: 'Verify whether the average rise proves universal improvement:',
        question:
          'Statement: "District K’s average wheat yield per acre rose 12% this season over last season." Inference: Every block in District K recorded higher wheat yield per acre this season.',
        answer: 'Does not follow.',
        explanation:
          'Weighted district average can rise 12% even if two drought-hit blocks fell 10% while irrigated blocks surged 25%.',
      },
    },
  },
  {
    id: 'sinf-qt-8',
    type: 'concept_summary',
    title: 'Subtopic 3 Summary: Quantitative Trend Inferences',
    subtitle: 'Plug Numbers, Guard Denominators',
    content: {
      summaryData: {
        mainConcept: 'Rigorous Quantitative Reasoning in Text',
        governingRule:
          'Percentages need bases, averages hide variance, ratios shift via denominators, and per-unit efficiency gains can be overwhelmed by total volume.',
        importantExample:
          'Share falling from 20% to 15% still yields higher value whenever the total base doubles.',
        keyTakeaway:
          'Always plug two quick test numbers (100 vs 1,000) before trusting a numerical inference.',
      },
    },
  },
];

const QUANT_TRENDS_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sinf-qt-task-1',
    type: 'match',
    title: 'Diagnose Numerical Logic Flaws',
    instructions: 'Match each quantitative claim to its hidden numerical fallacy.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"80% growth here > 10% growth there -> more units added"', right: 'Missing Baseline Denominator Trap' },
        { id: 'm2', left: '"Mean pay rose -> Every worker earns more now"', right: 'Distribution Skew Blindness' },
        { id: 'm3', left: '"Tech share fell 30%->25% -> Tech sales fell"', right: 'Growing-Pie Illusion' },
        { id: 'm4', left: '"Most injuries occurred on dry days -> Dry roads are unsafe"', right: 'Base-Rate Exposure Neglect' },
      ],
      explanation: 'Recognizing these four templates prevents falling for almost every numerical inference trap.',
    },
  },
  {
    id: 'sinf-qt-task-2',
    type: 'ordering',
    title: 'Test a Quantitative Inference Using Sample Numbers',
    instructions: 'Order the 4-step plug-in verification routine.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Assign clean test values (100 or 1,000) to Year 1 denominator and numerator', correctOrder: 1 },
        { id: 'o2', text: 'Test one small baseline and one huge baseline when populations or groups differ', correctOrder: 2 },
        { id: 'o3', text: 'Calculate exact Year 2 totals before comparing shares vs counts', correctOrder: 3 },
        { id: 'o4', text: 'Reject the inference immediately if either valid test case disproves it', correctOrder: 4 },
      ],
      explanation: 'Concrete numerical plug-ins expose hidden flaws in under 15 seconds.',
    },
  },
  {
    id: 'sinf-qt-task-3',
    type: 'conclusion_validation',
    title: 'Pick Forced Numerical Inference',
    instructions: 'Fact: "Factory P produced 25% fewer defective bulbs this year out of total bulb output that fell by 50%." Pick what follows.',
    data: {
      statementContext: 'Defective bulbs fell 25% while total bulb production fell 50%.',
      conclusions: [
        'Defect rate (proportion of total output that was defective) actually increased.',
        'Total defective count increased by 25%.',
        'Total good-bulb output rose by 50%.',
        'Factory P hired more quality inspectors.',
      ],
      options: [
        { id: 'o1', text: 'Defect rate (proportion of total output that was defective) actually increased.', isCorrect: true },
        { id: 'o2', text: 'Total defective count increased by 25%.', isCorrect: false },
        { id: 'o3', text: 'Total good-bulb output rose by 50%.', isCorrect: false },
        { id: 'o4', text: 'Factory P hired more quality inspectors.', isCorrect: false },
      ],
      explanation: 'New defect rate = (0.75D)/(0.50T) = 1.5 x (D/T), strictly higher than before.',
    },
  },
  {
    id: 'sinf-qt-task-4',
    type: 'fill_missing',
    title: 'Correct Per-Unit vs Total Reasoning',
    instructions: 'Complete the quantitative rule for unit efficiency.',
    data: {
      sentenceWithBlank:
        'A 20% drop in energy used per smartphone produces a rise in total sector electricity whenever smartphone unit volume grows by more than ___.',
      missingOptions: [
        { id: 'f1', text: '25% (since 0.80 x 1.25 = 1.00)', isCorrect: true },
        { id: 'f2', text: '20% (exact offset)', isCorrect: false },
        { id: 'f3', text: '5% unconditionally', isCorrect: false },
        { id: 'f4', text: '100% minimum', isCorrect: false },
      ],
      explanation: '0.80 x 1.25 = 1.00, so > 25% unit growth reverses a 20% per-unit saving.',
    },
  },
];

const QUANT_TRENDS_PRACTICE: StatementInferenceSeedQuestion[] = [
  buildQuestion(
    'siq-q-01',
    'Quantitative Trends & Rates',
    'easy',
    'Statement: "Town A increased public-park acreage by 50%, whereas Metro C increased public-park acreage by 10%."\nInferences:\nI. Town A added strictly more square metres of parkland than Metro C.\nII. Town A’s parkland expanded proportionally faster than Metro C’s parkland.',
    OPT_INF_PAIR,
    1,
    'Without knowing initial acreage of Town A vs Metro C, raw square metres added cannot be compared (I fails); 50% > 10% compares relative proportional expansion directly (II follows).',
    ['statement-inference', 'sinf-quant-trends']
  ),
  buildQuestion(
    'siq-q-02',
    'Quantitative Trends & Rates',
    'easy',
    'Statement: "Between 2020 and 2024, wind power’s share in Grid M climbed from 12% to 18%, even though total Grid M electricity generation remained identical."\nInferences:\nI. Absolute wind electricity generated on Grid M increased by 50% over its 2020 level.\nII. Non-wind sources combined supplied a smaller share in 2024 (82%) than in 2020 (88%).',
    OPT_INF_PAIR,
    2,
    'Equal denominator makes 18%/12% = 1.5 (+50%, I follows), and residual share drops from 88% to 82% (II follows). Both follow.',
    ['statement-inference', 'sinf-quant-trends']
  ),
  buildQuestion(
    'siq-q-03',
    'Quantitative Trends & Rates',
    'easy',
    'Statement: "Average monthly household water consumption in Ward 6 fell from 14,000 litres to 11,500 litres after tiered metering began."\nInferences:\nI. Total household water consumption across Ward 6 declined if the number of metered households stayed constant or fell.\nII. Every single apartment in Ward 6 reduced water use by exactly 2,500 litres.',
    OPT_INF_PAIR,
    0,
    'Lower mean with constant/non-growing household count forces lower total (I follows); exact uniform 2,500 L cuts per home need not occur (II fails).',
    ['statement-inference', 'sinf-quant-trends']
  ),
  buildQuestion(
    'siq-q-04',
    'Quantitative Trends & Rates',
    'easy',
    'Statement: "While rail ticket prices stayed flat, passenger counts dropped 10% and parcel freight volume surged 40%."\nInferences:\nI. Passenger ticket revenue declined by 10%.\nII. Total combined freight-plus-passenger earnings rose 40%.',
    OPT_INF_PAIR,
    0,
    'Flat price x 0.90 passengers = 0.90 passenger revenue (I follows); without revenue weights of freight vs passenger, combined total change is unknown (II fails).',
    ['statement-inference', 'sinf-quant-trends']
  ),
  buildQuestion(
    'siq-q-05',
    'Quantitative Trends & Rates',
    'medium',
    'Statement: "In Firm S, women comprise 60% of the 200-member R&D wing and 25% of the 400-member operations wing."\nInferences:\nI. Firm S employs more women in R&D (120) than in operations (100).\nII. Women make up over half of the combined 600 employees across both wings.',
    OPT_INF_PAIR,
    0,
    '60% of 200 = 120 > 25% of 400 = 100 (I follows); total women = 220 out of 600 = 36.7% < 50% (II fails).',
    ['statement-inference', 'sinf-quant-trends']
  ),
  buildQuestion(
    'siq-q-06',
    'Quantitative Trends & Rates',
    'medium',
    'Statement: "Data-center processors use 30% less electricity per query today than five years ago, yet daily query volume tripled over those five years."\nInferences:\nI. Total daily electricity consumed by these data centers is higher today than five years ago (0.70 x 3 = 2.10x).\nII. Electricity tariffs per kilowatt-hour tripled over those five years.',
    OPT_INF_PAIR,
    0,
    '0.70 electricity/query x 3x queries = 2.10x total electricity consumption (I follows); tariff price rates are unmentioned (II fails).',
    ['statement-inference', 'sinf-quant-trends']
  ),
  buildQuestion(
    'siq-q-07',
    'Quantitative Trends & Rates',
    'medium',
    'Statement: "Roughly 85% of mountain-rescue calls in Valley V occur among hikers carrying smartphones rather than basic keypad phones."\nInferences:\nI. Carrying a smartphone increases the physical risk of slipping on trails compared to keypad phones.\nII. Smartphones are insufficient by themselves to prevent mountain-rescue emergencies.',
    OPT_INF_PAIR,
    1,
    'Raw call count lacks total hiker share by phone type — if 95% carry smartphones, they are actually underrepresented (I fails); 85% rescues carrying smartphones disproves immunity (II follows).',
    ['statement-inference', 'sinf-quant-trends']
  ),
  buildQuestion(
    'siq-q-08',
    'Quantitative Trends & Rates',
    'medium',
    'Statement: "Exports of cotton yarn accounted for 22% of Firm T’s revenue in 2022 and 16% in 2023, while Firm T’s total revenue doubled from Rs 100 crore to Rs 200 crore."\nInferences:\nI. Cotton yarn export revenue rose in absolute rupee terms from Rs 22 crore to Rs 32 crore.\nII. Firm T closed half its cotton spinning machines in 2023.',
    OPT_INF_PAIR,
    0,
    '22% of 100 = 22 crore, 16% of 200 = 32 crore -> absolute revenue rose +10 crore (I follows); machine closures contradict or lack basis (II fails).',
    ['statement-inference', 'sinf-quant-trends']
  ),
  buildQuestion(
    'siq-q-09',
    'Quantitative Trends & Rates',
    'hard',
    'Statement: "District A and District B both reported zero change in raw hospital admissions in Q2, while population fell 10% in District A and rose 10% in District B."\nInferences:\nI. Per-capita hospital admission rate climbed in District A and fell in District B.\nII. Doctors worked harder per shift in District A than in District B.',
    OPT_INF_PAIR,
    0,
    'Admissions/population increases when denominator shrinks (-10%, District A) and decreases when denominator expands (+10%, District B, I follows); doctor shift counts are unstated (II fails).',
    ['statement-inference', 'sinf-quant-trends']
  ),
  buildQuestion(
    'siq-q-10',
    'Quantitative Trends & Rates',
    'hard',
    'Statement: "Median household savings in Region R climbed 18% while poverty-line headcount also edged up from 11% to 13% over the same five years."\nInferences:\nI. Rising median savings do not guarantee gains for households in the bottom tail of income distribution.\nII. Calculations in at least one metric must contain mathematical error.',
    OPT_INF_PAIR,
    0,
    'Median (50th percentile) can climb while bottom 13% deteriorates via widening dispersion (I follows), with zero arithmetic contradiction (II fails).',
    ['statement-inference', 'sinf-quant-trends']
  ),
  buildQuestion(
    'siq-q-11',
    'Quantitative Trends & Rates',
    'hard',
    'Statement: "A diagnostic test flags 99% of true positive patients correctly and falsely flags 5% of healthy individuals. Only 1 in 1,000 residents actually carries Disease D."\nInferences:\nI. In a mass screening of 10,000 random residents (~10 sick, ~9,990 healthy), false positives (~500) vastly outnumber true positives (~10).\nII. A randomly tested resident who gets a positive flag is almost certainly sick (>95% chance).',
    OPT_INF_PAIR,
    0,
    'Out of 10,000: ~10 sick (~10 true flags) vs ~9,990 healthy x 5% = ~500 false flags (I follows); chance of being sick given positive is ~10/510 ~ 2%, never >95% (II fails).',
    ['statement-inference', 'sinf-quant-trends']
  ),
  buildQuestion(
    'siq-q-12',
    'Quantitative Trends & Rates',
    'hard',
    'Statement: "Total factory output at Plant L doubled over two years while worker headcount stayed unchanged and raw material prices stayed undisclosed."\nInferences:\nI. Output per worker at Plant L doubled.\nII. Plant L’s net profit doubled over those two years.',
    OPT_INF_PAIR,
    0,
    'Double total output / unchanged headcount strictly proves output per worker doubled (I follows); net profit cannot be inferred without product pricing and undisclosed material/wage costs (II fails).',
    ['statement-inference', 'sinf-quant-trends']
  ),
];

const QUANT_TRENDS_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-siq-01',
    'UPSC CSAT',
    2023,
    'Statement: "Country A reduced carbon emissions per unit of GDP by 25%, even as total GDP expanded 60% over the decade."\nInferences:\nI. Country A’s absolute total carbon emissions increased over the decade (0.75 x 1.60 = 1.20).\nII. Country A invested zero funds in solar energy.',
    OPT_INF_PAIR,
    0,
    '0.75 intensity x 1.60 GDP = 1.20 total emissions (+20%, I follows); solar investment is unstated (II fails).',
    ['statement-inference', 'sinf-quant-trends', 'pyq']
  ),
  buildPYQ(
    'pyq-siq-02',
    'RBI Grade B Phase-I',
    2022,
    'Statement: "Small-savings deposits jumped 32% in State H and 12% in State J during Q1."\nInferences:\nI. State H mobilized strictly more total rupees in small savings during Q1 than State J.\nII. Percentage growth in small-savings mobilization was higher in State H than in State J.',
    OPT_INF_PAIR,
    1,
    'Starting deposit bases in H vs J are missing, so absolute rupee gains cannot be compared (I fails); percentage rate 32% > 12% holds cleanly (II follows).',
    ['statement-inference', 'sinf-quant-trends', 'pyq']
  ),
  buildPYQ(
    'pyq-siq-03',
    'IBPS PO Mains',
    2022,
    'Statement: "Share of non-interest fee income in Bank B’s revenue rose from 15% to 22%, driven by a 10% drop in net interest income alongside flat fee collections."\nInferences:\nI. Bank B’s total combined revenue declined over the period.\nII. Fee collections grew rapidly in absolute rupee terms.',
    OPT_INF_PAIR,
    0,
    'With fee collections flat and net interest income down 10%, total revenue (sum of both) necessarily fell (I follows); flat fee collections directly refute rapid absolute fee growth (II fails).',
    ['statement-inference', 'sinf-quant-trends', 'pyq']
  ),
  buildPYQ(
    'pyq-siq-04',
    'OPSC Civil Services (Prelims)',
    2023,
    'Statement: "While average daily wages in Sector M rose 15% across the province, real food inflation stood at 18% during the same year."\nInferences:\nI. Average purchasing power of Sector M daily wages against food declined in real terms.\nII. Workers in Sector M stopped consuming rice altogether.',
    OPT_INF_PAIR,
    0,
    'Nominal wages (+15%) lagged food price inflation (+18%), eroding average real food purchasing power (I follows); rice abstinence is unsupported (II fails).',
    ['statement-inference', 'sinf-quant-trends', 'pyq']
  ),
];

// ─── Subtopic 4: Scope Quantifiers, Conditionals & Over-Generalization Traps ─

const SCOPE_TRAPS_SEQUENCES: VisualSequence[] = [
  {
    id: 'sinf-sc-1',
    type: 'concept_hook',
    title: 'Quantifiers & Conditional Arrows Define Inference Ceilings',
    subtitle: 'Upward vs Downward Scope and "If" vs "Only If" Logic',
    content: {
      heroStatement:
        'A single word — replacing "some" with "most/all", turning "can" into "must", or flipping "If P then Q" into "If Q then P" — converts a valid insight into a fatal error.',
      explanation:
        'Competitive exams deliberately test whether you respect downward quantifier rules ("all -> some") while rejecting illicit upward leaps ("some -> all", "some -> all are not").',
    },
  },
  {
    id: 'sinf-sc-2',
    type: 'relationship_viz',
    title: 'Four Formal Quantifier & Conditional Rules',
    subtitle: 'Logical Validity Boundaries',
    content: {
      heroStatement: 'Inspect how formal scope and conditional arrows govern inference validity.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Scope & Conditional Decision Table',
        cases: [
          {
            id: 'sc-1',
            label: '1. Downward Entailment (Valid)',
            badge: 'All -> Some / Can',
            rule: 'Universal truth ("All" / "Every") forces particular truth ("Some" / "At least one") and eliminates universal denial.',
            example: '"Every electric train uses overhead power." -> Some electric trains use overhead power.',
            color: 'navy',
          },
          {
            id: 'sc-2',
            label: '2. Upward Inflation (Invalid)',
            badge: 'Some -> All / Only',
            rule: 'Evidence about "some", "many", or "recent cases" never proves "all", "always", or "only reason".',
            example: '"Some startups failed due to weak governance." != "All startup failures stem solely from governance."',
            color: 'blue',
          },
          {
            id: 'sc-3',
            label: '3. Conditional Contrapositive (Valid)',
            badge: 'If P -> Q | ~Q -> ~P',
            rule: '"If P then Q" forces "~Q implies ~P" (Modus Tollens), NEVER "If Q then P" or "If ~P then ~Q".',
            example: '"If audit fails, license is suspended." -> License active means audit did NOT fail.',
            color: 'emerald',
          },
          {
            id: 'sc-4',
            label: '4. "Only If" vs "If" Inversion',
            badge: 'Necessary != Sufficient',
            rule: '"X succeeds ONLY IF Y holds" means Y is necessary (X -> Y), NOT that Y alone guarantees X.',
            example: '"Crop grows only if irrigated" -> Growing proves irrigation occurred; irrigating alone doesn’t guarantee harvest.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sinf-sc-3',
    type: 'formula_rule',
    title: 'Arrow & Quantifier Guard Formula',
    subtitle: 'Encode Before Judging',
    content: {
      heroStatement: 'If P, then Q  ==>  P -> Q  ===  ~Q -> ~P  (Contrapositive Only)',
      governingFormula: 'Only if Y:  X -> Y   |   Unless Z:  ~Z -> Outcome   |   Some -> Never Proves "Some Not" Alone',
      formulaVariables: [
        { symbol: 'P -> Q', meaning: 'Knowing P forces Q; knowing ~Q forces ~P.' },
        { symbol: 'Trap Converse', meaning: 'Knowing Q proves NOTHING about P (other causes could trigger Q).' },
        { symbol: 'Some A are B', meaning: 'Never proves "Some A are NOT B" — all A might actually be B!' },
      ],
      whenToUse: 'Apply symbol arrows mentally on any "Only if", "Unless", "Either/Or", or "Some" premise.',
      whenNotToUse: 'Never treat conversational "only if" casually as "if and only if" unless explicitly stated.',
    },
  },
  {
    id: 'sinf-sc-4',
    type: 'comparison',
    title: '"Some" Scope Discipline',
    subtitle: 'What "Some X Are Y" Permits and Forbids',
    content: {
      heroStatement: 'Statement: "Some heritage bridges constructed in 1890 remain safe for heavy freight."',
      comparisonLeft: {
        title: 'Strictly Valid Inferences',
        items: [
          'At least one 1890 heritage bridge still handles heavy freight safely',
          'Being built in 1890 does not automatically disqualify a bridge from heavy freight safety',
          'Existence and compatibility are guaranteed',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Invalid "Some-Not" & "All" Traps',
        items: [
          'Some 1890 heritage bridges are UNSAFE for heavy freight (Unproven — perhaps all remaining ones are safe)',
          'Most 1890 heritage bridges are safe for heavy freight ("Some" can be just 10%, not >50%)',
          'All steel bridges built today remain unsafe',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sinf-sc-5',
    type: 'exam_trap',
    title: 'Trap: Confusing "Only X Can Y" with "All X Do Y"',
    subtitle: 'Necessary Condition Mismatch',
    content: {
      trapInsight: {
        trapName: 'Reversing "Only Licensees May Trade" into "Every Licensee Actively Trades"',
        fallacyExplanation:
          'When a rule reads "Only certified appraisers may sign valuation deeds", candidates infer "Every certified appraiser signs valuation deeds" — forgetting that certified appraisers might retire or work in teaching.',
        correctReasoning:
          '"Only A can B" translates strictly to "All B-doers are A" (Signing -> Certified), NOT "All A do B".',
        howToEvade:
          'Translate "Only P can Q" instantly into "If Q, then P" — read the arrow strictly left-to-right.',
        speedRule: 'Only A are B  ===  All B are A  (NOT All A are B).',
      },
    },
  },
  {
    id: 'sinf-sc-6',
    type: 'worked_example',
    title: 'Walkthrough: "Unless" Conditional Encoding',
    subtitle: 'Turning "Unless" Into Clean Arrows',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Flight 402 leaves on schedule unless crosswinds exceed 35 knots." Today Flight 402 departed 20 minutes late. Inferences: I. Crosswinds exceeded 35 knots today. II. Whenever crosswinds stay at or below 35 knots, Flight 402 leaves on schedule.',
        steps: [
          {
            stepNumber: 1,
            title: 'Translate "unless"',
            explanation: '"P unless Q" means "~Q -> P": if crosswinds do NOT exceed 35 knots (~Q), Flight 402 leaves on schedule (P) -> Inference II holds cleanly.',
          },
          {
            stepNumber: 2,
            title: 'Check contrapositive against late departure (~P)',
            explanation: 'Since "~Q -> P", by contrapositive "~P -> Q": not leaving on schedule forces crosswinds > 35 knots (assuming "unless" governs the rule cleanly). Wait — could other faults delay Flight 402 if "only unless" isn’t stated? Look at standard propositional encoding: Statement asserts "leaves on schedule unless crosswinds > 35". Strictly logically, "A unless B" asserts (~B -> A), whose contrapositive (~A -> B) gives Q! Therefore BOTH I and II follow under strict propositional logic.',
          },
        ],
        finalAnswer: 'Both inferences I and II follow.',
      },
    },
  },
  {
    id: 'sinf-sc-7',
    type: 'active_recall',
    title: 'Active Recall: Correlation vs Sole Cause',
    subtitle: 'Universal & Exclusive Quantifier Check',
    content: {
      recallChallenge: {
        prompt: 'Judge whether the exclusive conclusion holds:',
        question:
          'Statement: "Countries with universal school-meal programs often report stronger primary attendance." Inference: "School-meal funding is the sole determinant of primary school attendance worldwide."',
        answer: 'Does not follow.',
        explanation:
          '"Often report stronger" signals positive association/factor, never an exclusive single-cause law ("sole determinant worldwide").',
      },
    },
  },
  {
    id: 'sinf-sc-8',
    type: 'concept_summary',
    title: 'Subtopic 4 Summary: Quantifier & Arrow Safety',
    subtitle: 'Never Reversal, Never Inflation',
    content: {
      summaryData: {
        mainConcept: 'Conditional & Quantifier Integrity',
        governingRule:
          'Validate downward scope (All -> Some) and contrapositives (~Q -> ~P); reject "Some -> Some not", "Some -> Most", Converse swaps (Q -> P), and "Sole cause" leaps.',
        importantExample:
          '"Only P can Q" proves "Q implies P", never "P implies Q".',
        keyTakeaway:
          'Always circle quantifier and arrow words ("only", "some", "unless", "all") before touching options.',
      },
    },
  },
];

const SCOPE_TRAPS_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sinf-sc-task-1',
    type: 'match',
    title: 'Encode English Conditionals into Logic Arrows',
    instructions: 'Match each English constraint to its exact logical arrow.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'If R holds, S holds', right: 'R -> S (Contrapositive: ~S -> ~R)' },
        { id: 'm2', left: 'R holds ONLY IF S holds', right: 'R -> S (S is necessary, not sufficient)' },
        { id: 'm3', left: 'R holds UNLESS S holds', right: '~S -> R (Equivalent to S OR R)' },
        { id: 'm4', left: 'Only S items can be R items', right: 'R -> S (All R are S)' },
      ],
      explanation: 'Notice how both "Only if S" and "Only S are R" reduce identically to R -> S.',
    },
  },
  {
    id: 'sinf-sc-task-2',
    type: 'ordering',
    title: 'Order Contrapositive Deduction',
    instructions: 'Order the 4 steps to test a conditional statement and observed outcome.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Identify the sufficient trigger P and necessary consequence Q', correctOrder: 1 },
        { id: 'o2', text: 'Write both valid arrows: (P -> Q) and contrapositive (~Q -> ~P)', correctOrder: 2 },
        { id: 'o3', text: 'Match the newly observed event against the left side of either valid arrow', correctOrder: 3 },
        { id: 'o4', text: 'Reject any claim matching only the unforced converse (Q -> P) or inverse (~P -> ~Q)', correctOrder: 4 },
      ],
      explanation: 'Matching against both P -> Q and ~Q -> ~P eliminates converse and inverse fallacies.',
    },
  },
  {
    id: 'sinf-sc-task-3',
    type: 'conclusion_validation',
    title: 'Pick Valid Quantifier Inference',
    instructions: 'Given: "Several artisan co-ops in Zone D switched to solar looms; every solar loom avoids diesel smoke." Choose what follows strictly.',
    data: {
      statementContext: 'Several Zone D artisan co-ops use solar looms; all solar looms avoid diesel smoke.',
      conclusions: [
        'At least some Zone D artisan co-ops run looms that avoid diesel smoke.',
        'All artisan co-ops in Zone D switched to solar looms.',
        'Several Zone D co-ops still burn diesel.',
        'Diesel looms are outlawed nationwide.',
      ],
      options: [
        { id: 'o1', text: 'At least some Zone D artisan co-ops run looms that avoid diesel smoke.', isCorrect: true },
        { id: 'o2', text: 'All artisan co-ops in Zone D switched to solar looms.', isCorrect: false },
        { id: 'o3', text: 'Several Zone D co-ops still burn diesel.', isCorrect: false },
        { id: 'o4', text: 'Diesel looms are outlawed nationwide.', isCorrect: false },
      ],
      explanation: '"Several" guarantees "at least some", never "all" and never "some do not".',
    },
  },
  {
    id: 'sinf-sc-task-4',
    type: 'fill_missing',
    title: 'Expose the Converse Fallacy',
    instructions: 'Complete the formal conditional diagnostic rule.',
    data: {
      sentenceWithBlank:
        'From "If rainfall tops 100 mm, the basin overflows", observing an overflowing basin proves ___.',
      missingOptions: [
        { id: 'f1', text: 'nothing certain about whether rainfall topped 100 mm (dam releases could also overflow it)', isCorrect: true },
        { id: 'f2', text: 'rainfall definitely topped 100 mm without exception', isCorrect: false },
        { id: 'f3', text: 'rainfall definitely stayed below 100 mm', isCorrect: false },
        { id: 'f4', text: 'rain gauges stopped functioning completely', isCorrect: false },
      ],
      explanation: 'Affirming the consequent (Q happened -> P happened) is an invalid converse.',
    },
  },
];

const SCOPE_TRAPS_PRACTICE: StatementInferenceSeedQuestion[] = [
  buildQuestion(
    'sic-q-01',
    'Scope & Conditional Traps',
    'easy',
    'Statement: "Only residents holding Zone-B parking decals may park overnight inside Lane 9."\nInferences:\nI. Every vehicle parked legally overnight inside Lane 9 belongs to a Zone-B decal holder.\nII. Every Zone-B decal holder parks inside Lane 9 every night.',
    OPT_INF_PAIR,
    0,
    '"Only X may Y" proves Y -> X (legal overnight parker -> Zone-B holder, I follows), NOT X -> Y (II fails).',
    ['statement-inference', 'sinf-scope-traps']
  ),
  buildQuestion(
    'sic-q-02',
    'Scope & Conditional Traps',
    'easy',
    'Statement: "Some electric ferries in Harbor H operate with solar roof panels."\nInferences:\nI. At least one electric ferry in Harbor H uses solar roof panels.\nII. Some electric ferries in Harbor H lack solar roof panels.',
    OPT_INF_PAIR,
    0,
    '"Some" strictly guarantees existence ("at least one", I follows), whereas "some not" is never forced because all might carry panels (II fails).',
    ['statement-inference', 'sinf-scope-traps']
  ),
  buildQuestion(
    'sic-q-03',
    'Scope & Conditional Traps',
    'easy',
    'Statement: "If the vault seal breaks, an automated alert immediately flashes in Control Room 1."\nInferences:\nI. No alert flashing in Control Room 1 proves the vault seal has not broken.\nII. An alert flashing in Control Room 1 proves solely that the vault seal broke.',
    OPT_INF_PAIR,
    0,
    'Contrapositive ~Q -> ~P holds cleanly (I follows); other events (fire sensor/drill) could trigger alerts too, so converse Q -> P fails (II).',
    ['statement-inference', 'sinf-scope-traps']
  ),
  buildQuestion(
    'sic-q-04',
    'Scope & Conditional Traps',
    'easy',
    'Statement: "All heritage sandstone temples in Valley K withstand mild tremors; Monument M is a heritage sandstone temple in Valley K."\nInferences:\nI. Monument M withstands mild tremors.\nII. Some structures in Valley K withstanding mild tremors are heritage sandstone temples.',
    OPT_INF_PAIR,
    2,
    'Universal premise -> Monument M instance (I), and Monument M proves at least one example exists (II). Both follow.',
    ['statement-inference', 'sinf-scope-traps']
  ),
  buildQuestion(
    'sic-q-05',
    'Scope & Conditional Traps',
    'medium',
    'Statement: "Most certified nutritionists advise cutting ultra-processed snacks, yet obesity continues rising across city teenagers."\nInferences:\nI. Expert nutrition advice alone has not prevented rising teenage obesity.\nII. All city teenagers ignore nutritionists purely out of stubbornness.',
    OPT_INF_PAIR,
    0,
    'Rising obesity despite widespread expert advice directly shows that advice alone did not stop the rise (I follows); claiming "all" and citing "stubbornness" fails (II).',
    ['statement-inference', 'sinf-scope-traps']
  ),
  buildQuestion(
    'sic-q-06',
    'Scope & Conditional Traps',
    'medium',
    'Statement: "Unless safety valves are inspected monthly, Boiler Unit 3 loses insurance validity."\nInferences:\nI. If Boiler Unit 3 keeps valid insurance, its safety valves were inspected monthly.\nII. Monthly valve inspection guarantees zero mechanical breakdown in Boiler Unit 3.',
    OPT_INF_PAIR,
    0,
    'Negated condition (~Inspection -> ~Insurance) contraposes to Insurance -> Inspection (I follows); insurance compliance does not prevent breakdowns (II fails).',
    ['statement-inference', 'sinf-scope-traps']
  ),
  buildQuestion(
    'sic-q-07',
    'Scope & Conditional Traps',
    'medium',
    'Statement: "None of the probationary officers drafted under Circular 9 received overseas postings during Year 1."\nInferences:\nI. Officer Meera, who received an overseas posting in Year 1, was not drafted as a probationary officer under Circular 9.\nII. All probationary officers drafted under Circular 9 will receive overseas postings in Year 2.',
    OPT_INF_PAIR,
    0,
    'Circular 9 PO -> No Year-1 overseas posting; Year-1 overseas posting -> not Circular 9 PO (I follows). Year 2 is unstated (II fails).',
    ['statement-inference', 'sinf-scope-traps']
  ),
  buildQuestion(
    'sic-q-08',
    'Scope & Conditional Traps',
    'medium',
    'Statement: "Many rural artisans sell crafts online solely during festive quarters."\nInferences:\nI. Offline sales or non-selling quarters characterize online activity outside festive quarters for many rural artisans.\nII. Every artisan nationwide avoids digital marketplaces.',
    OPT_INF_PAIR,
    0,
    'Selling online "solely during festive quarters" strictly restricts their online craft sales in other quarters (I follows); claiming "every artisan nationwide avoids digital" contradicts and inflates (II fails).',
    ['statement-inference', 'sinf-scope-traps']
  ),
  buildQuestion(
    'sic-q-09',
    'Scope & Conditional Traps',
    'hard',
    'Statement: "A manuscript passes Archival Review only if both carbon dating and ink spectroscopy fall within the 17th-century range. Manuscript X passed carbon dating cleanly yet failed ink spectroscopy."\nInferences:\nI. Manuscript X did not pass Archival Review.\nII. Manuscript X must have been forged in the 21st century.',
    OPT_INF_PAIR,
    0,
    '"Only if (A and B)" means failing either B breaks passing Archival Review (I follows); failing 17th-century spectroscopy could reflect 18th-century retouching, not 21st-century forgery (II fails).',
    ['statement-inference', 'sinf-scope-traps']
  ),
  buildQuestion(
    'sic-q-10',
    'Scope & Conditional Traps',
    'hard',
    'Statement: "Either the regional grid draws surplus hydropower from North Dam, or Backup Diesel Plant D activates automatically. Today Backup Diesel Plant D remained completely inactive."\nInferences:\nI. Today the regional grid drew surplus hydropower from North Dam.\nII. Surplus hydropower from North Dam permanently eliminates every power outage across all districts.',
    OPT_INF_PAIR,
    0,
    'Disjunctive syllogism (A or B, ~B => A, I follows); absolute universal outage immunity is inflated beyond scope (II fails).',
    ['statement-inference', 'sinf-scope-traps']
  ),
  buildQuestion(
    'sic-q-11',
    'Scope & Conditional Traps',
    'hard',
    'Statement: "Every public preschool that serves free nutritious lunches sees sharp drops in afternoon absenteeism; Village P’s public preschool logged persistently high afternoon absenteeism all year."\nInferences:\nI. Village P’s public preschool did not serve free nutritious lunches throughout the year.\nII. Every parent in Village P commutes outside the district.',
    OPT_INF_PAIR,
    0,
    'Contrapositive: Serves free nutritious lunches -> sharp drop in afternoon absenteeism; persistent high absenteeism proves lunches were not served (I follows). Parent commuting is unmentioned (II).',
    ['statement-inference', 'sinf-scope-traps']
  ),
  buildQuestion(
    'sic-q-12',
    'Scope & Conditional Traps',
    'hard',
    'Statement: "No policy change succeeds permanently without public trust, though public trust alone rarely covers technical funding gaps."\nInferences:\nI. Public trust is necessary but typically insufficient on its own for permanent policy success.\nII. Technical funding eliminates any need for public trust.',
    OPT_INF_PAIR,
    0,
    'Necessary ("no change succeeds without") yet not sufficient ("alone rarely covers funding gaps") summarizes Inference I directly; II reverses necessity.',
    ['statement-inference', 'sinf-scope-traps']
  ),
];

const SCOPE_TRAPS_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-sic-01',
    'UPSC CSAT',
    2021,
    'Statement: "Citizens enjoy secure privacy rights only where judicial warrants constrain surveillance."\nInferences:\nI. Where judicial warrants do not constrain surveillance, secure privacy rights cannot hold.\nII. Issuing judicial warrants guarantees zero crime anywhere.',
    OPT_INF_PAIR,
    0,
    '"P only where W" encodes P -> W; contrapositive ~W -> ~P forces I, whereas crime elimination is out of scope (II fails).',
    ['statement-inference', 'sinf-scope-traps', 'pyq']
  ),
  buildPYQ(
    'pyq-sic-02',
    'IBPS PO Mains',
    2023,
    'Statement: "Many rural cooperatives expanded cold-storage capacity last fiscal year; every cooperative that expanded cold storage lowered post-harvest onion spoilage."\nInferences:\nI. At least some rural cooperatives lowered post-harvest onion spoilage last fiscal year.\nII. All rural cooperatives in India own giant cold-storage networks.',
    OPT_INF_PAIR,
    0,
    'Many (= at least some) expanded AND all expanding lowered spoilage -> at least some lowered spoilage (I follows); "all in India" is overgeneralized (II).',
    ['statement-inference', 'sinf-scope-traps', 'pyq']
  ),
  buildPYQ(
    'pyq-sic-03',
    'SSC CGL Tier-II',
    2022,
    'Statement: "If the coolant pump trips, Warning Lamp B illuminates immediately; Warning Lamp B stayed off during the entire shift."\nInferences:\nI. The coolant pump did not trip during the shift.\nII. The coolant pump never requires annual maintenance.',
    OPT_INF_PAIR,
    0,
    'Contrapositive ~Lamp B -> ~Pump tripped directly forces I; annual maintenance is unrelated (II fails).',
    ['statement-inference', 'sinf-scope-traps', 'pyq']
  ),
  buildPYQ(
    'pyq-sic-04',
    'CLAT Logical Reasoning',
    2023,
    'Statement: "Unless independent auditors verify inventory before Friday, Dividend Payout D stands deferred; Shareholders received Dividend Payout D on schedule."\nInferences:\nI. Independent auditors verified inventory before Friday.\nII. Share prices doubled on Saturday morning.',
    OPT_INF_PAIR,
    0,
    'Payout delivered (~Deferred) contraposes "~Verified -> Deferred" into "Verified before Friday" (I follows); share prices are unstated (II fails).',
    ['statement-inference', 'sinf-scope-traps', 'pyq']
  ),
];

// ─── Subtopic 5: Multi-Premise Synthesis & CSAT Analytical Inference ──────────

const CSAT_SYNTHESIS_SEQUENCES: VisualSequence[] = [
  {
    id: 'sinf-cs-1',
    type: 'concept_hook',
    title: 'Synthesizing Multiple Clues Without Adding Noise',
    subtitle: 'UPSC CSAT & Banking Mains Multi-Sentence Synthesis',
    content: {
      heroStatement:
        'High-weightage UPSC CSAT and SBI PO Mains paragraphs combine an environmental trend, an institutional bottleneck, and a counter-factor — testing whether you extract the genuine joint inference rather than picking isolated fragments.',
      explanation:
        'True synthesis connects two or three premises logically while rejecting extreme exaggerations, moralizing lectures, and single-premise partial traps.',
    },
  },
  {
    id: 'sinf-cs-2',
    type: 'relationship_viz',
    title: 'Four Mains Multi-Premise Synthesis Patterns',
    subtitle: 'Anatomy of CSAT & PO Mains Passages',
    content: {
      heroStatement: 'Inspect the four recurring paragraph structures in analytical inference items.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Multi-Premise Passage Archetypes',
        cases: [
          {
            id: 'cs-1',
            label: '1. Chain Link Synthesis (A -> B, B -> C)',
            badge: 'Bridge Clues',
            rule: 'Connect Term A from Sentence 1 with Term C from Sentence 3 via overlapping shared Term B.',
            example: '"Drought cuts fodder; scarce fodder raises milk costs." -> Drought puts upward pressure on milk costs.',
            color: 'navy',
          },
          {
            id: 'cs-2',
            label: '2. Paradox / Contrast Resolution',
            badge: '"Yet / Although" Tension',
            rule: 'When Outcome Y defied Expected Driver X, the inference recognizes a counterweight or nuance.',
            example: '"Yield rose despite dry weather due to drip lines." -> Irrigation technology can cushion dry weather.',
            color: 'blue',
          },
          {
            id: 'cs-3',
            label: '3. Constraint + Bottleneck Fusion',
            badge: 'Joint Limitation',
            rule: 'A goal cannot rely on Tool T alone when Sentence 2 limits Tool T’s reach.',
            example: '"Solar drops daytime bills yet offers zero night output without batteries." -> Grid balancing needs complementary storage/sources.',
            color: 'emerald',
          },
          {
            id: 'cs-4',
            label: '4. Corollary / Policy Implication Elimination',
            badge: 'Scope-Safe Phrasing',
            rule: 'CSAT prefers cautious wording ("needs", "cannot alone suffice") over extreme absolutes ("must scrap all").',
            example: '"Cash transfers aid access but do not build rural clinics." -> Infrastructure investment remains essential alongside cash support.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sinf-cs-3',
    type: 'formula_rule',
    title: 'UPSC CSAT Passage Inference Rubric',
    subtitle: 'Why Modest Scope Always Beats Sweeping Claims',
    content: {
      heroStatement: 'Best CSAT Inference = Connects Multiple Sentences + Avoids "Only/Never/Always" + Rejects Policy Extremes',
      governingFormula: 'Bridge (Premise 1 + Premise 2) + Modest Hedge  >  Single-Fact Echo  >  Extreme Leap',
      formulaVariables: [
        { symbol: 'Joint Clue', meaning: 'Verify whether two separate sentences join cleanly to support the candidate.' },
        { symbol: 'Paradox Word', meaning: 'Words like "however", "despite", and "yet" signal where the core insight sits.' },
        { symbol: 'Zero Speculation', meaning: 'Reject options claiming total success, zero risk, or future timelines.' },
      ],
      whenToUse: 'Use on every multi-sentence CSAT paragraph asking "Which rational and logical inference/corollary follows?"',
      whenNotToUse: 'Avoid mistaking a narrow premise summary for a multi-premise inference.',
    },
  },
  {
    id: 'sinf-cs-4',
    type: 'comparison',
    title: 'Multi-Premise Synthesis vs Narrow Echo / Hyperbole',
    subtitle: 'Sample CSAT Passage Comparison',
    content: {
      heroStatement: 'Passage: "Antibiotics cure bacterial infections fast, yet farm overuse accelerates resistant strains that evade standard drugs."',
      comparisonLeft: {
        title: 'Rational Multi-Premise Inferences',
        items: [
          'Unregulated agricultural antibiotic use undermines long-term medical effectiveness of standard treatments',
          'Managing resistance requires looking beyond clinics alone to farm practices as well',
          'Directly bridges medical utility with agricultural overuse harm',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Overreach & Fragment Distractors',
        items: [
          'All antibiotics must be banned immediately from hospitals worldwide (Overkill & contradicts cure value)',
          'Resistance occurs only among poultry farms (Narrow "only" unsupported)',
          'Bacteria caused zero infections before modern farms (Historical fiction)',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sinf-cs-5',
    type: 'exam_trap',
    title: 'Trap: Picking Politically Virtuous Slogans Over Passage Proof',
    subtitle: 'CSAT Option Seductiveness Alert',
    content: {
      trapInsight: {
        trapName: 'Accepting Noble Civic Clichés Never Mentioned in the Paragraph',
        fallacyExplanation:
          'UPSC options like "Strict transparency eliminates every form of rural poverty" sound statesmanlike, yet fail if the passage only discussed soil micronutrients.',
        correctReasoning:
          'An inference must earn its keep strictly inside the passage’s conceptual bridge — noble civic slogans without textual hooks are always traps.',
        howToEvade:
          'Underline key nouns inside the chosen option and trace EVERY noun back to a concrete sentence in the paragraph.',
        speedRule: 'Great-sounding essay line != Valid passage inference.',
      },
    },
  },
  {
    id: 'sinf-cs-6',
    type: 'worked_example',
    title: 'Walkthrough: UPSC CSAT Multi-Sentence Bridge',
    subtitle: 'Linking Contrasts Cleanly',
    content: {
      exampleProblem: {
        statement:
          'Passage: "Micro-irrigation stretches scarce canal water across dry plots, yet smallholder farmers hesitate because high upfront pump costs exceed seasonal savings unless credit is affordable." Question: Which logical inference follows? (A) Micro-irrigation fails agronomy; (B) Financial credit constraints limit adoption even of water-saving technology; (C) Zero farmers use pumps.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify (A) against Sentence 1',
            explanation: '"Micro-irrigation stretches scarce canal water" directly contradicts failing agronomy -> Eliminate (A).',
          },
          {
            stepNumber: 2,
            title: 'Check (B) across Sentence 2 ("hesitate because... unless credit is affordable")',
            explanation: 'Explicitly bridges technical efficacy with upfront affordability / credit bottlenecks -> Option (B) follows cleanly; (C) exaggerates to zero.',
          },
        ],
        finalAnswer: 'Option (B): Financial credit constraints limit adoption even of water-saving technology.',
      },
    },
  },
  {
    id: 'sinf-cs-7',
    type: 'active_recall',
    title: 'Active Recall: Spot the Unforced Leap',
    subtitle: 'CSAT Multi-Factor Screening',
    content: {
      recallChallenge: {
        prompt: 'Screen which claim follows strictly from both clues combined:',
        question:
          'Passage: "City T widened sidewalks yet left illegally parked vans unmonitored; pedestrians continued walking on motor lanes." Inference I: Infrastructure design without enforcement may fail to change pedestrian behavior. Inference II: Pedestrians dislike smooth paved tiles.',
        answer: 'Only inference I follows.',
        explanation:
          'Widened sidewalks (design) + unmonitored illegal van parking (enforcement failure) + lane walking directly synthesizes I; tile preference is unfounded (II).',
      },
    },
  },
  {
    id: 'sinf-cs-8',
    type: 'concept_summary',
    title: 'Subtopic 5 Summary: CSAT & Mains Synthesis',
    subtitle: 'Bridge Clues, Stay Humble in Scope',
    content: {
      summaryData: {
        mainConcept: 'Multi-Premise Passage Synthesis',
        governingRule:
          'Join clues across contrastive connectors ("yet/however/unless"), prefer balanced necessity phrasing ("cannot alone suffice"), and reject ungrounded slogans or absolutes.',
        importantExample:
          'Useful tech + credit bottleneck infers financing gaps constrain adoption.',
        keyTakeaway:
          'Every concept inside a right CSAT answer traces cleanly to two or more linked clues.',
      },
    },
  },
];

const CSAT_SYNTHESIS_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sinf-cs-task-1',
    type: 'match',
    title: 'Match Passage Connectors to Inference Direction',
    instructions: 'Match each multi-sentence connector to what it usually signals.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"X cuts costs; YET adoption lags without training"', right: 'Non-price bottleneck limits adoption' },
        { id: 'm2', left: '"X works ONLY IF accompanied by Y"', right: 'X alone is insufficient without Y' },
        { id: 'm3', left: '"Rainfall dipped, WHILE reservoir inflow surged"', right: 'Alternate supply/upstream offset operated' },
        { id: 'm4', left: '"Despite law Z, violations doubled"', right: 'Formal rules without enforcement underperform' },
      ],
      explanation: 'Connectors telegraph exactly where the examiner built the logical synthesis.',
    },
  },
  {
    id: 'sinf-cs-task-2',
    type: 'ordering',
    title: 'Order UPSC CSAT Paragraph Solving Routine',
    instructions: 'Arrange the 4 steps for solving 5-line CSAT inference questions under time pressure.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Highlight contrast pivots ("but", "yet", "however", "unless") inside the passage', correctOrder: 1 },
        { id: 'o2', text: 'Summarize the central tension linking the premises in 8–10 plain words', correctOrder: 2 },
        { id: 'o3', text: 'Eliminate options stuffed with extreme words ("solely", "always", "never", "must ban")', correctOrder: 3 },
        { id: 'o4', text: 'Confirm every noun in the surviving choice connects strictly to text premises', correctOrder: 4 },
      ],
      explanation: 'Eliminating extreme and off-passage distractors makes CSAT synthesis consistently reliable.',
    },
  },
  {
    id: 'sinf-cs-task-3',
    type: 'conclusion_validation',
    title: 'Select Rational Joint Corollary',
    instructions: 'Passage: "Solar pumps lower diesel costs for irrigating farms, yet unchecked zero-marginal-cost pumping drains aquifers rapidly when power prices stay zero." Pick what follows.',
    data: {
      statementContext: 'Solar pumps cut farm diesel outlay, yet free unpriced daytime pumping speeds aquifer depletion.',
      conclusions: [
        'Clean irrigation subsidies require water-use safeguards or buyback pricing to prevent groundwater depletion.',
        'Farmers prefer burning toxic diesel inside kitchens.',
        'Aquifers refill instantly during winter.',
        'All agriculture should shift completely indoors immediately.',
      ],
      options: [
        { id: 'o1', text: 'Clean irrigation subsidies require water-use safeguards or buyback pricing to prevent groundwater depletion.', isCorrect: true },
        { id: 'o2', text: 'Farmers prefer burning toxic diesel inside kitchens.', isCorrect: false },
        { id: 'o3', text: 'Aquifers refill instantly during winter.', isCorrect: false },
        { id: 'o4', text: 'All agriculture should shift completely indoors immediately.', isCorrect: false },
      ],
      explanation: 'Bridges cheaper clean energy directly with the depletion externality without absurd extremes.',
    },
  },
  {
    id: 'sinf-cs-task-4',
    type: 'fill_missing',
    title: 'Spot Unfounded Noble Slogans',
    instructions: 'Complete the CSAT distractor elimination check.',
    data: {
      sentenceWithBlank:
        'An option stating an attractive general policy ideal whose key terms never appear in the ___ must always be rejected.',
      missingOptions: [
        { id: 'f1', text: 'given passage text', isCorrect: true },
        { id: 'f2', text: 'morning newspaper editorial', isCorrect: false },
        { id: 'f3', text: 'exam admit card', isCorrect: false },
        { id: 'f4', text: 'dictionary appendix', isCorrect: false },
      ],
      explanation: 'Closed-world discipline forbids importing textbook slogans unanchored to the passage.',
    },
  },
];

const CSAT_SYNTHESIS_PRACTICE: StatementInferenceSeedQuestion[] = [
  buildQuestion(
    'sip-q-01',
    'Multi-Premise Synthesis',
    'easy',
    'Passage: "City library membership became free online, tripling sign-ups; however, physical book circulation barely budged because digital sign-up holders still faced long queues at single pickup desks."\nWhich inference follows most logically?',
    [
      'Removing registration barriers alone fails to raise physical circulation while operational pickup bottlenecks persist.',
      'Online members cannot read printed books.',
      'Physical books cost zero rupees to print.',
      'Single pickup desks operate strictly on Sundays.',
    ],
    0,
    'Jointly links free sign-ups (barrier removal) + single-desk queues (operational bottleneck) explaining flat physical circulation cleanly.',
    ['statement-inference', 'sinf-csat-synthesis']
  ),
  buildQuestion(
    'sip-q-02',
    'Multi-Premise Synthesis',
    'easy',
    'Passage: "Cold-chain warehouses cut post-harvest tomato losses dramatically in Valley Z, yet smallholders still sold right after harvest because warehouses demanded minimum 5-tonne lots."\nWhich inference follows?',
    [
      'Minimum scale thresholds can exclude smallholders from post-harvest infrastructure benefits.',
      'Tomatoes grow faster inside steel containers.',
      'Valley Z grows zero fruit crops.',
      'Every farmer owns five-tonne trucks.',
    ],
    0,
    'Bridges warehouse efficacy with the 5-tonne minimum exclusion explaining smallholders’ continued distress sales.',
    ['statement-inference', 'sinf-csat-synthesis']
  ),
  buildQuestion(
    'sip-q-03',
    'Multi-Premise Synthesis',
    'easy',
    'Passage: "High-speed rail trims city-to-city transit below two hours, yet airlines still fill morning flights along the route whenever airport express shuttles run seamlessly from business districts."\nWhich inference follows?',
    [
      'Door-to-door business-district connectivity keeps air travel competitive even against fast inter-city rail.',
      'Airlines charge strictly lower fares than trains always.',
      'No passenger ever uses high-speed rail in the morning.',
      'Business districts lack any railway stations anywhere.',
    ],
    0,
    'Captures the synthesis of fast rail vs seamless airport-shuttle door-to-door convenience.',
    ['statement-inference', 'sinf-csat-synthesis']
  ),
  buildQuestion(
    'sip-q-04',
    'Multi-Premise Synthesis',
    'easy',
    'Passage: "Generic medicines carry identical active compounds as branded drugs at a fraction of the price, yet patients frequently buy expensive brands when doctors write trademarked names on slips."\nWhich inference follows?',
    [
      'Prescribing habits influence patient expenditure even when lower-cost equivalent substitutes exist.',
      'Branded drugs always cure illnesses three times faster.',
      'Patients actively prefer paying higher prices regardless of doctor slips.',
      'Generic compounds contain zero active medicine.',
    ],
    0,
    'Directly synthesizes price equivalence with physician trademark prescriptions driving consumer spend.',
    ['statement-inference', 'sinf-csat-synthesis']
  ),
  buildQuestion(
    'sip-q-05',
    'Multi-Premise Synthesis',
    'medium',
    'Passage: "Broadband cables reached 95% of village panchayat offices, yet rural households rarely accessed online telemedicine because last-mile home links remained unaffordable and clinic hours lacked trained nurses."\nInferences:\nI. Physical backbone cabling by itself does not guarantee rural e-service utilization without household affordability and local human staffing.\nII. Broadband cables reduce hospital construction expenditure by 95%.',
    OPT_INF_PAIR,
    0,
    'Links 95% village cabling with affordability and staffing constraints proving backbone infrastructure alone is insufficient (I follows); 95% cost cuts are unmentioned (II fails).',
    ['statement-inference', 'sinf-csat-synthesis']
  ),
  buildQuestion(
    'sip-q-06',
    'Multi-Premise Synthesis',
    'medium',
    'Passage: "Electric buses emit zero tailpipe fumes on city avenues, yet their lifecycle emissions climb sharply in grids still powered predominantly by old low-efficiency coal stations."\nInferences:\nI. Decarbonizing urban public transit requires cleaning power-generation grids alongside fleet electrification.\nII. Diesel buses emit cleaner air along busy avenues than electric buses.',
    OPT_INF_PAIR,
    0,
    'Bridges zero tailpipe exhaust with upstream coal-grid emissions directly supporting joint grid decarbonization (I follows); reverses tailpipe statement for diesel (II fails).',
    ['statement-inference', 'sinf-csat-synthesis']
  ),
  buildQuestion(
    'sip-q-07',
    'Multi-Premise Synthesis',
    'medium',
    'Passage: "Strictly banning sand mining along River K curbed riverbank erosion within two seasons, yet local masonry wages spiked because no legal crushed-stone quarry alternative was licensed nearby."\nWhich critical inference captures the whole passage?',
    [
      'Environmental bans without licensed material alternatives create localized construction-cost spillovers.',
      'Riverbank erosion enriches agricultural topsoil everywhere.',
      'Local masons refused to work due to seasonal monsoon holidays.',
      'Crushed stone never works in residential mortar.',
    ],
    0,
    'Connects erosion success directly to absent licensed substitutes causing local cost/wage spillovers.',
    ['statement-inference', 'sinf-csat-synthesis']
  ),
  buildQuestion(
    'sip-q-08',
    'Multi-Premise Synthesis',
    'medium',
    'Passage: "Expanding college seats rapidly raised gross enrollment across State S, yet graduate unemployment widened because engineering syllabi lagged real factory automation standards by over a decade."\nInferences:\nI. Quantitative expansion of higher education without curriculum modernization risks skill-mismatch unemployment.\nII. Every State S engineering graduate refuses private factory jobs.',
    OPT_INF_PAIR,
    0,
    'Synthesizes seat expansion + outdated syllabi -> graduate unemployment cleanly (I follows); accusing all graduates of refusal contradicts mismatch premise (II fails).',
    ['statement-inference', 'sinf-csat-synthesis']
  ),
  buildQuestion(
    'sip-q-09',
    'Multi-Premise Synthesis',
    'hard',
    'Passage: "Crop-insurance claims rose sharply in districts cultivating water-intensive paddy on sandy porous soils with minimal rainfall insurance differentials across crops."\nInferences:\nI. Uniform crop-insurance pricing regardless of local soil-crop water fit can weaken incentives for climate-appropriate cropping.\nII. Paddy yields grow zero grain inside irrigated clay deltas.',
    OPT_INF_PAIR,
    0,
    'Synthesizes sandy-soil mismatch + absent risk-differentiated premiums + rising payouts cleanly into moral-hazard/incentive insight (I follows); II is false/off-topic.',
    ['statement-inference', 'sinf-csat-synthesis']
  ),
  buildQuestion(
    'sip-q-10',
    'Multi-Premise Synthesis',
    'hard',
    'Passage: "Automated credit-scoring algorithms process loan files faster and remove overt branch-level bias, yet training algorithms solely on historical default ledgers can perpetuate past exclusions of informal women entrepreneurs."\nInferences:\nI. Speed and removal of personal branch prejudice do not make historical-data algorithms automatically free from structural exclusion.\nII. Informal women entrepreneurs always default more frequently than large industrial corporations.',
    OPT_INF_PAIR,
    0,
    'Captures the paradox of faster/unbiased front-end vs historical-data structural exclusion (I follows); II invents a default comparison unstated in text.',
    ['statement-inference', 'sinf-csat-synthesis']
  ),
  buildQuestion(
    'sip-q-11',
    'Multi-Premise Synthesis',
    'hard',
    'Passage: "Coastal mangrove belts buffer cyclone storm surges cheaply, yet municipal budgets allocate 90% of flood grants to concrete seawalls that frequently erode nearby beaches."\nWhich rational corollary follows?',
    [
      'Public flood-protection spending can disproportionately favor grey concrete infrastructure even where ecological buffers offer cost-effective resilience without side erosion.',
      'Mangroves stop hurricanes completely across inland deserts.',
      'Concrete seawalls generate tidal electricity across all harbors.',
      'Municipal planners must abolish concrete everywhere forever.',
    ],
    0,
    'Faithfully synthesizes cheap mangrove buffering + 90% budget tilt toward concrete + beach-erosion side effects without extreme "must abolish forever" rhetoric.',
    ['statement-inference', 'sinf-csat-synthesis']
  ),
  buildQuestion(
    'sip-q-12',
    'Multi-Premise Synthesis',
    'hard',
    'Passage: "Transparent calorie labels on packaged drinks reduced sugary soda purchases among college buyers, whereas unlabelled street-corner refills surged nearly identically whenever prices stayed low."\nInferences:\nI. Labeling policies confined solely to packaged channels face substitution toward unlabelled low-price alternatives.\nII. Packaged soda manufacturers falsified their calorie charts.',
    OPT_INF_PAIR,
    0,
    'Direct joint inference connecting packaged-soda decline with unlabelled low-cost refill surge (I follows); chart falsification is unsupported (II fails).',
    ['statement-inference', 'sinf-csat-synthesis']
  ),
];

const CSAT_SYNTHESIS_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-sip-01',
    'UPSC CSAT',
    2023,
    'Passage: "Solar parks expand clean megawatts fast, yet transmission corridors lag years behind commissioning, forcing midday curtailment while evening coal imports continue."\nWhich logical inference follows?',
    [
      'Clean-energy expansion cannot displace thermal generation reliably unless grid transmission and storage capacity keep pace.',
      'Solar panels cease generating power entirely after noon globally.',
      'Coal plants operate at zero variable cost nationwide.',
      'Every transmission tower destroys clean-energy output.',
    ],
    0,
    'Directly joins fast solar commissioning + lagging transmission + midday curtailment/evening coal use cleanly.',
    ['statement-inference', 'sinf-csat-synthesis', 'pyq']
  ),
  buildPYQ(
    'pyq-sip-02',
    'UPSC CSAT',
    2022,
    'Passage: "Wetlands absorb monsoon floodwaters naturally, yet rapid real-estate filling pushes stormwater into low-lying basements even during moderate rain events."\nInferences:\nI. Urban flood vulnerability worsens when natural stormwater sinks are paved over.\nII. Building basements violates hydrological laws universally.',
    OPT_INF_PAIR,
    0,
    'Links wetland flood absorption with urban filling causing moderate-rain basement floods (I follows); universal prohibition on basements is overstated (II).',
    ['statement-inference', 'sinf-csat-synthesis', 'pyq']
  ),
  buildPYQ(
    'pyq-sip-03',
    'SBI PO Mains',
    2023,
    'Passage: "Instant microloan apps improved credit access for gig workers lacking payslips, yet opaque compounding penalties trapped many first-time borrowers into multi-app debt spirals."\nInferences:\nI. Rapid financial inclusion without transparent pricing and borrower safeguards can generate acute debt distress.\nII. Gig workers earn zero income outside loan apps.',
    OPT_INF_PAIR,
    0,
    'Bridges positive gig-worker access directly with opaque compounding fees triggering debt spirals (I follows); II is absurd.',
    ['statement-inference', 'sinf-csat-synthesis', 'pyq']
  ),
  buildPYQ(
    'pyq-sip-04',
    'IBPS PO Mains',
    2023,
    'Passage: "Digitized land records cut title-dispute court filings sharply in Districts L and N, though incomplete mutation updates after oral family partitions still leave border ambiguities."\nInferences:\nI. Record digitization works best when paired with timely updates reflecting real-world ownership changes.\nII. Zero court disputes remain anywhere inside Districts L and N.',
    OPT_INF_PAIR,
    0,
    'Jointly links digitization success with lingering oral-partition update gaps (I follows); "sharply cut" never proves zero disputes remain (II fails).',
    ['statement-inference', 'sinf-csat-synthesis', 'pyq']
  ),
];

// ─── Subtopic Bundle Registry ─────────────────────────────────────────────────

export interface StatementInferenceSubtopicBundle {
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
  practiceQuestions: StatementInferenceSeedQuestion[];
  pyqs: PYQItem[];
  tagSlugs: string[];
}

export const STATEMENT_INFERENCE_SUBTOPIC_BUNDLES: Record<
  StatementInferenceSubtopicKey,
  StatementInferenceSubtopicBundle
> = {
  inference_vs_conclusion_and_fact_grounding: {
    nodeId: SINF_NS_UUIDS.inference_vs_conclusion_and_fact_grounding.nodeId,
    slug: 'inference_vs_conclusion_and_fact_grounding',
    title: 'Direct vs Hidden Inference & Fact Grounding',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Inference/inference_vs_conclusion_and_fact_grounding',
    serialNumber: '01.02.07.01',
    lessonId: SINF_NS_UUIDS.inference_vs_conclusion_and_fact_grounding.lessonId,
    topicId: SINF_NS_UUIDS.inference_vs_conclusion_and_fact_grounding.topicId,
    summary:
      'Closed-world deduction, counterexample testing, and isolating inferences from assumptions or actions.',
    sequences: FACT_GROUNDING_SEQUENCES,
    tasks: FACT_GROUNDING_TASKS,
    practiceQuestions: FACT_GROUNDING_PRACTICE,
    pyqs: FACT_GROUNDING_PYQS,
    tagSlugs: ['statement-inference', 'sinf-fact-grounding', 'statement-inference-format'],
  },
  probable_truth_definitely_true_and_false_scales: {
    nodeId: SINF_NS_UUIDS.probable_truth_definitely_true_and_false_scales.nodeId,
    slug: 'probable_truth_definitely_true_and_false_scales',
    title: 'Four-Way Truth Scales (Definitely True / False / Probably)',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Inference/probable_truth_definitely_true_and_false_scales',
    serialNumber: '01.02.07.02',
    lessonId: SINF_NS_UUIDS.probable_truth_definitely_true_and_false_scales.lessonId,
    topicId: SINF_NS_UUIDS.probable_truth_definitely_true_and_false_scales.topicId,
    summary:
      'Banking PO Mains grading across Definitely True, Probably True, Data Inadequate, and Definitely False.',
    sequences: TRUTH_SCALE_SEQUENCES,
    tasks: TRUTH_SCALE_TASKS,
    practiceQuestions: TRUTH_SCALE_PRACTICE,
    pyqs: TRUTH_SCALE_PYQS,
    tagSlugs: ['statement-inference', 'sinf-truth-scale', 'statement-inference-format'],
  },
  quantitative_ratio_and_trend_inferences: {
    nodeId: SINF_NS_UUIDS.quantitative_ratio_and_trend_inferences.nodeId,
    slug: 'quantitative_ratio_and_trend_inferences',
    title: 'Quantitative Percentages, Trends & Rate Inferences',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Inference/quantitative_ratio_and_trend_inferences',
    serialNumber: '01.02.07.03',
    lessonId: SINF_NS_UUIDS.quantitative_ratio_and_trend_inferences.lessonId,
    topicId: SINF_NS_UUIDS.quantitative_ratio_and_trend_inferences.topicId,
    summary:
      'Policing missing denominators, ratio shrinkage, base-rate neglect, and mean vs distribution traps.',
    sequences: QUANT_TRENDS_SEQUENCES,
    tasks: QUANT_TRENDS_TASKS,
    practiceQuestions: QUANT_TRENDS_PRACTICE,
    pyqs: QUANT_TRENDS_PYQS,
    tagSlugs: ['statement-inference', 'sinf-quant-trends', 'statement-inference-format'],
  },
  conditional_scope_and_overgeneralization_traps: {
    nodeId: SINF_NS_UUIDS.conditional_scope_and_overgeneralization_traps.nodeId,
    slug: 'conditional_scope_and_overgeneralization_traps',
    title: 'Scope Quantifiers, Conditionals & Over-Generalization Traps',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Inference/conditional_scope_and_overgeneralization_traps',
    serialNumber: '01.02.07.04',
    lessonId: SINF_NS_UUIDS.conditional_scope_and_overgeneralization_traps.lessonId,
    topicId: SINF_NS_UUIDS.conditional_scope_and_overgeneralization_traps.topicId,
    summary:
      '"If" vs "Only if", "Unless" contrapositives, downward quantifier bounds, and banning upward leaps.',
    sequences: SCOPE_TRAPS_SEQUENCES,
    tasks: SCOPE_TRAPS_TASKS,
    practiceQuestions: SCOPE_TRAPS_PRACTICE,
    pyqs: SCOPE_TRAPS_PYQS,
    tagSlugs: ['statement-inference', 'sinf-scope-traps', 'statement-inference-format'],
  },
  multi_premise_policy_and_csat_inference: {
    nodeId: SINF_NS_UUIDS.multi_premise_policy_and_csat_inference.nodeId,
    slug: 'multi_premise_policy_and_csat_inference',
    title: 'Multi-Statement Synthesis & CSAT Analytical Inference',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Inference/multi_premise_policy_and_csat_inference',
    serialNumber: '01.02.07.05',
    lessonId: SINF_NS_UUIDS.multi_premise_policy_and_csat_inference.lessonId,
    topicId: SINF_NS_UUIDS.multi_premise_policy_and_csat_inference.topicId,
    summary:
      'Connecting multi-clause trade-offs, contrastive bottlenecks, and scope-safe UPSC CSAT / Banking Mains corollaries.',
    sequences: CSAT_SYNTHESIS_SEQUENCES,
    tasks: CSAT_SYNTHESIS_TASKS,
    practiceQuestions: CSAT_SYNTHESIS_PRACTICE,
    pyqs: CSAT_SYNTHESIS_PYQS,
    tagSlugs: ['statement-inference', 'sinf-csat-synthesis', 'statement-inference-format'],
  },
};

export const ALL_STATEMENT_INFERENCE_PRACTICE_QUESTIONS: StatementInferenceSeedQuestion[] =
  Object.values(STATEMENT_INFERENCE_SUBTOPIC_BUNDLES).flatMap((b) => b.practiceQuestions);

export const ALL_STATEMENT_INFERENCE_PYQS: PYQItem[] = Object.values(
  STATEMENT_INFERENCE_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveStatementInferenceSubtopicKey(
  titleOrPath: string
): StatementInferenceSubtopicKey | null {
  const s = titleOrPath.toLowerCase();
  if (
    s.includes('04_critical_reasoning') ||
    s.includes('03_reading_comprehension') ||
    s.includes('statistical_inference') ||
    s.includes('statement_conclusion')
  ) {
    return null;
  }
  if (
    s.includes('inference_vs_conclusion_and_fact_grounding') ||
    s.includes('direct vs hidden inference & fact grounding')
  ) {
    return 'inference_vs_conclusion_and_fact_grounding';
  }
  if (
    s.includes('probable_truth_definitely_true_and_false_scales') ||
    s.includes('four-way truth scales')
  ) {
    return 'probable_truth_definitely_true_and_false_scales';
  }
  if (
    s.includes('quantitative_ratio_and_trend_inferences') ||
    s.includes('quantitative percentages, trends & rate inferences')
  ) {
    return 'quantitative_ratio_and_trend_inferences';
  }
  if (
    s.includes('conditional_scope_and_overgeneralization_traps') ||
    s.includes('scope quantifiers, conditionals & over-generalization traps')
  ) {
    return 'conditional_scope_and_overgeneralization_traps';
  }
  if (
    s.includes('multi_premise_policy_and_csat_inference') ||
    s.includes('multi-statement synthesis & csat analytical inference')
  ) {
    return 'multi_premise_policy_and_csat_inference';
  }
  return null;
}

export function getStatementInferenceQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  explanation: string | null;
  correctOptionId: string;
} | null {
  const practice = ALL_STATEMENT_INFERENCE_PRACTICE_QUESTIONS.find((q) => q.id === questionId);
  if (practice) {
    return {
      isCorrect: practice.correct_option_id === selectedOptionId,
      explanation: practice.explanation,
      correctOptionId: practice.correct_option_id,
    };
  }
  const pyq = ALL_STATEMENT_INFERENCE_PYQS.find((q) => q.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: pyq.correct_option_id === selectedOptionId,
      explanation: pyq.explanation ?? null,
      correctOptionId: pyq.correct_option_id,
    };
  }
  return null;
}
