import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_NUM = '4a6835c3-6e54-5a45-bc39-f7fa00a04901';
const NODE_UNIT = 'cc677000-5c90-55db-9cf6-ab7c9962a0e4';
const NODE_UNI = '841927e1-7c6c-58ec-88e4-53f49f7eaf8f';
const NODE_MOPS = 'baabc65e-48c2-523c-83cb-c266d9156edb';

const LESSONS = [
  {
    id: 'lesson-quant-problems-numbers',
    course_node_id: NODE_NUM,
    title: 'Problems on Numbers: Two-Digit Place Value & Sum-Difference',
    slug: 'problems-on-numbers',
    summary: 'Translate word problems into clean algebraic equations, use instant sum-difference formulas, and solve digit-reversal problems.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-num-1',
        title: 'Sum-Difference & Two-Digit Representation',
        content: 'If x + y = S and x - y = D, then x = (S + D)/2 and y = (S - D)/2. A two-digit number with tens digit t and units digit u is 10t + u; its reverse is 10u + t.',
      },
      {
        id: 'sec-num-2',
        title: 'Digit-Reversal Identities',
        content: 'Sum of a 2-digit number and its reverse = 11(t + u), ALWAYS divisible by 11. Difference = 9|t - u|, ALWAYS divisible by 9.',
      },
    ],
    methods: [
      {
        id: 'meth-num-1',
        name: '11-and-9 Reversal Shortcut',
        description: 'Divide the sum of original + reversed number by 11 to get (t + u), or divide their difference by 9 to get |t - u|.',
      },
    ],
    tricks: [
      {
        id: 'trick-num-1',
        title: 'Reciprocal Sum Recognition',
        content: 'If x + 1/x = (a^2 + b^2)/(ab), then x is immediately a/b or b/a. E.g., 10/3 = 3 + 1/3 => x = 3 or 1/3.',
      },
    ],
    examples: [
      {
        id: 'ex-num-1',
        problem: 'A two-digit number exceeds the sum of its digits by 27. Find its tens digit.',
        solution: '(10t + u) - (t + u) = 9t = 27 => t = 3.',
      },
    ],
  },
  {
    id: 'lesson-quant-problems-units',
    course_node_id: NODE_UNIT,
    title: 'Problems on Units: Metric Conversions, Speed & Area Scaling',
    slug: 'problems-on-units',
    summary: 'Convert fluently between km/h and m/s, litres and cubic cm, hectares and sq. metres, and time/length units without conversion traps.',
    duration_minutes: 10,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-unit-1',
        title: 'Speed & Time Conversions',
        content: 'km/h to m/s: multiply by 5/18. m/s to km/h: multiply by 18/5. Always convert mixed time like 2 hrs 30 mins into hours (2.5 hrs) before dividing.',
      },
      {
        id: 'sec-unit-2',
        title: 'Area & Volume Standards',
        content: '1 hectare = 10,000 m^2 = 100 m × 100 m. 1 litre = 1,000 cm^3. 1 m^3 = 1,000 litres. 1 foot = 12 inches = 30.48 cm (1 inch = 2.54 cm).',
      },
    ],
    methods: [
      {
        id: 'meth-unit-1',
        name: 'Dimensional Cancellation Chain',
        description: 'Write units next to every factor and cancel numerator-denominator pairs sequentially so you never multiply when you should divide.',
      },
    ],
    tricks: [
      {
        id: 'trick-unit-1',
        title: '18 km/h = 5 m/s Anchor',
        content: 'Remember 18 km/h = 5 m/s: then 36 -> 10, 54 -> 15, 72 -> 20, 90 -> 25, 108 -> 30 m/s!',
      },
    ],
    examples: [
      {
        id: 'ex-unit-1',
        problem: 'A plot is 50 m × 40 m. Find its area in hectares.',
        solution: 'Area = 2,000 m^2 = 2,000 / 10,000 = 0.2 hectares.',
      },
    ],
  },
  {
    id: 'lesson-quant-unitary-method',
    course_node_id: NODE_UNI,
    title: 'Unitary Method & Chain Rule (MDH Formula)',
    slug: 'unitary-method',
    summary: 'Solve direct and inverse proportion problems, garrison food-provision shifts, and multi-variable M1×D1×H1 = M2×D2×H2 chain rules.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-uni-1',
        title: 'Direct vs Inverse Variation',
        content: 'Cost scales directly with quantity (Cost1 / Q1 = Cost2 / Q2). Workers and Days scale inversely for the same work (M1 × D1 = M2 × D2).',
      },
      {
        id: 'sec-uni-2',
        title: 'Chain Rule (MDH / W)',
        content: 'For Men (M), Days (D), Hours/day (H), and Work done (W): (M1 × D1 × H1) / W1 = (M2 × D2 × H2) / W2.',
      },
    ],
    methods: [
      {
        id: 'meth-uni-1',
        name: 'Remaining-Provision Man-Days',
        description: 'For garrison/camp food problems, subtract elapsed days FIRST, multiply remaining days by initial soldiers, then divide by the new soldier count.',
      },
    ],
    tricks: [
      {
        id: 'trick-uni-1',
        title: 'Unit-Rate First',
        content: 'Compute the value of 1 unit (1 pen, 1 man-day, 1 litre) mentally before scaling to the target quantity.',
      },
    ],
    examples: [
      {
        id: 'ex-uni-1',
        problem: '15 men working 8 h/day finish in 20 days. How many days for 20 men working 6 h/day?',
        solution: '15 × 8 × 20 = 20 × 6 × D => D = (15 × 8) / 6 = 20 days.',
      },
    ],
  },
  {
    id: 'lesson-quant-mathematical-operations',
    course_node_id: NODE_MOPS,
    title: 'Mathematical Operations: Symbol Substitution & Sign Swaps',
    slug: 'mathematical-operations',
    summary: 'Decode symbol-replacement equations, test sign-interchange options rapidly using divisibility filters, and crack custom operators.',
    duration_minutes: 11,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-mops-1',
        title: 'Symbol Replacement & BODMAS',
        content: 'First rewrite the entire expression with the decoded standard operators (+, −, ×, ÷) — never evaluate left-to-right before replacing! Then apply strict BODMAS.',
      },
      {
        id: 'sec-mops-2',
        title: 'Sign-Interchange Elimination',
        content: 'When testing which two signs to swap to match an integer RHS, check the division sign (÷) FIRST: any swap that creates a non-integer fraction can be eliminated immediately.',
      },
    ],
    methods: [
      {
        id: 'meth-mops-1',
        name: 'Divisibility-First Option Filter',
        description: 'Look at a ÷ b after a candidate swap: if a is not divisible by b (and no adjacent multiplication clears the denominator), skip that option immediately.',
      },
    ],
    tricks: [
      {
        id: 'trick-mops-1',
        title: 'Custom Operator Pattern Hunt',
        content: 'For puzzles like a @ b = c, test (a^2 ± b^2), (a × b ± (a + b)), and (a/b × k) on the first two examples before solving the target.',
      },
    ],
    examples: [
      {
        id: 'ex-mops-1',
        problem: 'If P=÷, Q=×, R=+, S=−, evaluate 18 Q 12 P 4 R 5 S 6.',
        solution: '18 × 12 ÷ 4 + 5 - 6 = 18 × 3 + 5 - 6 = 54 - 1 = 53.',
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

const TAG_NUM = { id: 'tag-problems-numbers', name: 'Problems on Numbers', slug: 'problems-on-numbers' };
const TAG_UNIT = { id: 'tag-problems-units', name: 'Problems on Units', slug: 'problems-on-units' };
const TAG_UNI = { id: 'tag-unitary-method', name: 'Unitary Method', slug: 'unitary-method' };
const TAG_MOPS = { id: 'tag-mathematical-operations', name: 'Mathematical Operations', slug: 'mathematical-operations' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Problems on Numbers (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph24-num-1',
    topic_id: NODE_NUM,
    question_text: 'The sum of two numbers is 45 and their difference is 9. Find the product of the two numbers.',
    options: ['468', '486', '504', '512'],
    correctIndex: 1,
    explanation: 'Numbers are (45+9)/2 = 27 and (45-9)/2 = 18. Product = 27 × 18 = 486.',
    difficulty: 'easy',
    tags: [TAG_NUM],
  }),
  makeQuestion({
    id: 'ph24-num-2',
    topic_id: NODE_NUM,
    question_text: 'A two-digit number exceeds the sum of its digits by 27. What is the tens digit of the number?',
    options: ['2', '3', '4', '9'],
    correctIndex: 1,
    explanation: '(10t + u) - (t + u) = 9t = 27 => t = 3.',
    difficulty: 'easy',
    tags: [TAG_NUM],
  }),
  makeQuestion({
    id: 'ph24-num-3',
    topic_id: NODE_NUM,
    question_text: 'The sum of a number (greater than 1) and its reciprocal is 10/3. Find the number.',
    options: ['2', '3', '4', '5'],
    correctIndex: 1,
    explanation: '3 + 1/3 = 10/3, so the number greater than 1 is 3.',
    difficulty: 'easy',
    tags: [TAG_NUM],
  }),
  makeQuestion({
    id: 'ph24-num-4',
    topic_id: NODE_NUM,
    question_text: 'If 3/5 of a number exceeds its 2/7 by 44, find the number.',
    options: ['105', '120', '140', '175'],
    correctIndex: 2,
    explanation: '(3/5 - 2/7)x = (11/35)x = 44 => x = 44 × 35 / 11 = 140.',
    difficulty: 'easy',
    tags: [TAG_NUM],
  }),
  makeQuestion({
    id: 'ph24-num-pyq-1',
    topic_id: NODE_NUM,
    question_text: 'When a two-digit number is reversed and added to the original number, the sum is 121. If the digits differ by 3, find the larger of the two possible numbers.',
    options: ['47', '65', '74', '83'],
    correctIndex: 2,
    explanation: '11(t + u) = 121 => t + u = 11. With |t - u| = 3, digits are 7 and 4 => larger number = 74.',
    difficulty: 'medium',
    tags: [TAG_NUM, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph24-num-pyq-2',
    topic_id: NODE_NUM,
    question_text: 'The sum of the squares of three consecutive positive integers is 110. Find the middle integer.',
    options: ['5', '6', '7', '8'],
    correctIndex: 1,
    explanation: '5^2 + 6^2 + 7^2 = 25 + 36 + 49 = 110. Middle integer = 6.',
    difficulty: 'easy',
    tags: [TAG_NUM, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Problems on Units (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph24-unit-1',
    topic_id: NODE_UNIT,
    question_text: 'Convert a speed of 72 km/h into metres per second (m/s).',
    options: ['15 m/s', '18 m/s', '20 m/s', '25 m/s'],
    correctIndex: 2,
    explanation: '72 × (5/18) = 4 × 5 = 20 m/s.',
    difficulty: 'easy',
    tags: [TAG_UNIT],
  }),
  makeQuestion({
    id: 'ph24-unit-2',
    topic_id: NODE_UNIT,
    question_text: 'How many cubic centimetres (cm³) are there in 2.5 litres?',
    options: ['250 cm³', '1,250 cm³', '2,500 cm³', '25,000 cm³'],
    correctIndex: 2,
    explanation: '1 litre = 1,000 cm³, so 2.5 litres = 2,500 cm³.',
    difficulty: 'easy',
    tags: [TAG_UNIT],
  }),
  makeQuestion({
    id: 'ph24-unit-3',
    topic_id: NODE_UNIT,
    question_text: 'A rectangular plot measures 50 m × 40 m. What is its area in hectares? (1 hectare = 10,000 m²)',
    options: ['0.02 hectares', '0.2 hectares', '2 hectares', '20 hectares'],
    correctIndex: 1,
    explanation: 'Area = 50 × 40 = 2,000 m². In hectares = 2,000 / 10,000 = 0.2 hectares.',
    difficulty: 'easy',
    tags: [TAG_UNIT],
  }),
  makeQuestion({
    id: 'ph24-unit-4',
    topic_id: NODE_UNIT,
    question_text: 'A train covers 180 km in 2 hours 30 minutes. What is its speed in m/s?',
    options: ['15 m/s', '18 m/s', '20 m/s', '24 m/s'],
    correctIndex: 2,
    explanation: 'Speed = 180 / 2.5 = 72 km/h = 72 × 5/18 = 20 m/s.',
    difficulty: 'easy',
    tags: [TAG_UNIT],
  }),
  makeQuestion({
    id: 'ph24-unit-pyq-1',
    topic_id: NODE_UNIT,
    question_text: 'Express 45 minutes as a fraction of one day (24 hours).',
    options: ['1/24', '1/32', '1/36', '1/48'],
    correctIndex: 1,
    explanation: '45 / (24 × 60) = 3 / (24 × 4) = 1/32.',
    difficulty: 'easy',
    tags: [TAG_UNIT, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),
  makeQuestion({
    id: 'ph24-unit-pyq-2',
    topic_id: NODE_UNIT,
    question_text: 'If 1 inch = 2.54 cm, how many centimetres are there in 1 foot (12 inches)?',
    options: ['25.4 cm', '30.04 cm', '30.48 cm', '32.48 cm'],
    correctIndex: 2,
    explanation: '12 × 2.54 = 30.48 cm.',
    difficulty: 'easy',
    tags: [TAG_UNIT, TAG_PYQ],
    source: 'RRB Group D 2022',
  }),

  // Unitary Method (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph24-uni-1',
    topic_id: NODE_UNI,
    question_text: 'If 15 pens cost ₹180, how much will 23 pens cost?',
    options: ['₹264', '₹276', '₹288', '₹299'],
    correctIndex: 1,
    explanation: 'Cost of 1 pen = 180 / 15 = ₹12. Cost of 23 pens = 23 × 12 = ₹276.',
    difficulty: 'easy',
    tags: [TAG_UNI],
  }),
  makeQuestion({
    id: 'ph24-uni-2',
    topic_id: NODE_UNI,
    question_text: '12 men can complete a piece of work in 15 days. In how many days can 18 men complete the same work?',
    options: ['8 days', '9 days', '10 days', '12 days'],
    correctIndex: 2,
    explanation: 'M1 × D1 = M2 × D2 => 12 × 15 = 18 × D2 => D2 = 180 / 18 = 10 days.',
    difficulty: 'easy',
    tags: [TAG_UNI],
  }),
  makeQuestion({
    id: 'ph24-uni-3',
    topic_id: NODE_UNI,
    question_text: 'A garrison of 400 soldiers has provisions for 30 days. After 10 days, 100 more soldiers join. How many days will the remaining provisions last?',
    options: ['14 days', '15 days', '16 days', '18 days'],
    correctIndex: 2,
    explanation: 'Remaining food = 400 × (30 - 10) = 8,000 soldier-days. For 500 soldiers: 8,000 / 500 = 16 days.',
    difficulty: 'medium',
    tags: [TAG_UNI],
  }),
  makeQuestion({
    id: 'ph24-uni-4',
    topic_id: NODE_UNI,
    question_text: 'If 8 workers earn ₹4,800 in 6 days, how much will 10 workers earn in 5 days at the same wage rate?',
    options: ['₹4,500', '₹4,800', '₹5,000', '₹5,500'],
    correctIndex: 2,
    explanation: 'Wage per worker-day = 4800 / (8 × 6) = ₹100. For 10 × 5 = 50 worker-days => ₹5,000.',
    difficulty: 'easy',
    tags: [TAG_UNI],
  }),
  makeQuestion({
    id: 'ph24-uni-pyq-1',
    topic_id: NODE_UNI,
    question_text: '15 men working 8 hours a day finish a job in 20 days. How many days will 20 men working 6 hours a day take to finish the same job?',
    options: ['16 days', '18 days', '20 days', '24 days'],
    correctIndex: 2,
    explanation: '15 × 8 × 20 = 20 × 6 × D => D = (15 × 8) / 6 = 20 days.',
    difficulty: 'medium',
    tags: [TAG_UNI, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph24-uni-pyq-2',
    topic_id: NODE_UNI,
    question_text: 'A car uses 18 litres of petrol to travel 270 km. How many litres of petrol will it need to travel 420 km?',
    options: ['24 litres', '26 litres', '28 litres', '30 litres'],
    correctIndex: 2,
    explanation: 'Mileage = 270 / 18 = 15 km/litre. Petrol for 420 km = 420 / 15 = 28 litres.',
    difficulty: 'easy',
    tags: [TAG_UNI, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Mathematical Operations (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph24-mops-1',
    topic_id: NODE_MOPS,
    question_text: 'If "+" means "×", "−" means "÷", "×" means "−", and "÷" means "+", evaluate: 16 ÷ 4 + 5 − 2 × 6.',
    options: ['16', '18', '20', '24'],
    correctIndex: 2,
    explanation: 'Decoded: 16 + 4 × 5 ÷ 2 - 6 = 16 + 10 - 6 = 20.',
    difficulty: 'easy',
    tags: [TAG_MOPS],
  }),
  makeQuestion({
    id: 'ph24-mops-2',
    topic_id: NODE_MOPS,
    question_text: 'Which two signs should be interchanged to make the equation correct: 10 + 12 ÷ 3 − 2 × 4 = 14?',
    options: ['+ and −', '÷ and ×', '+ and ×', '− and ÷'],
    correctIndex: 0,
    explanation: 'Swapping + and − gives 10 − 12 ÷ 3 + 2 × 4 = 10 − 4 + 8 = 14.',
    difficulty: 'medium',
    tags: [TAG_MOPS],
  }),
  makeQuestion({
    id: 'ph24-mops-3',
    topic_id: NODE_MOPS,
    question_text: 'If A denotes addition, B denotes multiplication, C denotes subtraction, and D denotes division, find: 48 D 6 B 3 A 10 C 5.',
    options: ['25', '27', '29', '31'],
    correctIndex: 2,
    explanation: '48 ÷ 6 × 3 + 10 - 5 = 8 × 3 + 10 - 5 = 24 + 5 = 29.',
    difficulty: 'easy',
    tags: [TAG_MOPS],
  }),
  makeQuestion({
    id: 'ph24-mops-4',
    topic_id: NODE_MOPS,
    question_text: 'If 5 @ 3 = 16, 7 @ 4 = 33, and 9 @ 5 = 56, what is 8 @ 6?',
    options: ['24', '26', '28', '32'],
    correctIndex: 2,
    explanation: 'Rule is a^2 - b^2: 5^2 - 3^2 = 16, 7^2 - 4^2 = 33. Thus 8^2 - 6^2 = 64 - 36 = 28.',
    difficulty: 'medium',
    tags: [TAG_MOPS],
  }),
  makeQuestion({
    id: 'ph24-mops-pyq-1',
    topic_id: NODE_MOPS,
    question_text: 'If P means "÷", Q means "×", R means "+", and S means "−", what is 18 Q 12 P 4 R 5 S 6?',
    options: ['49', '51', '53', '55'],
    correctIndex: 2,
    explanation: '18 × 12 ÷ 4 + 5 - 6 = 18 × 3 + 5 - 6 = 54 - 1 = 53.',
    difficulty: 'easy',
    tags: [TAG_MOPS, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph24-mops-pyq-2',
    topic_id: NODE_MOPS,
    question_text: 'If 24 # 6 = 8 and 35 # 7 = 10, then what is 48 # 8?',
    options: ['10', '12', '14', '16'],
    correctIndex: 1,
    explanation: 'Rule is (a / b) × 2: (24/6)×2 = 8, (35/7)×2 = 10. Hence (48/8) × 2 = 6 × 2 = 12.',
    difficulty: 'easy',
    tags: [TAG_MOPS, TAG_PYQ],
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

console.log(`Phase 24 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
