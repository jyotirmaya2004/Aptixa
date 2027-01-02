import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_PAT = '13f7257c-4b3a-5240-846e-747eb45cd8ed';
const NODE_CAUS = '47b82afe-92c6-5bdd-8afc-932ad4a67ae1';
const NODE_SEQ = '5d74e993-0aee-5994-9ef8-e734e1bc34be';

const LESSONS = [
  {
    id: 'lesson-reason-pattern-generalization',
    course_node_id: NODE_PAT,
    title: 'Pattern Generalization & Rule Induction: Differences, Powers & Digit Patterns',
    slug: 'pattern-generalization',
    summary: 'Induce general algebraic rules from concrete number instances, spot n(n+1) / 2^n±1 patterns, and generalize digit-pyramid identities.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-patg-1',
        title: 'From Examples to General Rules',
        content: 'Inductive reasoning inspects 3–4 concrete cases to infer a general law: e.g., 1+3+...+(2n-1) = n^2, or n(n+1) = 2, 6, 12, 20, 30, 42.',
      },
      {
        id: 'sec-patg-2',
        title: 'Second-Order Differences & Doubling Shifts',
        content: 'When first differences grow linearly (+4, +6, +8, +10), the rule is quadratic! When numbers roughly double each step (3, 7, 15, 31, 63), check 2×prev + k.',
      },
    ],
    methods: [
      {
        id: 'meth-patg-1',
        name: 'Difference-Table Escalation',
        description: 'Write Δ1 between consecutive terms; if not constant, write Δ2. Constant Δ2 locks the next Δ1 immediately.',
      },
    ],
    tricks: [
      {
        id: 'trick-patg-1',
        title: '6k ± 1 Prime Remainder Rule',
        content: 'Every prime > 3 is 1 or 5 mod 6 (since 6k, 6k+2, 6k+4 are even and 6k+3 is divisible by 3).',
      },
    ],
    examples: [
      {
        id: 'ex-patg-1',
        problem: 'Next term in 2, 6, 12, 20, 30, ?',
        solution: 'Differences: +4, +6, +8, +10 => next +12 => 30 + 12 = 42.',
      },
    ],
  },
  {
    id: 'lesson-reason-causal-induction',
    course_node_id: NODE_CAUS,
    title: 'Causal Induction & Mill\'s Methods: Agreement, Difference & Fallacies',
    slug: 'hypothesis-testing-and-analogies',
    summary: 'Distinguish Mill\'s Methods (Agreement, Difference, Concomitant Variation) and spot correlation-vs-causation & post hoc fallacies.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-caus-1',
        title: 'Mill\'s Three Primary Causal Methods',
        content: '1) Method of Agreement: multiple cases share ONLY ONE common factor where the effect occurs. 2) Method of Difference: two otherwise identical cases differ in ONLY ONE factor (like drug vs placebo!). 3) Concomitant Variation: cause and effect rise/fall together in degree.',
      },
      {
        id: 'sec-caus-2',
        title: 'Causal Fallacies to Reject',
        content: 'Post hoc ergo propter hoc: assuming "A happened before B, so A caused B". Spurious Correlation: A and B move together because of a hidden confounding variable C (e.g., summer heat driving both ice-cream sales and swimming).',
      },
    ],
    methods: [
      {
        id: 'meth-caus-1',
        name: 'Factor-Elimination Grid',
        description: 'List factors per case: cross out any factor absent when the effect occurs (Agreement) or present in both effect/non-effect cases (Difference).',
      },
    ],
    tricks: [
      {
        id: 'trick-caus-1',
        title: 'Control-Group = Method of Difference',
        content: 'Any randomized A/B test or placebo trial with 1 changed variable is Mill\'s Method of Difference.',
      },
    ],
    examples: [
      {
        id: 'ex-caus-1',
        problem: 'Student A (Pasta, Salad, Juice), B (Burger, Salad, Tea), C (Rice, Salad, Water) all fell sick. Cause?',
        solution: 'By Method of Agreement, Salad is the only factor present in all 3 cases.',
      },
    ],
  },
  {
    id: 'lesson-reason-sequential-symbolic',
    course_node_id: NODE_SEQ,
    title: 'Sequential & Symbolic Rule Induction: Alphanumeric & Rotation Rules',
    slug: 'sequential-rule-induction',
    summary: 'Decompose alphanumeric terms into independent letter and number streams, and track cyclic symbol rotations cleanly.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-seqr-1',
        title: 'Multi-Stream Alphanumeric Splitting',
        content: 'In sequences like Z1A, X2D, V6G, T21J, NEVER solve everything at once — track 1st letters, 2nd numbers, and 3rd letters as 3 separate sequences!',
      },
      {
        id: 'sec-seqr-2',
        title: 'Cyclic Shifts & Custom Operators',
        content: 'For symbol/digit rotations (e.g., 1234 -> 4123 -> 3412), check whether the last element moves to the front (right-rotation) or front moves to back (left-rotation).',
      },
    ],
    methods: [
      {
        id: 'meth-seqr-1',
        name: 'A=1..Z=26 Positional Mapping',
        description: 'Convert letters to numbers (EJOTY: 5, 10, 15, 20, 25) to spot constant ±k shifts immediately.',
      },
    ],
    tricks: [
      {
        id: 'trick-seqr-1',
        title: 'Period-N Return on Rotations',
        content: 'Rotating a 4-item string right by 1 returns it to the original string on Step 4!',
      },
    ],
    examples: [
      {
        id: 'ex-seqr-1',
        problem: 'Next in B2E, D5H, F12K, H27N, ?',
        solution: '1st: +2 => J. 3rd: +3 => Q. Number: ×2+1, ×2+2, ×2+3, ×2+4 => 27×2+4 = 58 => J58Q.',
      },
    ],
  },
];

