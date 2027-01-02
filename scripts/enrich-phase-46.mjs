import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_RNG = 'a28f2604-c298-5f6f-b677-44cfcedbe28d';
const NODE_VAR = '6f2bbeef-95f8-5d2c-bf78-61a8abebd32a';
const NODE_SD = 'e87273bb-fd2b-5c8f-81c2-7622478e2ab1';

const LESSONS = [
  {
    id: 'lesson-quant-stat-range',
    course_node_id: NODE_RNG,
    title: 'Statistics — Range: Spread, Coefficient of Range & Shift Invariance',
    slug: 'range',
    summary: 'Compute Range (Max - Min) and Coefficient of Range (Max - Min)/(Max + Min) accurately, including negative-number datasets.',
    duration_minutes: 10,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-rng-1',
        title: 'Range & Coefficient of Range',
        content: 'Range = Largest Value (L) - Smallest Value (S). Coefficient of Range (dimensionless) = (L - S) / (L + S). Watch signs carefully when S is negative: L - (-S) = L + S!',
      },
      {
        id: 'sec-rng-2',
        title: 'Effect of Linear Transformations',
        content: 'Adding/subtracting a constant k to every item does NOT change the Range. Multiplying every item by c multiplies the Range by |c|.',
      },
    ],
    methods: [
      {
        id: 'meth-rng-1',
        name: 'Extremes-Only Scan',
        description: 'You do not need to sort the entire list — do one quick scan to lock only the minimum and maximum values.',
      },
    ],
    tricks: [
      {
        id: 'trick-rng-1',
        title: 'Shift Invariance',
        content: 'Range, Variance, and Standard Deviation are ALL invariant under adding or subtracting a constant.',
      },
    ],
    examples: [
      {
        id: 'ex-rng-1',
        problem: 'Find the range of -5, 3, -2, 8, 0, -9, 6.',
        solution: 'Max = 8, Min = -9 => Range = 8 - (-9) = 17.',
      },
    ],
  },
  {
    id: 'lesson-quant-stat-variance',
    course_node_id: NODE_VAR,
    title: 'Statistics — Variance: Squared Deviations & Scaling by c²',
    slug: 'variance',
    summary: 'Compute population variance σ^2 = Σ(x - μ)^2 / n and master the c^2 scaling law when observations are multiplied by a constant.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-var-1',
        title: 'Variance Formula & Zero-Spread Property',
        content: 'Population Variance σ^2 = [Σ(x_i - x̄)^2] / n = (Σx_i^2 / n) - x̄^2. If all observations are identical, σ^2 = 0.',
      },
      {
        id: 'sec-var-2',
        title: 'Scaling & Shift Rules for Variance',
        content: 'Var(X + b) = Var(X) (shift-invariant). Var(c × X) = c^2 × Var(X) — multiplying data by c multiplies Variance by c^2 (NOT c)!',
      },
    ],
    methods: [
      {
        id: 'meth-var-1',
        name: 'Symmetric-Deviation Squaring',
        description: 'For evenly spaced data like 2, 4, 6, 8, 10, find the middle mean (6), square the symmetric gaps (±2, ±4), and divide by n.',
      },
    ],
    tricks: [
      {
        id: 'trick-var-1',
        title: 'First n Natural Numbers Variance = (n^2 - 1)/12',
        content: 'For 1, 2, ..., n, Variance = (n^2 - 1) / 12! Check n = 5: (25 - 1)/12 = 2 immediately!',
      },
    ],
    examples: [
      {
        id: 'ex-var-1',
        problem: 'Variance of 10 items is 16. If each item is multiplied by 3, new variance?',
        solution: 'Var(3X) = 3^2 × 16 = 9 × 16 = 144.',
      },
    ],
  },
  {
    id: 'lesson-quant-stat-sd',
    course_node_id: NODE_SD,
    title: 'Statistics — Standard Deviation & Coefficient of Variation',
    slug: 'standard-deviation',
    summary: 'Compute σ = sqrt(Variance), apply absolute-value scaling |c|σ, and link Mean and SD via Coefficient of Variation (CV).',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sd-1',
        title: 'Standard Deviation & Two-Value Symmetry',
        content: 'Standard Deviation σ = sqrt(Variance) >= 0 ALWAYS. If a dataset has equal counts of two values (a, b), every point is |a - b|/2 away from the mean, so σ = |a - b| / 2 immediately!',
      },
      {
        id: 'sec-sd-2',
        title: 'Coefficient of Variation (CV) & Scaling',
        content: 'CV = (σ / Mean) × 100%. For linear transform Y = aX + b: σ_Y = |a| × σ_X (always positive, ignores +b!).',
      },
    ],
    methods: [
      {
        id: 'meth-sd-1',
        name: 'Constant-Deviation Shortcut',
        description: 'For alternating data like 10, 16, 10, 16, 10, 16: Mean = 13, every |x - 13| = 3, so SD = 3 without summing squares!',
      },
    ],
    tricks: [
      {
        id: 'trick-sd-1',
        title: 'Negative Multiplier Sign Drop',
        content: 'Multiplying data by -2 multiplies SD by |-2| = +2 — Standard Deviation is NEVER negative!',
      },
    ],
    examples: [
      {
        id: 'ex-sd-1',
        problem: 'Mean = 50, SD = 10. Find Coefficient of Variation.',
        solution: 'CV = (10 / 50) × 100 = 20%.',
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

const TAG_RNG = { id: 'tag-stat-range', name: 'Range', slug: 'range' };
const TAG_VAR = { id: 'tag-stat-variance', name: 'Variance', slug: 'variance' };
const TAG_SD = { id: 'tag-stat-sd', name: 'Standard Deviation', slug: 'standard-deviation' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Range (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph46-rng-1',
    topic_id: NODE_RNG,
    question_text: 'Find the range of the dataset: 18, 7, 32, 14, 25, 9, 29.',
    options: ['18', '22', '25', '27'],
    correctIndex: 2,
    explanation: 'Range = Max - Min = 32 - 7 = 25.',
    difficulty: 'easy',
    tags: [TAG_RNG],
  }),
  makeQuestion({
    id: 'ph46-rng-2',
    topic_id: NODE_RNG,
    question_text: 'Find the coefficient of range for the data: 10, 20, 30, 40, 50.',
    options: ['1/3', '1/2', '2/3', '4/5'],
    correctIndex: 2,
    explanation: 'Coefficient of range = (50 - 10) / (50 + 10) = 40 / 60 = 2/3.',
    difficulty: 'easy',
    tags: [TAG_RNG],
  }),
  makeQuestion({
    id: 'ph46-rng-3',
    topic_id: NODE_RNG,
    question_text: 'The range of a dataset is 35 and the smallest value is 14. Find the largest value.',
    options: ['21', '45', '49', '52'],
    correctIndex: 2,
    explanation: 'Largest = Smallest + Range = 14 + 35 = 49.',
    difficulty: 'easy',
    tags: [TAG_RNG],
  }),
  makeQuestion({
    id: 'ph46-rng-4',
    topic_id: NODE_RNG,
    question_text: 'If every value in a dataset is increased by 10, what happens to its Range?',
    options: ['Increases by 10', 'Decreases by 10', 'Multiplied by 10', 'Remains unchanged'],
    correctIndex: 3,
    explanation: 'Both Max and Min increase by 10, so (Max + 10) - (Min + 10) = Max - Min remains unchanged.',
    difficulty: 'easy',
    tags: [TAG_RNG],
  }),
  makeQuestion({
    id: 'ph46-rng-pyq-1',
    topic_id: NODE_RNG,
    question_text: 'What is the range of the first 10 prime numbers?',
    options: ['25', '27', '28', '29'],
    correctIndex: 1,
    explanation: 'First 10 primes are 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. Range = 29 - 2 = 27.',
    difficulty: 'easy',
    tags: [TAG_RNG, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph46-rng-pyq-2',
    topic_id: NODE_RNG,
    question_text: 'Find the range of: −5, 3, −2, 8, 0, −9, 6.',
    options: ['14', '15', '17', '19'],
    correctIndex: 2,
    explanation: 'Max = 8, Min = -9. Range = 8 - (-9) = 17.',
    difficulty: 'easy',
    tags: [TAG_RNG, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Variance (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph46-var-1',
    topic_id: NODE_VAR,
    question_text: 'Find the population variance of the dataset: 2, 4, 6, 8, 10.',
    options: ['4', '6', '8', '10'],
    correctIndex: 2,
    explanation: 'Mean = 6. Squared deviations = 16 + 4 + 0 + 4 + 16 = 40. Variance = 40 / 5 = 8.',
    difficulty: 'easy',
    tags: [TAG_VAR],
  }),
  makeQuestion({
    id: 'ph46-var-2',
    topic_id: NODE_VAR,
    question_text: 'If the standard deviation of a dataset is 5, what is its variance?',
    options: ['2.24', '10', '25', '125'],
    correctIndex: 2,
    explanation: 'Variance = (Standard Deviation)² = 5² = 25.',
    difficulty: 'easy',
    tags: [TAG_VAR],
  }),
  makeQuestion({
    id: 'ph46-var-3',
    topic_id: NODE_VAR,
    question_text: 'The variance of 10 observations is 16. If every observation is multiplied by 3, what is the new variance?',
    options: ['16', '48', '144', '256'],
    correctIndex: 2,
    explanation: 'Var(3X) = 3² × Var(X) = 9 × 16 = 144.',
    difficulty: 'easy',
    tags: [TAG_VAR],
  }),
  makeQuestion({
    id: 'ph46-var-4',
    topic_id: NODE_VAR,
    question_text: 'Find the population variance of the data: 10, 10, 10, 10, 10.',
    options: ['0', '1', '5', '10'],
    correctIndex: 0,
    explanation: 'All values equal the mean (10), so every deviation is 0 and Variance = 0.',
    difficulty: 'easy',
    tags: [TAG_VAR],
  }),
  makeQuestion({
    id: 'ph46-var-pyq-1',
    topic_id: NODE_VAR,
    question_text: 'Find the population variance of the first 5 natural numbers (1, 2, 3, 4, 5).',
    options: ['1.5', '2', '2.5', '3'],
    correctIndex: 1,
    explanation: 'Mean = 3. Sum of squared deviations = 4 + 1 + 0 + 1 + 4 = 10. Variance = 10 / 5 = 2.',
    difficulty: 'easy',
    tags: [TAG_VAR, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph46-var-pyq-2',
    topic_id: NODE_VAR,
    question_text: 'If the variance of a dataset is 36 and every observation is increased by 7, what is the new variance?',
    options: ['36', '43', '49', '85'],
    correctIndex: 0,
    explanation: 'Adding a constant shifts all values and the mean equally, leaving Variance unchanged at 36.',
    difficulty: 'easy',
    tags: [TAG_VAR, TAG_PYQ],
    source: 'Placement Practice Archive',
  }),

  // Standard Deviation (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph46-sd-1',
    topic_id: NODE_SD,
    question_text: 'Find the population standard deviation of: 6, 8, 10, 12, 14.',
    options: ['2', '2√2', '4', '8'],
    correctIndex: 1,
    explanation: 'Mean = 10. Variance = (16 + 4 + 0 + 4 + 16)/5 = 8. Standard deviation = sqrt(8) = 2√2.',
    difficulty: 'easy',
    tags: [TAG_SD],
  }),
  makeQuestion({
    id: 'ph46-sd-2',
    topic_id: NODE_SD,
    question_text: 'If the variance of a distribution is 144, find its standard deviation.',
    options: ['11', '12', '14', '72'],
    correctIndex: 1,
    explanation: 'Standard deviation = sqrt(144) = 12.',
    difficulty: 'easy',
    tags: [TAG_SD],
  }),
  makeQuestion({
    id: 'ph46-sd-3',
    topic_id: NODE_SD,
    question_text: 'The mean of a dataset is 50 and its standard deviation is 10. Find the Coefficient of Variation (CV).',
    options: ['10%', '15%', '20%', '25%'],
    correctIndex: 2,
    explanation: 'CV = (SD / Mean) × 100 = (10 / 50) × 100 = 20%.',
    difficulty: 'easy',
    tags: [TAG_SD],
  }),
  makeQuestion({
    id: 'ph46-sd-4',
    topic_id: NODE_SD,
    question_text: 'The standard deviation of a dataset is 6. If each observation is multiplied by −2 and then 5 is added, what is the new standard deviation?',
    options: ['−12', '6', '12', '17'],
    correctIndex: 2,
    explanation: 'SD(aX + b) = |a| × SD(X) = |-2| × 6 = 12.',
    difficulty: 'medium',
    tags: [TAG_SD],
  }),
  makeQuestion({
    id: 'ph46-sd-pyq-1',
    topic_id: NODE_SD,
    question_text: 'Find the population standard deviation of: 10, 16, 10, 16, 10, 16.',
    options: ['2', '3', '4', '6'],
    correctIndex: 1,
    explanation: 'Mean = 13. Every value differs from 13 by ±3, so Variance = 9 and SD = sqrt(9) = 3.',
    difficulty: 'easy',
    tags: [TAG_SD, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph46-sd-pyq-2',
    topic_id: NODE_SD,
    question_text: 'The Coefficient of Variation of a dataset is 25% and its mean is 40. Find its standard deviation.',
    options: ['8', '10', '12', '16'],
    correctIndex: 1,
    explanation: '25 = (SD / 40) × 100 => SD = (25 × 40) / 100 = 10.',
    difficulty: 'easy',
    tags: [TAG_SD, TAG_PYQ],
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

console.log(`Phase 46 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
