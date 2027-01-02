import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_TAB = 'c86dcfa6-0d1f-5d6d-9419-3e43547bd6fe';
const NODE_BAR = 'c56a848d-b93e-586f-b92e-2015914334df';
const NODE_LINE = '1b9bbdb5-0924-5b4e-8747-1e9864ba8562';
const NODE_PIE = '46c0dd0d-61e8-588c-b12f-14f02db152fd';

const LESSONS = [
  {
    id: 'lesson-quant-di-table',
    course_node_id: NODE_TAB,
    title: 'Data Interpretation — Table DI: Row/Column Totals & Fast Ratios',
    slug: 'table-di',
    summary: 'Extract values accurately from multi-column tables, compute averages via assumed-mean, and simplify ratios without full division.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-tab-1',
        title: 'Structured Scanning Before Calculating',
        content: 'Read row headers, column headers, and UNITS (thousands, lakhs, %) first. Never compute the entire table — only sum the specific rows/columns asked.',
      },
      {
        id: 'sec-tab-2',
        title: 'Assumed-Mean Average & % Comparison',
        content: 'To average numbers like 120, 150, 180, 150, 200, pick a base (150) and average the deviations (-30, 0, +30, 0, +50 => +50/5 = +10 => 160). "% more than B" always has B in the denominator!',
      },
    ],
    methods: [
      {
        id: 'meth-tab-1',
        name: 'Zero-Drop Ratio Simplification',
        description: 'Drop trailing zeros across both numerator and denominator immediately before computing percentages or ratios.',
      },
    ],
    tricks: [
      {
        id: 'trick-tab-1',
        title: 'Denominator Discipline ("Of" vs "More Than")',
        content: '"A is what % of B" = (A/B)×100. "A is what % MORE than B" = ((A-B)/B)×100.',
      },
    ],
    examples: [
      {
        id: 'ex-tab-1',
        problem: 'Sales: Q1=240, Q3=360. By what % is Q3 more than Q1?',
        solution: '(360 - 240)/240 × 100 = 120/240 × 100 = 50%.',
      },
    ],
  },
  {
    id: 'lesson-quant-di-bar',
    course_node_id: NODE_BAR,
    title: 'Data Interpretation — Bar Graph: Growth Peaks & Grouped Comparisons',
    slug: 'bar-graph',
    summary: 'Compare bar heights visually to spot peak % growth, compute income-expenditure savings, and count above-average categories.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-bar-1',
        title: 'Absolute Growth vs Percentage Growth',
        content: 'The tallest bar or largest jump is NOT always the highest % growth — a smaller base can yield a higher percentage! Compute (Δ / previous) for top candidates only.',
      },
      {
        id: 'sec-bar-2',
        title: 'Grouped Bars (Income–Expenditure / Boys–Girls)',
        content: 'In Income vs Expenditure bars, Savings = Income - Expenditure. Sum differences year-by-year rather than summing huge totals first when possible.',
      },
    ],
    methods: [
      {
        id: 'meth-bar-1',
        name: 'Visual Baseline Cut for Averages',
        description: 'Compute the average first, then simply count bars taller than that threshold.',
      },
    ],
    tricks: [
      {
        id: 'trick-bar-1',
        title: 'Fraction-First % Growth',
        content: 'Compare 30/120 (1/4 = 25%) vs 45/135 (1/3 = 33.33%) using reduced fractions instead of long division.',
      },
    ],
    examples: [
      {
        id: 'ex-bar-1',
        problem: 'Savings grow from 15 to 25. Find % increase.',
        solution: '(25 - 15)/15 × 100 = 10/15 × 100 = 66⅔%.',
      },
    ],
  },
  {
    id: 'lesson-quant-di-line',
    course_node_id: NODE_LINE,
    title: 'Data Interpretation — Line Graph: Slopes, Intervals & Trend Projection',
    slug: 'line-graph',
    summary: 'Read steepest rises/drops from line slopes, extract interval increments from cumulative lines, and project constant-growth trends.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-line-1',
        title: 'Steepest Slope = Fastest Rate of Change',
        content: 'For equal time intervals on the X-axis, the steepest upward segment represents the fastest absolute rise, and a downward segment represents a decline.',
      },
      {
        id: 'sec-line-2',
        title: 'Cumulative vs Per-Period Line Graphs',
        content: 'If a line graph shows cumulative distance/sales at 1h, 2h, 3h, 4h, the value for the 4th hour ALONE is Value(4h) - Value(3h).',
      },
    ],
    methods: [
      {
        id: 'meth-line-1',
        name: 'Constant-Rate Trend Multiplier',
        description: 'Check consecutive ratios Y2/Y1 and Y3/Y2 (e.g., 100/80 = 1.25 and 125/100 = 1.25); multiply the last value by that factor to project the next year.',
      },
    ],
    tricks: [
      {
        id: 'trick-line-1',
        title: '10%-Drop Instant Check',
        content: 'When a stock drops from 220 to 198, note 10% of 220 = 22 and 220 - 22 = 198 — instant 10% match!',
      },
    ],
    examples: [
      {
        id: 'ex-line-1',
        problem: 'Revenue: 2019=80, 2020=100, 2021=125. Forecast 2022 at same % growth.',
        solution: 'Growth = +25% (×1.25). 2022 = 125 × 1.25 = 156.25.',
      },
    ],
  },
  {
    id: 'lesson-quant-di-pie',
    course_node_id: NODE_PIE,
    title: 'Data Interpretation — Pie Chart: 360° ↔ 100% Conversion',
    slug: 'pie-chart',
    summary: 'Convert fluently between degrees and percentages (1% = 3.6°, 10% = 36°) and compute sector differences in one step.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-pie-1',
        title: 'The 3.6° Bridge',
        content: 'A full circle is 360° = 100%. Therefore: 1% = 3.6°; 5% = 18°; 10% = 36°; 15% = 54°; 20% = 72°; 25% = 90°; 50% = 180°.',
      },
      {
        id: 'sec-pie-2',
        title: 'Sector Sums & Differences',
        content: 'To find (Sector A - Sector B) or (Sector A + Sector B) in rupees, subtract or add the percentages/degrees FIRST, then multiply by the Total!',
      },
    ],
    methods: [
      {
        id: 'meth-pie-1',
        name: 'Degree-to-Total Direct Scaling',
        description: 'When Total is a multiple of 360 (like 720 or 36,000), divide Total by 360 first to get Value per Degree, then multiply by sector degrees.',
      },
    ],
    tricks: [
      {
        id: 'trick-pie-1',
        title: '18°-Multiple Table',
        content: 'Every 18° is 5%! So 54° = 3 × 5% = 15%, 72° = 20%, 108° = 30%, 144° = 40%.',
      },
    ],
    examples: [
      {
        id: 'ex-pie-1',
        problem: 'Total = ₹72,000; Housing = 100°, Travel = 60°. Combined spend?',
        solution: '160° / 360° × 72,000 = 160 × 200 = ₹32,000.',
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

const TAG_TAB = { id: 'tag-table-di', name: 'Table DI', slug: 'table-di' };
const TAG_BAR = { id: 'tag-bar-graph', name: 'Bar Graph', slug: 'bar-graph' };
const TAG_LINE = { id: 'tag-line-graph', name: 'Line Graph', slug: 'line-graph' };
const TAG_PIE = { id: 'tag-pie-chart', name: 'Pie Chart', slug: 'pie-chart' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Table DI (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph39-tab-1',
    topic_id: NODE_TAB,
    question_text: 'A table shows monthly sales (units) of Company X: Jan = 120, Feb = 150, Mar = 180, Apr = 150, May = 200. Find the average monthly sales from Jan to May.',
    options: ['150', '160', '165', '170'],
    correctIndex: 1,
    explanation: 'Sum = 120 + 150 + 180 + 150 + 200 = 800. Average = 800 / 5 = 160.',
    difficulty: 'easy',
    tags: [TAG_TAB],
  }),
  makeQuestion({
    id: 'ph39-tab-2',
    topic_id: NODE_TAB,
    question_text: 'A college table lists students in Science / Commerce / Arts: College A has (200 / 150 / 100) and College B has (250 / 180 / 120). Find the ratio of total Science students to total Arts students across both colleges.',
    options: ['45 : 22', '40 : 21', '9 : 5', '25 : 12'],
    correctIndex: 0,
    explanation: 'Total Science = 200 + 250 = 450. Total Arts = 100 + 120 = 220. Ratio = 450 : 220 = 45 : 22.',
    difficulty: 'easy',
    tags: [TAG_TAB],
  }),
  makeQuestion({
    id: 'ph39-tab-3',
    topic_id: NODE_TAB,
    question_text: 'A table records bike production (in thousands) at Plant P: 2020 = 40, 2021 = 50, 2022 = 65. Find the percentage increase in production from 2020 to 2022.',
    options: ['50%', '60%', '62.5%', '65%'],
    correctIndex: 2,
    explanation: 'Percentage increase = [(65 - 40) / 40] × 100 = (25 / 40) × 100 = 62.5%.',
    difficulty: 'easy',
    tags: [TAG_TAB],
  }),
  makeQuestion({
    id: 'ph39-tab-4',
    topic_id: NODE_TAB,
    question_text: 'An expenditure table (in ₹ lakh) shows: Rent = 18, Salaries = 45, Marketing = 12, Utilities = 15. Salaries form what percentage of total expenditure?',
    options: ['40%', '45%', '50%', '55%'],
    correctIndex: 2,
    explanation: 'Total = 18 + 45 + 12 + 15 = 90. Salaries % = (45 / 90) × 100 = 50%.',
    difficulty: 'easy',
    tags: [TAG_TAB],
  }),
  makeQuestion({
    id: 'ph39-tab-pyq-1',
    topic_id: NODE_TAB,
    question_text: 'Cars sold by Dealer D across four quarters: Q1 = 240, Q2 = 300, Q3 = 360, Q4 = 300. By what percentage is Q3 sales more than Q1 sales?',
    options: ['33.33%', '40%', '50%', '60%'],
    correctIndex: 2,
    explanation: '[(360 - 240) / 240] × 100 = (120 / 240) × 100 = 50%.',
    difficulty: 'easy',
    tags: [TAG_TAB, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph39-tab-pyq-2',
    topic_id: NODE_TAB,
    question_text: 'Marks scored by a student out of 100 in four subjects are: Math = 88, Science = 82, English = 76, Social = 74. Find the overall percentage.',
    options: ['78%', '79%', '80%', '82%'],
    correctIndex: 2,
    explanation: 'Total = 88 + 82 + 76 + 74 = 320 out of 400 => (320 / 400) × 100 = 80%.',
    difficulty: 'easy',
    tags: [TAG_TAB, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Bar Graph (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph39-bar-1',
    topic_id: NODE_BAR,
    question_text: 'A bar graph shows wheat production (in tonnes): 2019 = 120, 2020 = 150, 2021 = 135, 2022 = 180. In which year was the percentage growth over the previous year the HIGHEST?',
    options: ['2020', '2021', '2022', 'Both 2020 and 2022'],
    correctIndex: 2,
    explanation: '2020: +30/120 = +25%. 2021: -10%. 2022: +45/135 = +33.33%. Highest growth is in 2022.',
    difficulty: 'medium',
    tags: [TAG_BAR],
  }),
  makeQuestion({
    id: 'ph39-bar-2',
    topic_id: NODE_BAR,
    question_text: 'A grouped bar graph shows Boys and Girls in Class X: Sec A (30 Boys, 20 Girls), Sec B (25 Boys, 35 Girls), Sec C (35 Boys, 25 Girls). Find the difference between total Boys and total Girls.',
    options: ['5', '10', '15', '20'],
    correctIndex: 1,
    explanation: 'Total Boys = 30 + 25 + 35 = 90. Total Girls = 20 + 35 + 25 = 80. Difference = 90 - 80 = 10.',
    difficulty: 'easy',
    tags: [TAG_BAR],
  }),
  makeQuestion({
    id: 'ph39-bar-3',
    topic_id: NODE_BAR,
    question_text: 'A bar chart shows Exports and Imports (in ₹ crore): 2021 (Exports 80, Imports 60) and 2022 (Exports 110, Imports 85). Find the total trade surplus (Exports − Imports) over the two years.',
    options: ['₹35 crore', '₹40 crore', '₹45 crore', '₹50 crore'],
    correctIndex: 2,
    explanation: 'Surplus = (80 - 60) + (110 - 85) = 20 + 25 = ₹45 crore.',
    difficulty: 'easy',
    tags: [TAG_BAR],
  }),
  makeQuestion({
    id: 'ph39-bar-4',
    topic_id: NODE_BAR,
    question_text: 'A bar graph displays monthly rainfall (in mm): Jun = 120, Jul = 240, Aug = 200, Sep = 160. Rainfall in July is what percentage of the total rainfall across the four months?',
    options: ['25%', '30%', '33⅓%', '35%'],
    correctIndex: 2,
    explanation: 'Total = 120 + 240 + 200 + 160 = 720 mm. July % = (240 / 720) × 100 = 33⅓%.',
    difficulty: 'easy',
    tags: [TAG_BAR],
  }),
  makeQuestion({
    id: 'ph39-bar-pyq-1',
    topic_id: NODE_BAR,
    question_text: 'A bar graph shows Income and Expenditure (in ₹ thousands): 2021 (Income 60, Exp 45) and 2022 (Income 75, Exp 50). Find the percentage increase in savings from 2021 to 2022.',
    options: ['50%', '60%', '66⅔%', '75%'],
    correctIndex: 2,
    explanation: 'Savings 2021 = 60 - 45 = 15; Savings 2022 = 75 - 50 = 25. % increase = (10 / 15) × 100 = 66⅔%.',
    difficulty: 'medium',
    tags: [TAG_BAR, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph39-bar-pyq-2',
    topic_id: NODE_BAR,
    question_text: 'In a bar chart of 5 cities\' populations (in lakhs): A = 12, B = 18, C = 15, D = 21, E = 14. How many cities have a population greater than the average population?',
    options: ['1', '2', '3', '4'],
    correctIndex: 1,
    explanation: 'Average = (12 + 18 + 15 + 21 + 14) / 5 = 80 / 5 = 16 lakhs. Cities > 16 are B (18) and D (21) => 2 cities.',
    difficulty: 'easy',
    tags: [TAG_BAR, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Line Graph (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph39-line-1',
    topic_id: NODE_LINE,
    question_text: 'A line graph tracks a company\'s profit (₹ crore): 2018 = 20, 2019 = 25, 2020 = 35, 2021 = 30, 2022 = 45. Find the ratio of profit in 2019 to profit in 2022.',
    options: ['4 : 9', '5 : 9', '5 : 7', '2 : 3'],
    correctIndex: 1,
    explanation: '25 : 45 = 5 : 9.',
    difficulty: 'easy',
    tags: [TAG_LINE],
  }),
  makeQuestion({
    id: 'ph39-line-2',
    topic_id: NODE_LINE,
    question_text: 'A line graph records temperature (°C): 6 AM = 18°, 9 AM = 24°, 12 PM = 32°, 3 PM = 34°, 6 PM = 26°. During which 3-hour interval did the temperature rise the fastest?',
    options: ['6 AM – 9 AM', '9 AM – 12 PM', '12 PM – 3 PM', '3 PM – 6 PM'],
    correctIndex: 1,
    explanation: '6–9 AM: +6°; 9 AM–12 PM: +8°; 12–3 PM: +2°; 3–6 PM: -8°. Fastest rise is 9 AM – 12 PM.',
    difficulty: 'easy',
    tags: [TAG_LINE],
  }),
  makeQuestion({
    id: 'ph39-line-3',
    topic_id: NODE_LINE,
    question_text: 'A line graph shows units produced by Factory A and Factory B: 2020 (A=400, B=350), 2021 (A=450, B=500), 2022 (A=550, B=500). Find the average production of Factory B over the 3 years.',
    options: ['425', '450', '467', '475'],
    correctIndex: 1,
    explanation: 'Factory B average = (350 + 500 + 500) / 3 = 1,350 / 3 = 450 units.',
    difficulty: 'easy',
    tags: [TAG_LINE],
  }),
  makeQuestion({
    id: 'ph39-line-4',
    topic_id: NODE_LINE,
    question_text: 'A line chart shows a stock\'s closing price: Mon = ₹200, Tue = ₹220, Wed = ₹198, Thu = ₹231. What was the percentage drop from Tuesday to Wednesday?',
    options: ['8%', '10%', '11%', '12%'],
    correctIndex: 1,
    explanation: 'Drop = [(220 - 198) / 220] × 100 = (22 / 220) × 100 = 10%.',
    difficulty: 'easy',
    tags: [TAG_LINE],
  }),
  makeQuestion({
    id: 'ph39-line-pyq-1',
    topic_id: NODE_LINE,
    question_text: 'A line graph shows Company X\'s revenue (₹ lakh): 2019 = 80, 2020 = 100, 2021 = 125. If the same annual percentage growth rate continues into 2022, what will be the revenue in 2022?',
    options: ['₹150 lakh', '₹155 lakh', '₹156.25 lakh', '₹160 lakh'],
    correctIndex: 2,
    explanation: 'Annual growth rate = +25% (×1.25 each year). In 2022 = 125 × 1.25 = ₹156.25 lakh.',
    difficulty: 'medium',
    tags: [TAG_LINE, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph39-line-pyq-2',
    topic_id: NODE_LINE,
    question_text: 'A line graph shows cumulative distance (km) travelled by a car at hourly marks: 1h = 50, 2h = 110, 3h = 170, 4h = 240. What distance was covered during the 4th hour alone?',
    options: ['50 km', '60 km', '70 km', '80 km'],
    correctIndex: 2,
    explanation: 'Distance in 4th hour = 240 - 170 = 70 km.',
    difficulty: 'easy',
    tags: [TAG_LINE, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Pie Chart (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph39-pie-1',
    topic_id: NODE_PIE,
    question_text: 'A pie chart divides a monthly budget of ₹36,000 into sectors. If Food occupies a central angle of 120°, how much is spent on Food?',
    options: ['₹9,000', '₹10,800', '₹12,000', '₹14,400'],
    correctIndex: 2,
    explanation: '(120 / 360) × 36,000 = (1/3) × 36,000 = ₹12,000.',
    difficulty: 'easy',
    tags: [TAG_PIE],
  }),
  makeQuestion({
    id: 'ph39-pie-2',
    topic_id: NODE_PIE,
    question_text: 'In a pie chart of 1,800 students\' subject choices, 25% chose Mathematics. What is the central angle of the Mathematics sector?',
    options: ['72°', '90°', '108°', '120°'],
    correctIndex: 1,
    explanation: '25% of 360° = (25 / 100) × 360° = 90°.',
    difficulty: 'easy',
    tags: [TAG_PIE],
  }),
  makeQuestion({
    id: 'ph39-pie-3',
    topic_id: NODE_PIE,
    question_text: 'A pie chart shows monthly expenses: Rent = 30%, Food = 25%, Education = 20%, Savings = 15%, Misc = 10%. If total income is ₹50,000, how much more is spent on Rent than on Education?',
    options: ['₹4,000', '₹5,000', '₹7,500', '₹10,000'],
    correctIndex: 1,
    explanation: 'Difference = (30% - 20%) = 10% of ₹50,000 = ₹5,000.',
    difficulty: 'easy',
    tags: [TAG_PIE],
  }),
  makeQuestion({
    id: 'ph39-pie-4',
    topic_id: NODE_PIE,
    question_text: 'A pie chart represents 720 library books: Fiction = 150°, Science = 90°, History = 60°, Others = 60°. How many Science books are there?',
    options: ['120', '150', '180', '240'],
    correctIndex: 2,
    explanation: '(90 / 360) × 720 = (1/4) × 720 = 180 books.',
    difficulty: 'easy',
    tags: [TAG_PIE],
  }),
  makeQuestion({
    id: 'ph39-pie-pyq-1',
    topic_id: NODE_PIE,
    question_text: 'In a pie chart, the central angle for Transport is 54°. What percentage of the total does Transport represent?',
    options: ['12%', '15%', '18%', '20%'],
    correctIndex: 1,
    explanation: '(54 / 360) × 100 = (3 / 20) × 100 = 15%.',
    difficulty: 'easy',
    tags: [TAG_PIE, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph39-pie-pyq-2',
    topic_id: NODE_PIE,
    question_text: 'A pie chart shows total expenditure of ₹72,000: Housing = 100°, Food = 80°, Travel = 60°, Others = 120°. Find the combined expenditure on Housing and Travel.',
    options: ['₹28,000', '₹30,000', '₹32,000', '₹36,000'],
    correctIndex: 2,
    explanation: 'Combined angle = 100° + 60° = 160°. Amount = (160 / 360) × 72,000 = 160 × 200 = ₹32,000.',
    difficulty: 'easy',
    tags: [TAG_PIE, TAG_PYQ],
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

console.log(`Phase 39 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