function makeQuestion({
  id,
  topic_id,
  question_text,
  options,
  correctIndex,
  explanation,
  difficulty = 'medium',
  tags = [],
  source = 'Aptixa Practice',
}) {
  const optObjs = options.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    question_id: id,
    option_text: text,
    option_order: idx + 1,
  }));
  return {
    id,
    topic_id,
    question_text,
    question_type: 'single_choice',
    difficulty,
    marks: 1,
    negative_marks: 0.25,
    language: 'en',
    status: 'published',
    image_url: null,
    passage_context: null,
    created_at: NOW,
    updated_at: NOW,
    options: optObjs,
    correct_answers: [optObjs[correctIndex].id],
    explanation: {
      id: `${id}-exp`,
      question_id: id,
      explanation,
      solution: explanation,
    },
    tags,
    source,
    reviews: [],
  };
}

const TAG_PAT = { id: 'tag-pattern-gen', name: 'Pattern Generalization & Rule Induction', slug: 'pattern-generalization' };
const TAG_CAUS = { id: 'tag-causal-ind', name: "Causal Induction & Mill's Methods", slug: 'hypothesis-testing-and-analogies' };
const TAG_SEQ = { id: 'tag-seq-ind', name: 'Sequential & Symbolic Rule Induction', slug: 'sequential-rule-induction' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Pattern Generalization (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph50-pat-1',
    topic_id: NODE_PAT,
    question_text: 'Observe: 1 = 1², 1 + 3 = 2², 1 + 3 + 5 = 3², 1 + 3 + 5 + 7 = 4². Using this pattern, find the sum of the first 12 odd numbers (1 + 3 + ... + 23).',
    options: ['121', '132', '144', '169'],
    correctIndex: 2,
    explanation: 'The sum of the first n odd numbers equals n². For n = 12, 12² = 144.',
    difficulty: 'easy',
    tags: [TAG_PAT],
  }),
  makeQuestion({
    id: 'ph50-pat-2',
    topic_id: NODE_PAT,
    question_text: 'Find the next number in the sequence: 2, 6, 12, 20, 30, ?',
    options: ['36', '40', '42', '48'],
    correctIndex: 2,
    explanation: 'Terms follow n(n + 1): 1×2, 2×3, 3×4, 4×5, 5×6, so the next is 6×7 = 42.',
    difficulty: 'easy',
    tags: [TAG_PAT],
  }),
  makeQuestion({
    id: 'ph50-pat-3',
    topic_id: NODE_PAT,
    question_text: 'Every prime number greater than 3 leaves which possible remainders when divided by 6?',
    options: ['1 or 3', '1 or 5', '2 or 4', '3 or 5'],
    correctIndex: 1,
    explanation: 'Multiples of 6 ± 0, 2, 3, 4 are divisible by 2 or 3, so every prime > 3 is of the form 6k + 1 or 6k + 5 (remainder 1 or 5).',
    difficulty: 'medium',
    tags: [TAG_PAT],
  }),
  makeQuestion({
    id: 'ph50-pat-4',
    topic_id: NODE_PAT,
    question_text: 'Observe: 9 × 9 + 7 = 88; 98 × 9 + 6 = 888; 987 × 9 + 5 = 8888. What is 9876 × 9 + 4?',
    options: ['8888', '88888', '888888', '99998'],
    correctIndex: 1,
    explanation: 'Each step appends one more 8 to the result, giving 88888.',
    difficulty: 'easy',
    tags: [TAG_PAT],
  }),
  makeQuestion({
    id: 'ph50-pat-pyq-1',
    topic_id: NODE_PAT,
    question_text: 'A sequence is defined by a₁ = 2, a₂ = 5, and aₙ = aₙ₋₁ + aₙ₋₂ for n ≥ 3. Find a₆.',
    options: ['26', '29', '31', '34'],
    correctIndex: 2,
    explanation: 'a₃ = 2 + 5 = 7; a₄ = 5 + 7 = 12; a₅ = 7 + 12 = 19; a₆ = 12 + 19 = 31.',
    difficulty: 'easy',
    tags: [TAG_PAT, TAG_PYQ],
    source: 'CAT / Placement Archive',
  }),
  makeQuestion({
    id: 'ph50-pat-pyq-2',
    topic_id: NODE_PAT,
    question_text: 'Which number replaces the question mark: 3, 7, 15, 31, 63, ?',
    options: ['95', '125', '127', '129'],
    correctIndex: 2,
    explanation: 'Each term is (2 × previous) + 1: 63 × 2 + 1 = 127.',
    difficulty: 'easy',
    tags: [TAG_PAT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),

  // Causal Induction & Mill's Methods (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph50-caus-1',
    topic_id: NODE_CAUS,
    question_text: 'Three hostel students fell sick after dinner: A ate (Pasta, Salad, Juice), B ate (Burger, Salad, Tea), and C ate (Rice, Salad, Water). By Mill\'s Method of Agreement, which item is the most likely cause?',
    options: ['Pasta', 'Burger', 'Salad', 'Juice'],
    correctIndex: 2,
    explanation: 'Salad is the ONLY common factor present across all three cases where the illness occurred.',
    difficulty: 'easy',
    tags: [TAG_CAUS],
  }),
  makeQuestion({
    id: 'ph50-caus-2',
    topic_id: NODE_CAUS,
    question_text: 'Two identical servers run the exact same code and load, except Server X has caching enabled (fast) while Server Y has caching disabled (slow). Which of Mill\'s Methods identifies caching as the cause?',
    options: ['Method of Agreement', 'Method of Difference', 'Method of Residues', 'Method of Concomitant Variation'],
    correctIndex: 1,
    explanation: 'Method of Difference compares two situations identical in all respects except one factor, where the effect occurs in only one.',
    difficulty: 'easy',
    tags: [TAG_CAUS],
  }),
  makeQuestion({
    id: 'ph50-caus-3',
    topic_id: NODE_CAUS,
    question_text: 'As daily study hours increase from 1 to 2 to 3 to 4, test scores rise steadily from 55 to 68 to 79 to 91. Which of Mill\'s Methods is illustrated here?',
    options: ['Method of Agreement', 'Method of Difference', 'Method of Residues', 'Method of Concomitant Variation'],
    correctIndex: 3,
    explanation: 'Method of Concomitant Variation applies when a phenomenon varies in degree whenever another phenomenon varies in degree.',
    difficulty: 'easy',
    tags: [TAG_CAUS],
  }),
  makeQuestion({
    id: 'ph50-caus-4',
    topic_id: NODE_CAUS,
    question_text: 'A researcher observes that ice-cream sales and drowning incidents rise together and concludes ice cream causes drowning. What reasoning error is this?',
    options: ['Circular reasoning', 'Ignoring a common confounding cause', 'False dichotomy', 'Strawman fallacy'],
    correctIndex: 1,
    explanation: 'Both variables are driven by a third confounding factor (hot summer weather), not by each other.',
    difficulty: 'easy',
    tags: [TAG_CAUS],
  }),
  makeQuestion({
    id: 'ph50-caus-pyq-1',
    topic_id: NODE_CAUS,
    question_text: '"Every time my alarm rings at 6 AM, the sun rises soon after. Therefore, my alarm causes the sunrise." Which logical fallacy is this?',
    options: ['Ad hominem', 'Post hoc ergo propter hoc', 'Slippery slope', 'Appeal to authority'],
    correctIndex: 1,
    explanation: 'Post hoc ergo propter hoc assumes that because B followed A in time, A must have caused B.',
    difficulty: 'easy',
    tags: [TAG_CAUS, TAG_PYQ],
    source: 'Placement Critical Reasoning Archive',
  }),
  makeQuestion({
    id: 'ph50-caus-pyq-2',
    topic_id: NODE_CAUS,
    question_text: 'In a clinical trial, Group 1 receives an active drug with a standard diet and recovers; Group 2 receives a placebo with the same standard diet and does not recover. This design directly uses:',
    options: ['Method of Agreement', 'Method of Difference', 'Method of Residues', 'Method of Analogy'],
    correctIndex: 1,
    explanation: 'Controlled A/B experiments hold everything identical except the treatment, which is Mill\'s Method of Difference.',
    difficulty: 'easy',
    tags: [TAG_CAUS, TAG_PYQ],
    source: 'Placement Critical Reasoning Archive',
  }),

  // Sequential & Symbolic Rule Induction (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph50-seq-1',
    topic_id: NODE_SEQ,
    question_text: 'Find the next term in the sequence: AB, DEF, HIJK, MNOPQ, ?',
    options: ['RSTUVW', 'STUVWX', 'STUVWY', 'TUVWXY'],
    correctIndex: 1,
    explanation: 'Lengths increase (2, 3, 4, 5 -> 6) and 1 letter is skipped between blocks (C, G, L -> skip R). Starting at S with 6 letters gives STUVWX.',
    difficulty: 'medium',
    tags: [TAG_SEQ],
  }),
  makeQuestion({
    id: 'ph50-seq-2',
    topic_id: NODE_SEQ,
    question_text: 'Find the missing term: Z1A, X2D, V6G, T21J, ?',
    options: ['R68M', 'R84M', 'R88M', 'S88M'],
    correctIndex: 2,
    explanation: '1st letters (-2): Z, X, V, T -> R. 3rd letters (+3): A, D, G, J -> M. Numbers: 1×1+1=2, 2×2+2=6, 6×3+3=21, 21×4+4=88 => R88M.',
    difficulty: 'hard',
    tags: [TAG_SEQ],
  }),
  makeQuestion({
    id: 'ph50-seq-3',
    topic_id: NODE_SEQ,
    question_text: 'If 3 * 4 = 14, 5 * 6 = 22, and 7 * 8 = 30, find 9 * 10.',
    options: ['34', '36', '38', '40'],
    correctIndex: 2,
    explanation: 'Rule is 2 × (a + b): 2(9 + 10) = 2 × 19 = 38.',
    difficulty: 'easy',
    tags: [TAG_SEQ],
  }),
  makeQuestion({
    id: 'ph50-seq-4',
    topic_id: NODE_SEQ,
    question_text: 'Find the next symbol group in the cyclic sequence: ○△□, △□○, □○△, ?',
    options: ['○△□', '△○□', '□△○', '○□△'],
    correctIndex: 0,
    explanation: 'Each step rotates the symbols left by 1 position; a 3rd rotation restores ○△□.',
    difficulty: 'easy',
    tags: [TAG_SEQ],
  }),
  makeQuestion({
    id: 'ph50-seq-pyq-1',
    topic_id: NODE_SEQ,
    question_text: 'Find the next term in: B2E, D5H, F12K, H27N, ?',
    options: ['J54Q', 'J58Q', 'I58Q', 'J58P'],
    correctIndex: 1,
    explanation: '1st (+2): J. 3rd (+3): Q. Numbers: 2×2+1=5, 5×2+2=12, 12×2+3=27, 27×2+4=58 => J58Q.',
    difficulty: 'medium',
    tags: [TAG_SEQ, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph50-seq-pyq-2',
    topic_id: NODE_SEQ,
    question_text: 'In a step-by-step transformation, 1234 becomes Step 1: 4123, Step 2: 3412, Step 3: 2341. What is Step 4?',
    options: ['1234', '1324', '4321', '2134'],
    correctIndex: 0,
    explanation: 'Each step moves the last digit to the front (right-rotation by 1). Step 4 moves 1 to the front -> 1234.',
    difficulty: 'easy',
    tags: [TAG_SEQ, TAG_PYQ],
    source: 'Placement Practice Archive',
  }),
];

const lms = JSON.parse(fs.readFileSync(LMS_PATH, 'utf8'));
const existingLessonIds = new Set((lms.lessons || []).map((l) => l.id));
let addedLessons = 0;
for (const lesson of LESSONS) {
  if (!existingLessonIds.has(lesson.id)) {
    lms.lessons.push(lesson);
    addedLessons++;
  }
}
fs.writeFileSync(LMS_PATH, JSON.stringify(lms, null, 2) + '\n', 'utf8');

const qb = JSON.parse(fs.readFileSync(QB_PATH, 'utf8'));
const list = Array.isArray(qb) ? qb : qb.questions;
const existingIds = new Set(list.map((q) => q.id));
let addedQ = 0;
for (const q of NEW_QUESTIONS) {
  if (!existingIds.has(q.id)) {
    list.push(q);
    addedQ++;
  }
}
fs.writeFileSync(QB_PATH, JSON.stringify(qb, null, 2) + '\n', 'utf8');

console.log(`Phase 50 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
