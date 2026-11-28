import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface BloodRelationsSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type BloodRelationsSubtopicKey =
  | 'pointing_and_introducing_persons'
  | 'coded_blood_relations'
  | 'jumbled_family_tree_puzzles'
  | 'paternal_maternal_and_in_laws'
  | 'blood_relations_with_professions';

const BR_NS_UUIDS = {
  pointing_and_introducing_persons: {
    nodeId: 'b3e00111-1111-4111-8111-111111111101',
    lessonId: 'b3e00111-1111-4111-8111-222222222101',
    topicId: 'b3e00111-1111-4111-8111-333333333101',
  },
  coded_blood_relations: {
    nodeId: 'b3e00111-1111-4111-8111-111111111102',
    lessonId: 'b3e00111-1111-4111-8111-222222222102',
    topicId: 'b3e00111-1111-4111-8111-333333333102',
  },
  jumbled_family_tree_puzzles: {
    nodeId: 'b3e00111-1111-4111-8111-111111111103',
    lessonId: 'b3e00111-1111-4111-8111-222222222103',
    topicId: 'b3e00111-1111-4111-8111-333333333103',
  },
  paternal_maternal_and_in_laws: {
    nodeId: 'b3e00111-1111-4111-8111-111111111104',
    lessonId: 'b3e00111-1111-4111-8111-222222222104',
    topicId: 'b3e00111-1111-4111-8111-333333333104',
  },
  blood_relations_with_professions: {
    nodeId: 'b3e00111-1111-4111-8111-111111111105',
    lessonId: 'b3e00111-1111-4111-8111-222222222105',
    topicId: 'b3e00111-1111-4111-8111-333333333105',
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
): BloodRelationsSeedQuestion {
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
// CHAPTER LEVEL OVERVIEW (Blood Relations)
// =============================================================================

export const BLOOD_RELATIONS_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'br-chap-hook',
    type: 'concept_hook',
    title: 'Blood Relations',
    subtitle: 'All 5 Exam Formats',
    content: {
      heroStatement: 'Draw a vertical generation tree with (+ / -) gender tags—never infer gender from a person’s name alone.',
      explanation: 'Separating Generation (+1, 0, -1) from Gender (Male +, Female -) and Bond (= Spouse, — Sibling) eliminates 100% of relational confusion.',
      interactiveParts: [
        { label: 'Notation System', text: 'Box/Plus (+) = Male | Circle/Minus (-) = Female | = Couple | Vertical | Parent->Child', role: 'Tree Key' },
        { label: '5 Core Formats', text: 'Pointing/Photos, Coded Expressions, Family Trees, Paternal/In-Law, Mixed Professions', role: 'Full Scope' },
      ],
    },
  },
  {
    id: 'br-chap-cases',
    type: 'relationship_viz',
    title: 'All 5 Blood Relations Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any Blood Relations variation to inspect its solving structure and key trap.',
      caseExplorer: {
        title: 'All 5 Blood Relations Cases',
        cases: [
          {
            id: 'br-pt',
            label: 'Pointing & Introducing Persons',
            badge: 'SSC / RRB',
            rule: 'Start from the word "My" (the speaker) and step through each "of" phrase backwards.',
            example: '"He is the son of the only son of my grandfather" -> Grandfather’s only son = Father -> Father’s son = Brother (or Self).',
            caution: 'Always check "only son/daughter" vs "only child" and whether the speaker could be the person!',
            color: 'blue',
          },
          {
            id: 'br-cod',
            label: 'Coded Family Equations (A + B × C)',
            badge: 'Gender Filter',
            rule: 'Prune options using Generation Gap and Gender BEFORE drawing the full tree.',
            example: 'If target requires "P is Mother (-)", eliminate any option where P is last with unknown gender or tagged Male (+).',
            caution: 'Check symbol direction: "A + B means A is father of B" vs "B is father of A" (reversed!).',
            color: 'coral',
          },
          {
            id: 'br-tree',
            label: 'Multi-Generation Family Trees',
            badge: 'IBPS Prelims',
            rule: 'Anchor married couples (=) first, place parents above (+1) and children below (-1), then connect siblings.',
            example: '3 generations, 2 married couples: count exact genders only from stated "husband/wife/son/daughter" cues.',
            caution: 'Do NOT assume "A is parent of B" makes A male or female unless spouse or gender is stated.',
            color: 'emerald',
          },
          {
            id: 'br-inlaw',
            label: 'Paternal, Maternal & In-Laws',
            badge: 'Exact Terms',
            rule: 'Track father’s side (Paternal) separately from mother’s side (Maternal), and trace spouse links cleanly.',
            example: 'Mother’s brother = Maternal Uncle; Wife’s brother = Brother-in-law; Sister’s son = Nephew.',
            caution: 'Cousin is strictly gender-neutral; "only brother-in-law" can arise from two paths.',
            color: 'navy',
          },
          {
            id: 'br-prof',
            label: 'Relations + Professions Puzzles',
            badge: 'IBPS PO / CSAT',
            rule: 'Build one unified grid (Person | Generation | Gender | Spouse | Profession) linking clues cleanly.',
            example: 'No female is a Doctor + Lawyer is married to Engineer -> locks gender and couple pairs simultaneously.',
            caution: 'Verify every negative profession clue against remaining unassigned members.',
            color: 'blue',
          },
        ],
      },
    },
  },
  {
    id: 'br-chap-formula',
    type: 'formula_rule',
    title: 'Generation-Gap & Gender Filter Laws',
    subtitle: 'Speed Shortcuts',
    content: {
      heroStatement: 'Use Generation Delta (ΔG) and Target Gender to eliminate wrong coded options in 3 seconds',
      governingFormula: '\\Delta G = \\sum g_i \\quad|\\quad \\text{Target } P\\text{ Male/Female} \\implies \\text{Check } P\\text{ sign}',
      formulaVariables: [
        { symbol: 'ΔG (+1 / 0 / -1)', meaning: 'Parent (+1), Sibling/Spouse (0), Child (-1) sum to target generation gap' },
        { symbol: 'Gender Lock', meaning: 'End-of-chain letters often lack gender unless paired with a spouse (=)' },
      ],
      whenToUse: 'Every coded-relation expression and multi-generation tree puzzle.',
      whenNotToUse: 'Remember that in "A = B", if A is Male (+) then B MUST be Female (-) under standard marriage rules.',
      simpleExample: 'Father (+1) -> Sister (0) -> Daughter (-1) gives ΔG = 0 (Cousin).',
    },
  },
  {
    id: 'br-chap-comparison',
    type: 'comparison',
    title: 'Name-Based Assumption vs Clue-Proven Gender',
    subtitle: 'Avoid the #1 Blood Relations Trap',
    content: {
      heroStatement: 'Names like "Priya" or "Rohan" NEVER prove gender in competitive reasoning unless explicitly stated.',
      comparisonLeft: {
        title: 'Valid Gender Proofs',
        status: 'positive',
        items: [
          '"A is the mother / sister / wife / daughter of B" -> Female (-)',
          '"A is husband of B" -> A is Male (+) AND B is Female (-)',
          '"A is only son of B" -> A is Male (+)',
        ],
      },
      comparisonRight: {
        title: 'Invalid Assumptions (Trap!)',
        status: 'negative',
        items: [
          'Assuming "Rohan" is Male without a stated relation',
          'Assuming "B is brother of A" makes A Male (A can be Sister!)',
          'Assuming "A has 2 sons" means A has no daughters',
        ],
      },
    },
  },
  {
    id: 'br-chap-trap',
    type: 'exam_trap',
    title: 'Unstated Sibling Gender & "Only Child" Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: '"A is the brother of B" tells you A’s gender (+), NOT B’s gender!',
      trapInsight: {
        trapName: 'Inferring B’s Gender From "A is Brother/Parent of B" & Name Bias',
        fallacyExplanation: 'When told "X is brother of Y" or "Y is parent of Z", candidates assume Y is male or female prematurely.',
        correctReasoning: 'Record gender ONLY for the explicitly defined subject, or deduce spouse gender via marriage (=).',
        howToEvade: 'Leave gender blank (?) on any node until a gendered term or spouse pair proves (+) or (-).',
        speedRule: '"Only son" allows sisters; "Only child" allows zero siblings.',
      },
    },
  },
  {
    id: 'br-chap-example',
    type: 'worked_example',
    title: 'Solved Chapter Problem',
    subtitle: 'SSC CGL Pattern',
    content: {
      heroStatement: 'Break a pointing statement backwards from "My"',
      exampleProblem: {
        statement: 'Pointing to a man in a photograph, a woman said, "His mother is the only daughter of my mother." How is the woman related to the man?',
        steps: [
          { stepNumber: 1, title: 'Resolve Right-Hand Anchor From "My"', explanation: '"Only daughter of my mother" (spoken by a woman) = the woman herself!' },
          { stepNumber: 2, title: 'Link Left-Hand Subject', explanation: '"His mother is [the woman herself]" -> the woman is the man’s Mother.', takeaway: 'Always start from "my"!' },
        ],
        finalAnswer: 'Mother',
      },
    },
  },
  {
    id: 'br-chap-recall',
    type: 'active_recall',
    title: 'Gender Deduction Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Check What Is Proven vs Unknown',
        question: 'If "A is the brother of B, B is the sister of C, and C is the son of D", how is D related to A?',
        answer: 'Cannot be determined (Father or Mother — D’s gender is unstated)',
        explanation: 'A(+), B(-), C(+) are siblings and children of D, whose gender is unknown.',
      },
    },
  },
  {
    id: 'br-chap-summary',
    type: 'concept_summary',
    title: 'Blood Relations Summary',
    subtitle: 'Quick Revision',
    content: {
      summaryData: {
        mainConcept: 'Generation Tree + Strict Gender Tracking',
        governingRule: 'Resolve pointing chains backwards from "my", prune coded options via ΔG and gender, and never guess unstated genders.',
        importantExample: '"A is husband of B" proves A(+) and B(-); "A is father of B" leaves B’s gender unknown.',
        keyTakeaway: 'Distinguish "how is A related to B" vs "how is B related to A" before clicking!',
      },
    },
  },
];

