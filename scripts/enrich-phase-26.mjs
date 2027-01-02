import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_COMB = 'c6d94339-cad8-5bd1-b937-a1624d4cae60';
const NODE_PIPE = 'f510a667-7404-5fdc-a838-473aa1b6ac00';
const NODE_WTR = '2e174b6d-f4aa-582c-bc58-e8a13e14b4a0';
const NODE_MWC = 'f547a849-3b3a-5ca6-9fc1-c05b33b39585';

const LESSONS = [
  {
    id: 'lesson-quant-combined-work',
    course_node_id: NODE_COMB,
    title: 'Combined Work: Joining Mid-Way & Leaving-Before-End',
    slug: 'combined-work',
    summary: 'Handle dynamic teams where workers join late or leave k days before completion using the "Add Missing Work" shortcut.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-comb-1',
        title: 'Leaving After N Days vs Leaving N Days Before End',
        content: 'If A leaves AFTER k days: subtract A\'s k days of work from Total Work and divide the rest among remaining workers. If A leaves k days BEFORE completion: ADD A\'s k days of missing work to Total Work, then divide by the full team rate!',
      },
      {
        id: 'sec-comb-2',
        title: 'Fraction-of-Work Completion',
        content: 'If A and B work for d days out of D total combined days, they finish d/D of the job; the remaining (1 - d/D) is finished by the lone worker.',
      },
    ],
    methods: [
      {
        id: 'meth-comb-1',
        name: 'Add-Back Before-Completion Rule',
        description: 'Pretend anyone who left k days early actually stayed till the end by adding (k × their daily rate) to Total Work, then divide by all workers\' combined rate.',
      },
    ],
    tricks: [
      {
        id: 'trick-comb-1',
        title: 'Combined Leaving-After & Leaving-Before',
        content: 'Subtract work of workers who left early from the start, ADD work of workers who left k days before the end, and divide by those active in the final stretch.',
      },
    ],
    examples: [
      {
        id: 'ex-comb-1',
        problem: 'A(24d), B(30d), C(40d) start together; C leaves 4 days before completion. Total days?',
        solution: 'LCM = 120 (A=5, B=4, C=3). Add C\'s 4 days: 120 + 4×3 = 132. Divide by (5+4+3) = 12 => 11 days.',
      },
    ],
  },
  {
    id: 'lesson-quant-pipes-cisterns',
    course_node_id: NODE_PIPE,
    title: 'Pipes & Cisterns: Inlet (+), Outlet (−) & Staggered Opening',
    slug: 'pipes-and-cisterns',
    summary: 'Solve filling, emptying, leak-delay, and staggered-start tank problems using signed LCM rates.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-pipe-1',
        title: 'Signed Rates for Inlets & Outlets',
        content: 'Treat tank capacity as LCM of all pipe times. Inlet pipes have POSITIVE rates (+units/hr); outlet/leak pipes have NEGATIVE rates (-units/hr).',
      },
      {
        id: 'sec-pipe-2',
        title: 'Leak-Delay Formula',
        content: 'If a pump fills in A hours without a leak, and in B hours with a leak, the leak alone empties the full tank in (A × B) / (B - A) hours.',
      },
    ],
    methods: [
      {
        id: 'meth-pipe-1',
        name: 'Staggered Timeline Accumulation',
        description: 'When pipes open at 6 AM, 8 AM, 10 AM, compute units filled up to the last opening time (10 AM), subtract from capacity, and divide remainder by the all-pipes rate.',
      },
    ],
    tricks: [
      {
        id: 'trick-pipe-1',
        title: 'Partial Tank Target',
        content: 'To fill only 2/3 of the tank, multiply LCM capacity by 2/3 before dividing by the net hourly rate.',
      },
    ],
    examples: [
      {
        id: 'ex-pipe-1',
        problem: 'Pump fills in 4h; with a leak it takes 5h. Leak empties full tank in?',
        solution: 'LCM = 20. Pump = +5, Pump+Leak = +4 => Leak = -1/h => 20 hours.',
      },
    ],
  },
  {
    id: 'lesson-quant-work-time-ratio',
    course_node_id: NODE_WTR,
    title: 'Work & Time Ratio: Multi-Worker Rate Inversion',
    slug: 'work-and-time-ratio',
    summary: 'Invert time ratios into efficiency ratios cleanly for 2 or 3 workers and find partial-work timelines.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-wtr-1',
        title: 'Inverting 3-Term Time Ratios',
        content: 'If Time(A : B : C) = t1 : t2 : t3, Efficiency(A : B : C) is 1/t1 : 1/t2 : 1/t3 — multiply all terms by LCM(t1, t2, t3) to get clean integers!',
      },
      {
        id: 'sec-wtr-2',
        title: 'Partial Work Percentage',
        content: 'Once Total Work = (Sum of efficiencies) × (Combined days), multiply Total Work by the target fraction (e.g., 40% = 2/5) before dividing by the active team rate.',
      },
    ],
    methods: [
      {
        id: 'meth-wtr-1',
        name: 'LCM-Flip Ratio Conversion',
        description: 'For Time ratio 2 : 3 : 6, divide 6 by each term to get Efficiency ratio 3 : 2 : 1 immediately.',
      },
    ],
    tricks: [
      {
        id: 'trick-wtr-1',
        title: 'Percentage Time Comparison',
        content: '"A takes 50% more time than B" means Time(A:B) = 150:100 = 3:2, so Efficiency(A:B) = 2:3.',
      },
    ],
    examples: [
      {
        id: 'ex-wtr-1',
        problem: 'Time ratio of A, B, C is 2:3:6. Together they take 5 days. C alone?',
        solution: 'Efficiency = 3:2:1 (sum 6). Total = 6 × 5 = 30. C alone = 30 / 1 = 30 days.',
      },
    ],
  },
  {
    id: 'lesson-quant-men-women-children',
    course_node_id: NODE_MWC,
    title: 'Men, Women & Children: OR vs AND Equations',
    slug: 'men-women-and-children-work',
    summary: 'Convert mixed groups into a single unit using OR equivalence or AND total-work equations.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-mwc-1',
        title: '"OR" Equivalence (Direct Substitution)',
        content: 'If "4 Men OR 6 Women take 12 days", then 4M = 6W => 2M = 3W. Convert every person in the target "AND" group into one unit (all Men or all Women) and apply M1×D1 = M2×D2.',
      },
      {
        id: 'sec-mwc-2',
        title: '"AND" Simultaneous Work Equations',
        content: 'Given "(a1 M + b1 W) take D1 days" and "(a2 M + b2 W) take D2 days", equate Total Work: D1(a1 M + b1 W) = D2(a2 M + b2 W) to find the M : W efficiency ratio.',
      },
    ],
    methods: [
      {
        id: 'meth-mwc-1',
        name: 'Single-Unit Efficiency Plug-In',
        description: 'From the M : W ratio, plug integer efficiencies back into D1(a1 M + b1 W) to get Total Work, then divide by the target team\'s daily units.',
      },
    ],
    tricks: [
      {
        id: 'trick-mwc-1',
        title: 'AND-Over-OR Reciprocal Shortcut',
        content: 'If x1 Men OR y1 Women take D days, then x2 Men AND y2 Women take D / (x2/x1 + y2/y1) days!',
      },
    ],
    examples: [
      {
        id: 'ex-mwc-1',
        problem: '4 men or 6 women finish in 12 days. How many days for 6 men and 3 women?',
        solution: 'Using AND/OR shortcut: 12 / (6/4 + 3/6) = 12 / (1.5 + 0.5) = 12 / 2 = 6 days.',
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

const TAG_COMB = { id: 'tag-combined-work', name: 'Combined Work', slug: 'combined-work' };
const TAG_PIPE = { id: 'tag-pipes-cisterns', name: 'Pipes and Cisterns', slug: 'pipes-and-cisterns' };
const TAG_WTR = { id: 'tag-work-time-ratio', name: 'Work and Time Ratio', slug: 'work-and-time-ratio' };
const TAG_MWC = { id: 'tag-men-women-children', name: 'Men Women and Children Work', slug: 'men-women-and-children-work' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Combined Work (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph26-comb-1',
    topic_id: NODE_COMB,
    question_text: 'A, B, and C can finish a job in 12, 15, and 20 days respectively. All three start together, A leaves after 3 days, and B leaves 1 day before completion. In how many total days is the work completed?',
    options: ['6 days', '7 days', '8 days', '9 days'],
    correctIndex: 1,
    explanation: 'LCM = 60 (A=5, B=4, C=3). A works 3 days (15 units). Remaining 45 = 4(T-1) + 3T => 7T - 4 = 45? Wait: 15 + 4(T-1) + 3T = 60 => 7T + 11 = 60 => T = 7 days.',
    difficulty: 'hard',
    tags: [TAG_COMB],
  }),
  makeQuestion({
    id: 'ph26-comb-2',
    topic_id: NODE_COMB,
    question_text: 'A and B can do a work in 10 days and 15 days respectively. They work together for 4 days, and then B leaves. How many more days will A take to finish the remaining work?',
    options: ['3 days', '3⅓ days', '3⅔ days', '4 days'],
    correctIndex: 1,
    explanation: 'LCM = 30 (A=3, B=2). In 4 days they complete 4 × 5 = 20 units. Remaining 10 units take A 10/3 = 3⅓ more days.',
    difficulty: 'easy',
    tags: [TAG_COMB],
  }),
  makeQuestion({
    id: 'ph26-comb-3',
    topic_id: NODE_COMB,
    question_text: 'A and B together can complete a task in 8 days. After working together for 3 days, A leaves and B finishes the remaining work in 15 days. In how many days can B alone finish the whole task?',
    options: ['18 days', '20 days', '24 days', '30 days'],
    correctIndex: 2,
    explanation: 'In 3 days they finish 3/8 of the task. Remaining 5/8 is done by B in 15 days => whole task by B = 15 × (8/5) = 24 days.',
    difficulty: 'medium',
    tags: [TAG_COMB],
  }),
  makeQuestion({
    id: 'ph26-comb-4',
    topic_id: NODE_COMB,
    question_text: 'P can complete a work in 18 days and Q in 24 days. Q starts alone and works for 8 days, after which P joins Q. In how many more days will they finish the work together?',
    options: ['6 5/7 days', '6 6/7 days', '7 1/7 days', '7 2/7 days'],
    correctIndex: 1,
    explanation: 'LCM = 72 (P=4, Q=3). Q in 8 days = 24 units. Remaining 48 units at 7/day take 48/7 = 6 6/7 days.',
    difficulty: 'medium',
    tags: [TAG_COMB],
  }),
  makeQuestion({
    id: 'ph26-comb-pyq-1',
    topic_id: NODE_COMB,
    question_text: 'A and B can complete a work in 15 days and 10 days respectively. They started doing the work together, but after 2 days B had to leave and A alone completed the remaining work. The whole work was completed in:',
    options: ['10 days', '11 days', '12 days', '14 days'],
    correctIndex: 2,
    explanation: 'LCM = 30 (A=2, B=3). In 2 days = 10 units. Remaining 20 units by A = 20/2 = 10 days. Total = 2 + 10 = 12 days.',
    difficulty: 'easy',
    tags: [TAG_COMB, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph26-comb-pyq-2',
    topic_id: NODE_COMB,
    question_text: 'A, B, and C can finish a work in 24, 30, and 40 days respectively. They start together, but C leaves 4 days before completion. In how many days is the work done?',
    options: ['9 days', '10 days', '11 days', '12 days'],
    correctIndex: 2,
    explanation: 'LCM = 120 (A=5, B=4, C=3). Add C\'s 4 missing days: 120 + 4×3 = 132. Divide by (5+4+3) = 12 => 11 days.',
    difficulty: 'medium',
    tags: [TAG_COMB, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Pipes and Cisterns (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph26-pipe-1',
    topic_id: NODE_PIPE,
    question_text: 'Pipe A can fill a tank in 12 hours and Pipe B can fill it in 18 hours. If both pipes are opened together, how long will it take to fill the tank?',
    options: ['6 hrs 48 mins', '7 hrs 12 mins', '7 hrs 20 mins', '7 hrs 30 mins'],
    correctIndex: 1,
    explanation: 'LCM = 36. A = 3, B = 2 => 5/hr. Time = 36/5 = 7.2 hours = 7 hours 12 minutes.',
    difficulty: 'easy',
    tags: [TAG_PIPE],
  }),
  makeQuestion({
    id: 'ph26-pipe-2',
    topic_id: NODE_PIPE,
    question_text: 'Pipe A fills a cistern in 10 hours, while Pipe B empties the full cistern in 15 hours. If both are opened together, in how many hours will the cistern be full?',
    options: ['20 hours', '25 hours', '30 hours', '35 hours'],
    correctIndex: 2,
    explanation: 'LCM = 30. A = +3/hr, B = -2/hr => net +1/hr. Time = 30 hours.',
    difficulty: 'easy',
    tags: [TAG_PIPE],
  }),
  makeQuestion({
    id: 'ph26-pipe-3',
    topic_id: NODE_PIPE,
    question_text: 'A pump can fill a tank in 4 hours. Because of a leak, it takes 5 hours to fill the tank. In how many hours can the leak alone empty the full tank?',
    options: ['16 hours', '18 hours', '20 hours', '24 hours'],
    correctIndex: 2,
    explanation: 'LCM = 20. Pump = +5/hr, Pump+Leak = +4/hr => Leak = -1/hr => 20 hours.',
    difficulty: 'easy',
    tags: [TAG_PIPE],
  }),
  makeQuestion({
    id: 'ph26-pipe-4',
    topic_id: NODE_PIPE,
    question_text: 'Two pipes A and B can fill a tank in 15 minutes and 20 minutes respectively. Both are opened together, but after 4 minutes A is turned off. What is the total time taken to fill the tank?',
    options: ['10⅔ mins', '13⅓ mins', '14⅔ mins', '15⅓ mins'],
    correctIndex: 2,
    explanation: 'LCM = 60 (A=4, B=3). In 4 mins = 28 units. Remaining 32 units by B = 32/3 = 10⅔ mins. Total = 4 + 10⅔ = 14⅔ mins.',
    difficulty: 'medium',
    tags: [TAG_PIPE],
  }),
  makeQuestion({
    id: 'ph26-pipe-pyq-1',
    topic_id: NODE_PIPE,
    question_text: 'Pipes A, B, and C can fill a tank in 15, 30, and 40 hours respectively. Pipes A, B, and C are opened at 6 AM, 8 AM, and 10 AM respectively on the same day. When will the tank be full?',
    options: ['3:00 PM', '3:20 PM', '3:40 PM', '4:00 PM'],
    correctIndex: 1,
    explanation: 'LCM = 120 (A=8, B=4, C=3). By 10 AM: A(4h)=32, B(2h)=8 => 40 units. Remaining 80 units at 15/hr = 5⅓ hrs = 5h 20m after 10 AM => 3:20 PM.',
    difficulty: 'hard',
    tags: [TAG_PIPE, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph26-pipe-pyq-2',
    topic_id: NODE_PIPE,
    question_text: 'A pipe fills a tank in 6 hours and another empties it in 12 hours. If both are opened simultaneously, in how many hours will the tank be 2/3 full?',
    options: ['6 hours', '8 hours', '9 hours', '12 hours'],
    correctIndex: 1,
    explanation: 'LCM = 12. Net rate = +2 - 1 = +1/hr. 2/3 of 12 = 8 units => 8 hours.',
    difficulty: 'easy',
    tags: [TAG_PIPE, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Work and Time Ratio (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph26-wtr-1',
    topic_id: NODE_WTR,
    question_text: 'The times taken by A and B to finish a job are in the ratio 3 : 4. If together they finish it in 12 days, in how many days can A alone finish it?',
    options: ['18 days', '21 days', '24 days', '28 days'],
    correctIndex: 1,
    explanation: 'Time A:B = 3:4 => Efficiency A:B = 4:3 (sum 7). Total work = 7 × 12 = 84. A alone = 84/4 = 21 days.',
    difficulty: 'easy',
    tags: [TAG_WTR],
  }),
  makeQuestion({
    id: 'ph26-wtr-2',
    topic_id: NODE_WTR,
    question_text: 'The times taken by A, B, and C alone to complete a work are in the ratio 2 : 3 : 6. Working together they finish it in 5 days. In how many days can C alone finish it?',
    options: ['15 days', '20 days', '25 days', '30 days'],
    correctIndex: 3,
    explanation: 'Efficiency = 1/2 : 1/3 : 1/6 = 3 : 2 : 1 (sum 6). Total work = 6 × 5 = 30. C alone = 30/1 = 30 days.',
    difficulty: 'medium',
    tags: [TAG_WTR],
  }),
  makeQuestion({
    id: 'ph26-wtr-3',
    topic_id: NODE_WTR,
    question_text: 'A takes twice as much time as B and thrice as much time as C to finish a piece of work. Working together, they finish it in 4 days. How long would B alone take?',
    options: ['8 days', '10 days', '12 days', '16 days'],
    correctIndex: 2,
    explanation: 'Time A:B:C = 6:3:2 => Efficiency A:B:C = 1:2:3 (sum 6). Total work = 6 × 4 = 24. B alone = 24/2 = 12 days.',
    difficulty: 'medium',
    tags: [TAG_WTR],
  }),
  makeQuestion({
    id: 'ph26-wtr-4',
    topic_id: NODE_WTR,
    question_text: 'P and Q have efficiencies in the ratio 5 : 4. If P takes 3 days less than Q to finish a task, how many days does Q take alone?',
    options: ['12 days', '15 days', '18 days', '20 days'],
    correctIndex: 1,
    explanation: 'Efficiency P:Q = 5:4 => Time P:Q = 4:5. Gap = 1 unit = 3 days => Q = 5 × 3 = 15 days.',
    difficulty: 'easy',
    tags: [TAG_WTR],
  }),
  makeQuestion({
    id: 'ph26-wtr-pyq-1',
    topic_id: NODE_WTR,
    question_text: 'A takes 50% more time than B to complete a work. Together they complete it in 18 days. In how many days will B alone complete it?',
    options: ['24 days', '27 days', '30 days', '45 days'],
    correctIndex: 2,
    explanation: 'Time A:B = 3:2 => Efficiency A:B = 2:3 (sum 5). Total work = 5 × 18 = 90. B alone = 90/3 = 30 days.',
    difficulty: 'medium',
    tags: [TAG_WTR, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph26-wtr-pyq-2',
    topic_id: NODE_WTR,
    question_text: 'The ratio of efficiencies of A, B, and C is 3 : 5 : 1. Working together, they finish a job in 5 days. In how many days can A and B together finish 40% of the job?',
    options: ['2 days', '2¼ days', '2½ days', '3 days'],
    correctIndex: 1,
    explanation: 'Total work = (3+5+1) × 5 = 45. 40% of 45 = 18 units. A+B rate = 3 + 5 = 8/day => 18/8 = 2¼ days.',
    difficulty: 'medium',
    tags: [TAG_WTR, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Men Women and Children Work (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph26-mwc-1',
    topic_id: NODE_MWC,
    question_text: '4 men or 6 women can finish a work in 12 days. In how many days can 6 men and 3 women finish the same work?',
    options: ['5 days', '6 days', '8 days', '9 days'],
    correctIndex: 1,
    explanation: 'Days = 12 / (6/4 + 3/6) = 12 / (1.5 + 0.5) = 12 / 2 = 6 days.',
    difficulty: 'easy',
    tags: [TAG_MWC],
  }),
  makeQuestion({
    id: 'ph26-mwc-2',
    topic_id: NODE_MWC,
    question_text: '3 men and 4 women can do a piece of work in 6 days, while 2 men and 1 woman can do it in 12 days. In how many days can 1 man alone do it?',
    options: ['20 days', '24 days', '30 days', '36 days'],
    correctIndex: 2,
    explanation: '6(3M + 4W) = 12(2M + W) => 3M + 4W = 4M + 2W => M = 2W. Let W=1, M=2. Total = 6(6 + 4) = 60. 1 man = 60/2 = 30 days.',
    difficulty: 'medium',
    tags: [TAG_MWC],
  }),
  makeQuestion({
    id: 'ph26-mwc-3',
    topic_id: NODE_MWC,
    question_text: '5 men and 2 boys working together can do 4 times as much work per hour as 1 man and 1 boy together. Find the ratio of the work rate of a man to that of a boy.',
    options: ['1 : 2', '2 : 1', '3 : 1', '3 : 2'],
    correctIndex: 1,
    explanation: '5M + 2B = 4(M + B) => 5M + 2B = 4M + 4B => M = 2B => M : B = 2 : 1.',
    difficulty: 'easy',
    tags: [TAG_MWC],
  }),
  makeQuestion({
    id: 'ph26-mwc-4',
    topic_id: NODE_MWC,
    question_text: '6 men or 10 women can reap a field in 15 days. In how many days will 6 men and 5 women reap the same field?',
    options: ['8 days', '10 days', '12 days', '15 days'],
    correctIndex: 1,
    explanation: '6M = 10W, so 6M + 5W = 10W + 5W = 15W. Days = (10 × 15) / 15 = 10 days.',
    difficulty: 'easy',
    tags: [TAG_MWC],
  }),
  makeQuestion({
    id: 'ph26-mwc-pyq-1',
    topic_id: NODE_MWC,
    question_text: '2 men and 3 boys can do a piece of work in 10 days, while 3 men and 2 boys can do it in 8 days. In how many days can 2 men and 1 boy finish it?',
    options: ['10 days', '12 days', '12.5 days', '15 days'],
    correctIndex: 2,
    explanation: '10(2M+3B) = 8(3M+2B) => 20M+30B = 24M+16B => 4M = 14B => M:B = 7:2. Total = 10(14+6) = 200. (2M+1B) = 16/day => 200/16 = 12.5 days.',
    difficulty: 'hard',
    tags: [TAG_MWC, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph26-mwc-pyq-2',
    topic_id: NODE_MWC,
    question_text: 'If 10 men or 15 women can complete a job in 12 days, how many days will 8 men and 8 women take to complete it?',
    options: ['8 days', '9 days', '10 days', '12 days'],
    correctIndex: 1,
    explanation: '10M = 15W => 1M = 1.5W. Target = 8(1.5W) + 8W = 20W. Days = (15 × 12) / 20 = 9 days.',
    difficulty: 'medium',
    tags: [TAG_MWC, TAG_PYQ],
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

console.log(`Phase 26 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
