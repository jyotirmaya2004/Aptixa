import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_MEAN = '464051c0-23b2-58cf-b4c0-2563c23faf0e';
const NODE_MED = 'df298bb5-bbcc-5c45-ba77-597466f07636';
const NODE_MODE = '376197e9-c296-534a-8d82-844da63b7357';

const LESSONS = [
  {
    id: 'lesson-quant-stat-mean',
    course_node_id: NODE_MEAN,
    title: 'Statistics — Mean: Weighted Mean, Misread Corrections & Linear Shifts',
    slug: 'mean',
    summary: 'Master arithmetic mean, combined group means, misread-entry adjustments, and how adding/multiplying constants shifts the mean.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-mean-1',
        title: 'Arithmetic & Combined Weighted Mean',
        content: 'Mean x̄ = Σx / n. Combined mean of two groups of sizes n1, n2 with means m1, m2 is (n1×m1 + n2×m2) / (n1 + n2).',
      },
      {
        id: 'sec-mean-2',
        title: 'Misread Correction & Linear Shift Law',
        content: 'If a value x_old was misread instead of x_true among n items: Correct Mean = Old Mean + (x_true - x_old) / n. Adding k to every item increases the mean by k; multiplying every item by c multiplies the mean by c.',
      },
    ],
    methods: [
      {
        id: 'meth-mean-1',
        name: 'Net-Error Division',
        description: 'Divide (True Value - Wrong Value) by n first, then add or subtract that small decimal directly to the old mean.',
      },
    ],
    tricks: [
      {
        id: 'trick-mean-1',
        title: 'Evenly Spaced Data = Middle Term',
        content: 'For evenly spaced numbers like 12, 18, 24, 30, 36, the mean is immediately the middle term (24).',
      },
    ],
    examples: [
      {
        id: 'ex-mean-1',
        problem: 'Mean of 100 items is 40, but 53 was misread as 83. Correct mean?',
        solution: 'Correction = (53 - 83) / 100 = -0.3 => Correct mean = 40 - 0.3 = 39.7.',
      },
    ],
  },
  {
    id: 'lesson-quant-stat-median',
    course_node_id: NODE_MED,
    title: 'Statistics — Median: Odd/Even Positions & Empirical Relation',
    slug: 'median',
    summary: 'Always sort first! Locate exact middle values for odd and even counts and connect Mean, Median, and Mode.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-med-1',
        title: 'Sort-First Odd vs Even Rule',
        content: 'ALWAYS arrange data in ascending (or descending) order first. If n is ODD: Median = ((n + 1)/2)th term. If n is EVEN: Median = average of (n/2)th and (n/2 + 1)th terms.',
      },
      {
        id: 'sec-med-2',
        title: 'Empirical Relation (Mean, Median, Mode)',
        content: 'For moderately skewed distributions: Mode = 3 × Median - 2 × Mean. Equivalently: Mode - Mean = 3 × (Median - Mean).',
      },
    ],
    methods: [
      {
        id: 'meth-med-1',
        name: 'Tally-Check While Sorting',
        description: 'Count total elements before AND after sorting so no repeated value is accidentally dropped.',
      },
    ],
    tricks: [
      {
        id: 'trick-med-1',
        title: '3-2-1 Empirical Shortcut',
        content: 'Remember "Mode = 3 Median - 2 Mean" (1 Mode = 3 Medians - 2 Means; coefficients 1, 3, 2!).',
      },
    ],
    examples: [
      {
        id: 'ex-med-1',
        problem: 'If Mean = 26 and Mode = 20, find Median.',
        solution: '20 = 3(Median) - 2(26) => 3(Median) = 72 => Median = 24.',
      },
    ],
  },
  {
    id: 'lesson-quant-stat-mode',
    course_node_id: NODE_MODE,
    title: 'Statistics — Mode: Ungrouped Frequency & Grouped Modal Class',
    slug: 'mode',
    summary: 'Identify the most frequent observation, apply the empirical relation, and compute grouped mode using L + [(f1-f0)/(2f1-f0-f2)]×h.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-mode-1',
        title: 'Ungrouped Mode & Tie-Breaking',
        content: 'Mode is the value with the highest frequency. A dataset can have no mode, one mode (unimodal), or two modes (bimodal).',
      },
      {
        id: 'sec-mode-2',
        title: 'Grouped Frequency Mode Formula',
        content: 'For a grouped class interval, identify the modal class (highest frequency f1). Mode = L + [(f1 - f0) / (2f1 - f0 - f2)] × h, where L = lower limit, f0 = preceding freq, f2 = succeeding freq, h = class width.',
      },
    ],
    methods: [
      {
        id: 'meth-mode-1',
        name: 'Frequency Tally & Empirical Cross-Check',
        description: 'Tally repeats carefully in ungrouped lists; for grouped data, check that your computed Mode lies strictly inside [L, L + h].',
      },
    ],
    tricks: [
      {
        id: 'trick-mode-1',
        title: 'Symmetric Neighbor Shortcut (f0 = f2)',
        content: 'When the two neighboring frequencies f0 and f2 are equal, the grouped Mode is ALWAYS the exact midpoint (L + h/2) of the modal class!',
      },
    ],
    examples: [
      {
        id: 'ex-mode-1',
        problem: 'Modal class 20–30 has f1 = 20, f0 = 12, f2 = 12, h = 10. Find Mode.',
        solution: 'Since f0 = f2 = 12, Mode = midpoint of 20–30 = 25.',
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

const TAG_MEAN = { id: 'tag-stat-mean', name: 'Mean', slug: 'mean' };
const TAG_MED = { id: 'tag-stat-median', name: 'Median', slug: 'median' };
const TAG_MODE = { id: 'tag-stat-mode', name: 'Mode', slug: 'mode' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Mean (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph45-mean-1',
    topic_id: NODE_MEAN,
    question_text: 'Find the arithmetic mean of: 12, 18, 24, 30, 36.',
    options: ['20', '22', '24', '26'],
    correctIndex: 2,
    explanation: 'Since the numbers are evenly spaced, the mean equals the middle value = 24.',
    difficulty: 'easy',
    tags: [TAG_MEAN],
  }),
  makeQuestion({
    id: 'ph45-mean-2',
    topic_id: NODE_MEAN,
    question_text: 'The mean of 6 observations is 25. If one observation, 15, is removed, find the mean of the remaining 5 observations.',
    options: ['25', '26', '27', '28'],
    correctIndex: 2,
    explanation: 'Total of 6 = 6 × 25 = 150. Remaining sum = 150 - 15 = 135. New mean = 135 / 5 = 27.',
    difficulty: 'easy',
    tags: [TAG_MEAN],
  }),
  makeQuestion({
    id: 'ph45-mean-3',
    topic_id: NODE_MEAN,
    question_text: 'If the mean of 10, 14, x, 22, and 26 is 18, find the value of x.',
    options: ['16', '18', '20', '22'],
    correctIndex: 1,
    explanation: 'Total = 5 × 18 = 90. Sum of known 4 = 10 + 14 + 22 + 26 = 72. Thus x = 90 - 72 = 18.',
    difficulty: 'easy',
    tags: [TAG_MEAN],
  }),
  makeQuestion({
    id: 'ph45-mean-4',
    topic_id: NODE_MEAN,
    question_text: 'Class A has 20 students with a mean score of 70, and Class B has 30 students with a mean score of 80. Find the combined mean score of all 50 students.',
    options: ['74', '75', '76', '78'],
    correctIndex: 2,
    explanation: 'Combined mean = (20×70 + 30×80) / (20 + 30) = (1,400 + 2,400) / 50 = 3,800 / 50 = 76.',
    difficulty: 'easy',
    tags: [TAG_MEAN],
  }),
  makeQuestion({
    id: 'ph45-mean-pyq-1',
    topic_id: NODE_MEAN,
    question_text: 'The mean of 100 observations was calculated as 40. Later it was found that one observation 53 was misread as 83. Find the correct mean.',
    options: ['39.3', '39.7', '40.3', '40.7'],
    correctIndex: 1,
    explanation: 'Correction = (53 - 83) / 100 = -0.3. Correct mean = 40 - 0.3 = 39.7.',
    difficulty: 'easy',
    tags: [TAG_MEAN, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph45-mean-pyq-2',
    topic_id: NODE_MEAN,
    question_text: 'If each of 12 observations is increased by 5, by how much does their arithmetic mean increase?',
    options: ['5', '12', '60', 'Remains unchanged'],
    correctIndex: 0,
    explanation: 'Adding a constant k to every observation increases the mean by exactly k = 5.',
    difficulty: 'easy',
    tags: [TAG_MEAN, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Median (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph45-med-1',
    topic_id: NODE_MED,
    question_text: 'Find the median of the observations: 14, 9, 22, 17, 11, 25, 19.',
    options: ['14', '17', '19', '22'],
    correctIndex: 1,
    explanation: 'Sorted: 9, 11, 14, 17, 19, 22, 25. The middle (4th) value is 17.',
    difficulty: 'easy',
    tags: [TAG_MED],
  }),
  makeQuestion({
    id: 'ph45-med-2',
    topic_id: NODE_MED,
    question_text: 'Find the median of: 8, 15, 12, 20, 10, 18.',
    options: ['12', '13', '13.5', '15'],
    correctIndex: 2,
    explanation: 'Sorted: 8, 10, 12, 15, 18, 20. Median = (12 + 15) / 2 = 13.5.',
    difficulty: 'easy',
    tags: [TAG_MED],
  }),
  makeQuestion({
    id: 'ph45-med-3',
    topic_id: NODE_MED,
    question_text: 'The observations 6, 8, x, x + 2, 15, 18 are arranged in ascending order. If their median is 12, find x.',
    options: ['10', '11', '12', '13'],
    correctIndex: 1,
    explanation: 'Median = (x + x + 2) / 2 = x + 1 = 12 => x = 11.',
    difficulty: 'easy',
    tags: [TAG_MED],
  }),
  makeQuestion({
    id: 'ph45-med-4',
    topic_id: NODE_MED,
    question_text: 'Find the median of the first 10 prime numbers.',
    options: ['11', '12', '13', '14'],
    correctIndex: 1,
    explanation: 'First 10 primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. Median = (11 + 13) / 2 = 12.',
    difficulty: 'easy',
    tags: [TAG_MED],
  }),
  makeQuestion({
    id: 'ph45-med-pyq-1',
    topic_id: NODE_MED,
    question_text: 'For a moderately skewed distribution, if Mean = 26 and Mode = 20, find the Median using the empirical relation.',
    options: ['22', '23', '24', '25'],
    correctIndex: 2,
    explanation: 'Mode = 3(Median) - 2(Mean) => 20 = 3(Median) - 52 => 3(Median) = 72 => Median = 24.',
    difficulty: 'easy',
    tags: [TAG_MED, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph45-med-pyq-2',
    topic_id: NODE_MED,
    question_text: 'Find the median of the data: 3, 1, 5, 6, 3, 4, 5, 3, 7.',
    options: ['3', '4', '4.5', '5'],
    correctIndex: 1,
    explanation: 'Sorted (9 terms): 1, 3, 3, 3, 4, 5, 5, 6, 7. The 5th term is 4.',
    difficulty: 'easy',
    tags: [TAG_MED, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Mode (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph45-mode-1',
    topic_id: NODE_MODE,
    question_text: 'Find the mode of the data: 4, 7, 5, 7, 8, 7, 9, 4, 6.',
    options: ['4', '5', '7', '8'],
    correctIndex: 2,
    explanation: '7 appears 3 times, more frequently than any other value, so Mode = 7.',
    difficulty: 'easy',
    tags: [TAG_MODE],
  }),
  makeQuestion({
    id: 'ph45-mode-2',
    topic_id: NODE_MODE,
    question_text: 'Using the empirical formula (Mode = 3 Median − 2 Mean), find the Mode if Mean = 30 and Median = 32.',
    options: ['31', '33', '34', '36'],
    correctIndex: 3,
    explanation: 'Mode = 3(32) - 2(30) = 96 - 60 = 36.',
    difficulty: 'easy',
    tags: [TAG_MODE],
  }),
  makeQuestion({
    id: 'ph45-mode-3',
    topic_id: NODE_MODE,
    question_text: 'For the dataset 2, 3, 5, 3, 7, 5, x, 2, 5, 3, if the unique mode is 3, what must be the value of x?',
    options: ['2', '3', '5', '7'],
    correctIndex: 1,
    explanation: 'Without x, both 3 and 5 appear 3 times. For 3 to be the unique mode, x must be 3.',
    difficulty: 'easy',
    tags: [TAG_MODE],
  }),
  makeQuestion({
    id: 'ph45-mode-4',
    topic_id: NODE_MODE,
    question_text: 'In a grouped frequency distribution, the modal class is 20–30 with f1 = 20 (modal frequency), f0 = 12 (preceding), f2 = 12 (succeeding), and class width h = 10. Find the Mode.',
    options: ['22.5', '24', '25', '26.5'],
    correctIndex: 2,
    explanation: 'Mode = 20 + [(20 - 12) / (40 - 12 - 12)] × 10 = 20 + (8 / 16) × 10 = 25.',
    difficulty: 'medium',
    tags: [TAG_MODE],
  }),
  makeQuestion({
    id: 'ph45-mode-pyq-1',
    topic_id: NODE_MODE,
    question_text: 'What is the sum of the Mean, Median, and Mode of the data: 2, 3, 5, 3, 7?',
    options: ['9', '10', '11', '12'],
    correctIndex: 1,
    explanation: 'Sorted: 2, 3, 3, 5, 7. Mean = 20/5 = 4; Median = 3; Mode = 3. Sum = 4 + 3 + 3 = 10.',
    difficulty: 'easy',
    tags: [TAG_MODE, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph45-mode-pyq-2',
    topic_id: NODE_MODE,
    question_text: 'If the difference between the Mode and Mean of a distribution is 18, find the difference between the Median and Mean (using Mode = 3 Median − 2 Mean).',
    options: ['4', '6', '9', '12'],
    correctIndex: 1,
    explanation: 'Mode - Mean = 3(Median - Mean) => 18 = 3(Median - Mean) => Median - Mean = 6.',
    difficulty: 'medium',
    tags: [TAG_MODE, TAG_PYQ],
    source: 'SSC CHSL 2022',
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

console.log(`Phase 45 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