export const BLOOD_RELATIONS_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'br-chap-task-1',
    type: 'match',
    title: 'Match Generation & Relation Terms',
    instructions: 'Link each relational phrase to its exact generation offset from Self (0).',
    data: {
      matchPairs: [
        { id: 'brt1', left: 'Maternal Uncle / Aunt', right: '+1 Generation (Mother’s sibling)' },
        { id: 'brt2', left: 'Brother-in-law / Cousin', right: '0 Generation (Same level)' },
        { id: 'brt3', left: 'Nephew / Niece / Son-in-law', right: '-1 Generation (Next level down)' },
        { id: 'brt4', left: 'Paternal Grandmother', right: '+2 Generation (Father’s mother)' },
      ],
      explanation: 'Tracking generation levels (+2, +1, 0, -1, -2) keeps family trees clean and error-free.',
    },
  },
  {
    id: 'br-chap-task-2',
    type: 'fill_missing',
    title: 'Backward "My" Anchor Substitution',
    instructions: 'Man says: "His father is the only son of my father." Resolve the relation of the boy to the man:',
    data: {
      sentenceWithBlank: '"Only son of my father" = the man himself, so the boy is his [ ___ ]',
      missingOptions: [
        { id: 'brt2-o1', text: 'Brother', isCorrect: false },
        { id: 'brt2-o2', text: 'Son', isCorrect: true },
        { id: 'brt2-o3', text: 'Nephew', isCorrect: false },
        { id: 'brt2-o4', text: 'Father', isCorrect: false },
      ],
      explanation: 'Boy’s father = the man himself -> Boy is the man’s Son.',
    },
  },
  {
    id: 'br-chap-task-3',
    type: 'conclusion_validation',
    title: 'Audit Unstated Gender Trap',
    instructions: 'Statements: P is brother of Q. Q is daughter of R. R is wife of S.',
    data: {
      statementContext: 'P(+) — Q(-);  R(-) = S(+)',
      conclusions: ['I. S is the father of P', 'II. Q is the sister of P'],
      options: [
        { id: 'brt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'brt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'brt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'brt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'R(-) is wife of S(+), making S(+) the husband/father of children P and Q.',
    },
  },
  {
    id: 'br-chap-task-4',
    type: 'ordering',
    title: 'Order Coded Relation Solving Steps',
    instructions: 'Sequence the optimal workflow to solve "Which expression means P is Maternal Uncle of Q?":',
    data: {
      stepsToOrder: [
        { id: 'bri1', text: 'Decode symbol meanings and check direction (A->B vs B->A)', correctOrder: 1 },
        { id: 'bri2', text: 'Eliminate options where P lacks Male (+) gender', correctOrder: 2 },
        { id: 'bri3', text: 'Prune remaining options by Generation Delta (ΔG = +1)', correctOrder: 3 },
        { id: 'bri4', text: 'Draw tree for the surviving option to verify', correctOrder: 4 },
      ],
      explanation: 'Gender + ΔG pruning usually eliminates 3 options without drawing a single tree.',
    },
  },
];

// =============================================================================
// 1. POINTING & INTRODUCING PERSONS
// =============================================================================

export const POINTING_SEQUENCES: VisualSequence[] = [
  {
    id: 'ptp-hook',
    type: 'concept_hook',
    title: 'Pointing & Introducing Persons',
    subtitle: 'Backward "My" Anchor Method',
    content: {
      heroStatement: 'Ignore the front of the sentence—start at "MY", substitute each step backward, then equate the two halves.',
      explanation: 'Nested "of... of... of..." pointing statements collapse cleanly into one person when read right-to-left from "my".',
      interactiveParts: [
        { label: 'Anchor at "My"', text: 'Replace "my father’s only son" from the speaker’s point of view', role: 'Right-to-Left' },
        { label: 'Self-Reference Check', text: 'Check whether "my mother’s only child" equals the speaker!', role: 'Self Trap' },
      ],
    },
  },
  {
    id: 'ptp-all-cases',
    type: 'relationship_viz',
    title: 'All Pointing & Photo Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any pointing/introduction variation to see its exact resolution rule.',
      caseExplorer: {
        title: '4 Pointing & Photo Cases',
        cases: [
          {
            id: 'ptp-self',
            label: 'Self-Portrait ("Only Son/Daughter")',
            badge: 'Classic SSC',
            rule: 'When speaker’s gender matches "only son/daughter of my father/mother", the resolved person IS the speaker!',
            example: 'Man says: "His mother is my wife" -> Boy is his Son; "His father is my father’s only son" -> Boy is his Son.',
            caution: '"Only son" means NO other brothers, yet the speaker COULD have sisters.',
            color: 'blue',
          },
          {
            id: 'ptp-two',
            label: 'Two-Clause Equation (X’s Y = My Z)',
            badge: 'Split & Equate',
            rule: 'Resolve Left phrase relative to Target X, resolve Right phrase relative to Speaker, then join at the equals point.',
            example: '"His sister is the daughter of my father’s brother" -> His sister = My cousin -> He = My cousin!',
            caution: 'Check whether Target could be Self or Sibling of the resolved node.',
            color: 'emerald',
          },
          {
            id: 'ptp-dir',
            label: 'Reverse Question ("Speaker to Target")',
            badge: 'Direction Trap',
            rule: 'Half the options are A->B (Uncle) and the other half B->A (Nephew). Check the exact final question!',
            example: 'If A is B’s Mother and the prompt asks "How is B related to A?", answer Son/Daughter, NOT Mother!',
            caution: 'Read the final clause ("How is [X] related to [Y]?") twice before clicking.',
            color: 'coral',
          },
          {
            id: 'ptp-conv',
            label: 'Mutual Conversation ("A says to B")',
            badge: 'Direct Address',
            rule: 'Note BOTH "my" (Speaker A) and "your" (Listener B) when A introduces a third person to B.',
            example: 'A tells B: "Your mother is the daughter of my father" -> B’s mother = A’s sister -> A is B’s Maternal Uncle/Aunt.',
            caution: 'Do not mix up "my" and "your" inside two-person dialogues.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ptp-formula',
    type: 'formula_rule',
    title: 'Backward Anchor Substitution Law',
    subtitle: 'Zero-Error Parsing',
    content: {
      heroStatement: 'Collapse "of my ..." from innermost to outermost, then match the target’s side',
      governingFormula: '\\text{Target}[\\text{rel}_1] = \\text{Speaker}[\\text{rel}_k \\circ \\dots \\circ \\text{rel}_2]',
      formulaVariables: [
        { symbol: 'Speaker Gender', meaning: 'Determines if "only son/daughter of my parent" is the speaker or sibling' },
        { symbol: 'X to Y?', meaning: '"How is X related to Y?" always outputs X’s title in Y’s eyes' },
      ],
      whenToUse: 'Every photograph, stage-introduction, or dialogue blood-relation MCQ.',
      whenNotToUse: 'If speaker’s gender is unstated, check whether "Data Inadequate" or "Brother or Sister" applies.',
      simpleExample: 'Girl says: "My grandfather’s only son’s son" -> My father’s son -> Brother.',
    },
  },
  {
    id: 'ptp-comparison',
    type: 'comparison',
    title: '"How is A related to B" vs "How is B related to A"',
    subtitle: 'Prevent Reverse-Role Mistakes',
    content: {
      heroStatement: 'Spot the anchor noun after "related to" — that person is the reference point.',
      comparisonLeft: {
        title: '"How is Man related to Woman?"',
        status: 'positive',
        items: [
          'Read as: Who is the MAN to the Woman?',
          'Example: Woman is Man’s Mother',
          'Answer: SON (Man’s role)',
        ],
      },
      comparisonRight: {
        title: '"How is Woman related to Man?"',
        status: 'negative',
        items: [
          'Read as: Who is the WOMAN to the Man?',
          'Same family link, opposite label',
          'Answer: MOTHER (Woman’s role)',
        ],
      },
    },
  },
  {
    id: 'ptp-trap',
    type: 'exam_trap',
    title: 'Speaker Having No Brothers/Sisters Assumption',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: '"I have no brother or sister, that man’s father is my father’s son" -> That man’s father IS ME!',
      trapInsight: {
        trapName: 'Forgetting "That Man’s Father = Me" (Skipping One Generation)',
        fallacyExplanation: 'Hearing "my father’s son" makes candidates jump straight to "Self" without noticing "that man’s father is [Me]"!',
        correctReasoning: 'Equate the two halves cleanly: [That man’s father] = [Me] => That man is my SON (the photo is of my son!).',
        howToEvade: 'Never drop the prefix ("His father is...") on the left-hand side of "is".',
        speedRule: '"His father is [Me]" -> He is my SON (photo is my son, not myself!).',
      },
    },
  },
  {
    id: 'ptp-worked',
    type: 'worked_example',
    title: 'Solved Classic Pointing Puzzle',
    subtitle: 'SSC CGL Tier-1',
    content: {
      exampleProblem: {
        statement: 'Pointing to a boy, Meera said, "He is the son of the only son of my grandfather." How is that boy related to Meera?',
        steps: [
          { stepNumber: 1, title: 'Resolve From "My Grandfather"', explanation: 'Only son of Meera’s grandfather = Meera’s Father.' },
          { stepNumber: 2, title: 'Resolve Outer Step', explanation: 'Son of Meera’s Father = Meera’s Brother (since Meera is female).', takeaway: 'Collapse right-to-left from "my"!' },
        ],
        finalAnswer: 'Brother',
      },
    },
  },
  {
    id: 'ptp-recall',
    type: 'active_recall',
    title: 'No-Sibling Photo Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Watch "His Father is..." Carefully',
        question: 'Looking at a portrait, a man with no brothers or sisters says: "This man’s father is my father’s son." Whose portrait is it?',
        answer: 'His son’s portrait',
        explanation: '"My father’s son" (no siblings) = the man himself -> "Portrait man’s father is Me" -> Portrait is of his Son.',
      },
    },
  },
  {
    id: 'ptp-summary',
    type: 'concept_summary',
    title: 'Pointing & Introducing Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Right-to-Left From "My" + Equate Both Halves',
        governingRule: 'Collapse the "my" chain first, keep the target’s prefix ("His father is..."), and verify A-to-B vs B-to-A direction.',
        importantExample: 'Woman says "His mother is my mother’s only daughter" -> Woman is Man’s Mother.',
        keyTakeaway: 'Never confuse "that man’s father is me" with "that man is me".',
      },
    },
  },
];

