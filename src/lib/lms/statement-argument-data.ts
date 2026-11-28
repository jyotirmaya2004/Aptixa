import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface StatementArgumentSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type StatementArgumentSubtopicKey =
  | 'strong_vs_weak_argument_fundamentals'
  | 'scientific_economic_and_policy_arguments'
  | 'ambiguous_superlative_and_bandwagon_fallacies'
  | 'presupposed_conditional_and_ambiguity_checks'
  | 'multi_issue_critical_and_mains_debate';

const SARG_NS_UUIDS = {
  strong_vs_weak_argument_fundamentals: {
    nodeId: 'a2000666-1111-4111-8111-111111111101',
    lessonId: 'a2000666-1111-4111-8111-222222222101',
    topicId: 'a2000666-1111-4111-8111-333333333101',
  },
  scientific_economic_and_policy_arguments: {
    nodeId: 'a2000666-1111-4111-8111-111111111102',
    lessonId: 'a2000666-1111-4111-8111-222222222102',
    topicId: 'a2000666-1111-4111-8111-333333333102',
  },
  ambiguous_superlative_and_bandwagon_fallacies: {
    nodeId: 'a2000666-1111-4111-8111-111111111103',
    lessonId: 'a2000666-1111-4111-8111-222222222103',
    topicId: 'a2000666-1111-4111-8111-333333333103',
  },
  presupposed_conditional_and_ambiguity_checks: {
    nodeId: 'a2000666-1111-4111-8111-111111111104',
    lessonId: 'a2000666-1111-4111-8111-222222222104',
    topicId: 'a2000666-1111-4111-8111-333333333104',
  },
  multi_issue_critical_and_mains_debate: {
    nodeId: 'a2000666-1111-4111-8111-111111111105',
    lessonId: 'a2000666-1111-4111-8111-222222222105',
    topicId: 'a2000666-1111-4111-8111-333333333105',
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
): StatementArgumentSeedQuestion {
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

const OPT_STRONG: [string, string, string, string] = [
  'Only argument I is strong',
  'Only argument II is strong',
  'Both arguments I and II are strong',
  'Neither argument I nor II is strong',
];

// ─── Chapter Overview Slides & Tasks (Statement & Argument) ───────────────────

export const STATEMENT_ARGUMENT_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'sarg-ch-1',
    type: 'concept_hook',
    title: 'Evaluating Strong vs Weak Policy Arguments',
    subtitle: 'Substance, Relevance & Pragmatic Trade-Offs',
    content: {
      heroStatement:
        'A Strong argument never wins just because you personally agree with "Yes" or "No": an argument is Strong whenever it directly engages the proposal using established logic, feasibility, or realistic consequences.',
      explanation:
        'Because real policy choices carry real trade-offs, BOTH Argument I (Yes) and Argument II (No) can simultaneously be Strong — or BOTH can be Weak when filled with slogans.',
    },
  },
  {
    id: 'sarg-ch-2',
    type: 'relationship_viz',
    title: 'Four Pillars of Strong vs Weak Arguments',
    subtitle: 'Competitive Scoring Standard',
    content: {
      heroStatement:
        'Explore the four structural tests separating rigorous arguments from superficial fallacies.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'All Statement-Argument Evaluation Cases',
        cases: [
          {
            id: 'sarg-case-1',
            label: '1. Direct & Substantive (Strong)',
            badge: 'Zero Fluff',
            rule: 'Addresses the central mechanism directly using practical impact, fiscal feasibility, public safety, or constitutional equity.',
            example: '"Should plastic bags be taxed?" -> "Yes, pricing bags cuts litter volume while sparing consumers willing to carry reusable totes."',
            color: 'navy',
          },
          {
            id: 'sarg-case-2',
            label: '2. Circular Assertion (Weak)',
            badge: 'Restates Prompt',
            rule: 'Merely says "Yes, because it is necessary/good" or repeats the question without presenting a genuine supporting reason.',
            example: '"Should night freight be restricted?" -> "No, night freight must not be banned because banning it is bad."',
            color: 'blue',
          },
          {
            id: 'sarg-case-3',
            label: '3. Bandwagon & Imitation (Weak)',
            badge: 'Blind Copying',
            rule: 'Urging policy X merely because another nation or rival does it ignores institutional context, demographics, and cost parity.',
            example: '"Yes, because Switzerland abolished coin notes too" lacks contextual proof.',
            color: 'emerald',
          },
          {
            id: 'sarg-case-4',
            label: '4. Ambiguity & Extreme Leap (Weak)',
            badge: 'Only / Chaos Trap',
            rule: 'Claims claiming "This is the ONLY solution globally" or "All businesses will perish immediately" fail proportionality.',
            example: '"No, curbing late-night loudspeakers will destroy the entire national economy."',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sarg-ch-3',
    type: 'formula_rule',
    title: 'Three-Criterion Strong Argument Test',
    subtitle: 'Apply Before Picking Strong vs Weak',
    content: {
      heroStatement: 'Strong Argument = Directly Relevant + Factually Plausible + Substantively Proportioned',
      governingFormula: 'Disqualify If: Circular OR Ambiguous OR BlindImitation OR ExtremeExaggeration',
      formulaVariables: [
        { symbol: 'Directness', meaning: 'Directly supports or opposes the exact action in the question stem.' },
        { symbol: 'Evidence', meaning: 'Rests on logical cost-benefit, rights, safety, or administrative reality.' },
        { symbol: 'Independence', meaning: 'Check I and II independently — Yes + No can BOTH be strong!' },
      ],
      whenToUse: 'Apply consistently across SSC, IBPS PO, SBI PO, RRB, and State PSC debate prompts.',
      whenNotToUse: 'Never pick a conclusion just because its Yes/No stance matches your personal ideology.',
    },
  },
  {
    id: 'sarg-ch-4',
    type: 'comparison',
    title: 'Balanced Trade-Off vs Shallow Rhetoric',
    subtitle: 'How Two Opposing Arguments Can Both Be Strong',
    content: {
      heroStatement: 'Question: "Should urban petrol surcharges double to fund commuter rail?"',
      comparisonLeft: {
        title: 'Two Strong Opposing Arguments',
        items: [
          'Yes — discourages solo car trips and creates dedicated revenue for mass transit',
          'No — burdens lower-income suburban riders in areas still lacking rail connectivity',
          'Both state concrete, realistic policy impacts cleanly',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Weak Rhetorical Look-Alikes',
        items: [
          'Yes — rich drivers deserve harsh punishment regardless of rail funding',
          'No — Country X cut fuel taxes last year so petrol must stay cheap everywhere',
          'Emotional spite and blind foreign imitation fail logical rigor',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sarg-ch-5',
    type: 'exam_trap',
    title: 'Three Classic Statement–Argument Mistakes',
    subtitle: 'Why Candidates Score Lower Than Expected',
    content: {
      trapInsight: {
        trapName: 'Rejecting Counter-Arguments Simply Because They Disagree With Your Preferred Side',
        fallacyExplanation:
          'When facing two arguments (I: Yes + reasoned benefit; II: No + reasoned cost), candidates mark only their favorite side Strong instead of Both Strong — or accept "Yes, because foreign nations do it" because the policy itself sounds modern.',
        correctReasoning:
          'Judge ARGUMENT QUALITY independently of whether you like the policy conclusion: weak reasons ruin good causes, while real trade-offs make opposing objections Strong.',
        howToEvade:
          'Cover the "Yes/No" label mentally and ask: "Does this reason actually prove a concrete real-world stake directly relevant to the proposal?"',
        speedRule: 'Bad reason for a good policy = Weak; Sound trade-off against a good policy = Strong.',
      },
    },
  },
  {
    id: 'sarg-ch-6',
    type: 'worked_example',
    title: 'Walkthrough: SSC / Banking Debate Question',
    subtitle: 'Evaluating Yes vs No Trade-Offs',
    content: {
      exampleProblem: {
        statement:
          'Question: "Should school homework be completely abolished up to Class V?" Arguments: I. Yes, removing compulsory written homework reduces undue academic stress and preserves play/creativity time for young children. II. No, eliminating all take-home practice entirely may limit reinforcement of basic numeracy and reading habits.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluate Argument I independently',
            explanation: 'Citing reduced early-childhood stress and play/creativity space gives a concrete developmental reason -> I is strong.',
          },
          {
            stepNumber: 2,
            title: 'Evaluate Argument II independently',
            explanation: 'Highlighting lost reinforcement of foundational numeracy/reading habits raises a balanced pedagogical concern -> II is strong.',
          },
        ],
        finalAnswer: 'Both arguments I and II are strong.',
      },
    },
  },
  {
    id: 'sarg-ch-7',
    type: 'active_recall',
    title: 'Active Recall: Bandwagon vs Real Impact',
    subtitle: 'Instant Quality Check',
    content: {
      recallChallenge: {
        prompt: 'Judge Argument I and Argument II cleanly:',
        question:
          'Question: "Should four-day workweeks replace five-day schedules across public hospitals?" Argument I: Yes, two Scandinavian tech firms tried four-day weeks last summer. Argument II: No, trimming clinical hours per week without extra staffing would lengthen emergency and outpatient queues.',
        answer: 'Only argument II is strong.',
        explanation:
          'Private Scandinavian tech trials cannot generalize blindly to public hospitals (Bandwagon, I weak), whereas clinical staffing and outpatient queue impacts address hospital constraints directly (II strong).',
      },
    },
  },
  {
    id: 'sarg-ch-8',
    type: 'concept_summary',
    title: 'Statement & Argument Mastery Blueprint',
    subtitle: 'Objective Evaluation Standard',
    content: {
      summaryData: {
        mainConcept: 'Rigorous Evaluation of Policy Arguments',
        governingRule:
          'Strong arguments are direct, evidence-based, and proportional; Weak arguments rely on circular phrasing, blind imitation, ambiguity, or apocalyptic extremes.',
        importantExample:
          'A valid fiscal cost objection ("No — stretches hospital budgets") is Strong even if a reform also has Strong supporters ("Yes — speeds triage").',
        keyTakeaway:
          'Never mark an argument Weak solely because its opponent is Strong.',
      },
    },
  },
];

export const STATEMENT_ARGUMENT_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sarg-ch-task-1',
    type: 'match',
    title: 'Classify Argument Pattern as Strong or Weak',
    instructions: 'Pair each debate pattern with its standard competitive-exam verdict.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"Yes, because Norway banned them too"', right: 'Weak (Bandwagon imitation without parity)' },
        { id: 'm2', left: '"No, lacks cold-chain funding to implement"', right: 'Strong (Practical feasibility bottleneck)' },
        { id: 'm3', left: '"Yes, because delaying is bad and silly"', right: 'Weak (Circular non-reasoned slogan)' },
        { id: 'm4', left: '"Yes, directly reduces particulate exhaust"', right: 'Strong (Established direct benefit)' },
      ],
      explanation: 'Evaluating the supporting mechanism rather than emotional phrasing resolves every question rapidly.',
    },
  },
  {
    id: 'sarg-ch-task-2',
    type: 'ordering',
    title: 'Order Safe Statement–Argument Check',
    instructions: 'Arrange the optimal 4-step procedure to judge Argument I and Argument II.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Pinpoint the exact policy or action proposed in the question stem', correctOrder: 1 },
        { id: 'o2', text: 'Screen Argument I for circular wording, blind imitation, or extreme claims', correctOrder: 2 },
        { id: 'o3', text: 'Verify whether Argument I states a concrete, proportional real-world stake', correctOrder: 3 },
        { id: 'o4', text: 'Repeat independently for Argument II (allowing Both Strong when valid trade-offs hold)', correctOrder: 4 },
      ],
      explanation: 'Evaluating each argument strictly on its own logical merit prevents false either-side bias.',
    },
  },
  {
    id: 'sarg-ch-task-3',
    type: 'conclusion_validation',
    title: 'Spot Substantive Counter-Argument',
    instructions: 'Given: "Should all subsidized regional rail routes be handed over entirely to profit-only private firms?" Choose Strong No.',
    data: {
      statementContext: 'Proposal: Privatize all subsidized regional rail routes on profit-only terms.',
      conclusions: [
        'No, remote low-ridership routes serving rural commuters risk service cuts under pure profit mandates.',
        'No, because trains are painted blue.',
        'No, because nobody anywhere ever rode a profitable train.',
        'No, every foreign nation hates trains.',
      ],
      options: [
        { id: 'o1', text: 'No, remote low-ridership routes serving rural commuters risk service cuts under pure profit mandates.', isCorrect: true },
        { id: 'o2', text: 'No, because trains are painted blue.', isCorrect: false },
        { id: 'o3', text: 'No, because nobody anywhere ever rode a profitable train.', isCorrect: false },
        { id: 'o4', text: 'No, every foreign nation hates trains.', isCorrect: false },
      ],
      explanation: 'Highlighting risk to socially essential low-ridership rural connectivity is a grounded economic trade-off.',
    },
  },
  {
    id: 'sarg-ch-task-4',
    type: 'fill_missing',
    title: 'Identify Why Imitation Fails',
    instructions: 'Complete the logical rule explaining why "Because Country X did it" fails.',
    data: {
      sentenceWithBlank:
        'Citing another country’s policy blindly without examining ___ makes an argument Weak.',
      missingOptions: [
        { id: 'f1', text: 'whether domestic institutional, economic, or social conditions match', isCorrect: true },
        { id: 'f2', text: 'the national flag colors of that foreign country', isCorrect: false },
        { id: 'f3', text: 'alphabetical distance between capital names', isCorrect: false },
        { id: 'f4', text: 'whether citizens like foreign cuisine', isCorrect: false },
      ],
      explanation: 'Transferring policies across countries requires proving comparable capacity and context.',
    },
  },
];

// ─── Subtopic 1: Strong vs Weak Fundamentals (Directness & Pragmatism) ────────

