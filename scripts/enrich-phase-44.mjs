import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_AP = 'c56ca550-6c9d-5c58-94d4-7e57107df0be';
const NODE_GP = '8c81b506-0d2c-52a8-9ad9-8afa751f0937';
const NODE_HP = '1f051c1b-6e03-58ce-a053-f1161e6069d6';
const NODE_LOG = '66616ace-9532-54a5-a95c-d93a9a4e8240';

const LESSONS = [
  {
    id: 'lesson-quant-ap',
    course_node_id: NODE_AP,
    title: 'Arithmetic Progression (AP): nth Term, Sum & Symmetric Triplets',
    slug: 'arithmetic-progression',
    summary: 'Master Tn = a + (n-1)d, Sn = n/2(first + last), term counting, and symmetric (a-d, a, a+d) setups.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ap-1',
        title: 'Core AP Formulas',
        content: 'nth term: Tn = a + (n - 1)d. Sum of n terms: Sn = (n/2)[2a + (n - 1)d] = (n/2)(First + Last). Number of terms: n = [(Last - First) / d] + 1.',
      },
      {
        id: 'sec-ap-2',
        title: 'Symmetric Selection for 3 Terms',
        content: 'When the sum of 3 AP terms is given, write them as (a - d), a, (a + d)! Adding gives 3a = Sum, locking the middle term immediately.',
      },
    ],
    methods: [
      {
        id: 'meth-ap-1',
        name: 'Two-Term Difference-to-d',
        description: 'Given Tp and Tq, common difference d = (Tq - Tp) / (q - p) in one step.',
      },
    ],
    tricks: [
      {
        id: 'trick-ap-1',
        title: 'Average × Count = Sum',
        content: 'In any AP, Sn = Middle/Average × n, where Average = (First + Last) / 2.',
      },
    ],
    examples: [
      {
        id: 'ex-ap-1',
        problem: 'Find sum of all 2-digit numbers divisible by 5.',
        solution: '10, 15, ..., 95. n = (95-10)/5 + 1 = 18. Sum = (18/2)(10 + 95) = 9 × 105 = 945.',
      },
    ],
  },
  {
    id: 'lesson-quant-gp',
    course_node_id: NODE_GP,
    title: 'Geometric Progression (GP): Finite/Infinite Sums & Rebounding Balls',
    slug: 'geometric-progression',
    summary: 'Compute Tn = ar^(n-1), finite sums, infinite GP convergence S∞ = a/(1-r), and bouncing-ball total distance.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-gp-1',
        title: 'Core GP & Infinite Sum Formulas',
        content: 'nth term: Tn = a r^(n - 1). Finite sum (r != 1): Sn = a(r^n - 1)/(r - 1). Infinite GP (|r| < 1): S∞ = a / (1 - r). Geometric Mean of a and b = sqrt(ab).',
      },
      {
        id: 'sec-gp-2',
        title: 'Bouncing Ball Total Distance Shortcut',
        content: 'Dropped from height H with rebound fraction r (< 1): Total Distance = H × (1 + r) / (1 - r) (every rebound goes UP and DOWN, while the first drop only goes DOWN).',
      },
    ],
    methods: [
      {
        id: 'meth-gp-1',
        name: 'Middle-Square GP Check',
        description: 'For three consecutive GP terms a, b, c: b^2 = a × c.',
      },
    ],
    tricks: [
      {
        id: 'trick-gp-1',
        title: 'Halving Series = 2 × First Term',
        content: 'When r = 1/2 (e.g., 12 + 6 + 3 + ...), S∞ = a / (1 - 1/2) = 2a immediately!',
      },
    ],
    examples: [
      {
        id: 'ex-gp-1',
        problem: 'Ball dropped from 60 m rebounds 2/3 each bounce. Total distance?',
        solution: 'H(1 + r)/(1 - r) = 60 × (5/3)/(1/3) = 60 × 5 = 300 m.',
      },
    ],
  },
  {
    id: 'lesson-quant-special-series',
    course_node_id: NODE_HP,
    title: 'Harmonic & Special Series: HP Reciprocals, Σn², Σn³ & AM-GM-HM',
    slug: 'harmonic-and-special-series',
    summary: 'Solve HP terms via reciprocal APs, recall Σn, Σn^2, Σn^3 formulas, and use GM^2 = AM × HM.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-hp-1',
        title: 'Harmonic Progression & AM–GM–HM',
        content: 'A sequence is in HP iff its reciprocals are in AP. For two numbers a and b: HM = 2ab / (a + b). Always: AM >= GM >= HM, and GM^2 = AM × HM!',
      },
      {
        id: 'sec-hp-2',
        title: 'Standard Power Sums',
        content: 'Σn = n(n+1)/2.  Σn^2 = n(n+1)(2n+1)/6.  Σn^3 = [n(n+1)/2]^2.  Sum of first n odd numbers = n^2.',
      },
    ],
    methods: [
      {
        id: 'meth-hp-1',
        name: 'Flip-to-AP Solver',
        description: 'Invert given HP terms to form an AP, find the target AP term, then invert back once at the end.',
      },
    ],
    tricks: [
      {
        id: 'trick-hp-1',
        title: 'First n Odd Numbers = n^2',
        content: '1 + 3 + 5 + ... (n terms) is ALWAYS n^2 — no AP formula needed!',
      },
    ],
    examples: [
      {
        id: 'ex-hp-1',
        problem: 'If AM = 25 and GM = 20 for two positive numbers, find HM.',
        solution: 'GM^2 = AM × HM => 400 = 25 × HM => HM = 16.',
      },
    ],
  },
  {
    id: 'lesson-quant-logarithms',
    course_node_id: NODE_LOG,
    title: 'Logarithms & Exponential Identities: Laws, Base Change & Nested Logs',
    slug: 'logarithms-and-exponents',
    summary: 'Apply product/quotient/power log rules, change-of-base cancellation, and peel nested log equations from outside in.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-log-1',
        title: 'Core Logarithm Laws',
        content: 'log_b(x) = y <=> b^y = x.  log(AB) = logA + logB;  log(A/B) = logA - logB;  log(A^k) = k logA;  log_b(b) = 1;  log_b(1) = 0.',
      },
      {
        id: 'sec-log-2',
        title: 'Change of Base & Power-Base Rule',
        content: 'log_a(b) = log(b) / log(a) = 1 / log_b(a).  Also, log_(a^m)(b^n) = (n / m) log_a(b).',
      },
    ],
    methods: [
      {
        id: 'meth-log-1',
        name: 'Outside-In Exponential Unwrapping',
        description: 'For nested equations like log_2(log_3(x)) = 1, exponentiate the outer base first (log_3(x) = 2^1 = 2), then repeat (x = 3^2 = 9).',
      },
    ],
    tricks: [
      {
        id: 'trick-log-1',
        title: 'Cyclic Base-Change Product = 1',
        content: 'log_a(b) × log_b(c) × log_c(a) = 1 by cancelling numerators and denominators.',
      },
    ],
    examples: [
      {
        id: 'ex-log-1',
        problem: 'Evaluate log_4(8).',
        solution: 'log_(2^2)(2^3) = (3/2) log_2(2) = 3/2 = 1.5.',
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

const TAG_AP = { id: 'tag-ap', name: 'Arithmetic Progression (AP)', slug: 'arithmetic-progression' };
const TAG_GP = { id: 'tag-gp', name: 'Geometric Progression (GP)', slug: 'geometric-progression' };
const TAG_HP = { id: 'tag-special-series', name: 'Harmonic & Special Series', slug: 'harmonic-and-special-series' };
const TAG_LOG = { id: 'tag-logarithms', name: 'Logarithms & Exponential Identities', slug: 'logarithms-and-exponents' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Arithmetic Progression (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph44-ap-1',
    topic_id: NODE_AP,
    question_text: 'Find the 15th term of the AP: 3, 7, 11, 15, ...',
    options: ['55', '59', '63', '67'],
    correctIndex: 1,
    explanation: 'a = 3, d = 4. T₁₅ = 3 + 14 × 4 = 3 + 56 = 59.',
    difficulty: 'easy',
    tags: [TAG_AP],
  }),
  makeQuestion({
    id: 'ph44-ap-2',
    topic_id: NODE_AP,
    question_text: 'Find the sum of the first 20 terms of the AP: 5, 8, 11, 14, ...',
    options: ['630', '650', '670', '690'],
    correctIndex: 2,
    explanation: 'S₂₀ = (20/2)[2(5) + 19(3)] = 10 × (10 + 57) = 670.',
    difficulty: 'easy',
    tags: [TAG_AP],
  }),
  makeQuestion({
    id: 'ph44-ap-3',
    topic_id: NODE_AP,
    question_text: 'How many terms are in the AP: 7, 13, 19, ..., 205?',
    options: ['32', '33', '34', '35'],
    correctIndex: 2,
    explanation: 'n = [(205 - 7) / 6] + 1 = (198 / 6) + 1 = 33 + 1 = 34.',
    difficulty: 'easy',
    tags: [TAG_AP],
  }),
  makeQuestion({
    id: 'ph44-ap-4',
    topic_id: NODE_AP,
    question_text: 'The sum of 3 consecutive terms in an AP is 27 and their product is 504. Find the largest of the three terms.',
    options: ['11', '12', '14', '15'],
    correctIndex: 2,
    explanation: 'Middle term a = 27 / 3 = 9. 9(9 - d)(9 + d) = 504 => 81 - d² = 56 => d = 5. Terms: 4, 9, 14 => largest = 14.',
    difficulty: 'medium',
    tags: [TAG_AP],
  }),
  makeQuestion({
    id: 'ph44-ap-pyq-1',
    topic_id: NODE_AP,
    question_text: 'Find the sum of all two-digit numbers divisible by 5.',
    options: ['900', '945', '950', '990'],
    correctIndex: 1,
    explanation: 'AP: 10, 15, ..., 95. Count n = (95 - 10)/5 + 1 = 18. Sum = (18/2)(10 + 95) = 9 × 105 = 945.',
    difficulty: 'easy',
    tags: [TAG_AP, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph44-ap-pyq-2',
    topic_id: NODE_AP,
    question_text: 'If the 4th term of an AP is 14 and the 10th term is 32, find the first term.',
    options: ['2', '3', '5', '8'],
    correctIndex: 2,
    explanation: '6d = 32 - 14 = 18 => d = 3. First term a = 14 - 3(3) = 5.',
    difficulty: 'easy',
    tags: [TAG_AP, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Geometric Progression (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph44-gp-1',
    topic_id: NODE_GP,
    question_text: 'Find the 6th term of the GP: 3, 6, 12, 24, ...',
    options: ['48', '72', '96', '192'],
    correctIndex: 2,
    explanation: 'a = 3, r = 2. T₆ = 3 × 2⁵ = 3 × 32 = 96.',
    difficulty: 'easy',
    tags: [TAG_GP],
  }),
  makeQuestion({
    id: 'ph44-gp-2',
    topic_id: NODE_GP,
    question_text: 'Find the sum of the infinite GP: 12 + 6 + 3 + 3/2 + ... ∞.',
    options: ['18', '20', '24', '36'],
    correctIndex: 2,
    explanation: 'S∞ = a / (1 - r) = 12 / (1 - 1/2) = 24.',
    difficulty: 'easy',
    tags: [TAG_GP],
  }),
  makeQuestion({
    id: 'ph44-gp-3',
    topic_id: NODE_GP,
    question_text: 'Find the sum of the first 5 terms of the GP: 2, 6, 18, 54, ...',
    options: ['162', '242', '244', '484'],
    correctIndex: 1,
    explanation: 'S₅ = 2 × (3⁵ - 1) / (3 - 1) = 2 × (243 - 1) / 2 = 242.',
    difficulty: 'easy',
    tags: [TAG_GP],
  }),
  makeQuestion({
    id: 'ph44-gp-4',
    topic_id: NODE_GP,
    question_text: 'If x, 6, and 12 are three consecutive terms of a GP, find x.',
    options: ['2', '3', '4', '9'],
    correctIndex: 1,
    explanation: '6² = 12x => 36 = 12x => x = 3.',
    difficulty: 'easy',
    tags: [TAG_GP],
  }),
  makeQuestion({
    id: 'ph44-gp-pyq-1',
    topic_id: NODE_GP,
    question_text: 'A ball is dropped from a height of 60 m and rebounds to 2/3 of its previous height on each bounce. Find the total vertical distance travelled before coming to rest.',
    options: ['180 m', '240 m', '300 m', '360 m'],
    correctIndex: 2,
    explanation: 'Total distance = H × (1 + r)/(1 - r) = 60 × (5/3)/(1/3) = 60 × 5 = 300 m.',
    difficulty: 'medium',
    tags: [TAG_GP, TAG_PYQ],
    source: 'CAT Practice Archive',
  }),
  makeQuestion({
    id: 'ph44-gp-pyq-2',
    topic_id: NODE_GP,
    question_text: 'Find the geometric mean of 4 and 16.',
    options: ['6', '8', '10', '12'],
    correctIndex: 1,
    explanation: 'GM = sqrt(4 × 16) = sqrt(64) = 8.',
    difficulty: 'easy',
    tags: [TAG_GP, TAG_PYQ],
    source: 'Placement Practice Archive',
  }),

  // Harmonic & Special Series (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph44-hp-1',
    topic_id: NODE_HP,
    question_text: 'Find the harmonic mean (HM) of 6 and 12.',
    options: ['7', '8', '9', '10'],
    correctIndex: 1,
    explanation: 'HM = (2 × 6 × 12) / (6 + 12) = 144 / 18 = 8.',
    difficulty: 'easy',
    tags: [TAG_HP],
  }),
  makeQuestion({
    id: 'ph44-hp-2',
    topic_id: NODE_HP,
    question_text: 'Find the sum of squares of the first 10 natural numbers: 1² + 2² + 3² + ... + 10².',
    options: ['330', '365', '385', '420'],
    correctIndex: 2,
    explanation: 'Σn² = 10 × 11 × 21 / 6 = 5 × 11 × 7 = 385.',
    difficulty: 'easy',
    tags: [TAG_HP],
  }),
  makeQuestion({
    id: 'ph44-hp-3',
    topic_id: NODE_HP,
    question_text: 'Find the sum of cubes of the first 6 natural numbers: 1³ + 2³ + 3³ + 4³ + 5³ + 6³.',
    options: ['225', '361', '441', '529'],
    correctIndex: 2,
    explanation: 'Σn³ = [6 × 7 / 2]² = 21² = 441.',
    difficulty: 'easy',
    tags: [TAG_HP],
  }),
  makeQuestion({
    id: 'ph44-hp-4',
    topic_id: NODE_HP,
    question_text: 'If the 3rd term of a Harmonic Progression (HP) is 1/7 and the 7th term is 1/15, find the 10th term of the HP.',
    options: ['1/19', '1/21', '1/23', '1/25'],
    correctIndex: 1,
    explanation: 'Corresponding AP has T₃ = 7 and T₇ = 15 => 4d = 8 => d = 2. T₁₀(AP) = 15 + 3(2) = 21 => T₁₀(HP) = 1/21.',
    difficulty: 'medium',
    tags: [TAG_HP],
  }),
  makeQuestion({
    id: 'ph44-hp-pyq-1',
    topic_id: NODE_HP,
    question_text: 'If the Arithmetic Mean (AM) of two positive numbers is 25 and their Geometric Mean (GM) is 20, find their Harmonic Mean (HM).',
    options: ['15', '16', '18', '22.5'],
    correctIndex: 1,
    explanation: 'GM² = AM × HM => 400 = 25 × HM => HM = 16.',
    difficulty: 'easy',
    tags: [TAG_HP, TAG_PYQ],
    source: 'Placement Practice Archive',
  }),
  makeQuestion({
    id: 'ph44-hp-pyq-2',
    topic_id: NODE_HP,
    question_text: 'Find the sum of the first 15 odd natural numbers: 1 + 3 + 5 + ... + 29.',
    options: ['210', '225', '240', '255'],
    correctIndex: 1,
    explanation: 'Sum of first n odd natural numbers = n² = 15² = 225.',
    difficulty: 'easy',
    tags: [TAG_HP, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),

  // Logarithms & Exponential Identities (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph44-log-1',
    topic_id: NODE_LOG,
    question_text: 'Evaluate: log₂(32) + log₃(27).',
    options: ['6', '7', '8', '9'],
    correctIndex: 2,
    explanation: 'log₂(2⁵) + log₃(3³) = 5 + 3 = 8.',
    difficulty: 'easy',
    tags: [TAG_LOG],
  }),
  makeQuestion({
    id: 'ph44-log-2',
    topic_id: NODE_LOG,
    question_text: 'If log₁₀(x) = 3, find the value of x.',
    options: ['30', '100', '300', '1,000'],
    correctIndex: 3,
    explanation: 'log₁₀(x) = 3 => x = 10³ = 1,000.',
    difficulty: 'easy',
    tags: [TAG_LOG],
  }),
  makeQuestion({
    id: 'ph44-log-3',
    topic_id: NODE_LOG,
    question_text: 'Simplify: log₅(125) − log₅(25) + log₅(5).',
    options: ['1', '2', '3', '5'],
    correctIndex: 1,
    explanation: '3 - 2 + 1 = 2 (or log₅(125 × 5 / 25) = log₅(25) = 2).',
    difficulty: 'easy',
    tags: [TAG_LOG],
  }),
  makeQuestion({
    id: 'ph44-log-4',
    topic_id: NODE_LOG,
    question_text: 'Evaluate: log₄(8).',
    options: ['1.25', '1.5', '2', '2.5'],
    correctIndex: 1,
    explanation: 'log_(2²)(2³) = (3/2) log₂(2) = 1.5.',
    difficulty: 'easy',
    tags: [TAG_LOG],
  }),
  makeQuestion({
    id: 'ph44-log-pyq-1',
    topic_id: NODE_LOG,
    question_text: 'If log₂(log₃(x)) = 1, find the value of x.',
    options: ['6', '8', '9', '27'],
    correctIndex: 2,
    explanation: 'log₃(x) = 2¹ = 2 => x = 3² = 9.',
    difficulty: 'medium',
    tags: [TAG_LOG, TAG_PYQ],
    source: 'CAT Practice Archive',
  }),
  makeQuestion({
    id: 'ph44-log-pyq-2',
    topic_id: NODE_LOG,
    question_text: 'Find the value of logₐ(b) × log_b(c) × log_c(a) (for positive a, b, c ≠ 1).',
    options: ['0', '1', 'abc', 'a + b + c'],
    correctIndex: 1,
    explanation: 'By change of base: (ln b / ln a) × (ln c / ln b) × (ln a / ln c) = 1.',
    difficulty: 'easy',
    tags: [TAG_LOG, TAG_PYQ],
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

console.log(`Phase 44 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
