import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_SI = 'd750409d-4c61-56b3-a8d7-9c7f6d25edbe';
const NODE_CI = '2e756084-268c-58ca-a97f-d1a0bbda1dc9';
const NODE_PART = 'c3d4f67b-1cf5-52c1-a6a3-15b454460d01';
const NODE_MIX = '018410cc-6b73-5ad5-b046-1bf6ffb920fd';
const NODE_AGE = '837ef1c6-bb98-5258-a1ae-f4b37889da42';

const LESSONS = [
  {
    id: 'lesson-quant-simple-interest',
    course_node_id: NODE_SI,
    title: 'Simple Interest: Linear Growth & Doubling Shortcuts',
    slug: 'simple-interest',
    summary: 'Compute SI without formulas using RT% of principal, solve multi-year amount gaps, and handle n-times growth questions.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-si-1',
        title: 'RT% Mental Model',
        content: 'Simple Interest grows linearly every year on the original Principal (P): SI = (R × T)% of P, and Amount A = P × [1 + RT/100].',
      },
      {
        id: 'sec-si-2',
        title: 'Sum Becoming n Times at SI',
        content: 'If a sum becomes n times itself in T years at SI, the interest earned is (n - 1) × P, so R × T = (n - 1) × 100. For two multiples n1 and n2 at the same rate: T2 / T1 = (n2 - 1) / (n1 - 1).',
      },
    ],
    methods: [
      {
        id: 'meth-si-1',
        name: 'Yearly Interest Subtraction',
        description: 'Given Amounts A1 at T1 years and A2 at T2 years, Annual SI = (A2 - A1) / (T2 - T1), and Principal = A1 - T1 × (Annual SI).',
      },
    ],
    tricks: [
      {
        id: 'trick-si-1',
        title: 'Rate-Delta Direct Addition',
        content: 'If the rate increases by ΔR% for T years, simply add (ΔR × T)% of Principal to the old Amount.',
      },
    ],
    examples: [
      {
        id: 'ex-si-1',
        problem: 'A sum becomes 4 times in 15 years at SI. When will it become 7 times?',
        solution: 'T2 / 15 = (7 - 1) / (4 - 1) = 6 / 3 = 2 => T2 = 30 years.',
      },
    ],
  },
  {
    id: 'lesson-quant-compound-interest',
    course_node_id: NODE_CI,
    title: 'Compound Interest: Successive % & CI–SI Difference',
    slug: 'compound-interest',
    summary: 'Use effective 2-year rates, tree/ratio methods, half-yearly scaling, and exact 2-year CI - SI difference formulas.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ci-1',
        title: 'Effective Rate & Compounding Frequency',
        content: 'For 2 years at R% p.a., effective CI% = 2R + R^2/100 (e.g., 10% -> 21%, 5% -> 10.25%). For half-yearly compounding, halve R and double T.',
      },
      {
        id: 'sec-ci-2',
        title: '2-Year CI - SI Difference & Exponential Doubling',
        content: 'For 2 years, CI - SI = P × (R/100)^2. At CI, if a sum becomes k times in T years, it becomes k^m times in m × T years.',
      },
    ],
    methods: [
      {
        id: 'meth-ci-1',
        name: 'Power-Ratio Rate Finder',
        description: 'Given Principal P, Amount A, and T years, simplify A / P to (b / a)^T; then Rate = [(b - a) / a] × 100.',
      },
    ],
    tricks: [
      {
        id: 'trick-ci-1',
        title: 'CI Multiplier Shortcut (k^m)',
        content: 'If ₹P triples in 4 years, it becomes 3^3 = 27 times in 3 × 4 = 12 years — multiply the time by the exponent!',
      },
    ],
    examples: [
      {
        id: 'ex-ci-1',
        problem: 'Find the difference between CI and SI on ₹5,000 at 8% p.a. for 2 years.',
        solution: 'CI - SI = 5000 × (8/100)^2 = 5000 × 64 / 10000 = ₹32.',
      },
    ],
  },
  {
    id: 'lesson-quant-partnership',
    course_node_id: NODE_PART,
    title: 'Partnership: Capital × Time Profit Sharing',
    slug: 'partnership',
    summary: 'Distribute business profits accurately when partners join late, leave early, or modify their capitals mid-year.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-part-1',
        title: 'Fundamental Profit Ratio Law',
        content: 'Profit Share is directly proportional to (Capital Invested × Time Period): P1 : P2 = (C1 × T1) : (C2 × T2).',
      },
      {
        id: 'sec-part-2',
        title: 'Mid-Year Capital Changes',
        content: 'When a partner changes their investment mid-year, split their timeline into segments and sum (Capital_i × Months_i) across the whole year.',
      },
    ],
    methods: [
      {
        id: 'meth-part-1',
        name: 'Segment-Sum Timeline',
        description: 'Compute each partner\'s effective rupee-months by summing (amount × duration) for every interval before taking ratios.',
      },
    ],
    tricks: [
      {
        id: 'trick-part-1',
        title: 'Cancel Common Zeros First',
        content: 'If investments are ₹12,000 and ₹18,000, drop the 1,000s immediately and work with 12 and 18 (or 2 and 3).',
      },
    ],
    examples: [
      {
        id: 'ex-part-1',
        problem: 'A invests ₹12,000 for 12 months and B joins after 4 months with ₹18,000. Find profit ratio.',
        solution: 'A : B = (12 × 12) : (18 × 8) = 144 : 144 = 1 : 1.',
      },
    ],
  },
  {
    id: 'lesson-quant-mixture-alligation',
    course_node_id: NODE_MIX,
    title: 'Mixture & Alligation: Cross-Difference & Repeated Replacement',
    slug: 'mixture-and-alligation',
    summary: 'Apply the Alligation cross rule for weighted averages, keep non-added components constant, and solve repeated dilution problems.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-mix-1',
        title: 'Alligation Cross Rule',
        content: 'When mixing Cheaper (C) and Dearer (D) to get Mean (M), Quantity of C : Quantity of D = (D - M) : (M - C). All three values must share the same unit (all CP, or all % concentration).',
      },
      {
        id: 'sec-mix-2',
        title: 'Repeated Removal & Replacement',
        content: 'From V litres of pure liquid, if x litres is drawn and replaced with water n times: Pure Liquid Left = V × (1 - x / V)^n.',
      },
    ],
    methods: [
      {
        id: 'meth-mix-1',
        name: 'Constant-Component Anchor',
        description: 'When adding ONLY water to a milk-water mix, the absolute quantity of milk does NOT change. Equate milk volume to its new percentage!',
      },
    ],
    tricks: [
      {
        id: 'trick-mix-1',
        title: 'Equal-Quantity Vessel Merge',
        content: 'To mix equal volumes of two vessels with ratios a:b and c:d, scale both totals (a+b) and (c+d) to their LCM, then add directly.',
      },
    ],
    examples: [
      {
        id: 'ex-mix-1',
        problem: 'In what ratio must ₹40/kg rice be mixed with ₹60/kg rice to get ₹48/kg?',
        solution: '(60 - 48) : (48 - 40) = 12 : 8 = 3 : 2.',
      },
    ],
  },
  {
    id: 'lesson-quant-problems-ages',
    course_node_id: NODE_AGE,
    title: 'Problems on Ages: Constant Gap & Ratio-Shift Scaling',
    slug: 'problems-on-ages',
    summary: 'Solve past, present, and future age word problems in seconds using the invariant age-difference principle.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-age-1',
        title: 'Invariant Age Difference',
        content: 'The difference between two people\'s ages NEVER changes over time! Always keep the gap between ratio parts equal across past, present, and future.',
      },
      {
        id: 'sec-age-2',
        title: 'Family Average & Birth/Marriage Shifts',
        content: 'Total age of N people increases by N × T after T years. Subtract the old sum from the new sum to find a newborn or new member\'s age.',
      },
    ],
    methods: [
      {
        id: 'meth-age-1',
        name: 'Gap-Equalized Ratio Shift',
        description: 'Scale two ratios a:b and c:d so (b - a) = (d - c). Then the shift (c - a) in ratio units directly equals the elapsed years.',
      },
    ],
    tricks: [
      {
        id: 'trick-age-1',
        title: 'Back-Track Sum Shift',
        content: 'To move a sum of K people\'s ages back by T years, subtract K × T from the present sum before splitting by ratio.',
      },
    ],
    examples: [
      {
        id: 'ex-age-1',
        problem: 'Present ratio of A:B is 4:5. After 6 years it becomes 5:6. Find A\'s present age.',
        solution: 'Gap is 1 in both ratios; shift = 5 - 4 = 1 unit = 6 years. A = 4 × 6 = 24 years.',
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

const TAG_SI = { id: 'tag-simple-interest', name: 'Simple Interest', slug: 'simple-interest' };
const TAG_CI = { id: 'tag-compound-interest', name: 'Compound Interest', slug: 'compound-interest' };
const TAG_PART = { id: 'tag-partnership', name: 'Partnership', slug: 'partnership' };
const TAG_MIX = { id: 'tag-mixture-alligation', name: 'Mixture and Alligation', slug: 'mixture-and-alligation' };
const TAG_AGE = { id: 'tag-problems-ages', name: 'Problems on Ages', slug: 'problems-on-ages' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Simple Interest (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph23-si-1',
    topic_id: NODE_SI,
    question_text: 'Find the simple interest on ₹4,500 at 8% per annum for 3 years.',
    options: ['₹960', '₹1,040', '₹1,080', '₹1,120'],
    correctIndex: 2,
    explanation: 'SI = (4500 × 8 × 3) / 100 = 45 × 24 = ₹1,080.',
    difficulty: 'easy',
    tags: [TAG_SI],
  }),
  makeQuestion({
    id: 'ph23-si-2',
    topic_id: NODE_SI,
    question_text: 'A sum of money doubles itself in 8 years at simple interest. What is the rate of interest per annum?',
    options: ['10%', '12%', '12.5%', '15%'],
    correctIndex: 2,
    explanation: 'Rate = [(2 - 1) × 100] / 8 = 100 / 8 = 12.5% p.a.',
    difficulty: 'easy',
    tags: [TAG_SI],
  }),
  makeQuestion({
    id: 'ph23-si-3',
    topic_id: NODE_SI,
    question_text: 'At simple interest, a sum amounts to ₹1,200 in 2 years and ₹1,350 in 5 years. Find the principal.',
    options: ['₹1,000', '₹1,050', '₹1,100', '₹1,150'],
    correctIndex: 2,
    explanation: '3 years SI = 1350 - 1200 = ₹150 => 1 year SI = ₹50. Principal = 1200 - (2 × 50) = ₹1,100.',
    difficulty: 'medium',
    tags: [TAG_SI],
  }),
  makeQuestion({
    id: 'ph23-si-4',
    topic_id: NODE_SI,
    question_text: 'A sum of ₹2,000 amounts to ₹2,600 in 3 years at simple interest. If the interest rate is increased by 4% p.a., what will it amount to in 3 years?',
    options: ['₹2,720', '₹2,800', '₹2,840', '₹2,920'],
    correctIndex: 2,
    explanation: 'Extra SI = (2000 × 4 × 3) / 100 = ₹240. New amount = 2600 + 240 = ₹2,840.',
    difficulty: 'easy',
    tags: [TAG_SI],
  }),
  makeQuestion({
    id: 'ph23-si-pyq-1',
    topic_id: NODE_SI,
    question_text: 'A sum becomes 4 times itself in 15 years at simple interest. In how many years will it become 7 times itself at the same rate?',
    options: ['25 years', '30 years', '35 years', '40 years'],
    correctIndex: 1,
    explanation: 'T2 / 15 = (7 - 1) / (4 - 1) = 6 / 3 = 2 => T2 = 30 years.',
    difficulty: 'easy',
    tags: [TAG_SI, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph23-si-pyq-2',
    topic_id: NODE_SI,
    question_text: 'The simple interest on a sum for 5 years is 2/5 of the principal. Find the rate of interest per annum.',
    options: ['6%', '7.5%', '8%', '10%'],
    correctIndex: 2,
    explanation: 'SI = (2/5)P = 40% of P in 5 years => Rate = 40% / 5 = 8% p.a.',
    difficulty: 'easy',
    tags: [TAG_SI, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Compound Interest (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph23-ci-1',
    topic_id: NODE_CI,
    question_text: 'Find the compound interest on ₹10,000 at 10% per annum for 2 years compounded annually.',
    options: ['₹2,000', '₹2,100', '₹2,200', '₹2,420'],
    correctIndex: 1,
    explanation: 'Effective 2-year CI rate at 10% = 10 + 10 + 1 = 21%. CI = 21% of 10,000 = ₹2,100.',
    difficulty: 'easy',
    tags: [TAG_CI],
  }),
  makeQuestion({
    id: 'ph23-ci-2',
    topic_id: NODE_CI,
    question_text: 'The difference between compound interest and simple interest on a sum at 10% p.a. for 2 years is ₹65. Find the sum.',
    options: ['₹5,500', '₹6,000', '₹6,500', '₹7,000'],
    correctIndex: 2,
    explanation: 'CI - SI = P × (10/100)^2 = P / 100 = 65 => P = ₹6,500.',
    difficulty: 'easy',
    tags: [TAG_CI],
  }),
  makeQuestion({
    id: 'ph23-ci-3',
    topic_id: NODE_CI,
    question_text: 'A sum of money triples itself in 4 years at compound interest. In how many years will it become 27 times itself?',
    options: ['8 years', '12 years', '16 years', '36 years'],
    correctIndex: 1,
    explanation: '27 = 3^3. Since it becomes 3 times in 4 years, it becomes 3^3 times in 3 × 4 = 12 years.',
    difficulty: 'easy',
    tags: [TAG_CI],
  }),
  makeQuestion({
    id: 'ph23-ci-4',
    topic_id: NODE_CI,
    question_text: 'Find the compound interest on ₹8,000 at 10% p.a. for 1 year, compounded half-yearly.',
    options: ['₹800', '₹810', '₹820', '₹840'],
    correctIndex: 2,
    explanation: 'Half-yearly rate = 5% for 2 periods => effective rate = 5 + 5 + 0.25 = 10.25%. CI = 10.25% of 8000 = ₹820.',
    difficulty: 'medium',
    tags: [TAG_CI],
  }),
  makeQuestion({
    id: 'ph23-ci-pyq-1',
    topic_id: NODE_CI,
    question_text: 'What is the difference between compound interest and simple interest on ₹5,000 at 8% p.a. for 2 years?',
    options: ['₹24', '₹30', '₹32', '₹40'],
    correctIndex: 2,
    explanation: 'CI - SI = 5000 × (8/100)^2 = 5000 × 64 / 10000 = ₹32.',
    difficulty: 'easy',
    tags: [TAG_CI, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph23-ci-pyq-2',
    topic_id: NODE_CI,
    question_text: 'A sum of ₹12,000 amounts to ₹15,972 in 3 years at compound interest compounded annually. Find the rate of interest p.a.',
    options: ['8%', '10%', '12%', '15%'],
    correctIndex: 1,
    explanation: 'A / P = 15972 / 12000 = 1331 / 1000 = (11/10)^3 => Rate = (1/10) × 100 = 10% p.a.',
    difficulty: 'medium',
    tags: [TAG_CI, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Partnership (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph23-part-1',
    topic_id: NODE_PART,
    question_text: 'A and B invest ₹4,000 and ₹6,000 in a business for 1 year. If the total profit is ₹2,500, find A\'s share.',
    options: ['₹1,000', '₹1,200', '₹1,500', '₹1,600'],
    correctIndex: 0,
    explanation: 'Profit ratio = 4000 : 6000 = 2 : 3. A\'s share = (2/5) × 2500 = ₹1,000.',
    difficulty: 'easy',
    tags: [TAG_PART],
  }),
  makeQuestion({
    id: 'ph23-part-2',
    topic_id: NODE_PART,
    question_text: 'P invests ₹5,000 for 8 months and Q invests ₹6,000 for 5 months. Find the ratio of their profits.',
    options: ['3 : 4', '4 : 3', '5 : 6', '8 : 5'],
    correctIndex: 1,
    explanation: 'P : Q = (5000 × 8) : (6000 × 5) = 40 : 30 = 4 : 3.',
    difficulty: 'easy',
    tags: [TAG_PART],
  }),
  makeQuestion({
    id: 'ph23-part-3',
    topic_id: NODE_PART,
    question_text: 'A starts a business with ₹12,000. After 4 months, B joins with ₹18,000. At the end of the year, they share a profit of ₹6,000. Find B\'s share.',
    options: ['₹2,400', '₹3,000', '₹3,600', '₹4,000'],
    correctIndex: 1,
    explanation: 'A : B = (12000 × 12) : (18000 × 8) = 144 : 144 = 1 : 1. B\'s share = 6000 / 2 = ₹3,000.',
    difficulty: 'medium',
    tags: [TAG_PART],
  }),
  makeQuestion({
    id: 'ph23-part-4',
    topic_id: NODE_PART,
    question_text: 'X, Y, and Z invest in the ratio 2 : 3 : 5 and their investment durations are in the ratio 4 : 5 : 6. Find the ratio of their profits.',
    options: ['8 : 15 : 30', '6 : 15 : 30', '8 : 12 : 30', '4 : 15 : 30'],
    correctIndex: 0,
    explanation: 'Profit ratio = (2 × 4) : (3 × 5) : (5 × 6) = 8 : 15 : 30.',
    difficulty: 'easy',
    tags: [TAG_PART],
  }),
  makeQuestion({
    id: 'ph23-part-pyq-1',
    topic_id: NODE_PART,
    question_text: 'A and B enter a partnership with capitals in the ratio 5 : 6. After 4 months, A withdraws 1/5 of his capital while B increases his capital by 1/3. Find their profit ratio at the end of 1 year.',
    options: ['13 : 22', '12 : 21', '13 : 20', '15 : 22'],
    correctIndex: 0,
    explanation: 'A = 5×4 + 4×8 = 52. B = 6×4 + 8×8 = 88. Ratio = 52 : 88 = 13 : 22.',
    difficulty: 'hard',
    tags: [TAG_PART, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph23-part-pyq-2',
    topic_id: NODE_PART,
    question_text: 'A, B, and C share profit in the ratio 3 : 4 : 5. If C\'s share is ₹400 more than A\'s share, find the total profit.',
    options: ['₹2,000', '₹2,200', '₹2,400', '₹2,800'],
    correctIndex: 2,
    explanation: 'C - A = 5 - 3 = 2 units = ₹400 => 1 unit = ₹200. Total = (3 + 4 + 5) × 200 = ₹2,400.',
    difficulty: 'easy',
    tags: [TAG_PART, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Mixture & Alligation (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph23-mix-1',
    topic_id: NODE_MIX,
    question_text: 'In what ratio must rice at ₹40/kg be mixed with rice at ₹60/kg to get a mixture worth ₹48/kg?',
    options: ['2 : 3', '3 : 2', '4 : 3', '3 : 4'],
    correctIndex: 1,
    explanation: 'By Alligation: (60 - 48) : (48 - 40) = 12 : 8 = 3 : 2.',
    difficulty: 'easy',
    tags: [TAG_MIX],
  }),
  makeQuestion({
    id: 'ph23-mix-2',
    topic_id: NODE_MIX,
    question_text: 'A 45-litre mixture of milk and water contains 20% water. How much water must be added to make water 25% of the new mixture?',
    options: ['2 litres', '3 litres', '4 litres', '5 litres'],
    correctIndex: 1,
    explanation: 'Milk = 80% of 45 = 36 L (constant). New total where 36 L is 75% = 36 / 0.75 = 48 L. Water added = 48 - 45 = 3 litres.',
    difficulty: 'medium',
    tags: [TAG_MIX],
  }),
  makeQuestion({
    id: 'ph23-mix-3',
    topic_id: NODE_MIX,
    question_text: 'A vessel contains 80 litres of pure milk. 8 litres of milk is drawn and replaced with water; this process is repeated once more. How much milk is left?',
    options: ['64 litres', '64.8 litres', '65.2 litres', '66 litres'],
    correctIndex: 1,
    explanation: 'Milk left = 80 × (1 - 8/80)^2 = 80 × (9/10)^2 = 80 × 0.81 = 64.8 litres.',
    difficulty: 'medium',
    tags: [TAG_MIX],
  }),
  makeQuestion({
    id: 'ph23-mix-4',
    topic_id: NODE_MIX,
    question_text: 'In what ratio must water be mixed with milk costing ₹30/litre to gain 20% by selling the mixture at ₹30/litre?',
    options: ['1 : 4', '1 : 5', '1 : 6', '2 : 5'],
    correctIndex: 1,
    explanation: 'Mean CP of mixture = 30 / 1.2 = ₹25/L. Alligation with Water (₹0) and Milk (₹30): Water : Milk = (30 - 25) : (25 - 0) = 5 : 25 = 1 : 5.',
    difficulty: 'medium',
    tags: [TAG_MIX],
  }),
  makeQuestion({
    id: 'ph23-mix-pyq-1',
    topic_id: NODE_MIX,
    question_text: 'Two vessels A and B contain milk and water in the ratios 3 : 2 and 7 : 3 respectively. If equal quantities from both are mixed, find the ratio of milk to water in the new mixture.',
    options: ['11 : 9', '13 : 7', '12 : 8', '14 : 6'],
    correctIndex: 1,
    explanation: 'Scale 3:2 (sum 5) to 6:4 (sum 10) to match 7:3 (sum 10). Adding: (6 + 7) : (4 + 3) = 13 : 7.',
    difficulty: 'medium',
    tags: [TAG_MIX, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph23-mix-pyq-2',
    topic_id: NODE_MIX,
    question_text: 'A 60-litre mixture has milk and water in the ratio 2 : 1. How much water must be added to make the ratio 1 : 2?',
    options: ['30 litres', '40 litres', '50 litres', '60 litres'],
    correctIndex: 3,
    explanation: 'Milk = 40 L, Water = 20 L. For 1 : 2, water must be 2 × 40 = 80 L. Water to add = 80 - 20 = 60 litres.',
    difficulty: 'easy',
    tags: [TAG_MIX, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Problems on Ages (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph23-age-1',
    topic_id: NODE_AGE,
    question_text: 'The ratio of the present ages of A and B is 4 : 5. After 6 years, the ratio becomes 5 : 6. Find A\'s present age.',
    options: ['20 years', '24 years', '28 years', '30 years'],
    correctIndex: 1,
    explanation: 'Gap is 1 in both ratios; 1 unit shift = 6 years. A\'s present age = 4 × 6 = 24 years.',
    difficulty: 'easy',
    tags: [TAG_AGE],
  }),
  makeQuestion({
    id: 'ph23-age-2',
    topic_id: NODE_AGE,
    question_text: 'The sum of the present ages of a father and son is 50 years. Five years ago, the father\'s age was 7 times the son\'s age. Find the son\'s present age.',
    options: ['8 years', '10 years', '12 years', '15 years'],
    correctIndex: 1,
    explanation: '5 years ago, sum = 50 - 10 = 40. Ratio 7 : 1 => 8 units = 40 => son was 5. Present age = 5 + 5 = 10 years.',
    difficulty: 'easy',
    tags: [TAG_AGE],
  }),
  makeQuestion({
    id: 'ph23-age-3',
    topic_id: NODE_AGE,
    question_text: 'A father is 30 years older than his son. In 5 years, he will be 3 times as old as his son. Find the son\'s present age.',
    options: ['8 years', '10 years', '12 years', '15 years'],
    correctIndex: 1,
    explanation: 'Age difference stays 30. In 5 years, 3x - x = 30 => x = 15. Son\'s present age = 15 - 5 = 10 years.',
    difficulty: 'medium',
    tags: [TAG_AGE],
  }),
  makeQuestion({
    id: 'ph23-age-4',
    topic_id: NODE_AGE,
    question_text: 'Five years ago, the average age of a family of 4 members was 24 years. With a baby born since then, the average age of the 5 members today is still 24 years. Find the baby\'s present age.',
    options: ['2 years', '3 years', '4 years', '5 years'],
    correctIndex: 2,
    explanation: 'Present sum of 4 members = 4 × (24 + 5) = 116. Present sum of 5 members = 5 × 24 = 120. Baby = 120 - 116 = 4 years.',
    difficulty: 'medium',
    tags: [TAG_AGE],
  }),
  makeQuestion({
    id: 'ph23-age-pyq-1',
    topic_id: NODE_AGE,
    question_text: 'The present ages of P and Q are in the ratio 5 : 7. Six years ago, the ratio was 7 : 11. Find Q\'s present age.',
    options: ['20 years', '24 years', '28 years', '32 years'],
    correctIndex: 2,
    explanation: 'Scale 5:7 to 10:14 (gap 4, matching 7:11). Shift = 10 - 7 = 3 units = 6 years => 1 unit = 2 years. Q = 14 × 2 = 28 years.',
    difficulty: 'medium',
    tags: [TAG_AGE, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph23-age-pyq-2',
    topic_id: NODE_AGE,
    question_text: 'The product of the present ages of Ram and Shyam is 180. If Ram is 3 years older than Shyam, find Shyam\'s present age.',
    options: ['10 years', '12 years', '15 years', '18 years'],
    correctIndex: 1,
    explanation: 'x(x + 3) = 180 => 12 × 15 = 180 => Shyam\'s age = 12 years.',
    difficulty: 'easy',
    tags: [TAG_AGE, TAG_PYQ],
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

console.log(`Phase 23 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