const FUNDAMENTALS_SEQUENCES: VisualSequence[] = [
  {
    id: 'sarg-fn-1',
    type: 'concept_hook',
    title: 'Direct Relevance vs Empty Rhetoric',
    subtitle: 'What Turns a Claim Into a Strong Argument',
    content: {
      heroStatement:
        'Every debate prompt raises a specific decision question ("Should X happen?"). A Strong argument explains WHY with a direct, verifiable consequence — never an empty label.',
      explanation:
        'Separating concrete reasoning ("cuts commute time", "strains budgets") from empty assertions ("essential for glory", "harmful overall") solves foundational debate questions cleanly.',
    },
  },
  {
    id: 'sarg-fn-2',
    type: 'relationship_viz',
    title: 'Four Core Directness Diagnostics',
    subtitle: 'Testing Argument Relevance & Substance',
    content: {
      heroStatement: 'Inspect the four core properties of direct vs weak arguments.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Directness & Pragmatism Cases',
        cases: [
          {
            id: 'fn-direct',
            label: '1. Direct Mechanism Link',
            badge: 'Strong Criterion',
            rule: 'Traces a real cause-and-effect bridge from the proposed policy straight to a tangible outcome.',
            example: '"Yes, mandatory fire drills familiarize office staff with emergency exits before actual crises."',
            color: 'navy',
          },
          {
            id: 'fn-circular',
            label: '2. Tautology / Circular Fluff',
            badge: 'Weak Trap',
            rule: 'Repeats the stem with adjectives ("Yes, because it is mandatory / very helpful") without giving any supporting mechanism.',
            example: '"Yes, banning plastic is needed because plastic needs to be banned right away."',
            color: 'blue',
          },
          {
            id: 'fn-unrelated',
            label: '3. Off-Topic Tangential Claim',
            badge: 'Weak Trap',
            rule: 'Discusses an unrelated problem that stays unaffected by adopting or rejecting the proposal.',
            example: 'Debating digital library cards by arguing "Yes, cafeteria tea is priced too high."',
            color: 'emerald',
          },
          {
            id: 'fn-practical',
            label: '4. Practical Implementation Test',
            badge: 'Strong Check',
            rule: 'Feasible administrative hurdles ("lacks verified ground infrastructure right now") represent Strong objections; trivial complaints do not.',
            example: '"No, rural centers currently lack steady electricity for biometric terminals."',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sarg-fn-3',
    type: 'formula_rule',
    title: 'The "Because-Test" for Direct Substance',
    subtitle: 'Does the Clause After "Because" Add Real Evidence?',
    content: {
      heroStatement: 'Strong = Claim + Genuine Causal Fact.  Weak = Claim + Adjectives / Off-Topic Drift.',
      governingFormula: 'Cover "Yes/No" -> Evaluate Remainder Alone Against Policy Impact',
      formulaVariables: [
        { symbol: 'Mechanism', meaning: 'Does the statement explain HOW X causes Y?' },
        { symbol: 'Tangential', meaning: 'Does rejecting X leave concern Y unchanged? -> Weak!' },
        { symbol: 'Circular', meaning: 'Does the reason simply restate "X is good/bad"? -> Weak!' },
      ],
      whenToUse: 'Run immediately on one-line YES/NO arguments in SSC CGL/CHSL and Banking Prelims.',
      whenNotToUse: 'Do not demand long statistical citations in 1-line statements — well-established causal facts suffice.',
    },
  },
  {
    id: 'sarg-fn-4',
    type: 'comparison',
    title: 'Real Consequence vs Empty Slogan',
    subtitle: 'Side-by-Side Comparison',
    content: {
      heroStatement: 'Question: "Should helmet use be compulsory for pillion riders on highways?"',
      comparisonLeft: {
        title: 'Substantive Arguments (Strong)',
        items: [
          'Yes — pillion riders face high head-injury trauma during highway falls',
          'Reaches a proven safety benefit directly tied to helmet mandate',
          'Zero circular repetition or unrelated side chatter',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Hollow / Off-Topic Slogans (Weak)',
        items: [
          'No — two-wheelers look less stylish with two helmets',
          'Yes — highways exist solely for trucks anyway',
          'Trivial or false claims lacking substantive weight',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sarg-fn-5',
    type: 'exam_trap',
    title: 'Mistaking Trivial Aesthetic Objections for Strong Arguments',
    subtitle: 'Weighing Substance Fairly',
    content: {
      trapInsight: {
        trapName: 'Accepting Trivial Conveniences Against Serious Safety or Governance Goals',
        fallacyExplanation:
          'When debating seat belts, fire escapes, or food safety inspections, prompts include frivolous objections like "No — extra rules feel irritating" or "Yes — posters look colorful". Minor irritation against major life safety fails proportionality.',
        correctReasoning:
          'A Strong counter-argument must raise a substantive cost (financial infeasibility, rights infringement, operational breakdown), not trivial annoyance.',
        howToEvade:
          'Ask: "Does this objection carry serious economic, ethical, or operational weight against the proposal?"',
        speedRule: 'Minor inconvenience never defeats critical public safety or legal fairness as a Strong argument.',
      },
    },
  },
  {
    id: 'sarg-fn-6',
    type: 'worked_example',
    title: 'Walkthrough: Office Ethics & Attendance Debate',
    subtitle: 'Filtering Circular & Practical Claims',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Should technical colleges make 6-month industry internships mandatory before graduation?" Arguments: I. Yes, structured industry exposure bridges classroom theory with workplace practices for graduates. II. No, making education useful before jobs is never needed.',
        steps: [
          {
            stepNumber: 1,
            title: 'Analyze Argument I',
            explanation: 'Connecting internships directly to bridging theory and workplace readiness is realistic, substantive, and directly answers why -> Strong.',
          },
          {
            stepNumber: 2,
            title: 'Analyze Argument II',
            explanation: 'Dismissing practical preparation completely ("never needed") is vague, arbitrary, and unsupported -> Weak.',
          },
        ],
        finalAnswer: 'Only argument I is strong.',
      },
    },
  },
  {
    id: 'sarg-fn-7',
    type: 'active_recall',
    title: 'Active Recall: Pragmatic Feasibility Check',
    subtitle: 'Judge Direct Weight Quickly',
    content: {
      recallChallenge: {
        prompt: 'Evaluate Argument I and II cleanly:',
        question:
          'Statement: "Should single-use foam cups be phased out across railway station stalls?" Argument I: Yes, replacing non-degradable foam curbs station waste and drainage clogging. Argument II: No, foam cups are white in color.',
        answer: 'Only argument I is strong.',
        explanation:
          'Curbing non-biodegradable litter and clogged drains cites concrete environmental utility (I strong); cup color is completely trivial/irrelevant (II weak).',
      },
    },
  },
  {
    id: 'sarg-fn-8',
    type: 'concept_summary',
    title: 'Summary: Directness & Substance Standards',
    subtitle: 'Foundational Discipline',
    content: {
      summaryData: {
        mainConcept: 'Direct Mechanism, Feasibility & Relevance',
        governingRule:
          'Strong arguments provide concrete, proportional mechanisms directly supporting or challenging the proposal.',
        importantExample:
          'Citing rural internet limits against mandatory all-online banking is Strong; citing font colors is Weak.',
        keyTakeaway:
          'Filter out tautologies, trivial tastes, and unrelated complaints immediately.',
      },
    },
  },
];

const FUNDAMENTALS_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sarg-fn-task-1',
    type: 'conclusion_validation',
    title: 'Select Truly Strong Justification',
    instructions: 'For "Should city hospitals open evening outpatient clinics till 9 PM?", choose the strongest Yes argument.',
    data: {
      statementContext: 'Proposal: Open evening outpatient clinics till 9 PM.',
      conclusions: [
        'Yes, salaried workers can consult doctors after office hours without losing daily wages.',
        'Yes, because evening lights look bright in hospital lobbies.',
        'Yes, because doctors need zero sleep anywhere.',
        'Yes, because neighboring schools start at 8 AM.',
      ],
      options: [
        { id: 'o1', text: 'Yes, salaried workers can consult doctors after office hours without losing daily wages.', isCorrect: true },
        { id: 'o2', text: 'Yes, because evening lights look bright in hospital lobbies.', isCorrect: false },
        { id: 'o3', text: 'Yes, because doctors need zero sleep anywhere.', isCorrect: false },
        { id: 'o4', text: 'Yes, because neighboring schools start at 8 AM.', isCorrect: false },
      ],
      explanation: 'Enabling working patients to visit clinics without sacrificing wages states a concrete social benefit.',
    },
  },
  {
    id: 'sarg-fn-task-2',
    type: 'fill_missing',
    title: 'Diagnose Tautological Weakness',
    instructions: 'Identify why "No, because keeping Saturday classes is bad" fails.',
    data: {
      sentenceWithBlank: 'Calling a policy "bad" without offering external evidence fails because it is ___ .',
      missingOptions: [
        { id: 'f1', text: 'a circular assertion lacking a substantive reason', isCorrect: true },
        { id: 'f2', text: 'supported by detailed student survey data', isCorrect: false },
        { id: 'f3', text: 'derived from valid financial feasibility analysis', isCorrect: false },
        { id: 'f4', text: 'a strong constitutional counter-claim', isCorrect: false },
      ],
      explanation: 'Circular phrasing repeats disapproval without explaining why.',
    },
  },
  {
    id: 'sarg-fn-task-3',
    type: 'conclusion_validation',
    title: 'Spot Both-Strong Balance',
    instructions: 'Identify why BOTH I (Yes) and II (No) are strong on mandatory open-book college exams:',
    data: {
      statementContext: 'I: Encourages application over rote memory. II: Risks unprepared students wasting time hunting answers.',
      conclusions: [
        'Both address direct, plausible pedagogical mechanisms tied to open-book testing.',
        'Argument I cancels Argument II completely.',
        'Neither touches education or testing.',
        'Both copy another university blindly.',
      ],
      options: [
        { id: 'o1', text: 'Both address direct, plausible pedagogical mechanisms tied to open-book testing.', isCorrect: true },
        { id: 'o2', text: 'Argument I cancels Argument II completely.', isCorrect: false },
        { id: 'o3', text: 'Neither touches education or testing.', isCorrect: false },
        { id: 'o4', text: 'Both copy another university blindly.', isCorrect: false },
      ],
      explanation: 'Real educational reforms carry valid benefits and real implementation risks concurrently.',
    },
  },
  {
    id: 'sarg-fn-task-4',
    type: 'match',
    title: 'Match Debate Flaw to Rejection Tag',
    instructions: 'Pair each weak claim with its exact defect category.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"Yes, it is high time we definitely did it"', right: 'Empty Slogan (Zero Evidence)' },
        { id: 'm2', left: '"No, uniforms clash with my favorite color"', right: 'Trivial Personal Preference' },
        { id: 'm3', left: '"Yes, because library books need dusting"', right: 'Tangential Off-Topic Drift' },
        { id: 'm4', left: '"No, nobody knows how to read anyway"', right: 'Extreme False Premise' },
      ],
      explanation: 'Naming weak argument defects sharpens instant elimination speed.',
    },
  },
];

const FUNDAMENTALS_PRACTICE: StatementArgumentSeedQuestion[] = [
  buildQuestion(
    'sag-q-01',
    'Strong vs Weak Fundamentals',
    'easy',
    'Statement: "Should solar water heaters be incentivized for new residential apartment complexes?"\nArguments:\nI. Yes, harnessing solar energy lowers peak household electricity demand.\nII. No, rooftops look nicer completely empty.',
    OPT_STRONG,
    0,
    'Electricity demand savings provides a clear energy rationale (I strong); empty-roof aesthetics is trivial (II weak).',
    ['statement-argument', 'sarg-fundamentals']
  ),
  buildQuestion(
    'sag-q-02',
    'Strong vs Weak Fundamentals',
    'easy',
    'Statement: "Should periodic eye screening be conducted in primary schools?"\nArguments:\nI. Yes, early detection of vision defects improves children’s classroom learning.\nII. No, optometrists are always absent from every town.',
    OPT_STRONG,
    0,
    'Early detection aiding classroom learning is direct and factual (I strong); claiming zero optometrists everywhere is false exaggeration (II weak).',
    ['statement-argument', 'sarg-fundamentals']
  ),
  buildQuestion(
    'sag-q-03',
    'Strong vs Weak Fundamentals',
    'easy',
    'Statement: "Should universities offer recorded lectures online alongside physical attendance?"\nArguments:\nI. Yes, recorded archives let sick or slow-paced learners revise complex topics flexibly.\nII. No, video cameras weigh more than chalk sticks.',
    OPT_STRONG,
    0,
    'Flexible revision access is a substantive academic benefit (I strong); equipment weight trivia is weak (II weak).',
    ['statement-argument', 'sarg-fundamentals']
  ),
  buildQuestion(
    'sag-q-04',
    'Strong vs Weak Fundamentals',
    'easy',
    'Statement: "Should fire exits in shopping malls undergo surprise quarterly safety audits?"\nArguments:\nI. Yes, surprise inspections help verify exits stay unlocked and unobstructed in emergencies.\nII. No, mall managers prefer focusing strictly on seasonal clothing discounts.',
    OPT_STRONG,
    0,
    'Ensuring clear emergency exits addresses real public safety (I strong); manager marketing preference cannot override life safety (II weak).',
    ['statement-argument', 'sarg-fundamentals']
  ),
  buildQuestion(
    'sag-q-05',
    'Strong vs Weak Fundamentals',
    'medium',
    'Statement: "Should all paper government forms be abolished immediately with zero offline counters?"\nArguments:\nI. Yes, digital submissions cut paper waste and accelerate database archiving.\nII. No, abolishing offline counters immediately risks excluding elderly or non-digital citizens without support.',
    OPT_STRONG,
    2,
    'I advances real administrative efficiency and waste savings; II raises a vital equity/access objection against IMMEDIATE total elimination. Both arguments are strong.',
    ['statement-argument', 'sarg-fundamentals']
  ),
  buildQuestion(
    'sag-q-06',
    'Strong vs Weak Fundamentals',
    'medium',
    'Statement: "Should speed governors limiting bus speeds to 60 km/h be enforced on mountain highways?"\nArguments:\nI. Yes, curbing overspeeding along steep hairpin bends cuts fatal accident risks.\nII. No, bus drivers enjoy fast thrilling drives.',
    OPT_STRONG,
    0,
    'Safety on steep bends is substantive (I strong); driver thrill-seeking fails public safety standards (II weak).',
    ['statement-argument', 'sarg-fundamentals']
  ),
  buildQuestion(
    'sag-q-07',
    'Strong vs Weak Fundamentals',
    'medium',
    'Statement: "Should public libraries replace late-return fines with reminder alerts only?"\nArguments:\nI. Yes, removing fines prevents penalizing low-income students who borrow essential textbooks.\nII. No, dropping financial disincentives may encourage prolonged hoarding of scarce popular books.',
    OPT_STRONG,
    2,
    'I champions low-income student inclusion; II flags real behavioral hoarding risks affecting shared inventory. Both are strong.',
    ['statement-argument', 'sarg-fundamentals']
  ),
  buildQuestion(
    'sag-q-08',
    'Strong vs Weak Fundamentals',
    'medium',
    'Statement: "Should heavy commercial trucks be barred from entering city arterial roads during school rush hours?"\nArguments:\nI. Yes, reducing heavy truck congestion between 7 AM and 9 AM improves road safety near schools.\nII. No, traffic rules are boring to memorize.',
    OPT_STRONG,
    0,
    'Road safety near school rush hours is strong (I); trivial complaints against traffic laws fail (II weak).',
    ['statement-argument', 'sarg-fundamentals']
  ),
  buildQuestion(
    'sag-q-09',
    'Strong vs Weak Fundamentals',
    'hard',
    'Statement: "Should all corporate hiring interviews omit college grades and university names completely?"\nArguments:\nI. Yes, blind screening helps reduce institutional prestige bias against talented non-tier graduates.\nII. No, academic transcripts reflect multi-year consistency across foundational coursework.',
    OPT_STRONG,
    2,
    'I targets real credential bias; II defends verified multi-year academic track records. Both raise strong evaluation points.',
    ['statement-argument', 'sarg-fundamentals']
  ),
  buildQuestion(
    'sag-q-10',
    'Strong vs Weak Fundamentals',
    'hard',
    'Statement: "Should residential apartments be allowed to ban all pets universally inside private flats?"\nArguments:\nI. No, peaceful pet ownership inside private dwellings rarely harms neighbors when common-area rules apply.\nII. Yes, pets never need food or exercise anyway.',
    OPT_STRONG,
    0,
    'Balancing private autonomy with common-area sanitation rules is strong (I); factually false biology claim is weak (II).',
    ['statement-argument', 'sarg-fundamentals']
  ),
  buildQuestion(
    'sag-q-11',
    'Strong vs Weak Fundamentals',
    'hard',
    'Statement: "Should rural primary clinics stay staffed with telemedicine links to district specialists?"\nArguments:\nI. Yes, remote specialist guidance speeds accurate triage without forcing long travel for routine consults.\nII. No, doctors live exclusively inside train stations.',
    OPT_STRONG,
    0,
    'Saving patient travel and speeding triage is strong (I); nonsensical claim fails completely (II weak).',
    ['statement-argument', 'sarg-fundamentals']
  ),
  buildQuestion(
    'sag-q-12',
    'Strong vs Weak Fundamentals',
    'hard',
    'Statement: "Should national entrance exams conduct sessions twice a year instead of once?"\nArguments:\nI. Yes, holding two windows cushions candidates against unexpected illness or bad exam-day luck.\nII. No, doubling national exam cycles imposes steep logistical expenses and risks score-normalization complexity.',
    OPT_STRONG,
    2,
    'I provides a clear fairness benefit; II cites substantial logistical budget and score-normalization concerns. Both arguments are strong.',
    ['statement-argument', 'sarg-fundamentals']
  ),
];

