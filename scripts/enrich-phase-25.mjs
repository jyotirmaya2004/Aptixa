import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_BTW = '461f39f3-7b04-585d-b8ec-ce7adbb76fbe';
const NODE_EFF = 'bf45f7a7-dcec-5488-b893-dfc29ae9ccdc';
const NODE_WAG = '0507d2c2-9ac7-53bf-8f41-3c910ba2de53';
const NODE_ALT = 'eeb5359a-d727-5aa7-ab35-2917c7e4ce41';

const LESSONS = [
  {
    id: 'lesson-quant-basic-time-work',
    course_node_id: NODE_BTW,
    title: 'Basic Time & Work: The LCM Total-Work Method',
    slug: 'basic-time-work',
    summary: 'Replace messy fractions (1/A + 1/B) with clean integer daily units using LCM, and solve partial-work and leaving-early problems.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-btw-1',
        title: 'LCM Total-Work Framework',
        content: 'Assume Total Work = LCM of individual days. Daily Work (rate) = Total Work / Days. Add daily rates when working together, and divide Total Work by combined rate.',
      },
      {
        id: 'sec-btw-2',
        title: 'Paired Rates (A+B, B+C, C+A)',
        content: 'When rates of (A+B), (B+C), and (C+A) are summed, you get 2(A+B+C). Always divide that sum by 2 to find the combined rate of (A+B+C).',
      },
    ],
    methods: [
      {
        id: 'meth-btw-1',
        name: 'Remaining-Work Subtraction',
        description: 'Multiply combined rate by days worked together, subtract from Total Work, and divide remaining units by the remaining worker\'s rate.',
      },
    ],
    tricks: [
      {
        id: 'trick-btw-1',
        title: 'Two-Worker Product-over-Sum',
        content: 'For two workers taking x and y days alone, together they take (x × y) / (x + y) days.',
      },
    ],
    examples: [
      {
        id: 'ex-btw-1',
        problem: 'A takes 12 days and B takes 15 days. Together?',
        solution: 'LCM(12, 15) = 60 units. A = 5/day, B = 4/day => 9/day. Time = 60 / 9 = 6⅔ days.',
      },
    ],
  },
  {
    id: 'lesson-quant-work-efficiency',
    course_node_id: NODE_EFF,
    title: 'Work Efficiency: Inverse Time Ratio & Percentage Scaling',
    slug: 'work-efficiency',
    summary: 'Convert efficiency percentages into clean integer ratios, relate efficiency inversely to time, and compute Total Work = Efficiency × Days.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-eff-1',
        title: 'Efficiency vs Time Inverse Law',
        content: 'Efficiency (work per day) is INVERSELY proportional to time taken for the same work: if Efficiency(A : B) = 3 : 2, then Time(A : B) = 2 : 3.',
      },
      {
        id: 'sec-eff-2',
        title: 'Total Work = Rate × Time',
        content: 'Once you assign integer efficiencies (e.g., B = 100%, A = 140% -> 5 and 7), Total Work = (known worker\'s rate) × (their days). Divide by any target rate!',
      },
    ],
    methods: [
      {
        id: 'meth-eff-1',
        name: 'Ratio-Gap Time Solver',
        description: 'When given "A takes k days less than B" and an efficiency ratio, flip the ratio to get the Time Ratio and equate the ratio difference to k days.',
      },
    ],
    tricks: [
      {
        id: 'trick-eff-1',
        title: 'Fraction Conversion for % More Efficient',
        content: '50% more efficient = +1/2 -> 3:2; 40% more = +2/5 -> 7:5; 20% more = +1/5 -> 6:5.',
      },
    ],
    examples: [
      {
        id: 'ex-eff-1',
        problem: 'A is twice as efficient as B and together they finish in 14 days. A alone?',
        solution: 'Rates: A = 2, B = 1 => Total = 3 × 14 = 42 units. A alone = 42 / 2 = 21 days.',
      },
    ],
  },
  {
    id: 'lesson-quant-work-wages',
    course_node_id: NODE_WAG,
    title: 'Work & Wages: Sharing Pay by Work Done',
    slug: 'work-and-wages',
    summary: 'Distribute contract payments accurately using work-done ratios when workers work equal days (efficiency ratio) or unequal days.',
    duration_minutes: 11,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-wag-1',
        title: 'Equal-Duration vs Unequal-Duration Pay',
        content: 'Wages are ALWAYS divided in the ratio of ACTUAL WORK DONE (Efficiency × Days Worked). If all workers work for the same number of days, pay splits directly in the Efficiency Ratio.',
      },
      {
        id: 'sec-wag-2',
        title: 'Helper Joining to Speed Up Work',
        content: 'When A and B hire C to finish early, find C\'s daily rate = (A+B+C rate) - (A rate) - (B rate). Since all worked for the same days, C\'s wage share = C_rate / Total_rate.',
      },
    ],
    methods: [
      {
        id: 'meth-wag-1',
        name: 'Work-Units Share Allocation',
        description: 'Compute units completed by each worker (rate × days), then multiply total wage by (worker_units / total_units).',
      },
    ],
    tricks: [
      {
        id: 'trick-wag-1',
        title: 'Fraction-of-Work Shortcut for Helper',
        content: 'If A does 3/6 and B does 2/6 of the work in the given days, C automatically did 1 - 5/6 = 1/6 of the work, earning 1/6 of the money.',
      },
    ],
    examples: [
      {
        id: 'ex-wag-1',
        problem: 'A (8 days) and B (12 days) finish with C in 4 days for ₹4,500. Find C\'s share.',
        solution: 'LCM = 24. A=3, B=2, A+B+C=6 => C=1/day. C\'s share = (1/6) × 4500 = ₹750.',
      },
    ],
  },
  {
    id: 'lesson-quant-alternate-days',
    course_node_id: NODE_ALT,
    title: 'Alternate Days: Cycle Grouping & Remainder Turn Tracking',
    slug: 'alternate-days',
    summary: 'Solve alternate-day and rotating-helper problems cleanly by grouping full 2-day cycles and stepping through the final partial cycle.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-alt-1',
        title: '2-Day Cycle Method',
        content: 'Set Total Work = LCM. Compute 1 full cycle\'s work (e.g., Day 1 A + Day 2 B). Divide Total Work by cycle work to get full cycles without exceeding Total Work.',
      },
      {
        id: 'sec-alt-2',
        title: 'Handling the Remainder Carefully',
        content: 'After K full cycles (2K days), track who starts Day (2K+1) — the starter ALWAYS gets the first turn on the remainder! Divide any fractional remainder by that specific worker\'s rate.',
      },
    ],
    methods: [
      {
        id: 'meth-alt-1',
        name: 'Cycle-Quotient + Turn-by-Turn Remainder',
        description: 'Never multiply total time by fraction of a cycle directly unless the remainder divides evenly; always assign remaining units to Day 1 worker, then Day 2 worker.',
      },
    ],
    tricks: [
      {
        id: 'trick-alt-1',
        title: 'Order Matters When Remainder Exists',
        content: 'Starting with A vs starting with B gives the SAME answer only when Total Work is an exact multiple of the 2-day cycle; otherwise the starter gets the extra turn!',
      },
    ],
    examples: [
      {
        id: 'ex-alt-1',
        problem: 'A (12 days) and B (18 days) work alternate days starting with A. Total days?',
        solution: 'LCM = 36 (A=3, B=2). 2-day cycle = 5. 7 cycles (14 days) = 35 units. Left = 1 unit; A takes 1/3 day => 14⅓ days.',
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

const TAG_BTW = { id: 'tag-basic-time-work', name: 'Basic Time Work', slug: 'basic-time-work' };
const TAG_EFF = { id: 'tag-work-efficiency', name: 'Work Efficiency', slug: 'work-efficiency' };
const TAG_WAG = { id: 'tag-work-wages', name: 'Work and Wages', slug: 'work-and-wages' };
const TAG_ALT = { id: 'tag-alternate-days', name: 'Alternate Days', slug: 'alternate-days' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Basic Time Work (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph25-btw-1',
    topic_id: NODE_BTW,
    question_text: 'A can do a piece of work in 12 days and B can do it in 15 days. Working together, in how many days will they finish it?',
    options: ['6 days', '6⅔ days', '7 days', '7⅓ days'],
    correctIndex: 1,
    explanation: 'LCM(12, 15) = 60. A = 5/day, B = 4/day. Combined = 9/day => 60/9 = 6⅔ days.',
    difficulty: 'easy',
    tags: [TAG_BTW],
  }),
  makeQuestion({
    id: 'ph25-btw-2',
    topic_id: NODE_BTW,
    question_text: 'A and B together can finish a job in 6 days, while A alone can finish it in 10 days. In how many days can B alone finish it?',
    options: ['12 days', '15 days', '16 days', '18 days'],
    correctIndex: 1,
    explanation: 'LCM(6, 10) = 30. (A+B) = 5/day, A = 3/day => B = 2/day => 30/2 = 15 days.',
    difficulty: 'easy',
    tags: [TAG_BTW],
  }),
  makeQuestion({
    id: 'ph25-btw-3',
    topic_id: NODE_BTW,
    question_text: 'A, B, and C can finish a task in 10, 12, and 15 days respectively. Working together, in how many days will they complete it?',
    options: ['3 days', '4 days', '5 days', '6 days'],
    correctIndex: 1,
    explanation: 'LCM = 60. Rates = 6, 5, 4 => sum = 15/day. Time = 60/15 = 4 days.',
    difficulty: 'easy',
    tags: [TAG_BTW],
  }),
  makeQuestion({
    id: 'ph25-btw-4',
    topic_id: NODE_BTW,
    question_text: 'A and B can do a work in 12 days, B and C in 15 days, and C and A in 20 days. In how many days can A, B, and C together finish it?',
    options: ['8 days', '10 days', '12 days', '15 days'],
    correctIndex: 1,
    explanation: 'LCM = 60. 2(A+B+C) = 5 + 4 + 3 = 12 => A+B+C = 6/day => 60/6 = 10 days.',
    difficulty: 'medium',
    tags: [TAG_BTW],
  }),
  makeQuestion({
    id: 'ph25-btw-pyq-1',
    topic_id: NODE_BTW,
    question_text: 'A can finish 1/3 of a work in 5 days and B can finish 2/5 of the same work in 10 days. In how many days can both together finish the whole work?',
    options: ['8⅜ days', '9⅜ days', '9⅝ days', '10⅛ days'],
    correctIndex: 1,
    explanation: 'A full = 15 days; B full = 25 days. LCM = 75. A = 5, B = 3 => 8/day. Time = 75/8 = 9⅜ days.',
    difficulty: 'medium',
    tags: [TAG_BTW, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph25-btw-pyq-2',
    topic_id: NODE_BTW,
    question_text: 'A can do a work in 20 days and B in 30 days. They work together for 6 days and then A leaves. In how many more days will B finish the remaining work?',
    options: ['10 days', '12 days', '15 days', '18 days'],
    correctIndex: 2,
    explanation: 'LCM = 60. A = 3, B = 2 => 5/day. Work in 6 days = 30. Remaining = 30. B takes 30/2 = 15 more days.',
    difficulty: 'easy',
    tags: [TAG_BTW, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Work Efficiency (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph25-eff-1',
    topic_id: NODE_EFF,
    question_text: 'A is twice as efficient as B. Together they complete a job in 14 days. In how many days can A alone finish it?',
    options: ['18 days', '21 days', '28 days', '42 days'],
    correctIndex: 1,
    explanation: 'Rates: A = 2, B = 1 => combined = 3/day. Total work = 14 × 3 = 42. A alone = 42/2 = 21 days.',
    difficulty: 'easy',
    tags: [TAG_EFF],
  }),
  makeQuestion({
    id: 'ph25-eff-2',
    topic_id: NODE_EFF,
    question_text: 'A is 50% more efficient than B. If B alone can complete a job in 30 days, in how many days can A alone complete it?',
    options: ['15 days', '18 days', '20 days', '22.5 days'],
    correctIndex: 2,
    explanation: 'Efficiency A : B = 3 : 2 => Time A : B = 2 : 3. Since 3 units = 30 days, A = 2 units = 20 days.',
    difficulty: 'easy',
    tags: [TAG_EFF],
  }),
  makeQuestion({
    id: 'ph25-eff-3',
    topic_id: NODE_EFF,
    question_text: 'The efficiencies of P, Q, and R are in the ratio 2 : 3 : 5. Working together they finish a task in 6 days. In how many days can Q alone finish it?',
    options: ['12 days', '15 days', '20 days', '30 days'],
    correctIndex: 2,
    explanation: 'Total work = (2 + 3 + 5) × 6 = 60 units. Q alone = 60 / 3 = 20 days.',
    difficulty: 'easy',
    tags: [TAG_EFF],
  }),
  makeQuestion({
    id: 'ph25-eff-4',
    topic_id: NODE_EFF,
    question_text: 'A takes 6 days less than B to finish a work. If A is 50% more efficient than B, how many days does B alone take?',
    options: ['12 days', '15 days', '18 days', '24 days'],
    correctIndex: 2,
    explanation: 'Efficiency A : B = 3 : 2 => Time A : B = 2 : 3. Difference = 1 unit = 6 days => B = 3 × 6 = 18 days.',
    difficulty: 'medium',
    tags: [TAG_EFF],
  }),
  makeQuestion({
    id: 'ph25-eff-pyq-1',
    topic_id: NODE_EFF,
    question_text: 'A is 40% more efficient than B. If A alone can do a piece of work in 25 days, in how many days can both A and B together finish it?',
    options: ['14 5/12 days', '14 7/12 days', '15 1/12 days', '15 5/12 days'],
    correctIndex: 1,
    explanation: 'Efficiency A : B = 7 : 5. Total work = 7 × 25 = 175. Combined rate = 12/day => 175/12 = 14 7/12 days.',
    difficulty: 'medium',
    tags: [TAG_EFF, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph25-eff-pyq-2',
    topic_id: NODE_EFF,
    question_text: 'Jyoti can do a job in 12 days. Mala is 20% more efficient than Jyoti. How many days will Mala take to complete the same job?',
    options: ['8 days', '9 days', '10 days', '11 days'],
    correctIndex: 2,
    explanation: 'Efficiency M : J = 6 : 5 => Time M : J = 5 : 6. Since 6 units = 12 days, Mala = 5 × 2 = 10 days.',
    difficulty: 'easy',
    tags: [TAG_EFF, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Work and Wages (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph25-wag-1',
    topic_id: NODE_WAG,
    question_text: 'A and B can do a work in 10 days and 15 days respectively. They undertake to do it together for ₹3,000. Find A\'s share.',
    options: ['₹1,200', '₹1,500', '₹1,800', '₹2,000'],
    correctIndex: 2,
    explanation: 'Efficiency ratio A : B = 1/10 : 1/15 = 3 : 2. A\'s share = (3/5) × 3,000 = ₹1,800.',
    difficulty: 'easy',
    tags: [TAG_WAG],
  }),
  makeQuestion({
    id: 'ph25-wag-2',
    topic_id: NODE_WAG,
    question_text: 'A, B, and C can finish a work in 6, 8, and 12 days respectively. If they work together and earn ₹2,700, find B\'s share.',
    options: ['₹600', '₹900', '₹1,200', '₹1,350'],
    correctIndex: 1,
    explanation: 'LCM = 24. Efficiency A:B:C = 4:3:2 (sum 9). B\'s share = (3/9) × 2,700 = ₹900.',
    difficulty: 'easy',
    tags: [TAG_WAG],
  }),
  makeQuestion({
    id: 'ph25-wag-3',
    topic_id: NODE_WAG,
    question_text: 'A alone can do a job in 8 days and B alone in 12 days. With the help of C, they finish it in 4 days and earn ₹4,500. Find C\'s share.',
    options: ['₹600', '₹750', '₹900', '₹1,500'],
    correctIndex: 1,
    explanation: 'LCM = 24. A = 3, B = 2, (A+B+C) = 6 => C = 1. C\'s share = (1/6) × 4,500 = ₹750.',
    difficulty: 'medium',
    tags: [TAG_WAG],
  }),
  makeQuestion({
    id: 'ph25-wag-4',
    topic_id: NODE_WAG,
    question_text: 'A and B complete a contract for ₹2,200. A works for 4 days at 3 units/day and B works for 5 days at 2 units/day. Find B\'s share.',
    options: ['₹800', '₹1,000', '₹1,100', '₹1,200'],
    correctIndex: 1,
    explanation: 'Work done: A = 4 × 3 = 12, B = 5 × 2 = 10. Ratio = 12 : 10 = 6 : 5. B\'s share = (5/11) × 2,200 = ₹1,000.',
    difficulty: 'medium',
    tags: [TAG_WAG],
  }),
  makeQuestion({
    id: 'ph25-wag-pyq-1',
    topic_id: NODE_WAG,
    question_text: 'Suman can do a work in 3 days and Sumati can do the same work in 2 days. Both finish the work together and get ₹150. What is Suman\'s share?',
    options: ['₹50', '₹60', '₹75', '₹90'],
    correctIndex: 1,
    explanation: 'Efficiency Suman : Sumati = 1/3 : 1/2 = 2 : 3. Suman\'s share = (2/5) × 150 = ₹60.',
    difficulty: 'easy',
    tags: [TAG_WAG, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph25-wag-pyq-2',
    topic_id: NODE_WAG,
    question_text: 'A and B undertake a project for ₹6,000. A alone can do it in 6 days, B alone in 8 days, and with C they finish in 3 days. Find C\'s share.',
    options: ['₹600', '₹750', '₹1,000', '₹1,500'],
    correctIndex: 1,
    explanation: 'LCM = 24. A = 4, B = 3, A+B+C = 8 => C = 1. C\'s share = (1/8) × 6,000 = ₹750.',
    difficulty: 'medium',
    tags: [TAG_WAG, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Alternate Days (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph25-alt-1',
    topic_id: NODE_ALT,
    question_text: 'A and B can do a piece of work in 12 days and 18 days respectively. They work on alternate days starting with A. In how many days will the work be finished?',
    options: ['14 days', '14⅓ days', '14½ days', '15 days'],
    correctIndex: 1,
    explanation: 'LCM = 36. A = 3, B = 2 => 2-day cycle = 5. 7 cycles (14 days) = 35 units. Remaining 1 unit is done by A in 1/3 day => 14⅓ days.',
    difficulty: 'medium',
    tags: [TAG_ALT],
  }),
  makeQuestion({
    id: 'ph25-alt-2',
    topic_id: NODE_ALT,
    question_text: 'A and B can complete a task in 10 days and 15 days respectively. If they work on alternate days starting with A, how many days will it take?',
    options: ['11 days', '12 days', '12.5 days', '13 days'],
    correctIndex: 1,
    explanation: 'LCM = 30. A = 3, B = 2 => 2-day cycle = 5. 30 / 5 = 6 cycles = 12 days.',
    difficulty: 'easy',
    tags: [TAG_ALT],
  }),
  makeQuestion({
    id: 'ph25-alt-3',
    topic_id: NODE_ALT,
    question_text: 'A, B, and C can finish a work in 12, 15, and 20 days respectively. A works continuously while B and C assist A on alternate days starting with B on day 1. In how many days is the work finished?',
    options: ['6 days', '7 days', '7.5 days', '8 days'],
    correctIndex: 1,
    explanation: 'LCM = 60. A=5, B=4, C=3. Day 1 (A+B)=9, Day 2 (A+C)=8 => 2-day cycle = 17. 3 cycles (6 days) = 51. Day 7 (A+B) does remaining 9 => 7 days.',
    difficulty: 'hard',
    tags: [TAG_ALT],
  }),
  makeQuestion({
    id: 'ph25-alt-4',
    topic_id: NODE_ALT,
    question_text: 'P and Q can do a job in 8 days and 12 days respectively. They work on alternate days starting with Q. In how many days will the job be completed?',
    options: ['9 days', '9⅓ days', '9⅔ days', '10 days'],
    correctIndex: 2,
    explanation: 'LCM = 24. P=3, Q=2 => 2-day cycle = 5. 4 cycles (8 days) = 20. Day 9 (Q) does 2 (2 left). Day 10 (P) takes 2/3 day => 9⅔ days.',
    difficulty: 'medium',
    tags: [TAG_ALT],
  }),
  makeQuestion({
    id: 'ph25-alt-pyq-1',
    topic_id: NODE_ALT,
    question_text: 'A and B can complete a work in 20 days and 30 days respectively. They work on alternate days starting with A. In how many days will the work be completed?',
    options: ['22 days', '24 days', '25 days', '26 days'],
    correctIndex: 1,
    explanation: 'LCM = 60. A=3, B=2 => 2-day cycle = 5. 60 / 5 = 12 cycles = 24 days.',
    difficulty: 'easy',
    tags: [TAG_ALT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph25-alt-pyq-2',
    topic_id: NODE_ALT,
    question_text: 'A can do a work in 15 days and B in 20 days. They work on alternate days starting with B. In how many days will the work be completed?',
    options: ['17 days', '17¼ days', '17⅓ days', '18 days'],
    correctIndex: 1,
    explanation: 'LCM = 60. A=4, B=3 => 2-day cycle = 7. 8 cycles (16 days) = 56. Day 17 (B) does 3 (1 left). Day 18 (A) takes 1/4 day => 17¼ days.',
    difficulty: 'medium',
    tags: [TAG_ALT, TAG_PYQ],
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

console.log(`Phase 25 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
