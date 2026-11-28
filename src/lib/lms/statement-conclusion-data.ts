import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface StatementConclusionSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type StatementConclusionSubtopicKey =
  | 'direct_implication_and_restatement'
  | 'universal_extreme_quantifiers_and_scope'
  | 'implicit_advice_and_policy_conclusions'
  | 'either_or_and_dual_negation_conclusions'
  | 'multi_premise_passage_and_csat_inference';

const SC_NS_UUIDS = {
  direct_implication_and_restatement: {
    nodeId: 'a2000444-1111-4111-8111-111111111101',
    lessonId: 'a2000444-1111-4111-8111-222222222101',
    topicId: 'a2000444-1111-4111-8111-333333333101',
  },
  universal_extreme_quantifiers_and_scope: {
    nodeId: 'a2000444-1111-4111-8111-111111111102',
    lessonId: 'a2000444-1111-4111-8111-222222222102',
    topicId: 'a2000444-1111-4111-8111-333333333102',
  },
  implicit_advice_and_policy_conclusions: {
    nodeId: 'a2000444-1111-4111-8111-111111111103',
    lessonId: 'a2000444-1111-4111-8111-222222222103',
    topicId: 'a2000444-1111-4111-8111-333333333103',
  },
  either_or_and_dual_negation_conclusions: {
    nodeId: 'a2000444-1111-4111-8111-111111111104',
    lessonId: 'a2000444-1111-4111-8111-222222222104',
    topicId: 'a2000444-1111-4111-8111-333333333104',
  },
  multi_premise_passage_and_csat_inference: {
    nodeId: 'a2000444-1111-4111-8111-111111111105',
    lessonId: 'a2000444-1111-4111-8111-222222222105',
    topicId: 'a2000444-1111-4111-8111-333333333105',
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
): StatementConclusionSeedQuestion {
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

const OPT_STD: [string, string, string, string] = [
  'Only conclusion I follows',
  'Only conclusion II follows',
  'Both conclusions I and II follow',
  'Neither conclusion I nor II follows',
];

const OPT_EITHER: [string, string, string, string] = [
  'Only conclusion I follows',
  'Only conclusion II follows',
  'Either conclusion I or II follows',
  'Neither conclusion I nor II follows',
];

// ─── Chapter Overview Slides & Tasks (Statement & Conclusion) ─────────────────

export const STATEMENT_CONCLUSION_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'sc-ch-1',
    type: 'concept_hook',
    title: 'Closed-World Deductive Judgment',
    subtitle: 'What Follows Strictly From What Is Stated',
    content: {
      heroStatement:
        'A Conclusion is NOT an advice, wish, or real-world guess: it is a factual result that MUST hold true strictly inside the universe defined by the given statement.',
      explanation:
        'Even if a candidate statement clashes with everyday knowledge, treat the printed premise as 100% absolute truth and accept only conclusions proved without outside leaps.',
    },
  },
  {
    id: 'sc-ch-2',
    type: 'relationship_viz',
    title: 'The Four Pillars of Statement–Conclusion Logic',
    subtitle: 'Core Rules Across SSC, Banking & CSAT',
    content: {
      heroStatement:
        'Explore the four structural tests governing every Statement & Conclusion item.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'All Statement-Conclusion Governing Cases',
        cases: [
          {
            id: 'sc-case-1',
            label: '1. Closed-Universe Rule',
            badge: 'Zero Outside Fact',
            rule: 'Reject any conclusion introducing external entities, moral preaching, or unstated statistics not anchored inside the premise.',
            example: '"Country X raised fuel duty" cannot conclude "Public transport fares in Country X doubled" without fare data.',
            color: 'navy',
          },
          {
            id: 'sc-case-2',
            label: '2. Extreme Modifier Trap',
            badge: 'Only / All / Never',
            rule: 'Words like "all", "always", "never", "only", and "none" make claims brittle: if the premise states "some" or "many", extreme generalizations always fail.',
            example: '"Regular reading improves focus" cannot yield "Reading is the ONLY way to build focus."',
            color: 'blue',
          },
          {
            id: 'sc-case-3',
            label: '3. Conditional Asymmetry',
            badge: 'A => B !=> B => A',
            rule: 'From "If A, then B", you can deduce the contrapositive "If not B, then not A", NEVER the converse "If B, then A".',
            example: '"If it rains heavily, flights pause" implies paused non-rainy flights may still occur for fog.',
            color: 'emerald',
          },
          {
            id: 'sc-case-4',
            label: '4. Either-Or Exhaustion',
            badge: 'Mutually Exclusive Split',
            rule: 'When neither outcome is confirmed alone, two complementary exhaustives sharing identical scope form a valid Either-Or conclusion.',
            example: '"Match result depends solely on Team A batting cleanly or bowling tightly" splits across uncertain outcome cases.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sc-ch-3',
    type: 'formula_rule',
    title: 'The Three-Gate Conclusion Filter',
    subtitle: 'Evaluate Every Conclusion Systematically',
    content: {
      heroStatement: 'Strict Entailment = Direct Link + Proportional Scope + Zero Action Advice',
      governingFormula: 'Conclusion Follows <==> (Premise True => Conclusion Necessarily True)',
      formulaVariables: [
        { symbol: 'Direct Link', meaning: 'Conclusion concepts derive straight from stated terms/synonyms.' },
        { symbol: 'Scope Check', meaning: 'Quantifiers (some/many/all) and certainty do not exceed the premise.' },
        { symbol: 'Tone Check', meaning: 'Reject remedial recommendations ("Government should...") — those belong to Course of Action, not Conclusion!' },
      ],
      whenToUse: 'Run every candidate conclusion through all three gates before marking "follows".',
      whenNotToUse: 'Never judge a conclusion as true merely because it sounds socially desirable or common-sensical.',
    },
  },
  {
    id: 'sc-ch-4',
    type: 'comparison',
    title: 'Conclusion vs Assumption vs Course of Action',
    subtitle: 'Preventing Cross-Chapter Confusion',
    content: {
      heroStatement: 'Know Exactly Which Direction Reasoning Moves',
      comparisonLeft: {
        title: 'Valid Conclusion (Forward Result)',
        items: [
          'Flows FORWARD out of the statement facts as a logical outcome',
          'Supported directly by evidence printed in the prompt',
          'Remains true under EVERY scenario obeying the statement',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Assumption / Advice (Backward / Remedial Trap)',
        items: [
          'Assumptions sit BEHIND the statement (unstated beliefs taken for granted)',
          'Courses of Action use "should / must / ban" to fix a future problem',
          'Neither should be marked true when only logical Conclusions are asked',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sc-ch-5',
    type: 'exam_trap',
    title: 'Three Classic Statement–Conclusion Fallacies',
    subtitle: 'Most Frequent Score Leaks',
    content: {
      trapInsight: {
        trapName: 'Converse Fallacy & Moral Preaching ("Should" Conclusions)',
        fallacyExplanation:
          'When a statement reads "All hard-working candidates clear Stage 1" or "Plastic waste harms marine life", students accept "Whoever cleared Stage 1 worked hard" (illegal converse) or "Government should ban plastic tomorrow" (Course of Action rather than conclusion).',
        correctReasoning:
          'Forward implication A => B guarantees only its contrapositive (~B => ~A) and particular conversion ("Some Stage 1 qualifiers worked hard" ONLY if non-empty, safer: ~B => ~A), never its converse.',
        howToEvade:
          'Cross out any conclusion starting with "should/must solve" unless the premise already imposes an imperative rule.',
        speedRule: 'Highlight extreme words ("only", "always", "every", "never") immediately — 85% of the time they disqualify the conclusion.',
      },
    },
  },
  {
    id: 'sc-ch-6',
    type: 'worked_example',
    title: 'Walkthrough: SSC / Banking Dual Conclusion Check',
    subtitle: 'Filtering Scope & Over-Generalization',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Since joining Coach Rao’s sprint camp, Aarav reduced his 100m timing from 11.4s to 10.7s." Conclusions: I. Aarav improved his 100m speed after joining the camp. II. Coach Rao turns every sprinter into a sub-11-second runner.',
        steps: [
          {
            stepNumber: 1,
            title: 'Test Conclusion I against timeline & numbers',
            explanation: 'Reducing 100m race time from 11.4s to 10.7s directly equals covering the distance faster -> I strictly follows.',
          },
          {
            stepNumber: 2,
            title: 'Test Conclusion II against extreme quantifier ("every sprinter")',
            explanation: 'One runner’s improvement cannot generalize to "every sprinter" -> II fails scope check.',
          },
        ],
        finalAnswer: 'Only conclusion I follows.',
      },
    },
  },
  {
    id: 'sc-ch-7',
    type: 'active_recall',
    title: 'Active Recall: Conditional Converse Test',
    subtitle: 'Instant Implication Drill',
    content: {
      recallChallenge: {
        prompt: 'Judge whether either conclusion necessarily follows:',
        question:
          'Statement: "Only residents holding valid gate passes are permitted inside Complex B." Conclusion I: Every pass-holder stays inside Complex B. Conclusion II: Anyone without a valid gate pass is not permitted inside Complex B.',
        hint: '"Only A are allowed in B" translates to: Permitted in B => Holds valid gate pass.',
        answer: 'Only conclusion II follows.',
        explanation:
          'Holding a pass is a NECESSARY condition for entry (no pass -> no entry, II follows), NOT a requirement forcing every pass-holder to remain inside (I fails).',
      },
    },
  },
  {
    id: 'sc-ch-8',
    type: 'concept_summary',
    title: 'Statement & Conclusion Mastery Blueprint',
    subtitle: 'Four Pillars of Deduction',
    content: {
      summaryData: {
        mainConcept: 'Strict Deductive Entailment Without External Assumptions',
        governingRule:
          'Accept only claims forced by the stated words; reject extreme modifiers, illegal converses, and unstated external comparisons.',
        importantExample:
          '"Only residents with passes may enter" guarantees "Non-pass holders cannot enter", NOT "Every pass holder enters."',
        keyTakeaway:
          'Ask yourself: "Can the statement still be 100% true while this conclusion is false?" If yes, REJECT it.',
      },
    },
  },
];

export const STATEMENT_CONCLUSION_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sc-ch-task-1',
    type: 'match',
    title: 'Match Modifier Phrase to Logical Validity',
    instructions: 'Pair each conclusion trait with its deductive verdict.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Valid Contrapositive (~B => ~A)', right: 'Follows strictly from If A then B' },
        { id: 'm2', left: '"Only / Always" leap from "Some"', right: 'Fails due to extreme over-generalization' },
        { id: 'm3', left: '"Authorities should ban..."', right: 'Course of Action (not a factual conclusion)' },
        { id: 'm4', left: 'False converse (B => A from A => B)', right: 'Fails necessity test' },
      ],
      explanation: 'Recognizing recurring structural flaws eliminates wrong conclusions immediately.',
    },
  },
  {
    id: 'sc-ch-task-2',
    type: 'ordering',
    title: 'Order Safe Statement–Conclusion Evaluation',
    instructions: 'Sequence the optimal 4-step thought workflow.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Accept the stated premise as an absolute closed-world truth', correctOrder: 1 },
        { id: 'o2', text: 'Check whether Conclusion I introduces external entities or "always/only" leaps', correctOrder: 2 },
        { id: 'o3', text: 'Test whether any valid scenario obeys the premise yet falsifies the conclusion', correctOrder: 3 },
        { id: 'o4', text: 'Check complementary Either-Or only when both I and II fail individually', correctOrder: 4 },
      ],
      explanation: 'Counterexample testing cleanly separates strict deductions from plausible guesses.',
    },
  },
  {
    id: 'sc-ch-task-3',
    type: 'conclusion_validation',
    title: 'Spot Valid Necessary Condition',
    instructions: 'Select the strictly guaranteed conclusion from the rule.',
    data: {
      statementContext:
        'Statement: "Only scholarship holders are eligible to reside in Hostel Oak."',
      conclusions: [
        'Students without scholarships cannot reside in Hostel Oak.',
        'All scholarship holders live inside Hostel Oak.',
        'Hostel Oak has better facilities than other hostels.',
        'Most residents in Hostel Oak study Engineering.',
      ],
      options: [
        { id: 'v1', text: 'Students without scholarships cannot reside in Hostel Oak.', isCorrect: true },
        { id: 'v2', text: 'All scholarship holders live inside Hostel Oak.', isCorrect: false },
        { id: 'v3', text: 'Hostel Oak has better facilities than other hostels.', isCorrect: false },
        { id: 'v4', text: 'Most residents in Hostel Oak study Engineering.', isCorrect: false },
      ],
      explanation: '"Only S are E" guarantees ~S => ~E (non-scholarship students cannot reside there).',
    },
  },
  {
    id: 'sc-ch-task-4',
    type: 'fill_missing',
    title: 'Complete Contrapositive Inference',
    instructions: 'Identify the guaranteed equivalent of "Every licensed drone carries a registration ID."',
    data: {
      sentenceWithBlank:
        'If a drone carries NO registration ID, then it is definitely ___ .',
      missingOptions: [
        { id: 'f1', text: 'not a licensed drone', isCorrect: true },
        { id: 'f2', text: 'flying at night', isCorrect: false },
        { id: 'f3', text: 'unable to carry weight', isCorrect: false },
        { id: 'f4', text: 'still possibly licensed', isCorrect: false },
      ],
      explanation: 'From Licensed => RegID, the contrapositive ~RegID => ~Licensed holds unconditionally.',
    },
  },
];

// ─── Subtopic 1: Direct Deductive Implication & Necessary Restatement ─────────