const FUNDAMENTALS_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-sag-01',
    'IBPS PO Prelims',
    2021,
    'Statement: "Should luxury hotels in metropolitan cities be taxed heavily to subsidize budget public shelters?"\nArguments:\nI. Yes, progressive taxes on luxury consumption help finance essential social infrastructure.\nII. No, higher room tariffs could discourage high-spending foreign business tourists.',
    OPT_STRONG,
    2,
    'Progressive redistribution for welfare (I) and elasticity risk to high-end tourism receipts (II) are both legitimate macroeconomic arguments. Both strong.',
    ['statement-argument', 'sarg-fundamentals', 'pyq']
  ),
  buildPYQ(
    'pyq-sag-02',
    'SSC CGL Tier-I',
    2022,
    'Statement: "Should driving licenses be linked with regular vision tests after age 50?"\nArguments:\nI. Yes, age-related vision decline directly affects highway reaction safety.\nII. No, checking eyesight takes five minutes.',
    OPT_STRONG,
    0,
    'Safety link to declining eyesight is direct and vital (I strong); minor time spent fails as an objection against road safety (II weak).',
    ['statement-argument', 'sarg-fundamentals', 'pyq']
  ),
  buildPYQ(
    'pyq-sag-03',
    'RRB NTPC CBT-2',
    2022,
    'Statement: "Should plastic packaging of bottled water be banned in national heritage parks?"\nArguments:\nI. Yes, litter from disposable plastic bottles degrades delicate park ecosystems.\nII. No, visitors carry bottles of all shapes everywhere.',
    OPT_STRONG,
    0,
    'Ecological preservation in heritage parks is substantive (I strong); stating people carry bottles fails to address ecosystem harm (II weak).',
    ['statement-argument', 'sarg-fundamentals', 'pyq']
  ),
  buildPYQ(
    'pyq-sag-04',
    'SBI Clerk Prelims',
    2023,
    'Statement: "Should employees be required to mark biometric attendance while working remotely?"\nArguments:\nI. Yes, transparent attendance tracking helps project leads coordinate shift availability.\nII. No, remote roles should be judged strictly on completed deliverables rather than constant screen monitoring.',
    OPT_STRONG,
    2,
    'Coordinating availability vs focusing on deliverable outcomes represent two valid modern management arguments. Both strong.',
    ['statement-argument', 'sarg-fundamentals', 'pyq']
  ),
];

// ─── Subtopic 2: Economic, Environmental & Policy Trade-Offs ─────────────────

const POLICY_TRADEOFF_SEQUENCES: VisualSequence[] = [
  {
    id: 'sarg-pe-1',
    type: 'concept_hook',
    title: 'Evaluating Fiscal, Environmental & Regulatory Debates',
    subtitle: 'Balancing Scarce Budgets Against Social Welfare',
    content: {
      heroStatement:
        'Economic and regulatory debate questions revolve around real constraints: fiscal deficits, inflation risk, compliance enforcement, and equity across income tiers.',
      explanation:
        'Banking mains papers love policy dilemmas where one side stresses welfare/environment and the other side emphasizes budget limits or unintended market distortions.',
    },
  },
  {
    id: 'sarg-pe-2',
    type: 'relationship_viz',
    title: 'Four Economic & Regulatory Argument Lenses',
    subtitle: 'Public Policy Evaluation Framework',
    content: {
      heroStatement: 'Inspect the four core trade-off dimensions governing macroeconomic debate questions.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Economic & Regulatory Trade-Off Lenses',
        cases: [
          {
            id: 'pe-fiscal',
            label: '1. Fiscal Sustainability',
            badge: 'Budget Trade-Off',
            rule: 'Objecting to expensive universal subsidies due to heavy fiscal strain or crowding out capital investment is Strong.',
            example: '"No, universal free metro rides deplete transit expansion capital for unserved wards."',
            color: 'navy',
          },
          {
            id: 'pe-externality',
            label: '2. Negative Externality Control',
            badge: 'Pollution / Health',
            rule: 'Justifying regulation because unchecked industrial or vehicle activity harms public health/environment is Strong.',
            example: '"Yes, taxing coal power internalizes respiratory health costs onto polluters."',
            color: 'blue',
          },
          {
            id: 'pe-informal',
            label: '3. Compliance & Livelihood Shock',
            badge: 'Enforcement Reality',
            rule: 'Pointing out that sudden bans without transition aid hurt small vendors or trigger black markets is Strong.',
            example: '"No, abrupt bans without affordable replacements leave small farmers struggling."',
            color: 'emerald',
          },
          {
            id: 'pe-utopian',
            label: '4. Free-Money Fallacy (Weak)',
            badge: 'Ignores Scarcity',
            rule: 'Arguing "Yes, treasury prints limitless free money anyway" violates elementary economic scarcity and is always Weak.',
            example: '"Yes, double every pension tomorrow at zero fiscal cost to anyone."',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sarg-pe-3',
    type: 'formula_rule',
    title: 'Economic Policy Audit Checklist',
    subtitle: 'Cost vs Benefit Balance',
    content: {
      heroStatement: 'Sound Economic Argument = Real Cost / Real Productivity Impact / Real Distributional Effect',
      governingFormula: 'Evaluate: Does Proposal Shift Incentives, Budgets, or Externalities Credibly?',
      formulaVariables: [
        { symbol: 'Incentive', meaning: 'Subsidies encourage uptake; taxes discourage excess usage.' },
        { symbol: 'Budget', meaning: 'Spending requires tax revenue, borrowing, or reallocating another line item.' },
        { symbol: 'Equity', meaning: 'Targeted relief outperforms blanket giveaways to affluent households.' },
      ],
      whenToUse: 'Use across banking, taxation, agricultural MSP, and urban congestion-pricing prompts.',
      whenNotToUse: 'Reject arguments pretending public subsidies carry zero fiscal cost.',
    },
  },
  {
    id: 'sarg-pe-4',
    type: 'comparison',
    title: 'Valid Budget Constraint vs Absurd Economic Myth',
    subtitle: 'Separating Economics From Wishful Thinking',
    content: {
      heroStatement: 'Debate: "Should all domestic agricultural loans be waived unconditionally every three years?"',
      comparisonLeft: {
        title: 'Strong Economic Arguments',
        items: [
          'No — recurring blanket waivers damage credit discipline and strain public bank capital',
          'No — wealthy large landholders capture outsized benefits over landless sharecroppers',
          'Grounded in banking incentives and fiscal incidence',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Weak Financial Illusions',
        items: [
          'Yes — banks hold infinite reserves that replenish themselves magically',
          'No — farmers never need working capital for seeds or fertilizer',
          'False economic premises invalidate the argument',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sarg-pe-5',
    type: 'exam_trap',
    title: 'Assuming Good Intention Overrides Implementation Feasibility',
    subtitle: 'Fiscal & Enforcement Blindspot',
    content: {
      trapInsight: {
        trapName: 'Dismissing Legitimate Cost or Black-Market Objections Against Moral Laws',
        fallacyExplanation:
          'When debating "Should minimum wages quadruple immediately?" or "Should rent caps freeze every lease?", students ignore economic warnings ("unemployment rise / housing supply drop") because higher wages/low rent sound kinder.',
        correctReasoning:
          'Highlighting unintended economic consequences (job losses, supply contraction, black-market shortages) is always a Strong analytical argument.',
        howToEvade:
          'Check whether the counter-argument describes a concrete incentive shift or fiscal bottleneck.',
        speedRule: 'Policy debates test trade-offs carefully: compassionate intention (Strong Yes) + unintended economic cost (Strong No) = Both Strong.',
      },
    },
  },
  {
    id: 'sarg-pe-6',
    type: 'worked_example',
    title: 'Walkthrough: Urban Congestion Pricing Debate',
    subtitle: 'Equity + Efficiency Evaluation',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Should downtown business districts charge congestion tolls on private cars entering during weekday mornings?" Arguments: I. Yes, peak tolls push discretionary drivers toward public transit, easing arterial gridlock. II. No, commuters without nearby rail or bus links face extra costs with few viable alternatives.',
        steps: [
          {
            stepNumber: 1,
            title: 'Check Argument I',
            explanation: 'Peak pricing shifts elastic solo drivers to transit and cuts gridlock -> Strong.',
          },
          {
            stepNumber: 2,
            title: 'Check Argument II',
            explanation: 'Pointing to commuters lacking transit options flags a real equity constraint -> Strong.',
          },
        ],
        finalAnswer: 'Both arguments I and II are strong.',
      },
    },
  },
  {
    id: 'sarg-pe-7',
    type: 'active_recall',
    title: 'Active Recall: Public Monopoly vs Competition',
    subtitle: 'Incentive Alignment Test',
    content: {
      recallChallenge: {
        prompt: 'Evaluate cleanly:',
        question:
          'Question: "Should private courier operators be barred permanently so only state postal vans deliver parcels?" Argument I: Yes, state vans paint bright red exteriors. Argument II: No, competition drives faster delivery innovation and keeps courier tariffs competitive.',
        answer: 'Only argument II is strong.',
        explanation:
          'Paint color is trivial (I weak), whereas competition driving speed and pricing efficiency invokes core economic principles (II strong).',
      },
    },
  },
  {
    id: 'sarg-pe-8',
    type: 'concept_summary',
    title: 'Summary: Economic & Policy Debate Logic',
    subtitle: 'Fiscal Realism + Welfare',
    content: {
      summaryData: {
        mainConcept: 'Resource Constraints, Incentives & Trade-Off Analysis',
        governingRule:
          'Strong economic arguments cite fiscal sustainability, unintended incentive shifts, public externalities, or targeted distributional impact.',
        importantExample:
          'Both "Yes — funds clean rural buses" and "No — strains scarce municipal capital" stay valid together on tax proposals.',
        keyTakeaway:
          'Reject arguments resting on infinite money, zero costs, or superficial slogans.',
      },
    },
  },
];

const POLICY_TRADEOFF_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sarg-pe-task-1',
    type: 'conclusion_validation',
    title: 'Spot Sound Fiscal Trade-Off',
    instructions: 'For "Should all domestic airfares be capped nationwide below fuel cost?", pick the Strong argument.',
    data: {
      statementContext: 'Proposal: Cap all airline fares below actual fuel & operating cost.',
      conclusions: [
        'No, forced below-cost caps push airlines toward route cancellations or insolvency.',
        'Yes, clouds cost nothing for airplanes to fly through.',
        'Yes, airports look cleaner with zero departing flights.',
        'No, pilots prefer scenic boat cruises.',
      ],
      options: [
        { id: 'o1', text: 'No, forced below-cost caps push airlines toward route cancellations or insolvency.', isCorrect: true },
        { id: 'o2', text: 'Yes, clouds cost nothing for airplanes to fly through.', isCorrect: false },
        { id: 'o3', text: 'Yes, airports look cleaner with zero departing flights.', isCorrect: false },
        { id: 'o4', text: 'No, pilots prefer scenic boat cruises.', isCorrect: false },
      ],
      explanation: 'Below-cost price caps undermine carrier solvency and reduce service availability.',
    },
  },
  {
    id: 'sarg-pe-task-2',
    type: 'conclusion_validation',
    title: 'Identify Unintended Economic Distortion',
    instructions: 'Evaluate why "No, high import duties inflate component prices for domestic exporters" is Strong.',
    data: {
      statementContext: 'Debate: "Should electronics component import tariffs triple immediately?"',
      conclusions: [
        'Input cost inflation directly squeezes domestic manufacturers competing globally.',
        'Foreign factories sit farther east than local harbors.',
        'Tariffs automatically multiply shipping container sizes.',
        'Every consumer purchases computers twice weekly.',
      ],
      options: [
        { id: 'o1', text: 'Input cost inflation directly squeezes domestic manufacturers competing globally.', isCorrect: true },
        { id: 'o2', text: 'Foreign factories sit farther east than local harbors.', isCorrect: false },
        { id: 'o3', text: 'Tariffs automatically multiply shipping container sizes.', isCorrect: false },
        { id: 'o4', text: 'Every consumer purchases computers twice weekly.', isCorrect: false },
      ],
      explanation: 'Tracing tariff cost propagation through supply chains exemplifies sharp policy evaluation.',
    },
  },
  {
    id: 'sarg-pe-task-3',
    type: 'fill_missing',
    title: 'Check Externality Principle',
    instructions: 'Complete why polluting factory penalties count as a Strong economic argument.',
    data: {
      sentenceWithBlank:
        'Penalizing toxic river discharge is strong economically because factories otherwise shift ___ onto downstream communities.',
      missingOptions: [
        { id: 'f1', text: 'cleanup and public health costs as unpriced negative externalities', isCorrect: true },
        { id: 'f2', text: 'excess freshwater springs free of charge', isCorrect: false },
        { id: 'f3', text: 'annual corporate dividend bonuses', isCorrect: false },
        { id: 'f4', text: 'retail packaging designs', isCorrect: false },
      ],
      explanation: 'Internalizing unpriced public health/environmental harm solves classic market failure.',
    },
  },
  {
    id: 'sarg-pe-task-4',
    type: 'match',
    title: 'Pair Policy Action With Strong Trade-Off',
    instructions: 'Match each economic policy with its valid countervailing argument.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Subsidize rooftop solar panels', right: 'Strains state power-utility budgets if net metering lacks limits' },
        { id: 'm2', left: 'Raise corporate income tax rates sharply', right: 'Risks lowering private capital investment or job expansion' },
        { id: 'm3', left: 'Provide free college hostel meals', right: 'Improves nutritional equity for low-income scholars' },
        { id: 'm4', left: 'Cut municipal bus fares by 40%', right: 'May require additional municipal tax transfers to run buses' },
      ],
      explanation: 'Recognizing legitimate cost vs benefit forces separates analytical maturity from bias.',
    },
  },
];

