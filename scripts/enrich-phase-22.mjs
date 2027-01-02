import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_PCT = 'a7495ae2-ebeb-5e3c-8032-ee6fb28841ba';
const NODE_RAT = 'ed67364a-499a-5b96-a648-271c03c33c8f';
const NODE_AVG = '0109cd7a-1e87-568a-af89-5036d8e62027';
const NODE_PL = '9689e511-ab76-580c-90f0-68faf3fab49b';
const NODE_DISC = '4d6e3fa2-1907-503c-a668-a01f1642b0eb';

const LESSONS = [
  {
    id: 'lesson-quant-percentage',
    course_node_id: NODE_PCT,
    title: 'Percentage: Fraction Equivalents & Successive Change',
    slug: 'percentage',
    summary: 'Convert percentages to fractions for instant mental calculation, solve A×B = constant problems, and apply successive % change.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-pct-1',
        title: 'Fraction-to-Percentage Mastery',
        content: 'Memorize key fractions: 1/2 = 50%, 1/3 = 33.33%, 1/4 = 25%, 1/5 = 20%, 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/11 = 9.09%, 1/12 = 8.33%. Converting 37.5% to 3/8 turns long decimals into 1-step integer cancellation.',
      },
      {
        id: 'sec-pct-2',
        title: 'Successive % Change & Constant Product Rule',
        content: 'Net change for two successive changes a% and b% is (a + b + ab/100)%. If Price × Consumption = Expenditure is constant and Price rises by p/q, Consumption must drop by p/(p+q).',
      },
    ],
    methods: [
      {
        id: 'meth-pct-1',
        name: '100-Base & Fraction Multiplier Method',
        description: 'Assume initial value = 100 (or denominator LCM for successive % changes) and track exact ratios step-by-step.',
      },
    ],
    tricks: [
      {
        id: 'trick-pct-1',
        title: 'AB Rule for Inverse Compensation',
        content: 'If A is 25% (1/4) more than B, then B is 1/(4+1) = 1/5 = 20% less than A. Increase numerator-to-sum, decrease numerator-to-difference.',
      },
    ],
    examples: [
      {
        id: 'ex-pct-1',
        problem: 'Price of sugar rises by 25%. By what % must consumption be reduced to keep expenditure unchanged?',
        solution: '25% = +1/4. To keep product constant, reduce by 1/(4+1) = 1/5 = 20%.',
      },
    ],
  },
  {
    id: 'lesson-quant-ratio-proportion',
    course_node_id: NODE_RAT,
    title: 'Ratio & Proportion: Merging Ratios, Proportionals & Coins',
    slug: 'ratio-and-proportion',
    summary: 'Combine multi-part ratios (A:B:C), compute mean/third/fourth proportionals, and solve coin-denomination and age-shift ratios.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-rat-1',
        title: 'Merging Ratios & Componendo-Dividendo',
        content: 'To merge A:B and B:C, equalize the common term B using LCM (or cross-multiply: A:B = a:b, B:C = c:d => A:B:C = ac : bc : bd).',
      },
      {
        id: 'sec-rat-2',
        title: 'Mean, Third & Fourth Proportionals',
        content: 'Mean proportional between a and b is sqrt(ab). Third proportional to a and b is b^2 / a. Fourth proportional to a, b, c is (b × c) / a.',
      },
    ],
    methods: [
      {
        id: 'meth-rat-1',
        name: 'Cross-Product Gap Balancing',
        description: 'When two ratios a:b and c:d differ by equal absolute shifts k, scale the ratios so (c - a) = (d - b), or solve (ax - k)/(bx - k) = c/d.',
      },
    ],
    tricks: [
      {
        id: 'trick-rat-1',
        title: 'Direct Substitution for Homogeneous Expressions',
        content: 'If a:b = 3:4, plug a = 3 and b = 4 directly into homogeneous expressions like (5a - 2b)/(7a + 2b).',
      },
    ],
    examples: [
      {
        id: 'ex-rat-1',
        problem: 'If A:B = 2:3 and B:C = 4:5, find A:B:C.',
        solution: 'Equalize B at LCM(3, 4) = 12: A:B = 8:12 and B:C = 12:15 => A:B:C = 8:12:15.',
      },
    ],
  },
  {
    id: 'lesson-quant-average',
    course_node_id: NODE_AVG,
    title: 'Average: Deviation Balancing & Replacement Shortcuts',
    slug: 'average',
    summary: 'Solve replacement, inclusion, exclusion, and harmonic average-speed problems mentally using deviation from the mean.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-avg-1',
        title: 'Deviation & Inclusion/Exclusion Formula',
        content: 'Average = Sum / Count. When 1 new member joins N existing members and average changes by Δ, New Value = Old Avg + (N + 1) × Δ (or New Avg + N × Δ).',
      },
      {
        id: 'sec-avg-2',
        title: 'Average Speed for Equal Distances',
        content: 'For two equal-distance legs at speeds u and v, Average Speed = 2uv / (u + v) — the harmonic mean, NOT the arithmetic mean (u+v)/2.',
      },
    ],
    methods: [
      {
        id: 'meth-avg-1',
        name: 'Replacement Delta Shortcut',
        description: 'When a member of value V is replaced and the average of N members changes by Δ, New Member = V + N × Δ (subtract if average drops).',
      },
    ],
    tricks: [
      {
        id: 'trick-avg-1',
        title: 'Arithmetic Progression Midpoint Rule',
        content: 'For any evenly spaced sequence (consecutive integers, evens, odds, multiples), Average = (First + Last) / 2.',
      },
    ],
    examples: [
      {
        id: 'ex-avg-1',
        problem: 'Average weight of 8 persons increases by 2.5 kg when a new person replaces one weighing 65 kg. Find the new weight.',
        solution: 'New weight = 65 + (8 × 2.5) = 65 + 20 = 85 kg.',
      },
    ],
  },
  {
    id: 'lesson-quant-profit-loss',
    course_node_id: NODE_PL,
    title: 'Profit & Loss: CP-SP Ratios & Dishonest Dealer Rules',
    slug: 'profit-and-loss',
    summary: 'Master CP/SP multipliers, equal-SP gain/loss traps, article-quantity swaps, and false-weight profit calculations.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-pl-1',
        title: 'Core CP, SP & Percentage Rules',
        content: 'Profit% and Loss% are ALWAYS calculated on Cost Price (CP) unless stated otherwise. SP = CP × (100 + P)/100 = CP × (100 - L)/100.',
      },
      {
        id: 'sec-pl-2',
        title: 'Dishonest Dealer & Equal SP Trap',
        content: 'If false weight w is used instead of true weight W at CP, Profit% = [(W - w) / w] × 100. If two items have the SAME SP, one sold at +x% and one at -x%, there is ALWAYS a net loss of (x^2 / 100)%.',
      },
    ],
    methods: [
      {
        id: 'meth-pl-1',
        name: 'Quantity-Price Flip for Equal Value',
        description: 'If CP of x articles = SP of y articles, then CP / SP = y / x, so Profit/Loss% = [(x - y) / y] × 100.',
      },
    ],
    tricks: [
      {
        id: 'trick-pl-1',
        title: '100-CP Double Scenario Setup',
        content: 'For "had he bought it 10% less and sold for ₹k more" problems, set initial CP = 100, compute both SPs, and equate the unit difference to ₹k.',
      },
    ],
    examples: [
      {
        id: 'ex-pl-1',
        problem: 'CP of 12 articles equals SP of 10 articles. Find profit %.',
        solution: 'CP/SP = 10/12 => Profit = (12 - 10)/10 × 100 = 20%.',
      },
    ],
  },
  {
    id: 'lesson-quant-discount',
    course_node_id: NODE_DISC,
    title: 'Discount: Marked Price, Successive Discounts & Freebies',
    slug: 'discount',
    summary: 'Connect CP, MP, and SP in one ratio, combine successive discounts, and convert "Buy X Get Y Free" offers into exact discount %.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-disc-1',
        title: 'Marked Price & Successive Discounts',
        content: 'Discount is ALWAYS calculated on Marked Price (MP): SP = MP × (100 - D)/100. Equivalent single discount of d1% and d2% = d1 + d2 - (d1×d2)/100.',
      },
      {
        id: 'sec-disc-2',
        title: 'Direct MP : CP Formula',
        content: 'Since SP = CP(100 + P)/100 = MP(100 - D)/100, we get the golden ratio: MP / CP = (100 + Profit%) / (100 - Discount%).',
      },
    ],
    methods: [
      {
        id: 'meth-disc-1',
        name: 'Golden MP/CP Ratio',
        description: 'Skip finding SP when only CP, MP, Profit%, and Discount% are linked: use MP/CP = (100 + P) / (100 - D) directly.',
      },
    ],
    tricks: [
      {
        id: 'trick-disc-1',
        title: 'Buy X Get Y Free Formula',
        content: 'Effective Discount% = [Free Items / Total Items Taken] × 100 = [Y / (X + Y)] × 100.',
      },
    ],
    examples: [
      {
        id: 'ex-disc-1',
        problem: 'After 20% discount, a trader gains 20%. Find MP : CP.',
        solution: 'MP / CP = (100 + 20) / (100 - 20) = 120 / 80 = 3 : 2.',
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

const TAG_PCT = { id: 'tag-percentage', name: 'Percentage', slug: 'percentage' };
const TAG_RAT = { id: 'tag-ratio-proportion', name: 'Ratio and Proportion', slug: 'ratio-and-proportion' };
const TAG_AVG = { id: 'tag-average', name: 'Average', slug: 'average' };
const TAG_PL = { id: 'tag-profit-loss', name: 'Profit and Loss', slug: 'profit-and-loss' };
const TAG_DISC = { id: 'tag-discount', name: 'Discount', slug: 'discount' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Percentage (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph22-pct-1',
    topic_id: NODE_PCT,
    question_text: 'If the price of sugar increases by 25%, by what percentage must a family reduce its consumption so that expenditure remains unchanged?',
    options: ['16.67%', '20%', '25%', '30%'],
    correctIndex: 1,
    explanation: 'Reduction% = [25 / (100 + 25)] × 100 = 25/125 × 100 = 20%.',
    difficulty: 'easy',
    tags: [TAG_PCT],
  }),
  makeQuestion({
    id: 'ph22-pct-2',
    topic_id: NODE_PCT,
    question_text: 'A number is first increased by 20% and then decreased by 20%. What is the net percentage change?',
    options: ['No change', '4% increase', '4% decrease', '2% decrease'],
    correctIndex: 2,
    explanation: 'Net change = 20 - 20 - (20 × 20)/100 = -4%, i.e., a 4% decrease.',
    difficulty: 'easy',
    tags: [TAG_PCT],
  }),
  makeQuestion({
    id: 'ph22-pct-3',
    topic_id: NODE_PCT,
    question_text: 'In an examination, 35% of students failed in Mathematics, 25% failed in English, and 10% failed in both. What percentage passed in both subjects?',
    options: ['40%', '50%', '55%', '60%'],
    correctIndex: 1,
    explanation: 'Failed in at least one = 35 + 25 - 10 = 50%. Passed in both = 100 - 50 = 50%.',
    difficulty: 'medium',
    tags: [TAG_PCT],
  }),
  makeQuestion({
    id: 'ph22-pct-4',
    topic_id: NODE_PCT,
    question_text: 'A student scored 30% marks and failed by 15 marks. Another student scored 40% marks and got 35 marks more than the passing marks. Find the maximum marks.',
    options: ['400', '450', '500', '600'],
    correctIndex: 2,
    explanation: 'Difference in % = 40% - 30% = 10%, which equals 15 + 35 = 50 marks. Hence 100% = 500 marks.',
    difficulty: 'medium',
    tags: [TAG_PCT],
  }),
  makeQuestion({
    id: 'ph22-pct-pyq-1',
    topic_id: NODE_PCT,
    question_text: 'If A\'s income is 60% more than B\'s income, then B\'s income is what percentage less than A\'s income?',
    options: ['35%', '37.5%', '40%', '42.5%'],
    correctIndex: 1,
    explanation: '[60 / (100 + 60)] × 100 = 60/160 × 100 = 37.5%.',
    difficulty: 'easy',
    tags: [TAG_PCT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph22-pct-pyq-2',
    topic_id: NODE_PCT,
    question_text: 'The population of a town increases by 10% annually. If its present population is 20,000, what will it be after 2 years?',
    options: ['22,000', '24,000', '24,200', '24,400'],
    correctIndex: 2,
    explanation: 'Population after 2 years = 20,000 × (1.1)^2 = 20,000 × 1.21 = 24,200.',
    difficulty: 'easy',
    tags: [TAG_PCT, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Ratio & Proportion (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph22-rat-1',
    topic_id: NODE_RAT,
    question_text: 'If A : B = 2 : 3 and B : C = 4 : 5, find A : B : C.',
    options: ['8 : 12 : 15', '6 : 12 : 15', '8 : 10 : 15', '4 : 6 : 15'],
    correctIndex: 0,
    explanation: 'Equalizing B at 12 gives A : B = 8 : 12 and B : C = 12 : 15, so A : B : C = 8 : 12 : 15.',
    difficulty: 'easy',
    tags: [TAG_RAT],
  }),
  makeQuestion({
    id: 'ph22-rat-2',
    topic_id: NODE_RAT,
    question_text: 'Find the fourth proportional to 4, 9, and 12.',
    options: ['18', '24', '27', '36'],
    correctIndex: 2,
    explanation: '4 / 9 = 12 / x => x = (9 × 12) / 4 = 27.',
    difficulty: 'easy',
    tags: [TAG_RAT],
  }),
  makeQuestion({
    id: 'ph22-rat-3',
    topic_id: NODE_RAT,
    question_text: 'What is the mean proportional between 9 and 25?',
    options: ['12', '15', '17', '18'],
    correctIndex: 1,
    explanation: 'Mean proportional = sqrt(9 × 25) = 3 × 5 = 15.',
    difficulty: 'easy',
    tags: [TAG_RAT],
  }),
  makeQuestion({
    id: 'ph22-rat-4',
    topic_id: NODE_RAT,
    question_text: 'A bag contains ₹1, 50 paise, and 25 paise coins in the ratio 2 : 3 : 4 totaling ₹180. How many 50 paise coins are in the bag?',
    options: ['80', '100', '120', '160'],
    correctIndex: 2,
    explanation: 'Value per set = 2(1) + 3(0.5) + 4(0.25) = ₹4.5. Sets = 180 / 4.5 = 40. 50p coins = 3 × 40 = 120.',
    difficulty: 'medium',
    tags: [TAG_RAT],
  }),
  makeQuestion({
    id: 'ph22-rat-pyq-1',
    topic_id: NODE_RAT,
    question_text: 'Two numbers are in the ratio 5 : 7. If 9 is subtracted from each, their ratio becomes 7 : 11. Find the difference between the two numbers.',
    options: ['6', '12', '18', '24'],
    correctIndex: 1,
    explanation: '(5x - 9)/(7x - 9) = 7/11 => 55x - 99 = 49x - 63 => 6x = 36 => x = 6. Difference = 7x - 5x = 2x = 12.',
    difficulty: 'medium',
    tags: [TAG_RAT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph22-rat-pyq-2',
    topic_id: NODE_RAT,
    question_text: 'If a : b = 3 : 4, find (5a - 2b) : (7a + 2b).',
    options: ['7 : 29', '7 : 25', '9 : 29', '5 : 29'],
    correctIndex: 0,
    explanation: 'Substitute a = 3, b = 4: (15 - 8) : (21 + 8) = 7 : 29.',
    difficulty: 'easy',
    tags: [TAG_RAT, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Average (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph22-avg-1',
    topic_id: NODE_AVG,
    question_text: 'The average of 5 numbers is 27. If one number is excluded, the average becomes 25. Find the excluded number.',
    options: ['30', '35', '37', '40'],
    correctIndex: 1,
    explanation: 'Excluded number = (5 × 27) - (4 × 25) = 135 - 100 = 35.',
    difficulty: 'easy',
    tags: [TAG_AVG],
  }),
  makeQuestion({
    id: 'ph22-avg-2',
    topic_id: NODE_AVG,
    question_text: 'The average age of 10 students is 15 years. When the teacher\'s age is included, the average increases by 2 years. What is the teacher\'s age?',
    options: ['35 years', '37 years', '39 years', '42 years'],
    correctIndex: 1,
    explanation: 'Teacher\'s age = 15 + 11 × 2 = 37 years (or 11 × 17 - 10 × 15 = 37).',
    difficulty: 'easy',
    tags: [TAG_AVG],
  }),
  makeQuestion({
    id: 'ph22-avg-3',
    topic_id: NODE_AVG,
    question_text: 'A batsman has a certain average in 11 innings. In the 12th inning he scores 90 runs, increasing his average by 5. Find his new average.',
    options: ['30', '35', '40', '45'],
    correctIndex: 1,
    explanation: 'New average = 90 - (11 × 5) = 35 runs.',
    difficulty: 'medium',
    tags: [TAG_AVG],
  }),
  makeQuestion({
    id: 'ph22-avg-4',
    topic_id: NODE_AVG,
    question_text: 'Find the average of the first 50 natural numbers.',
    options: ['25', '25.5', '26', '26.5'],
    correctIndex: 1,
    explanation: 'For 1 to 50, Average = (1 + 50) / 2 = 25.5.',
    difficulty: 'easy',
    tags: [TAG_AVG],
  }),
  makeQuestion({
    id: 'ph22-avg-pyq-1',
    topic_id: NODE_AVG,
    question_text: 'The average weight of 8 persons increases by 2.5 kg when a new person replaces one of them weighing 65 kg. What is the weight of the new person?',
    options: ['75 kg', '80 kg', '85 kg', '90 kg'],
    correctIndex: 2,
    explanation: 'New weight = 65 + (8 × 2.5) = 65 + 20 = 85 kg.',
    difficulty: 'easy',
    tags: [TAG_AVG, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph22-avg-pyq-2',
    topic_id: NODE_AVG,
    question_text: 'A car travels from A to B at 40 km/h and returns from B to A at 60 km/h. Find the average speed for the whole journey.',
    options: ['48 km/h', '50 km/h', '52 km/h', '45 km/h'],
    correctIndex: 0,
    explanation: 'Average speed = 2 × 40 × 60 / (40 + 60) = 4800 / 100 = 48 km/h.',
    difficulty: 'easy',
    tags: [TAG_AVG, TAG_PYQ],
    source: 'RRB NTPC 2021',
  }),

  // Profit & Loss (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph22-pl-1',
    topic_id: NODE_PL,
    question_text: 'The cost price of 12 articles is equal to the selling price of 10 articles. Find the profit percentage.',
    options: ['16.67%', '20%', '25%', '10%'],
    correctIndex: 1,
    explanation: 'CP / SP = 10 / 12 => Profit% = (12 - 10)/10 × 100 = 20%.',
    difficulty: 'easy',
    tags: [TAG_PL],
  }),
  makeQuestion({
    id: 'ph22-pl-2',
    topic_id: NODE_PL,
    question_text: 'A shopkeeper sells two articles at ₹990 each, gaining 10% on one and losing 10% on the other. Find the overall profit or loss percentage.',
    options: ['No profit no loss', '1% profit', '1% loss', '2% loss'],
    correctIndex: 2,
    explanation: 'When SP is equal with +x% and -x%, there is always a loss of (x^2 / 100)% = 100/100 = 1% loss.',
    difficulty: 'easy',
    tags: [TAG_PL],
  }),
  makeQuestion({
    id: 'ph22-pl-3',
    topic_id: NODE_PL,
    question_text: 'By selling an article for ₹720, a man incurs a loss of 10%. At what price should he sell it to gain 20%?',
    options: ['₹864', '₹900', '₹960', '₹1,000'],
    correctIndex: 2,
    explanation: '90% of CP = ₹720 => 1% = ₹8. To gain 20%, SP = 120% = 120 × 8 = ₹960.',
    difficulty: 'easy',
    tags: [TAG_PL],
  }),
  makeQuestion({
    id: 'ph22-pl-4',
    topic_id: NODE_PL,
    question_text: 'A dishonest dealer professes to sell goods at cost price but uses a weight of 800 g instead of 1 kg. Find his profit percentage.',
    options: ['20%', '25%', '30%', '15%'],
    correctIndex: 1,
    explanation: 'Profit% = [(1000 - 800) / 800] × 100 = 200/800 × 100 = 25%.',
    difficulty: 'medium',
    tags: [TAG_PL],
  }),
  makeQuestion({
    id: 'ph22-pl-pyq-1',
    topic_id: NODE_PL,
    question_text: 'A trader sells an item at a profit of 15%. Had he bought it at 10% less and sold it for ₹4 less, he would have gained 25%. Find the cost price.',
    options: ['₹140', '₹150', '₹160', '₹180'],
    correctIndex: 2,
    explanation: 'Let CP = 100 => SP1 = 115. New CP = 90 => SP2 = 90 × 1.25 = 112.5. Diff = 2.5 units = ₹4 => 100 units = ₹160.',
    difficulty: 'hard',
    tags: [TAG_PL, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph22-pl-pyq-2',
    topic_id: NODE_PL,
    question_text: 'If the selling price is doubled, the profit triples. Find the profit percentage.',
    options: ['50%', '75%', '100%', '200%'],
    correctIndex: 2,
    explanation: '2SP - CP = 3(SP - CP) => SP = 2CP => Profit = 100%.',
    difficulty: 'medium',
    tags: [TAG_PL, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Discount (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph22-disc-1',
    topic_id: NODE_DISC,
    question_text: 'Find the single equivalent discount for two successive discounts of 20% and 10%.',
    options: ['26%', '28%', '30%', '32%'],
    correctIndex: 1,
    explanation: 'Single discount = 20 + 10 - (20 × 10)/100 = 30 - 2 = 28%.',
    difficulty: 'easy',
    tags: [TAG_DISC],
  }),
  makeQuestion({
    id: 'ph22-disc-2',
    topic_id: NODE_DISC,
    question_text: 'A shopkeeper marks his goods 40% above cost price and allows a discount of 25%. Find his profit percentage.',
    options: ['5% profit', '10% profit', '15% profit', '5% loss'],
    correctIndex: 0,
    explanation: 'Let CP = 100 => MP = 140 => SP = 140 × 0.75 = 105 => 5% profit.',
    difficulty: 'easy',
    tags: [TAG_DISC],
  }),
  makeQuestion({
    id: 'ph22-disc-3',
    topic_id: NODE_DISC,
    question_text: 'After allowing a discount of 20% on the marked price, a trader earns a profit of 20%. Find the ratio of Marked Price to Cost Price.',
    options: ['3 : 2', '4 : 3', '5 : 4', '6 : 5'],
    correctIndex: 0,
    explanation: 'MP / CP = (100 + Profit%) / (100 - Discount%) = 120 / 80 = 3 : 2.',
    difficulty: 'medium',
    tags: [TAG_DISC],
  }),
  makeQuestion({
    id: 'ph22-disc-4',
    topic_id: NODE_DISC,
    question_text: 'A store advertises "Buy 3 Get 1 Free". What is the effective discount percentage?',
    options: ['20%', '25%', '33.33%', '30%'],
    correctIndex: 1,
    explanation: 'Effective discount = [1 / (3 + 1)] × 100 = 25%.',
    difficulty: 'easy',
    tags: [TAG_DISC],
  }),
  makeQuestion({
    id: 'ph22-disc-pyq-1',
    topic_id: NODE_DISC,
    question_text: 'An article is sold for ₹612 after two successive discounts of 25% and 15%. Find its marked price.',
    options: ['₹880', '₹920', '₹960', '₹1,020'],
    correctIndex: 2,
    explanation: 'MP × 0.75 × 0.85 = 612 => MP = 612 / (0.6375) = ₹960.',
    difficulty: 'medium',
    tags: [TAG_DISC, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph22-disc-pyq-2',
    topic_id: NODE_DISC,
    question_text: 'A shopkeeper gives a discount of 10% on the marked price and still makes a profit of 26%. If the cost price is ₹500, find the marked price.',
    options: ['₹650', '₹700', '₹720', '₹750'],
    correctIndex: 1,
    explanation: 'MP / CP = (100 + 26) / (100 - 10) = 126 / 90 = 7/5. Thus MP = 500 × 7/5 = ₹700.',
    difficulty: 'medium',
    tags: [TAG_DISC, TAG_PYQ],
    source: 'SSC CPO 2022',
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

console.log(`Phase 22 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
