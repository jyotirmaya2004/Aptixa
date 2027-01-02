import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_CASE = '58464811-3b79-5b7d-ac7d-a81bfe912d04';
const NODE_MIX = 'f38d42de-3539-5915-ad7d-64cfe37ad34d';
const NODE_MISS = '95af71b5-7866-55b8-b2e7-cc7f4990f11a';
const NODE_COMP = '1f5a8881-4568-52e4-8866-6ffea96c8681';

const LESSONS = [
  {
    id: 'lesson-quant-di-caselet',
    course_node_id: NODE_CASE,
    title: 'Data Interpretation — Caselet DI: Paragraph-to-Table Structuring',
    slug: 'caselet-di',
    summary: 'Convert dense word paragraphs into clean 2×2 grids or Venn diagrams before answering multi-part questions.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-case-1',
        title: 'Paragraph-to-Matrix Translation',
        content: 'Read the paragraph once to identify the two dimensions (e.g., Department × Gender, or Subject × Pass/Fail). Draw a quick grid and fill absolute numbers as you go.',
      },
      {
        id: 'sec-case-2',
        title: 'Two-Set Venn Overlap Formula',
        content: 'For "both" and "neither" caselets: n(A ∪ B) = n(A) + n(B) - n(A ∩ B), and Neither = Total - n(A ∪ B).',
      },
    ],
    methods: [
      {
        id: 'meth-case-1',
        name: 'Sequential Percentage Funnel',
        description: 'Compute the primary split first (e.g., 60% of 400 = 240), then immediately apply the sub-ratio (3/8 of 240 = 90) without rewriting earlier totals.',
      },
    ],
    tricks: [
      {
        id: 'trick-case-1',
        title: 'Complement-First Check',
        content: 'If 60% are in Tech, Operations is automatically 40% — always verify that sub-groups sum to 100% of the total.',
      },
    ],
    examples: [
      {
        id: 'ex-case-1',
        problem: 'Of 500 students, 280 play Cricket, 200 play Football, 60 play both. How many play neither?',
        solution: 'At least one = 280 + 200 - 60 = 420. Neither = 500 - 420 = 80.',
      },
    ],
  },
  {
    id: 'lesson-quant-di-mixed',
    course_node_id: NODE_MIX,
    title: 'Data Interpretation — Mixed DI: Cross-Chart Linking',
    slug: 'mixed-di',
    summary: 'Combine totals from Pie/Bar/Line charts with percentage breakdowns from secondary tables cleanly and without rounding drift.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-mixdi-1',
        title: 'Two-Stage Chart Chaining',
        content: 'Chart 1 usually gives the Category Total (via pie %, degree, or bar height), while Chart 2 gives the Sub-Category Rate (pass %, female %, profit margin). Multiply Stage 1 × Stage 2 per category, then sum.',
      },
      {
        id: 'sec-mixdi-2',
        title: 'Keep Fractions Exact Until the Sum',
        content: 'When computing ratios between two linked categories, write (Total_1 × Rate_1) : (Total_2 × Rate_2) and cancel common factors before multiplying.',
      },
    ],
    methods: [
      {
        id: 'meth-mixdi-1',
        name: 'Category-by-Category Accumulator',
        description: 'Compute each branch (e.g., IT females, HR females, Sales females) cleanly in one line, then add the three integers.',
      },
    ],
    tricks: [
      {
        id: 'trick-mixdi-1',
        title: 'Degree-to-Total Pre-Multiplier',
        content: 'If Total = 1,200 across 360°, 1° = 10/3 students (or 36° = 120 students), making 216° (6×36° = 720) instant!',
      },
    ],
    examples: [
      {
        id: 'ex-mixdi-1',
        problem: 'Store A=400 (45% Dell), Store B=500 (60% Dell). Total Dell?',
        solution: '400×0.45 + 500×0.60 = 180 + 300 = 480.',
      },
    ],
  },
  {
    id: 'lesson-quant-di-missing',
    course_node_id: NODE_MISS,
    title: 'Data Interpretation — Missing DI: Back-Solving Blanks',
    slug: 'missing-di',
    summary: 'Recover missing cells in tables and pie charts using row totals, averages, SI/Profit formulas, and cross-row % links.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-miss-1',
        title: 'Four Ways to Recover a Missing Cell',
        content: '1) Row/Column Total minus known entries. 2) (Average × Count) minus known entries. 3) 100% (or 360°) minus known pie sectors. 4) Formula constraint (e.g., SI = PRT/100, or SP = CP(1 + P/100)).',
      },
      {
        id: 'sec-miss-2',
        title: 'Relative-Link Blanks',
        content: 'When a blank cell says "20% more than Q1", fill that blank FIRST before computing the full-year sum or average.',
      },
    ],
    methods: [
      {
        id: 'meth-miss-1',
        name: 'Constraint-First Recovery',
        description: 'Spot the single equation containing only ONE unknown (the blank cell), solve for it, and verify it against the total.',
      },
    ],
    tricks: [
      {
        id: 'trick-miss-1',
        title: 'Percentage-to-Total Pie Recovery',
        content: 'Once you find the missing sector\'s % (100% - sum of others), divide its absolute value by that % to get the 100% grand total.',
      },
    ],
    examples: [
      {
        id: 'ex-miss-1',
        problem: '5 scores: 72, 84, ?, 68, 90 with average 78. Find missing score.',
        solution: 'Total = 5 × 78 = 390. Sum of 4 = 314. Missing = 390 - 314 = 76.',
      },
    ],
  },
  {
    id: 'lesson-quant-di-comparison',
    course_node_id: NODE_COMP,
    title: 'Data Comparison: Quantity I vs Quantity II Evaluation',
    slug: 'data-comparison',
    summary: 'Compare two independent quantities (or quadratic solution sets) accurately and spot ≤, ≥, or Cannot-Be-Determined cases.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-dcomp-1',
        title: 'Five Comparison Outcomes',
        content: 'Evaluate Quantity I and Quantity II independently, then check: Q1 > Q2, Q1 < Q2, Q1 >= Q2, Q1 <= Q2, or Q1 = Q2 / No relation (CBD).',
      },
      {
        id: 'sec-dcomp-2',
        title: 'Set-to-Set Comparison for Quadratics',
        content: 'When Q1 = {x1, x2} and Q2 = {y1, y2}, compare EVERY pair (x_i, y_j)! If one pair gives < and another gives =, the answer is ≤ (NOT <). If one gives < and another gives >, the answer is "Cannot be determined".',
      },
    ],
    methods: [
      {
        id: 'meth-dcomp-1',
        name: 'Min-Max Interval Overlap Check',
        description: 'Sort roots: if max(Q1) <= min(Q2) with equality at the boundary, then Q1 <= Q2; if max(Q1) < min(Q2) strictly, then Q1 < Q2.',
      },
    ],
    tricks: [
      {
        id: 'trick-dcomp-1',
        title: 'CI vs SI Instant Comparison',
        content: 'For the same Principal, positive Rate, and Time > 1 year, Compound Interest is ALWAYS strictly greater than Simple Interest (CI > SI).',
      },
    ],
    examples: [
      {
        id: 'ex-dcomp-1',
        problem: 'Q1: x from x^2 - 7x + 12 = 0. Q2: y from y^2 - 11y + 28 = 0. Compare.',
        solution: 'x in {3, 4}, y in {4, 7}. Every x <= every y, with equality at 4 => Quantity I ≤ Quantity II.',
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

const TAG_CASE = { id: 'tag-caselet-di', name: 'Caselet DI', slug: 'caselet-di' };
const TAG_MIX = { id: 'tag-mixed-di', name: 'Mixed DI', slug: 'mixed-di' };
const TAG_MISS = { id: 'tag-missing-di', name: 'Missing DI', slug: 'missing-di' };
const TAG_COMP = { id: 'tag-data-comparison', name: 'Data Comparison', slug: 'data-comparison' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Caselet DI (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph40-case-1',
    topic_id: NODE_CASE,
    question_text: 'In a company of 400 employees, 60% work in Tech and the rest in Operations. Among Tech employees, the ratio of Male to Female is 5 : 3. How many Female employees work in Tech?',
    options: ['80', '90', '100', '150'],
    correctIndex: 1,
    explanation: 'Tech employees = 60% of 400 = 240. Female in Tech = (3/8) × 240 = 90.',
    difficulty: 'easy',
    tags: [TAG_CASE],
  }),
  makeQuestion({
    id: 'ph40-case-2',
    topic_id: NODE_CASE,
    question_text: 'In a school of 500 students, 280 play Cricket, 200 play Football, and 60 play both. How many students play neither Cricket nor Football?',
    options: ['60', '70', '80', '100'],
    correctIndex: 2,
    explanation: 'Play at least one = 280 + 200 - 60 = 420. Neither = 500 - 420 = 80.',
    difficulty: 'easy',
    tags: [TAG_CASE],
  }),
  makeQuestion({
    id: 'ph40-case-3',
    topic_id: NODE_CASE,
    question_text: 'A shop sold 300 items on Monday (60% Shirts, rest Trousers). On Tuesday, Shirt sales rose by 25% and Trouser sales fell by 10%. Find total items sold on Tuesday.',
    options: ['325', '330', '333', '345'],
    correctIndex: 2,
    explanation: 'Monday: Shirts = 180, Trousers = 120. Tuesday: Shirts = 180 × 1.25 = 225, Trousers = 120 × 0.9 = 108. Total = 225 + 108 = 333.',
    difficulty: 'medium',
    tags: [TAG_CASE],
  }),
  makeQuestion({
    id: 'ph40-case-4',
    topic_id: NODE_CASE,
    question_text: 'In an office of 240 staff, 1/3 travel by Metro, 25% travel by Bus, and the remaining travel by Car. How many staff travel by Car?',
    options: ['80', '90', '100', '110'],
    correctIndex: 2,
    explanation: 'Metro = (1/3)×240 = 80; Bus = 25% of 240 = 60. Car = 240 - (80 + 60) = 100.',
    difficulty: 'easy',
    tags: [TAG_CASE],
  }),
  makeQuestion({
    id: 'ph40-case-pyq-1',
    topic_id: NODE_CASE,
    question_text: 'A batch has 120 students, of whom 45% are girls. If 2/3 of the boys and 50% of the girls passed an exam, how many total students passed?',
    options: ['68', '71', '74', '76'],
    correctIndex: 1,
    explanation: 'Girls = 45% of 120 = 54 (passed = 27). Boys = 66 (passed = 2/3 × 66 = 44). Total passed = 27 + 44 = 71.',
    difficulty: 'medium',
    tags: [TAG_CASE, TAG_PYQ],
    source: 'IBPS PO Practice Archive',
  }),
  makeQuestion({
    id: 'ph40-case-pyq-2',
    topic_id: NODE_CASE,
    question_text: 'A library has 600 books: 40% are Fiction and 60% are Non-Fiction. If 25% of Fiction and 15% of Non-Fiction are issued out, how many books remain in the library?',
    options: ['474', '480', '486', '496'],
    correctIndex: 2,
    explanation: 'Fiction issued = 25% of 240 = 60. Non-Fiction issued = 15% of 360 = 54. Remaining = 600 - (60 + 54) = 486.',
    difficulty: 'easy',
    tags: [TAG_CASE, TAG_PYQ],
    source: 'Placement Practice Archive',
  }),

  // Mixed DI (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph40-mix-1',
    topic_id: NODE_MIX,
    question_text: 'A pie chart splits 1,000 employees into IT = 40%, HR = 25%, Sales = 35%. A table lists female share: IT = 30%, HR = 60%, Sales = 20%. Find the total number of female employees.',
    options: ['320', '330', '340', '360'],
    correctIndex: 2,
    explanation: 'IT = 400 × 0.30 = 120; HR = 250 × 0.60 = 150; Sales = 350 × 0.20 = 70. Total = 120 + 150 + 70 = 340.',
    difficulty: 'medium',
    tags: [TAG_MIX],
  }),
  makeQuestion({
    id: 'ph40-mix-2',
    topic_id: NODE_MIX,
    question_text: 'A bar chart shows total laptops sold: Store A = 400, Store B = 500. A pie chart splits Store A into Dell (45%) & HP (55%), and Store B into Dell (60%) & HP (40%). Find total Dell laptops sold.',
    options: ['450', '460', '480', '500'],
    correctIndex: 2,
    explanation: 'Total Dell = (400 × 0.45) + (500 × 0.60) = 180 + 300 = 480.',
    difficulty: 'easy',
    tags: [TAG_MIX],
  }),
  makeQuestion({
    id: 'ph40-mix-3',
    topic_id: NODE_MIX,
    question_text: 'A line graph shows total applicants: 2021 = 2,000 and 2022 = 2,500. A table shows selection rate: 2021 = 12% and 2022 = 16%. Find the ratio of selected candidates in 2021 to 2022.',
    options: ['2 : 5', '3 : 5', '3 : 4', '4 : 5'],
    correctIndex: 1,
    explanation: '2021 selected = 2000 × 0.12 = 240. 2022 selected = 2500 × 0.16 = 400. Ratio = 240 : 400 = 3 : 5.',
    difficulty: 'easy',
    tags: [TAG_MIX],
  }),
  makeQuestion({
    id: 'ph40-mix-4',
    topic_id: NODE_MIX,
    question_text: 'Total revenue of ₹60 lakh is split in a pie chart: North = 120°, South = 90°, West = 150°. A profit margin table gives: North = 20%, South = 10%, West = 12%. Find total profit (in ₹ lakh).',
    options: ['₹7.5 lakh', '₹8.0 lakh', '₹8.5 lakh', '₹9.0 lakh'],
    correctIndex: 2,
    explanation: 'North rev = 20 (profit 4); South rev = 15 (profit 1.5); West rev = 25 (profit 3). Total profit = 4 + 1.5 + 3 = ₹8.5 lakh.',
    difficulty: 'medium',
    tags: [TAG_MIX],
  }),
  makeQuestion({
    id: 'ph40-mix-pyq-1',
    topic_id: NODE_MIX,
    question_text: 'Total population of villages P and Q is 3,000 (P = 60%, Q = 40%). A literacy table shows P = 75% literate and Q = 65% literate. Find the total number of literate people across both villages.',
    options: ['2,080', '2,100', '2,130', '2,160'],
    correctIndex: 2,
    explanation: 'P = 1800 × 0.75 = 1350; Q = 1200 × 0.65 = 780. Total = 1350 + 780 = 2,130.',
    difficulty: 'medium',
    tags: [TAG_MIX, TAG_PYQ],
    source: 'IBPS PO Practice Archive',
  }),
  makeQuestion({
    id: 'ph40-mix-pyq-2',
    topic_id: NODE_MIX,
    question_text: 'A pie chart shows 1,200 students in Engineering (216°) and Medical (144°). A table shows pass rates: Engineering = 85%, Medical = 75%. How many total students passed?',
    options: ['952', '960', '972', '984'],
    correctIndex: 2,
    explanation: 'Eng = (216/360)×1200 = 720 => passed = 85% of 720 = 612. Med = 480 => passed = 75% of 480 = 360. Total = 972.',
    difficulty: 'medium',
    tags: [TAG_MIX, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),

  // Missing DI (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph40-miss-1',
    topic_id: NODE_MISS,
    question_text: 'A monthly expense table shows: Rent = ₹12,000, Food = ₹8,000, Travel = ?, Bills = ₹5,000, Total = ₹30,000. What percentage of total expenses is spent on Travel?',
    options: ['15%', '16⅔%', '18%', '20%'],
    correctIndex: 1,
    explanation: 'Travel = 30,000 - (12,000 + 8,000 + 5,000) = ₹5,000. % = (5,000 / 30,000) × 100 = 16⅔%.',
    difficulty: 'easy',
    tags: [TAG_MISS],
  }),
  makeQuestion({
    id: 'ph40-miss-2',
    topic_id: NODE_MISS,
    question_text: 'A missing-value table of test scores for 5 students shows: A = 72, B = 84, C = ?, D = 68, E = 90. If the average score of all 5 students is 78, find C\'s score.',
    options: ['74', '76', '78', '80'],
    correctIndex: 1,
    explanation: 'Total = 5 × 78 = 390. Sum of 4 = 72 + 84 + 68 + 90 = 314. Missing C = 390 - 314 = 76.',
    difficulty: 'easy',
    tags: [TAG_MISS],
  }),
  makeQuestion({
    id: 'ph40-miss-3',
    topic_id: NODE_MISS,
    question_text: 'A financial table entry has: Principal = ?, Rate = 8% p.a., Time = 3 years, Simple Interest = ₹1,440. Find the missing Principal.',
    options: ['₹5,000', '₹5,500', '₹6,000', '₹6,500'],
    correctIndex: 2,
    explanation: 'SI = (8 × 3)% = 24% of Principal = 1,440 => Principal = 1,440 × 100 / 24 = ₹6,000.',
    difficulty: 'easy',
    tags: [TAG_MISS],
  }),
  makeQuestion({
    id: 'ph40-miss-4',
    topic_id: NODE_MISS,
    question_text: 'A pie chart has 4 sectors: A = 28%, B = 32%, C = ?, D = 15%. If Sector C represents 150 units, find the total number of units.',
    options: ['500', '550', '600', '650'],
    correctIndex: 2,
    explanation: 'C% = 100 - (28 + 32 + 15) = 25%. Since 25% = 150 units, Total = 150 × 4 = 600 units.',
    difficulty: 'easy',
    tags: [TAG_MISS],
  }),
  makeQuestion({
    id: 'ph40-miss-pyq-1',
    topic_id: NODE_MISS,
    question_text: 'A missing-cell profit table lists: Cost Price = ₹800, Profit% = ?, Selling Price = ₹920. Find the missing Profit%.',
    options: ['12%', '14%', '15%', '16%'],
    correctIndex: 2,
    explanation: 'Profit% = [(920 - 800) / 800] × 100 = 120 / 8 = 15%.',
    difficulty: 'easy',
    tags: [TAG_MISS, TAG_PYQ],
    source: 'IBPS PO Practice Archive',
  }),
  makeQuestion({
    id: 'ph40-miss-pyq-2',
    topic_id: NODE_MISS,
    question_text: 'A quarterly sales table has: Q1 = 150, Q2 = ?, Q3 = 210, Q4 = 240. If Q2 sales are 20% more than Q1 sales, find the average quarterly sales for the year.',
    options: ['190', '195', '200', '205'],
    correctIndex: 1,
    explanation: 'Q2 = 150 × 1.2 = 180. Total = 150 + 180 + 210 + 240 = 780. Average = 780 / 4 = 195.',
    difficulty: 'easy',
    tags: [TAG_MISS, TAG_PYQ],
    source: 'SBI Clerk Practice Archive',
  }),

  // Data Comparison (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph40-comp-1',
    topic_id: NODE_COMP,
    question_text: 'Compare Quantity I and Quantity II:\nQuantity I: Simple Interest on ₹5,000 at 8% p.a. for 2 years.\nQuantity II: Compound Interest on ₹5,000 at 8% p.a. for 2 years.',
    options: ['Quantity I > Quantity II', 'Quantity I < Quantity II', 'Quantity I = Quantity II', 'Cannot be determined'],
    correctIndex: 1,
    explanation: 'Quantity I = ₹800; Quantity II = ₹832. Hence Quantity I < Quantity II.',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph40-comp-2',
    topic_id: NODE_COMP,
    question_text: 'Compare Quantity I and Quantity II:\nQuantity I: Area of a square of side 12 cm.\nQuantity II: Area of a rectangle of length 16 cm and breadth 9 cm.',
    options: ['Quantity I > Quantity II', 'Quantity I < Quantity II', 'Quantity I = Quantity II', 'Cannot be determined'],
    correctIndex: 2,
    explanation: 'Quantity I = 12² = 144 cm²; Quantity II = 16 × 9 = 144 cm². Hence Quantity I = Quantity II.',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph40-comp-3',
    topic_id: NODE_COMP,
    question_text: 'Compare Quantity I and Quantity II:\nQuantity I: Speed (km/h) of a 200 m train crossing a pole in 10 seconds.\nQuantity II: Speed (km/h) of a car covering 180 km in 3 hours.',
    options: ['Quantity I > Quantity II', 'Quantity I < Quantity II', 'Quantity I = Quantity II', 'Cannot be determined'],
    correctIndex: 0,
    explanation: 'Quantity I = (200/10) × 18/5 = 72 km/h; Quantity II = 180/3 = 60 km/h. Hence Quantity I > Quantity II.',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph40-comp-4',
    topic_id: NODE_COMP,
    question_text: 'Compare Quantity I (x) and Quantity II (y):\nQuantity I: x² − 7x + 12 = 0\nQuantity II: y² − 11y + 28 = 0',
    options: ['Quantity I > Quantity II', 'Quantity I < Quantity II', 'Quantity I ≤ Quantity II', 'Quantity I ≥ Quantity II'],
    correctIndex: 2,
    explanation: 'x ∈ {3, 4} and y ∈ {4, 7}. Every root x ≤ every root y, with equality at 4 => Quantity I ≤ Quantity II.',
    difficulty: 'medium',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph40-comp-pyq-1',
    topic_id: NODE_COMP,
    question_text: 'Compare Quantity I and Quantity II:\nQuantity I: Days taken by A alone if A and B together finish a job in 6 days and B alone takes 15 days.\nQuantity II: 12 days.',
    options: ['Quantity I > Quantity II', 'Quantity I < Quantity II', 'Quantity I = Quantity II', 'Cannot be determined'],
    correctIndex: 1,
    explanation: 'Quantity I = (6 × 15)/(15 - 6) = 90 / 9 = 10 days; Quantity II = 12 days. Hence Quantity I < Quantity II.',
    difficulty: 'easy',
    tags: [TAG_COMP, TAG_PYQ],
    source: 'IBPS PO Practice Archive',
  }),
  makeQuestion({
    id: 'ph40-comp-pyq-2',
    topic_id: NODE_COMP,
    question_text: 'Compare Quantity I and Quantity II:\nQuantity I: Selling price of an item with CP = ₹400 sold at 25% profit.\nQuantity II: Selling price of an item marked at ₹600 sold at 15% discount.',
    options: ['Quantity I > Quantity II', 'Quantity I < Quantity II', 'Quantity I = Quantity II', 'Cannot be determined'],
    correctIndex: 1,
    explanation: 'Quantity I = 400 × 1.25 = ₹500; Quantity II = 600 × 0.85 = ₹510. Hence Quantity I < Quantity II.',
    difficulty: 'easy',
    tags: [TAG_COMP, TAG_PYQ],
    source: 'SBI PO Practice Archive',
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

console.log(`Phase 40 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