const POLICY_TRADEOFF_PRACTICE: StatementArgumentSeedQuestion[] = [
  buildQuestion(
    'sae-q-01',
    'Economic & Policy Trade-Offs',
    'easy',
    'Statement: "Should the government raise excise duties sharply on sugary carbonated beverages?"\nArguments:\nI. Yes, higher prices discourage excess sugar consumption linked to rising diabetes rates.\nII. No, beverages come inside attractive recyclable glass bottles.',
    OPT_STRONG,
    0,
    'Curbing diabetes-linked excess sugar via price elasticity is a solid public health policy argument (I strong); bottle appearance fails to counter health concerns (II weak).',
    ['statement-argument', 'sarg-policy-tradeoffs']
  ),
  buildQuestion(
    'sae-q-02',
    'Economic & Policy Trade-Offs',
    'easy',
    'Statement: "Should urban commercial malls pay tiered stormwater drainage fees based on paved concrete parking area?"\nArguments:\nI. Yes, impermeable concrete roofs and lots surge monsoon runoff, straining city storm drains.\nII. No, concrete parking lots evaporate rain instantaneously.',
    OPT_STRONG,
    0,
    'Runoff strain from impermeable pavement justifies drainage pricing (I strong); concrete evaporating rain instantly violates physics (II weak).',
    ['statement-argument', 'sarg-policy-tradeoffs']
  ),
  buildQuestion(
    'sae-q-03',
    'Economic & Policy Trade-Offs',
    'easy',
    'Statement: "Should public sector banks merge overlapping branches located within 200 metres of one another?"\nArguments:\nI. Yes, consolidating duplicate rent and overheads strengthens operational efficiency.\nII. No, abrupt branch closures without notice can inconvenience elderly depositors accustomed to walkable counters.',
    OPT_STRONG,
    2,
    'Overhead consolidation efficiency (I) and depositor access continuity concerns (II) are both practical and directly relevant. Both strong.',
    ['statement-argument', 'sarg-policy-tradeoffs']
  ),
  buildQuestion(
    'sae-q-04',
    'Economic & Policy Trade-Offs',
    'easy',
    'Statement: "Should strict emissions caps apply to aging coal-fired power plants near dense urban belts?"\nArguments:\nI. Yes, cutting airborne sulfur and particulate fallout lowers urban respiratory disease burdens.\nII. No, chimney smoke creates scenic dusk silhouettes.',
    OPT_STRONG,
    0,
    'Cutting respiratory illness harm is weighty (I strong); aesthetic smoke praise is absurdly weak (II weak).',
    ['statement-argument', 'sarg-policy-tradeoffs']
  ),
  buildQuestion(
    'sae-q-05',
    'Economic & Policy Trade-Offs',
    'medium',
    'Statement: "Should university tuition grants shift exclusively from universal fee freezes to means-tested scholarships?"\nArguments:\nI. Yes, targeting scarce funds to needy scholars avoids subsidizing affluent families unnecessarily.\nII. No, complex income-verification paperwork may accidentally exclude some middle-income applicants near cutoffs.',
    OPT_STRONG,
    2,
    'Targeted equity vs administrative exclusion/cutoff error are standard, rigorous fiscal trade-offs. Both strong.',
    ['statement-argument', 'sarg-policy-tradeoffs']
  ),
  buildQuestion(
    'sae-q-06',
    'Economic & Policy Trade-Offs',
    'medium',
    'Statement: "Should agricultural export bans be imposed immediately whenever domestic vegetable retail prices rise 20%?"\nArguments:\nI. Yes, retaining domestic harvest in local markets helps cool short-term food price spikes for households.\nII. No, frequent sudden export bans hurt farmer income and erode global buyer trust in long-term contracts.',
    OPT_STRONG,
    2,
    'Consumer price stabilization (I) and farm income / trade credibility damage (II) reflect both valid economic sides. Both strong.',
    ['statement-argument', 'sarg-policy-tradeoffs']
  ),
  buildQuestion(
    'sae-q-07',
    'Economic & Policy Trade-Offs',
    'medium',
    'Statement: "Should state lotteries be promoted nationwide as the primary revenue source for public schools?"\nArguments:\nI. No, regressive lottery spending falls disproportionately on lower-income households and yields volatile funding.\nII. Yes, winning jackpot prizes makes everyone feel optimistic every Thursday.',
    OPT_STRONG,
    0,
    'Regressive tax burden and revenue volatility directly critique funding sustainability (I strong); jackpot optimism is superficial (II weak).',
    ['statement-argument', 'sarg-policy-tradeoffs']
  ),
  buildQuestion(
    'sae-q-08',
    'Economic & Policy Trade-Offs',
    'medium',
    'Statement: "Should municipal property tax surcharges apply to long-vacant urban investment apartments?"\nArguments:\nI. Yes, vacancy surcharges nudge speculative owners toward renting units out, expanding housing supply.\nII. No, completely empty buildings sound pleasingly quiet inside.',
    OPT_STRONG,
    0,
    'Incentivizing rental supply directly tackles urban housing bottlenecks (I strong); interior quietness is trivial (II weak).',
    ['statement-argument', 'sarg-policy-tradeoffs']
  ),
  buildQuestion(
    'sae-q-09',
    'Economic & Policy Trade-Offs',
    'hard',
    'Statement: "Should commercial banks be mandated to allocate 15% of credit solely to first-time green energy startups at fixed low interest rates?"\nArguments:\nI. Yes, concessional patient credit accelerates early clean-tech deployment across high-risk projects.\nII. No, forced low-rate quotas on high-risk startups may raise bank non-performing asset risks unless backed by guarantees.',
    OPT_STRONG,
    2,
    'Accelerating clean-tech investment (I) vs default/NPA balance-sheet risk without credit guarantees (II) are both sophisticated banking arguments. Both strong.',
    ['statement-argument', 'sarg-policy-tradeoffs']
  ),
  buildQuestion(
    'sae-q-10',
    'Economic & Policy Trade-Offs',
    'hard',
    'Statement: "Should customs duties on imported life-saving diagnostic medical scanners be abolished?"\nArguments:\nI. Yes, lowering import duties reduces hospital acquisition costs and helps make advanced scans more affordable.\nII. No, abolishing import duties without domestic R&D support reduces pricing space for local scanner manufacturers.',
    OPT_STRONG,
    2,
    'Patient scan affordability (I) vs domestic manufacturing competitiveness (II) balance consumer health and industrial policy cleanly. Both strong.',
    ['statement-argument', 'sarg-policy-tradeoffs']
  ),
  buildQuestion(
    'sae-q-11',
    'Economic & Policy Trade-Offs',
    'hard',
    'Statement: "Should urban water utilities shift every metered home from flat monthly fees to tiered volumetric tariffs?"\nArguments:\nI. Yes, higher per-litre rates above basic needs penalize wasteful gardening/car-washing while keeping essential drinking water cheap.\nII. No, large multi-generational joint families sharing one shared meter could face steep slab penalties unfairly.',
    OPT_STRONG,
    2,
    'Conservation incentives for basic equity (I) and shared-meter large household penalty distortion (II) are both sharp, realistic policy points. Both strong.',
    ['statement-argument', 'sarg-policy-tradeoffs']
  ),
  buildQuestion(
    'sae-q-12',
    'Economic & Policy Trade-Offs',
    'hard',
    'Statement: "Should minimum paid maternity and paternity leave costs be funded via shared social insurance pools rather than single-employer mandates?"\nArguments:\nI. Yes, pooling costs removes financial disincentives for small firms against hiring young parents.\nII. No, paid family leave never benefits infant health or family stability.',
    OPT_STRONG,
    0,
    'Removing small-firm hiring bias via cost pooling is strong economics (I); dismissing family leave benefits completely contradicts evidence/scope (II weak).',
    ['statement-argument', 'sarg-policy-tradeoffs']
  ),
];

const POLICY_TRADEOFF_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-sae-01',
    'IBPS PO Mains',
    2022,
    'Statement: "Should subsidised cooking gas cylinders be restricted strictly to families below the poverty line?"\nArguments:\nI. Yes, targeting subsidies prevents public funds from leaking to affluent households.\nII. No, defining exact poverty cutoffs strictly risks excluding borderline struggling lower-middle families.',
    OPT_STRONG,
    2,
    'Subsidy leakage savings (I) vs targeting/exclusion error near cutoff lines (II) are classic economic trade-offs. Both strong.',
    ['statement-argument', 'sarg-policy-tradeoffs', 'pyq']
  ),
  buildPYQ(
    'pyq-sae-02',
    'SBI PO Prelims',
    2022,
    'Statement: "Should India encourage greater corporate investment in renewable wind and solar grids?"\nArguments:\nI. Yes, diversifying power generation reduces fossil-fuel import dependence and cuts emissions.\nII. No, windmills spin too slowly for bicycles.',
    OPT_STRONG,
    0,
    'Energy security and emissions reduction (I) is strong; comparing grid turbines to bicycles is irrelevant nonsense (II weak).',
    ['statement-argument', 'sarg-policy-tradeoffs', 'pyq']
  ),
  buildPYQ(
    'pyq-sae-03',
    'SSC CGL Tier-II',
    2023,
    'Statement: "Should municipal markets shift waste pickup schedules exclusively to pre-dawn hours (4 AM to 6 AM)?"\nArguments:\nI. Yes, collecting garbage before morning traffic ensures cleaner streets without blocking daytime vehicles.\nII. No, pre-dawn collection vehicles produce zero noise ever.',
    OPT_STRONG,
    0,
    'Avoiding daytime congestion while cleaning before commerce starts is strong (I); claiming garbage trucks make zero noise is false/irrelevant (II weak).',
    ['statement-argument', 'sarg-policy-tradeoffs', 'pyq']
  ),
  buildPYQ(
    'pyq-sae-04',
    'OPSC CSAT',
    2023,
    'Statement: "Should rural bank branches charge zero penalty when crop loans face delays solely during officially declared drought years?"\nArguments:\nI. Yes, waiving drought-year penalties prevents distress debt spirals among genuine crop-loss farmers.\nII. No, banks rely on farmer penalties as their only income stream globally.',
    OPT_STRONG,
    0,
    'Targeted drought distress relief is solid and fair (I strong); claiming penalties are banks’ sole global income is factually false (II weak).',
    ['statement-argument', 'sarg-policy-tradeoffs', 'pyq']
  ),
];

// ─── Subtopic 3: Weak Argument Fallacies (Bandwagon, Superlatives & False Comparison) ─

const FALLACY_ARGUMENTS_SEQUENCES: VisualSequence[] = [
  {
    id: 'sarg-fl-1',
    type: 'concept_hook',
    title: 'Recognizing Classic Logical Fallacies in Debates',
    subtitle: 'Imitation, Superlatives & Slippery-Slope Panic',
    content: {
      heroStatement:
        'Exam setters construct most Weak arguments using four recurring fallacies: Blind Imitation ("Europe did it"), Exclusive Superlatives ("only/best way"), Slippery-Slope Doom ("economy collapses overnight"), and False Analogies.',
      explanation:
        'Spotting the exact fallacy name lets you discard plausible-sounding Weak slogans cleanly in seconds.',
    },
  },
  {
    id: 'sarg-fl-2',
    type: 'relationship_viz',
    title: 'Four Auto-Weak Debate Fallacies',
    subtitle: 'High-Frequency SSC / Banking Traps',
    content: {
      heroStatement: 'Inspect the four hallmark fallacies that render an argument Weak regardless of Yes/No stance.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Four Weak Argument Fallacies',
        cases: [
          {
            id: 'fl-bandwagon',
            label: '1. Bandwagon / Blind Imitation',
            badge: '"Nation X Did It"',
            rule: 'Copying another nation/firm purely because it looks trendy fails unless contextual preconditions match.',
            example: '"Yes, India should ban cash immediately because Sweden relies heavily on digital pay."',
            color: 'navy',
          },
          {
            id: 'fl-exclusivity',
            label: '2. False Dilemma / "Only Way"',
            badge: 'Only / Sole Way',
            rule: 'Claiming proposal X is the ONLY conceivable cure ignores partial reforms, alternatives, or balanced hybrids.',
            example: '"Yes, shutting all private schools is the ONLY way to improve literacy."',
            color: 'blue',
          },
          {
            id: 'fl-slippery',
            label: '3. Apocalyptic Slippery Slope',
            badge: 'Zero Evidence Doom',
            rule: 'Predicting total societal ruin from a modest, bounded adjustment without causal proof is always Weak.',
            example: '"No, adding a 1% recycling fee will collapse all manufacturing nationwide overnight."',
            color: 'emerald',
          },
          {
            id: 'fl-adhom',
            label: '4. Irrelevant Motive / Appeal to Authority',
            badge: 'Ad Hominem Bias',
            rule: 'Dismissing a proposal based purely on who proposed it ("opponents just want attention") rather than its merits is Weak.',
            example: '"Yes, because critics only complain out of jealousy."',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sarg-fl-3',
    type: 'formula_rule',
    title: 'Fallacy Detection Filter',
    subtitle: 'Quick Rejection Triggers',
    content: {
      heroStatement: 'Blind Copy  |  "Only Solution"  |  Overnight Ruin  |  Personal Insult  ==>  WEAK',
      governingFormula: 'Does Reason Rely on Contextual Comparison, Exclusivity, or Unverified Doom?',
      formulaVariables: [
        { symbol: 'Imitation', meaning: '"X works in Country Y" without shared baseline metrics -> Weak.' },
        { symbol: 'Only / Always', meaning: 'Excludes viable alternatives unexamined -> Weak.' },
        { symbol: 'Doom Leap', meaning: 'Blows modest trade-offs into "complete disaster everywhere" -> Weak.' },
      ],
      whenToUse: 'Apply systematically to any glamorous-sounding policy argument before accepting it.',
      whenNotToUse: 'Careful: mentioning another program’s VERIFIED EMPIRICAL MECHANISM ("pilot reduced misses by 30%") differs from blind name-dropping ("because Japan is rich")!',
    },
  },
  {
    id: 'sarg-fl-4',
    type: 'comparison',
    title: 'Blind Foreign Copy (Weak) vs Shared Evidence Mechanism (Strong)',
    subtitle: 'Fine Distinction Tested in Mains',
    content: {
      heroStatement: 'Question: "Should municipal metro passes integrate with city buses under one QR card?"',
      comparisonLeft: {
        title: 'Strong Empirical Mechanism',
        items: [
          'Yes — unified multi-modal ticketing cuts transfer friction and transfer wait delays for commuters',
          'Focuses directly on functional commuter mechanics',
          'Holds logically regardless of which foreign city uses it',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Weak Foreign Imitation',
        items: [
          'Yes — Tokyo uses smart train cards, so every city worldwide must adopt identical cards blindly',
          'Zero link to local commuter infrastructure or cost',
          'Classic appeal to foreign popularity',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sarg-fl-5',
    type: 'exam_trap',
    title: 'Falling for Prestigious Foreign Examples',
    subtitle: 'No. 1 Banking Prelims Trap',
    content: {
      trapInsight: {
        trapName: 'Accepting "Yes, Because Developed Countries Have Already Adopted This Practice"',
        fallacyExplanation:
          'IBPS/SSC papers repeatedly print: "Statement: Should voting/tax filing/retirement age match Country X? Argument I: Yes, developed European nations follow this practice." Students treat European precedent as automatic proof.',
        correctReasoning:
          'Economic capacity, life expectancy, literacy, and population density vary vastly; precedent without contextual merit is ALWAYS classified Weak.',
        howToEvade:
          'Reject arguments whose ENTIRE reason is "Country/Company X already does this!"',
        speedRule: 'Imitation without domestic justification = Weak.',
      },
    },
  },
  {
    id: 'sarg-fl-6',
    type: 'worked_example',
    title: 'Walkthrough: Filtering Imitation & Doom Fallacies',
    subtitle: 'Classic Two-Argument Audit',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Should minimum driving age be raised from 18 to 21 across the state?" Arguments: I. Yes, raising age to 21 is the ONLY step capable of ever reducing road accidents. II. No, several neighboring regions allow driving at age 18.',
        steps: [
          {
            stepNumber: 1,
            title: 'Test Argument I ("ONLY step capable")',
            explanation: 'Traffic enforcement, road engineering, and seat-belt laws also cut accidents -> "ONLY step" commits False Dilemma -> Weak.',
          },
          {
            stepNumber: 2,
            title: 'Test Argument II ("several neighboring regions allow 18")',
            explanation: 'Citing neighboring rules blindly without safety/maturity proof commits Bandwagon imitation -> Weak.',
          },
        ],
        finalAnswer: 'Neither argument I nor II is strong.',
      },
    },
  },
  {
    id: 'sarg-fl-7',
    type: 'active_recall',
    title: 'Active Recall: Slippery-Slope vs Real Cost',
    subtitle: 'Separate Panic From Analysis',
    content: {
      recallChallenge: {
        prompt: 'Judge Argument I and Argument II:',
        question:
          'Statement: "Should urban supermarkets charge 5 rupees per disposable carry bag?" Argument I: Yes, charging a small fee encourages shoppers to bring reusable cloth bags. Argument II: No, charging 5 rupees per bag will cause immediate famine across the city.',
        answer: 'Only argument I is strong.',
        explanation:
          'Behavioral nudge toward cloth bags is direct and proven (I strong); predicting immediate city famine from a 5-rupee bag fee is absurd slippery-slope panic (II weak).',
      },
    },
  },
  {
    id: 'sarg-fl-8',
    type: 'concept_summary',
    title: 'Summary: Eliminating Weak Debate Fallacies',
    subtitle: 'Four-Fallacy Shield',
    content: {
      summaryData: {
        mainConcept: 'Detecting Bandwagon, Exclusivity, Slippery-Slope & Ad Hominem',
        governingRule:
          'Discard precedent-only imitation, "only way" claims, unverified catastrophic doom, and personal attacks.',
        importantExample:
          '"Yes, Country Z banned X" is Weak; "Yes, banning X prevents river pollution Y" is Strong.',
        keyTakeaway:
          'Demand real domestic causal merit rather than fashionable slogans.',
      },
    },
  },
];

const FALLACY_ARGUMENTS_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sarg-fl-task-1',
    type: 'conclusion_validation',
    title: 'Diagnose Foreign Imitation Trap',
    instructions: 'Spot why Argument I fails: "Should retirement age drop to 55? I: Yes, because Nation K reduced theirs."',
    data: {
      statementContext: 'Argument I: "Yes, Nation K reduced retirement age to 55 recently."',
      conclusions: [
        'Weak — imitates Nation K blindly without comparing pension affordability or workforce age.',
        'Strong — whatever Nation K passes automatically benefits every nation.',
        'Strong — proves zero citizens work past 55 globally.',
        'Weak — because retirement pays zero pension anywhere.',
      ],
      options: [
        { id: 'o1', text: 'Weak — imitates Nation K blindly without comparing pension affordability or workforce age.', isCorrect: true },
        { id: 'o2', text: 'Strong — whatever Nation K passes automatically benefits every nation.', isCorrect: false },
        { id: 'o3', text: 'Strong — proves zero citizens work past 55 globally.', isCorrect: false },
        { id: 'o4', text: 'Weak — because retirement pays zero pension anywhere.', isCorrect: false },
      ],
      explanation: 'Policy replication without structural parity fails competitive reasoning standards.',
    },
  },
  {
    id: 'sarg-fl-task-2',
    type: 'conclusion_validation',
    title: 'Catch "Only Solution" Fallacy',
    instructions: 'Evaluate "Yes, doubling electricity tariffs is the ONLY way to fix peak grid shortages."',
    data: {
      statementContext: 'Argument: Doubling tariffs is the ONLY way to fix peak shortages.',
      conclusions: [
        'Weak — ignores grid battery storage, peak-time shifting, and transmission upgrades.',
        'Strong — tariff hikes immediately double power plant megawatts.',
        'Strong — proves no other policy exists in energy economics.',
        'Weak — because households never consume evening power.',
      ],
      options: [
        { id: 'o1', text: 'Weak — ignores grid battery storage, peak-time shifting, and transmission upgrades.', isCorrect: true },
        { id: 'o2', text: 'Strong — tariff hikes immediately double power plant megawatts.', isCorrect: false },
        { id: 'o3', text: 'Strong — proves no other policy exists in energy economics.', isCorrect: false },
        { id: 'o4', text: 'Weak — because households never consume evening power.', isCorrect: false },
      ],
      explanation: '"ONLY way" overclaims dramatically wherever alternatives exist.',
    },
  },
  {
    id: 'sarg-fl-task-3',
    type: 'fill_missing',
    title: 'Spot Slippery-Slope Exaggeration',
    instructions: 'Identify the defect in "No, adding bicycle lanes on Main Street will shut down every hospital nationwide."',
    data: {
      sentenceWithBlank: 'Predicting national hospital collapse from one city bike lane is a ___ fallacy.',
      missingOptions: [
        { id: 'f1', text: 'disproportionate slippery-slope exaggeration', isCorrect: true },
        { id: 'f2', text: 'rigorous cost-benefit audit', isCorrect: false },
        { id: 'f3', text: 'balanced statistical baseline', isCorrect: false },
        { id: 'f4', text: 'valid constitutional safeguard', isCorrect: false },
      ],
      explanation: 'Extreme unsupported domino predictions always fail Weak/Strong screening.',
    },
  },
  {
    id: 'sarg-fl-task-4',
    type: 'match',
    title: 'Pair Weak Argument With Named Fallacy',
    instructions: 'Match each defective line with the exact logical fallacy it commits.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"Everyone on social media demands it"', right: 'Bandwagon / Popularity Appeal' },
        { id: 'm2', left: '"It is the sole possible cure globally"', right: 'False Dilemma ("Only" Trap)' },
        { id: 'm3', left: '"Society collapses overnight if passed"', right: 'Slippery-Slope Catastrophizing' },
        { id: 'm4', left: '"Supporters only care about personal publicity"', right: 'Ad Hominem Motive Attack' },
      ],
      explanation: 'Recognizing these four templates prevents falling for dramatic distractors.',
    },
  },
];