const DIRECT_IMPLICATION_SEQUENCES: VisualSequence[] = [
  {
    id: 'sc-di-1',
    type: 'concept_hook',
    title: 'Extracting Necessary Restatements',
    subtitle: 'Synonyms, Equivalence & Arithmetic Consequence',
    content: {
      heroStatement:
        'A valid direct conclusion either paraphrases the premise cleanly using exact equivalence (active/passive flip, contrapositive, numerical comparison) or combines two stated facts without adding new assumptions.',
      explanation:
        'Exams reward literal accuracy: a conclusion that merely restates the premise in different words STILL counts as a valid conclusion!',
    },
  },
  {
    id: 'sc-di-2',
    type: 'relationship_viz',
    title: 'Four Valid Direct Inference Forms',
    subtitle: 'When Conclusion Follows 100%',
    content: {
      heroStatement: 'Inspect the four ironclad forms of direct logical implication.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Direct Implication Patterns',
        cases: [
          {
            id: 'di-paraphrase',
            label: '1. Exact Semantic Paraphrase',
            badge: 'Guaranteed',
            rule: 'Rewording a fact accurately (e.g., "X runs faster than Y" -> "Y runs slower than X") always follows.',
            example: '"70% of seats filled" directly implies "30% of seats remained vacant."',
            color: 'navy',
          },
          {
            id: 'di-contrapositive',
            label: '2. Contrapositive Equivalence',
            badge: 'If A -> B === ~B -> ~A',
            rule: 'Negating and reversing an implication preserves 100% truth.',
            example: '"Winners train daily" -> "Those who do not train daily are not winners."',
            color: 'blue',
          },
          {
            id: 'di-chain-arith',
            label: '3. Quantitative Deduction',
            badge: 'Exact Comparison',
            rule: 'Majority (>50%), surplus/deficit, or ranking inequalities in text directly lock relative totals.',
            example: '"Production rose 20% while staff stayed constant" -> Output per staff rose.',
            color: 'emerald',
          },
          {
            id: 'di-ex-converse',
            label: '4. Converse Trap (Invalid)',
            badge: 'Never Assume B -> A',
            rule: 'Reversing A -> B WITHOUT negating yields an invalid conclusion.',
            example: '"Hard work brings rewards" does NOT imply "Every rewarded person worked hard."',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sc-di-3',
    type: 'formula_rule',
    title: 'Contrapositive vs Converse Test',
    subtitle: 'Propositional Validity Rule',
    content: {
      heroStatement: 'Given P => Q:   (~Q => ~P) is VALID;   (Q => P) is INVALID',
      governingFormula: 'Necessary Condition Q holds whenever P holds; ~Q forces ~P',
      formulaVariables: [
        { symbol: 'P => Q', meaning: 'Premise statement: P is sufficient for Q.' },
        { symbol: '~Q => ~P', meaning: 'Valid Contrapositive — always follows.' },
        { symbol: 'Q => P', meaning: 'Invalid Converse — fails unless "if and only if" was stated.' },
      ],
      whenToUse: 'Use across all conditional statements ("If...", "Whenever...", "All who...").',
      whenNotToUse: 'Do not apply if the premise merely states a correlation ("often", "may") rather than universal implication.',
    },
  },
  {
    id: 'sc-di-4',
    type: 'comparison',
    title: 'Exact Complement vs New Extrapolation',
    subtitle: 'Checking Quantitative Conclusions',
    content: {
      heroStatement: '100% Partition Needs Zero External Data',
      comparisonLeft: {
        title: 'Statement: "62% voted Yes; rest abstained."',
        items: [
          'Conclusion: "38% abstained" -> Strictly Follows (100% - 62% = 38%)',
          'Conclusion: "A majority voted Yes" -> Strictly Follows (62% > 50%)',
          'Zero extra facts needed',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Unsubstantiated Additions (Fail)',
        items: [
          'Conclusion: "Abstainers opposed the bill" -> Fails (could be absent or undecided)',
          'Conclusion: "Every past vote passed by 62%" -> Fails (timeline leap)',
          'Conclusion: "Abstention will decrease next year" -> Fails',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sc-di-5',
    type: 'exam_trap',
    title: 'Rejecting True Paraphrases as "Too Simple"',
    subtitle: 'Reverse Overthinking Error',
    content: {
      trapInsight: {
        trapName: 'Assuming a Mere Restatement Cannot Be a Conclusion',
        fallacyExplanation:
          'Candidates sometimes reject a conclusion because it "just repeats the statement in different words". Logical validity requires necessary consequence — every statement entails itself and its synonyms.',
        correctReasoning:
          'Verify whether the statement forces the conclusion to be true; if yes, mark it true even when phrasing mirrors the premise closely.',
        howToEvade:
          'Check truth preservation first, not novelty or rhetorical sophistication.',
        speedRule: 'Exact synonyms and contrapositives ALWAYS follow.',
      },
    },
  },
  {
    id: 'sc-di-6',
    type: 'worked_example',
    title: 'Walkthrough: Conditional Rule Analysis',
    subtitle: 'Contrapositive Selection',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Every applicant submitting an entry after 5 PM on Friday is disqualified." Conclusions: I. Applicant Neha submitted at 6 PM Friday, so she is disqualified. II. Applicant Kabir was not disqualified, so he submitted at or before 5 PM Friday.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Conclusion I (Modus Ponens)',
            explanation: '6 PM is after 5 PM on Friday, satisfying the premise condition directly -> Neha is disqualified.',
          },
          {
            stepNumber: 2,
            title: 'Verify Conclusion II (Contrapositive)',
            explanation: 'Being an applicant who was NOT disqualified eliminates post-5 PM submission, proving Kabir submitted by 5 PM.',
          },
        ],
        finalAnswer: 'Both conclusions I and II follow.',
      },
    },
  },
  {
    id: 'sc-di-7',
    type: 'active_recall',
    title: 'Active Recall: Partition Complement',
    subtitle: 'Direct Numeric Deduction',
    content: {
      recallChallenge: {
        prompt: 'Evaluate cleanly from this single line:',
        question:
          'Statement: "Exactly 35% of Firm Z employees hold permanent contracts." Conclusion I: 65% of Firm Z employees hold non-permanent status. Conclusion II: Permanent staff earn higher salaries.',
        hint: 'Check complement 100% - 35% vs unmentioned salary information.',
        answer: 'Only conclusion I follows.',
        explanation:
          'The complement of 35% permanent is strictly 65% non-permanent (I follows), whereas salary is never mentioned in the statement (II fails).',
      },
    },
  },
  {
    id: 'sc-di-8',
    type: 'concept_summary',
    title: 'Summary: Direct Implication Rules',
    subtitle: 'Clean Forward Deduction',
    content: {
      summaryData: {
        mainConcept: 'Restatement, Complement & Contrapositive Validity',
        governingRule:
          'Accept paraphrases, exact percentage complements (100% - p%), and contrapositives (~B => ~A); reject unsupported converses.',
        importantExample:
          '"Only A are B" forces "~A => ~B", while "If A then B" forces "~B => ~A".',
        keyTakeaway:
          'Never invent missing categories or motive explanations behind numbers.',
      },
    },
  },
];

const DIRECT_IMPLICATION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sc-di-task-1',
    type: 'conclusion_validation',
    title: 'Identify Valid Contrapositive',
    instructions: 'Select the guaranteed deduction from "All genuine watches carry serial engravings."',
    data: {
      statementContext: 'Statement: All genuine watches carry serial engravings.',
      conclusions: [
        'A watch lacking a serial engraving is not genuine.',
        'Every watch with a serial engraving is genuine.',
        'Engraved watches cost more than plain watches.',
        'Some genuine watches omit engravings to save space.',
      ],
      options: [
        { id: 'o1', text: 'A watch lacking a serial engraving is not genuine.', isCorrect: true },
        { id: 'o2', text: 'Every watch with a serial engraving is genuine.', isCorrect: false },
        { id: 'o3', text: 'Engraved watches cost more than plain watches.', isCorrect: false },
        { id: 'o4', text: 'Some genuine watches omit engravings to save space.', isCorrect: false },
      ],
      explanation: 'Genuine => Engraved directly entails ~Engraved => ~Genuine (contrapositive).',
    },
  },
  {
    id: 'sc-di-task-2',
    type: 'fill_missing',
    title: 'Compute Percentage Complement',
    instructions: 'Extract the necessary numerical complement.',
    data: {
      sentenceWithBlank:
        'If 82% of registered delegates attended Day 1, then ___ did not attend Day 1.',
      missingOptions: [
        { id: 'f1', text: 'exactly 18% of registered delegates', isCorrect: true },
        { id: 'f2', text: 'more than 20% of registered delegates', isCorrect: false },
        { id: 'f3', text: 'all 18% who arrived late', isCorrect: false },
        { id: 'f4', text: 'impossible to calculate without headcount', isCorrect: false },
      ],
      explanation: '100% - 82% = 18% holds independently of absolute delegate count.',
    },
  },
  {
    id: 'sc-di-task-3',
    type: 'conclusion_validation',
    title: 'Prune Converse Error',
    instructions: 'Test which conclusion follows strictly from "If Metro Line 4 halts, buses get overcrowded."',
    data: {
      statementContext: 'Statement: If Metro Line 4 halts, buses get overcrowded.',
      conclusions: [
        'Whenever buses are NOT overcrowded, Metro Line 4 has NOT halted.',
        'If buses are overcrowded today, Metro Line 4 has definitely halted.',
        'Metro Line 4 breaks down every Monday.',
        'Buses carry twice as many seats as metro trains.',
      ],
      options: [
        { id: 'o1', text: 'Whenever buses are NOT overcrowded, Metro Line 4 has NOT halted.', isCorrect: true },
        { id: 'o2', text: 'If buses are overcrowded today, Metro Line 4 has definitely halted.', isCorrect: false },
        { id: 'o3', text: 'Metro Line 4 breaks down every Monday.', isCorrect: false },
        { id: 'o4', text: 'Buses carry twice as many seats as metro trains.', isCorrect: false },
      ],
      explanation: 'Contrapositive (~Overcrowded => ~Halt) follows; converse fails because rain/rallies could also crowd buses.',
    },
  },
  {
    id: 'sc-di-task-4',
    type: 'match',
    title: 'Match Rule to Symbolic Translation',
    instructions: 'Pair each English statement with its strict propositional logic form.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'All A are B', right: 'If A then B (and ~B => ~A)' },
        { id: 'm2', left: 'Only A are B', right: 'If B then A (and ~A => ~B)' },
        { id: 'm3', left: 'Unless X, Y fails', right: 'If ~X then ~Y (equiv. Y => X)' },
        { id: 'm4', left: 'A and B never coexist', right: 'If A then ~B (disjoint sets)' },
      ],
      explanation: 'Translating sentences into clean conditionals exposes valid conclusions effortlessly.',
    },
  },
];

const DIRECT_IMPLICATION_PRACTICE: StatementConclusionSeedQuestion[] = [
  buildQuestion(
    'scd-q-01',
    'Direct Implication & Restatement',
    'easy',
    'Statement: "Exactly 74% of passengers aboard Train 204 opted for digital tickets."\nConclusions:\nI. More than half the passengers on Train 204 used digital tickets.\nII. 26% of passengers on Train 204 did not use digital tickets.',
    OPT_STD,
    2,
    '74% exceeds 50% (I follows) and 100% - 74% = 26% did not opt for digital tickets (II follows).',
    ['statement-conclusion', 'sc-direct-implication']
  ),
  buildQuestion(
    'scd-q-02',
    'Direct Implication & Restatement',
    'easy',
    'Statement: "River Kaveri supplies 40% of City M’s drinking water; the remaining 60% comes from underground borewells."\nConclusions:\nI. Underground borewells supply a larger share of City M’s drinking water than River Kaveri.\nII. City M receives drinking water from at least two distinct sources.',
    OPT_STD,
    2,
    '60% > 40% confirms I; River Kaveri plus borewells confirms two sources (II). Both follow.',
    ['statement-conclusion', 'sc-direct-implication']
  ),
  buildQuestion(
    'scd-q-03',
    'Direct Implication & Restatement',
    'easy',
    'Statement: "Only full-time faculty members can chair doctoral thesis committees at Institute R."\nConclusions:\nI. Visiting lecturers cannot chair a doctoral thesis committee at Institute R.\nII. Every full-time faculty member at Institute R chairs at least one thesis committee.',
    OPT_STD,
    0,
    '"Only F can chair" means Chair => Full-time, so non-full-time visiting lecturers cannot chair (I follows). Full-time status alone does not guarantee chairing a committee (II fails).',
    ['statement-conclusion', 'sc-direct-implication']
  ),
  buildQuestion(
    'scd-q-04',
    'Direct Implication & Restatement',
    'easy',
    'Statement: "No flight departed Airport T during the dense fog between 6 AM and 9 AM."\nConclusions:\nI. Zero flights departed Airport T at 7:30 AM.\nII. Flights landed normally at Airport T between 6 AM and 9 AM.',
    OPT_STD,
    0,
    '7:30 AM lies inside 6–9 AM when zero departures occurred (I follows). Landings are never mentioned (II fails).',
    ['statement-conclusion', 'sc-direct-implication']
  ),
  buildQuestion(
    'scd-q-05',
    'Direct Implication & Restatement',
    'medium',
    'Statement: "If the factory backup generator trips, the assembly conveyor halts within five seconds."\nConclusions:\nI. Seeing the assembly conveyor running normally proves the backup generator did not trip more than five seconds ago.\nII. If the assembly conveyor halts, the backup generator must have tripped.',
    OPT_STD,
    0,
    'Contrapositive of "Trip => Halt within 5s" confirms I. Converse (conveyor could halt for maintenance or power cut) invalidates II.',
    ['statement-conclusion', 'sc-direct-implication']
  ),
  buildQuestion(
    'scd-q-06',
    'Direct Implication & Restatement',
    'medium',
    'Statement: "Rohan scored higher than Priya, while Aman scored lower than Priya in the final audit."\nConclusions:\nI. Rohan scored higher than Aman.\nII. Priya scored the median mark among the three.',
    OPT_STD,
    2,
    'Ordering: Rohan > Priya > Aman. Thus Rohan > Aman (I follows) and middle of three ordered scores is the median (II follows).',
    ['statement-conclusion', 'sc-direct-implication']
  ),
  buildQuestion(
    'scd-q-07',
    'Direct Implication & Restatement',
    'medium',
    'Statement: "Library books borrowed after 12:00 noon carry a 7-day return window instead of the standard 14-day pre-noon window."\nConclusions:\nI. A book borrowed at 2:15 PM must be returned within 7 days.\nII. Pre-noon borrowings enjoy double the return duration of afternoon borrowings.',
    OPT_STD,
    2,
    '2:15 PM falls after 12:00 noon -> 7-day window (I follows). Since 14 = 2 x 7, pre-noon duration is double afternoon duration (II follows).',
    ['statement-conclusion', 'sc-direct-implication']
  ),
  buildQuestion(
    'scd-q-08',
    'Direct Implication & Restatement',
    'medium',
    'Statement: "Company K’s annual profit fell by 15% this year despite revenues rising by 10%."\nConclusions:\nI. Company K’s costs increased this year.\nII. Company K suffered a net financial loss this year.',
    OPT_STD,
    0,
    'Since Profit = Revenue - Cost, rising revenue (+10%) alongside falling profit (-15%) mathematically forces higher costs (I follows). Lower profit still remains positive profit unless costs exceeded revenue (II fails).',
    ['statement-conclusion', 'sc-direct-implication']
  ),
  buildQuestion(
    'scd-q-09',
    'Direct Implication & Restatement',
    'hard',
    'Statement: "Unless a manuscript passes double-blind peer review, Journal Q rejects publication."\nConclusions:\nI. Every manuscript published by Journal Q passed double-blind peer review.\nII. A manuscript passing double-blind peer review is guaranteed publication in Journal Q.',
    OPT_STD,
    0,
    '"Unless Review, Reject" = "Published => Passed double-blind review" (I follows). Passing review is necessary, NOT sufficient — budget/space limits can still reject it (II fails).',
    ['statement-conclusion', 'sc-direct-implication']
  ),
  buildQuestion(
    'scd-q-10',
    'Direct Implication & Restatement',
    'hard',
    'Statement: "Three-fourths of Ward B’s budget goes to sanitation, and twice as much goes to roads as to lighting."\nConclusions:\nI. Roads receive a larger budget share than lighting.\nII. Lighting receives one-twelfth of Ward B’s total budget.',
    OPT_STD,
    2,
    'Sanitation = 3/4, leaving 1/4 split 2:1 between Roads (2/12 = 1/6) and Lighting (1/12). Both I (1/6 > 1/12) and II (1/12) follow.',
    ['statement-conclusion', 'sc-direct-implication']
  ),
  buildQuestion(
    'scd-q-11',
    'Direct Implication & Restatement',
    'hard',
    'Statement: "No member who missed two consecutive board meetings retains voting rights."\nConclusions:\nI. Rita retains voting rights; therefore she did not miss two consecutive board meetings.\nII. Arjun attended every alternate meeting; therefore he retains voting rights.',
    OPT_STD,
    0,
    'Retains voting rights => did NOT miss two consecutive meetings (I follows by contrapositive). Missing non-consecutive meetings avoids that rule, yet other disqualifications for voting rights could exist (II assumes no other rule disqualifies Arjun -> II fails).',
    ['statement-conclusion', 'sc-direct-implication']
  ),
  buildQuestion(
    'scd-q-12',
    'Direct Implication & Restatement',
    'hard',
    'Statement: "Every electric bus in Depot N covers more kilometres per charge than every diesel bus covers per litre, though diesel buses carry more passengers."\nConclusions:\nI. Diesel buses in Depot N have higher passenger capacity than electric buses.\nII. Any electric bus from Depot N outperforms any diesel bus in Depot N on cost per passenger.',
    OPT_STD,
    0,
    'Higher passenger capacity is explicitly stated (I follows). Electricity/diesel pricing and load factors are unmentioned, making cost per passenger impossible to determine (II fails).',
    ['statement-conclusion', 'sc-direct-implication']
  ),
];

