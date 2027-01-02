import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_SQRT = 'd762541f-ff8f-5dda-8e04-181b8e3ab805';
const NODE_CBRT = '71bb5fb0-662f-5873-8a5f-40f2c45008a3';
const NODE_APPR = '64aac9e4-8d60-5dec-943a-e46e8311f90a';

const LESSONS = [
  {
    id: 'lesson-quant-square-root',
    course_node_id: NODE_SQRT,
    title: 'Square Root: Last-Digit Estimation, Nested Radicals & Perfect-Square Factors',
    slug: 'square-root',
    summary: 'Extract exact 2-digit square roots mentally using tens-bracket + 5-ending midpoint checks, and solve nested radical chains.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sqrt-1',
        title: 'Mental 2-Digit Square Root Extraction',
        content: 'Group digits in pairs from the right. Look at the units digit: 1->(1,9), 4->(2,8), 5->(5), 6->(4,6), 9->(3,7). Find the tens digit from the left pair, then compare the number against (tens × 10 + 5)^2 to pick the smaller or larger units option!',
      },
      {
        id: 'sec-sqrt-2',
        title: 'Decimal Places & Perfect-Square Balancing',
        content: 'Square root HALVES the number of decimal places (6 decimal places => 3 places). To make a number a perfect square by multiplying/dividing, pair all prime factors and multiply/divide by the unpaired prime(s).',
      },
    ],
    methods: [
      {
        id: 'meth-sqrt-1',
        name: 'Inside-Out Nested Radical Collapse',
        description: 'For sqrt(a ± sqrt(b ± sqrt(c))), start at the innermost root and collapse outward one step at a time.',
      },
    ],
    tricks: [
      {
        id: 'trick-sqrt-1',
        title: '1 + x / N^2 = (N+1)/N Shortcut',
        content: 'If sqrt(1 + x/N^2) = (N+1)/N, then x = (N+1)^2 - N^2 = 2N + 1 immediately! E.g., N = 12 => x = 2(12) + 1 = 25.',
      },
    ],
    examples: [
      {
        id: 'ex-sqrt-1',
        problem: 'Find sqrt(5776).',
        solution: 'Between 70^2 (4900) and 80^2 (6400); ends in 6 => 74 or 76. Since 5776 > 75^2 (5625), answer = 76.',
      },
    ],
  },
  {
    id: 'lesson-quant-cube-root',
    course_node_id: NODE_CBRT,
    title: 'Cube Root: Unique Last-Digit Mapping & 3-Digit Grouping',
    slug: 'cube-root',
    summary: 'Compute cube roots of up to 6-digit perfect cubes in 3 seconds using the unique 0–9 cube-ending map.',
    duration_minutes: 11,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cbrt-1',
        title: 'Unique Units-Digit Mapping (No Ambiguity!)',
        content: 'Unlike squares, every digit 0–9 has a UNIQUE cube ending: 0->0, 1->1, 4->4, 5->5, 6->6, 9->9, and flipped pairs 2<->8, 3<->7!',
      },
      {
        id: 'sec-cbrt-2',
        title: '3-Step Cube Root Algorithm',
        content: '1) Read the units digit using the flip rule (3->7, 4->4). 2) Cross out the last 3 digits. 3) Find the largest cube <= the remaining left digits for the tens digit!',
      },
    ],
    methods: [
      {
        id: 'meth-cbrt-1',
        name: 'Prime-Triplet Factorization',
        description: 'To make a number a perfect cube by multiplying or dividing, write its prime factorization and check exponents modulo 3.',
      },
    ],
    tricks: [
      {
        id: 'trick-cbrt-1',
        title: 'Decimal Places Divide by 3',
        content: 'Cube root divides the decimal-place count by 3 (e.g., 6 decimal places in 0.000729 => 6/3 = 2 places => 0.09).',
      },
    ],
    examples: [
      {
        id: 'ex-cbrt-1',
        problem: 'Find cube root of 19,683.',
        solution: 'Ends in 3 => units = 7. Left of 683 is 19 (2^3 = 8 <= 19 < 27) => tens = 2. Answer = 27.',
      },
    ],
  },
  {
    id: 'lesson-quant-approximation',
    course_node_id: NODE_APPR,
    title: 'Approximation: Smart Rounding, Benchmark % & Nearest Roots',
    slug: 'approximation',
    summary: 'Solve banking/placement approximation questions in under 15 seconds by rounding to clean integers, benchmark percentages, and nearby squares/cubes.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-appr-1',
        title: 'Safe Rounding Rules',
        content: 'Round decimals like 39.85 -> 40, 24.92 -> 25, 499.9 -> 500. When multiplying two numbers, if you round one UP slightly, rounding the other DOWN slightly keeps the error near zero.',
      },
      {
        id: 'sec-appr-2',
        title: 'Nearest Perfect Squares & Cubes',
        content: 'Replace 624.8 with 625 (sqrt = 25), 224.9 with 225 (sqrt = 15), and 728.9 with 729 (cube root = 9) before applying BODMAS.',
      },
    ],
    methods: [
      {
        id: 'meth-appr-1',
        name: 'Clean-Fraction Benchmark Substitution',
        description: 'Convert 74.98% -> 3/4, 39.85% -> 2/5, 24.92% -> 1/4 for instant integer cancellation.',
      },
    ],
    tricks: [
      {
        id: 'trick-appr-1',
        title: 'Order-of-Magnitude Sanity Check',
        content: 'After rounding, check option spacing: if options are 10+ apart, integer rounding is 100% sufficient.',
      },
    ],
    examples: [
      {
        id: 'ex-appr-1',
        problem: 'Approximate: 74.98% of 399.9 + cbrt(728.9).',
        solution: '75% of 400 + cbrt(729) = 300 + 9 = 309.',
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

const TAG_SQRT = { id: 'tag-square-root', name: 'Square Root', slug: 'square-root' };
const TAG_CBRT = { id: 'tag-cube-root', name: 'Cube Root', slug: 'cube-root' };
const TAG_APPR = { id: 'tag-approximation', name: 'Approximation', slug: 'approximation' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Square Root (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph48-sqrt-1',
    topic_id: NODE_SQRT,
    question_text: 'Find the value of √5,776.',
    options: ['74', '76', '78', '84'],
    correctIndex: 1,
    explanation: '70² = 4,900 < 5,776 < 80² = 6,400. Ends in 6 => 74 or 76. Since 5,776 > 75² (5,625), √5,776 = 76.',
    difficulty: 'easy',
    tags: [TAG_SQRT],
  }),
  makeQuestion({
    id: 'ph48-sqrt-2',
    topic_id: NODE_SQRT,
    question_text: 'Find the smallest positive integer by which 180 must be multiplied so that the product becomes a perfect square.',
    options: ['2', '3', '5', '6'],
    correctIndex: 2,
    explanation: '180 = 2² × 3² × 5¹. Multiplying by 5 pairs the unpaired 5 to give 900 = 30².',
    difficulty: 'easy',
    tags: [TAG_SQRT],
  }),
  makeQuestion({
    id: 'ph48-sqrt-3',
    topic_id: NODE_SQRT,
    question_text: 'Evaluate: √0.000441.',
    options: ['0.0021', '0.021', '0.21', '2.1'],
    correctIndex: 1,
    explanation: '√441 = 21. Half of 6 decimal places = 3 decimal places => 0.021.',
    difficulty: 'easy',
    tags: [TAG_SQRT],
  }),
  makeQuestion({
    id: 'ph48-sqrt-4',
    topic_id: NODE_SQRT,
    question_text: 'Evaluate: √(41 − √(21 + √(19 − √9))).',
    options: ['4', '5', '6', '7'],
    correctIndex: 2,
    explanation: '√9 = 3 => √(19 - 3) = 4 => √(21 + 4) = 5 => √(41 - 5) = √36 = 6.',
    difficulty: 'easy',
    tags: [TAG_SQRT],
  }),
  makeQuestion({
    id: 'ph48-sqrt-pyq-1',
    topic_id: NODE_SQRT,
    question_text: 'If √(1 + x/144) = 13/12, find the value of x.',
    options: ['13', '25', '27', '169'],
    correctIndex: 1,
    explanation: 'Squaring both sides: 1 + x/144 = 169/144 => x/144 = 25/144 => x = 25.',
    difficulty: 'easy',
    tags: [TAG_SQRT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph48-sqrt-pyq-2',
    topic_id: NODE_SQRT,
    question_text: 'What is the smallest positive number to be subtracted from 2,509 to make it a perfect square?',
    options: ['5', '7', '9', '11'],
    correctIndex: 2,
    explanation: '50² = 2,500, so subtracting 2,509 - 2,500 = 9 gives 2,500.',
    difficulty: 'easy',
    tags: [TAG_SQRT, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Cube Root (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph48-cbrt-1',
    topic_id: NODE_CBRT,
    question_text: 'Find the cube root of 19,683.',
    options: ['23', '27', '29', '33'],
    correctIndex: 1,
    explanation: 'Ends in 3 => units = 7. Left of 683 is 19 (2³ = 8 ≤ 19 < 27) => tens = 2 => 27.',
    difficulty: 'easy',
    tags: [TAG_CBRT],
  }),
  makeQuestion({
    id: 'ph48-cbrt-2',
    topic_id: NODE_CBRT,
    question_text: 'Find the smallest positive integer by which 256 must be divided so that the quotient is a perfect cube.',
    options: ['2', '4', '8', '16'],
    correctIndex: 1,
    explanation: '256 = 2⁸ = 2⁶ × 2² = 64 × 4. Dividing by 4 leaves 64 = 4³.',
    difficulty: 'easy',
    tags: [TAG_CBRT],
  }),
  makeQuestion({
    id: 'ph48-cbrt-3',
    topic_id: NODE_CBRT,
    question_text: 'Evaluate: ∛0.000729.',
    options: ['0.009', '0.09', '0.9', '0.03'],
    correctIndex: 1,
    explanation: '∛729 = 9. 6 decimal places / 3 = 2 decimal places => 0.09.',
    difficulty: 'easy',
    tags: [TAG_CBRT],
  }),
  makeQuestion({
    id: 'ph48-cbrt-4',
    topic_id: NODE_CBRT,
    question_text: 'Evaluate: ∛500 × ∛16.',
    options: ['10', '16', '20', '40'],
    correctIndex: 2,
    explanation: '∛(500 × 16) = ∛8,000 = 20.',
    difficulty: 'easy',
    tags: [TAG_CBRT],
  }),
  makeQuestion({
    id: 'ph48-cbrt-pyq-1',
    topic_id: NODE_CBRT,
    question_text: 'Find the cube root of 13,824.',
    options: ['22', '24', '26', '34'],
    correctIndex: 1,
    explanation: 'Ends in 4 => units = 4. Left of 824 is 13 (2³ = 8 ≤ 13 < 27) => tens = 2 => 24.',
    difficulty: 'easy',
    tags: [TAG_CBRT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph48-cbrt-pyq-2',
    topic_id: NODE_CBRT,
    question_text: 'If ∛x = 1.2, find the value of x.',
    options: ['1.44', '1.628', '1.728', '1.824'],
    correctIndex: 2,
    explanation: 'x = (1.2)³ = 1.728.',
    difficulty: 'easy',
    tags: [TAG_CBRT, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Approximation (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph48-appr-1',
    topic_id: NODE_APPR,
    question_text: 'Find the approximate value of: 39.85% of 499.9 + 24.92% of 199.8.',
    options: ['220', '240', '250', '275'],
    correctIndex: 2,
    explanation: '≈ 40% of 500 + 25% of 200 = 200 + 50 = 250.',
    difficulty: 'easy',
    tags: [TAG_APPR],
  }),
  makeQuestion({
    id: 'ph48-appr-2',
    topic_id: NODE_APPR,
    question_text: 'Find the approximate value of: √624.8 × 12.04 − 59.92.',
    options: ['210', '240', '260', '300'],
    correctIndex: 1,
    explanation: '≈ √625 × 12 - 60 = 25 × 12 - 60 = 300 - 60 = 240.',
    difficulty: 'easy',
    tags: [TAG_APPR],
  }),
  makeQuestion({
    id: 'ph48-appr-3',
    topic_id: NODE_APPR,
    question_text: 'Find the approximate value of: (15.03)² + (19.97)² − √224.9.',
    options: ['590', '600', '610', '625'],
    correctIndex: 2,
    explanation: '≈ 15² + 20² - √225 = 225 + 400 - 15 = 610.',
    difficulty: 'easy',
    tags: [TAG_APPR],
  }),
  makeQuestion({
    id: 'ph48-appr-4',
    topic_id: NODE_APPR,
    question_text: 'Find the approximate value of: 1,249.8 ÷ 24.95 × 7.98.',
    options: ['350', '380', '400', '450'],
    correctIndex: 2,
    explanation: '≈ (1,250 ÷ 25) × 8 = 50 × 8 = 400.',
    difficulty: 'easy',
    tags: [TAG_APPR],
  }),
  makeQuestion({
    id: 'ph48-appr-pyq-1',
    topic_id: NODE_APPR,
    question_text: 'Find the approximate value of: 74.98% of 399.9 + ∛728.9.',
    options: ['299', '305', '309', '319'],
    correctIndex: 2,
    explanation: '≈ 75% of 400 + ∛729 = 300 + 9 = 309.',
    difficulty: 'easy',
    tags: [TAG_APPR, TAG_PYQ],
    source: 'IBPS PO Practice Archive',
  }),
  makeQuestion({
    id: 'ph48-appr-pyq-2',
    topic_id: NODE_APPR,
    question_text: 'Find the approximate value of: (29.98 × 14.95) ÷ 4.99 + (10.02)².',
    options: ['170', '180', '190', '200'],
    correctIndex: 2,
    explanation: '≈ (30 × 15) ÷ 5 + 10² = 90 + 100 = 190.',
    difficulty: 'easy',
    tags: [TAG_APPR, TAG_PYQ],
    source: 'SBI Clerk Practice Archive',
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

console.log(`Phase 48 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