const FALLACY_ARGUMENTS_PRACTICE: StatementArgumentSeedQuestion[] = [
  buildQuestion(
    'sao-q-01',
    'Weak Fallacies: Bandwagon & Superlatives',
    'easy',
    'Statement: "Should the school summer vacation be reduced from six weeks to two weeks nationwide?"\nArguments:\nI. Yes, several neighboring districts follow two-week breaks too.\nII. No, shortening summer breaks during extreme 45°C May–June heat risks student heat-stroke travel.',
    OPT_STRONG,
    1,
    'Copying neighboring districts blindly is weak imitation (I weak); extreme summer heat transit safety is concrete and strong (II strong).',
    ['statement-argument', 'sarg-fallacies']
  ),
  buildQuestion(
    'sao-q-02',
    'Weak Fallacies: Bandwagon & Superlatives',
    'easy',
    'Statement: "Should television commercials targeting young toddlers be strictly regulated?"\nArguments:\nI. Yes, young children cannot distinguish commercial persuasion from factual programming easily.\nII. Yes, banning commercials is the ONLY step required to turn every toddler into a scientist.',
    OPT_STRONG,
    0,
    'Developmental vulnerability to persuasive ads is grounded and strong (I); claiming ads regulation alone guarantees scientists is absurd exclusivity (II weak).',
    ['statement-argument', 'sarg-fallacies']
  ),
  buildQuestion(
    'sao-q-03',
    'Weak Fallacies: Bandwagon & Superlatives',
    'easy',
    'Statement: "Should government departments abandon physical signature stamps completely in favor of verified e-signatures?"\nArguments:\nI. Yes, rich Nordic countries switched years ago, so we must copy them instantly.\nII. No, people who like rubber ink stamps are all dishonest.',
    OPT_STRONG,
    3,
    'Foreign imitation (I) and sweeping character slur against ink-stamp users (II) are both fallacious. Neither argument is strong.',
    ['statement-argument', 'sarg-fallacies']
  ),
  buildQuestion(
    'sao-q-04',
    'Weak Fallacies: Bandwagon & Superlatives',
    'easy',
    'Statement: "Should speed bumps be added outside rural primary schools along two-lane roads?"\nArguments:\nI. Yes, speed humps force oncoming cars to slow near child pedestrian crossings.\nII. No, adding one bump near a school will destroy every automobile factory in the nation.',
    OPT_STRONG,
    0,
    'Physical traffic calming near children is direct and strong (I); predicting factory collapse from school speed bumps is wild panic (II weak).',
    ['statement-argument', 'sarg-fallacies']
  ),
  buildQuestion(
    'sao-q-05',
    'Weak Fallacies: Bandwagon & Superlatives',
    'medium',
    'Statement: "Should public sector companies replace all permanent positions solely with 3-month gig contracts?"\nArguments:\nI. Yes, gig contracts allow trendy startup slogans on recruitment posters.\nII. No, universal 3-month churn undermines institutional memory and specialized skill continuity.',
    OPT_STRONG,
    1,
    'Recruiting-poster buzzwords are superficial (I weak); losing institutional continuity raises a real organizational critique (II strong).',
    ['statement-argument', 'sarg-fallacies']
  ),
  buildQuestion(
    'sao-q-06',
    'Weak Fallacies: Bandwagon & Superlatives',
    'medium',
    'Statement: "Should university admissions reserve a portion of seats for rural first-generation learners?"\nArguments:\nI. Yes, accounting for unequal secondary school access widens upward mobility fairly.\nII. No, helping rural learners guarantees every urban college shuts its library.',
    OPT_STRONG,
    0,
    'Addressing uneven educational opportunity is substantial (I strong); claiming urban libraries close is nonsense panic (II weak).',
    ['statement-argument', 'sarg-fallacies']
  ),
  buildQuestion(
    'sao-q-07',
    'Weak Fallacies: Bandwagon & Superlatives',
    'medium',
    'Statement: "Should late-night fireworks during private street weddings be restricted past 10 PM?"\nArguments:\nI. Yes, late-night noise spikes disturb hospitalized patients, infants, and elderly residents.\nII. Yes, restricting fireworks past 10 PM is the ONLY thing keeping neighborhoods peaceful permanently.',
    OPT_STRONG,
    0,
    'Sleep and patient noise harm is valid (I strong); claiming fireworks bans are the ONLY factor in peace overreaches blindly (II weak).',
    ['statement-argument', 'sarg-fallacies']
  ),
  buildQuestion(
    'sao-q-08',
    'Weak Fallacies: Bandwagon & Superlatives',
    'medium',
    'Statement: "Should passenger airlines publish full itemized baggage and seat-fee totals right on the initial search screen?"\nArguments:\nI. Yes, upfront price transparency prevents drip-pricing surprises and helps passengers compare fares fairly.\nII. No, foreign low-cost airlines love hiding extra fees on step five of checkout.',
    OPT_STRONG,
    0,
    'Consumer drip-pricing clarity is strong (I); imitating competitor fee opacity because rivals do it is weak bandwagon reasoning (II).',
    ['statement-argument', 'sarg-fallacies']
  ),
  buildQuestion(
    'sao-q-09',
    'Weak Fallacies: Bandwagon & Superlatives',
    'hard',
    'Statement: "Should regional railway zones convert older diesel shunting engines at yards to battery locomotives?"\nArguments:\nI. Yes, lower yard diesel exhaust improves air quality for stationary station workers.\nII. No, converting shunting engines is useless unless every oceanic cargo ship also converts tonight.',
    OPT_STRONG,
    0,
    'Station worker air-quality relief is valid locally (I strong); "nirvana fallacy" rejecting real local gains unless ocean shipping transforms overnight is weak (II).',
    ['statement-argument', 'sarg-fallacies']
  ),
  buildQuestion(
    'sao-q-10',
    'Weak Fallacies: Bandwagon & Superlatives',
    'hard',
    'Statement: "Should nutrition labels display added sugar in plain teaspoon equivalents on packaged snacks?"\nArguments:\nI. Yes, intuitive teaspoon visuals help busy shoppers recognize hidden sugar loads quickly.\nII. No, consumers who ask for clear labels only want to complain about snack companies.',
    OPT_STRONG,
    0,
    'Visual comprehension benefit for shoppers is sound (I strong); dismissing transparency advocates via motive attacks fails (II weak ad hominem).',
    ['statement-argument', 'sarg-fallacies']
  ),
  buildQuestion(
    'sao-q-11',
    'Weak Fallacies: Bandwagon & Superlatives',
    'hard',
    'Statement: "Should the city mandate bicycle helmets for municipal rental e-bike riders?"\nArguments:\nI. No, imposing helmet rules guarantees not a single person in the city ever goes outdoors again.\nII. Yes, Europe’s cycling magazines feature sleek helmet advertisements.',
    OPT_STRONG,
    3,
    'Apocalyptic doom (I) and foreign magazine aesthetics (II) are both weak fallacies. Neither argument is strong.',
    ['statement-argument', 'sarg-fallacies']
  ),
  buildQuestion(
    'sao-q-12',
    'Weak Fallacies: Bandwagon & Superlatives',
    'hard',
    'Statement: "Should urban green belts prohibit commercial billboard hoardings obstructing mountain views?"\nArguments:\nI. Yes, preserving scenic landscapes maintains environmental tourism appeal and visual calm.\nII. No, removing billboards is impossible because billboards generate every rupee of national GDP.',
    OPT_STRONG,
    0,
    'Preserving scenic public spaces is valid civic policy (I strong); asserting billboards produce ALL national GDP is blatant hyperbole (II weak).',
    ['statement-argument', 'sarg-fallacies']
  ),
];

const FALLACY_ARGUMENTS_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-sao-01',
    'IBPS PO Prelims',
    2022,
    'Statement: "Should all colleges across India introduce dress uniforms like primary schools?"\nArguments:\nI. Yes, several neighboring countries require college uniforms too.\nII. No, college students are adults capable of choosing appropriate attire independently.',
    OPT_STRONG,
    1,
    'Foreign imitation lacks domestic logic (I weak); respecting adult autonomy is a valid, direct objection (II strong).',
    ['statement-argument', 'sarg-fallacies', 'pyq']
  ),
  buildPYQ(
    'pyq-sao-02',
    'SSC CHSL Tier-I',
    2022,
    'Statement: "Should all new urban residential complexes mandate rainwater harvesting pits?"\nArguments:\nI. Yes, capturing monsoon roof runoff recharges depleted city groundwater tables.\nII. Yes, rainwater harvesting pits are the only way to prevent earthquakes permanently.',
    OPT_STRONG,
    0,
    'Groundwater recharge from monsoon runoff is scientifically direct (I strong); linking rainwater pits to earthquake prevention is false nonsense (II weak).',
    ['statement-argument', 'sarg-fallacies', 'pyq']
  ),
  buildPYQ(
    'pyq-sao-03',
    'RRB NTPC CBT-2',
    2021,
    'Statement: "Should public parks keep entry open free of charge throughout the year?"\nArguments:\nI. Yes, open free parks give every citizen equitable space for exercise and fresh air.\nII. No, free park benches immediately destroy every private gymnasium in the country.',
    OPT_STRONG,
    0,
    'Equitable public recreation health access (I) is strong; catastrophic claim about gym destruction fails cleanly (II weak).',
    ['statement-argument', 'sarg-fallacies', 'pyq']
  ),
  buildPYQ(
    'pyq-sao-04',
    'SBI PO Prelims',
    2023,
    'Statement: "Should strict criminal liability apply to social media executives for every unverified typo posted by any user?"\nArguments:\nI. Yes, executing company directors is popular in online comment threads.\nII. No, criminal liability for ordinary user typos disproportionately chills open digital communication.',
    OPT_STRONG,
    1,
    'Popularity in comment threads is bandwagon rhetoric (I weak); chilling disproportionate impact on communication is substantive legal reasoning (II strong).',
    ['statement-argument', 'sarg-fallacies', 'pyq']
  ),
];

// ─── Subtopic 4: Ambiguity, Hidden Falsehoods & Conditional Balance ──────────