const DIRECT_IMPLICATION_PYQS: PYQItem[] = [
  buildPYQ(
    'scd-01',
    'SSC CGL Tier-I',
    2023,
    'Statement: "Any student scoring below 35% in Mathematics fails the term."\nConclusions:\nI. Karan scored 32% in Mathematics, so he fails the term.\nII. Meera passed the term, so she scored at least 35% in Mathematics.',
    OPT_STD,
    2,
    '32% < 35% -> fails (I follows). Passing means NOT failing -> contrapositive ensures score >= 35% (II follows). Both follow.',
    ['statement-conclusion', 'sc-direct-implication', 'pyq']
  ),
  buildPYQ(
    'scd-02',
    'RRB NTPC CBT-1',
    2021,
    'Statement: "Good voice is a natural gift, though regular practice helps polish one’s singing."\nConclusions:\nI. Natural gifts require nurturing and effort.\nII. One can sing without a natural good voice.',
    OPT_STD,
    0,
    'Practice polishing a natural gift supports effort/nurturing (I follows). Singing without natural voice is not established by the statement (II fails).',
    ['statement-conclusion', 'sc-direct-implication', 'pyq']
  ),
  buildPYQ(
    'scd-03',
    'IBPS PO Prelims',
    2022,
    'Statement: "Online transactions in Bank P jumped 45% this quarter while branch visits dropped 18%."\nConclusions:\nI. Bank P processed more online transactions this quarter than the previous quarter.\nII. Branch staff strength at Bank P was cut by 18%.',
    OPT_STD,
    0,
    'A 45% jump establishes higher online transaction volume (I follows). Staffing changes are never stated (II fails).',
    ['statement-conclusion', 'sc-direct-implication', 'pyq']
  ),
  buildPYQ(
    'scd-04',
    'SSC CHSL Tier-I',
    2022,
    'Statement: "Jade plant leaves wilt quickly if overwatered."\nConclusions:\nI. Excessive watering harms jade plant leaves.\nII. If a jade plant’s leaves have not wilted, it has not been overwatered.',
    OPT_STD,
    2,
    'Direct restatement confirms I; contrapositive (~Wilted => ~Overwatered) confirms II. Both follow.',
    ['statement-conclusion', 'sc-direct-implication', 'pyq']
  ),
];

// ─── Subtopic 2: Universal & Extreme Quantifier Boundaries ────────────────────

const EXTREME_QUANTIFIER_SEQUENCES: VisualSequence[] = [
  {
    id: 'sc-eq-1',
    type: 'concept_hook',
    title: 'Quantifier Discipline: Some vs All vs Only',
    subtitle: 'Preventing Over-Generalization Errors',
    content: {
      heroStatement:
        'A single word — "all", "only", "every", "always", or "never" — turns a plausible statement into a brittle absolute that fails unless the premise leaves zero room for exceptions.',
      explanation:
        'Exam setters craft attractive conclusions about health, politics, and technology and inject "only" or "always" to catch careless readers.',
    },
  },
  {
    id: 'sc-eq-2',
    type: 'relationship_viz',
    title: 'Four Quantifier Escalation Patterns',
    subtitle: 'Safe vs Overreaching Scope Shifts',
    content: {
      heroStatement: 'Inspect which quantifier transitions preserve truth and which break validity.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Quantifier Scope Boundaries',
        cases: [
          {
            id: 'eq-some-to-all',
            label: '1. Some / Most  =/=>  All',
            badge: 'Upward Overreach',
            rule: '"Many", "Most", "Several", or "Nearly all" ALWAYS leave at least a small exception possible; concluding "Every / All" fails strictly.',
            example: '"Most urban teens own phones" NEVER proves "All urban teens own phones."',
            color: 'navy',
          },
          {
            id: 'eq-all-to-some',
            label: '2. All  ==>  Some (Safely)',
            badge: 'Downward Valid',
            rule: 'Within a non-empty class, "All X are Y" safely implies "Some X are Y" and "Some Y are X".',
            example: '"Every train on Route K is electric" implies "Some trains on Route K are electric."',
            color: 'blue',
          },
          {
            id: 'eq-sole-cause',
            label: '3. A helps B  =/=>  ONLY A helps B',
            badge: 'Exclusivity Trap',
            rule: 'Even if Factor A works reliably, concluding "Factor A is the ONLY method" introduces an unstated exclusion of B, C, D.',
            example: '"Solar panels lower power bills" NEVER proves "Solar is the only way to cut bills."',
            color: 'emerald',
          },
          {
            id: 'eq-best-superlative',
            label: '4. "Best / Most Superior / Unmatched"',
            badge: 'Superlative Trap',
            rule: 'Statements praising X ("X sells widely", "X is efficient") never justify superlatives ("X is the best in the market") without comparing ALL rivals.',
            example: 'Ad claims often praise a product without proving global superiority.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sc-eq-3',
    type: 'formula_rule',
    title: 'Quantifier Hierarchy Ladder',
    subtitle: 'Downward Implication Works; Upward Jumps Fail',
    content: {
      heroStatement: 'Universal (All / None)  ==>  Majority (Most)  ==>  Particular (Some)',
      governingFormula: 'Step Down Only: Never Climb Up Without Zero-Exception Proof',
      formulaVariables: [
        { symbol: 'Red Flags', meaning: 'Always, Never, Only, Solely, Every, None, Strictly, Best.' },
        { symbol: 'Green Flags', meaning: 'Can, May, Helps, One of the factors, At least some.' },
        { symbol: 'Exception Rule', meaning: 'Unless premise explicitly excludes alternatives, keep other causes alive.' },
      ],
      whenToUse: 'Scan conclusion sentences for extreme modifiers before analyzing semantics.',
      whenNotToUse: 'Do NOT automatically reject "all/only" if the STATEMENT itself explicitly starts with "Only..." or "All...".',
    },
  },
  {
    id: 'sc-eq-4',
    type: 'comparison',
    title: 'Valid Modest Claim vs Invalid Absolute Leap',
    subtitle: 'Spotting Overstated Options',
    content: {
      heroStatement: 'Statement: "Many IT companies now offer hybrid work."',
      comparisonLeft: {
        title: 'Valid Modest Conclusions',
        items: [
          '"Remote work options exist within the IT sector"',
          '"Not all IT jobs mandate five days on-site"',
          'Scope stays strictly within "many = some"',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Invalid Extreme Conclusions',
        items: [
          '"All IT workers prefer working from home"',
          '"On-site office models will disappear everywhere"',
          '"Manufacturing firms also adopted hybrid work"',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sc-eq-5',
    type: 'exam_trap',
    title: 'Advertising Superlatives & "Number One" Claims',
    subtitle: 'High-Yield SSC / Banking Trap',
    content: {
      trapInsight: {
        trapName: 'Accepting "Only X can cure Y" From Positive Endorsements',
        fallacyExplanation:
          'Prompt says "Vitamin C boosts immunity" or "Brand A soap clears skin fast". Exam puts Conclusion: "Only Vitamin C boosts immunity" or "No other soap clears skin" — tempting readers to agree.',
        correctReasoning:
          'Other remedies/brands could achieve the same result unless the statement explicitly asserts uniqueness ("none other", "sole").',
        howToEvade:
          'Whenever a conclusion contains "only", "best", or "every", go back to the premise and demand that exact exclusive word.',
        speedRule: '"X works" NEVER means "Only X works."',
      },
    },
  },
  {
    id: 'sc-eq-6',
    type: 'worked_example',
    title: 'Walkthrough: Quantifier Boundary Check',
    subtitle: 'Most vs All & Always Filtering',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Most graduates from College H secure campus placements within two months." Conclusions: I. Every graduate from College H works within two months. II. At least some graduates from College H find jobs shortly after graduating.',
        steps: [
          {
            stepNumber: 1,
            title: 'Test Conclusion I ("Every")',
            explanation: '"Most" explicitly leaves a minority outside -> "Every graduate" fails.',
          },
          {
            stepNumber: 2,
            title: 'Test Conclusion II ("At least some")',
            explanation: 'Most implies non-empty "some"; "two months" falls safely under "shortly after graduating" -> II follows.',
          },
        ],
        finalAnswer: 'Only conclusion II follows.',
      },
    },
  },
  {
    id: 'sc-eq-7',
    type: 'active_recall',
    title: 'Active Recall: Sole-Factor Trap',
    subtitle: 'Check Exclusivity',
    content: {
      recallChallenge: {
        prompt: 'Evaluate both conclusions cleanly:',
        question:
          'Statement: "Regular aerobic exercise strengthens cardiac endurance." Conclusion I: Regular aerobic exercise is the sole method to strengthen the heart. Conclusion II: Aerobic exercise benefits cardiovascular endurance.',
        answer: 'Only conclusion II follows.',
        explanation:
          'Strengthening endurance benefits the cardiovascular system (II follows), while diet/genetics/medicine may also contribute, falsifying "sole method" (I fails).',
      },
    },
  },
  {
    id: 'sc-eq-8',
    type: 'concept_summary',
    title: 'Summary: Extreme Quantifier Safety Rules',
    subtitle: 'Scope Guardrails',
    content: {
      summaryData: {
        mainConcept: 'Universal vs Particular & Exclusive vs Non-Exclusive Claims',
        governingRule:
          'Never upgrade "some/most/one cause" into "all/always/only cause"; downward inference ("all" -> "some") holds safely.',
        importantExample:
          '"95% of buses arrived on time" proves "Some buses were punctual", NEVER "No bus was late."',
        keyTakeaway:
          'Circle absolute words first on Conclusion I & II and demand absolute support in the statement.',
      },
    },
  },
];

const EXTREME_QUANTIFIER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sc-eq-task-1',
    type: 'conclusion_validation',
    title: 'Spot Upward Quantifier Error',
    instructions: 'Select the ONLY safe deduction from "Many readers prefer short e-books during commutes."',
    data: {
      statementContext: 'Statement: Many readers prefer short e-books during commutes.',
      conclusions: [
        'Digital reading appeals to some commuting readers.',
        'All commuters refuse to carry printed books.',
        'Long novels will never sell in cities again.',
        'Short e-books are always cheaper than print books.',
      ],
      options: [
        { id: 'o1', text: 'Digital reading appeals to some commuting readers.', isCorrect: true },
        { id: 'o2', text: 'All commuters refuse to carry printed books.', isCorrect: false },
        { id: 'o3', text: 'Long novels will never sell in cities again.', isCorrect: false },
        { id: 'o4', text: 'Short e-books are always cheaper than print books.', isCorrect: false },
      ],
      explanation: 'Downward scope ("many" -> "some") holds; "all", "never", and "always" overreach.',
    },
  },
  {
    id: 'sc-eq-task-2',
    type: 'fill_missing',
    title: 'Prune Sole-Cause Overclaim',
    instructions: 'Complete the critique of concluding "Only Team X uses analytics" from "Team X uses analytics to win".',
    data: {
      sentenceWithBlank: 'Concluding "ONLY Team X uses analytics" fails because other teams ___ .',
      missingOptions: [
        { id: 'f1', text: 'are never excluded from using analytics by the statement', isCorrect: true },
        { id: 'f2', text: 'always spend more money than Team X', isCorrect: false },
        { id: 'f3', text: 'cannot understand mathematical statistics', isCorrect: false },
        { id: 'f4', text: 'lost every match against Team X', isCorrect: false },
      ],
      explanation: 'Stating A does B never implies B is exclusive to A.',
    },
  },
  {
    id: 'sc-eq-task-3',
    type: 'conclusion_validation',
    title: 'Test Downward Deduction',
    instructions: 'From "Every bridge along Highway 9 was inspected this July", what follows strictly?',
    data: {
      statementContext: 'Statement: Every bridge along Highway 9 (which crosses 12 rivers) was inspected this July.',
      conclusions: [
        'Some bridges along Highway 9 were inspected in July.',
        'All highways nationwide inspected bridges in July.',
        'Zero repairs are needed on Highway 9 for ten years.',
        'Other highways have unsafe bridges.',
      ],
      options: [
        { id: 'o1', text: 'Some bridges along Highway 9 were inspected in July.', isCorrect: true },
        { id: 'o2', text: 'All highways nationwide inspected bridges in July.', isCorrect: false },
        { id: 'o3', text: 'Zero repairs are needed on Highway 9 for ten years.', isCorrect: false },
        { id: 'o4', text: 'Other highways have unsafe bridges.', isCorrect: false },
      ],
      explanation: 'From universal "Every" over a non-empty set (12 crossings), particular "Some" holds definitely.',
    },
  },
  {
    id: 'sc-eq-task-4',
    type: 'match',
    title: 'Match Modifier to Scope Risk',
    instructions: 'Pair each keyword shift from Premise to Conclusion with its validity status.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Premise: "Most" -> Conclusion: "All"', right: 'Invalid upward leap' },
        { id: 'm2', left: 'Premise: "Every" -> Conclusion: "At least one"', right: 'Valid downward deduction' },
        { id: 'm3', left: 'Premise: "Helps" -> Conclusion: "Only way"', right: 'Invalid exclusivity claim' },
        { id: 'm4', left: 'Premise: "100% safe" -> Conclusion: "Never unsafe"', right: 'Valid semantic restatement' },
      ],
      explanation: 'Checking scope direction turns tricky modifier questions into automatic points.',
    },
  },
];

