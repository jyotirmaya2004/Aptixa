import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_FACT = '8bb47ee2-5c85-569d-9bba-e48d087af758';
const NODE_SURD = '68b7267d-1071-5b62-bf1a-2946c6d44de5';
const NODE_EXP = '7e5a8346-e6df-5cb6-a429-10e4effcf187';
const NODE_INEQ = '64b592bf-25d9-5b94-aafb-d67bddc4ccdb';

const LESSONS = [
  {
    id: 'lesson-quant-factorization',
    course_node_id: NODE_FACT,
    title: 'Factorization: Splitting Middle Term, Sum/Diff of Cubes & Grouping',
    slug: 'factorization',
    summary: 'Factor quadratics (ax^2 + bx + c), a^3 ± b^3, and hidden difference-of-squares patterns rapidly.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-factalg-1',
        title: 'Core Factoring Templates',
        content: 'a^2 - b^2 = (a - b)(a + b). a^3 + b^3 = (a + b)(a^2 - ab + b^2). a^3 - b^3 = (a - b)(a^2 + ab + b^2). Always factor out any common factor first!',
      },
      {
        id: 'sec-factalg-2',
        title: 'Quadratic Splitting & Hidden Squares',
        content: 'For ax^2 + bx + c, find p, q with p × q = a × c and p + q = b. For 4-term expressions like a^2 - b^2 - 2bc - c^2, group -(b^2 + 2bc + c^2) = -(b+c)^2.',
      },
    ],
    methods: [
      {
        id: 'meth-factalg-1',
        name: 'AC-Split Method',
        description: 'Multiply leading coefficient a by constant c, split ac into two signed factors summing to b, and factor by grouping.',
      },
    ],
    tricks: [
      {
        id: 'trick-factalg-1',
        title: 'Degree-4 Difference of Squares',
        content: 'Factor x^4 - a^4 in two stages: (x^2 - a^2)(x^2 + a^2) = (x - a)(x + a)(x^2 + a^2).',
      },
    ],
    examples: [
      {
        id: 'ex-factalg-1',
        problem: 'Factorize a^2 - b^2 - 2bc - c^2.',
        solution: 'a^2 - (b + c)^2 = (a - b - c)(a + b + c).',
      },
    ],
  },
  {
    id: 'lesson-quant-surds-indices',
    course_node_id: NODE_SURD,
    title: 'Surds & Indices: Rationalization, Nested Roots & Surd Comparison',
    slug: 'surds-and-indices',
    summary: 'Rationalize conjugates mentally, simplify sqrt(a ± 2sqrt(b)), and compare radical powers using LCM exponents.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-surd-1',
        title: 'Conjugate Rationalization & Shortcut',
        content: 'When (a - b) = 1, 1/(sqrt(a) + sqrt(b)) = sqrt(a) - sqrt(b). Also, (sqrt(a)+sqrt(b))/(sqrt(a)-sqrt(b)) + (sqrt(a)-sqrt(b))/(sqrt(a)+sqrt(b)) = 2(a + b)/(a - b).',
      },
      {
        id: 'sec-surd-2',
        title: 'Comparing Surds via LCM Power',
        content: 'To compare a^(1/m) and b^(1/n), raise both to LCM(m, n) so every exponent becomes a positive integer.',
      },
    ],
    methods: [
      {
        id: 'meth-surd-1',
        name: '2-Sqrt(ab) Splitting',
        description: 'To simplify sqrt(S ± 2sqrt(P)), find two numbers p, q such that p + q = S and p × q = P; the answer is sqrt(p) ± sqrt(q) (larger first).',
      },
    ],
    tricks: [
      {
        id: 'trick-surd-1',
        title: 'Equal-Gap Surd Differences',
        content: 'For expressions like sqrt(5) - sqrt(3), sqrt(7) - sqrt(5), sqrt(9) - sqrt(7) with equal gap, the SMALLEST numbers give the LARGEST difference!',
      },
    ],
    examples: [
      {
        id: 'ex-surd-1',
        problem: 'Simplify sqrt(11 + 2sqrt(30)).',
        solution: '6 + 5 = 11 and 6 × 5 = 30 => sqrt(6) + sqrt(5).',
      },
    ],
  },
  {
    id: 'lesson-quant-exponents-powers',
    course_node_id: NODE_EXP,
    title: 'Exponents & Powers: Base Alignment & Cyclic Cancelation',
    slug: 'exponents-and-powers',
    summary: 'Solve exponential equations by matching prime bases, factoring common powers, and using k-substitution for a^x = b^y = c^z.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-exp-1',
        title: 'Core Laws & Base Matching',
        content: 'a^m × a^n = a^(m+n); (a^m)^n = a^(mn); a^(-n) = 1/a^n; a^0 = 1. If a^x = a^y (with a > 0, a != 1), then x = y.',
      },
      {
        id: 'sec-exp-2',
        title: 'k-Substitution for Chained Powers',
        content: 'Given a^x = b^y = c^z, set each equal to k so a = k^(1/x), b = k^(1/y), c = k^(1/z), then substitute into any relation like b^2 = ac.',
      },
    ],
    methods: [
      {
        id: 'meth-exp-1',
        name: 'Smallest-Power Factoring',
        description: 'In sums like 2^(x-1) + 2^(x+1) = 320, factor out 2^(x-1) to get 2^(x-1)(1 + 4) = 320 => 2^(x-1) = 64.',
      },
    ],
    tricks: [
      {
        id: 'trick-exp-1',
        title: 'Cyclic Difference-of-Squares Exponent',
        content: 'Products like (x^a / x^b)^(a+b) × (x^b / x^c)^(b+c) × (x^c / x^a)^(c+a) telescope to x^0 = 1.',
      },
    ],
    examples: [
      {
        id: 'ex-exp-1',
        problem: 'If 5^(x + 3) = 25^(3x - 4), find x.',
        solution: '25 = 5^2 => x + 3 = 2(3x - 4) = 6x - 8 => 5x = 11 => x = 11/5.',
      },
    ],
  },
  {
    id: 'lesson-quant-inequalities',
    course_node_id: NODE_INEQ,
    title: 'Inequalities: Sign Flipping, Wavy Curve & AM–GM Bounds',
    slug: 'inequalities',
    summary: 'Solve linear, quadratic, and absolute-value inequalities accurately, and find exact maxima/minima using AM >= GM.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ineq-1',
        title: 'Sign-Flip & Quadratic Intervals',
        content: 'Multiplying or dividing an inequality by a NEGATIVE number FLIPS the inequality sign. For (x - a)(x - b) < 0 (with a < b), the solution is strictly between roots: a < x < b.',
      },
      {
        id: 'sec-ineq-2',
        title: 'AM >= GM Optimization',
        content: 'For positive numbers, Arithmetic Mean >= Geometric Mean: (x + y)/2 >= sqrt(xy). Product xy is maximized when x = y; sum (x + y) is minimized when x = y.',
      },
    ],
    methods: [
      {
        id: 'meth-ineq-1',
        name: 'Modulus Sandwich Unwrapping',
        description: '|x - c| <= r unwraps directly to -r <= x - c <= r, giving c - r <= x <= c + r.',
      },
    ],
    tricks: [
      {
        id: 'trick-ineq-1',
        title: 'Reciprocal Minimum Bound',
        content: 'For any positive real number t > 0, t + 1/t >= 2 always (equality when t = 1).',
      },
    ],
    examples: [
      {
        id: 'ex-ineq-1',
        problem: 'If x, y > 0 and x + y = 12, find the maximum value of xy.',
        solution: 'By AM >= GM: (12/2)^2 >= xy => max(xy) = 36 (at x = y = 6).',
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

const TAG_FACT = { id: 'tag-factorization', name: 'Factorization', slug: 'factorization' };
const TAG_SURD = { id: 'tag-surds-indices', name: 'Surds and Indices', slug: 'surds-and-indices' };
const TAG_EXP = { id: 'tag-exponents-powers', name: 'Exponents and Powers', slug: 'exponents-and-powers' };
const TAG_INEQ = { id: 'tag-inequalities', name: 'Inequalities', slug: 'inequalities' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Factorization (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph30-fact-1',
    topic_id: NODE_FACT,
    question_text: 'Factorize completely: x² − 5x − 14.',
    options: ['(x − 7)(x + 2)', '(x + 7)(x − 2)', '(x − 14)(x + 1)', '(x − 7)(x − 2)'],
    correctIndex: 0,
    explanation: '-7 × 2 = -14 and -7 + 2 = -5 => (x - 7)(x + 2).',
    difficulty: 'easy',
    tags: [TAG_FACT],
  }),
  makeQuestion({
    id: 'ph30-fact-2',
    topic_id: NODE_FACT,
    question_text: 'Factorize: 8x³ + 27y³.',
    options: ['(2x + 3y)(4x² + 6xy + 9y²)', '(2x + 3y)(4x² − 6xy + 9y²)', '(2x − 3y)(4x² + 6xy + 9y²)', '(2x + 3y)³'],
    correctIndex: 1,
    explanation: 'Using a³ + b³ = (a + b)(a² - ab + b²) with a = 2x, b = 3y gives (2x + 3y)(4x² - 6xy + 9y²).',
    difficulty: 'easy',
    tags: [TAG_FACT],
  }),
  makeQuestion({
    id: 'ph30-fact-3',
    topic_id: NODE_FACT,
    question_text: 'Factorize completely over the real numbers: x⁴ − 16.',
    options: ['(x − 2)(x + 2)(x² + 4)', '(x − 2)²(x + 2)²', '(x² − 4)²', '(x − 4)(x + 4)(x² + 1)'],
    correctIndex: 0,
    explanation: 'x⁴ - 16 = (x² - 4)(x² + 4) = (x - 2)(x + 2)(x² + 4).',
    difficulty: 'easy',
    tags: [TAG_FACT],
  }),
  makeQuestion({
    id: 'ph30-fact-4',
    topic_id: NODE_FACT,
    question_text: 'Find the HCF of (x² − 9) and (x² − 5x + 6).',
    options: ['x + 3', 'x − 3', 'x − 2', 'x + 2'],
    correctIndex: 1,
    explanation: 'x² - 9 = (x - 3)(x + 3) and x² - 5x + 6 = (x - 3)(x - 2). Common factor = (x - 3).',
    difficulty: 'easy',
    tags: [TAG_FACT],
  }),
  makeQuestion({
    id: 'ph30-fact-pyq-1',
    topic_id: NODE_FACT,
    question_text: 'Factorize: a² − b² − 2bc − c².',
    options: ['(a − b − c)(a + b + c)', '(a + b − c)(a − b + c)', '(a − b + c)(a + b + c)', '(a − b − c)²'],
    correctIndex: 0,
    explanation: 'a² - (b² + 2bc + c²) = a² - (b + c)² = (a - b - c)(a + b + c).',
    difficulty: 'medium',
    tags: [TAG_FACT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph30-fact-pyq-2',
    topic_id: NODE_FACT,
    question_text: 'Factorize: 6x² + 11x − 10.',
    options: ['(3x + 2)(2x − 5)', '(3x − 2)(2x + 5)', '(6x − 5)(x + 2)', '(3x − 5)(2x + 2)'],
    correctIndex: 1,
    explanation: '6x² + 15x - 4x - 10 = 3x(2x + 5) - 2(2x + 5) = (3x - 2)(2x + 5).',
    difficulty: 'medium',
    tags: [TAG_FACT, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Surds and Indices (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph30-surd-1',
    topic_id: NODE_SURD,
    question_text: 'Simplify: 1 / (√5 + √3) + 1 / (√5 − √3).',
    options: ['√3', '√5', '2√5', '√5 / 2'],
    correctIndex: 1,
    explanation: '[(√5 - √3) + (√5 + √3)] / (5 - 3) = (2√5) / 2 = √5.',
    difficulty: 'easy',
    tags: [TAG_SURD],
  }),
  makeQuestion({
    id: 'ph30-surd-2',
    topic_id: NODE_SURD,
    question_text: 'Which of the following is the LARGEST: 2^(1/2), 3^(1/3), 4^(1/4), 6^(1/6)?',
    options: ['2^(1/2)', '3^(1/3)', '4^(1/4)', '6^(1/6)'],
    correctIndex: 1,
    explanation: 'Raising each to the 12th power: 2^6 = 64, 3^4 = 81, 4^3 = 64, 6^2 = 36. Largest is 3^(1/3).',
    difficulty: 'medium',
    tags: [TAG_SURD],
  }),
  makeQuestion({
    id: 'ph30-surd-3',
    topic_id: NODE_SURD,
    question_text: 'Simplify: √(11 + 2√30).',
    options: ['√6 + √5', '√10 + 1', '√6 − √5', '2√3 + √5'],
    correctIndex: 0,
    explanation: '6 + 5 = 11 and 6 × 5 = 30, so √(11 + 2√30) = √6 + √5.',
    difficulty: 'easy',
    tags: [TAG_SURD],
  }),
  makeQuestion({
    id: 'ph30-surd-4',
    topic_id: NODE_SURD,
    question_text: 'If x = 3 + 2√2, find the value of x + 1/x.',
    options: ['4√2', '6', '3', '8'],
    correctIndex: 1,
    explanation: 'Since 3² - (2√2)² = 9 - 8 = 1, 1/x = 3 - 2√2. Thus x + 1/x = (3 + 2√2) + (3 - 2√2) = 6.',
    difficulty: 'easy',
    tags: [TAG_SURD],
  }),
  makeQuestion({
    id: 'ph30-surd-pyq-1',
    topic_id: NODE_SURD,
    question_text: 'Simplify: (√7 + √5)/(√7 − √5) + (√7 − √5)/(√7 + √5).',
    options: ['6', '10', '12', '2√35'],
    correctIndex: 2,
    explanation: 'Using [(√a+√b)/(√a-√b) + (√a-√b)/(√a+√b)] = 2(a + b)/(a - b) = 2(7 + 5)/(7 - 5) = 24 / 2 = 12.',
    difficulty: 'medium',
    tags: [TAG_SURD, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph30-surd-pyq-2',
    topic_id: NODE_SURD,
    question_text: 'Which of the following numbers is the LARGEST?',
    options: ['√5 − √3', '√7 − √5', '√9 − √7', '√11 − √9'],
    correctIndex: 0,
    explanation: 'Rationalizing each gives 2 / (√a + √b). The smallest denominator (√5 + √3) gives the largest value.',
    difficulty: 'medium',
    tags: [TAG_SURD, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Exponents and Powers (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph30-exp-1',
    topic_id: NODE_EXP,
    question_text: 'If 2^(x − 1) + 2^(x + 1) = 320, find the value of x.',
    options: ['5', '6', '7', '8'],
    correctIndex: 2,
    explanation: '2^(x - 1) × (1 + 2²) = 320 => 2^(x - 1) × 5 = 320 => 2^(x - 1) = 64 = 2^6 => x - 1 = 6 => x = 7.',
    difficulty: 'medium',
    tags: [TAG_EXP],
  }),
  makeQuestion({
    id: 'ph30-exp-2',
    topic_id: NODE_EXP,
    question_text: 'Evaluate: (27)^(2/3) × (16)^(−1/4).',
    options: ['3/2', '9/2', '9', '18'],
    correctIndex: 1,
    explanation: '(3³)^(2/3) × (2⁴)^(-1/4) = 3² × 2^(-1) = 9 × (1/2) = 9/2.',
    difficulty: 'easy',
    tags: [TAG_EXP],
  }),
  makeQuestion({
    id: 'ph30-exp-3',
    topic_id: NODE_EXP,
    question_text: 'If 3^(x + y) = 81 and 81^(x − y) = 3, find the value of x.',
    options: ['15/8', '17/8', '19/8', '21/8'],
    correctIndex: 1,
    explanation: 'x + y = 4 and 4(x - y) = 1 => x - y = 1/4. Adding: 2x = 17/4 => x = 17/8.',
    difficulty: 'medium',
    tags: [TAG_EXP],
  }),
  makeQuestion({
    id: 'ph30-exp-4',
    topic_id: NODE_EXP,
    question_text: 'If a^x = b^y = c^z and b² = ac, express y in terms of x and z.',
    options: ['(x + z) / (2xz)', '2xz / (x + z)', 'xz / (x + z)', '2(x + z) / xz'],
    correctIndex: 1,
    explanation: 'Let a^x = b^y = c^z = k. Then b² = ac => k^(2/y) = k^(1/x + 1/z) => 2/y = (x + z)/(xz) => y = 2xz / (x + z).',
    difficulty: 'hard',
    tags: [TAG_EXP],
  }),
  makeQuestion({
    id: 'ph30-exp-pyq-1',
    topic_id: NODE_EXP,
    question_text: 'If 5^(x + 3) = (25)^(3x − 4), find the value of x.',
    options: ['9/5', '11/5', '13/5', '7/5'],
    correctIndex: 1,
    explanation: '5^(x + 3) = 5^(2(3x - 4)) => x + 3 = 6x - 8 => 5x = 11 => x = 11/5.',
    difficulty: 'easy',
    tags: [TAG_EXP, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph30-exp-pyq-2',
    topic_id: NODE_EXP,
    question_text: 'Simplify: (x^a / x^b)^(a + b) × (x^b / x^c)^(b + c) × (x^c / x^a)^(c + a).',
    options: ['0', '1', 'x', 'x^(a+b+c)'],
    correctIndex: 1,
    explanation: 'Exponent sums to (a² - b²) + (b² - c²) + (c² - a²) = 0, so x^0 = 1.',
    difficulty: 'easy',
    tags: [TAG_EXP, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Inequalities (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph30-ineq-1',
    topic_id: NODE_INEQ,
    question_text: 'Solve the linear inequality: 3x − 7 > 2(x − 1).',
    options: ['x > 3', 'x > 5', 'x < 5', 'x ≥ 5'],
    correctIndex: 1,
    explanation: '3x - 7 > 2x - 2 => x > 5.',
    difficulty: 'easy',
    tags: [TAG_INEQ],
  }),
  makeQuestion({
    id: 'ph30-ineq-2',
    topic_id: NODE_INEQ,
    question_text: 'Solve for real x: −4x + 5 ≤ 17.',
    options: ['x ≤ −3', 'x ≥ −3', 'x ≤ 3', 'x ≥ 3'],
    correctIndex: 1,
    explanation: '-4x ≤ 12. Dividing by -4 flips the inequality sign: x ≥ -3.',
    difficulty: 'easy',
    tags: [TAG_INEQ],
  }),
  makeQuestion({
    id: 'ph30-ineq-3',
    topic_id: NODE_INEQ,
    question_text: 'Find the solution set of (x − 2)(x − 5) < 0.',
    options: ['x < 2 or x > 5', '2 < x < 5', '2 ≤ x ≤ 5', 'x > 5'],
    correctIndex: 1,
    explanation: 'The upward-opening quadratic is strictly negative between its roots 2 and 5: 2 < x < 5.',
    difficulty: 'easy',
    tags: [TAG_INEQ],
  }),
  makeQuestion({
    id: 'ph30-ineq-4',
    topic_id: NODE_INEQ,
    question_text: 'Solve the absolute value inequality: |x − 3| ≤ 4.',
    options: ['−1 ≤ x ≤ 7', '−7 ≤ x ≤ 1', '1 ≤ x ≤ 7', 'x ≤ −1 or x ≥ 7'],
    correctIndex: 0,
    explanation: '-4 ≤ x - 3 ≤ 4 => adding 3 everywhere gives -1 ≤ x ≤ 7.',
    difficulty: 'easy',
    tags: [TAG_INEQ],
  }),
  makeQuestion({
    id: 'ph30-ineq-pyq-1',
    topic_id: NODE_INEQ,
    question_text: 'If x > 0 and y > 0 such that x + y = 12, what is the MAXIMUM possible value of xy?',
    options: ['24', '32', '36', '48'],
    correctIndex: 2,
    explanation: 'By AM >= GM, (x + y)/2 >= sqrt(xy) => 6 >= sqrt(xy) => xy ≤ 36 (achieved at x = y = 6).',
    difficulty: 'medium',
    tags: [TAG_INEQ, TAG_PYQ],
    source: 'CAT Practice Archive',
  }),
  makeQuestion({
    id: 'ph30-ineq-pyq-2',
    topic_id: NODE_INEQ,
    question_text: 'For any real number x ≠ 0, what is the MINIMUM possible value of x² + 1/x²?',
    options: ['0', '1', '2', '4'],
    correctIndex: 2,
    explanation: 'By AM >= GM, (x² + 1/x²)/2 >= sqrt(x² × 1/x²) = 1 => x² + 1/x² >= 2 (achieved at x = ±1).',
    difficulty: 'medium',
    tags: [TAG_INEQ, TAG_PYQ],
    source: 'Placement Practice Archive',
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

console.log(`Phase 30 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