const AMBIGUITY_CHECK_SEQUENCES: VisualSequence[] = [
  {
    id: 'sarg-ac-1',
    type: 'concept_hook',
    title: 'Detecting Ambiguity, Doubtful Premises & Disproportion',
    subtitle: 'Fine-Grained Screening for Mains Debates',
    content: {
      heroStatement:
        'Beyond obvious slogans, harder debate questions hide subtle flaws: ambiguous terms ("fix everything better"), unproven universal smears ("all officials take bribes"), and throwing out the baby with the bathwater.',
      explanation:
        'Training on proportionality and premise verification helps catch deceptive "Yes/No" statements that look calm on the surface yet rest on false assumptions.',
    },
  },
  {
    id: 'sarg-ac-2',
    type: 'relationship_viz',
    title: 'Four Subtle Argument Defects',
    subtitle: 'High-Discrimination Screening Tools',
    content: {
      heroStatement: 'Inspect these four sophisticated weaknesses tested in Banking Mains & CSAT.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Subtle Argument Screening Patterns',
        cases: [
          {
            id: 'ac-ambig',
            label: '1. Vague / Ambiguous Mechanism',
            badge: 'Undefined Outcome',
            rule: 'Promises like "fixes society naturally" without specifying HOW the action produces the claim stay Weak.',
            example: '"Yes, shifting clocks forward creates happiness across workplaces naturally."',
            color: 'navy',
          },
          {
            id: 'ac-hidden-smear',
            label: '2. False Sweeping Generalization',
            badge: 'All X Are Corrupt',
            rule: 'An argument resting on an unproven cynical blanket claim ("since zero doctors treat patients honestly") fails immediately.',
            example: '"Yes, because zero rural clerks ever verify paper vouchers honestly."',
            color: 'blue',
          },
          {
            id: 'ac-overkill',
            label: '3. Disproportionate Cure (Overkill)',
            badge: 'Burn House Down',
            rule: 'Proposing extreme abolition to fix a minor fixable flaw ("abolish all railways because one ticket clerk made an error") is Weak.',
            example: '"Yes, shut every college chemistry lab permanently because a beaker broke."',
            color: 'emerald',
          },
          {
            id: 'ac-conditional',
            label: '4. Conditioned Pragmatic Fix (Strong)',
            badge: 'Calibrated Policy',
            rule: 'Arguments specifying sensible guardrails ("No, unless accompanied by independent privacy audits") stay tightly balanced and Strong.',
            example: '"Yes, provided small farmers receive free soil-testing kits alongside fertilizer reforms."',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sarg-ac-3',
    type: 'formula_rule',
    title: 'Premise Truth & Proportionality Gate',
    subtitle: 'Never Validate Smuggled Lies',
    content: {
      heroStatement: 'Strong Requires: Valid Underlying Premise + Proportional Response',
      governingFormula: 'Argument Weak If Underlying Premise = FalseUniversal OR ExtremeOverkill',
      formulaVariables: [
        { symbol: 'Hidden Smear', meaning: 'Check if argument presumes "all X fail / cheat / refuse".' },
        { symbol: 'Overkill Test', meaning: 'Could targeted oversight solve the flaw far better than total abolition?' },
        { symbol: 'Vagueness', meaning: 'Reject blurry phrases lacking concrete cause-effect links.' },
      ],
      whenToUse: 'Use on "Should X be banned completely?" debates where targeted regulation vs total ban competes.',
      whenNotToUse: 'Do NOT dismiss an overkill criticism when the statement ITSELF explicitly proposes an extreme total ban!',
    },
  },
  {
    id: 'sarg-ac-4',
    type: 'comparison',
    title: 'Targeted Safeguard (Strong) vs Total Abolition Overkill (Weak)',
    subtitle: 'Proportionality Test',
    content: {
      heroStatement: 'Proposal: "Should all clinical medical trials using human volunteers be banned permanently?"',
      comparisonLeft: {
        title: 'Strong Counter (Proportional Reasoning)',
        items: [
          'No — halting all clinical trials blocks approval of safer, effective therapies for patients',
          'Risks in trials are addressed via strict ethics boards and informed consent rather than total bans',
          'Weighs benefits and safeguards rationally',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Weak Overkill Justification',
        items: [
          'Yes — banning every clinical trial ensures zero medical researchers ever exist anywhere',
          'Yes — because all doctors intentionally harm volunteers without consent',
          'Sweeping cynical smears disqualify the claim',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sarg-ac-5',
    type: 'exam_trap',
    title: 'Ambiguous "Can / Might" Without Mechanism',
    subtitle: 'Distinguishing Speculation From Analysis',
    content: {
      trapInsight: {
        trapName: 'Accepting Vague Feel-Good Speculation ("Yes, Might Improve Harmony")',
        fallacyExplanation:
          'Prompt asks "Should weekend school clubs be mandatory?". Argument says "Yes, spending Saturdays indoors makes teenagers globally wise automatically." Unexplained magical transitions between action and claim are Weak.',
        correctReasoning:
          'Demand an intelligible causal step ("collaborative projects build teamwork and practical communication").',
        howToEvade:
          'Ask: "Does the statement state a clear practical HOW, or merely wave at vague magic?"',
        speedRule: 'Concrete causal step = Strong; Blurry wishful leap = Weak.',
      },
    },
  },
  {
    id: 'sarg-ac-6',
    type: 'worked_example',
    title: 'Walkthrough: Premise Smear vs Proportionality',
    subtitle: 'Banking Mains Practice',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Should the government abolish all university scholarships because a few forged income certificates were detected?" Arguments: I. No, genuine needy students should not lose support for isolated frauds; strict verification targets the actual flaw. II. Yes, abolishing scholarships proves no poor student ever deserved financial help.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluate Argument I',
            explanation: 'Rejecting total abolition in favor of targeted fraud verification against isolated abuse is textbook proportionality -> Strong.',
          },
          {
            stepNumber: 2,
            title: 'Evaluate Argument II',
            explanation: 'Claiming isolated forgery proves "no poor student ever deserved help" relies on an absurd false smear -> Weak.',
          },
        ],
        finalAnswer: 'Only argument I is strong.',
      },
    },
  },
  {
    id: 'sarg-ac-7',
    type: 'active_recall',
    title: 'Active Recall: Cynical Universal Smear Check',
    subtitle: 'Spot Unproven Blankets',
    content: {
      recallChallenge: {
        prompt: 'Judge Argument I and II cleanly:',
        question:
          'Statement: "Should all traffic police checkpoints be scrapped across highways?" Argument I: Yes, because every single traffic officer spends entire shifts extorting drivers. Argument II: No, visible enforcement checkpoints deter drunk and reckless highway speeding.',
        answer: 'Only argument II is strong.',
        explanation:
          '"Every single traffic officer extorts" smuggles an unproven universal smear (I weak), whereas deterrence via visible speed/DUI checks is direct and strong (II strong).',
      },
    },
  },
  {
    id: 'sarg-ac-8',
    type: 'concept_summary',
    title: 'Summary: Proportionality & Premise Integrity',
    subtitle: 'Guard Against Deceptive Rhetoric',
    content: {
      summaryData: {
        mainConcept: 'Screening Vagueness, Sweeping Smears & Disproportionate Cures',
        governingRule:
          'Reject arguments built on blurred causes, unproven universal smears ("all X are corrupt"), or total bans against minor fixable flaws.',
        importantExample:
          'Fixing voucher leaks beats abolishing school lunches entirely — disproportionate "burn the house down" bans fail.',
        keyTakeaway:
          'Inspect both the hidden premise inside "because..." and whether the cure fits the scale of the flaw.',
      },
    },
  },
];

const AMBIGUITY_CHECK_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sarg-ac-task-1',
    type: 'conclusion_validation',
    title: 'Reject Disproportionate Abolition',
    instructions: 'For "Should all city public parks close permanently because two benches broke?", pick the Strong reply.',
    data: {
      statementContext: 'Proposal: Permanently close all public parks due to two broken benches.',
      conclusions: [
        'No, repairing two benches solves the minor maintenance issue without depriving citizens of parks.',
        'Yes, benches break daily everywhere in the universe.',
        'Yes, grass harms jogging shoes forever.',
        'No, citizens hate fresh air outdoors.',
      ],
      options: [
        { id: 'o1', text: 'No, repairing two benches solves the minor maintenance issue without depriving citizens of parks.', isCorrect: true },
        { id: 'o2', text: 'Yes, benches break daily everywhere in the universe.', isCorrect: false },
        { id: 'o3', text: 'Yes, grass harms jogging shoes forever.', isCorrect: false },
        { id: 'o4', text: 'No, citizens hate fresh air outdoors.', isCorrect: false },
      ],
      explanation: 'Pointing to targeted maintenance over total closure defeats disproportionate overkill cleanly.',
    },
  },
  {
    id: 'sarg-ac-task-2',
    type: 'fill_missing',
    title: 'Catch False Blanket Premise',
    instructions: 'Diagnose "Yes, because zero journalists ever verify a single fact before publishing."',
    data: {
      sentenceWithBlank: 'This argument fails immediately because it builds upon ___ .',
      missingOptions: [
        { id: 'f1', text: 'an unproven universal cynical generalization ("zero ever verify")', isCorrect: true },
        { id: 'f2', text: 'documented audit statistics from two newsrooms', isCorrect: false },
        { id: 'f3', text: 'a realistic cost-benefit constraint', isCorrect: false },
        { id: 'f4', text: 'practical constitutional protections', isCorrect: false },
      ],
      explanation: 'Universal smears ("zero / every single one") invalidate an argument unless rigorously proven.',
    },
  },
  {
    id: 'sarg-ac-task-3',
    type: 'conclusion_validation',
    title: 'Identify Vague Mechanism Weakness',
    instructions: 'Spot the blurry unjustified claim on "Should office cafeterias offer millet lunches twice weekly?"',
    data: {
      statementContext: 'Comparing arguments on serving millet lunches twice weekly.',
      conclusions: [
        'Yes, eating anything new on Wednesdays automatically brings instant financial wealth.',
        'Yes, adding nutritious millets widens wholesome dietary variety for employees.',
        'No, abrupt unannounced menu changes without choice may leave staff unsatisfied unless alternatives remain.',
        'Yes, diversifying procurement supports regional millet growers reliably.',
      ],
      options: [
        { id: 'o1', text: 'Yes, eating anything new on Wednesdays automatically brings instant financial wealth.', isCorrect: true },
        { id: 'o2', text: 'Yes, adding nutritious millets widens wholesome dietary variety for employees.', isCorrect: false },
        { id: 'o3', text: 'No, abrupt unannounced menu changes without choice may leave staff unsatisfied unless alternatives remain.', isCorrect: false },
        { id: 'o4', text: 'Yes, diversifying procurement supports regional millet growers reliably.', isCorrect: false },
      ],
      explanation: 'Claiming menu changes magically bring financial wealth is vague, disconnected absurdity.',
    },
  },
  {
    id: 'sarg-ac-task-4',
    type: 'match',
    title: 'Match Subtle Flaw to Correction',
    instructions: 'Pair each defective argument type with the analytical check that catches it.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"Shut all hospitals over 1 billing error"', right: 'Proportionality (Targeted audit beats total ban)' },
        { id: 'm2', left: '"All teachers refuse to explain concepts"', right: 'Premise check (Reject unproven blanket smear)' },
        { id: 'm3', left: '"Brings total harmony mystically"', right: 'Mechanism check (Demand tangible HOW)' },
        { id: 'm4', left: '"Yes, because laws must exist"', right: 'Circularity check (Needs real impact beyond tautology)' },
      ],
      explanation: 'Four clean analytical filters spot subtle weaknesses instantly.',
    },
  },
];

const AMBIGUITY_CHECK_PRACTICE: StatementArgumentSeedQuestion[] = [
  buildQuestion(
    'sai-q-01',
    'Ambiguity & Proportionality Checks',
    'easy',
    'Statement: "Should all school science laboratories be closed permanently because a student spilled harmless saline solution?"\nArguments:\nI. No, laboratory safety supervision prevents minor accidents without depriving students of hands-on science learning.\nII. Yes, all school science experiments should end forever.',
    OPT_STRONG,
    0,
    'Safety supervision preserves hands-on learning proportionally (I strong); banning all labs forever over a trivial spill is absurd overkill (II weak).',
    ['statement-argument', 'sarg-ambiguity']
  ),
  buildQuestion(
    'sai-q-02',
    'Ambiguity & Proportionality Checks',
    'easy',
    'Statement: "Should the postal department close all rural post offices immediately?"\nArguments:\nI. Yes, because not a single rural resident ever reads or receives physical parcels or letters.\nII. No, many rural pensioners and remote villages rely directly on post offices for savings and mail.',
    OPT_STRONG,
    1,
    'Claiming zero rural mail/parcel use is an unproven false absolute (I weak); highlighting rural pension/mail dependence is factual and strong (II strong).',
    ['statement-argument', 'sarg-ambiguity']
  ),
  buildQuestion(
    'sai-q-03',
    'Ambiguity & Proportionality Checks',
    'easy',
    'Statement: "Should cities ban outdoor street lighting altogether to save electricity?"\nArguments:\nI. No, abolishing street lights threatens pedestrian safety and worsens nighttime accidents and crime.\nII. Yes, replacing high-wattage bulbs with smart LED timers saves zero watts anyway.',
    OPT_STRONG,
    0,
    'Pedestrian safety and nighttime visibility risks strongly oppose total blackouts (I); claiming LED timers save zero watts is factually wrong and irrelevant (II weak).',
    ['statement-argument', 'sarg-ambiguity']
  ),
  buildQuestion(
    'sai-q-04',
    'Ambiguity & Proportionality Checks',
    'easy',
    'Statement: "Should digital biometric attendance replace paper registers for hospital nursing shifts?"\nArguments:\nI. Yes, accurate shift timestamps help verify handovers and overtime transparency automatically.\nII. Yes, because biometric scanners look futuristic and bring magical hospital peace.',
    OPT_STRONG,
    0,
    'Accurate handover/overtime records present a concrete benefit (I strong); "magical hospital peace" is vague fluff (II weak).',
    ['statement-argument', 'sarg-ambiguity']
  ),
  buildQuestion(
    'sai-q-05',
    'Ambiguity & Proportionality Checks',
    'medium',
    'Statement: "Should all passenger rail ticketing go strictly non-refundable with zero cancellation options?"\nArguments:\nI. Yes, eliminating refunds forces passengers never to face family emergencies or illness.\nII. No, total non-refundability unfairly penalizes genuine emergencies when tiered cancellation deductions suffice.',
    OPT_STRONG,
    1,
    'Claiming ticket policy prevents illness/emergencies is absurd (I weak); defending fairer tiered cancellation deductions is proportional and strong (II).',
    ['statement-argument', 'sarg-ambiguity']
  ),
  buildQuestion(
    'sai-q-06',
    'Ambiguity & Proportionality Checks',
    'medium',
    'Statement: "Should public universities abolish peer-reviewed student journals completely?"\nArguments:\nI. No, student research journals foster academic writing skills and rigorous scholarly feedback.\nII. Yes, abolishing student journals immediately boosts campus cafeteria revenue tenfold.',
    OPT_STRONG,
    0,
    'Developing research writing skills directly justifies student journals (I strong); unrelated false link to cafeteria revenue fails (II weak).',
    ['statement-argument', 'sarg-ambiguity']
  ),
  buildQuestion(
    'sai-q-07',
    'Ambiguity & Proportionality Checks',
    'medium',
    'Statement: "Should municipal inspectors demolish all street food carts permanently rather than issuing hygiene licenses?"\nArguments:\nI. Yes, every street vendor in history intentionally poisons customers daily.\nII. No, licensing and hygiene training protect food safety while preserving affordable livelihoods for vendors.',
    OPT_STRONG,
    1,
    '"Every vendor poisons customers daily" is a malicious false smear (I weak); hygiene licensing preserving safe livelihoods is balanced and strong (II).',
    ['statement-argument', 'sarg-ambiguity']
  ),
  buildQuestion(
    'sai-q-08',
    'Ambiguity & Proportionality Checks',
    'medium',
    'Statement: "Should automated AI chatbots handle every medical emergency triage call without human paramedics?"\nArguments:\nI. No, unpredictable urgent crises require nuanced human clinical judgment and immediate escalation.\nII. Yes, automated menus always speak louder than sirens.',
    OPT_STRONG,
    0,
    'Nuanced clinical judgment in urgent crises is strong (I); unrelated sound-volume comparison is trivial/weak (II).',
    ['statement-argument', 'sarg-ambiguity']
  ),
  buildQuestion(
    'sai-q-09',
    'Ambiguity & Proportionality Checks',
    'hard',
    'Statement: "Should courts mandate closed-door secret trials even for ordinary municipal traffic ticket appeals?"\nArguments:\nI. No, open public proceedings help preserve judicial transparency in routine civil and traffic disputes.\nII. Yes, because traffic judges prefer dark empty rooms.',
    OPT_STRONG,
    0,
    'Public judicial transparency directly governs ordinary dispute fairness (I strong); personal judge room preference fails completely (II weak).',
    ['statement-argument', 'sarg-ambiguity']
  ),
  buildQuestion(
    'sai-q-10',
    'Ambiguity & Proportionality Checks',
    'hard',
    'Statement: "Should employers gain unrestricted authority to read employees’ private off-duty personal family chats?"\nArguments:\nI. No, unrestricted surveillance outside work hours violates fundamental employee privacy rights unnecessarily.\nII. Yes, reading private family chats guarantees company stock prices double every Tuesday.',
    OPT_STRONG,
    0,
    'Protecting off-duty employee privacy is legally and ethically grounded (I strong); bizarre stock-price magic fails (II weak).',
    ['statement-argument', 'sarg-ambiguity']
  ),
  buildQuestion(
    'sai-q-11',
    'Ambiguity & Proportionality Checks',
    'hard',
    'Statement: "Should residential zoning ban building any ground-floor pharmacies or clinics near apartment blocks?"\nArguments:\nI. Yes, placing pharmacies anywhere near homes stops neighborhoods from looking completely blank.\nII. No, nearby clinics and pharmacies save urgent travel time for elderly residents and sick children.',
    OPT_STRONG,
    1,
    'Blank aesthetics is weak trivia (I); proximate medical/pharmacy access for emergencies is vital and strong (II).',
    ['statement-argument', 'sarg-ambiguity']
  ),
  buildQuestion(
    'sai-q-12',
    'Ambiguity & Proportionality Checks',
    'hard',
    'Statement: "Should national census surveys be suspended permanently to save paper stationery costs?"\nArguments:\nI. Yes, saving stationery funds justifies flying completely blind on population, school, and hospital planning.\nII. No, accurate census data underpins fair welfare allocation and infrastructure planning far beyond stationery costs.',
    OPT_STRONG,
    1,
    'Argument I defeats itself by mocking essential planning (weak); Argument II contrasts essential planning value proportionally against minor stationery savings (II strong).',
    ['statement-argument', 'sarg-ambiguity']
  ),
];