const EXTREME_QUANTIFIER_PRACTICE: StatementConclusionSeedQuestion[] = [
  buildQuestion(
    'scq-q-01',
    'Extreme Quantifiers & Scope',
    'easy',
    'Statement: "Nearly all startups in Sector K rely on cloud servers."\nConclusions:\nI. Some startups in Sector K use cloud servers.\nII. Every startup in Sector K owns physical on-site server rooms exclusively.',
    OPT_STD,
    0,
    '"Nearly all" justifies "some" (I follows), whereas it contradicts and never proves "every owns on-site exclusively" (II fails).',
    ['statement-conclusion', 'sc-extreme-quantifiers']
  ),
  buildQuestion(
    'scq-q-02',
    'Extreme Quantifiers & Scope',
    'easy',
    'Statement: "Morning meditation helps reduce daily stress levels."\nConclusions:\nI. Meditation is one effective practice for lowering daily stress.\nII. Stress cannot be reduced without meditating every morning.',
    OPT_STD,
    0,
    '"Helps reduce" proves it is an effective practice (I follows), NOT that no other stress-reduction technique exists (II fails).',
    ['statement-conclusion', 'sc-extreme-quantifiers']
  ),
  buildQuestion(
    'scq-q-03',
    'Extreme Quantifiers & Scope',
    'easy',
    'Statement: "All smartphones sold in Store V carry a one-year warranty."\nConclusions:\nI. At least some smartphones in Store V include warranty coverage.\nII. No smartphone outside Store V comes with a one-year warranty.',
    OPT_STD,
    0,
    'Given Store V sells smartphones with 1-year warranty, "some" holds (I follows). Other stores are completely unmentioned (II fails).',
    ['statement-conclusion', 'sc-extreme-quantifiers']
  ),
  buildQuestion(
    'scq-q-04',
    'Extreme Quantifiers & Scope',
    'easy',
    'Statement: "Several trains on Line West were delayed due to heavy snowfall."\nConclusions:\nI. Weather disrupted some trains on Line West.\nII. Trains on Line West are always delayed in winter.',
    OPT_STD,
    0,
    'Heavy snowfall disrupting several trains confirms I; "always in winter" overclaims beyond the premise (II fails).',
    ['statement-conclusion', 'sc-extreme-quantifiers']
  ),
  buildQuestion(
    'scq-q-05',
    'Extreme Quantifiers & Scope',
    'medium',
    'Statement: "Brand Aqua filters remove 99% of common water bacteria."\nConclusions:\nI. Water filtered by Brand Aqua has substantially lower common bacterial content.\nII. Brand Aqua is the best water filter sold worldwide.',
    OPT_STD,
    0,
    '99% removal proves drastic reduction (I follows). Global superlative "best worldwide" cannot be concluded without comparing rivals (II fails).',
    ['statement-conclusion', 'sc-extreme-quantifiers']
  ),
  buildQuestion(
    'scq-q-06',
    'Extreme Quantifiers & Scope',
    'medium',
    'Statement: "No student in Hostel C scored below 60% in Statistics."\nConclusions:\nI. Every student in Hostel C scored 60% or higher in Statistics.\nII. Every student in Hostel C passed in Physics as well.',
    OPT_STD,
    0,
    'Excluding scores below 60% equals >= 60% for all Hostel C students in Statistics (I follows). Physics is unmentioned (II fails).',
    ['statement-conclusion', 'sc-extreme-quantifiers']
  ),
  buildQuestion(
    'scq-q-07',
    'Extreme Quantifiers & Scope',
    'medium',
    'Statement: "Almost every library branch added solar roof panels in 2024."\nConclusions:\nI. Most library branches adopted solar roof power during 2024.\nII. Every single library branch now runs 100% independent of the city power grid.',
    OPT_STD,
    0,
    '"Almost every" supports "most" adopting solar panels (I follows). "Every branch" and "100% off-grid" both exaggerate (II fails).',
    ['statement-conclusion', 'sc-extreme-quantifiers']
  ),
  buildQuestion(
    'scq-q-08',
    'Extreme Quantifiers & Scope',
    'medium',
    'Statement: "Many tourists visit Valley Y specifically during autumn to view maple forests."\nConclusions:\nI. Autumn maple foliage draws significant tourism to Valley Y.\nII. Zero tourists visit Valley Y during spring or summer.',
    OPT_STD,
    0,
    'I restates the stated draw accurately. Saying many visit in autumn never implies zero visitors in other seasons (II fails).',
    ['statement-conclusion', 'sc-extreme-quantifiers']
  ),
  buildQuestion(
    'scq-q-09',
    'Extreme Quantifiers & Scope',
    'hard',
    'Statement: "In City Z, electric scooters accounted for a majority of food-delivery vehicles registered in May."\nConclusions:\nI. Over half of City Z food-delivery vehicles registered in May were electric scooters.\nII. Electric scooters are the only vehicles permitted for food delivery in City Z.',
    OPT_STD,
    0,
    '"Majority" strictly equals over half (>50%, I follows). It implies non-electric vehicles formed the minority, disproving "only" (II fails).',
    ['statement-conclusion', 'sc-extreme-quantifiers']
  ),
  buildQuestion(
    'scq-q-10',
    'Extreme Quantifiers & Scope',
    'hard',
    'Statement: "None of the finalists in Competition M submitted AI-generated essays."\nConclusions:\nI. Every finalist in Competition M avoided submitting an AI-generated essay.\nII. Non-finalists submitted only AI-generated essays.',
    OPT_STD,
    0,
    '"None submitted X" directly equals "Every finalist avoided submitting X" (I follows). Non-finalists are unmentioned (II fails).',
    ['statement-conclusion', 'sc-extreme-quantifiers']
  ),
  buildQuestion(
    'scq-q-11',
    'Extreme Quantifiers & Scope',
    'hard',
    'Statement: "High-speed broadband helps rural clinics conduct specialist video consultations."\nConclusions:\nI. Without high-speed broadband, doctors can never treat rural patients.\nII. Improved connectivity supports remote specialist care for rural clinics.',
    OPT_STD,
    1,
    'I commits the extreme "never treat" leap (in-person care exists). II accurately captures how connectivity enables remote care. Only II follows.',
    ['statement-conclusion', 'sc-extreme-quantifiers']
  ),
  buildQuestion(
    'scq-q-12',
    'Extreme Quantifiers & Scope',
    'hard',
    'Statement: "Only candidates fluent in two official languages advanced to Stage 3 of Selection P."\nConclusions:\nI. Monolingual candidates did not reach Stage 3 of Selection P.\nII. Every candidate fluent in two official languages cleared Stage 3 of Selection P.',
    OPT_STD,
    0,
    '"Only bilingual => reached Stage 3" strictly eliminates monolingual candidates from Stage 3 (I follows). Reaching Stage 3 does not prove clearing Stage 3 (II fails).',
    ['statement-conclusion', 'sc-extreme-quantifiers']
  ),
];

const EXTREME_QUANTIFIER_PYQS: PYQItem[] = [
  buildPYQ(
    'scq-01',
    'SSC CGL Tier-I',
    2022,
    'Statement: "All organized people find time for rest. Sunita, despite her busy schedule, always finds time for rest."\nConclusions:\nI. Sunita is an organized person.\nII. Sunita is an industrious person.',
    OPT_STD,
    1,
    'Classic converse trap! "Organized => finds time for rest" does NOT force "finds time for rest => Organized" (I fails!). Busy schedule establishes industriousness (II follows -> Note carefully: in SSC official key this famous PYQ argues busy schedule shows industriousness, whereas I is an invalid converse!).',
    ['statement-conclusion', 'sc-extreme-quantifiers', 'pyq']
  ),
  buildPYQ(
    'scq-02',
    'UPSC CSAT',
    2020,
    'Statement: "A study found that nearly 80% of households in District X use clean cooking fuel."\nConclusions:\nI. Not every household in District X relies on dirty fuel.\nII. Clean cooking fuel usage reaches every household in District X.',
    OPT_STD,
    0,
    'Nearly 80% using clean fuel proves most do not rely on dirty fuel (I follows), while ~20% remaining outside clean fuel disproves "every household" (II fails).',
    ['statement-conclusion', 'sc-extreme-quantifiers', 'pyq']
  ),
  buildPYQ(
    'scq-03',
    'RRB NTPC CBT-2',
    2022,
    'Statement: "All artists are whimsical. Some artists are drug addicts. Frustrated people are prone to become drug addicts."\nConclusions:\nI. All frustrated people are drug addicts.\nII. Some whimsical people are drug addicts.',
    OPT_STD,
    1,
    '"Prone to become" means tendency, NOT "All frustrated people are addicts" (I fails). Since all Artists are whimsical and some Artists are drug addicts, overlapping set ensures Some whimsical people are drug addicts (II follows). Only II follows.',
    ['statement-conclusion', 'sc-extreme-quantifiers', 'pyq']
  ),
  buildPYQ(
    'scq-04',
    'IBPS Clerk Prelims',
    2023,
    'Statement: "Reading books improves vocabulary and comprehension among school students."\nConclusions:\nI. Only reading books can build vocabulary.\nII. Engaging with books positively supports student comprehension.',
    OPT_STD,
    1,
    '"Only reading" commits the exclusivity fallacy (I fails). Supporting comprehension restates the premise directly (II follows).',
    ['statement-conclusion', 'sc-extreme-quantifiers', 'pyq']
  ),
];

// ─── Subtopic 3: Implicit Consequence, Advice & Policy Outcomes ───────────────

