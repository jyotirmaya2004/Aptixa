import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_DS = '49760f63-c8eb-57f7-9497-7637a490b482';
const NODE_QC = '5c807d7b-0a05-5159-9e38-3dd86b3a3b17';
const NODE_LWE = 'b843cb1f-f221-5cc4-b79d-ff57121aeaa6';

const LESSONS = [
  {
    id: 'lesson-reason-data-sufficiency',
    course_node_id: NODE_DS,
    title: 'Data Sufficiency Analysis: Uniqueness & Independent Statement Testing',
    slug: 'data-sufficiency-reasoning',
    summary: 'Evaluate Statements I and II independently without cross-contamination, and recognize unique-value vs multiple-value traps.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ds-1',
        title: 'The Golden Rule: Test I Alone, Then II Alone (Forget I!)',
        content: 'First check Statement I completely on its own. Then ERASE Statement I from memory and check Statement II completely on its own! Only combine I + II if NEITHER alone is sufficient.',
      },
      {
        id: 'sec-ds-2',
        title: 'Uniqueness Trap (x^2 = 16)',
        content: '"What is the value of x?" requires a SINGLE unique value! Statement "x^2 = 16" gives x = +4 or -4, so it is NOT sufficient by itself unless another constraint (like x > 0) locks one value.',
      },
    ],
    methods: [
      {
        id: 'meth-ds-1',
        name: 'Yes/No Consistency Check',
        description: 'For Yes/No questions like "Is n even?", a statement is sufficient if it forces ALWAYS Yes OR ALWAYS No — never "sometimes Yes, sometimes No".',
      },
    ],
    tricks: [
      {
        id: 'trick-ds-1',
        title: 'Do Not Over-Calculate',
        content: 'You only need to know WHETHER a unique answer exists, not compute the final decimal — stop as soon as you have N independent equations for N unknowns!',
      },
    ],
    examples: [
      {
        id: 'ex-ds-1',
        problem: 'What is integer x? I. x^2 = 16. II. x > 0.',
        solution: 'I gives ±4 (not unique). II gives infinitely many. Together: x = 4 => Both needed.',
      },
    ],
  },
  {
    id: 'lesson-reason-quant-comparisons',
    course_node_id: NODE_QC,
    title: 'Quantitative Comparisons: Boundary Cases (0, 1, Negatives, Fractions)',
    slug: 'quantitative-comparisons',
    summary: 'Test strategic edge-case values (-2, -1/2, 0, 1/2, 2) to expose "Cannot be determined" vs true inequalities.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-qc-1',
        title: 'The 5-Zone Test Protocol',
        content: 'When comparing algebraic quantities with an unconstrained variable x, test values from all 5 zones: negative < -1 (-2), negative fraction (-1/2), 0, positive fraction (1/2), positive > 1 (2). If ONE test gives A > B and another gives A < B, answer is "Cannot be determined"!',
      },
      {
        id: 'sec-qc-2',
        title: 'Fraction Behavior Between 0 and 1',
        content: 'For 0 < p < 1 (like 0.5): squaring or cubing makes the number SMALLER (0.5^3 = 0.125 < 0.5^2 = 0.25)!',
      },
    ],
    methods: [
      {
        id: 'meth-qc-1',
        name: '20%-of-150 = 15%-of-200 Symmetry',
        description: 'Use a% of b = b% of a (and factor-swap products) to spot equalities in 2 seconds without multiplying.',
      },
    ],
    tricks: [
      {
        id: 'trick-qc-1',
        title: 'Adding +1 Pulls Fractions Toward 1',
        content: 'If a > b > 0 (so a/b > 1), then (a+1)/(b+1) is closer to 1, meaning a/b > (a+1)/(b+1) ALWAYS!',
      },
    ],
    examples: [
      {
        id: 'ex-qc-1',
        problem: 'Compare x^2 and x^3 for x != 0.',
        solution: 'At x = 2: 4 < 8. At x = -2: 4 > -8. Cannot be determined.',
      },
    ],
  },
  {
    id: 'lesson-reason-word-puzzles',
    course_node_id: NODE_LWE,
    title: 'Logical Word Equations & Puzzles: Heads-Legs, Climbing & Marking',
    slug: 'logical-word-equations',
    summary: 'Crack classic aptitude puzzles (hens-cows, climbing snail, negative marking, exponential doubling) with 1-line mental shortcuts.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-lwe-1',
        title: 'Heads & Legs / Penalty Marking Shortcut',
        content: 'Hens (2 legs) & Cows (4 legs): assume ALL are hens (2 × Heads legs); the extra legs belong to cows at +2 per cow => Cows = (Legs - 2×Heads)/2! Same logic for quiz marking: Wrong = (Max Score - Actual Score) / (Correct_pts + Penalty_pts).',
      },
      {
        id: 'sec-lwe-2',
        title: 'Slippery Wall Climbing & Doubling Traps',
        content: 'Climbing +U up and -D down to reach height H: subtract the final climb U FIRST ((H - U) / (U - D)), then add 1 final day! Exponential doubling: if full at T, half-full at (T - 1).',
      },
    ],
    methods: [
      {
        id: 'meth-lwe-1',
        name: 'All-Baseline Deviation Method',
        description: 'Assume 100% of items are of the smaller type, find the gap to the given total, and divide by the per-item difference.',
      },
    ],
    tricks: [
      {
        id: 'trick-lwe-1',
        title: 'Parallel Worker Rate Invariance',
        content: 'If 5 cats catch 5 mice in 5 minutes, 1 cat catches 1 mouse in 5 minutes — so 100 cats working in parallel catch 100 mice in 5 minutes!',
      },
    ],
    examples: [
      {
        id: 'ex-lwe-1',
        problem: '50 heads and 140 legs (hens and cows). How many cows?',
        solution: 'Cows = (140 - 2×50) / 2 = 40 / 2 = 20 cows.',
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

const TAG_DS = { id: 'tag-data-sufficiency', name: 'Data Sufficiency Analysis', slug: 'data-sufficiency-reasoning' };
const TAG_QC = { id: 'tag-quant-comparisons', name: 'Quantitative Comparisons', slug: 'quantitative-comparisons' };
const TAG_LWE = { id: 'tag-logical-word-puzzles', name: 'Logical Word Equations & Puzzles', slug: 'logical-word-equations' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Data Sufficiency Analysis (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph52-ds-1',
    topic_id: NODE_DS,
    question_text: 'Question: What is the value of integer x?\nStatement I: x² = 16\nStatement II: x > 0',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both Statements I and II together are needed',
      'Either Statement I alone or Statement II alone is sufficient',
    ],
    correctIndex: 2,
    explanation: 'Statement I gives x = ±4 (not unique). Statement II gives infinitely many values. Together, x = 4 uniquely.',
    difficulty: 'easy',
    tags: [TAG_DS],
  }),
  makeQuestion({
    id: 'ph52-ds-2',
    topic_id: NODE_DS,
    question_text: 'Question: What is the area of a square?\nStatement I: Its perimeter is 24 cm.\nStatement II: Its diagonal is 6√2 cm.',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both Statements I and II together are needed',
      'Either Statement I alone or Statement II alone is sufficient',
    ],
    correctIndex: 3,
    explanation: 'Statement I gives side = 24/4 = 6 cm (area = 36 cm²). Statement II gives side = 6 cm (area = 36 cm²). Either alone is sufficient.',
    difficulty: 'easy',
    tags: [TAG_DS],
  }),
  makeQuestion({
    id: 'ph52-ds-3',
    topic_id: NODE_DS,
    question_text: 'Question: Is the integer n even?\nStatement I: n² is even.\nStatement II: 3n + 1 is odd.',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both Statements I and II together are needed',
      'Either Statement I alone or Statement II alone is sufficient',
    ],
    correctIndex: 3,
    explanation: 'From I, if n² is even for integer n, n must be even. From II, 3n + 1 odd => 3n even => n even. Either alone is sufficient.',
    difficulty: 'medium',
    tags: [TAG_DS],
  }),
  makeQuestion({
    id: 'ph52-ds-4',
    topic_id: NODE_DS,
    question_text: 'Question: What is the present age of Riya?\nStatement I: Riya is 4 years younger than Priya.\nStatement II: The ratio of Riya\'s age to Priya\'s age is 5 : 6.',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both Statements I and II together are needed',
      'Either Statement I alone or Statement II alone is sufficient',
    ],
    correctIndex: 2,
    explanation: 'I gives P - R = 4; II gives R : P = 5 : 6. Combining both: 1 unit = 4 => Riya = 20 years.',
    difficulty: 'easy',
    tags: [TAG_DS],
  }),
  makeQuestion({
    id: 'ph52-ds-pyq-1',
    topic_id: NODE_DS,
    question_text: 'Question: In a class of 40 students, how many boys are there?\nStatement I: 60% of the students are girls.\nStatement II: The ratio of boys to girls is 2 : 3.',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both Statements I and II together are needed',
      'Either Statement I alone or Statement II alone is sufficient',
    ],
    correctIndex: 3,
    explanation: 'From I: boys = 40% of 40 = 16. From II: boys = (2/5) × 40 = 16. Either statement alone is sufficient.',
    difficulty: 'easy',
    tags: [TAG_DS, TAG_PYQ],
    source: 'CAT / GMAT Practice Archive',
  }),
  makeQuestion({
    id: 'ph52-ds-pyq-2',
    topic_id: NODE_DS,
    question_text: 'Question: What is the speed of a train?\nStatement I: The train crosses a pole in 10 seconds.\nStatement II: The train crosses a 150 m long platform in 25 seconds.',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both Statements I and II together are needed',
      'Even both statements together are not sufficient',
    ],
    correctIndex: 2,
    explanation: 'Neither alone gives both length and speed. Together: extra 15 seconds covers 150 m => speed = 150/15 = 10 m/s.',
    difficulty: 'easy',
    tags: [TAG_DS, TAG_PYQ],
    source: 'IBPS PO Practice Archive',
  }),

  // Quantitative Comparisons (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph52-qc-1',
    topic_id: NODE_QC,
    question_text: 'Given x > 1, compare:\nQuantity A: x²\nQuantity B: x',
    options: [
      'Quantity A > Quantity B',
      'Quantity A < Quantity B',
      'Quantity A = Quantity B',
      'Relationship cannot be determined',
    ],
    correctIndex: 0,
    explanation: 'For any x > 1, x² - x = x(x - 1) > 0, so Quantity A > Quantity B always.',
    difficulty: 'easy',
    tags: [TAG_QC],
  }),
  makeQuestion({
    id: 'ph52-qc-2',
    topic_id: NODE_QC,
    question_text: 'Compare:\nQuantity A: (0.5)³\nQuantity B: (0.5)²',
    options: [
      'Quantity A > Quantity B',
      'Quantity A < Quantity B',
      'Quantity A = Quantity B',
      'Relationship cannot be determined',
    ],
    correctIndex: 1,
    explanation: '(0.5)³ = 0.125 and (0.5)² = 0.25. Thus Quantity A < Quantity B.',
    difficulty: 'easy',
    tags: [TAG_QC],
  }),
  makeQuestion({
    id: 'ph52-qc-3',
    topic_id: NODE_QC,
    question_text: 'Given x ≠ 0 (x is a real number), compare:\nQuantity A: x²\nQuantity B: x³',
    options: [
      'Quantity A > Quantity B',
      'Quantity A < Quantity B',
      'Quantity A = Quantity B',
      'Relationship cannot be determined',
    ],
    correctIndex: 3,
    explanation: 'For x = 2, x² = 4 < x³ = 8. For x = -2, x² = 4 > x³ = -8. Therefore, relationship cannot be determined.',
    difficulty: 'easy',
    tags: [TAG_QC],
  }),
  makeQuestion({
    id: 'ph52-qc-4',
    topic_id: NODE_QC,
    question_text: 'Compare:\nQuantity A: 20% of 150\nQuantity B: 15% of 200',
    options: [
      'Quantity A > Quantity B',
      'Quantity A < Quantity B',
      'Quantity A = Quantity B',
      'Relationship cannot be determined',
    ],
    correctIndex: 2,
    explanation: '20% of 150 = 30 and 15% of 200 = 30. Hence Quantity A = Quantity B.',
    difficulty: 'easy',
    tags: [TAG_QC],
  }),
  makeQuestion({
    id: 'ph52-qc-pyq-1',
    topic_id: NODE_QC,
    question_text: 'Compare:\nQuantity A: Perimeter of a square of area 49 cm²\nQuantity B: Perimeter of a rectangle of sides 6 cm and 8 cm',
    options: [
      'Quantity A > Quantity B',
      'Quantity A < Quantity B',
      'Quantity A = Quantity B',
      'Relationship cannot be determined',
    ],
    correctIndex: 2,
    explanation: 'Square side = 7 cm => perimeter = 28 cm. Rectangle perimeter = 2(6 + 8) = 28 cm. Hence Quantity A = Quantity B.',
    difficulty: 'easy',
    tags: [TAG_QC, TAG_PYQ],
    source: 'GRE / Placement Archive',
  }),
  makeQuestion({
    id: 'ph52-qc-pyq-2',
    topic_id: NODE_QC,
    question_text: 'Given a > b > 0, compare:\nQuantity A: a / b\nQuantity B: (a + 1) / (b + 1)',
    options: [
      'Quantity A > Quantity B',
      'Quantity A < Quantity B',
      'Quantity A = Quantity B',
      'Relationship cannot be determined',
    ],
    correctIndex: 0,
    explanation: 'Since a > b > 0, a/b - (a+1)/(b+1) = (a - b) / [b(b + 1)] > 0. Thus Quantity A > Quantity B.',
    difficulty: 'medium',
    tags: [TAG_QC, TAG_PYQ],
    source: 'CAT / Placement Archive',
  }),

  // Logical Word Equations & Puzzles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph52-lwe-1',
    topic_id: NODE_LWE,
    question_text: 'In a farm of hens and cows, there are 50 heads and 140 legs in total. How many cows are there?',
    options: ['15', '20', '25', '30'],
    correctIndex: 1,
    explanation: 'Cows = (Legs - 2 × Heads) / 2 = (140 - 100) / 2 = 20 cows.',
    difficulty: 'easy',
    tags: [TAG_LWE],
  }),
  makeQuestion({
    id: 'ph52-lwe-2',
    topic_id: NODE_LWE,
    question_text: 'A snail climbs 3 m up a slippery wall every day and slips 2 m down every night. If the wall is 10 m high, on which day will the snail reach the top?',
    options: ['Day 7', 'Day 8', 'Day 9', 'Day 10'],
    correctIndex: 1,
    explanation: 'Net gain is 1 m/day for the first 7 days (reaches 7 m). On Day 8 it climbs +3 m to reach 10 m (the top) before night.',
    difficulty: 'medium',
    tags: [TAG_LWE],
  }),
  makeQuestion({
    id: 'ph52-lwe-3',
    topic_id: NODE_LWE,
    question_text: 'In a 10-question quiz, +4 marks are awarded for each correct answer and −1 mark for each wrong answer. A student attempts all 10 questions and scores 25 marks. How many questions did they answer correctly?',
    options: ['6', '7', '8', '9'],
    correctIndex: 1,
    explanation: 'Max score = 40. Each wrong answer loses 4 - (-1) = 5 marks. Total lost = 40 - 25 = 15 => wrong = 15/5 = 3 => correct = 10 - 3 = 7.',
    difficulty: 'easy',
    tags: [TAG_LWE],
  }),
  makeQuestion({
    id: 'ph52-lwe-4',
    topic_id: NODE_LWE,
    question_text: 'If 5 cats catch 5 mice in 5 minutes, how many minutes will 100 cats take to catch 100 mice (working at the same rate)?',
    options: ['1 minute', '5 minutes', '20 minutes', '100 minutes'],
    correctIndex: 1,
    explanation: 'Each cat catches 1 mouse in 5 minutes, so 100 cats working in parallel catch 100 mice in 5 minutes.',
    difficulty: 'easy',
    tags: [TAG_LWE],
  }),
  makeQuestion({
    id: 'ph52-lwe-pyq-1',
    topic_id: NODE_LWE,
    question_text: 'A bouquet has roses and lilies totaling 30 flowers. If there are 6 more roses than lilies, how many roses are in the bouquet?',
    options: ['12', '16', '18', '24'],
    correctIndex: 2,
    explanation: 'Roses = (30 + 6) / 2 = 18.',
    difficulty: 'easy',
    tags: [TAG_LWE, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph52-lwe-pyq-2',
    topic_id: NODE_LWE,
    question_text: 'A bacterial colony doubles in size every minute. If a jar is completely full at 60 minutes, at what minute was the jar HALF full?',
    options: ['30 minutes', '50 minutes', '58 minutes', '59 minutes'],
    correctIndex: 3,
    explanation: 'Since it doubles every minute, it was half full one minute before 60 minutes, i.e., at 59 minutes.',
    difficulty: 'easy',
    tags: [TAG_LWE, TAG_PYQ],
    source: 'Placement Puzzle Archive',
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

console.log(`Phase 52 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
