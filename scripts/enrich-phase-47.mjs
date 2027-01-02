import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_BODMAS = '7290aead-2288-5f41-81a3-3e046946159e';
const NODE_FRAC = 'bbb41a6b-1664-5a72-8660-6f96efdc05c7';
const NODE_DEC = 'fb6a14f6-697a-5675-87e4-22774950f8cf';

const LESSONS = [
  {
    id: 'lesson-quant-bodmas',
    course_node_id: NODE_BODMAS,
    title: 'BODMAS: Vinculum, "Of" Priority & Left-to-Right Division',
    slug: 'bodmas',
    summary: 'Eliminate precedence errors by evaluating Vinculum first, "of" before ÷, and ÷/× strictly left-to-right.',
    duration_minutes: 11,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-bod-1',
        title: 'Strict VBODMAS Hierarchy',
        content: '1) Vinculum (overhead bar), 2) Brackets ( ) -> { } -> [ ], 3) Of (multiplication INSIDE "a of b" binds tighter than ÷!), 4) Division & Multiplication (LEFT to RIGHT), 5) Addition & Subtraction (LEFT to RIGHT).',
      },
      {
        id: 'sec-bod-2',
        title: 'The "Of" vs "÷" Trap',
        content: '48 ÷ 12 of 2 means 48 ÷ (12 × 2) = 48 ÷ 24 = 2 — NEVER do (48 ÷ 12) × 2 = 8!',
      },
    ],
    methods: [
      {
        id: 'meth-bod-1',
        name: 'Innermost-Bracket Collapse',
        description: 'Evaluate only the deepest bar/bracket on each pass and rewrite the shortened line cleanly.',
      },
    ],
    tricks: [
      {
        id: 'trick-bod-1',
        title: 'Chain ÷ and × Left-to-Right',
        content: 'In 25 ÷ 5 × 5 ÷ 5, work strictly left-to-right: 25 ÷ 5 = 5, 5 × 5 = 25, 25 ÷ 5 = 5.',
      },
    ],
    examples: [
      {
        id: 'ex-bod-1',
        problem: 'Evaluate 48 ÷ 12 of 2 + [15 - (8 - 3)].',
        solution: '12 of 2 = 24 => 48 ÷ 24 = 2. Bracket = 15 - 5 = 10. Total = 2 + 10 = 12.',
      },
    ],
  },
  {
    id: 'lesson-quant-fractions',
    course_node_id: NODE_FRAC,
    title: 'Fractions: Cross-Comparison, Continued Fractions & Recurring Conversion',
    slug: 'fractions',
    summary: 'Compare fractions via cross-multiplication, evaluate ladder fractions bottom-up, and convert recurring decimals using 9s and 0s.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-frac-1',
        title: 'Fast Fraction Comparison',
        content: 'To compare a/b and c/d (positive denominators): compare (a × d) vs (b × c). If (n - d) is constant (proper fractions like 3/4, 5/6, 7/8), larger numerator = larger fraction!',
      },
      {
        id: 'sec-frac-2',
        title: 'Continued Fractions & Mixed Split',
        content: 'For continued (ladder) fractions, start from the VERY BOTTOM denominator and flip one layer up per step. For mixed numbers, add/subtract integer parts separately from fractional parts.',
      },
    ],
    methods: [
      {
        id: 'meth-frac-1',
        name: '9-Denominator Recurring Rule',
        description: '0.ab(bar) = ab / 99; 0.abc(bar) = abc / 999. Always simplify by dividing out HCF (e.g., 36/99 = 4/11).',
      },
    ],
    tricks: [
      {
        id: 'trick-frac-1',
        title: 'Denominator Flip in Ladder Fractions',
        content: '1 / (p/q) = q/p — keep flipping the fraction as you climb each "1 + 1/..." rung.',
      },
    ],
    examples: [
      {
        id: 'ex-frac-1',
        problem: 'Evaluate 1 + 1/(1 + 1/(1 + 1/2)).',
        solution: '1 + 1/2 = 3/2 => 1 + 2/3 = 5/3 => 1 + 3/5 = 8/5.',
      },
    ],
  },
  {
    id: 'lesson-quant-decimals',
    course_node_id: NODE_DEC,
    title: 'Decimals: Place-Shift Counting, Mixed Recurring & Fraction Products',
    slug: 'decimals',
    summary: 'Multiply and divide decimals error-free by balancing decimal-place counts first, and convert mixed recurring decimals like 0.1666...',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-dec-1',
        title: 'Decimal-Place Balance in Fractions',
        content: 'In (A × B × C) / (D × E × F), count total decimal places in numerator (N) and denominator (M). Strip ALL decimal points, solve the integer fraction, and multiply by 10^(M - N)!',
      },
      {
        id: 'sec-dec-2',
        title: 'Mixed Recurring Decimals (0.ab̄)',
        content: 'For 0.ab(only b repeats): Fraction = (ab - a) / 90 (one 9 for each repeating digit, one 0 for each non-repeating digit after the decimal).',
      },
    ],
    methods: [
      {
        id: 'meth-dec-1',
        name: 'Right-Pad Zero Alignment',
        description: 'To compare decimals like 0.5, 0.05, 0.55, 0.055, pad trailing zeros to 3 places: 0.500, 0.050, 0.550, 0.055 — order is instant!',
      },
    ],
    tricks: [
      {
        id: 'trick-dec-1',
        title: 'Pair 4 × 5 = 20 Place Check',
        content: 'In 0.04 × 0.005, integer product is 20, total decimal places = 2 + 3 = 5 => 0.00020 = 0.0002.',
      },
    ],
    examples: [
      {
        id: 'ex-dec-1',
        problem: 'Evaluate (3.6 × 0.48 × 2.5) / (0.12 × 0.09 × 0.5).',
        solution: 'Decimal places: top 4, bottom 5 => factor 10^(5-4) = 10. Integers: (36×48×25)/(12×9×5) = 4×4×5 = 80 => 80 × 10 = 800.',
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

const TAG_BOD = { id: 'tag-bodmas', name: 'BODMAS', slug: 'bodmas' };
const TAG_FRAC = { id: 'tag-fractions', name: 'Fractions', slug: 'fractions' };
const TAG_DEC = { id: 'tag-decimals', name: 'Decimals', slug: 'decimals' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // BODMAS (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph47-bod-1',
    topic_id: NODE_BODMAS,
    question_text: 'Evaluate: 48 ÷ 12 of 2 + [15 − (8 − 3)].',
    options: ['10', '12', '18', '24'],
    correctIndex: 1,
    explanation: '12 of 2 = 24 => 48 ÷ 24 = 2. Bracket: 15 - 5 = 10. Total = 2 + 10 = 12.',
    difficulty: 'easy',
    tags: [TAG_BOD],
  }),
  makeQuestion({
    id: 'ph47-bod-2',
    topic_id: NODE_BODMAS,
    question_text: 'Simplify: 36 ÷ 6 × 3 + 12 ÷ 4 − 5.',
    options: ['−3', '11', '16', '21'],
    correctIndex: 2,
    explanation: '(36 ÷ 6) × 3 + (12 ÷ 4) - 5 = 18 + 3 - 5 = 16.',
    difficulty: 'easy',
    tags: [TAG_BOD],
  }),
  makeQuestion({
    id: 'ph47-bod-3',
    topic_id: NODE_BODMAS,
    question_text: 'Evaluate: 100 − [20 + {50 − (40 − 10)}].',
    options: ['40', '50', '60', '70'],
    correctIndex: 2,
    explanation: '40 - 10 = 30 => 50 - 30 = 20 => 20 + 20 = 40 => 100 - 40 = 60.',
    difficulty: 'easy',
    tags: [TAG_BOD],
  }),
  makeQuestion({
    id: 'ph47-bod-4',
    topic_id: NODE_BODMAS,
    question_text: 'Simplify: (18 ÷ 3 of 2 + 7) / (5 × 4 − 10).',
    options: ['1', '2', '1.9', '2.5'],
    correctIndex: 0,
    explanation: 'Numerator: 18 ÷ 6 + 7 = 3 + 7 = 10. Denominator: 20 - 10 = 10. Result = 10 / 10 = 1.',
    difficulty: 'easy',
    tags: [TAG_BOD],
  }),
  makeQuestion({
    id: 'ph47-bod-pyq-1',
    topic_id: NODE_BODMAS,
    question_text: 'Evaluate: 72 ÷ 9 + 3 × 4 − (16 ÷ 4 of 2).',
    options: ['12', '16', '18', '20'],
    correctIndex: 2,
    explanation: '72 ÷ 9 = 8; 3 × 4 = 12; 16 ÷ (4 × 2) = 2. Total = 8 + 12 - 2 = 18.',
    difficulty: 'easy',
    tags: [TAG_BOD, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph47-bod-pyq-2',
    topic_id: NODE_BODMAS,
    question_text: 'Simplify: 25 ÷ 5 × 5 ÷ 5 + 5 − 5.',
    options: ['1', '5', '10', '25'],
    correctIndex: 1,
    explanation: 'Left-to-right: 25 ÷ 5 = 5, 5 × 5 = 25, 25 ÷ 5 = 5. Then 5 + 5 - 5 = 5.',
    difficulty: 'easy',
    tags: [TAG_BOD, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Fractions (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph47-frac-1',
    topic_id: NODE_FRAC,
    question_text: 'Which of the following fractions is the LARGEST: 3/4, 5/6, 7/9, 11/13?',
    options: ['3/4', '5/6', '7/9', '11/13'],
    correctIndex: 3,
    explanation: '3/4 = 0.75, 7/9 ≈ 0.778, 5/6 ≈ 0.833, 11/13 ≈ 0.846. Largest is 11/13.',
    difficulty: 'easy',
    tags: [TAG_FRAC],
  }),
  makeQuestion({
    id: 'ph47-frac-2',
    topic_id: NODE_FRAC,
    question_text: 'Simplify: 2(1/3) + 3(1/6) − 1(1/2).',
    options: ['3.5', '4', '4.5', '5'],
    correctIndex: 1,
    explanation: 'Integers: 2 + 3 - 1 = 4. Fractions: 1/3 + 1/6 - 1/2 = (2 + 1 - 3)/6 = 0. Total = 4.',
    difficulty: 'easy',
    tags: [TAG_FRAC],
  }),
  makeQuestion({
    id: 'ph47-frac-3',
    topic_id: NODE_FRAC,
    question_text: 'Evaluate the continued fraction: 1 + 1 / [1 + 1 / (1 + 1/2)].',
    options: ['5/3', '8/5', '7/5', '13/8'],
    correctIndex: 1,
    explanation: 'Bottom: 1 + 1/2 = 3/2 => 1 + 2/3 = 5/3 => 1 + 3/5 = 8/5.',
    difficulty: 'medium',
    tags: [TAG_FRAC],
  }),
  makeQuestion({
    id: 'ph47-frac-4',
    topic_id: NODE_FRAC,
    question_text: 'If 3/5 of a number is 24, what is 7/8 of that number?',
    options: ['28', '32', '35', '42'],
    correctIndex: 2,
    explanation: 'Number = 24 × (5/3) = 40. Then (7/8) × 40 = 35.',
    difficulty: 'easy',
    tags: [TAG_FRAC],
  }),
  makeQuestion({
    id: 'ph47-frac-pyq-1',
    topic_id: NODE_FRAC,
    question_text: 'Convert the recurring decimal 0.363636... into a fraction in lowest terms.',
    options: ['4/11', '9/25', '12/33', '6/17'],
    correctIndex: 0,
    explanation: '0.36(bar) = 36 / 99 = 4 / 11.',
    difficulty: 'easy',
    tags: [TAG_FRAC, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph47-frac-pyq-2',
    topic_id: NODE_FRAC,
    question_text: 'Find the sum: 3/4 + 5/8 + 7/16.',
    options: ['27/16', '29/16', '31/16', '15/8'],
    correctIndex: 1,
    explanation: 'LCM = 16: (12 + 10 + 7) / 16 = 29 / 16.',
    difficulty: 'easy',
    tags: [TAG_FRAC, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Decimals (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph47-dec-1',
    topic_id: NODE_DEC,
    question_text: 'Evaluate: 0.04 × 0.005 × 1000.',
    options: ['0.02', '0.2', '2', '20'],
    correctIndex: 1,
    explanation: '0.04 × 0.005 = 0.0002. Multiplying by 1000 shifts decimal 3 places right => 0.2.',
    difficulty: 'easy',
    tags: [TAG_DEC],
  }),
  makeQuestion({
    id: 'ph47-dec-2',
    topic_id: NODE_DEC,
    question_text: 'Simplify: (0.072 / 0.009) + (0.48 / 0.12).',
    options: ['10', '12', '14', '16'],
    correctIndex: 1,
    explanation: '72 / 9 + 48 / 12 = 8 + 4 = 12.',
    difficulty: 'easy',
    tags: [TAG_DEC],
  }),
  makeQuestion({
    id: 'ph47-dec-3',
    topic_id: NODE_DEC,
    question_text: 'Express the mixed recurring decimal 0.1666... (only 6 repeats) as a fraction in simplest form.',
    options: ['1/6', '4/25', '8/45', '5/33'],
    correctIndex: 0,
    explanation: '(16 - 1) / 90 = 15 / 90 = 1 / 6.',
    difficulty: 'medium',
    tags: [TAG_DEC],
  }),
  makeQuestion({
    id: 'ph47-dec-4',
    topic_id: NODE_DEC,
    question_text: 'Evaluate: (0.6)² + (0.8)² − 2(0.6)(0.8).',
    options: ['0.04', '0.4', '0.96', '1.96'],
    correctIndex: 0,
    explanation: 'Using a² + b² - 2ab = (a - b)² = (0.6 - 0.8)² = (-0.2)² = 0.04.',
    difficulty: 'easy',
    tags: [TAG_DEC],
  }),
  makeQuestion({
    id: 'ph47-dec-pyq-1',
    topic_id: NODE_DEC,
    question_text: 'Evaluate: (3.6 × 0.48 × 2.5) / (0.12 × 0.09 × 0.5).',
    options: ['80', '400', '800', '1,600'],
    correctIndex: 2,
    explanation: 'Decimal places: top = 4, bottom = 5 => ×10 on top. Integer part: (36×48×25)/(12×9×5) = 4×4×5 = 80. Total = 80 × 10 = 800.',
    difficulty: 'medium',
    tags: [TAG_DEC, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph47-dec-pyq-2',
    topic_id: NODE_DEC,
    question_text: 'Which of the following is the SECOND smallest decimal: 0.5, 0.05, 0.55, 0.055?',
    options: ['0.05', '0.055', '0.5', '0.55'],
    correctIndex: 1,
    explanation: 'Padding to 3 decimal places: 0.050 < 0.055 < 0.500 < 0.550. The second smallest is 0.055.',
    difficulty: 'easy',
    tags: [TAG_DEC, TAG_PYQ],
    source: 'RRB NTPC 2022',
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

console.log(`Phase 47 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
