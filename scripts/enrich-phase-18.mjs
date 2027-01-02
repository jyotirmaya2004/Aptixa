import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_NAT = '271f157d-4a19-5841-943a-0692e01d5d9c';
const NODE_WHOLE = 'a979af81-e1be-5a82-81c9-55763d2829e5';
const NODE_INT = 'f173707b-3256-5cb7-9e91-e35b1309716e';
const NODE_RAT = 'a603570b-5228-54ce-a4c9-5c8b1da364b6';

const LESSONS = [
  {
    id: 'lesson-quant-natural-numbers',
    course_node_id: NODE_NAT,
    title: 'Natural Numbers: Counting Sums & Series Identities',
    slug: 'natural-numbers',
    summary: 'Master natural number properties and rapid sum formulas for consecutive integers, squares, and cubes.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-nat-1',
        title: 'Definition & Core Sum Formulas',
        content: 'Natural numbers N = {1, 2, 3, ...} start at 1 (0 is NOT natural). Key sums: Sum of first n natural numbers = n(n + 1)/2; Sum of first n squares = n(n + 1)(2n + 1)/6; Sum of first n cubes = [n(n + 1)/2]^2.',
      },
      {
        id: 'sec-nat-2',
        title: 'Odd & Even Natural Number Sums',
        content: 'Sum of first n odd natural numbers = n^2. Sum of first n even natural numbers = n(n + 1).',
      },
    ],
    methods: [
      {
        id: 'meth-nat-1',
        name: 'Average × Count Shortcut',
        description: 'For any evenly spaced consecutive natural numbers from a to b: Sum = [(a + b) / 2] × (b - a + 1).',
      },
    ],
    tricks: [
      {
        id: 'trick-nat-1',
        title: 'Cube Sum = Square of Linear Sum',
        content: 'If 1 + 2 + ... + n = S, then 1^3 + 2^3 + ... + n^3 = S^2!',
      },
    ],
    examples: [
      {
        id: 'ex-nat-1',
        problem: 'Find the sum of all natural numbers from 21 to 40.',
        solution: 'Count = 40 - 21 + 1 = 20. Sum = [(21 + 40)/2] × 20 = 61 × 10 = 610.',
      },
    ],
  },
  {
    id: 'lesson-quant-whole-numbers',
    course_node_id: NODE_WHOLE,
    title: 'Whole Numbers: Zero Properties & Closure Laws',
    slug: 'whole-numbers',
    summary: 'Understand whole numbers (0, 1, 2, ...), additive/multiplicative identities, and zero division traps.',
    duration_minutes: 10,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-whl-1',
        title: 'Whole Numbers & Zero Rules',
        content: 'Whole numbers W = {0, 1, 2, 3, ...} = Natural numbers + 0. Every natural number is a whole number, but 0 is a whole number that is NOT natural. Closure: W is closed under + and ×, NOT under - or ÷.',
      },
      {
        id: 'sec-whl-2',
        title: 'Division by Zero vs Zero Divided by N',
        content: '0 ÷ n = 0 (for n ≠ 0), whereas n ÷ 0 is UNDEFINED. 0 is the additive identity (a + 0 = a), and 1 is the multiplicative identity (a × 1 = a).',
      },
    ],
    methods: [
      {
        id: 'meth-whl-1',
        name: 'Predecessor-Successor Check',
        description: 'Every natural number except 1 has a natural predecessor; 0 has NO whole-number predecessor.',
      },
    ],
    tricks: [
      {
        id: 'trick-whl-1',
        title: 'First k Whole Numbers Trap',
        content: 'The "first 10 whole numbers" are 0 to 9 (NOT 1 to 10)! Their sum is 0 + 1 + ... + 9 = 45.',
      },
    ],
    examples: [
      {
        id: 'ex-whl-1',
        problem: 'Find the product of the first 50 whole numbers.',
        solution: 'Since 0 is the first whole number, 0 × 1 × 2 × ... × 49 = 0.',
      },
    ],
  },
  {
    id: 'lesson-quant-integers',
    course_node_id: NODE_INT,
    title: 'Integers: Sign Rules, Number Line & Absolute Value',
    slug: 'integers',
    summary: 'Master signed integer arithmetic, absolute value |x|, and consecutive-integer parity properties.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-int-1',
        title: 'Sign Rules & Zero Parity',
        content: 'Integers Z = {..., -2, -1, 0, 1, 2, ...}. Note: 0 is an EVEN integer and is neither positive nor negative. On the number line, -5 < -2 (a larger magnitude negative number is smaller).',
      },
      {
        id: 'sec-int-2',
        title: 'Absolute Value & Product Parity',
        content: '|x| >= 0 always (distance from 0). Product of two same-sign integers is positive; opposite signs is negative. Product of k consecutive integers is always divisible by k!.',
      },
    ],
    methods: [
      {
        id: 'meth-int-1',
        name: 'Consecutive Integer Mean',
        description: 'If the sum of an odd number of consecutive integers is S, the middle integer is simply S / count.',
      },
    ],
    tricks: [
      {
        id: 'trick-int-1',
        title: 'Count of Negatives Determines Sign',
        content: 'In a product of non-zero integers, an EVEN count of negative factors gives (+); an ODD count gives (-).',
      },
    ],
    examples: [
      {
        id: 'ex-int-1',
        problem: 'If the sum of 5 consecutive integers is -15, what is the smallest integer?',
        solution: 'Middle (3rd) integer = -15 / 5 = -3. Integers: -5, -4, -3, -2, -1. Smallest = -5.',
      },
    ],
  },
  {
    id: 'lesson-quant-rational-numbers',
    course_node_id: NODE_RAT,
    title: 'Rational Numbers: Fractions, Recurring Decimals & p/q Form',
    slug: 'rational-numbers',
    summary: 'Convert terminating and repeating decimals into p/q fractions instantly and compare rational numbers via cross-multiplication.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-rat-1',
        title: 'Terminating vs Recurring Decimals',
        content: 'A reduced fraction p/q terminates ONLY if the denominator q has prime factors solely of 2 and/or 5 (e.g., 3/40 terminates since 40 = 2^3 × 5). Otherwise, it is non-terminating repeating.',
      },
      {
        id: 'sec-rat-2',
        title: 'Instant Recurring Decimal to Fraction Rule',
        content: 'Pure recurring 0.abab... = ab / 99 (one 9 per repeating digit). Mixed recurring 0.abbb... = (ab - a) / 90 (9 for each repeating digit, 0 for each non-repeating decimal digit).',
      },
    ],
    methods: [
      {
        id: 'meth-rat-1',
        name: 'Cross-Multiplication Fraction Comparison',
        description: 'To compare a/b and c/d (b, d > 0), compare (a × d) vs (c × b) without finding a common LCM.',
      },
    ],
    tricks: [
      {
        id: 'trick-rat-1',
        title: '9s and 0s Denominator Shortcut',
        content: 'Numerator = (full decimal digits) - (non-repeating part). Denominator = (as many 9s as repeating digits) followed by (as many 0s as non-repeating decimal digits).',
      },
    ],
    examples: [
      {
        id: 'ex-rat-1',
        problem: 'Express 0.272727... in lowest p/q form.',
        solution: '27 / 99 = 3 / 11.',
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

const TAG_NAT = { id: 'tag-natural-numbers', name: 'Natural Numbers', slug: 'natural-numbers' };
const TAG_WHOLE = { id: 'tag-whole-numbers', name: 'Whole Numbers', slug: 'whole-numbers' };
const TAG_INT = { id: 'tag-integers', name: 'Integers', slug: 'integers' };
const TAG_RAT = { id: 'tag-rational-numbers', name: 'Rational Numbers', slug: 'rational-numbers' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Natural Numbers (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph18-nat-1',
    topic_id: NODE_NAT,
    question_text: 'Find the sum of the first 30 natural numbers: 1 + 2 + 3 + ... + 30.',
    options: ['435', '465', '495', '450'],
    correctIndex: 1,
    explanation: 'n(n + 1)/2 = 30 × 31 / 2 = 15 × 31 = 465.',
    difficulty: 'easy',
    tags: [TAG_NAT],
  }),
  makeQuestion({
    id: 'ph18-nat-2',
    topic_id: NODE_NAT,
    question_text: 'Find the sum of the squares of the first 10 natural numbers: 1^2 + 2^2 + ... + 10^2.',
    options: ['355', '385', '405', '375'],
    correctIndex: 1,
    explanation: 'n(n + 1)(2n + 1)/6 = 10 × 11 × 21 / 6 = 385.',
    difficulty: 'easy',
    tags: [TAG_NAT],
  }),
  makeQuestion({
    id: 'ph18-nat-3',
    topic_id: NODE_NAT,
    question_text: 'Find the sum of the first 15 odd natural numbers.',
    options: ['200', '225', '240', '255'],
    correctIndex: 1,
    explanation: 'Sum of first n odd natural numbers = n^2 = 15^2 = 225.',
    difficulty: 'easy',
    tags: [TAG_NAT],
  }),
  makeQuestion({
    id: 'ph18-nat-4',
    topic_id: NODE_NAT,
    question_text: 'If 1 + 2 + ... + n = 55, find 1^3 + 2^3 + ... + n^3.',
    options: ['2500', '3025', '3125', '2750'],
    correctIndex: 1,
    explanation: 'Sum of cubes = (1 + 2 + ... + n)^2 = 55^2 = 3025.',
    difficulty: 'medium',
    tags: [TAG_NAT],
  }),
  makeQuestion({
    id: 'ph18-nat-pyq-1',
    topic_id: NODE_NAT,
    question_text: 'Find the sum of all natural numbers between 50 and 100 inclusive.',
    options: ['3750', '3825', '3850', '3900'],
    correctIndex: 1,
    explanation: 'Count = 100 - 50 + 1 = 51. Average = (50 + 100)/2 = 75. Sum = 51 × 75 = 3825.',
    difficulty: 'medium',
    tags: [TAG_NAT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph18-nat-pyq-2',
    topic_id: NODE_NAT,
    question_text: 'The sum of three consecutive natural numbers is 87. What is the largest of the three?',
    options: ['28', '29', '30', '31'],
    correctIndex: 2,
    explanation: 'Middle number = 87 / 3 = 29. Numbers are 28, 29, 30. Largest = 30.',
    difficulty: 'easy',
    tags: [TAG_NAT, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Whole Numbers (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph18-whl-1',
    topic_id: NODE_WHOLE,
    question_text: 'What is the product of the first 25 whole numbers?',
    options: ['0', '300', '625', '25!'],
    correctIndex: 0,
    explanation: 'Whole numbers start at 0, so 0 × 1 × 2 × ... × 24 = 0.',
    difficulty: 'easy',
    tags: [TAG_WHOLE],
  }),
  makeQuestion({
    id: 'ph18-whl-2',
    topic_id: NODE_WHOLE,
    question_text: 'What is the sum of the first 10 whole numbers?',
    options: ['45', '50', '55', '40'],
    correctIndex: 0,
    explanation: 'First 10 whole numbers are 0, 1, 2, ..., 9. Sum = 9 × 10 / 2 = 45.',
    difficulty: 'easy',
    tags: [TAG_WHOLE],
  }),
  makeQuestion({
    id: 'ph18-whl-3',
    topic_id: NODE_WHOLE,
    question_text: 'Which of the following statements is FALSE?',
    options: [
      'Every natural number is a whole number',
      'Every whole number is a natural number',
      '0 is the smallest whole number',
      'Whole numbers are closed under addition',
    ],
    correctIndex: 1,
    explanation: '0 is a whole number, NOT a natural number—so "Every whole number is a natural number" is false.',
    difficulty: 'easy',
    tags: [TAG_WHOLE],
  }),
  makeQuestion({
    id: 'ph18-whl-4',
    topic_id: NODE_WHOLE,
    question_text: 'How many whole numbers lie strictly between 12 and 48?',
    options: ['34', '35', '36', '37'],
    correctIndex: 1,
    explanation: 'Strictly between 12 and 48: 13 to 47 -> 47 - 13 + 1 = 35.',
    difficulty: 'easy',
    tags: [TAG_WHOLE],
  }),
  makeQuestion({
    id: 'ph18-whl-pyq-1',
    topic_id: NODE_WHOLE,
    question_text: 'The difference between the smallest 4-digit whole number and the largest 3-digit whole number is:',
    options: ['0', '1', '10', '99'],
    correctIndex: 1,
    explanation: '1000 - 999 = 1.',
    difficulty: 'easy',
    tags: [TAG_WHOLE, TAG_PYQ],
    source: 'SSC MTS 2022',
  }),
  makeQuestion({
    id: 'ph18-whl-pyq-2',
    topic_id: NODE_WHOLE,
    question_text: 'If a and b are whole numbers and a × b = 0, which must be true?',
    options: [
      'At least one of a or b is 0',
      'Both a and b must be 0',
      'a = 1 and b = 0',
      'Neither is 0',
    ],
    correctIndex: 0,
    explanation: 'Zero-product property: a × b = 0 implies a = 0 or b = 0 (at least one is 0).',
    difficulty: 'easy',
    tags: [TAG_WHOLE, TAG_PYQ],
    source: 'CTET / State TET',
  }),

  // Integers (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph18-int-1',
    topic_id: NODE_INT,
    question_text: 'Evaluate: (-4) × (-3) × (-2) × 5',
    options: ['120', '-120', '60', '-60'],
    correctIndex: 1,
    explanation: '3 negative factors (odd) -> negative result: -(4 × 3 × 2 × 5) = -120.',
    difficulty: 'easy',
    tags: [TAG_INT],
  }),
  makeQuestion({
    id: 'ph18-int-2',
    topic_id: NODE_INT,
    question_text: 'How many integers satisfy |x| <= 4?',
    options: ['4', '5', '8', '9'],
    correctIndex: 3,
    explanation: 'Integers from -4 to +4: {-4, -3, -2, -1, 0, 1, 2, 3, 4} = 9 integers.',
    difficulty: 'easy',
    tags: [TAG_INT],
  }),
  makeQuestion({
    id: 'ph18-int-3',
    topic_id: NODE_INT,
    question_text: 'The sum of 5 consecutive integers is -25. What is the greatest of these integers?',
    options: ['-3', '-5', '-7', '-1'],
    correctIndex: 0,
    explanation: 'Middle integer = -25 / 5 = -5. Integers: -7, -6, -5, -4, -3. Greatest = -3.',
    difficulty: 'medium',
    tags: [TAG_INT],
  }),
  makeQuestion({
    id: 'ph18-int-4',
    topic_id: NODE_INT,
    question_text: 'If p is an odd integer and q is an even integer, which of the following MUST be odd?',
    options: ['p × q', 'p + q', '2p + q', 'p^2 + q^2 - 1'],
    correctIndex: 1,
    explanation: 'Odd + Even = Always Odd. (p×q is even, 2p+q is even, p^2+q^2-1 = odd+even-1 = even).',
    difficulty: 'easy',
    tags: [TAG_INT],
  }),
  makeQuestion({
    id: 'ph18-int-pyq-1',
    topic_id: NODE_INT,
    question_text: 'What is the product of all integers from -5 to +5?',
    options: ['0', '14400', '-14400', '120'],
    correctIndex: 0,
    explanation: '0 lies between -5 and +5, so the product is 0.',
    difficulty: 'easy',
    tags: [TAG_INT, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),
  makeQuestion({
    id: 'ph18-int-pyq-2',
    topic_id: NODE_INT,
    question_text: 'For any integer n, n(n + 1)(n + 2) is always divisible by:',
    options: ['4', '6', '8', '9'],
    correctIndex: 1,
    explanation: 'The product of any 3 consecutive integers is always divisible by 3! = 6.',
    difficulty: 'medium',
    tags: [TAG_INT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),

  // Rational Numbers (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph18-rat-1',
    topic_id: NODE_RAT,
    question_text: 'Express 0.363636... in simplest p/q form.',
    options: ['4/11', '9/25', '36/99', '3/11'],
    correctIndex: 0,
    explanation: '0.363636... = 36/99 = 4/11.',
    difficulty: 'easy',
    tags: [TAG_RAT],
  }),
  makeQuestion({
    id: 'ph18-rat-2',
    topic_id: NODE_RAT,
    question_text: 'Express 0.16666... in simplest p/q form.',
    options: ['1/6', '1/5', '2/11', '3/19'],
    correctIndex: 0,
    explanation: '(16 - 1) / 90 = 15 / 90 = 1/6.',
    difficulty: 'medium',
    tags: [TAG_RAT],
  }),
  makeQuestion({
    id: 'ph18-rat-3',
    topic_id: NODE_RAT,
    question_text: 'Which of the following fractions has a TERMINATING decimal expansion?',
    options: ['7/30', '11/24', '9/40', '5/14'],
    correctIndex: 2,
    explanation: '40 = 2^3 × 5^1 (only prime factors 2 and 5), so 9/40 = 0.225 terminates.',
    difficulty: 'medium',
    tags: [TAG_RAT],
  }),
  makeQuestion({
    id: 'ph18-rat-4',
    topic_id: NODE_RAT,
    question_text: 'Which is the largest among 3/4, 5/7, 7/9, and 11/15?',
    options: ['3/4', '5/7', '7/9', '11/15'],
    correctIndex: 2,
    explanation: 'Compare 3/4 vs 7/9: 3×9=27 < 7×4=28, so 7/9 > 3/4. 7/9 (~0.778) > 3/4 (0.75) > 11/15 (~0.733) > 5/7 (~0.714).',
    difficulty: 'easy',
    tags: [TAG_RAT],
  }),
  makeQuestion({
    id: 'ph18-rat-pyq-1',
    topic_id: NODE_RAT,
    question_text: 'Find the value of 0.444... + 0.555...',
    options: ['0.9', '1', '9/10', '10/9'],
    correctIndex: 1,
    explanation: '4/9 + 5/9 = 9/9 = 1.',
    difficulty: 'easy',
    tags: [TAG_RAT, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),
  makeQuestion({
    id: 'ph18-rat-pyq-2',
    topic_id: NODE_RAT,
    question_text: 'Between any two distinct rational numbers, how many rational numbers exist?',
    options: ['None', 'Exactly one', 'A finite number', 'Infinitely many'],
    correctIndex: 3,
    explanation: 'By density of rationals, infinitely many rational numbers lie between any two distinct rationals.',
    difficulty: 'easy',
    tags: [TAG_RAT, TAG_PYQ],
    source: 'RRB NTPC 2021',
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

console.log(`Phase 18 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