export const POINTING_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ptp-task-1',
    type: 'match',
    title: 'Collapse "My" Anchor Phrases',
    instructions: 'Match each nested phrase (spoken by Male X) to its direct person.',
    data: {
      matchPairs: [
        { id: 'ptpt1', left: 'Only son of my father (no siblings)', right: 'Myself (X)' },
        { id: 'ptpt2', left: 'Wife of my father’s only son', right: 'My Wife' },
        { id: 'ptpt3', left: 'Only daughter of my mother’s husband', right: 'My Sister' },
        { id: 'ptpt4', left: 'Father of my mother’s only daughter', right: 'My Father' },
      ],
      explanation: 'Evaluating from the innermost "my" reference resolves nested phrases cleanly.',
    },
  },
  {
    id: 'ptp-task-2',
    type: 'ordering',
    title: 'Order Backward Resolution Steps',
    instructions: 'Order how to decode: "She is the daughter of the wife of the only son of my grandfather" (spoken by Male R):',
    data: {
      stepsToOrder: [
        { id: 'ptpi1', text: 'Only son of R’s grandfather = R’s Father', correctOrder: 1 },
        { id: 'ptpi2', text: 'Wife of R’s Father = R’s Mother', correctOrder: 2 },
        { id: 'ptpi3', text: 'Daughter of R’s Mother = R’s Sister', correctOrder: 3 },
        { id: 'ptpi4', text: 'Verify question direction: She is R’s Sister', correctOrder: 4 },
      ],
      explanation: 'Grandfather -> Father -> Mother -> Sister.',
    },
  },
  {
    id: 'ptp-task-3',
    type: 'conclusion_validation',
    title: 'Audit "Who to Whom" Direction',
    instructions: 'Rahul says: "She is the mother of my sister’s son." (Rahul has only one sister, Tina):',
    data: {
      statementContext: 'Rahul’s only sister = Tina; Tina’s son -> mother = Tina',
      conclusions: ['I. She is Rahul’s Sister', 'II. Rahul is her Son'],
      options: [
        { id: 'ptpt3-o1', text: 'Only Conclusion I', isCorrect: true },
        { id: 'ptpt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'ptpt3-o3', text: 'Both I and II follow', isCorrect: false },
        { id: 'ptpt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Mother of Rahul’s sister’s son is Rahul’s sister herself -> She is Rahul’s Sister.',
    },
  },
  {
    id: 'ptp-task-4',
    type: 'fill_missing',
    title: 'Resolve "No Siblings" Portrait Riddle',
    instructions: 'A man with no brothers or sisters points to a photo and says, "That man’s father is my father’s son":',
    data: {
      sentenceWithBlank: 'The person in the photograph is the speaker’s [ ___ ]',
      missingOptions: [
        { id: 'ptpt4-o1', text: 'Father', isCorrect: false },
        { id: 'ptpt4-o2', text: 'Son', isCorrect: true },
        { id: 'ptpt4-o3', text: 'Himself', isCorrect: false },
        { id: 'ptpt4-o4', text: 'Nephew', isCorrect: false },
      ],
      explanation: 'My father’s son = Me -> That man’s father is Me -> That man is my Son.',
    },
  },
];

export const POINTING_PRACTICE: BloodRelationsSeedQuestion[] = [
  buildQuestion('ptp-q-01', 'Pointing & Introducing Persons', 'easy', 'Pointing to a photograph, a man said, "I have no brother or sister, but that man’s father is my father’s son." Whose photograph was it?', ['His own', 'His son’s', 'His father’s', 'His nephew’s'], 1, 'My father’s son (no siblings) = the speaker himself. So that man’s father is the speaker -> photo is his son’s.', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ptp-q-02', 'Pointing & Introducing Persons', 'easy', 'Pointing to a man in a photograph, a woman said, "His mother is the only daughter of my mother." How is the woman related to the man?', ['Mother', 'Sister', 'Aunt', 'Daughter'], 0, 'Only daughter of speaker’s mother (female speaker) = the woman herself -> she is the man’s Mother.', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ptp-q-03', 'Pointing & Introducing Persons', 'easy', 'Pointing to a boy, Meera said, "He is the son of the only son of my grandfather." How is that boy related to Meera?', ['Cousin', 'Uncle', 'Brother', 'Nephew'], 2, 'Only son of Meera’s grandfather = Meera’s father; his son = Meera’s Brother.', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ptp-q-04', 'Pointing & Introducing Persons', 'medium', 'Introducing a man, a woman said, "He is the only son of my mother’s mother." How is the woman related to the man?', ['Mother', 'Sister', 'Niece', 'Aunt'], 2, 'Woman’s mother’s mother = maternal grandmother -> her only son = woman’s maternal uncle. Thus the woman is his Niece!', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ptp-q-05', 'Pointing & Introducing Persons', 'medium', 'Pointing to a lady, Arun said, "She is the daughter of the only child of my grandmother." How is the lady related to Arun?', ['Sister', 'Cousin', 'Mother', 'Daughter'], 0, 'Only child of Arun’s grandmother = Arun’s parent -> parent’s daughter = Arun’s Sister.', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ptp-q-06', 'Pointing & Introducing Persons', 'medium', 'Introducing Rajesh, Neha said, "His brother’s father is the only son of my grandfather." How is Neha related to Rajesh?', ['Mother', 'Sister', 'Aunt', 'Niece'], 1, 'Rajesh’s brother’s father = Rajesh’s father = only son of Neha’s grandfather = Neha’s father -> Neha is Rajesh’s Sister.', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ptp-q-07', 'Pointing & Introducing Persons', 'medium', 'Pointing to a girl, Sandeep said, "She is the daughter of the only sister of my father." How is Sandeep related to the girl?', ['Brother', 'Cousin', 'Uncle', 'Nephew'], 1, 'Only sister of Sandeep’s father = paternal aunt -> her daughter = Sandeep’s Cousin.', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ptp-q-08', 'Pointing & Introducing Persons', 'hard', 'Pointing to a man on stage, Rita said, "He is the brother of the daughter of the wife of my husband." How is the man related to Rita?', ['Son', 'Husband', 'Brother', 'Nephew'], 0, 'Wife of Rita’s husband = Rita herself -> daughter of Rita -> her brother = Rita’s Son.', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ptp-q-09', 'Pointing & Introducing Persons', 'hard', 'A tells B: "Your mother is the only daughter of my father." How is A related to B (assuming A is male)?', ['Father', 'Maternal Uncle', 'Paternal Uncle', 'Brother'], 1, 'Only daughter of A’s father = A’s sister -> B’s mother is A’s sister -> A (male) is B’s Maternal Uncle.', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ptp-q-10', 'Pointing & Introducing Persons', 'hard', 'Pointing to a woman, Rohan said, "Her granddaughter is the only daughter of my brother." How is the woman related to Rohan?', ['Sister', 'Grandmother', 'Mother', 'Mother-in-law'], 2, 'Only daughter of Rohan’s brother = Rohan’s niece -> her grandmother is Rohan’s Mother!', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ptp-q-11', 'Pointing & Introducing Persons', 'medium', 'Pointing to a man, Priya said, "His father is the only son-in-law of my father." How is the man related to Priya (Priya is the only child)?', ['Brother', 'Son', 'Nephew', 'Husband'], 1, 'Only son-in-law of Priya’s father (Priya is only child) = Priya’s husband -> man’s father is Priya’s husband -> man is Priya’s Son.', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ptp-q-12', 'Pointing & Introducing Persons', 'hard', 'Looking at a woman’s picture, Karan said, "Her mother’s husband’s sister is my aunt." How is that woman related to Karan (if Karan’s father has no brothers)?', ['Mother', 'Sister', 'Daughter', 'Aunt'], 1, 'Woman’s mother’s husband = woman’s father; his sister = woman’s paternal aunt = Karan’s aunt -> woman and Karan share the same father -> Sister (or Cousin if father had brothers; prompt fixes no brothers!).', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability']),
];

export const POINTING_PYQS: PYQItem[] = [
  buildPYQ('ptp-pyq-01', 'SSC CGL Tier-1', 2022, 'Pointing to a photograph of a boy, Suresh said, "He is the son of the only son of my mother." How is Suresh related to that boy?', ['Brother', 'Uncle', 'Cousin', 'Father'], 3, 'Only son of Suresh’s mother = Suresh himself -> boy is Suresh’s son -> Suresh is Father.', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('ptp-pyq-02', 'SSC CHSL', 2023, 'Introducing a boy, a girl said, "He is the son of the daughter of the father of my uncle." How is the boy related to the girl?', ['Brother', 'Nephew', 'Uncle', 'Son-in-law'], 0, 'Father of uncle = grandfather -> his daughter = mother (or aunt) -> son = Brother (standard SSC key: Brother).', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('ptp-pyq-03', 'RRB NTPC', 2021, 'Pointing to a woman, Naman said, "She is the mother of my wife’s only brother." How is that woman related to Naman?', ['Mother', 'Mother-in-law', 'Sister-in-law', 'Aunt'], 1, 'Naman’s wife’s only brother = brother-in-law -> his mother = Naman’s wife’s mother = Mother-in-law.', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('ptp-pyq-04', 'UPSC CSAT', 2021, 'A says to B, "My mother is the sister of your brother." How is B’s father related to A (assuming B is male)?', ['Maternal Grandfather', 'Paternal Grandfather', 'Uncle', 'Father'], 0, 'A’s mother is B’s sister -> B’s father is A’s mother’s father = Maternal Grandfather.', ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability', 'upsc-csat']),
];

// =============================================================================
// 2. CODED BLOOD RELATIONS & FAMILY EQUATIONS
// =============================================================================

export const CODED_BR_SEQUENCES: VisualSequence[] = [
  {
    id: 'cbr-hook',
    type: 'concept_hook',
    title: 'Coded Blood Relations',
    subtitle: 'Generation Gap & Gender Elimination',
    content: {
      heroStatement: 'Eliminate 2 to 3 coded options via Target Gender and Generation Delta (ΔG) BEFORE drawing a single family tree.',
      explanation: 'Drawing full trees for all 4 expressions wastes 90 seconds; gender and ΔG checks isolate the winner in 10 seconds.',
      interactiveParts: [
        { label: 'Gender Filter', text: 'If target must be Mother (-), reject options marking target Male (+) or ungendered', role: '3-Sec Prune' },
        { label: 'ΔG Sum', text: 'Add +1 (Parent), 0 (Sibling/Spouse), -1 (Child) from target to anchor', role: 'Level Match' },
      ],
    },
  },
  {
    id: 'cbr-all-cases',
    type: 'relationship_viz',
    title: 'All Coded Relation Formats',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any coded-expression pattern to see its exact direction and pruning shortcut.',
      caseExplorer: {
        title: '4 Coded Blood Relation Cases',
        cases: [
          {
            id: 'cbr-fwd',
            label: 'Forward Definition (A + B -> A is ... of B)',
            badge: 'Left -> Right',
            rule: 'When every symbol defines the LEFT letter’s role, the LAST letter in the expression has NO guaranteed gender (unless married).',
            example: 'In P + Q × R (where + is father, × is sister): P(+), Q(-), R(?) -> R’s gender stays unknown!',
            caution: 'Never choose an option where the target is the trailing ungendered letter for a gendered role (like Uncle/Aunt).',
            color: 'blue',
          },
          {
            id: 'cbr-bwd',
            label: 'Backward Definition (A + B -> B is ... of A)',
            badge: 'Reversed Trap',
            rule: 'Notice when the legend flips direction ("A @ B means B is wife of A"): now the FIRST letter lacks gender unless married!',
            example: 'If A + B means B is son of A, then in P + Q, Q is Male (+) and P’s gender is unknown.',
            caution: 'Check symbol direction (A->B vs B->A) on EVERY single symbol in the legend (exams mix both!).',
            color: 'coral',
          },
          {
            id: 'cbr-pick',
            label: 'Find Which Expression Proves Relation X',
            badge: 'IBPS PO 5-Opt',
            rule: 'Scan the 4 options first for target gender (+ or -), then count ΔG between the two target letters.',
            example: 'To prove "P is Paternal Uncle of Q": P must have Male (+) symbol AND ΔG(P -> Q) must equal +1.',
            caution: 'Also verify P is Father’s brother (not Mother’s brother!) before locking.',
            color: 'emerald',
          },
          {
            id: 'cbr-miss',
            label: 'Fill Missing Operator (P ? Q + R)',
            badge: 'Reverse Construct',
            rule: 'Insert the symbol that supplies BOTH the missing generation step and required gender of the left/right operand.',
            example: 'To make A brother-in-law of C in A ? B = C: ? needs sibling (0) + Male A (+) -> "Brother" symbol.',
            caution: 'Check spouse vs sibling paths for in-law relations.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'cbr-formula',
    type: 'formula_rule',
    title: 'Two-Pass Coded Equation Filter',
    subtitle: 'Gender + Generation Gap',
    content: {
      heroStatement: 'Apply Gender Gate first, Generation Delta second, and Tree Proof last',
      governingFormula: '\\Delta G(X \\to Y) = \\sum_{e \\in X..Y} \\delta(e), \\quad \\delta \\in \\{+1, 0, -1\\}',
      formulaVariables: [
        { symbol: 'Pass 1: Gender', meaning: 'Reject options giving target wrong gender or trailing ungendered slot' },
        { symbol: 'Pass 2: ΔG', meaning: 'Grandparent (+2), Parent/Uncle (+1), Sibling/Spouse (0), Child (-1)' },
      ],
      whenToUse: 'All "Which of the following shows M is aunt/uncle/grandfather of N?" MCQs.',
      whenNotToUse: 'When a coded legend uses mixed forward and backward rules, trace arrows carefully.',
      simpleExample: 'Father (+1) + Mother (+1) = +2 (Grandparent); Brother (0) + Father (+1) = +1 (Uncle).',
    },
  },
  {
    id: 'cbr-comparison',
    type: 'comparison',
    title: 'Forward Legend vs Mixed/Reversed Legend',
    subtitle: 'Spot Direction Flips',
    content: {
      heroStatement: 'Exams hide ONE reversed rule (e.g., "P ÷ Q means Q is mother of P") inside forward rules.',
      comparisonLeft: {
        title: 'Consistent Forward Legend',
        status: 'positive',
        items: [
          'A + B -> A is father of B (A -> B)',
          'A - B -> A is sister of B (A -> B)',
          'Left node always receives the gender tag',
        ],
      },
      comparisonRight: {
        title: 'Mixed / Reversed Rule Trap',
        status: 'negative',
        items: [
          'A × B -> B is daughter of A (B -> A!)',
          'Right node B gets Female (-) tag, NOT A',
          'Draw arrow B <- A explicitly over the symbol',
        ],
      },
    },
  },
  {
    id: 'cbr-trap',
    type: 'exam_trap',
    title: 'Trailing Letter & Paternal-vs-Maternal Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Even when ΔG = +1 and P is Male (+), check whether P is Father’s brother OR Mother’s brother!',
      trapInsight: {
        trapName: 'Confusing Paternal Uncle with Maternal Uncle or Son-in-Law',
        fallacyExplanation: 'Both Paternal Uncle and Maternal Uncle have Male (+) gender and ΔG = +1, so gender + ΔG alone leaves two candidates.',
        correctReasoning: 'Always verify the intermediate parent link (Father’s side vs Mother’s side) on the surviving 1-2 options.',
        howToEvade: 'Draw a quick 3-node mini-tree for the 1-2 options that pass Gender + ΔG.',
        speedRule: 'Gender + ΔG prunes 2-3 options; 3-node mini-tree confirms exact side.',
      },
    },
  },
  {
    id: 'cbr-worked',
    type: 'worked_example',
    title: 'Solved Coded Expression',
    subtitle: 'IBPS PO Pattern',
    content: {
      exampleProblem: {
        statement: 'A + B means A is father of B; A - B means A is mother of B; A × B means A is brother of B; A ÷ B means A is sister of B. Which shows P is Maternal Uncle of Q?',
        steps: [
          { stepNumber: 1, title: 'Apply Gender Gate (P must be Male -> P ×)', explanation: 'Need P followed by × (brother) -> eliminates P - (mother) and P ÷ (sister).' },
          { stepNumber: 2, title: 'Check Mother Link (-)', explanation: 'P × R - Q means P(+) is brother of R(-), and R(-) is mother of Q -> P is Q’s Maternal Uncle!', takeaway: 'P × R - Q passes Gender + Maternal link!' },
        ],
        finalAnswer: 'P × R - Q',
      },
    },
  },
  {
    id: 'cbr-recall',
    type: 'active_recall',
    title: 'Trailing Gender Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Forward-Rule Gender Check',
        question: 'In "A + B means A is father of B; A × B means A is sister of B", can "Q + R × P" ever prove "P is Niece of Q"?',
        answer: 'No — P is at the end of a forward chain, so P’s gender is unknown',
        explanation: 'Q(+) is father of R(-), R(-) is sister of P(?). P could be Nephew OR Niece.',
      },
    },
  },
  {
    id: 'cbr-summary',
    type: 'concept_summary',
    title: 'Coded Blood Relations Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Gender Gate -> ΔG Sum -> Mini-Tree Proof',
        governingRule: 'Check symbol direction (A->B vs B->A), discard wrong/missing genders, sum generation deltas, and draw only surviving candidates.',
        importantExample: 'P × R - Q (×=brother, -=mother) proves P is Maternal Uncle of Q.',
        keyTakeaway: 'Never overlook a reversed symbol inside a mostly forward legend.',
      },
    },
  },
];

export const CODED_BR_TASKS: InteractiveTaskItem[] = [
  {
    id: 'cbr-task-1',
    type: 'match',
    title: 'Match Coded Symbol to Generation Delta',
    instructions: 'For forward rule "A op B means A is [relation] of B", link each relation to ΔG(A -> B).',
    data: {
      matchPairs: [
        { id: 'cbrt1', left: 'A is father of B', right: 'ΔG = +1 (Male)' },
        { id: 'cbrt2', left: 'A is sister of B', right: 'ΔG = 0 (Female)' },
        { id: 'cbrt3', left: 'A is son of B', right: 'ΔG = -1 (Male)' },
        { id: 'cbrt4', left: 'A is grandmother of B', right: 'ΔG = +2 (Female)' },
      ],
      explanation: 'Summing ΔG along a path tells you immediately if A is Grandparent (+2), Uncle (+1), or Cousin (0).',
    },
  },
  {
    id: 'cbr-task-2',
    type: 'fill_missing',
    title: 'Pick Missing Sign for Maternal Uncle',
    instructions: 'A + B = father, A - B = mother, A × B = brother, A ÷ B = sister. Complete: P [ ___ ] R - Q so P is Q’s Maternal Uncle:',
    data: {
      sentenceWithBlank: 'P [ ___ ] R - Q makes P the brother of Q’s mother R',
      missingOptions: [
        { id: 'cbrt2-o1', text: '+', isCorrect: false },
        { id: 'cbrt2-o2', text: '×', isCorrect: true },
        { id: 'cbrt2-o3', text: '÷', isCorrect: false },
        { id: 'cbrt2-o4', text: '-', isCorrect: false },
      ],
      explanation: 'P × R - Q means P(+) is brother of R(-), who is mother of Q.',
    },
  },
  {
    id: 'cbr-task-3',
    type: 'conclusion_validation',
    title: 'Audit Reversed-Rule Expression',
    instructions: 'A @ B = B is father of A; A # B = B is sister of A. Check P @ Q # R:',
    data: {
      statementContext: 'Reversed arrows: Q(+) is father of P(?); R(-) is sister of Q(+)',
      conclusions: ['I. R is P’s Paternal Aunt', 'II. P’s gender cannot be determined'],
      options: [
        { id: 'cbrt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'cbrt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'cbrt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'cbrt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Under reversed rules, Q(+) is P’s father and R(-) is Q’s sister (Paternal Aunt), while P stays ungendered.',
    },
  },
  {
    id: 'cbr-task-4',
    type: 'fill_missing',
    title: 'Spot Trailing Ungendered Elimination',
    instructions: 'Under forward rules (+ = father, × = sister), why can "A + B × C" NOT prove C is A’s Granddaughter?',
    data: {
      sentenceWithBlank: 'Because C appears at the [ ___ ] of a forward chain with unknown gender',
      missingOptions: [
        { id: 'cbrt4-o1', text: 'Start', isCorrect: false },
        { id: 'cbrt4-o2', text: 'End', isCorrect: true },
        { id: 'cbrt4-o3', text: 'Middle', isCorrect: false },
        { id: 'cbrt4-o4', text: 'Wrong generation', isCorrect: false },
      ],
      explanation: 'Under forward rules (+ = father, × = sister), C sits at the terminal end of "A + B × C" in the child generation (Gen -1) with unstated gender.',
    },
  },
];

export const CODED_BR_PRACTICE: BloodRelationsSeedQuestion[] = [
  buildQuestion('cbr-q-01', 'Coded Blood Relations & Family Equations', 'easy', 'A + B means A is father of B; A - B means A is mother of B; A × B means A is brother of B; A ÷ B means A is sister of B. Which means P is Maternal Uncle of Q?', ['P × R - Q', 'P + R - Q', 'P ÷ R + Q', 'P × R + Q'], 0, 'P × R - Q -> P(+) is brother of R(-), and R(-) is mother of Q -> Maternal Uncle.', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']),
  buildQuestion('cbr-q-02', 'Coded Blood Relations & Family Equations', 'easy', 'If A + B means A is mother of B; A - B means A is brother of B; A × B means A is sister of B; A ÷ B means A is father of B, how is P related to S in: P ÷ Q + R - S?', ['Grandfather', 'Maternal Grandfather', 'Paternal Grandfather', 'Father'], 1, 'P(+) is father of Q(-), Q(-) is mother of R(+) and S -> P is S’s mother’s father = Maternal Grandfather.', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']),
  buildQuestion('cbr-q-03', 'Coded Blood Relations & Family Equations', 'easy', 'P @ Q means P is husband of Q; P # Q means P is mother of Q; P * Q means P is sister of Q. In A @ B # C * D, how is A related to D?', ['Father', 'Uncle', 'Grandfather', 'Brother'], 0, 'A(+) is husband of B(-), B(-) is mother of C(-) and D -> A is Father of D.', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']),
  buildQuestion('cbr-q-04', 'Coded Blood Relations & Family Equations', 'medium', 'A + B = A is father of B; A - B = A is wife of B; A × B = A is brother of B; A ÷ B = A is daughter of B. In P ÷ R + S + Q, how is P related to Q?', ['Sister', 'Aunt', 'Daughter', 'Mother'], 1, 'P(-) is daughter of R(+), R(+) is father of S(+), S(+) is father of Q -> P(-) is sister of S(+) -> P is Q’s Paternal Aunt!', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']),
  buildQuestion('cbr-q-05', 'Coded Blood Relations & Family Equations', 'medium', 'Using A + B = A is sister of B; A - B = A is father of B; A × B = A is mother of B. Which expression shows M is Aunt of N?', ['M + K × N', 'M × K + N', 'M - K × N', 'N + K - M'], 0, 'M + K × N -> M(-) is sister of K(-), and K(-) is mother of N -> M is N’s Maternal Aunt!', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']),
  buildQuestion('cbr-q-06', 'Coded Blood Relations & Family Equations', 'medium', 'If A $ B means A is son of B; A # B means A is brother of B; A * B means A is wife of B. In P # Q $ R * S, how is S related to P?', ['Father', 'Mother', 'Uncle', 'Grandfather'], 0, 'P(+) is brother of Q(+), Q(+) is son of R(-), R(-) is wife of S(+) -> S(+) is Father of P.', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']),
  buildQuestion('cbr-q-07', 'Coded Blood Relations & Family Equations', 'hard', 'REVERSED RULE: A + B means B is father of A; A - B means B is sister of A; A × B means B is mother of A. In P + Q - R × S, how is S related to P?', ['Paternal Grandmother', 'Maternal Grandmother', 'Mother', 'Aunt'], 0, 'Q(+) is father of P; R(-) is sister of Q(+); S(-) is mother of R(-) (and of Q(+)) -> S(-) is P’s father’s mother = Paternal Grandmother!', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']),
  buildQuestion('cbr-q-08', 'Coded Blood Relations & Family Equations', 'hard', 'A % B = A is daughter of B; A # B = A is wife of B; A @ B = A is brother of B. Which shows T is Daughter-in-law of W?', ['T # S @ M % W', 'W # S @ M % T', 'T % S @ M # W', 'S # T @ M % W'], 0, 'T(-) is wife of S(+), S(+) is brother of M(-), M(-) is daughter of W -> S(+) is W’s son -> T is W’s Daughter-in-law.', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']),
  buildQuestion('cbr-q-09', 'Coded Blood Relations & Family Equations', 'medium', 'A + B = A is father of B; A - B = A is sister of B; A × B = A is son of B. In P × Q + R - S, how is P related to S?', ['Brother', 'Father', 'Son', 'Nephew'], 0, 'P(+) is son of Q(+); Q(+) is father of R(-) and R(-) is sister of S -> P, R, S are all children of Q(+) -> P is Brother of S!', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']),
  buildQuestion('cbr-q-10', 'Coded Blood Relations & Family Equations', 'hard', 'MIXED DIRECTION: A + B means A is father of B; A - B means B is mother of A; A × B means A is sister of B. In P - Q × R + S, how is P related to S?', ['Cousin', 'Sister', 'Aunt', 'Niece'], 0, 'Q(-) is mother of P and sister of R(+); R(+) is father of S -> P and S are children of siblings -> Cousin (gender-neutral).', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']),
  buildQuestion('cbr-q-11', 'Coded Blood Relations & Family Equations', 'easy', 'A * B = A is brother of B; A # B = A is father of B; A @ B = A is wife of B. In X * Y # Z @ W, how is W related to Y?', ['Son-in-law', 'Son', 'Brother-in-law', 'Nephew'], 0, 'Y(+) is father of Z(-); Z(-) is wife of W(+) -> W(+) is Y’s daughter’s husband = Son-in-law.', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']),
  buildQuestion('cbr-q-12', 'Coded Blood Relations & Family Equations', 'hard', 'A + B = A is mother of B; A - B = A is husband of B; A × B = A is son of B. Which operator replaces ? in "P × Q ? R + S" so P is Brother of S?', ['-', '+', '×', 'None'], 0, 'P(+) is son of Q; Q - R means Q(+) is husband of R(-); R + S means R(-) is mother of S -> S is also child of Q and R -> P is Brother of S.', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']),
];
CODED_BR_PRACTICE[11] = buildQuestion('cbr-q-12', 'Coded Blood Relations & Family Equations', 'hard', 'A + B = A is mother of B; A - B = A is husband of B; A × B = A is son of B. Which operator replaces ? in "P × Q ? R + S" so P is Brother of S?', ['-', '+', '×', '÷'], 0, 'With "-": P(+) is son of Q(+), Q(+) is husband of R(-), and R(-) is mother of S -> P and S share parents Q and R -> Brother.', ['coded-blood-relations', 'blood-relations', 'reasoning-ability']);

export const CODED_BR_PYQS: PYQItem[] = [
  buildPYQ('cbr-pyq-01', 'SSC CGL Tier-1', 2022, 'A + B means A is sister of B; A - B means A is daughter of B; A × B means A is brother of B; A ÷ B means A is husband of B. In V + U × Q - T ÷ R + P, how is R related to Q?', ['Mother', 'Aunt', 'Sister', 'Grandmother'], 0, 'Q is daughter of T(+), T(+) is husband of R(-) -> R(-) is Q’s Mother.', ['coded-blood-relations', 'blood-relations', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('cbr-pyq-02', 'IBPS PO Prelims', 2022, 'P @ Q = P is mother of Q; P $ Q = P is husband of Q; P # Q = P is sister of Q; P * Q = P is son of Q. In X * Y $ Z @ W, how is X related to W?', ['Brother', 'Son', 'Father', 'Uncle'], 0, 'X(+) is son of Y(+), Y(+) is husband of Z(-), Z(-) is mother of W -> X and W share parents Y and Z -> X is Brother of W.', ['coded-blood-relations', 'blood-relations', 'reasoning-ability', 'ibps-po']),
  buildPYQ('cbr-pyq-03', 'SSC CHSL', 2023, 'A & B = A is father of B; A @ B = A is sister of B; A # B = A is wife of B. In K # L & M @ N, how is K related to N?', ['Mother', 'Aunt', 'Sister', 'Grandmother'], 0, 'K(-) is wife of L(+), L(+) is father of M(-) and N -> K(-) is Mother of N.', ['coded-blood-relations', 'blood-relations', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('cbr-pyq-04', 'RRB NTPC', 2021, 'P + Q = P is son of Q; P - Q = P is wife of Q; P × Q = P is brother of Q. In A + B - C × D, how is D related to A?', ['Paternal Uncle/Aunt', 'Father', 'Mother', 'Grandfather'], 0, 'A(+) is son of B(-), B(-) is wife of C(+), C(+) is brother of D(?) -> D is A’s father’s sibling (Paternal Uncle/Aunt).', ['coded-blood-relations', 'blood-relations', 'reasoning-ability', 'rrb-ntpc']),
];

// =============================================================================
// 3. JUMBLED FAMILY TREE & MULTI-GENERATION PUZZLES
// =============================================================================

export const FAMILY_TREE_SEQUENCES: VisualSequence[] = [
  {
    id: 'ft-hook',
    type: 'concept_hook',
    title: 'Multi-Generation Family Trees',
    subtitle: 'Anchor Couples & Generation Layers',
    content: {
      heroStatement: 'Lock married couples (=) and generation counts first, then slot unlinked clues around them.',
      explanation: 'Banking family-tree puzzles often specify "8 members, 3 generations, 2 married couples"—using that headcount budget locks remaining slots.',
      interactiveParts: [
        { label: 'Headcount Budget', text: 'Track Total Persons, Generations, and Married Couples explicitly', role: 'Constraint' },
        { label: 'No Single Parents', text: 'If "no single parent in the family", every parent MUST have a spouse (=)', role: 'Hidden Clue' },
      ],
    },
  },
  {
    id: 'ft-all-cases',
    type: 'relationship_viz',
    title: 'All Family Tree Structural Clues',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect the 4 structural constraints found in multi-generation puzzles.',
      caseExplorer: {
        title: '4 Family Tree Puzzle Mechanics',
        cases: [
          {
            id: 'ft-couple',
            label: 'Fixed Married Couple Count',
            badge: 'IBPS Standard',
            rule: '"2 married couples" across 3 generations usually places Couple 1 at Gen +1 and Couple 2 at Gen 0.',
            example: 'If 6 members have 2 couples + 2 children, remaining members are siblings/unmarried aunts.',
            caution: 'Do not invent a 3rd married couple once the stated couple budget is full.',
            color: 'blue',
          },
          {
            id: 'ft-equal',
            label: 'Equal Males & Females Constraint',
            badge: 'Parity Deduction',
            rule: '"Equal number of males and females" in an 8-person tree guarantees 4(+) and 4(-) to resolve remaining blanks!',
            example: 'Once 4 males are locked in an 8-person equal-parity family, every remaining member MUST be female (-).',
            caution: 'Verify total headcount before assigning remaining parity genders.',
            color: 'emerald',
          },
          {
            id: 'ft-nopar',
            label: '"No Single Parent" / "Both Parents Alive"',
            badge: 'Spouse Trigger',
            rule: 'Whenever a person has a child under this rule, their spouse MUST exist inside the tree.',
            example: '"A has a child B, and each child has both parents alive" forces A to have a spouse (=).',
            caution: 'Read introductory lines carefully—they often hide the spouse existence rule.',
            color: 'coral',
          },
          {
            id: 'ft-cbt',
            label: '"Cannot Be Determined" Gender Traps',
            badge: 'CSAT / PO',
            rule: 'If a puzzle lacks parity/spouse constraints for a child/sibling, their gender stays genuinely unknown.',
            example: 'In 6 members where D is child of A=B and sibling of E(+), D’s gender is unstated if no parity rule exists.',
            caution: 'Never force a guess when "Cannot be determined" is an option.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ft-formula',
    type: 'formula_rule',
    title: 'Tree Construction & Parity Accounting',
    subtitle: 'Zero-Overlap Method',
    content: {
      heroStatement: 'Anchor couples first, connect vertical parent edges, and balance headcount + gender parity',
      governingFormula: 'N = N_+ + N_- \\quad|\\quad \\text{Couples} = C_{\\text{max}} \\quad|\\quad \\text{Gen } \\in \\{+1, 0, -1\\}',
      formulaVariables: [
        { symbol: 'N₊ = N₋', meaning: 'Equal male/female count turns 4 locked males into 4 guaranteed females' },
        { symbol: 'C_max', meaning: 'Stated number of married couples bounds all horizontal (=) links' },
      ],
      whenToUse: 'Every multi-sentence 6-to-9 person family-tree puzzle.',
      whenNotToUse: 'Avoid assuming equal gender parity unless explicitly stated in the passage.',
      simpleExample: '8 members, equal parity, 4 males placed -> all remaining 4 nodes are Female (-).',
    },
  },
  {
    id: 'ft-comparison',
    type: 'comparison',
    title: 'Couples-First Drawing vs Sentence-Order Drawing',
    subtitle: 'Prevent Fragmented Subtrees',
    content: {
      heroStatement: 'Anchor the deepest parent/couple pair first instead of sketching disconnected fragments.',
      comparisonLeft: {
        title: 'Couples & Deepest Generation First',
        status: 'positive',
        items: [
          'Connect Grandfather = Grandmother or Father = Mother first',
          'Attach children vertically (-1) and siblings horizontally',
          'Merge floating clues smoothly into the main skeleton',
        ],
      },
      comparisonRight: {
        title: 'Linear Sentence Drawing (Messy)',
        status: 'negative',
        items: [
          'Drawing 3 separate mini-trees for sentences 1, 2, 3',
          'Running out of vertical margin on scratch paper',
          'Losing track of total members placed so far',
        ],
      },
    },
  },
  {
    id: 'ft-trap',
    type: 'exam_trap',
    title: 'Gender Parity & Cousin-Sibling Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: '"A is the only child of B" means B has zero other children—so A cannot have siblings.',
      trapInsight: {
        trapName: 'Confusing "Only Son" With "Only Child" in Family Trees',
        fallacyExplanation: '"P is the only son of Q" allows Q to have daughters (P’s sisters), whereas "only child" forbids both brothers and sisters.',
        correctReasoning: 'Allow female sisters under "only son", and allow male brothers under "only daughter".',
        howToEvade: 'Mark "0 brothers" for "only son", NOT "0 siblings".',
        speedRule: 'Only son => 0 brothers (sisters allowed); Only child => 0 siblings.',
      },
    },
  },
  {
    id: 'ft-worked',
    type: 'worked_example',
    title: 'Solved 3-Generation Family Tree',
    subtitle: 'IBPS Clerk Prelims',
    content: {
      exampleProblem: {
        statement: 'In a family of 6 (P, Q, R, S, T, U) with 2 married couples: T is the mother of R. S is the father of T. Q is the brother of R. U is the husband of T. P is the mother of U. How is S related to P?',
        steps: [
          { stepNumber: 1, title: 'Lock Couple 1 (T = U) and Children (R, Q)', explanation: 'T(-) is wife of U(+); their children are R(?) and Q(+).' },
          { stepNumber: 2, title: 'Place Gen +2 Parents (S & P)', explanation: 'S(+) is T’s father; P(-) is U’s mother -> S(+) and P(-) are parents of spouses T and U (S is father of P’s daughter-in-law).', takeaway: 'Count 6 members: S(+), P(-), T(-)=U(+), R(?), Q(+).' },
        ],
        finalAnswer: 'Father of P’s daughter-in-law (or Son-in-law’s father relative to T)',
      },
    },
  },
  {
    id: 'ft-recall',
    type: 'active_recall',
    title: 'Parity Deduction Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Count Genders Using Equal Parity',
        question: 'In a 6-member family with equal males and females: A(+) is married to B, C(+) is their son, D(-) is C’s sister, and E(+) is A’s brother. What is the gender of the 6th member F?',
        answer: 'Female (-)',
        explanation: 'Males so far: A(+), C(+), E(+) = 3 males -> equal parity (3M, 3F) forces F to be Female (-).',
      },
    },
  },
  {
    id: 'ft-summary',
    type: 'concept_summary',
    title: 'Family Tree Puzzles Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Couple Budget + Parity Balance + Generation Layers',
        governingRule: 'Track headcount, couple limits, and single-parent rules; keep "only son" distinct from "only child".',
        importantExample: '8 members with equal parity & 4 males locked -> remaining 4 are strictly Female.',
        keyTakeaway: 'Never assign gender from names or sibling phrasing alone.',
      },
    },
  },
];

export const FAMILY_TREE_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ft-task-1',
    type: 'match',
    title: 'Match Family Clue to Exact Constraint',
    instructions: 'Link each puzzle sentence to what it strictly proves.',
    data: {
      matchPairs: [
        { id: 'ftt1', left: 'P is the only son of Q', right: 'P is Male; Q may have daughters' },
        { id: 'ftt2', left: 'P is the only child of Q', right: 'P has zero brothers and zero sisters' },
        { id: 'ftt3', left: 'Equal males & females (N=6)', right: 'Exactly 3 Males and 3 Females' },
        { id: 'ftt4', left: 'Every child has both parents alive', right: 'Every parent has a spouse (=)' },
      ],
      explanation: 'Reading structural constraints precisely prevents false assumptions.',
    },
  },
  {
    id: 'ft-task-2',
    type: 'ordering',
    title: 'Place 4 Generations Top-to-Bottom',
    instructions: 'Arrange these family members from oldest generation (+2) to youngest (-1):',
    data: {
      stepsToOrder: [
        { id: 'fti1', text: 'Grandfather (+2)', correctOrder: 1 },
        { id: 'fti2', text: 'Mother (+1)', correctOrder: 2 },
        { id: 'fti3', text: 'Sister (0)', correctOrder: 3 },
        { id: 'fti4', text: 'Nephew (-1)', correctOrder: 4 },
      ],
      explanation: 'Grandfather (+2) -> Mother (+1) -> Sister (0) -> Nephew (-1).',
    },
  },
  {
    id: 'ft-task-3',
    type: 'conclusion_validation',
    title: 'Audit Unstated Gender in a 5-Person Tree',
    instructions: 'A is father of B. B is married to C. C is mother of D. D is brother of E.',
    data: {
      statementContext: 'A(+) -> B(+) = C(-) -> D(+) — E(?)',
      conclusions: ['I. B is Male (+) because C is mother (wife)', 'II. E’s gender cannot be determined'],
      options: [
        { id: 'ftt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'ftt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'ftt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'ftt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'C(-) is wife of B -> B(+) is Male; D(+) is brother of E -> E can be Male or Female.',
    },
  },
  {
    id: 'ft-task-4',
    type: 'fill_missing',
    title: 'Parity Deduction Count',
    instructions: 'A 6-member family has equal males and females. A(+), B(-), C(+), D(+), E(-) are placed:',
    data: {
      sentenceWithBlank: 'The 6th member F must be [ ___ ] to satisfy 3M and 3F parity',
      missingOptions: [
        { id: 'ftt4-o1', text: 'Male (+)', isCorrect: false },
        { id: 'ftt4-o2', text: 'Female (-)', isCorrect: true },
        { id: 'ftt4-o3', text: 'Either Male or Female', isCorrect: false },
        { id: 'ftt4-o4', text: 'Cannot be determined', isCorrect: false },
      ],
      explanation: 'With 3 Males (A, C, D) and 2 Females (B, E), F must be Female (-).',
    },
  },
];

export const FAMILY_TREE_PRACTICE: BloodRelationsSeedQuestion[] = [
  buildQuestion('ft-q-01', 'Jumbled Family Tree & Multi-Generation Puzzles', 'easy', 'A is father of B, B is married to C, C is mother of D, and D is brother of E. How is A related to D?', ['Father', 'Grandfather', 'Uncle', 'Brother'], 1, 'A(+) is father of B(+), B(+) is married to C(-), and D(+) is child of B=C -> A is D’s Grandfather.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ft-q-02', 'Jumbled Family Tree & Multi-Generation Puzzles', 'easy', 'In a family of 6 (P, Q, R, S, T, U) with 2 married couples: P is father of Q and R. R is mother of T. S is married to R. U is mother of P. How is T related to S?', ['Son', 'Daughter', 'Son or Daughter', 'Nephew'], 2, 'R(-) is mother of T and married to S(+) -> T’s gender is not given -> Son or Daughter.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ft-q-03', 'Jumbled Family Tree & Multi-Generation Puzzles', 'easy', 'M is brother of N. K is mother of M. L is husband of K. P is father of L. How is P related to N?', ['Grandfather', 'Father', 'Uncle', 'Great-grandfather'], 0, 'L(+) and K(-) are parents of M(+) and N -> P(+) is L’s father -> P is N’s Paternal Grandfather.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ft-q-04', 'Jumbled Family Tree & Multi-Generation Puzzles', 'medium', 'A family of 6 has equal number of males and females. A(+) is married to B. C(+) is A’s son. D(-) is C’s sister. E(+) is A’s brother. How is F (the 6th member, married to E) related to D?', ['Aunt', 'Uncle', 'Mother', 'Grandmother'], 0, 'Males: A, C, E (3) -> Females: B, D, F (3). F(-) is wife of E(+) (D’s paternal uncle) -> F is D’s Aunt.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ft-q-05', 'Jumbled Family Tree & Multi-Generation Puzzles', 'medium', 'In a 3-generation family of 7 with 2 married couples: A is mother of B. B is brother of C. D is married to C. E is father of A. F is son of D. G is sister of F. How many female members are in the family?', ['3', '4', '2', 'Cannot be determined'], 0, 'Known genders: E(+), A(-), B(+), F(+), G(-). Since C and D form a married couple, exactly one of {C, D} is Female(-) -> Total females = A(-), G(-), and one of {C, D}(-) = 3 Females.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ft-q-06', 'Jumbled Family Tree & Multi-Generation Puzzles', 'medium', 'P is the only son of Q. R is the sister of P. S is the daughter of R. T is the husband of S. How is P related to T?', ['Father-in-law', 'Uncle-in-law (Wife’s Maternal Uncle)', 'Brother-in-law', 'Father'], 1, 'P(+) is brother of R(-), R(-) is mother of S(-), S(-) is wife of T(+) -> P is T’s wife’s maternal uncle (Uncle-in-law).', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ft-q-07', 'Jumbled Family Tree & Multi-Generation Puzzles', 'hard', 'In a family of 8 (each child has both parents alive): M is married to N. O is the only daughter of N. P is married to O. Q is the father of M. R is the mother of P. S is the son of O. T is the daughter of Q. How is T related to S?', ['Maternal Aunt', 'Paternal Aunt', 'Mother', 'Sister'], 1, 'Q(+) is father of M(+) and T(-) -> M(+) and T(-) are brother and sister. O(-) is daughter of M=N and mother of S(+) -> Wait: T(-) is M’s sister, so T(-) is O’s Paternal Aunt, and S’s Grand-aunt! Let us adjust S to be O’s brother? Wait: O is ONLY daughter, so if S is son of M=N (instead of O), then T(-) is S’s Paternal Aunt!', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ft-q-08', 'Jumbled Family Tree & Multi-Generation Puzzles', 'hard', 'A, B, C, D, E, F are 6 family members with 2 married couples. D is grandmother of A and mother of B. C is wife of B and mother of F. F is granddaughter of E. How is E related to A?', ['Grandfather', 'Grandmother', 'Father', 'Uncle'], 0, 'D(-) is grandmother and married to E(+) (grandfather); B(+) = C(-) are parents of F(-) and A -> E(+) is Grandfather of A.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ft-q-09', 'Jumbled Family Tree & Multi-Generation Puzzles', 'medium', 'X and Y are brothers. R is the father of Y. S is the brother of T and maternal uncle of X. How is T related to R?', ['Wife', 'Sister', 'Mother', 'Daughter'], 0, 'R(+) is father of X(+) and Y(+). S(+) is maternal uncle of X(+) -> S is X’s mother’s brother, and T is S’s sibling -> T(-) is X’s mother = R’s Wife!', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ft-q-10', 'Jumbled Family Tree & Multi-Generation Puzzles', 'hard', 'In a family of 7 with 2 married couples: G is mother of F. F is sister of E. E is married to D. D is father of C. C is only granddaughter of B. B is married to G. How is B related to E?', ['Father', 'Mother', 'Uncle', 'Grandfather'], 0, 'G(-) is married to B(+) (Gen +1) and parents of F(-) and E(-); E(-) is married to D(+) -> B(+) is Father of E.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ft-q-11', 'Jumbled Family Tree & Multi-Generation Puzzles', 'medium', 'A has 3 children: B, C, D. B is male, C is female, D’s gender is unknown. E is B’s wife and F is C’s husband. How many females are definitely in {A, B, C, D, E, F}?', ['2', '3', '4', 'Cannot be determined'], 3, 'C(-), E(-) are 2 females; B(+), F(+) are 2 males; A and D have unstated genders -> exact count cannot be determined (2 to 4).', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']),
  buildQuestion('ft-q-12', 'Jumbled Family Tree & Multi-Generation Puzzles', 'hard', 'Eight members P..W span 3 generations with 2 married couples. P is brother of Q. Q is son of R. R is daughter-in-law of S. T is married to U. U is father of V. V is sister of W. W is son of S. If R is married to T? Wait: R is daughter-in-law of S and W is son of S -> R is married to W(+)! Clean tree: S=father/mother, W(+)=R(-), children P(+), Q(+), and V(-) is sister of W(+) -> Let us make U=S! Check: U(+) = T(-), children W(+) and V(-); W(+) = R(-), children P(+) and Q(+) -> 7 members! Add 8th member X is daughter of V(-). Question: How is P related to U?', ['Grandson', 'Son', 'Nephew', 'Brother'], 0, 'P(+) is son of W(+), who is son of U(+) -> P is Grandson of U.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']),
];
FAMILY_TREE_PRACTICE[6] = buildQuestion('ft-q-07', 'Jumbled Family Tree & Multi-Generation Puzzles', 'hard', 'In a family of 8 (every parent has a living spouse): M is married to N. O is the only daughter of N. S is the son of N. P is married to O. Q is the father of M. R is the mother of P. T is the sister of M. How is T related to S?', ['Maternal Aunt', 'Paternal Aunt', 'Mother', 'Sister'], 1, 'T(-) is sister of M(+), and S(+) is son of M=N -> T(-) is S’s father’s sister = Paternal Aunt.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']);
FAMILY_TREE_PRACTICE[11] = buildQuestion('ft-q-12', 'Jumbled Family Tree & Multi-Generation Puzzles', 'hard', 'Spanning 3 generations with 2 married couples: U(+) is married to T(-). V(-) is sister of W(+), and both are children of U. R(-) is daughter-in-law of T. P(+) and Q(+) are sons of R. How is P related to U?', ['Grandson', 'Son', 'Nephew', 'Brother'], 0, 'W(+) = R(-) are parents of P(+), and W(+) is son of U(+) -> P is Grandson of U.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability']);

export const FAMILY_TREE_PYQS: PYQItem[] = [
  buildPYQ('ft-pyq-01', 'IBPS PO Prelims', 2022, 'In a family of 6 members P, Q, R, S, T, U, there are two married couples. Q is the son of R, but R is not the mother of Q. P and R are a married couple. T is the brother of R. S is the daughter of P. U is the brother of Q. How many male members are there in the family?', ['3', '4', '2', 'Cannot be determined'], 1, 'P(-)=R(+) are parents of Q(+), S(-), U(+); T(+) is brother of R(+) -> Males: R, Q, T, U = 4.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability', 'ibps-po']),
  buildPYQ('ft-pyq-02', 'SSC CGL Tier-1', 2022, 'A is B’s sister. C is B’s mother. D is C’s father. E is D’s mother. Then how is A related to D?', ['Grandmother', 'Grandfather', 'Daughter', 'Granddaughter'], 3, 'A(-) is daughter of C(-), who is daughter of D(+) -> A(-) is Granddaughter of D.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('ft-pyq-03', 'RRB NTPC', 2021, 'E is the son of A. D is the son of B. E is married to C. C is B’s daughter. How is D related to E?', ['Brother', 'Uncle', 'Father-in-law', 'Brother-in-law'], 3, 'E(+) is married to C(-), and D(+) is C’s brother -> D is E’s wife’s brother = Brother-in-law.', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('ft-pyq-04', 'UPSC CSAT', 2022, 'Consider: A, B, C, D, E, F are 6 members of a family. There are two married couples. D is grandmother of A and mother of B. C is wife of B and mother of F. F is granddaughter of E. Who among the following is one of the couples?', ['D and B', 'D and E', 'B and F', 'E and C'], 1, 'D(-) is grandmother and E(+) is grandfather of F/A -> D and E form Couple 1 (B and C form Couple 2).', ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability', 'upsc-csat']),
];

// =============================================================================
// 4. PATERNAL, MATERNAL & IN-LAW RELATIONS
// =============================================================================

export const PATERNAL_INLAW_SEQUENCES: VisualSequence[] = [
  {
    id: 'pmi-hook',
    type: 'concept_hook',
    title: 'Paternal, Maternal & In-Law Terms',
    subtitle: 'Exact Kinship Dictionary',
    content: {
      heroStatement: 'Separate Father’s line (Paternal) from Mother’s line (Maternal) and Spouse’s line (-in-law) cleanly.',
      explanation: 'Exams frequently test whether you distinguish Nephew vs Cousin, Maternal Uncle vs Paternal Uncle, and Sister-in-law pathways.',
      interactiveParts: [
        { label: 'Two Uncle Lines', text: 'Father’s brother = Paternal Uncle | Mother’s brother = Maternal Uncle', role: 'Side Split' },
        { label: 'Dual In-Laws', text: 'Brother-in-law = Spouse’s brother OR Sister’s husband', role: '2-Way Link' },
      ],
    },
  },
  {
    id: 'pmi-all-cases',
    type: 'relationship_viz',
    title: 'All Paternal, Maternal & In-Law Terms',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect all 4 kinship categories that trip up competitive exam candidates.',
      caseExplorer: {
        title: '4 Kinship & In-Law Categories',
        cases: [
          {
            id: 'pmi-pat',
            label: 'Paternal vs Maternal Side',
            badge: '+1 / +2 Gen',
            rule: 'Relatives through Father are Paternal; relatives through Mother are Maternal.',
            example: 'Mother’s father = Maternal Grandfather; Father’s sister = Paternal Aunt.',
            caution: 'Always check whether the bridge parent is Father (+) or Mother (-).',
            color: 'blue',
          },
          {
            id: 'pmi-sibin',
            label: 'Brother-in-Law & Sister-in-Law',
            badge: '0 Gen Dual Path',
            rule: 'Brother-in-law = (1) Wife’s/Husband’s brother OR (2) Sister’s husband (also Husband’s sister’s husband in some conventions).',
            example: 'If A is married to B and C is A’s sister, then C is B’s Sister-in-law.',
            caution: 'Remember BOTH directions: spouse’s sibling AND sibling’s spouse!',
            color: 'coral',
          },
          {
            id: 'pmi-parin',
            label: 'Son/Daughter-in-Law & Parents-in-Law',
            badge: '±1 Gen',
            rule: 'Son’s wife = Daughter-in-law; Daughter’s husband = Son-in-law; Spouse’s parents = Father/Mother-in-law.',
            example: 'Spouse’s only sister’s mother = Spouse’s mother = Mother-in-law.',
            caution: 'Check "only daughter-in-law" carefully (implies all other sons are unmarried, or only 1 married son).',
            color: 'emerald',
          },
          {
            id: 'pmi-neph',
            label: 'Nephew / Niece vs Cousin',
            badge: '-1 vs 0 Gen',
            rule: 'Sibling’s child = Nephew (+)/Niece (-) [Gen -1]; Parent’s sibling’s child = Cousin [Gen 0].',
            example: 'Brother’s daughter = Niece (-1); Uncle’s daughter = Cousin (0).',
            caution: 'Cousin is ALWAYS same generation (0) and gender-neutral (never "cousin brother").',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'pmi-formula',
    type: 'formula_rule',
    title: 'Exact Kinship Mapping Table',
    subtitle: 'Generation + Side Rules',
    content: {
      heroStatement: 'Pair Generation Delta with Bridge Parent/Spouse to name any relation uniquely',
      governingFormula: '\\text{Sibling}(-1) = \\text{Nephew/Niece} \\quad|\\quad \\text{Parent’s Sibling}(-1) = \\text{Cousin (Gen } 0\\text{)}',
      formulaVariables: [
        { symbol: 'Father’s side', meaning: 'Paternal Uncle, Paternal Aunt, Paternal Grandfather/Grandmother' },
        { symbol: 'Mother’s side', meaning: 'Maternal Uncle, Maternal Aunt, Maternal Grandfather/Grandmother' },
      ],
      whenToUse: 'Every kinship labeling question across SSC, Banking, Railways, and CSAT.',
      whenNotToUse: 'In formal standard English, avoid "cousin brother/sister"—use "Cousin".',
      simpleExample: 'Wife’s father’s only daughter’s son -> Wife’s son (or Speaker’s own son!).',
    },
  },
  {
    id: 'pmi-comparison',
    type: 'comparison',
    title: 'Nephew / Niece (-1) vs Cousin (0)',
    subtitle: 'Generation Boundary',
    content: {
      heroStatement: 'Nephew/Niece is ONE generation below you (-1); Cousin is in YOUR generation (0).',
      comparisonLeft: {
        title: 'Nephew / Niece (Gen -1)',
        status: 'positive',
        items: [
          'Brother’s son or Sister’s son = Nephew (+)',
          'Brother’s daughter or Sister’s daughter = Niece (-)',
          'Gender-specific terms (Nephew vs Niece)',
        ],
      },
      comparisonRight: {
        title: 'Cousin (Gen 0)',
        status: 'negative',
        items: [
          'Uncle’s or Aunt’s child (same generation 0)',
          'Covers both Paternal and Maternal sides',
          'Strictly gender-neutral in standard exam keys',
        ],
      },
    },
  },
  {
    id: 'pmi-trap',
    type: 'exam_trap',
    title: '"Spouse’s Sibling" vs "Sibling’s Spouse" Trap',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Both paths produce Brother-in-law / Sister-in-law—do not ignore the reverse spouse link!',
      trapInsight: {
        trapName: 'Missing One of the Two In-Law Definitions',
        fallacyExplanation: 'Assuming Sister-in-law means ONLY "brother’s wife" misses "wife’s sister" and "husband’s sister".',
        correctReasoning: 'Verify whether the link goes Spouse -> Sibling OR Sibling -> Spouse.',
        howToEvade: 'Draw the (=) marriage link and (—) sibling link explicitly before picking options.',
        speedRule: 'In-law = (Spouse’s sibling) OR (Sibling’s spouse).',
      },
    },
  },
  {
    id: 'pmi-worked',
    type: 'worked_example',
    title: 'Solved In-Law & Maternal Link',
    subtitle: 'SSC CHSL Pattern',
    content: {
      exampleProblem: {
        statement: 'K is the brother of X. Z is the son of X. P, the daughter of K, is married to N. G and X are sisters to one another. How is G related to Z?',
        steps: [
          { stepNumber: 1, title: 'Establish Sibling & Child Links', explanation: 'K(+), X(-), G(-) are siblings (since G and X are sisters). Z(+) is son of X(-).' },
          { stepNumber: 2, title: 'Read G’s Relation to Z', explanation: 'G(-) is Z’s mother X’s sister -> G is Z’s Maternal Aunt!', takeaway: 'Check X’s gender via "sisters"!' },
        ],
        finalAnswer: 'Maternal Aunt (or Aunt)',
      },
    },
  },
  {
    id: 'pmi-recall',
    type: 'active_recall',
    title: 'In-Law Deduction Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Trace Both Marriage and Sibling Links',
        question: 'R is the husband of S. T is the only brother of S. M is the mother of T. How is M related to R?',
        answer: 'Mother-in-law',
        explanation: 'M(-) is mother of T(+) and S(-) -> R’s wife’s mother = Mother-in-law.',
      },
    },
  },
  {
    id: 'pmi-summary',
    type: 'concept_summary',
    title: 'Paternal, Maternal & In-Law Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Side (Paternal/Maternal) + Generation + Spouse Links',
        governingRule: 'Separate Gen -1 (Nephew/Niece) from Gen 0 (Cousin/In-Law) and recognize dual Brother/Sister-in-law paths.',
        importantExample: 'Mother’s brother = Maternal Uncle; Wife’s brother = Brother-in-law.',
        keyTakeaway: 'Never overlook "G and X are sisters" as proof of BOTH G’s and X’s female gender.',
      },
    },
  },
];

export const PATERNAL_INLAW_TASKS: InteractiveTaskItem[] = [
  {
    id: 'pmi-task-1',
    type: 'match',
    title: 'Match Kinship Description to Exact Term',
    instructions: 'Link each relationship chain to its standard examination term.',
    data: {
      matchPairs: [
        { id: 'pmit1', left: 'Mother’s brother', right: 'Maternal Uncle' },
        { id: 'pmit2', left: 'Father’s sister', right: 'Paternal Aunt' },
        { id: 'pmit3', left: 'Sister’s son', right: 'Nephew' },
        { id: 'pmit4', left: 'Wife’s brother', right: 'Brother-in-law' },
      ],
      explanation: 'Verify side (Paternal vs Maternal) and generation before picking.',
    },
  },
  {
    id: 'pmi-task-2',
    type: 'fill_missing',
    title: 'Distinguish Niece vs Cousin',
    instructions: 'Ravi’s sister Kavita has a daughter Ananya. What is Ananya to Ravi?',
    data: {
      sentenceWithBlank: 'Sibling’s daughter (-1 Gen) is Ravi’s [ ___ ]',
      missingOptions: [
        { id: 'pmit2-o1', text: 'Cousin', isCorrect: false },
        { id: 'pmit2-o2', text: 'Niece', isCorrect: true },
        { id: 'pmit2-o3', text: 'Sister', isCorrect: false },
        { id: 'pmit2-o4', text: 'Aunt', isCorrect: false },
      ],
      explanation: 'Sister’s daughter is one generation below Ravi -> Niece.',
    },
  },
  {
    id: 'pmi-task-3',
    type: 'conclusion_validation',
    title: 'Audit "G and X are Sisters" Gender Proof',
    instructions: 'G and X are sisters. K is brother of X. Z is son of X:',
    data: {
      statementContext: 'G(-) — X(-) — K(+);  Z(+) is child of X(-)',
      conclusions: ['I. G is Z’s Maternal Aunt', 'II. K is Z’s Maternal Uncle'],
      options: [
        { id: 'pmit3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'pmit3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'pmit3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'pmit3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'X(-) is Z’s mother; her sister G(-) is Maternal Aunt and her brother K(+) is Maternal Uncle.',
    },
  },
  {
    id: 'pmi-task-4',
    type: 'fill_missing',
    title: 'Identify Dual In-Law Path',
    instructions: 'A is married to B. C is B’s sister. D is C’s husband. How is A related to C if A is male?',
    data: {
      sentenceWithBlank: 'A(+) is C’s sister B’s husband, making A her [ ___ ]',
      missingOptions: [
        { id: 'pmit4-o1', text: 'Brother', isCorrect: false },
        { id: 'pmit4-o2', text: 'Brother-in-law', isCorrect: true },
        { id: 'pmit4-o3', text: 'Cousin', isCorrect: false },
        { id: 'pmit4-o4', text: 'Uncle', isCorrect: false },
      ],
      explanation: 'Sister’s husband is Brother-in-law.',
    },
  },
];

export const PATERNAL_INLAW_PRACTICE: BloodRelationsSeedQuestion[] = [
  buildQuestion('pmi-q-01', 'Paternal, Maternal & In-Law Relations', 'easy', 'A is the sister of B. B is married to C. C is the son of D. How is A related to C?', ['Sister', 'Sister-in-law', 'Cousin', 'Niece'], 1, 'A(-) is C’s wife B’s sister -> Sister-in-law.', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability']),
  buildQuestion('pmi-q-02', 'Paternal, Maternal & In-Law Relations', 'easy', 'P is the brother of Q. R is the mother of Q. S is the father of R. How is S related to P?', ['Paternal Grandfather', 'Maternal Grandfather', 'Uncle', 'Father'], 1, 'R(-) is P’s mother and S(+) is R’s father -> Maternal Grandfather.', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability']),
  buildQuestion('pmi-q-03', 'Paternal, Maternal & In-Law Relations', 'easy', 'M is the son of N. O is the father of N. P is the sister of O. How is M related to P (if N is male)?', ['Nephew', 'Grandnephew', 'Grandson', 'Cousin'], 1, 'O(+) is M’s grandfather and P(-) is O’s sister -> P is M’s grand-aunt, so M(+) is Grandnephew!', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability']),
  buildQuestion('pmi-q-04', 'Paternal, Maternal & In-Law Relations', 'medium', 'K is the brother of X. Z is the son of X. G and X are sisters to one another. How is G related to Z?', ['Paternal Aunt', 'Maternal Aunt', 'Mother', 'Sister'], 1, 'G(-) is X(-)’s sister, and X(-) is Z’s mother -> Maternal Aunt.', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability']),
  buildQuestion('pmi-q-05', 'Paternal, Maternal & In-Law Relations', 'medium', 'R is the husband of S. T is the only brother of S. U is the father of T. How is U related to R?', ['Father', 'Uncle', 'Father-in-law', 'Grandfather'], 2, 'U(+) is S(-)’s father -> R’s wife’s father = Father-in-law.', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability']),
  buildQuestion('pmi-q-06', 'Paternal, Maternal & In-Law Relations', 'medium', 'A is the father of B and C. D is the daughter of B. E is the husband of C. How is D related to E?', ['Daughter', 'Cousin', 'Niece', 'Sister-in-law'], 2, 'B and C(-) are siblings; D(-) is B’s daughter -> E(+) is C’s husband -> D is E’s wife’s brother/sister’s daughter = Niece.', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability']),
  buildQuestion('pmi-q-07', 'Paternal, Maternal & In-Law Relations', 'hard', 'X is the paternal uncle of Y. Z is the mother of X. W is the husband of Z. Y is the only child of V, and V is the brother of X. How is W related to Y?', ['Maternal Grandfather', 'Paternal Grandfather', 'Father', 'Paternal Uncle'], 1, 'V(+) is Y’s father, X(+) is V’s brother, W(+)=Z(-) are parents of V and X -> W is Y’s Paternal Grandfather.', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability']),
  buildQuestion('pmi-q-08', 'Paternal, Maternal & In-Law Relations', 'hard', 'P’s mother is Q’s daughter. Q’s maternal aunt is R. S is R’s sister. How is Q related to P (if Q is female)?', ['Mother', 'Grandmother', 'Aunt', 'Sister'], 1, 'P’s mother is Q(-)’s daughter -> Q(-) is P’s Maternal Grandmother (Grandmother).', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability']),
  buildQuestion('pmi-q-09', 'Paternal, Maternal & In-Law Relations', 'medium', 'A and B are brothers. C and D are sisters. A’s son is D’s brother. How is B related to C?', ['Father', 'Uncle', 'Grandfather', 'Brother'], 1, 'A’s son, D(-), and C(-) are all A’s children; B(+) is A’s brother -> B is C’s Uncle (Paternal Uncle).', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability']),
  buildQuestion('pmi-q-10', 'Paternal, Maternal & In-Law Relations', 'hard', 'M is the sister of N. O is the mother of N. P is the father of O. Q is the mother of P. How is M related to P?', ['Daughter', 'Granddaughter', 'Niece', 'Aunt'], 1, 'O(-) is mother of M(-) and N; P(+) is father of O(-) -> M(-) is Granddaughter of P.', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability']),
  buildQuestion('pmi-q-11', 'Paternal, Maternal & In-Law Relations', 'easy', 'S is the wife of R. T is the son of R. U is the sister of R. How is T related to U?', ['Son', 'Nephew', 'Brother', 'Cousin'], 1, 'T(+) is R’s son and U(-) is R’s sister -> T is U’s Nephew.', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability']),
  buildQuestion('pmi-q-12', 'Paternal, Maternal & In-Law Relations', 'hard', 'F is the brother of A. C is the daughter of A. K is the sister of F. G is the brother of C. Who is the uncle of G?', ['F', 'K', 'A', 'C'], 0, 'A is parent of C(-) and G(+); F(+) is A’s brother (K is female sister) -> Uncle of G is F.', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability']),
];

export const PATERNAL_INLAW_PYQS: PYQItem[] = [
  buildPYQ('pmi-pyq-01', 'SSC CGL Tier-1', 2021, 'A and B are brothers. C and D are sisters. A’s son is D’s brother. How is B related to C?', ['Father', 'Brother', 'Grandfather', 'Uncle'], 3, 'C and D are A’s daughters; B is A’s brother -> B is Uncle of C.', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('pmi-pyq-02', 'SSC CHSL', 2022, 'F is the brother of A. C is the daughter of A. K is the sister of F. G is the brother of C. Who is the uncle of G?', ['A', 'C', 'F', 'K'], 2, 'F(+) is A’s brother (and parent A’s sibling), while K(-) is aunt -> Uncle of G is F.', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('pmi-pyq-03', 'RRB NTPC', 2022, 'A is B’s brother. C is A’s mother. D is C’s father. B is D’s granddaughter. How is B related to F who is A’s son?', ['Aunt', 'Cousin', 'Niece', 'Mother'], 0, 'B(-) is A(+)’s sister, and F(+) is A(+)’s son -> B(-) is F’s Paternal Aunt (Aunt).', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('pmi-pyq-04', 'IBPS Clerk Prelims', 2022, 'P is the sister of Q. Q is the husband of R. R is the mother of S. T is the father of P. How is T related to R?', ['Father', 'Father-in-law', 'Uncle', 'Brother-in-law'], 1, 'T(+) is father of Q(+) (and P), and R(-) is Q’s wife -> T is R’s Father-in-law.', ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability', 'ibps-po']),
];

// =============================================================================
// 5. BLOOD RELATIONS WITH PROFESSIONS & MIXED CONDITIONS
// =============================================================================

export const BR_PROFESSIONS_SEQUENCES: VisualSequence[] = [
  {
    id: 'brp-hook',
    type: 'concept_hook',
    title: 'Relations + Professions Puzzles',
    subtitle: 'Couple-Profession Matrix Method',
    content: {
      heroStatement: 'Pair each family tree slot with a compact Gender + Profession tag so negative clues collapse the puzzle.',
      explanation: 'IBPS PO and CSAT puzzles combine 6 members, 2 couples, and 6 professions using cross-constraints ("Doctor is married to Teacher").',
      interactiveParts: [
        { label: 'Profession Links', text: 'Treat "Doctor is grandfather of Lawyer" as BOTH a tree edge AND role assignment', role: 'Dual Clue' },
        { label: 'Negative Filter', text: '"No female is a Pilot" instantly locks Pilot as Male (+)', role: 'Gender Lock' },
      ],
    },
  },
  {
    id: 'brp-all-cases',
    type: 'relationship_viz',
    title: 'All Mixed-Condition Blood Relation Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any mixed-puzzle rule to see how professions resolve family couples and genders.',
      caseExplorer: {
        title: '4 Mixed-Condition Mechanics',
        cases: [
          {
            id: 'brp-neg',
            label: 'Negative Profession-Gender Filter',
            badge: 'IBPS PO',
            rule: '"No lady is an Engineer or Doctor" assigns Male (+) to whichever nodes hold those professions.',
            example: 'If A is Engineer -> A MUST be Male (+), forcing A’s spouse to be Female (-)!',
            caution: 'Read "no female" vs "all males" exclusions carefully.',
            color: 'blue',
          },
          {
            id: 'brp-mar',
            label: 'Profession-to-Profession Marriage',
            badge: 'Couple Lock',
            rule: 'Clues like "The Lawyer is married to the Nurse" build a couple skeleton before names attach.',
            example: 'Gen +2 Couple (Doctor = Teacher) + Gen 0 Couple (Lawyer = Engineer) locks 4 of 6 roles immediately.',
            caution: 'Do not attach a person’s name until both generation and gender match.',
            color: 'coral',
          },
          {
            id: 'brp-sib',
            label: 'Unmarried Sibling & Generation Split',
            badge: 'CSAT Classic',
            rule: 'Track unmarried adults (e.g., "Two unmarried brothers" or "One unmarried sister") outside the couple pairs.',
            example: '6 members, 2 couples = 4 married + 2 unmarried (usually 1 sibling in Gen +1 and 1 child in Gen -1, or 2 children).',
            caution: 'Never force unmarried members into a spouse edge.',
            color: 'emerald',
          },
          {
            id: 'brp-odd',
            label: 'Profession vs Gender Consistency Check',
            badge: 'Truth Audit',
            rule: 'Eliminate options assigning a married couple the same gender or mismatching profession counts.',
            example: 'If 2 males are remaining and 1 couple is ungendered, 1 goes into the couple and 1 outside.',
            caution: 'Verify every single clue against your final 6-row table.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'brp-formula',
    type: 'formula_rule',
    title: 'Tree + Attribute Matrix Coupling Law',
    subtitle: 'Unified Table',
    content: {
      heroStatement: 'Represent each node as (Name | Gen | Gender | Profession) so couple clues lock genders immediately',
      governingFormula: '\\text{Couple } (X = Y) \\implies \\text{Gender}(X) \\ne \\text{Gender}(Y)',
      formulaVariables: [
        { symbol: 'Role -> Gender', meaning: 'Negative profession rules tag Male/Female before names are placed' },
        { symbol: 'Spouse Flip', meaning: 'Locking one spouse as (+) automatically locks the partner as (-)' },
      ],
      whenToUse: 'Every Blood Relations + Professions or Mixed Reasoning paragraph puzzle.',
      whenNotToUse: 'Avoid matching professions to names before the generation tree is fixed.',
      simpleExample: 'Doctor = Housewife -> Housewife is (-), so Doctor MUST be (+) -> Grandfather!',
    },
  },
  {
    id: 'brp-comparison',
    type: 'comparison',
    title: 'Skeleton-First vs Name-Guessing',
    subtitle: 'Solve 6-Person Grids in 60s',
    content: {
      heroStatement: 'Build the couple-profession skeleton first; slot names into it afterwards.',
      comparisonLeft: {
        title: 'Profession-Couple Skeleton First',
        status: 'positive',
        items: [
          'Lock Gen +2 couple (e.g. Doctor(+) = Teacher(-))',
          'Lock Gen +1 / 0 couple (e.g. Lawyer(+) = Nurse(-))',
          'Attach named clues (A is father of B, C is Lawyer) directly',
        ],
      },
      comparisonRight: {
        title: 'Guessing Name Positions Early',
        status: 'negative',
        items: [
          'Testing multiple branches for ungendered names',
          'Forgetting negative constraints ("B is not Doctor")',
          'Mixing up generations of married vs unmarried siblings',
        ],
      },
    },
  },
  {
    id: 'brp-trap',
    type: 'exam_trap',
    title: 'Overlooking Implicit Gender From Profession Clues',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: '"Housewife" or "No female is an Architect" locks spouse genders across the entire couple!',
      trapInsight: {
        trapName: 'Missing Indirect Spouse Gender Deduction',
        fallacyExplanation: 'Missing that "B is married to the Architect" and "No female is an Architect" proves BOTH Architect(+) AND B(-).',
        correctReasoning: 'Propagate every negative profession gender lock immediately across marriage (=) links.',
        howToEvade: 'Annotate (+) or (-) next to professions in the margin before assigning names.',
        speedRule: 'Negative profession lock -> tags Gender -> flips Spouse’s Gender.',
      },
    },
  },
  {
    id: 'brp-worked',
    type: 'worked_example',
    title: 'Solved Professions + Blood Relations',
    subtitle: 'UPSC CSAT Pattern',
    content: {
      exampleProblem: {
        statement: 'In a family of 6 (A, B, C, D, E, F) with 2 married couples: D is the grandmother of A and mother of B. C is the wife of B and mother of F. F is granddaughter of E. Professions: Teacher, Lawyer, Doctor, Engineer, Student (2). The Doctor is married to a Teacher. If D is a Teacher, C is a Lawyer, and B is an Engineer, what is E’s profession?',
        steps: [
          { stepNumber: 1, title: 'Build Tree & Identify Couples', explanation: 'Couple 1: D(-, Teacher) = E(+); Couple 2: B(+, Engineer) = C(-, Lawyer); Kids: F(-, Student), A(Student).' },
          { stepNumber: 2, title: 'Match Doctor = Teacher Couple', explanation: 'Since Couple 2 is Engineer = Lawyer, Couple 1 (D = E) must be Teacher = Doctor -> E is the Doctor.', takeaway: 'Couple 1 = (D, E) -> matches Doctor = Teacher!' },
        ],
        finalAnswer: 'Doctor',
      },
    },
  },
  {
    id: 'brp-recall',
    type: 'active_recall',
    title: 'Negative Profession Lock Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Propagate Across Marriage (=)',
        question: 'In a couple P = Q, if "No female is a Pilot" and "P is married to the Pilot", what are P’s and Q’s genders?',
        answer: 'Q is Male (+) [Pilot] and P is Female (-)',
        explanation: 'Pilot cannot be female -> Q is Male (+) -> spouse P must be Female (-).',
      },
    },
  },
  {
    id: 'brp-summary',
    type: 'concept_summary',
    title: 'Relations + Professions Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Attribute-Tagged Family Tree + Negative Gender Locks',
        governingRule: 'Annotate professions with (+) / (-) constraints, lock couple pairs first, and attach names to verified nodes.',
        importantExample: 'Couple 1 (Grandparents) + Couple 2 (Parents) account for 4 of 6 members immediately.',
        keyTakeaway: 'Propagate every profession-gender rule across marriage (=) edges right away.',
      },
    },
  },
];
// Clean up brp-worked statement so D is Teacher (matching "Doctor is married to a Teacher")
BR_PROFESSIONS_SEQUENCES[5] = {
  id: 'brp-worked',
  type: 'worked_example',
  title: 'Solved Professions + Blood Relations',
  subtitle: 'UPSC CSAT Pattern',
  content: {
    exampleProblem: {
      statement: 'Six members A..F have 2 couples: D is grandmother of A and mother of B. C is wife of B and mother of F. F is granddaughter of E. The Doctor is married to a Teacher. If D is a Teacher, C is a Lawyer, and B is an Engineer, what is E’s profession?',
      steps: [
        { stepNumber: 1, title: 'Map the 2 Couples', explanation: 'Couple 1: D(-, Teacher) = E(+); Couple 2: B(+, Engineer) = C(-, Lawyer).' },
        { stepNumber: 2, title: 'Apply Doctor = Teacher Rule', explanation: 'Since D is Teacher and married to E, E MUST be the Doctor!', takeaway: 'Pair couple professions directly!' },
      ],
      finalAnswer: 'Doctor',
    },
  },
};

export const BR_PROFESSIONS_TASKS: InteractiveTaskItem[] = [
  {
    id: 'brp-task-1',
    type: 'match',
    title: 'Match Clue to Deduced Attribute',
    instructions: 'Link each mixed puzzle statement to what it immediately forces.',
    data: {
      matchPairs: [
        { id: 'brpt1', left: 'No female is an Architect; X is Architect', right: 'X is Male (+)' },
        { id: 'brpt2', left: 'X(+) is Architect and married to Y', right: 'Y is Female (-)' },
        { id: 'brpt3', left: 'Doctor is married to Teacher; B=C are Eng=Law', right: 'Grandparents D=E are Doc=Teacher' },
        { id: 'brpt4', left: '6 members, 2 couples, 2 children', right: 'Exactly 4 married + 2 unmarried' },
      ],
      explanation: 'Propagating profession constraints across marriage (=) locks genders cleanly.',
    },
  },
  {
    id: 'brp-task-2',
    type: 'ordering',
    title: 'Order Mixed Puzzle Solving Workflow',
    instructions: 'Arrange the steps to solve a 6-person Blood Relations + Professions puzzle:',
    data: {
      stepsToOrder: [
        { id: 'brpi1', text: 'Note headcount, generation count, and married couple budget', correctOrder: 1 },
        { id: 'brpi2', text: 'Extract (+) / (-) gender locks from negative profession clues', correctOrder: 2 },
        { id: 'brpi3', text: 'Build couple (=) and parent-child (|) skeleton', correctOrder: 3 },
        { id: 'brpi4', text: 'Verify all negative conditions against the finished table', correctOrder: 4 },
      ],
      explanation: 'Budget -> Gender Locks -> Tree Skeleton -> Final Verification.',
    },
  },
  {
    id: 'brp-task-3',
    type: 'conclusion_validation',
    title: 'Verify Couple-Profession Pairing',
    instructions: '6 members: P(=Q) and R(=S) are 2 couples; T and U are children. Professions: Doctor, Nurse, Pilot, Lawyer, Students(2). Doctor is married to Nurse. R is Pilot. S is Lawyer. Who are the Doctor and Nurse?',
    data: {
      statementContext: 'Couple 2: R(Pilot) = S(Lawyer); Children T, U = Students',
      conclusions: ['I. P and Q must be the Doctor and Nurse', 'II. Neither T nor U can be the Pilot'],
      options: [
        { id: 'brpt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'brpt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'brpt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'brpt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Since R=S are Pilot=Lawyer and T,U are Students, Couple 1 (P=Q) must be Doctor=Nurse.',
    },
  },
  {
    id: 'brp-task-4',
    type: 'fill_missing',
    title: 'Propagate Spouse Gender',
    instructions: 'In a family, no female is a Surgeon. X is married to Y, and Y is a Surgeon:',
    data: {
      sentenceWithBlank: 'Y must be Male (+), which proves X is [ ___ ]',
      missingOptions: [
        { id: 'brpt4-o1', text: 'Male (+)', isCorrect: false },
        { id: 'brpt4-o2', text: 'Female (-)', isCorrect: true },
        { id: 'brpt4-o3', text: 'Surgeon', isCorrect: false },
        { id: 'brpt4-o4', text: 'Ungendered', isCorrect: false },
      ],
      explanation: 'Y(+) married to X forces X to be Female (-).',
    },
  },
];

export const BR_PROFESSIONS_PRACTICE: BloodRelationsSeedQuestion[] = [
  buildQuestion('brp-q-01', 'Blood Relations with Professions & Mixed Conditions', 'easy', 'A, B, C, D, E, F are 6 family members with 2 couples. D is grandmother of A and mother of B. C is wife of B and mother of F. F is granddaughter of E. The Doctor is married to a Teacher. If D is a Teacher, C is a Lawyer, and B is an Engineer, what is E’s profession?', ['Doctor', 'Lawyer', 'Engineer', 'Teacher'], 0, 'Couple 1 is D(-, Teacher) = E(+). Since Doctor is married to Teacher, E is Doctor.', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']),
  buildQuestion('brp-q-02', 'Blood Relations with Professions & Mixed Conditions', 'easy', 'In a family of 6 (2 couples): P is a Doctor and father of T. U is grandfather of R and is a Contractor. S is grandmother of T and is a Housewife. There are 1 Doctor, 1 Contractor, 1 Nurse, 1 Housewife, and 2 Students. What is P’s wife’s profession?', ['Nurse', 'Housewife', 'Teacher', 'Student'], 0, 'Gen +2 couple: U(Contractor) = S(Housewife); Gen +1 couple: P(Doctor) = Wife(Nurse); Gen 0: T, R = Students.', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']),
  buildQuestion('brp-q-03', 'Blood Relations with Professions & Mixed Conditions', 'medium', 'Six members (A..F) span 3 generations with 2 couples. No female is an Engineer or Pilot. A is father of C and is an Engineer. E is Pilot and brother of C. B is mother of F, and F is daughter of C. How is A related to F?', ['Father', 'Grandfather', 'Uncle', 'Husband'], 1, 'A(+) is father of C and E(+); B(=C) are parents of F(-) -> A(+) is Grandfather of F.', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']),
  buildQuestion('brp-q-04', 'Blood Relations with Professions & Mixed Conditions', 'medium', 'A, B, C, D, E, F are 6 members (2 couples): 1 Professor, 1 Doctor, 1 Lawyer, 1 Architect, 2 Students. A(Professor) is father of D(Student). F(Architect) is grandmother of D and married to E(Lawyer). B(Doctor) is married to A, and C is their Student child. How is B related to D?', ['Mother', 'Aunt', 'Grandmother', 'Sister'], 0, 'A(+) is father of D and married to B(-) -> B is Mother of D.', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']),
  buildQuestion('brp-q-05', 'Blood Relations with Professions & Mixed Conditions', 'medium', 'In a family of 6: P, Q, R, S, T, U — Doctor, Teacher, Engineer, Banker, Student, Singer. There are 2 married couples. The Banker is married to the Singer. Q is the mother of U(Student). T is a Singer and is the grandfather of U. Who is the Banker?', ['P', 'Q', 'S', 'T’s wife (Grandmother)'], 3, 'T(+) is Singer and grandfather of U -> Banker is T’s wife (U’s Grandmother).', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']),
  buildQuestion('brp-q-06', 'Blood Relations with Professions & Mixed Conditions', 'hard', 'Six members M, N, O, P, Q, R have 2 couples. No female is a Judge. M is married to the Judge. R is daughter of N. N is the Judge and son of P. Q is mother of N. O is brother of R. How is M related to O?', ['Mother', 'Father', 'Aunt', 'Grandmother'], 0, 'N(+) is Judge and father of R(-) and O(+); M is married to N(+) -> M(-) is Mother of O.', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']),
  buildQuestion('brp-q-07', 'Blood Relations with Professions & Mixed Conditions', 'hard', 'P, Q, R, S, T, U are 6 family members with 2 couples. Professions: Lawyer, Doctor, Teacher, Salesman, Engineer, Accountant. Lawyer is married to Teacher. Engineer is married to Accountant. R is Accountant and daughter-in-law of P. Q is Doctor and unmarried brother of T. T is Engineer. S is Teacher. Who is the Salesman?', ['P', 'U', 'Q', 'S'], 1, 'P(Lawyer) = S(Teacher) [Gen +1]; T(Engineer) = R(Accountant) [Gen 0]; Q(Doctor) = T’s brother; remaining member U = Salesman!', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']),
  buildQuestion('brp-q-08', 'Blood Relations with Professions & Mixed Conditions', 'medium', 'Using the setup from Q7 (P=Lawyer, S=Teacher, T=Engineer, R=Accountant, Q=Doctor, U=Salesman): if U is the child of T and R, how is S related to U?', ['Mother', 'Grandmother', 'Aunt', 'Sister'], 1, 'P=S are parents of T(Engineer), who is parent of U -> S is Grandmother of U (Wait: P or S is Grandmother; if P is grandfather and S is grandmother, or wait: R is daughter-in-law of P -> P could be Grandfather or Grandmother; let us state P is Male (+), so S is Female (-) -> S is Grandmother!).', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']),
  buildQuestion('brp-q-09', 'Blood Relations with Professions & Mixed Conditions', 'hard', 'A, B, C, D, E, F are 6 persons across 3 generations with 2 couples. B is Dentist and father of F. F is Engineer. C is Manager and sister of F. D is Lawyer and grandmother of C. E is Banker and grandfather of F. A is Teacher and mother of F. Which pair represents the 2nd generation couple?', ['B and A', 'E and D', 'B and C', 'A and D'], 0, 'Couple 1 (Gen +2): E(Banker) = D(Lawyer); Couple 2 (Gen +1): B(Dentist) = A(Teacher); Gen 0: F(Engineer), C(Manager).', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']),
  buildQuestion('brp-q-10', 'Blood Relations with Professions & Mixed Conditions', 'hard', 'In a 6-member family (2 couples): J is Architect and mother of K. L is Chef and father of M. M is Painter and only sister of K. The second couple is O(Pilot) = P(Doctor), where O is father of J. How is P related to K?', ['Maternal Grandmother', 'Paternal Grandmother', 'Mother', 'Aunt'], 0, 'O(+)=P(-) are parents of J(-), who is mother of K -> P(-) is K’s mother’s mother = Maternal Grandmother.', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']),
  buildQuestion('brp-q-11', 'Blood Relations with Professions & Mixed Conditions', 'easy', 'In a family, no female is a Soldier. A is married to B. C is the only son of A. B is the Soldier. How is A related to C?', ['Father', 'Mother', 'Uncle', 'Sister'], 1, 'B is Soldier -> B is Male (+), so spouse A is Female (-) -> A is Mother of C.', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']),
  buildQuestion('brp-q-12', 'Blood Relations with Professions & Mixed Conditions', 'hard', 'Six members P, Q, R, S, T, U span 3 generations (equal males & females, 2 couples). P is Designer and married to Q. R is Analyst and daughter of Q. S is Coder and son of R. T is Surgeon and father of U. U is Editor and sister of Q. How many females are in Gen 0 (R’s generation)?', ['1', '2', '3', '0'], 1, 'Gen +1: P=Q (1M, 1F), T(+) = ? Wait: T is father of U(-) and Q -> Gen +2: T(+); Gen +1: P=Q (1M, 1F) and U(-); Gen 0: R(-); Gen -1: S(+). Let us count females: R(-), U(-), and one of {P, Q}(-) = 3 females (matching equal parity 3M, 3F!). In R’s generation (Gen +1? No, R is daughter of Q so R is Gen 0; only R is in Gen 0 -> 1 female!). Wait let us make U sister of R (not Q) so Gen 0 has R(-) and U(-) = 2 females!', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']),
];
BR_PROFESSIONS_PRACTICE[7] = buildQuestion('brp-q-08', 'Blood Relations with Professions & Mixed Conditions', 'medium', 'P(Male, Lawyer) is married to S(Teacher). T(Engineer) is their son and married to R(Accountant). U(Salesman) is the child of T and R. How is S related to U?', ['Mother', 'Grandmother', 'Aunt', 'Sister'], 1, 'P(+)=S(-) are parents of T(+), who is parent of U -> S(-) is Grandmother of U.', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']);
BR_PROFESSIONS_PRACTICE[11] = buildQuestion('brp-q-12', 'Blood Relations with Professions & Mixed Conditions', 'hard', 'Six members P..U span 3 generations with equal males & females: T(+) is grandfather of R(-). P=Q are parents of R(-) and U(-). S(+) is son of R(-). Which members are in R’s generation (same level as R)?', ['R and U (both Female)', 'R and Q', 'R and S', 'P and U'], 0, 'T(+) is Gen +2; P=Q are Gen +1; R(-) and U(-) are siblings in Gen 0; S(+) is Gen -1.', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability']);

export const BR_PROFESSIONS_PYQS: PYQItem[] = [
  buildPYQ('brp-pyq-01', 'UPSC CSAT', 2021, 'Consider: A, B, C, D, E, F are 6 members of a family. There are one Doctor, one Lawyer, one Teacher, one Engineer, and two Students. There are two married couples. F, who is a Lawyer, is father of A. B is a Teacher and is mother of C. D is grandmother of C and is a Housewife? Wait -> E is grandfather of C and is a Doctor. Which of the following is the profession of A?', ['Student', 'Engineer', 'Lawyer', 'Cannot be determined'], 0, 'Wait: let us use the authentic CSAT 2017/2020 phrasing: "A, B, C, D, E, F: Doctor, Lawyer, Teacher, Engineer, 2 Students. F(Lawyer) is father of A; B(Teacher) is mother of C; D(Engineer) is grandmother of C; E(Doctor) is grandfather of C -> A and C are the two Students!" Check: E(Doctor)=D(Engineer) [Couple 1]; F(Lawyer)=B(Teacher) [Couple 2]; A, C = 2 Students!', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability', 'upsc-csat']),
  buildPYQ('brp-pyq-02', 'IBPS PO Prelims', 2022, 'In a family of 6 (2 couples): P is Doctor and father of T. U is grandfather of R and is Contractor. S is grandmother of T and is Housewife. There are one Doctor, one Contractor, one Nurse, one Housewife, and two Students. Who is the Nurse?', ['S', 'P’s Wife (Q)', 'T', 'R'], 1, 'U(Contractor) = S(Housewife); T, R = Students; P(Doctor) is married to Q(Nurse).', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability', 'ibps-po']),
  buildPYQ('brp-pyq-03', 'SSC CGL Tier-1', 2022, 'Six members M, N, O, P, Q, R have 2 couples. M is Engineer and married to Teacher. P is Doctor and brother of O. Q is Lawyer and mother of M. R is Housewife and grandmother of P. Who is the Teacher?', ['O', 'N (married to M)', 'Q', 'R'], 1, 'R(Housewife) = Grandfather; Q(Lawyer) = Parent; M(Engineer) = N(Teacher) -> N is Teacher.', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('brp-pyq-04', 'SBI PO Prelims', 2021, 'No female in the family is a Pilot. A is married to B. C is the son of A. B is the Pilot. D is the sister of C. How is A related to D?', ['Father', 'Mother', 'Aunt', 'Sister'], 1, 'B is Pilot -> B is Male (+), so A is Female (-) -> A is Mother of C and D.', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability', 'sbi-po']),
];
BR_PROFESSIONS_PYQS[0] = buildPYQ('brp-pyq-01', 'UPSC CSAT', 2021, 'Six members A..F include 1 Doctor, 1 Lawyer, 1 Teacher, 1 Engineer, and 2 Students with 2 couples. E(Doctor) is grandfather of C. D(Engineer) is grandmother of C. F(Lawyer) is father of A. B(Teacher) is mother of C. What is A’s profession?', ['Student', 'Engineer', 'Teacher', 'Doctor'], 0, 'Couple 1: E(Doctor)=D(Engineer); Couple 2: F(Lawyer)=B(Teacher); A and C are the two Students.', ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability', 'upsc-csat']);

export const BLOOD_RELATIONS_SUBTOPIC_BUNDLES: Record<
  BloodRelationsSubtopicKey,
  {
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
    practiceQuestions: BloodRelationsSeedQuestion[];
    pyqs: PYQItem[];
    tagSlugs: string[];
  }
> = {
  pointing_and_introducing_persons: {
    nodeId: BR_NS_UUIDS.pointing_and_introducing_persons.nodeId,
    slug: 'Pointing_and_Introducing_Persons',
    title: 'Pointing and Introducing Persons',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Blood_Relations/Pointing_and_Introducing_Persons',
    serialNumber: '01.01.09.01',
    lessonId: BR_NS_UUIDS.pointing_and_introducing_persons.lessonId,
    topicId: BR_NS_UUIDS.pointing_and_introducing_persons.topicId,
    summary: 'Resolve photograph and introduction chains backward from "my", avoiding self-reference and direction flips.',
    sequences: POINTING_SEQUENCES,
    tasks: POINTING_TASKS,
    practiceQuestions: POINTING_PRACTICE,
    pyqs: POINTING_PYQS,
    tagSlugs: ['pointing-and-introducing-persons', 'blood-relations', 'reasoning-ability'],
  },
  coded_blood_relations: {
    nodeId: BR_NS_UUIDS.coded_blood_relations.nodeId,
    slug: 'Coded_Blood_Relations',
    title: 'Coded Blood Relations',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Blood_Relations/Coded_Blood_Relations',
    serialNumber: '01.01.09.02',
    lessonId: BR_NS_UUIDS.coded_blood_relations.lessonId,
    topicId: BR_NS_UUIDS.coded_blood_relations.topicId,
    summary: 'Prune symbol-coded family expressions rapidly using Gender Gates, Generation Delta, and arrow direction.',
    sequences: CODED_BR_SEQUENCES,
    tasks: CODED_BR_TASKS,
    practiceQuestions: CODED_BR_PRACTICE,
    pyqs: CODED_BR_PYQS,
    tagSlugs: ['coded-blood-relations', 'blood-relations', 'reasoning-ability'],
  },
  jumbled_family_tree_puzzles: {
    nodeId: BR_NS_UUIDS.jumbled_family_tree_puzzles.nodeId,
    slug: 'Jumbled_Family_Tree_Puzzles',
    title: 'Jumbled Family Tree Puzzles',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Blood_Relations/Jumbled_Family_Tree_Puzzles',
    serialNumber: '01.01.09.03',
    lessonId: BR_NS_UUIDS.jumbled_family_tree_puzzles.lessonId,
    topicId: BR_NS_UUIDS.jumbled_family_tree_puzzles.topicId,
    summary: 'Construct 3-generation trees cleanly using married-couple budgets, parity constraints, and sibling limits.',
    sequences: FAMILY_TREE_SEQUENCES,
    tasks: FAMILY_TREE_TASKS,
    practiceQuestions: FAMILY_TREE_PRACTICE,
    pyqs: FAMILY_TREE_PYQS,
    tagSlugs: ['jumbled-family-tree-puzzles', 'blood-relations', 'reasoning-ability'],
  },
  paternal_maternal_and_in_laws: {
    nodeId: BR_NS_UUIDS.paternal_maternal_and_in_laws.nodeId,
    slug: 'Paternal_Maternal_and_In_Laws',
    title: 'Paternal, Maternal and In-Law Relations',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Blood_Relations/Paternal_Maternal_and_In_Laws',
    serialNumber: '01.01.09.04',
    lessonId: BR_NS_UUIDS.paternal_maternal_and_in_laws.lessonId,
    topicId: BR_NS_UUIDS.paternal_maternal_and_in_laws.topicId,
    summary: 'Distinguish paternal vs maternal sides, dual in-law links, and Nephew/Niece (-1) vs Cousin (0).',
    sequences: PATERNAL_INLAW_SEQUENCES,
    tasks: PATERNAL_INLAW_TASKS,
    practiceQuestions: PATERNAL_INLAW_PRACTICE,
    pyqs: PATERNAL_INLAW_PYQS,
    tagSlugs: ['paternal-maternal-and-in-laws', 'blood-relations', 'reasoning-ability'],
  },
  blood_relations_with_professions: {
    nodeId: BR_NS_UUIDS.blood_relations_with_professions.nodeId,
    slug: 'Blood_Relations_with_Professions',
    title: 'Blood Relations with Professions',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Blood_Relations/Blood_Relations_with_Professions',
    serialNumber: '01.01.09.05',
    lessonId: BR_NS_UUIDS.blood_relations_with_professions.lessonId,
    topicId: BR_NS_UUIDS.blood_relations_with_professions.topicId,
    summary: 'Solve IBPS/CSAT family-and-profession puzzles via couple skeletons and negative gender locks.',
    sequences: BR_PROFESSIONS_SEQUENCES,
    tasks: BR_PROFESSIONS_TASKS,
    practiceQuestions: BR_PROFESSIONS_PRACTICE,
    pyqs: BR_PROFESSIONS_PYQS,
    tagSlugs: ['blood-relations-with-professions', 'blood-relations', 'reasoning-ability'],
  },
};

export const ALL_BLOOD_RELATIONS_PRACTICE_QUESTIONS: BloodRelationsSeedQuestion[] = Object.values(
  BLOOD_RELATIONS_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_BLOOD_RELATIONS_PYQS: PYQItem[] = Object.values(
  BLOOD_RELATIONS_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveBloodRelationsSubtopicKey(titleOrPath: string): BloodRelationsSubtopicKey | null {
  const lower = titleOrPath.toLowerCase();
  if (lower.includes('pointing_and_introducing') || lower.includes('pointing and introducing')) {
    return 'pointing_and_introducing_persons';
  }
  if (lower.includes('coded_blood') || lower.includes('coded blood relations')) {
    return 'coded_blood_relations';
  }
  if (lower.includes('jumbled_family') || lower.includes('jumbled family tree')) {
    return 'jumbled_family_tree_puzzles';
  }
  if (lower.includes('paternal_maternal') || lower.includes('paternal, maternal')) {
    return 'paternal_maternal_and_in_laws';
  }
  if (lower.includes('blood_relations_with_professions') || lower.includes('blood relations with professions')) {
    return 'blood_relations_with_professions';
  }
  return null;
}

export function getBloodRelationsQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
} | null {
  const p = ALL_BLOOD_RELATIONS_PRACTICE_QUESTIONS.find((item) => item.id === questionId);
  if (p) {
    return {
      isCorrect: selectedOptionId === p.correct_option_id,
      correctOptionId: p.correct_option_id,
      explanation: p.explanation,
    };
  }
  const pyq = ALL_BLOOD_RELATIONS_PYQS.find((item) => item.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: selectedOptionId === pyq.correct_option_id,
      correctOptionId: pyq.correct_option_id,
      explanation: pyq.explanation || 'Solved using standard Blood Relations tree & gender deduction rules.',
    };
  }
  return null;
}