const AMBIGUITY_CHECK_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-sai-01',
    'IBPS PO Prelims',
    2021,
    'Statement: "Should all trade unions in public sector undertakings be banned immediately?"\nArguments:\nI. Yes, banning unions is the easiest way to make workers obey management silently.\nII. No, lawful trade unions give employees structured representation for fair working conditions and grievances.',
    OPT_STRONG,
    1,
    'Enforcing silent obedience strips employee voice unilaterally (I weak); structured grievance representation aligns with labor fairness (II strong).',
    ['statement-argument', 'sarg-ambiguity', 'pyq']
  ),
  buildPYQ(
    'pyq-sai-02',
    'SSC CGL Tier-II',
    2022,
    'Statement: "Should public sector companies replace merit-based promotions entirely with seniority-only tenure?"\nArguments:\nI. No, discounting performance/merit completely lowers incentives for initiative and innovation among high performers.\nII. Yes, rewarding seniority alone ensures younger employees work slower intentionally.',
    OPT_STRONG,
    0,
    'Lowering merit incentives is a serious organizational flaw (I strong); praising slower work makes Argument II self-defeating/weak (II weak).',
    ['statement-argument', 'sarg-ambiguity', 'pyq']
  ),
  buildPYQ(
    'pyq-sai-03',
    'SBI PO Mains',
    2022,
    'Statement: "Should university degrees stop counting attendance requirements completely across medical colleges?"\nArguments:\nI. No, hands-on clinical ward rotations require mandatory in-person supervision to ensure patient safety.\nII. Yes, reading medical slogans at midnight replaces operating-room experience.',
    OPT_STRONG,
    0,
    'Hands-on supervised clinical care directly impacts patient safety (I strong); replacing practical medicine with slogans is absurd (II weak).',
    ['statement-argument', 'sarg-ambiguity', 'pyq']
  ),
  buildPYQ(
    'pyq-sai-04',
    'OPSC CSAT',
    2023,
    'Statement: "Should digital payment apps charge extra hidden surcharges on every small rupee transfer without disclosure?"\nArguments:\nI. No, undisclosed surcharges undermine user trust and distort transparent small-value commerce.\nII. Yes, surprising users with hidden fees builds joyful loyalty.',
    OPT_STRONG,
    0,
    'Eroding trust and transparent commerce is direct and strong (I); hidden charges building joyful loyalty is contradictory nonsense (II weak).',
    ['statement-argument', 'sarg-ambiguity', 'pyq']
  ),
];

// ─── Subtopic 5: Multi-Factor Mains Debates & Systemic Trade-Offs ─────────────

const MAINS_DEBATE_SEQUENCES: VisualSequence[] = [
  {
    id: 'sarg-md-1',
    type: 'concept_hook',
    title: 'Complex Banking Mains & Ethics Debates',
    subtitle: 'Weighing Competing Systemic Principles',
    content: {
      heroStatement:
        'Modern IBPS PO Mains and UPSC CSAT debates step into AI regulation, privacy vs security, energy storage, and institutional independence — evaluate structural trade-offs cleanly.',
      explanation:
        'Complex prompts often pack two tightly balanced 20-word arguments: both may raise genuine systemic stakes, requiring calm check of directness and plausibility on each side.',
    },
  },
  {
    id: 'sarg-md-2',
    type: 'relationship_viz',
    title: 'Four Systemic Debate Frameworks',
    subtitle: 'AI, Privacy, Energy & Institutional Governance',
    content: {
      heroStatement: 'Inspect how high-level mains debate issues frame competing valid stakes.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Mains Systemic Debate Frameworks',
        cases: [
          {
            id: 'md-ai',
            label: '1. Automation & Accountability',
            badge: 'Transparency vs Speed',
            rule: 'Favoring AI/automation speed OR demanding explainable audit trails against bias are BOTH Strong when well-reasoned.',
            example: 'Credit scoring AI speeds approvals yet demands bias auditing under lending laws.',
            color: 'navy',
          },
          {
            id: 'md-privacy',
            label: '2. Privacy vs Public Oversight',
            badge: 'Rights Balance',
            rule: 'Balancing targeted investigative warrants against mass unwarranted surveillance reflects classic constitutional reasoning.',
            example: '"No, warrantless mass data scraping violates citizen privacy without judicial checks."',
            color: 'blue',
          },
          {
            id: 'md-energy',
            label: '3. Energy Transition Feasibility',
            badge: 'Intermittency & Cost',
            rule: 'Balancing decarbonization urgency against battery backup / grid stability infrastructure keeps both sides realistic.',
            example: 'Shutting firm baseload power before grid storage matures invites peak blackouts.',
            color: 'emerald',
          },
          {
            id: 'md-governance',
            label: '4. Autonomy vs Accountability',
            badge: 'Regulatory Balance',
            rule: 'Protecting central banks or universities from partisan interference while demanding financial audits forms balanced governance logic.',
            example: 'Operational independence prevents short-term election populism from printing inflation.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sarg-md-3',
    type: 'formula_rule',
    title: 'Mains Multi-Clause Evaluation Rule',
    subtitle: 'Verify Every Link Inside Long Arguments',
    content: {
      heroStatement: 'One False or Overreaching Clause Sinks a Long Multi-Clause Argument',
      governingFormula: 'Complex Argument Strong <==> All Major Premises Credible + Zero False Leaps',
      formulaVariables: [
        { symbol: 'Anchor Clause', meaning: 'Main benefit/cost mechanism stated clearly.' },
        { symbol: 'Poison Pill', meaning: 'Watch out for "thereby eliminating every problem forever" tacked onto the end!' },
        { symbol: 'Dual Parity', meaning: 'Check Argument I and Argument II completely separately before selecting Both vs One.' },
      ],
      whenToUse: 'Essential for 2-line Mains arguments carrying subtle trailing exaggerations.',
      whenNotToUse: 'Do not reject a whole realistic policy reason merely because you wish a third compromise option existed.',
    },
  },
  {
    id: 'sarg-md-4',
    type: 'comparison',
    title: 'True Balanced Trade-Off vs Hidden Poison-Pill Clause',
    subtitle: 'Reading Till the Final Word',
    content: {
      heroStatement: 'Proposal: "Should sovereign open-data portals release anonymized public health trends to universities?"',
      comparisonLeft: {
        title: 'Clean Multi-Clause Arguments',
        items: [
          'Yes — anonymized epidemiological datasets accelerate independent university outbreak forecasting',
          'No — poorly anonymized small-district tables carry re-identification risk unless differential privacy applies',
          'Every clause stays realistic, technical, and bounded',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Poison-Pill Contaminated Argument (Weak)',
        items: [
          'Yes — releasing anonymized health tables guarantees zero viral illnesses ever occur on earth',
          'Reaches strong point first, then sabotages itself with an impossible absolute guarantee at the end',
          'Reject any option ending in utopian impossibility',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sarg-md-5',
    type: 'exam_trap',
    title: 'Missing the "Poison Pill" Tacked Onto the Final Three Words',
    subtitle: 'Classic SBI PO Mains Trick',
    content: {
      trapInsight: {
        trapName: 'Accepting an Argument Whose First 15 Words Are True and Final 4 Words Say "Forever Without Fail"',
        fallacyExplanation:
          'IBPS/SBI Mains writes attractive arguments: "Yes, digital land registries simplify property checks, guaranteeing zero civil disputes ever again." Candidates read the true opening clause and stop reading before catching the fatal "guaranteeing zero ever again"!',
        correctReasoning:
          'Always read through the period: an unachievable universal guarantee turns the entire argument Weak.',
        howToEvade:
          'Scan the ending clause of long arguments specifically for absolute words ("completely forever", "no chance anywhere").',
        speedRule: '90% reasonable + 10% impossible guarantee = 100% WEAK.',
      },
    },
  },
  {
    id: 'sarg-md-6',
    type: 'worked_example',
    title: 'Walkthrough: Central Bank Autonomy Debate',
    subtitle: 'Governance Trade-Offs',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Should statutory inflation-targeting authority remain insulated from short-term electoral political direction?" Arguments: I. Yes, insulating interest-rate decisions prevents short-term populist pre-election rate cuts that fuel inflation. II. No, monetary policy carries deep employment impacts, requiring transparent parliamentary accountability rather than total opacity.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluate Argument I',
            explanation: 'Preventing time-inconsistent populist inflation spikes is foundational monetary economics -> Strong.',
          },
          {
            stepNumber: 2,
            title: 'Evaluate Argument II',
            explanation: 'Citing employment trade-offs and democratic transparency requirements raises a classic institutional balance point -> Strong.',
          },
        ],
        finalAnswer: 'Both arguments I and II are strong.',
      },
    },
  },
  {
    id: 'sarg-md-7',
    type: 'active_recall',
    title: 'Active Recall: Spotting the Trailing Poison Pill',
    subtitle: 'Full-Sentence Read Check',
    content: {
      recallChallenge: {
        prompt: 'Inspect carefully till the very last word:',
        question:
          'Question: "Should public transit buses adopt electric drivetrains across clean-air zones?" Argument I: Yes, battery buses cut roadside nitrogen-oxide fumes and quiet city streets, thereby permanently curing every genetic ailment on earth. Argument II: No, electric fleet upgrades require upgrading depot high-voltage chargers alongside bus purchases.',
        answer: 'Only argument II is strong.',
        explanation:
          'Argument I ruins a valid environmental point with the absurd poison-pill ending ("curing every genetic ailment on earth"), whereas Argument II highlights real depot-charging infrastructure costs cleanly.',
      },
    },
  },
  {
    id: 'sarg-md-8',
    type: 'concept_summary',
    title: 'Summary: Mains Systemic Debate Mastery',
    subtitle: 'Precision End-to-End',
    content: {
      summaryData: {
        mainConcept: 'Multi-Clause Systemic Trade-Offs & Poison-Pill Detection',
        governingRule:
          'Evaluate every clause from start to finish; validate competing economic/rights principles together when each holds independently.',
        importantExample:
          'Privacy vs emergency triage and grid storage vs rapid coal exit both yield Strong-vs-Strong balanced debates.',
        keyTakeaway:
          'Never stop reading before the final clause — one impossible guarantee contaminates the entire argument.',
      },
    },
  },
];

const MAINS_DEBATE_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sarg-md-task-1',
    type: 'conclusion_validation',
    title: 'Catch Trailing Poison Pill',
    instructions: 'Identify why the first option fails despite starting plausibly.',
    data: {
      statementContext: 'Proposal: Mandate independent fairness audits on automated credit-scoring algorithms.',
      conclusions: [
        'Yes, fairness audits detect proxy discrimination, guaranteeing 100% of borrowers never default again.',
        'Yes, independent audits help catch hidden demographic bias inside opaque lending models.',
        'No, auditing proprietary algorithms requires careful trade-secret protections so models are not exposed publicly.',
        'No, small community lenders may face compliance costs unless streamlined audit templates exist.',
      ],
      options: [
        { id: 'o1', text: 'Yes, fairness audits detect proxy discrimination, guaranteeing 100% of borrowers never default again.', isCorrect: true },
        { id: 'o2', text: 'Yes, independent audits help catch hidden demographic bias inside opaque lending models.', isCorrect: false },
        { id: 'o3', text: 'No, auditing proprietary algorithms requires careful trade-secret protections so models are not exposed publicly.', isCorrect: false },
        { id: 'o4', text: 'No, small community lenders may face compliance costs unless streamlined audit templates exist.', isCorrect: false },
      ],
      explanation: 'Auditing algorithmic bias never guarantees 100% zero borrower defaults — classic poison-pill trap.',
    },
  },
  {
    id: 'sarg-md-task-2',
    type: 'conclusion_validation',
    title: 'Validate Privacy vs Security Trade-Off',
    instructions: 'Check what makes a balanced counter-argument Strong against mandatory universal decryption backdoors.',
    data: {
      statementContext: 'Debate: "Should all consumer messaging apps break end-to-end encryption with universal backdoors?"',
      conclusions: [
        'No, weakening encryption via universal backdoors exposes ordinary citizens and banks to cyber-theft.',
        'Yes, because hackers ignore encrypted networks completely.',
        'No, smartphones cannot display blue bubbles under decryption.',
        'Yes, privacy has zero legal value globally.',
      ],
      options: [
        { id: 'o1', text: 'No, weakening encryption via universal backdoors exposes ordinary citizens and banks to cyber-theft.', isCorrect: true },
        { id: 'o2', text: 'Yes, because hackers ignore encrypted networks completely.', isCorrect: false },
        { id: 'o3', text: 'No, smartphones cannot display blue bubbles under decryption.', isCorrect: false },
        { id: 'o4', text: 'Yes, privacy has zero legal value globally.', isCorrect: false },
      ],
      explanation: 'Highlighting systemic cybersecurity vulnerability caused by weakening encryption is rigorous technical policy reasoning.',
    },
  },
  {
    id: 'sarg-md-task-3',
    type: 'fill_missing',
    title: 'Evaluate Clean-Grid Storage Constraint',
    instructions: 'Complete the practical bottleneck objection on instantaneous baseload shutdown.',
    data: {
      sentenceWithBlank:
        'Shutting down all dispatchable thermal plants tonight without mature ___ threatens evening grid stability.',
      missingOptions: [
        { id: 'f1', text: 'utility-scale battery storage or firm backup generation', isCorrect: true },
        { id: 'f2', text: 'painted turbine blades in matching shades', isCorrect: false },
        { id: 'f3', text: 'unregulated cryptocurrency mining warehouses', isCorrect: false },
        { id: 'f4', text: 'free neon billboards along highways', isCorrect: false },
      ],
      explanation: 'Addressing grid intermittency engineering makes an energy transition argument strong rather than obstructionist.',
    },
  },
  {
    id: 'sarg-md-task-4',
    type: 'match',
    title: 'Pair Systemic Issue With Strong Counterweight',
    instructions: 'Match each technology/governance debate topic with a grounded opposing argument.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Algorithmic Hiring Filters', right: 'Risk amplifying historical demographic bias silently' },
        { id: 'm2', left: 'Cashless Only Retail Laws', right: 'Exclude unbanked and power-outage transactions' },
        { id: 'm3', left: 'Open Sovereign Health Data', right: 'Needs strict re-identification safeguards' },
        { id: 'm4', left: 'Instant Coal Baseload Shutdown', right: 'Risks peak evening outages without grid storage' },
      ],
      explanation: 'Matching domains with concrete systemic risks cements Mains debate mastery.',
    },
  },
];