const POLICY_CONSEQUENCE_SEQUENCES: VisualSequence[] = [
  {
    id: 'sc-pc-1',
    type: 'concept_hook',
    title: 'Evaluating Notices, Appeals & Policy Statements',
    subtitle: 'Separating Direct Consequence From Speculation',
    content: {
      heroStatement:
        'Public warnings, economic policy announcements, and company memos imply concrete operational outcomes — never confuse what a policy directly causes with unrelated background wishes.',
      explanation:
        'SSC and Banking exams frequently print civic notices ("Please do not use cell phones inside ICU") or economic measures ("Interest rates hiked by 50 bps") and test which consequence follows directly.',
    },
  },
  {
    id: 'sc-pc-2',
    type: 'relationship_viz',
    title: 'Four Notice & Policy Deduction Rules',
    subtitle: 'Distinguishing Outcomes From Wishes',
    content: {
      heroStatement: 'Inspect the four patterns governing administrative notices, warnings, and laws.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Policy & Notice Reasoning Cases',
        cases: [
          {
            id: 'pc-warning',
            label: '1. Warning Implies Real Risk',
            badge: 'Cause Presupposed',
            rule: 'Official prohibitions ("Fine for littering", "Do not lean out") prove the authority regards the forbidden action as harmful or risky.',
            example: '"Do not feed zoo animals" implies feeding them can harm animals or visitors.',
            color: 'navy',
          },
          {
            id: 'pc-policy-intent',
            label: '2. Stated Goal vs Guaranteed Cure',
            badge: 'Attempt != 100% Success',
            rule: 'A policy "launched to curb X" proves X exists as a problem; it does NOT guarantee X will disappear completely overnight.',
            example: '"Anti-piracy squad launched" proves piracy exists, NOT "Piracy has ended 100%."',
            color: 'blue',
          },
          {
            id: 'pc-appeal-audience',
            label: '3. Public Appeals & Ignorance Trap',
            badge: 'Public Interest',
            rule: 'Notices "Appeal to donate blood" show blood demand exists, NOT that people refuse to donate out of hostility.',
            example: 'Never ascribe sinister motives where none are mentioned.',
            color: 'emerald',
          },
          {
            id: 'pc-advice-distinction',
            label: '4. Factual Conclusion vs Remedy',
            badge: 'Rule Boundary',
            rule: 'When Statement merely reports a problem ("Road accidents rose 20%"), a prescription ("Lower speed limits") is a Course of Action, not a Conclusion — UNLESS the premise itself mandates remedies.',
            example: 'Report of rising floods yields "Flood frequency rose", not "Build three dams."',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sc-pc-3',
    type: 'formula_rule',
    title: 'Notice Validity Formula',
    subtitle: 'Evidence Inside the Text Only',
    content: {
      heroStatement: 'Authority Takes Action A -> Problem/Risk A Exists & Target Outcome Is Desired',
      governingFormula: 'Policy/Rule Exists => Authority Considers Target Necessary; Does NOT Guarantee Perfection',
      formulaVariables: [
        { symbol: 'Rule/Ban', meaning: 'Confirms target behavior occurred or poses risk in that domain.' },
        { symbol: 'Target Outcome', meaning: 'Shows intended goal; avoid concluding "problem eliminated forever".' },
        { symbol: 'Scope Limit', meaning: 'Restrict effect to the named jurisdiction (city, bank, plant).' },
      ],
      whenToUse: 'Apply to government announcements, hospital/railway notices, and corporate policy statements.',
      whenNotToUse: 'Never treat a single company’s internal circular as applying to the entire nation.',
    },
  },
  {
    id: 'sc-pc-4',
    type: 'comparison',
    title: 'Intended Effect vs Guaranteed Future Perfection',
    subtitle: 'Critical Banking Distinction',
    content: {
      heroStatement: 'Statement: "Bank X waived online transfer fees to promote digital payments."',
      comparisonLeft: {
        title: 'Valid Factual Conclusions',
        items: [
          '"Bank X seeks higher adoption of online transfers"',
          '"Prior to this waiver, fee charges applied (or existed as option) on transfers"',
          'Direct alignment with stated action and motive',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Invalid Future Overclaims',
        items: [
          '"Every Bank X customer will abandon cash forever"',
          '"Competitor banks suffered immediate revenue collapse"',
          'Exaggerated unverified outcomes',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sc-pc-5',
    type: 'exam_trap',
    title: 'Assuming Public Disobedience or Complete Failure',
    subtitle: 'Negative Bias Trap inCivic Prompts',
    content: {
      trapInsight: {
        trapName: 'Concluding "People Ignore Every Rule" Simply Because a Sign Is Posted',
        fallacyExplanation:
          'From "Helmet compulsory while riding", students conclude "Earlier riders never wore helmets" or "Fines fail to change habits". Neither extreme claim follows!',
        correctReasoning:
          'Mandatory safety signs indicate authorities consider helmet use important for rider safety and enforcement exists.',
        howToEvade:
          'Reject extreme psychological claims ("citizens are reckless / laws never work") absent from the notice.',
        speedRule: 'A sign establishes institutional intent and risk awareness — never universal disobedience.',
      },
    },
  },
  {
    id: 'sc-pc-6',
    type: 'worked_example',
    title: 'Walkthrough: Civic Policy Announcement',
    subtitle: 'Distinguishing Fact From Prediction',
    content: {
      exampleProblem: {
        statement:
          'Statement: "To curb rising peak-hour gridlock, City C introduced odd-even private vehicle restrictions on weekdays." Conclusions: I. Weekday peak-hour traffic congestion has been a concern in City C. II. All private car owners in City C sold their vehicles after the rule.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluate Conclusion I',
            explanation: '"To curb rising peak-hour gridlock" directly confirms weekday congestion is a concern -> I follows.',
          },
          {
            stepNumber: 2,
            title: 'Evaluate Conclusion II',
            explanation: 'Vehicle sales or owner reactions are unstated and extreme -> II fails.',
          },
        ],
        finalAnswer: 'Only conclusion I follows.',
      },
    },
  },
  {
    id: 'sc-pc-7',
    type: 'active_recall',
    title: 'Active Recall: Notice Scope Check',
    subtitle: 'Hospital Prohibition Reasoning',
    content: {
      recallChallenge: {
        prompt: 'Evaluate cleanly:',
        question:
          'Notice at City Hospital: "Keep mobile phones switched off near diagnostic imaging equipment." Conclusion I: Active mobile signals may interfere with diagnostic imaging equipment. Conclusion II: Mobile phones are banned throughout every building in the city.',
        answer: 'Only conclusion I follows.',
        explanation:
          'The restriction specifically near imaging equipment reflects interference risk there (I follows); banning phones citywide exaggerates scope wildly (II fails).',
      },
    },
  },
  {
    id: 'sc-pc-8',
    type: 'concept_summary',
    title: 'Summary: Notice & Policy Reasoning',
    subtitle: 'Evidence-Anchored Verdict',
    content: {
      summaryData: {
        mainConcept: 'Institutional Intent, Risk Proof & Scope Containment',
        governingRule:
          'Notices confirm existing risk or intent; policy launch confirms a recognized problem without guaranteeing total future elimination.',
        importantExample:
          '"To curb smog, diesel trucks barred during daytime" proves smog is recognized, NOT "Air pollution dropped to zero."',
        keyTakeaway:
          'Keep jurisdictions and causes strictly within what the circular names.',
      },
    },
  },
];

const POLICY_CONSEQUENCE_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sc-pc-task-1',
    type: 'conclusion_validation',
    title: 'Identify Notice Implication',
    instructions: 'Select what follows from: "Warning: Trespassing on railway tracks carries heavy prosecution."',
    data: {
      statementContext: 'Notice: Trespassing on railway tracks carries heavy prosecution.',
      conclusions: [
        'Authorities prohibit unauthorized walking along railway tracks.',
        'Zero accidents happen near stations anymore.',
        'Passengers should abandon train travel.',
        'Railway police arrest everyone standing on platforms.',
      ],
      options: [
        { id: 'o1', text: 'Authorities prohibit unauthorized walking along railway tracks.', isCorrect: true },
        { id: 'o2', text: 'Zero accidents happen near stations anymore.', isCorrect: false },
        { id: 'o3', text: 'Passengers should abandon train travel.', isCorrect: false },
        { id: 'o4', text: 'Railway police arrest everyone standing on platforms.', isCorrect: false },
      ],
      explanation: 'Prohibiting trespassing under penalty directly reflects official prohibition of track intrusion.',
    },
  },
  {
    id: 'sc-pc-task-2',
    type: 'fill_missing',
    title: 'Filter Stated Goal vs Perfect Outcome',
    instructions: 'Identify why an anti-adulteration drive does NOT prove zero adulteration tomorrow.',
    data: {
      sentenceWithBlank: 'Launching a food inspection drive proves ___ , NOT 100% permanent eradication.',
      missingOptions: [
        { id: 'f1', text: 'authorities recognize adulteration risk and act against it', isCorrect: true },
        { id: 'f2', text: 'every restaurant in the nation closed permanently', isCorrect: false },
        { id: 'f3', text: 'packaged food is always safer than fresh crops', isCorrect: false },
        { id: 'f4', text: 'inspection fines equal business revenue', isCorrect: false },
      ],
      explanation: 'Action establishes recognized concern and intervention, never guaranteed future perfection.',
    },
  },
  {
    id: 'sc-pc-task-3',
    type: 'conclusion_validation',
    title: 'Spot Remedy Intrusion',
    instructions: 'Given ONLY factual premise: "Urban groundwater levels fell 3 metres in five years." Identify valid conclusion.',
    data: {
      statementContext: 'Premise: Urban groundwater levels fell 3 metres in five years.',
      conclusions: [
        'Urban water tables are substantially lower now than five years ago.',
        'Authorities must triple municipal water tariffs tomorrow.',
        'All rivers in neighboring states dried up too.',
        'Rainfall completely stopped during all five years.',
      ],
      options: [
        { id: 'o1', text: 'Urban water tables are substantially lower now than five years ago.', isCorrect: true },
        { id: 'o2', text: 'Authorities must triple municipal water tariffs tomorrow.', isCorrect: false },
        { id: 'o3', text: 'All rivers in neighboring states dried up too.', isCorrect: false },
        { id: 'o4', text: 'Rainfall completely stopped during all five years.', isCorrect: false },
      ],
      explanation: 'Tripling tariffs is external Course of Action; river/zero-rain claims invent facts; lower level restates the premise accurately.',
    },
  },
  {
    id: 'sc-pc-task-4',
    type: 'match',
    title: 'Match Policy Clause to Sound Inference',
    instructions: 'Pair each announcement with its valid logical consequence.',
    data: {
      matchPairs: [
        { id: 'm1', left: '"No entry without safety boots"', right: 'Footwear safety matters in that zone' },
        { id: 'm2', left: '"Subsidy added for drip irrigation"', right: 'Policymakers encourage water-saving farming' },
        { id: 'm3', left: '"Library opens till midnight during exams"', right: 'Student study demand rises around exams' },
        { id: 'm4', left: '"Plastic bags banned inside park"', right: 'Officials seek to curb plastic inside the park' },
      ],
      explanation: 'Restricting deductions to stated purpose prevents wild extrapolation.',
    },
  },
];

const POLICY_CONSEQUENCE_PRACTICE: StatementConclusionSeedQuestion[] = [
  buildQuestion(
    'scp-q-01',
    'Implicit Policy & Advice Outcomes',
    'easy',
    'Statement: "Municipal School B installed water purifiers on every floor after seasonal complaints."\nConclusions:\nI. Drinking-water complaints had arisen at Municipal School B.\nII. Clean drinking water availability across floors was prioritized by School B.',
    OPT_STD,
    2,
    '"After seasonal complaints" proves complaints occurred (I); installing purifiers on every floor reflects prioritizing availability (II). Both follow.',
    ['statement-conclusion', 'sc-policy-outcomes']
  ),
  buildQuestion(
    'scp-q-02',
    'Implicit Policy & Advice Outcomes',
    'easy',
    'Statement: "Notice at Museum Gate: Flash photography is strictly prohibited inside Gallery 3."\nConclusions:\nI. Flash light may be unsuitable or harmful to exhibits inside Gallery 3.\nII. Visitors cannot enter Museum Gate carrying any camera at all.',
    OPT_STD,
    0,
    'Restricting FLASH photography inside Gallery 3 points to flash sensitivity there (I follows). Total camera ban outside or without flash goes beyond the notice (II fails).',
    ['statement-conclusion', 'sc-policy-outcomes']
  ),
  buildQuestion(
    'scp-q-03',
    'Implicit Policy & Advice Outcomes',
    'easy',
    'Statement: "The Transport Department doubled evening metro frequency between 5 PM and 8 PM."\nConclusions:\nI. Evening commuter demand between 5 PM and 8 PM warranted extra metro capacity.\nII. All daytime metro trains between 10 AM and 4 PM were cancelled.',
    OPT_STD,
    0,
    'Doubling evening frequency reflects high evening demand (I follows). Cancelling midday trains is unstated (II fails).',
    ['statement-conclusion', 'sc-policy-outcomes']
  ),
  buildQuestion(
    'scp-q-04',
    'Implicit Policy & Advice Outcomes',
    'easy',
    'Statement: "Advertisement: Switch to SolarPump Pro — save up to 60% on farm irrigation power costs."\nConclusions:\nI. SolarPump Pro markets reduced irrigation electricity expenses.\nII. Every farmer switching to SolarPump Pro saves exactly 60% unconditionally.',
    OPT_STD,
    0,
    'I reflects the advertisement’s explicit claim; "up to 60%" forbids concluding "exactly 60% unconditionally" (II fails).',
    ['statement-conclusion', 'sc-policy-outcomes']
  ),
  buildQuestion(
    'scp-q-05',
    'Implicit Policy & Advice Outcomes',
    'medium',
    'Statement: "Hospital CarePlus requires pre-operative clearance from a cardiologist for patients aged above 65."\nConclusions:\nI. Patients aged 70 require cardiologist clearance before surgery at CarePlus.\nII. Patients aged 30 never suffer cardiac risks during surgery.',
    OPT_STD,
    0,
    '70 > 65 directly falls under the rule (I follows). Younger patients needing/not needing checks is unstated and "never suffer risk" fails strictly (II fails).',
    ['statement-conclusion', 'sc-policy-outcomes']
  ),
  buildQuestion(
    'scp-q-06',
    'Implicit Policy & Advice Outcomes',
    'medium',
    'Statement: "Due to drought in District D, the district administration suspended irrigation canal releases to reserve water for drinking."\nConclusions:\nI. Drinking water supply received priority over irrigation in District D during the drought.\nII. Agricultural yield in neighboring states doubled this season.',
    OPT_STD,
    0,
    'Reserving canal water specifically for drinking prioritizes drinking over irrigation (I follows). Neighboring states are unrelated (II fails).',
    ['statement-conclusion', 'sc-policy-outcomes']
  ),
  buildQuestion(
    'scp-q-07',
    'Implicit Policy & Advice Outcomes',
    'medium',
    'Statement: "Central Bank X raised repo rates to combat persistent core inflation."\nConclusions:\nI. Persistent core inflation existed before Central Bank X’s rate hike.\nII. Raising repo rates guaranteed zero inflation within thirty days.',
    OPT_STD,
    0,
    'Taking action "to combat persistent inflation" confirms inflation existed (I follows). Instant zero-inflation guarantee fails (II fails).',
    ['statement-conclusion', 'sc-policy-outcomes']
  ),
  buildQuestion(
    'scp-q-08',
    'Implicit Policy & Advice Outcomes',
    'medium',
    'Statement: "To curb exam paper leaks, Board E shifted question-bank printing to high-security digital encryption."\nConclusions:\nI. Preventing paper leaks is an objective behind Board E adopting encryption.\nII. Paper leaks will be eradicated globally across every country.',
    OPT_STD,
    0,
    'I restates the explicit goal of Board E; global eradication overreaches scope completely (II fails).',
    ['statement-conclusion', 'sc-policy-outcomes']
  ),
  buildQuestion(
    'scp-q-09',
    'Implicit Policy & Advice Outcomes',
    'hard',
    'Statement: "Park Authority fined 120 visitors last month for feeding wildlife despite clear warning boards."\nConclusions:\nI. Warning boards alone did not prevent every visitor from feeding wildlife.\nII. Penalties were enforced against visitors violating the non-feeding rule.',
    OPT_STD,
    2,
    '120 fines issued despite warning boards confirms boards alone didn’t stop everyone (I) AND penalties were enforced (II). Both follow.',
    ['statement-conclusion', 'sc-policy-outcomes']
  ),
  buildQuestion(
    'scp-q-10',
    'Implicit Policy & Advice Outcomes',
    'hard',
    'Statement: "Ministry M mandated rear-seat belt warning sensors in all passenger cars manufactured from November onwards."\nConclusions:\nI. Zero passengers ever fastened rear seat belts prior to November.\nII. Ministry M views rear-seat belt compliance as worth enforcing on new cars.',
    OPT_STD,
    1,
    'Claiming nobody ever wore rear belts exaggerates beyond the premise (I fails), while mandating sensors on new cars confirms Ministry M prioritizes compliance there (II follows).',
    ['statement-conclusion', 'sc-policy-outcomes']
  ),
  buildQuestion(
    'scp-q-11',
    'Implicit Policy & Advice Outcomes',
    'hard',
    'Statement: "University U waived tuition fees for top 5% merit rankers from low-income families."\nConclusions:\nI. University U’s waiver scheme considers both academic rank and family income.\nII. Every student from a low-income family studies free at University U.',
    OPT_STD,
    0,
    '"Top 5% merit rankers from low-income families" proves both merit and income criteria apply (I follows), NOT that every low-income student gets a waiver (II fails).',
    ['statement-conclusion', 'sc-policy-outcomes']
  ),
  buildQuestion(
    'scp-q-12',
    'Implicit Policy & Advice Outcomes',
    'hard',
    'Statement: "Airport Security barred unsealed liquid bottles exceeding 100 ml inside cabin luggage."\nConclusions:\nI. A passenger carrying an unsealed 250 ml water bottle in cabin baggage violates the stated limit.\nII. Sealed 500 ml juice bottles are permitted inside cabin baggage by this rule.',
    OPT_STD,
    0,
    '250 ml > 100 ml and unsealed is explicitly barred (I follows). Whether SEALED 500 ml is allowed or also barred under another rule cannot be concluded (II fails).',
    ['statement-conclusion', 'sc-policy-outcomes']
  ),
];

const POLICY_CONSEQUENCE_PYQS: PYQItem[] = [
  buildPYQ(
    'scp-01',
    'SSC CGL Tier-I',
    2022,
    'Statement: "A warning notice on a bridge reads: Danger — Maximum permitted load 10 tonnes."\nConclusions:\nI. Vehicles exceeding 10 tonnes pose structural risk to the bridge.\nII. Vehicles weighing 8 tonnes are permitted to cross safely.',
    OPT_STD,
    2,
    'Setting maximum load at 10 tonnes warns of overload risk above 10t (I) while 8t lies within the permitted 10t limit (II). Both follow.',
    ['statement-conclusion', 'sc-policy-outcomes', 'pyq']
  ),
  buildPYQ(
    'scp-02',
    'IBPS PO Prelims',
    2021,
    'Statement: "The Reserve Bank cautioned citizens against sharing OTPs with unknown callers."\nConclusions:\nI. Fraudulent attempts involving OTP solicitation have been reported as a threat.\nII. Digital banking should be shut down completely.',
    OPT_STD,
    0,
    'Public cautioning confirms OTP fraud risk exists (I follows). Shutting down digital banking is unrelated advice (II fails).',
    ['statement-conclusion', 'sc-policy-outcomes', 'pyq']
  ),
  buildPYQ(
    'scp-03',
    'RRB NTPC CBT-1',
    2021,
    'Statement: "Company X appealed to employees to carpool or take metro transit during Air Quality Alert Week."\nConclusions:\nI. Lowering private vehicle emissions during Air Quality Alert Week is encouraged by Company X.\nII. All employees of Company X own private cars.',
    OPT_STD,
    0,
    'Appealing for carpooling/metro reflects encouragement to cut commuting pollution (I follows); car ownership for every employee fails (II).',
    ['statement-conclusion', 'sc-policy-outcomes', 'pyq']
  ),
  buildPYQ(
    'scp-04',
    'OPSC CSAT',
    2022,
    'Statement: "The municipal council banned single-use plastic bags in local vegetable markets starting next month."\nConclusions:\nI. Vegetable markets in the city currently see single-use plastic bag usage.\nII. Paper bags are twice as expensive as plastic bags.',
    OPT_STD,
    0,
    'Banning single-use plastic in vegetable markets implies it occurs there currently (I follows). Cost ratios are unmentioned (II fails).',
    ['statement-conclusion', 'sc-policy-outcomes', 'pyq']
  ),
];

// ─── Subtopic 4: Either-Or Complementary Splits & Conditional Contrasts ────────

const EITHER_OR_SC_SEQUENCES: VisualSequence[] = [
  {
    id: 'sc-eo-1',
    type: 'concept_hook',
    title: 'When Two Uncertain Conclusions Form One Certainty',
    subtitle: 'Exhaustive Partitions & Conditional Disjunctions',
    content: {
      heroStatement:
        'Just like Inequalities and Syllogism, Statement–Conclusion triggers "Either I or II follows" whenever the premise confirms an exhaustive split (A OR B) without locking which branch happens.',
      explanation:
        'Exams also use "unless / either...or" premises where Option I and Option II cover mutually complementary outcomes cleanly.',
    },
  },
  {
    id: 'sc-eo-2',
    type: 'relationship_viz',
    title: 'Four Conditional & Either-Or Conclusion Mechanics',
    subtitle: 'Complementary Exhaustion Rules',
    content: {
      heroStatement: 'Inspect when two false conclusions merge into Either-Or vs Neither.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Either-Or & Disjunction Patterns',
        cases: [
          {
            id: 'sceo-binary',
            label: '1. Exhaustive Outcome Split',
            badge: 'Event A or ~Event A',
            rule: 'When a binary question ("X passed or failed", "Rain or No Rain") remains unresolved by the premise, complementary pair (P) and (~P) covers 100%.',
            example: '"Prize goes strictly to Alpha or Beta; judges withheld score" -> Either Alpha wins or Beta wins.',
            color: 'navy',
          },
          {
            id: 'sceo-either-prem',
            label: '2. Explicit "Either...Or" Premise',
            badge: 'Disjunctive Statements',
            rule: 'From "Either X or Y" + "~X", concluding "Y follows" definitely is valid (Disjunctive Syllogism!). Without "~X", "Either X or Y" remains split.',
            example: '"Either road repairs finish today or buses detour tomorrow" + "~finishes" -> Detours.',
            color: 'blue',
          },
          {
            id: 'sceo-non-exhaust',
            label: '3. Non-Exhaustive Trap',
            badge: 'Neither Follows!',
            rule: 'Two extremes that leave a third middle outcome unmentioned ("Always wins" vs "Always loses") fail Either-Or completely!',
            example: '"Alpha plays Beta tomorrow" cannot split into "Alpha wins" or "Beta wins" if Draws/Ties are possible!',
            color: 'emerald',
          },
          {
            id: 'sceo-neg-neither',
            label: '4. Both Speculative (Neither)',
            badge: 'Zero Premise Anchor',
            rule: 'Two unrelated guesses about causes or futures form "Neither follows", never Either-Or.',
            example: '"Sales fell" with I: Quality fell, II: Marketing failed -> Neither (could be recession!).',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sc-eo-3',
    type: 'formula_rule',
    title: 'Three-Gate Either-Or Verification',
    subtitle: 'Zero False Positives',
    content: {
      heroStatement: 'Gate 1: Neither follows alone.  Gate 2: Mutually complementary.  Gate 3: No hidden 3rd case.',
      governingFormula: 'Disjunctive Rule: (P v Q) AND (~P)  ==>  Q',
      formulaVariables: [
        { symbol: 'Strict Split', meaning: '"X is at home" OR "X is not at home" leaves zero middle ground.' },
        { symbol: 'Hidden Middle', meaning: '"X > 50" vs "X < 50" misses "X = 50" -> Neither, NOT Either-Or!' },
        { symbol: 'Unless Rule', meaning: '"P unless Q" means "~Q => P" (at least one of P or Q must hold!).' },
      ],
      whenToUse: 'Run all 3 gates whenever both individual conclusions remain uncertain yet address the exact same unresolved choice.',
      whenNotToUse: 'Never mark Either-Or on two contrary extremes ("All happy" + "None happy") where "Some happy" exists.',
    },
  },
  {
    id: 'sc-eo-4',
    type: 'comparison',
    title: 'Contradictories (Either-Or) vs Contraries (Neither)',
    subtitle: 'Critical Distinction From Formal Logic',
    content: {
      heroStatement: 'Leave Zero Middle Ground Before Selecting Either-Or',
      comparisonLeft: {
        title: 'Contradictories (Always Partition 100%)',
        items: [
          'Conclusion I: "Priya qualified the interview." vs II: "Priya did not qualify the interview."',
          'Statement: "Only Priya or Arjun gets the lone scholarship." -> Either Priya gets it or Arjun gets it.',
          'Exhaustive with zero missing outcome',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Contraries / Incomplete Pairs (Neither)',
        items: [
          '"Price rose" vs "Price dropped" (misses price stayed flat!)',
          '"All voters backed X" vs "No voter backed X" (misses partial vote!)',
          'At least one third case breaks Either-Or -> Answer: Neither follows',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sc-eo-5',
    type: 'exam_trap',
    title: 'False Cause Exhaustion & Missing Tie Cases',
    subtitle: 'Either-Or Traps in Banking Prelims',
    content: {
      trapInsight: {
        trapName: 'Assuming Only Two Causes Exist ("Either Engine Failure or Pilot Error")',
        fallacyExplanation:
          'When a flight is delayed, students accept "Either technical fault occurred or crew was late" as Either-Or, forgetting weather delays, ATC congestion, or security checks!',
        correctReasoning:
          'Either-Or requires explicit textual restriction ("The lone medal went solely to either A or B") OR true logical negation (P vs Not-P).',
        howToEvade:
          'Check if a third realistic possibility (tie, unchanged value, external factor) exists under the printed premise.',
        speedRule: 'True Contradiction = P vs Not-P (or explicit binary partition stated in prompt).',
      },
    },
  },
  {
    id: 'sc-eo-6',
    type: 'worked_example',
    title: 'Walkthrough: Explicit Disjunction Resolution',
    subtitle: 'Disjunctive Syllogism in Action',
    content: {
      exampleProblem: {
        statement:
          'Statement: "Only one winner claims Trophy Z, and both finalists Riya and Dev finished tied ahead of all others before the final tie-breaker." Conclusions: I. Riya wins Trophy Z. II. Dev wins Trophy Z.',
        steps: [
          {
            stepNumber: 1,
            title: 'Test each conclusion independently',
            explanation: 'Because Trophy Z goes to a lone winner after the unresolved tie-breaker, neither Riya alone nor Dev alone is certain yet.',
          },
          {
            stepNumber: 2,
            title: 'Check complete exhaustion between Riya and Dev',
            explanation: 'Exactly one finalist wins Trophy Z and no third contender remains -> one of I or II MUST hold.',
          },
        ],
        finalAnswer: 'Either conclusion I or II follows.',
      },
    },
  },
  {
    id: 'sc-eo-7',
    type: 'active_recall',
    title: 'Active Recall: Contrary vs Exhaustive Test',
    subtitle: 'Spot the Missing Third Outcome',
    content: {
      recallChallenge: {
        prompt: 'Judge whether Either-Or holds:',
        question:
          'Statement: "Share price of Corp K reacts immediately after quarterly earnings release tomorrow." Conclusion I: Share price of Corp K will rise tomorrow. Conclusion II: Share price of Corp K will fall tomorrow.',
        hint: 'Check whether remaining unchanged is excluded by "reacts" or left possible without directional restriction.',
        answer: 'Neither conclusion I nor II follows.',
        explanation:
          'Neither rise nor fall is guaranteed individually, and without explicit exclusion of unchanged price or mixed intraday reaction, Either-Or fails.',
      },
    },
  },
  {
    id: 'sc-eo-8',
    type: 'concept_summary',
    title: 'Summary: Either-Or & Disjunctive Reasoning',
    subtitle: 'Exhaustive Checkpoints',
    content: {
      summaryData: {
        mainConcept: 'Disjunctive Syllogism & Contradictory Partitioning',
        governingRule:
          '(A v B) + (~A) resolves definitely to B; unresolved binary partitions trigger Either-Or ONLY when zero third state exists.',
        importantExample:
          '"Single seat goes to Ravi or Anita" -> Either Ravi gets it or Anita gets it; "Price changes: Rise vs Fall" misses zero-change -> Neither unless stated strictly nonzero.',
        keyTakeaway:
          'Check for hidden third options before ever marking "Either I or II follows".',
      },
    },
  },
];

const EITHER_OR_SC_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sc-eo-task-1',
    type: 'conclusion_validation',
    title: 'Identify True Either-Or Pair',
    instructions: 'Select the accurate verdict when the lone gold coin lies in either Box A or Box B.',
    data: {
      statementContext:
        'Statement: "Inspector sealed one gold coin strictly inside either Box A or Box B (not both)." Conclusions: I. The gold coin is inside Box A. II. The gold coin is inside Box B.',
      conclusions: [
        'Either conclusion I or II follows',
        'Both conclusions I and II follow',
        'Only conclusion I follows',
        'Neither conclusion I nor II follows',
      ],
      options: [
        { id: 'o1', text: 'Either conclusion I or II follows', isCorrect: true },
        { id: 'o2', text: 'Both conclusions I and II follow', isCorrect: false },
        { id: 'o3', text: 'Only conclusion I follows', isCorrect: false },
        { id: 'o4', text: 'Neither conclusion I nor II follows', isCorrect: false },
      ],
      explanation: 'Single coin strictly inside one of two boxes guarantees Either I or II with zero third possibility.',
    },
  },
  {
    id: 'sc-eo-task-2',
    type: 'conclusion_validation',
    title: 'Check Excluded Boundary Split',
    instructions: 'Evaluate "Tomorrow’s noon temperature will NOT equal 25°C."',
    data: {
      statementContext:
        'Statement: "Tomorrow’s noon temperature will NOT equal 25°C." Conclusions: I. Temp > 25°C. II. Temp < 25°C.',
      conclusions: [
        'Either conclusion I or II follows',
        'Neither conclusion I nor II follows',
        'Only conclusion I follows',
        'Both conclusions I and II follow',
      ],
      options: [
        { id: 'o1', text: 'Either conclusion I or II follows', isCorrect: true },
        { id: 'o2', text: 'Neither conclusion I nor II follows', isCorrect: false },
        { id: 'o3', text: 'Only conclusion I follows', isCorrect: false },
        { id: 'o4', text: 'Both conclusions I and II follow', isCorrect: false },
      ],
      explanation: 'Because 25°C is explicitly ruled out, every possible temperature is either above 25°C or below 25°C.',
    },
  },
  {
    id: 'sc-eo-task-3',
    type: 'fill_missing',
    title: 'Apply Disjunctive Syllogism',
    instructions: 'Resolve "Either Vault 1 or Vault 2 holds the key; Vault 1 was verified empty."',
    data: {
      sentenceWithBlank: 'Since Vault 1 holds zero keys, Vault 2 ___ .',
      missingOptions: [
        { id: 'f1', text: 'definitely holds the key', isCorrect: true },
        { id: 'f2', text: 'is also definitely empty', isCorrect: false },
        { id: 'f3', text: 'cannot be opened without Vault 1', isCorrect: false },
        { id: 'f4', text: 'may still leave Either-Or open', isCorrect: false },
      ],
      explanation: '(A v B) combined with (~A) logically forces B.',
    },
  },
  {
    id: 'sc-eo-task-4',
    type: 'match',
    title: 'Match Pair Structure to Verdict',
    instructions: 'Pair each conclusion set over uncertain quantity N with its logical status.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'N >= 10 and N < 10 (N unknown)', right: 'Either I or II (exhausts all reals)' },
        { id: 'm2', left: 'N > 10 and N < 10 (N unknown)', right: 'Neither (misses N = 10)' },
        { id: 'm3', left: '"All voted Yes" and "None voted Yes"', right: 'Neither (misses partial vote)' },
        { id: 'm4', left: '"X qualified" and "X did not qualify"', right: 'Either I or II (exact negation pair)' },
      ],
      explanation: 'Checking the boundary case prevents every Either-Or trap.',
    },
  },
];

const EITHER_OR_SC_PRACTICE: StatementConclusionSeedQuestion[] = [
  buildQuestion(
    'sce-q-01',
    'Either-Or & Conditional Contrasts',
    'easy',
    'Statement: "Exactly one candidate among Neha and Rohit will receive the sole Best Intern award."\nConclusions:\nI. Neha receives the Best Intern award.\nII. Rohit receives the Best Intern award.',
    OPT_EITHER,
    2,
    'Exactly one winner comes strictly from {Neha, Rohit}. Neither holds alone, yet together they exhaust all possibilities -> Either I or II follows.',
    ['statement-conclusion', 'sc-either-or']
  ),
  buildQuestion(
    'sce-q-02',
    'Either-Or & Conditional Contrasts',
    'easy',
    'Statement: "Either Train 108 arrives on Platform 2 today or it is routed to Platform 4."\nConclusions:\nI. Train 108 arrives on Platform 2 today.\nII. Train 108 is routed to Platform 4 today.',
    OPT_EITHER,
    2,
    'The exclusive binary statement guarantees one of the two platforms without specifying which -> Either I or II follows.',
    ['statement-conclusion', 'sc-either-or']
  ),
  buildQuestion(
    'sce-q-03',
    'Either-Or & Conditional Contrasts',
    'easy',
    'Statement: "Every applicant at Desk A cleared Round 1, yet final selection depends on Round 2 scores not yet released."\nConclusions:\nI. Every applicant at Desk A will be selected finally.\nII. Zero applicants at Desk A will be selected finally.',
    OPT_EITHER,
    3,
    'Partial selection (some selected, some rejected) is completely possible -> two extreme contraries leave Neither follows.',
    ['statement-conclusion', 'sc-either-or']
  ),
  buildQuestion(
    'sce-q-04',
    'Either-Or & Conditional Contrasts',
    'easy',
    'Statement: "Either the printer lacks ink or its Wi-Fi module has disconnected; the ink cartridge is completely full."\nConclusions:\nI. The printer’s Wi-Fi module has disconnected.\nII. The printer lacks ink.',
    OPT_STD,
    0,
    'Full ink negates the first branch (~I), forcing the second branch (Wi-Fi disconnected, I follows definitely).',
    ['statement-conclusion', 'sc-either-or']
  ),
  buildQuestion(
    'sce-q-05',
    'Either-Or & Conditional Contrasts',
    'medium',
    'Statement: "A sudden traffic jam froze Junction P at 9 AM."\nConclusions:\nI. A road accident blocked Junction P.\nII. A broken signal controller caused the jam at Junction P.',
    OPT_EITHER,
    3,
    'VIP convoy, waterlogging, road work, or breakdown could also cause congestion — not exhaustive! Neither follows.',
    ['statement-conclusion', 'sc-either-or']
  ),
  buildQuestion(
    'sce-q-06',
    'Either-Or & Conditional Contrasts',
    'medium',
    'Statement: "Club K’s audit report shows total membership this quarter is strictly NOT equal to 200."\nConclusions:\nI. Club K’s membership is greater than 200.\nII. Club K’s membership is less than 200.',
    OPT_EITHER,
    2,
    'Excluding M = 200 partitions all possible member counts cleanly into M > 200 or M < 200 -> Either I or II follows.',
    ['statement-conclusion', 'sc-either-or']
  ),
  buildQuestion(
    'sce-q-07',
    'Either-Or & Conditional Contrasts',
    'medium',
    'Statement: "Meera plays Chess tonight if and only if Rain stops before 7 PM."\nConclusions:\nI. Rain stops before 7 PM -> Meera plays Chess tonight.\nII. Rain continues past 7 PM -> Meera does not play Chess tonight.',
    OPT_STD,
    2,
    '"If and only if" gives BOTH forward implication (I) and inverse/contrapositive negation (II). Both follow.',
    ['statement-conclusion', 'sc-either-or']
  ),
  buildQuestion(
    'sce-q-08',
    'Either-Or & Conditional Contrasts',
    'medium',
    'Statement: "During inspection, Officer T confirmed File #42 sits either inside Cabinet North or Cabinet South (never elsewhere)."\nConclusions:\nI. File #42 sits inside Cabinet North.\nII. File #42 does NOT sit inside Cabinet North.',
    OPT_EITHER,
    2,
    'Note: Cabinet North vs NOT in Cabinet North is an exact P vs Not-P contradiction (and "not in North" means it sits in South). Either I or II follows.',
    ['statement-conclusion', 'sc-either-or']
  ),
  buildQuestion(
    'sce-q-09',
    'Either-Or & Conditional Contrasts',
    'hard',
    'Statement: "Annual performance bonus unlocks ONLY if branch profit grows by at least 12%."\nConclusions:\nI. Branches growing profit by 8% do not unlock the annual bonus.\nII. Every branch growing profit by 15% automatically doubles staff salaries.',
    OPT_STD,
    0,
    'Growth >= 12% is necessary; 8% fails necessity so bonus does not unlock (I follows). Salary doubling is unmentioned (II fails).',
    ['statement-conclusion', 'sc-either-or']
  ),
  buildQuestion(
    'sce-q-10',
    'Either-Or & Conditional Contrasts',
    'hard',
    'Statement: "Team Red advances to finals unless Team Blue wins tonight; rain washed out tonight’s match with zero winner declared."\nConclusions:\nI. Team Blue did not win tonight.\nII. Team Red advances to finals.',
    OPT_STD,
    2,
    'Zero winner declared confirms Team Blue did not win (I). Applying "A unless B" (~B => A) guarantees Team Red advances (II). Both follow.',
    ['statement-conclusion', 'sc-either-or']
  ),
  buildQuestion(
    'sce-q-11',
    'Either-Or & Conditional Contrasts',
    'hard',
    'Statement: "Parcel 9 weighs an exact whole number of kilograms strictly less than 12 kg."\nConclusions:\nI. Parcel 9 weighs exactly 11 kg.\nII. Parcel 9 weighs 10 kg or less.',
    OPT_EITHER,
    2,
    'Whole numbers strictly below 12 are {0, 1, ..., 10, 11}. Every valid weight is either 11 kg (I) or at most 10 kg (II), forming an exhaustive Either-Or.',
    ['statement-conclusion', 'sc-either-or']
  ),
  buildQuestion(
    'sce-q-12',
    'Either-Or & Conditional Contrasts',
    'hard',
    'Statement: "Quarterly output of Plant M never matched last year’s Q1 figure of 500 units."\nConclusions:\nI. Quarterly output was strictly above 500 units.\nII. Quarterly output fell strictly below 500 units.',
    OPT_EITHER,
    2,
    'Never matching 500 removes equality (= 500), forcing output to be either strictly above 500 or strictly below 500 -> Either I or II follows.',
    ['statement-conclusion', 'sc-either-or']
  ),
];

const EITHER_OR_SC_PYQS: PYQItem[] = [
  buildPYQ(
    'sce-01',
    'IBPS PO Prelims',
    2022,
    'Statement: "The suspect escaped either through the East gate or through the West courtyard."\nConclusions:\nI. The suspect escaped through the East gate.\nII. The suspect escaped through the West courtyard.',
    OPT_EITHER,
    2,
    'Exhaustive binary escape routes leave each individually uncertain while guaranteeing Either I or II follows.',
    ['statement-conclusion', 'sc-either-or', 'pyq']
  ),
  buildPYQ(
    'sce-02',
    'SBI Clerk Prelims',
    2023,
    'Statement: "No student failed the coding round unless they left Question 3 unattempted."\nConclusions:\nI. Every student who failed the coding round left Question 3 unattempted.\nII. Every student who left Question 3 unattempted failed the coding round.',
    OPT_STD,
    0,
    '"Not Failed unless Left Q3" equals "Failed => Left Q3" (I follows). Attempting every question guarantees passing, whereas leaving Q3 does not force failure if partial marks suffice (II fails).',
    ['statement-conclusion', 'sc-either-or', 'pyq']
  ),
  buildPYQ(
    'sce-03',
    'SSC CGL Tier-II',
    2022,
    'Statement: "Profit earned by Firm Q in FY24 differed from its FY23 profit."\nConclusions:\nI. Firm Q earned more profit in FY24 than FY23.\nII. Firm Q earned less profit in FY24 than FY23.',
    OPT_EITHER,
    2,
    '"Differed from" strictly eliminates equality (FY24 = FY23), forcing profit either rose (I) or fell (II) -> Either I or II follows.',
    ['statement-conclusion', 'sc-either-or', 'pyq']
  ),
  buildPYQ(
    'sce-04',
    'UPSC CSAT',
    2021,
    'Statement: "Unless irrigation canals are desilted before June, paddy output in Zone L drops sharply."\nConclusions:\nI. If Zone L records a sharp drop in paddy output, canals were definitely not desilted.\nII. If paddy output in Zone L did not drop sharply, canals were desilted before June.',
    OPT_STD,
    1,
    'Contrapositive of (~Desilted => Drop) is (~Drop => Desilted, II follows). Drops could also result from pests or drought, invalidating the converse (I fails).',
    ['statement-conclusion', 'sc-either-or', 'pyq']
  ),
];

// ─── Subtopic 5: Multi-Statement Synthesis & CSAT Passage Inference ───────────

const MULTI_PREMISE_SEQUENCES: VisualSequence[] = [
  {
    id: 'sc-mp-1',
    type: 'concept_hook',
    title: 'Synthesizing Multi-Sentence Passages & Corollaries',
    subtitle: 'CSAT & IBPS Mains Logical Inference',
    content: {
      heroStatement:
        'Longer Banking Mains and UPSC CSAT passages weave 3 to 5 sentences with economic statistics, causal constraints, and scope caveats — find the ONE conclusion integrating them cleanly without inventing new leaps.',
      explanation:
        'A sound passage conclusion bridges two premises inside the paragraph rather than picking an isolated minor detail or preaching an external policy.',
    },
  },
  {
    id: 'sc-mp-2',
    type: 'relationship_viz',
    title: 'Four Passage-Conclusion Synthesis Patterns',
    subtitle: 'Bridging Premise A + Premise B',
    content: {
      heroStatement: 'Inspect the four core deduction patterns used in multi-premise CSAT and Banking sets.',
      diagramType: 'relational_flow',
      caseExplorer: {
        title: 'Multi-Premise Synthesis Patterns',
        cases: [
          {
            id: 'mp-chain',
            label: '1. Causal / Logical Relay',
            badge: 'Premise A + Premise B',
            rule: 'Premise 1 connects X -> Y; Premise 2 connects Y -> Z; valid conclusion synthesizes X -> Z.',
            example: '"Soil moisture aids germination; mulch retains moisture" -> Mulch indirectly supports germination.',
            color: 'navy',
          },
          {
            id: 'mp-paradox',
            label: '2. Rate vs Absolute Total Synthesis',
            badge: 'CSAT Classic',
            rule: 'Percentage growth on a tiny base can remain smaller in absolute volume than slower growth on a huge base.',
            example: 'Country X grew 10% vs Country Y 2% does NOT prove X added more absolute tonnage without base figures!',
            color: 'blue',
          },
          {
            id: 'mp-correlation',
            label: '3. Correlation vs Causation',
            badge: 'Reject Causal Leap',
            rule: 'Simultaneous rise in Variable A and Variable B does NOT establish A caused B; both may share a common factor C.',
            example: 'More ice-cream sales and more drownings in summer share warmer weather as common driver.',
            color: 'emerald',
          },
          {
            id: 'mp-corollary',
            label: '4. CSAT "Logical Corollary"',
            badge: 'Least Assumptions',
            rule: 'Pick the choice relying on ZERO unstated leaps while capturing the central constraint or consequence of the paragraph.',
            example: 'Reject emotional slogans or broad future guarantees even when topically relevant.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'sc-mp-3',
    type: 'formula_rule',
    title: 'The Multi-Premise Linking Rule',
    subtitle: 'Chain Verification',
    content: {
      heroStatement: 'Combine Only Shared Middle Terms That Align in Quantifier Scope',
      governingFormula: 'Premise 1 (All/Some A -> B) + Premise 2 (B -> C)  ==>  Conclude (A -> C) ONLY via Universal Middle Term',
      formulaVariables: [
        { symbol: 'Rate vs Count', meaning: 'Higher % rate does NOT imply higher absolute value without base parity.' },
        { symbol: 'Correlation', meaning: 'Co-occurrence != Cause unless controlled mechanism is stated.' },
        { symbol: 'Scope Limit', meaning: 'Keep geographical region and timeframe anchored to the passage.' },
      ],
      whenToUse: 'Apply across 2-4 statement Banking/CSAT inference questions.',
      whenNotToUse: 'Never bridge two sentences if the shared term is merely "some" in both sentences.',
    },
  },
  {
    id: 'sc-mp-4',
    type: 'comparison',
    title: 'Sound Corollary vs External Extrapolation',
    subtitle: 'UPSC CSAT Pruning Standard',
    content: {
      heroStatement: 'Compare Passage Conclusions Side-by-Side',
      comparisonLeft: {
        title: 'Sound Passage Conclusion',
        items: [
          'Relies strictly on premises stated in the short paragraph',
          'Uses calibrated precision ("can reduce", "not necessarily", "depends on")',
          'Holds even under cautious adversarial interpretation',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Speculative Trap Option',
        items: [
          'Invents policy prescriptions ("Parliament must pass a law...")',
          'Treats percentage rate as absolute count',
          'Generalizes local pilot findings across the entire planet',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'sc-mp-5',
    type: 'exam_trap',
    title: 'Average/Percentage Base-Rate Fallacies in Passages',
    subtitle: 'Quantitative Logic Meets Verbal Reasoning',
    content: {
      trapInsight: {
        trapName: 'Concluding "Absolute Value Exceeded" From Percentage Growth Alone',
        fallacyExplanation:
          'Passage states "Exports of Cotton rose 40% while Steel rose 15%". Candidates accept "More tonnes of Cotton were exported than Steel". Without initial export baselines, 40% of 100 (= 40) trails 15% of 10,000 (= 1,500)!',
        correctReasoning:
          'Percentage changes only tell relative shifts within each category unless starting bases are stated equal.',
        howToEvade:
          'Substitute unequal test numbers (e.g., 100 vs 10,000) before accepting any cross-category numerical conclusion.',
        speedRule: 'Higher % change !=> Higher absolute value; Higher average !=> Every member exceeds lower group!',
      },
    },
  },
  {
    id: 'sc-mp-6',
    type: 'worked_example',
    title: 'Walkthrough: Dual-Premise Synthesis',
    subtitle: 'IBPS PO Mains Format',
    content: {
      exampleProblem: {
        statement:
          'Statements: (1) Automated toll plazas cut average highway queue wait time from 9 minutes to 2 minutes. (2) Shorter queue wait times significantly lower idling fuel consumption by trucks. Conclusion: Automated toll plazas contribute to reducing fuel wasted by trucks waiting at highway tolls.',
        steps: [
          {
            stepNumber: 1,
            title: 'Link Premise 1 to Premise 2 via "shorter queue wait times"',
            explanation: 'Automated plazas -> shorter wait times -> lower idling fuel consumption.',
          },
          {
            stepNumber: 2,
            title: 'Check modifier calibration',
            explanation: '"Contribute to reducing fuel wasted at tolls" avoids exaggerating into "eliminate all fuel expense globally".',
          },
        ],
        finalAnswer: 'The conclusion strictly follows.',
      },
    },
  },
  {
    id: 'sc-mp-7',
    type: 'active_recall',
    title: 'Active Recall: Base-Rate Percentage Trap',
    subtitle: 'Test Numerical Verbal Logic',
    content: {
      recallChallenge: {
        prompt: 'Judge cleanly:',
        question:
          'Statement: "District A recorded a 50% rise in solar installations this year, whereas District B recorded a 10% rise." Conclusion: District A installed more new solar systems in absolute numbers than District B.',
        hint: 'Test if District A started with 10 systems vs District B starting with 1,000 systems.',
        answer: 'Conclusion does NOT follow.',
        explanation:
          '50% of 10 = 5 new systems, while 10% of 1,000 = 100 new systems. Without initial installation counts, percentage growth never establishes absolute count superiority.',
      },
    },
  },
  {
    id: 'sc-mp-8',
    type: 'concept_summary',
    title: 'Summary: Multi-Premise Passage Deduction',
    subtitle: 'CSAT & Mains Synthesis Rules',
    content: {
      summaryData: {
        mainConcept: 'Premise Chaining, Correlation Caution & Base-Rate Verification',
        governingRule:
          'Bridge shared variables cleanly; reject causal claims from correlation and absolute claims from raw percentages.',
        importantExample:
          'A -> B and B -> C yields A -> C, whereas A + B co-occurring does not prove A causes B.',
        keyTakeaway:
          'Calibrated, assumption-free conclusions defeat dramatic, prescriptive distractors.',
      },
    },
  },
];

const MULTI_PREMISE_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sc-mp-task-1',
    type: 'conclusion_validation',
    title: 'Chain Two Premises Logically',
    instructions: 'Select the sound synthesis combining both premises without external leaps.',
    data: {
      statementContext:
        '(1) Micro-irrigation lowers water evaporation losses in orchards. (2) Reduced evaporation leaves more water available for root uptake in dry spells.',
      conclusions: [
        'Micro-irrigation helps preserve orchard moisture availability during dry spells.',
        'Micro-irrigation eliminates droughts worldwide forever.',
        'Flood irrigation destroys every orchard within two years.',
        'Rainfall never benefits irrigated orchards.',
      ],
      options: [
        { id: 'o1', text: 'Micro-irrigation helps preserve orchard moisture availability during dry spells.', isCorrect: true },
        { id: 'o2', text: 'Micro-irrigation eliminates droughts worldwide forever.', isCorrect: false },
        { id: 'o3', text: 'Flood irrigation destroys every orchard within two years.', isCorrect: false },
        { id: 'o4', text: 'Rainfall never benefits irrigated orchards.', isCorrect: false },
      ],
      explanation: 'Relay chains: Micro-irrigation -> less evaporation -> more moisture for roots.',
    },
  },
  {
    id: 'sc-mp-task-2',
    type: 'fill_missing',
    title: 'Spot Missing Base-Rate Information',
    instructions: 'Identify why 30% growth in Firm P vs 10% in Firm Q cannot prove higher revenue.',
    data: {
      sentenceWithBlank: 'Percentage growth cannot establish higher rupee gain without knowing ___ .',
      missingOptions: [
        { id: 'f1', text: 'the starting revenue baseline of both firms', isCorrect: true },
        { id: 'f2', text: 'the stock ticker symbols of both firms', isCorrect: false },
        { id: 'f3', text: 'how many offices each firm leases', isCorrect: false },
        { id: 'f4', text: 'next year’s inflation forecast', isCorrect: false },
      ],
      explanation: 'Base size governs absolute rupee magnitude of any percentage change.',
    },
  },
  {
    id: 'sc-mp-task-3',
    type: 'conclusion_validation',
    title: 'Reject Correlation-to-Causation Leap',
    instructions: 'Given: "Cities with more libraries also record higher coffee shop sales." Pick the valid deduction.',
    data: {
      statementContext:
        'Statement: Across 50 cities, higher library density strongly correlates with higher coffee shop sales.',
      conclusions: [
        'Higher library density and higher coffee sales tend to occur in the same cities.',
        'Reading library books directly causes people to drink coffee.',
        'Closing all coffee shops will force libraries to shut down.',
        'Every coffee drinker borrows ten library books weekly.',
      ],
      options: [
        { id: 'o1', text: 'Higher library density and higher coffee sales tend to occur in the same cities.', isCorrect: true },
        { id: 'o2', text: 'Reading library books directly causes people to drink coffee.', isCorrect: false },
        { id: 'o3', text: 'Closing all coffee shops will force libraries to shut down.', isCorrect: false },
        { id: 'o4', text: 'Every coffee drinker borrows ten library books weekly.', isCorrect: false },
      ],
      explanation: 'Confounding urban density/income factors can drive both; only co-occurrence is established.',
    },
  },
  {
    id: 'sc-mp-task-4',
    type: 'match',
    title: 'Match Passage Fallacy to Example',
    instructions: 'Pair each fallacy name with its hallmark incorrect conclusion.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Base-Rate Neglect', right: '"20% rise beats 5% rise in absolute units"' },
        { id: 'm2', left: 'Post Hoc Causal Leap', right: '"Co-occurring A and B means A causes B"' },
        { id: 'm3', left: 'Ecological Fallacy', right: '"Higher city average proves every citizen beats all others"' },
        { id: 'm4', left: 'Prescriptive Shift', right: '"Concluding policy recommendation from factual trend"' },
      ],
      explanation: 'Spotting these 4 classic fallacies resolves UPSC CSAT & IBPS Mains passages cleanly.',
    },
  },
];

const MULTI_PREMISE_PRACTICE: StatementConclusionSeedQuestion[] = [
  buildQuestion(
    'scm-q-01',
    'Multi-Premise Passage Inference',
    'easy',
    'Statements: (1) Urban trees cool surrounding street air through shade and transpiration. (2) Lower street temperatures cut peak daytime air-conditioning electricity demand.\nConclusion: Expanding tree shade along city streets can help moderate peak daytime cooling demand.',
    [
      'Conclusion definitely follows',
      'Conclusion is definitely false',
      'Conclusion contradicts Statement 1',
      'Conclusion cannot be derived from statements',
    ],
    0,
    'Statement (1) connects street trees -> cooler air; (2) connects cooler air -> lower peak AC electricity demand. Synthesis holds cleanly.',
    ['statement-conclusion', 'sc-multi-premise']
  ),
  buildQuestion(
    'scm-q-02',
    'Multi-Premise Passage Inference',
    'easy',
    'Statements: (1) Battery electric ferries emit zero tailpipe carbon during operation. (2) Harbor X replaced all four diesel harbour ferries with electric ferries fueled by grid electricity.\nConclusions:\nI. Harbor X’s operating ferry fleet produces zero direct tailpipe carbon.\nII. Harbor X eliminated 100% of industrial emissions throughout the city.',
    OPT_STD,
    0,
    'I synthesizes (1) + (2) directly; eliminating 100% of ALL city emissions overclaims vastly (II fails).',
    ['statement-conclusion', 'sc-multi-premise']
  ),
  buildQuestion(
    'scm-q-03',
    'Multi-Premise Passage Inference',
    'easy',
    'Passage: "Village V switched from flood irrigation to drip emitters and harvested 15% more tomatoes while consuming 30% less borewell water."\nConclusions:\nI. Tomato output per litre of borewell water used rose significantly in Village V.\nII. Every crop grown anywhere in the country yields 15% more under drip emitters.',
    OPT_STD,
    0,
    'Higher output (+15%) over less water (-30%) strictly raises output per litre (I follows). Generalizing to every crop nationally fails (II).',
    ['statement-conclusion', 'sc-multi-premise']
  ),
  buildQuestion(
    'scm-q-04',
    'Multi-Premise Passage Inference',
    'easy',
    'Passage: "City K’s bike-lane expansion coincided with a 22% rise in bicycle commuting, though overall rush-hour car counts stayed unchanged."\nConclusions:\nI. Bicycle commuting increased in City K after the bike-lane expansion.\nII. Car traffic in City K fell by 22% following bike-lane construction.',
    OPT_STD,
    0,
    '22% rise confirms I, while "car counts stayed unchanged" directly contradicts II.',
    ['statement-conclusion', 'sc-multi-premise']
  ),
  buildQuestion(
    'scm-q-05',
    'Multi-Premise Passage Inference',
    'medium',
    'Passage: "Firm A increased its marketing spend by 50%, and quarterly revenue grew by 5%. Meanwhile Firm B held marketing constant and grew quarterly revenue by 12%."\nConclusions:\nI. Marketing spend alone does not guarantee proportionately faster revenue growth across firms.\nII. Firm B earned a higher total rupee revenue than Firm A.',
    OPT_STD,
    0,
    'Firm B outgrowing Firm A in % despite flat marketing proves marketing % alone doesn’t dictate growth % (I follows). Rupee totals are unmentioned (II fails).',
    ['statement-conclusion', 'sc-multi-premise']
  ),
  buildQuestion(
    'scm-q-06',
    'Multi-Premise Passage Inference',
    'medium',
    'Passage: "A survey shows districts with higher adult literacy rates also have lower infant mortality rates, largely alongside better rural clinic density."\nConclusions:\nI. Teaching adults to read alone guarantees zero infant mortality without clinics.\nII. Literacy and clinic density are both observed in districts with better infant survival.',
    OPT_STD,
    1,
    'Clinic density is explicitly noted alongside literacy -> I exaggerates wildly; II captures the joint association accurately.',
    ['statement-conclusion', 'sc-multi-premise']
  ),
  buildQuestion(
    'scm-q-07',
    'Multi-Premise Passage Inference',
    'medium',
    'Passage: "Team Alpha scored higher average marks than Team Beta in Aptitude. Yet Team Beta’s highest scorer outperformed everyone in Team Alpha."\nConclusions:\nI. Team Alpha does not contain the single top scorer across both teams.\nII. Every member of Team Alpha beat every member of Team Beta.',
    OPT_STD,
    0,
    'Since Beta’s top scorer beat everyone in Alpha, the global top scorer lies outside Alpha (I follows) and every-beat-every is false (II fails).',
    ['statement-conclusion', 'sc-multi-premise']
  ),
  buildQuestion(
    'scm-q-08',
    'Multi-Premise Passage Inference',
    'medium',
    'Passage: "Country S subsidizes rooftop solar installations, whereas Country T taxes coal power heavily; both nations cut grid coal share by 12 percentage points."\nConclusions:\nI. Distinct policy instruments coincided with similar reductions in coal share across S and T.\nII. Subsidizing solar is strictly cheaper than taxing coal for every country.',
    OPT_STD,
    0,
    'Both countries achieved 12-point cuts via different instruments (I follows); comparative fiscal cost is unstated (II fails).',
    ['statement-conclusion', 'sc-multi-premise']
  ),
  buildQuestion(
    'scm-q-09',
    'Multi-Premise Passage Inference',
    'hard',
    'Passage: "Cold-chain failures spoil up to 25% of perishable vaccines in remote clinics lacking stable grid power. Solar direct-drive refrigerators hold internal temperatures safely for 72 hours without batteries."\nConclusions:\nI. Solar direct-drive units address the power-stability vulnerability behind remote cold-chain losses.\nII. Installing solar refrigerators eliminates 100% of vaccine delivery logistics problems worldwide.',
    OPT_STD,
    0,
    'Connecting grid-power cold failure + 72-hour solar cooling validates I; claiming 100% global logistics solution fails (II).',
    ['statement-conclusion', 'sc-multi-premise']
  ),
  buildQuestion(
    'scm-q-10',
    'Multi-Premise Passage Inference',
    'hard',
    'Passage: "When Speed Limit on Corridor E dropped from 100 km/h to 80 km/h, severe collisions declined by 34% while average trip time increased by just 4 minutes."\nConclusions:\nI. Lowering highway speed was accompanied by a substantial safety improvement with minimal delay.\nII. Driving at 80 km/h uses 34% less fuel than driving at 100 km/h.',
    OPT_STD,
    0,
    'Safety drop (34%) alongside small delay (4 min) supports I; fuel savings percentages are completely absent (II fails).',
    ['statement-conclusion', 'sc-multi-premise']
  ),
  buildQuestion(
    'scm-q-11',
    'Multi-Premise Passage Inference',
    'hard',
    'Passage: "All registered journals indexed in Database D follow peer review. Magazine M is widely cited by journalists, yet Magazine M is absent from Database D."\nConclusions:\nI. Magazine M definitely does NOT follow peer review.\nII. Being widely cited by journalists does not ensure indexing in Database D.',
    OPT_STD,
    1,
    'Classic inverse fallacy trap! Database D => Peer Review does NOT mean ~Database D => ~Peer Review (I fails; Magazine M might peer review without joining D!). However, being widely cited while absent from D proves citation alone doesn’t force indexing (II follows).',
    ['statement-conclusion', 'sc-multi-premise']
  ),
  buildQuestion(
    'scm-q-12',
    'Multi-Premise Passage Inference',
    'hard',
    'Passage: "Over five years, City R’s population rose 10%, yet municipal bus ridership dropped 15% as affordable app-based two-wheeler taxis spread rapidly."\nConclusions:\nI. Population growth did not translate into higher municipal bus ridership in City R.\nII. Shifting travel preferences away from municipal buses coincided with the growth of two-wheeler taxis.',
    OPT_STD,
    2,
    '+10% population alongside -15% bus ridership confirms I; rapid rise of app two-wheelers coinciding with bus drop confirms II safely without claiming sole causation. Both follow.',
    ['statement-conclusion', 'sc-multi-premise']
  ),
];

const MULTI_PREMISE_PYQS: PYQItem[] = [
  buildPYQ(
    'scm-01',
    'UPSC CSAT',
    2021,
    'Passage: "Many small farmers cannot afford cold storage and therefore sell perishables immediately at harvest when market prices sit lowest."\nWhich conclusion follows most logically?',
    [
      'Lack of affordable storage restricts harvest-time selling flexibility for many small farmers.',
      'Government must ban private cold storage owners.',
      'Large farmers never lose money on any crop.',
      'Market prices remain lowest throughout all twelve months.',
    ],
    0,
    'Directly synthesizes inability to afford storage + forced immediate harvest sale.',
    ['statement-conclusion', 'sc-multi-premise', 'pyq']
  ),
  buildPYQ(
    'scm-02',
    'IBPS PO Mains',
    2022,
    'Statements: (1) Branch H digitized 90% of loan processing documents this year. (2) Digital loan files clear verification in 2 days compared to 9 days for physical files.\nConclusions:\nI. Most loan processing files at Branch H now qualify for the faster 2-day digital verification track.\nII. Zero physical documents remain anywhere inside Branch H.',
    OPT_STD,
    0,
    '90% digitization proves most files move via the 2-day digital track (I follows), while 10% remaining physical refutes zero physical files (II fails).',
    ['statement-conclusion', 'sc-multi-premise', 'pyq']
  ),
  buildPYQ(
    'scm-03',
    'SSC CGL Tier-II',
    2023,
    'Passage: "While 60% of Company L’s senior executives hold engineering degrees, all newly hired engineers start in technical testing before management."\nConclusions:\nI. Every newly hired engineer at Company L becomes a senior executive.\nII. Initial placement for newly hired engineers at Company L is in technical testing.',
    OPT_STD,
    1,
    'Most senior executives having engineering degrees does not guarantee management promotion for every hire (I fails); initial technical testing placement is explicitly stated (II follows).',
    ['statement-conclusion', 'sc-multi-premise', 'pyq']
  ),
  buildPYQ(
    'scm-04',
    'OPSC CSAT',
    2023,
    'Passage: "Strict emission checks cut particulate pollution by 28% in Zone C, though nitrogen oxides stayed unchanged due to steady heavy-freight traffic."\nWhich conclusion follows directly?',
    [
      'Emission checks reduced particulate levels in Zone C without curbing all air pollutants equally.',
      'Heavy trucks emit zero particulate matter.',
      'Zone C now enjoys cleaner air than every national park.',
      'Nitrogen oxides are harmless to human lungs.',
    ],
    0,
    '28% drop in particulates paired with flat NOx shows uneven reduction across pollutants directly.',
    ['statement-conclusion', 'sc-multi-premise', 'pyq']
  ),
];

// ─── Subtopic Bundle Registry ─────────────────────────────────────────────────

export interface StatementConclusionSubtopicBundle {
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
  practiceQuestions: StatementConclusionSeedQuestion[];
  pyqs: PYQItem[];
  tagSlugs: string[];
}

export const STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES: Record<
  StatementConclusionSubtopicKey,
  StatementConclusionSubtopicBundle
> = {
  direct_implication_and_restatement: {
    nodeId: SC_NS_UUIDS.direct_implication_and_restatement.nodeId,
    slug: 'direct_implication_and_restatement',
    title: 'Direct Deductive Implication & Necessary Restatement',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Conclusion/direct_implication_and_restatement',
    serialNumber: '01.02.04.01',
    lessonId: SC_NS_UUIDS.direct_implication_and_restatement.lessonId,
    topicId: SC_NS_UUIDS.direct_implication_and_restatement.topicId,
    summary:
      'Exact paraphrases, 100% percentage complements, modus ponens, and contrapositive vs converse distinctions.',
    sequences: DIRECT_IMPLICATION_SEQUENCES,
    tasks: DIRECT_IMPLICATION_TASKS,
    practiceQuestions: DIRECT_IMPLICATION_PRACTICE,
    pyqs: DIRECT_IMPLICATION_PYQS,
    tagSlugs: ['statement-conclusion', 'sc-direct-implication', 'statement-conclusion-format'],
  },
  universal_extreme_quantifiers_and_scope: {
    nodeId: SC_NS_UUIDS.universal_extreme_quantifiers_and_scope.nodeId,
    slug: 'universal_extreme_quantifiers_and_scope',
    title: 'Universal & Extreme Quantifier Boundaries',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Conclusion/universal_extreme_quantifiers_and_scope',
    serialNumber: '01.02.04.02',
    lessonId: SC_NS_UUIDS.universal_extreme_quantifiers_and_scope.lessonId,
    topicId: SC_NS_UUIDS.universal_extreme_quantifiers_and_scope.topicId,
    summary:
      'Eliminating "all/always/only/best" leaps from particular statements while validating downward scope inferences.',
    sequences: EXTREME_QUANTIFIER_SEQUENCES,
    tasks: EXTREME_QUANTIFIER_TASKS,
    practiceQuestions: EXTREME_QUANTIFIER_PRACTICE,
    pyqs: EXTREME_QUANTIFIER_PYQS,
    tagSlugs: ['statement-conclusion', 'sc-extreme-quantifiers', 'statement-conclusion-format'],
  },
  implicit_advice_and_policy_conclusions: {
    nodeId: SC_NS_UUIDS.implicit_advice_and_policy_conclusions.nodeId,
    slug: 'implicit_advice_and_policy_conclusions',
    title: 'Implicit Consequence, Advice & Policy Outcomes',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Conclusion/implicit_advice_and_policy_conclusions',
    serialNumber: '01.02.04.03',
    lessonId: SC_NS_UUIDS.implicit_advice_and_policy_conclusions.lessonId,
    topicId: SC_NS_UUIDS.implicit_advice_and_policy_conclusions.topicId,
    summary:
      'Interpreting warnings, public appeals, advertisements, and policies while filtering Course of Action remedies.',
    sequences: POLICY_CONSEQUENCE_SEQUENCES,
    tasks: POLICY_CONSEQUENCE_TASKS,
    practiceQuestions: POLICY_CONSEQUENCE_PRACTICE,
    pyqs: POLICY_CONSEQUENCE_PYQS,
    tagSlugs: ['statement-conclusion', 'sc-policy-outcomes', 'statement-conclusion-format'],
  },
  either_or_and_dual_negation_conclusions: {
    nodeId: SC_NS_UUIDS.either_or_and_dual_negation_conclusions.nodeId,
    slug: 'either_or_and_dual_negation_conclusions',
    title: 'Either-Or Complementary Splits & Conditional Contrasts',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Conclusion/either_or_and_dual_negation_conclusions',
    serialNumber: '01.02.04.04',
    lessonId: SC_NS_UUIDS.either_or_and_dual_negation_conclusions.lessonId,
    topicId: SC_NS_UUIDS.either_or_and_dual_negation_conclusions.topicId,
    summary:
      'Disjunctive syllogism, "unless / if-and-only-if" rules, and separating true Either-Or contradictions from missing-middle pairs.',
    sequences: EITHER_OR_SC_SEQUENCES,
    tasks: EITHER_OR_SC_TASKS,
    practiceQuestions: EITHER_OR_SC_PRACTICE,
    pyqs: EITHER_OR_SC_PYQS,
    tagSlugs: ['statement-conclusion', 'sc-either-or', 'statement-conclusion-format'],
  },
  multi_premise_passage_and_csat_inference: {
    nodeId: SC_NS_UUIDS.multi_premise_passage_and_csat_inference.nodeId,
    slug: 'multi_premise_passage_and_csat_inference',
    title: 'Multi-Statement Synthesis & Passage-Based Conclusions',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Conclusion/multi_premise_passage_and_csat_inference',
    serialNumber: '01.02.04.05',
    lessonId: SC_NS_UUIDS.multi_premise_passage_and_csat_inference.lessonId,
    topicId: SC_NS_UUIDS.multi_premise_passage_and_csat_inference.topicId,
    summary:
      'Chaining multi-sentence CSAT & Banking premises while avoiding correlation-causation and percentage base-rate fallacies.',
    sequences: MULTI_PREMISE_SEQUENCES,
    tasks: MULTI_PREMISE_TASKS,
    practiceQuestions: MULTI_PREMISE_PRACTICE,
    pyqs: MULTI_PREMISE_PYQS,
    tagSlugs: ['statement-conclusion', 'sc-multi-premise', 'statement-conclusion-format'],
  },
};

export const ALL_STATEMENT_CONCLUSION_PRACTICE_QUESTIONS: StatementConclusionSeedQuestion[] =
  Object.values(STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES).flatMap((b) => b.practiceQuestions);

export const ALL_STATEMENT_CONCLUSION_PYQS: PYQItem[] = Object.values(
  STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveStatementConclusionSubtopicKey(
  titleOrPath: string
): StatementConclusionSubtopicKey | null {
  const s = titleOrPath.toLowerCase();
  if (
    s.includes('04_critical_reasoning') ||
    s.includes('06_english_language') ||
    s.includes('reading_comprehension')
  ) {
    return null;
  }
  if (
    s.includes('direct_implication_and_restatement') ||
    s.includes('necessary restatement')
  ) {
    return 'direct_implication_and_restatement';
  }
  if (
    s.includes('universal_extreme_quantifiers_and_scope') ||
    s.includes('extreme quantifier boundaries')
  ) {
    return 'universal_extreme_quantifiers_and_scope';
  }
  if (
    s.includes('implicit_advice_and_policy_conclusions') ||
    s.includes('advice & policy outcomes')
  ) {
    return 'implicit_advice_and_policy_conclusions';
  }
  if (
    s.includes('either_or_and_dual_negation_conclusions') ||
    s.includes('complementary splits & conditional contrasts')
  ) {
    return 'either_or_and_dual_negation_conclusions';
  }
  if (
    s.includes('multi_premise_passage_and_csat_inference') ||
    s.includes('multi-statement synthesis & passage-based')
  ) {
    return 'multi_premise_passage_and_csat_inference';
  }
  return null;
}

export function getStatementConclusionQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  explanation: string | null;
  correctOptionId: string;
} | null {
  const practice = ALL_STATEMENT_CONCLUSION_PRACTICE_QUESTIONS.find((q) => q.id === questionId);
  if (practice) {
    return {
      isCorrect: practice.correct_option_id === selectedOptionId,
      explanation: practice.explanation,
      correctOptionId: practice.correct_option_id,
    };
  }
  const pyq = ALL_STATEMENT_CONCLUSION_PYQS.find((q) => q.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: pyq.correct_option_id === selectedOptionId,
      explanation: pyq.explanation ?? null,
      correctOptionId: pyq.correct_option_id,
    };
  }
  return null;
}