const MAINS_DEBATE_PRACTICE: StatementArgumentSeedQuestion[] = [
  buildQuestion(
    'sau-q-01',
    'Mains Systemic Policy Debates',
    'easy',
    'Statement: "Should automated facial-recognition cameras be installed at all municipal primary schools?"\nArguments:\nI. Yes, automated entry alerts can help monitor unauthorized intrusions onto school grounds.\nII. No, continuous biometric tracking of children raises serious data-security and privacy governance concerns.',
    OPT_STRONG,
    2,
    'Campus security intrusion control (I) vs child biometric data privacy governance (II) are both valid modern policy considerations. Both strong.',
    ['statement-argument', 'sarg-mains-debate']
  ),
  buildQuestion(
    'sau-q-02',
    'Mains Systemic Policy Debates',
    'easy',
    'Statement: "Should digital retail merchants be penalized for charging higher prices on smartphones vs desktop browsers?"\nArguments:\nI. Yes, hidden device-based price discrimination erodes consumer pricing fairness.\nII. Yes, prohibiting device-based pricing ensures zero smartphone ever needs battery charging again.',
    OPT_STRONG,
    0,
    'Consumer fairness against opaque price discrimination is strong (I); battery claims are absurd poison pills (II weak).',
    ['statement-argument', 'sarg-mains-debate']
  ),
  buildQuestion(
    'sau-q-03',
    'Mains Systemic Policy Debates',
    'easy',
    'Statement: "Should emergency disaster funds be triggered automatically via verified rainfall/satellite triggers rather than slow manual damage surveys?"\nArguments:\nI. Yes, parametric satellite triggers speed relief cash directly to affected farmers within days.\nII. No, rigid automated thresholds risk missing localized flash-flood or hail losses invisible on coarse grids.',
    OPT_STRONG,
    2,
    'Speed of relief payouts (I) vs parametric basis-risk gaps (II) capture exact real-world disaster finance trade-offs. Both strong.',
    ['statement-argument', 'sarg-mains-debate']
  ),
  buildQuestion(
    'sau-q-04',
    'Mains Systemic Policy Debates',
    'easy',
    'Statement: "Should sovereign infrastructure contracts mandate open disclosure of environmental impact studies before construction?"\nArguments:\nI. Yes, public scientific scrutiny helps spot flood-plain or forest hazards before irreversible construction starts.\nII. No, keeping engineering reports secret guarantees rivers automatically stop flooding.',
    OPT_STRONG,
    0,
    'Early independent environmental scrutiny is strong governance (I); secrecy stopping floods magically is nonsensical (II weak).',
    ['statement-argument', 'sarg-mains-debate']
  ),
  buildQuestion(
    'sau-q-05',
    'Mains Systemic Policy Debates',
    'medium',
    'Statement: "Should retail investors be required to clear a short financial-risk literacy quiz before trading leveraged derivatives?"\nArguments:\nI. Yes, ensuring minimum comprehension of leverage loss risks protects inexperienced savers from sudden ruin.\nII. No, excessive friction portals could push retail liquidity toward unregulated offshore platforms.',
    OPT_STRONG,
    2,
    'Investor protection against complex leverage loss (I) vs regulatory arbitrage driving users to unregulated platforms (II) are both authentic financial-regulation points. Both strong.',
    ['statement-argument', 'sarg-mains-debate']
  ),
  buildQuestion(
    'sau-q-06',
    'Mains Systemic Policy Debates',
    'medium',
    'Statement: "Should generative AI training firms disclose whether copyrighted public news archives entered training sets?"\nArguments:\nI. Yes, dataset transparency enables fair licensing attribution and accountability for rights holders.\nII. No, disclosing training provenance instantly erases all mathematics textbooks nationwide.',
    OPT_STRONG,
    0,
    'Licensing accountability and IP attribution directly matter (I strong); erasing math textbooks is absurd catastrophizing (II weak).',
    ['statement-argument', 'sarg-mains-debate']
  ),
  buildQuestion(
    'sau-q-07',
    'Mains Systemic Policy Debates',
    'medium',
    'Statement: "Should urban hospitals establish strict cyber-isolation airgaps on life-support networks even if remote cloud dashboards slow down?"\nArguments:\nI. Yes, air-gapping critical life-support monitors shields ICU care from external ransomware lockouts.\nII. No, complete network isolation blocks legitimate real-time specialist telemetry alerts across ICU wards.',
    OPT_STRONG,
    2,
    'Ransomware safety on life-support systems (I) vs losing real-time telemetry alerts (II) represent a genuine hospital engineering dilemma. Both strong.',
    ['statement-argument', 'sarg-mains-debate']
  ),
  buildQuestion(
    'sau-q-08',
    'Mains Systemic Policy Debates',
    'medium',
    'Statement: "Should all national research grant applications undergo anonymized review stripping author names and institution prestige?"\nArguments:\nI. Yes, double-blind screening focuses funding panels on proposal quality rather than famous university branding.\nII. No, blinding institution names makes checking whether an applicant possesses essential specialized lab facilities harder.',
    OPT_STRONG,
    2,
    'Mitigating prestige bias (I) vs verifying lab capability feasibility (II) reflect real scientific peer-review trade-offs. Both strong.',
    ['statement-argument', 'sarg-mains-debate']
  ),
  buildQuestion(
    'sau-q-09',
    'Mains Systemic Policy Debates',
    'hard',
    'Statement: "Should municipal transit authorities contract private operators strictly under on-time performance incentives rather than gross kilometre fees?"\nArguments:\nI. Yes, tying payouts to punctuality aligns contractor operations with passenger reliability, preventing ghost runs.\nII. Yes, punctuality bonuses guarantee buses can fly cleanly above monsoon road traffic automatically.',
    OPT_STRONG,
    0,
    'Aligning payouts with commuter punctuality is sound procurement policy (I strong); buses flying above traffic is an absurd poison pill (II weak).',
    ['statement-argument', 'sarg-mains-debate']
  ),
  buildQuestion(
    'sau-q-10',
    'Mains Systemic Policy Debates',
    'hard',
    'Statement: "Should large social platforms face mandatory algorithmic transparency audits regarding election-season content amplification?"\nArguments:\nI. Yes, independent audits clarify whether automated feeds disproportionately amplify false election claims.\nII. No, forcing full disclosure of ranking weights risks enabling malicious spammers to game engagement algorithms.',
    OPT_STRONG,
    2,
    'Public election integrity oversight (I) vs adversarial spam gaming of disclosed weights (II) are both sharp platform-governance arguments. Both strong.',
    ['statement-argument', 'sarg-mains-debate']
  ),
  buildQuestion(
    'sau-q-11',
    'Mains Systemic Policy Debates',
    'hard',
    'Statement: "Should coastal port expansion strictly require restoring twice the area of mangrove wetlands disturbed?"\nArguments:\nI. Yes, net-positive mangrove restoration preserves storm-surge buffering and fisheries breeding grounds.\nII. No, every ocean port anywhere works purely on deserts with zero coastline.',
    OPT_STRONG,
    0,
    'Storm-surge buffering and nursery preservation directly defend offset mandates (I strong); ports on deserts is geographic nonsense (II weak).',
    ['statement-argument', 'sarg-mains-debate']
  ),
  buildQuestion(
    'sau-q-12',
    'Mains Systemic Policy Debates',
    'hard',
    'Statement: "Should central digital currencies carry strict offline-wallet caps enabling small cash-like payments during blackouts?"\nArguments:\nI. Yes, offline caps preserve retail inclusion in rural areas experiencing cellular network drops.\nII. No, high uncapped offline limits without real-time ledger checks heighten double-spending counterfeiting risks.',
    OPT_STRONG,
    2,
    'Resilient inclusion during network outages (I) vs double-spending security limits if caps fail (II) frame CBDC engineering accurately. Both strong.',
    ['statement-argument', 'sarg-mains-debate']
  ),
];

const MAINS_DEBATE_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-sau-01',
    'SBI PO Mains',
    2022,
    'Statement: "Should artificial intelligence tools replace human loan officers completely in approving MSME rural credit?"\nArguments:\nI. No, rural micro-enterprises often lack formal digital records, requiring contextual human cash-flow evaluation.\nII. Yes, automated underwriting relies purely on bright screen borders.',
    OPT_STRONG,
    0,
    'Evaluating contextual rural cash flows where formal digital records are scarce is strong (I); screen border color is absurdly trivial (II weak).',
    ['statement-argument', 'sarg-mains-debate', 'pyq']
  ),
  buildPYQ(
    'pyq-sau-02',
    'IBPS PO Mains',
    2023,
    'Statement: "Should major e-commerce marketplaces be prohibited from owning private-label brands that compete directly against third-party platform sellers?"\nArguments:\nI. Yes, platforms controlling search algorithms face conflicts of interest favoring their own private labels over independent sellers.\nII. No, private-label competition often delivers lower-priced everyday essentials to budget consumers.',
    OPT_STRONG,
    2,
    'Antitrust conflict-of-interest over search ranking (I) vs lower consumer prices from store-brand competition (II) are both cornerstone competition-law arguments. Both strong.',
    ['statement-argument', 'sarg-mains-debate', 'pyq']
  ),
  buildPYQ(
    'pyq-sau-03',
    'SSC CGL Tier-II',
    2023,
    'Statement: "Should high-speed bullet trains replace all low-cost overnight sleeper trains permanently?"\nArguments:\nI. Yes, higher train speeds dramatically shrink inter-city daytime travel duration.\nII. No, eliminating affordable overnight sleeper trains prices out millions of budget and migrant rail travelers.',
    OPT_STRONG,
    2,
    'Inter-city speed advantage (I) vs affordability exclusion of millions of budget commuters (II) represent two powerful transport policy points. Both strong.',
    ['statement-argument', 'sarg-mains-debate', 'pyq']
  ),
  buildPYQ(
    'pyq-sau-04',
    'UPSC CSAT',
    2022,
    'Statement: "Should personal genomic health data uploaded to private consumer wellness apps receive strict medical-grade privacy regulation?"\nArguments:\nI. Yes, genetic data is immutable and unencrypted leaks expose lifelong medical and family discrimination risks.\nII. No, genetic traits change every Tuesday whenever apps update logos.',
    OPT_STRONG,
    0,
    'Immutability and family discrimination risks strongly demand medical-grade safeguards (I strong); changing genetics on Tuesday is nonsense (II weak).',
    ['statement-argument', 'sarg-mains-debate', 'pyq']
  ),
];

// ─── Subtopic Bundle Registry ─────────────────────────────────────────────────

export interface StatementArgumentSubtopicBundle {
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
  practiceQuestions: StatementArgumentSeedQuestion[];
  pyqs: PYQItem[];
  tagSlugs: string[];
}

export const STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES: Record<
  StatementArgumentSubtopicKey,
  StatementArgumentSubtopicBundle
> = {
  strong_vs_weak_argument_fundamentals: {
    nodeId: SARG_NS_UUIDS.strong_vs_weak_argument_fundamentals.nodeId,
    slug: 'strong_vs_weak_argument_fundamentals',
    title: 'Strong vs Weak Argument Fundamentals',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Argument/strong_vs_weak_argument_fundamentals',
    serialNumber: '01.02.06.01',
    lessonId: SARG_NS_UUIDS.strong_vs_weak_argument_fundamentals.lessonId,
    topicId: SARG_NS_UUIDS.strong_vs_weak_argument_fundamentals.topicId,
    summary:
      'Direct mechanism linkage, independent Yes/No scoring, and separating real impact from circular fluff.',
    sequences: FUNDAMENTALS_SEQUENCES,
    tasks: FUNDAMENTALS_TASKS,
    practiceQuestions: FUNDAMENTALS_PRACTICE,
    pyqs: FUNDAMENTALS_PYQS,
    tagSlugs: ['statement-argument', 'sarg-fundamentals', 'statement-argument-format'],
  },
  scientific_economic_and_policy_arguments: {
    nodeId: SARG_NS_UUIDS.scientific_economic_and_policy_arguments.nodeId,
    slug: 'scientific_economic_and_policy_arguments',
    title: 'Economic, Environmental & Policy Trade-Offs',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Argument/scientific_economic_and_policy_arguments',
    serialNumber: '01.02.06.02',
    lessonId: SARG_NS_UUIDS.scientific_economic_and_policy_arguments.lessonId,
    topicId: SARG_NS_UUIDS.scientific_economic_and_policy_arguments.topicId,
    summary:
      'Fiscal constraints, negative externalities, unintended market distortions, and symmetric cost-benefit arguments.',
    sequences: POLICY_TRADEOFF_SEQUENCES,
    tasks: POLICY_TRADEOFF_TASKS,
    practiceQuestions: POLICY_TRADEOFF_PRACTICE,
    pyqs: POLICY_TRADEOFF_PYQS,
    tagSlugs: ['statement-argument', 'sarg-policy-tradeoffs', 'statement-argument-format'],
  },
  ambiguous_superlative_and_bandwagon_fallacies: {
    nodeId: SARG_NS_UUIDS.ambiguous_superlative_and_bandwagon_fallacies.nodeId,
    slug: 'ambiguous_superlative_and_bandwagon_fallacies',
    title: 'Weak Fallacies: Bandwagon, Superlatives & False Comparison',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Argument/ambiguous_superlative_and_bandwagon_fallacies',
    serialNumber: '01.02.06.03',
    lessonId: SARG_NS_UUIDS.ambiguous_superlative_and_bandwagon_fallacies.lessonId,
    topicId: SARG_NS_UUIDS.ambiguous_superlative_and_bandwagon_fallacies.topicId,
    summary:
      'Eliminating foreign imitation fallacies, "only way" extremes, slippery-slope panic, and motive attacks.',
    sequences: FALLACY_ARGUMENTS_SEQUENCES,
    tasks: FALLACY_ARGUMENTS_TASKS,
    practiceQuestions: FALLACY_ARGUMENTS_PRACTICE,
    pyqs: FALLACY_ARGUMENTS_PYQS,
    tagSlugs: ['statement-argument', 'sarg-fallacies', 'statement-argument-format'],
  },
  presupposed_conditional_and_ambiguity_checks: {
    nodeId: SARG_NS_UUIDS.presupposed_conditional_and_ambiguity_checks.nodeId,
    slug: 'presupposed_conditional_and_ambiguity_checks',
    title: 'Ambiguity, False Premises & Proportionality Checks',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Argument/presupposed_conditional_and_ambiguity_checks',
    serialNumber: '01.02.06.04',
    lessonId: SARG_NS_UUIDS.presupposed_conditional_and_ambiguity_checks.lessonId,
    topicId: SARG_NS_UUIDS.presupposed_conditional_and_ambiguity_checks.topicId,
    summary:
      'Catching smuggled false smears, blurred undefined benefits, and disproportionate total-ban overkill.',
    sequences: AMBIGUITY_CHECK_SEQUENCES,
    tasks: AMBIGUITY_CHECK_TASKS,
    practiceQuestions: AMBIGUITY_CHECK_PRACTICE,
    pyqs: AMBIGUITY_CHECK_PYQS,
    tagSlugs: ['statement-argument', 'sarg-ambiguity', 'statement-argument-format'],
  },
  multi_issue_critical_and_mains_debate: {
    nodeId: SARG_NS_UUIDS.multi_issue_critical_and_mains_debate.nodeId,
    slug: 'multi_issue_critical_and_mains_debate',
    title: 'Multi-Factor Mains Debates & Systemic Trade-Offs',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Argument/multi_issue_critical_and_mains_debate',
    serialNumber: '01.02.06.05',
    lessonId: SARG_NS_UUIDS.multi_issue_critical_and_mains_debate.lessonId,
    topicId: SARG_NS_UUIDS.multi_issue_critical_and_mains_debate.topicId,
    summary:
      'AI, privacy, energy storage, and governance trade-offs plus catching trailing "poison-pill" guarantees.',
    sequences: MAINS_DEBATE_SEQUENCES,
    tasks: MAINS_DEBATE_TASKS,
    practiceQuestions: MAINS_DEBATE_PRACTICE,
    pyqs: MAINS_DEBATE_PYQS,
    tagSlugs: ['statement-argument', 'sarg-mains-debate', 'statement-argument-format'],
  },
};

export const ALL_STATEMENT_ARGUMENT_PRACTICE_QUESTIONS: StatementArgumentSeedQuestion[] =
  Object.values(STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES).flatMap((b) => b.practiceQuestions);

export const ALL_STATEMENT_ARGUMENT_PYQS: PYQItem[] = Object.values(
  STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveStatementArgumentSubtopicKey(
  titleOrPath: string
): StatementArgumentSubtopicKey | null {
  const s = titleOrPath.toLowerCase();
  if (
    s.includes('04_critical_reasoning') ||
    s.includes('argument_evaluation') ||
    s.includes('strengthen_argument') ||
    s.includes('weaken_argument')
  ) {
    return null;
  }
  if (
    s.includes('strong_vs_weak_argument_fundamentals') ||
    s.includes('strong vs weak argument fundamentals')
  ) {
    return 'strong_vs_weak_argument_fundamentals';
  }
  if (
    s.includes('scientific_economic_and_policy_arguments') ||
    s.includes('economic, environmental & policy trade-offs')
  ) {
    return 'scientific_economic_and_policy_arguments';
  }
  if (
    s.includes('ambiguous_superlative_and_bandwagon_fallacies') ||
    s.includes('weak fallacies: bandwagon')
  ) {
    return 'ambiguous_superlative_and_bandwagon_fallacies';
  }
  if (
    s.includes('presupposed_conditional_and_ambiguity_checks') ||
    s.includes('ambiguity, false premises & proportionality')
  ) {
    return 'presupposed_conditional_and_ambiguity_checks';
  }
  if (
    s.includes('multi_issue_critical_and_mains_debate') ||
    s.includes('multi-factor mains debates')
  ) {
    return 'multi_issue_critical_and_mains_debate';
  }
  return null;
}

export function getStatementArgumentQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  explanation: string | null;
  correctOptionId: string;
} | null {
  const practice = ALL_STATEMENT_ARGUMENT_PRACTICE_QUESTIONS.find((q) => q.id === questionId);
  if (practice) {
    return {
      isCorrect: practice.correct_option_id === selectedOptionId,
      explanation: practice.explanation,
      correctOptionId: practice.correct_option_id,
    };
  }
  const pyq = ALL_STATEMENT_ARGUMENT_PYQS.find((q) => q.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: pyq.correct_option_id === selectedOptionId,
      explanation: pyq.explanation ?? null,
      correctOptionId: pyq.correct_option_id,
    };
  }
  return null;
}
