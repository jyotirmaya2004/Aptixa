import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_ID = '611d7327-7be0-54bd-a9be-14d399ccdb72';
const NODE_EXP = 'ea6fae65-2d6f-505c-8174-e25027efb045';
const NODE_LIN = 'a4deb0be-e216-5dc8-9815-adb80e5d638c';
const NODE_QUAD = 'f56a53ad-1353-541f-bc1f-8b4ffdf9a556';
const NODE_POLY = '515e934c-6b65-56de-bd39-45d1aed6302d';

const LESSONS = [
  {
    id: 'lesson-quant-algebraic-identities',
    course_node_id: NODE_ID,
    title: 'Algebraic Identities: Reciprocal Powers & Conditional Cubes',
    slug: 'algebraic-identities',
    summary: 'Master (x ± 1/x) power ladders, 3-variable symmetric squares, and the a + b + c = 0 => a^3 + b^3 + c^3 = 3abc identity.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-algid-1',
        title: 'Reciprocal Power Ladders',
        content: 'If x + 1/x = k, then x^2 + 1/x^2 = k^2 - 2 and x^3 + 1/x^3 = k^3 - 3k. If x - 1/x = k, then x^2 + 1/x^2 = k^2 + 2 and x^3 - 1/x^3 = k^3 + 3k.',
      },
      {
        id: 'sec-algid-2',
        title: 'Three-Variable Identities',
        content: '(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca). Also, if a + b + c = 0, then a^3 + b^3 + c^3 = 3abc immediately.',
      },
    ],
    methods: [
      {
        id: 'meth-algid-1',
        name: 'Reverse Square-Root Step',
        description: 'To go backward from x^2 + 1/x^2 = M to x + 1/x, simply add 2 and take sqrt(M + 2); to get x - 1/x, take sqrt(M - 2).',
      },
    ],
    tricks: [
      {
        id: 'trick-algid-1',
        title: 'Zero-Sum Cube Shortcut',
        content: 'Whenever you spot a + b + c = 0, replace (a^3 + b^3 + c^3) with 3abc in one step.',
      },
    ],
    examples: [
      {
        id: 'ex-algid-1',
        problem: 'If x + 1/x = 5, find x^2 + 1/x^2.',
        solution: 'x^2 + 1/x^2 = 5^2 - 2 = 25 - 2 = 23.',
      },
    ],
  },
  {
    id: 'lesson-quant-algebraic-expressions',
    course_node_id: NODE_EXP,
    title: 'Algebraic Expressions: Ratio Plug-In & Sum-of-Squares Zeroing',
    slug: 'algebraic-expressions',
    summary: 'Evaluate homogeneous fractions via direct ratio substitution and solve multi-variable equations using sum-of-squares = 0.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-algexp-1',
        title: 'Sum of Squares Equals Zero',
        content: 'For real numbers, if A^2 + B^2 + C^2 = 0, then EACH term must be 0 individually (A = 0, B = 0, C = 0). Complete the square to spot hidden zeros!',
      },
      {
        id: 'sec-algexp-2',
        title: 'Homogeneous Ratio Evaluation',
        content: 'When every term in numerator and denominator has the same degree and x/y = a/b is given, substitute x = a and y = b directly.',
      },
    ],
    methods: [
      {
        id: 'meth-algexp-1',
        name: 'Complete-the-Square Collapse',
        description: 'Rearrange equations like x^2 + y^2 + 1 = 2x into (x - 1)^2 + y^2 = 0 to lock x = 1 and y = 0 immediately.',
      },
    ],
    tricks: [
      {
        id: 'trick-algexp-1',
        title: 'Difference-to-Sum Bridge',
        content: 'Use (a + b)^2 = (a - b)^2 + 4ab to jump directly between (a - b) and (a + b) once ab is known.',
      },
    ],
    examples: [
      {
        id: 'ex-algexp-1',
        problem: 'If x^2 + y^2 + 1 = 2x, find x^3 + y^5.',
        solution: '(x - 1)^2 + y^2 = 0 => x = 1, y = 0 => 1^3 + 0^5 = 1.',
      },
    ],
  },
  {
    id: 'lesson-quant-linear-equations',
    course_node_id: NODE_LIN,
    title: 'Linear Equations: Consistency Rules & Symmetric Addition',
    slug: 'linear-equations',
    summary: 'Classify unique, no-solution, and infinite-solution systems using coefficient ratios, and solve symmetric ax + by / bx + ay pairs fast.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-lin-1',
        title: 'Three Solution Conditions for Two Lines',
        content: 'For a1x + b1y = c1 and a2x + b2y = c2: Unique solution if a1/a2 != b1/b2; No solution (parallel) if a1/a2 = b1/b2 != c1/c2; Infinite solutions (coincident) if a1/a2 = b1/b2 = c1/c2.',
      },
      {
        id: 'sec-lin-2',
        title: 'Symmetric Swapped-Coefficient Systems',
        content: 'When coefficients are swapped (e.g., 3x + 2y = 19 and 2x + 3y = 16), ADD both equations to get (x + y) and SUBTRACT them to get (x - y) in seconds.',
      },
    ],
    methods: [
      {
        id: 'meth-lin-1',
        name: 'Add-and-Subtract Symmetric Solver',
        description: 'Avoid messy elimination on ax + by = p, bx + ay = q by adding to get (a+b)(x+y) = p+q.',
      },
    ],
    tricks: [
      {
        id: 'trick-lin-1',
        title: 'Direct (x + y) Target',
        content: 'If a question only asks for (1 pen + 1 notebook) from 5P + 3N = 115 and 3P + 5N = 125, just add and divide by 8 — no need to find P and N separately!',
      },
    ],
    examples: [
      {
        id: 'ex-lin-1',
        problem: 'For what k does 2x + 3y = 7 and 4x + ky = 10 have no solution?',
        solution: '2/4 = 3/k != 7/10 => 1/2 = 3/k => k = 6.',
      },
    ],
  },
  {
    id: 'lesson-quant-quadratic-equations',
    course_node_id: NODE_QUAD,
    title: 'Quadratic Equations: Vieta Sum/Product & Discriminant',
    slug: 'quadratic-equations',
    summary: 'Relate roots to coefficients via Vieta formulas, test root nature with discriminant b^2 - 4ac, and reconstruct equations from roots.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-quad-1',
        title: 'Vieta Formulas & Equation Construction',
        content: 'For ax^2 + bx + c = 0 with roots α, β: Sum α + β = -b/a and Product αβ = c/a. Conversely, the equation with roots α, β is x^2 - (α + β)x + αβ = 0.',
      },
      {
        id: 'sec-quad-2',
        title: 'Discriminant D = b^2 - 4ac',
        content: 'D > 0: two distinct real roots. D = 0: two real and equal roots. D < 0: complex conjugate roots (no real roots).',
      },
    ],
    methods: [
      {
        id: 'meth-quad-1',
        name: 'Symmetric Root Expressions',
        description: 'Express α^2 + β^2 = (α + β)^2 - 2αβ and 1/α + 1/β = (α + β)/(αβ) without ever solving for individual roots.',
      },
    ],
    tricks: [
      {
        id: 'trick-quad-1',
        title: 'Fast Factoring by Sum & Product',
        content: 'For x^2 + px + q = 0, find two numbers multiplying to q and adding to p; negate both to get the roots!',
      },
    ],
    examples: [
      {
        id: 'ex-quad-1',
        problem: 'If α, β are roots of x^2 - 5x + 6 = 0, find α^2 + β^2.',
        solution: 'α + β = 5, αβ = 6 => α^2 + β^2 = 5^2 - 2(6) = 13.',
      },
    ],
  },
  {
    id: 'lesson-quant-polynomials',
    course_node_id: NODE_POLY,
    title: 'Polynomials: Remainder Theorem, Factor Theorem & Degree',
    slug: 'polynomials',
    summary: 'Find remainders and unknown coefficients in one evaluation using P(a) without long polynomial division.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-poly-1',
        title: 'Remainder & Factor Theorems',
        content: 'Remainder Theorem: When P(x) is divided by (x - a), the remainder is P(a). Factor Theorem: (x - a) is a factor of P(x) if and only if P(a) = 0.',
      },
      {
        id: 'sec-poly-2',
        title: 'Degree & Cubic Zeroes',
        content: 'Degree of a product of polynomials equals the sum of their degrees. For cubic ax^3 + bx^2 + cx + d = 0, sum of zeroes = -b/a and product of zeroes = -d/a.',
      },
    ],
    methods: [
      {
        id: 'meth-poly-1',
        name: 'Zero-Plug Coefficient Solver',
        description: 'When (x - a) is given as a factor or x = a is a zero, set P(a) = 0 and solve the resulting linear equation for k.',
      },
    ],
    tricks: [
      {
        id: 'trick-poly-1',
        title: 'Sign-Flip Reminder for (x + a)',
        content: 'Dividing by (x + a) means setting x + a = 0 => x = -a, so evaluate P(-a), not P(a)!',
      },
    ],
    examples: [
      {
        id: 'ex-poly-1',
        problem: 'Find the remainder when x^3 - 3x^2 + 4x - 5 is divided by (x - 2).',
        solution: 'P(2) = 8 - 12 + 8 - 5 = -1.',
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

const TAG_ID = { id: 'tag-algebraic-identities', name: 'Algebraic Identities', slug: 'algebraic-identities' };
const TAG_EXP = { id: 'tag-algebraic-expressions', name: 'Algebraic Expressions', slug: 'algebraic-expressions' };
const TAG_LIN = { id: 'tag-linear-equations', name: 'Linear Equations', slug: 'linear-equations' };
const TAG_QUAD = { id: 'tag-quadratic-equations', name: 'Quadratic Equations', slug: 'quadratic-equations' };
const TAG_POLY = { id: 'tag-polynomials', name: 'Polynomials', slug: 'polynomials' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Algebraic Identities (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph29-algid-1',
    topic_id: NODE_ID,
    question_text: 'If x + 1/x = 5, find the value of x² + 1/x².',
    options: ['21', '23', '25', '27'],
    correctIndex: 1,
    explanation: 'x² + 1/x² = 5² - 2 = 25 - 2 = 23.',
    difficulty: 'easy',
    tags: [TAG_ID],
  }),
  makeQuestion({
    id: 'ph29-algid-2',
    topic_id: NODE_ID,
    question_text: 'If x − 1/x = 4, find the value of x³ − 1/x³.',
    options: ['52', '64', '76', '88'],
    correctIndex: 2,
    explanation: 'x³ - 1/x³ = 4³ + 3(4) = 64 + 12 = 76.',
    difficulty: 'easy',
    tags: [TAG_ID],
  }),
  makeQuestion({
    id: 'ph29-algid-3',
    topic_id: NODE_ID,
    question_text: 'If a + b + c = 9 and ab + bc + ca = 26, find a² + b² + c².',
    options: ['27', '29', '31', '33'],
    correctIndex: 1,
    explanation: 'a² + b² + c² = (a + b + c)² - 2(ab + bc + ca) = 81 - 52 = 29.',
    difficulty: 'easy',
    tags: [TAG_ID],
  }),
  makeQuestion({
    id: 'ph29-algid-4',
    topic_id: NODE_ID,
    question_text: 'If a + b + c = 0 (with a, b, c ≠ 0), find the value of (a³ + b³ + c³) / (abc).',
    options: ['0', '1', '3', '9'],
    correctIndex: 2,
    explanation: 'When a + b + c = 0, a³ + b³ + c³ = 3abc, so the ratio is 3.',
    difficulty: 'easy',
    tags: [TAG_ID],
  }),
  makeQuestion({
    id: 'ph29-algid-pyq-1',
    topic_id: NODE_ID,
    question_text: 'If x + 1/x = 3, find the value of x³ + 1/x³.',
    options: ['15', '18', '21', '24'],
    correctIndex: 1,
    explanation: 'x³ + 1/x³ = 3³ - 3(3) = 27 - 9 = 18.',
    difficulty: 'easy',
    tags: [TAG_ID, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph29-algid-pyq-2',
    topic_id: NODE_ID,
    question_text: 'If x² + 1/x² = 7 and x > 0, find the value of x + 1/x.',
    options: ['2', '3', '√7', '9'],
    correctIndex: 1,
    explanation: '(x + 1/x)² = x² + 1/x² + 2 = 7 + 2 = 9 => x + 1/x = 3.',
    difficulty: 'easy',
    tags: [TAG_ID, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Algebraic Expressions (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph29-algexp-1',
    topic_id: NODE_EXP,
    question_text: 'If x / y = 3 / 4, find the value of (2x + 3y) / (3x − y).',
    options: ['12/5', '16/5', '18/5', '21/5'],
    correctIndex: 2,
    explanation: 'Substitute x = 3, y = 4: (2(3) + 3(4)) / (3(3) - 4) = (6 + 12) / (9 - 4) = 18/5.',
    difficulty: 'easy',
    tags: [TAG_EXP],
  }),
  makeQuestion({
    id: 'ph29-algexp-2',
    topic_id: NODE_EXP,
    question_text: 'If x² + y² + 1 = 2x for real numbers x and y, find the value of x³ + y⁵.',
    options: ['0', '1', '2', '3'],
    correctIndex: 1,
    explanation: 'Rearranging gives (x - 1)² + y² = 0 => x = 1, y = 0 => 1³ + 0⁵ = 1.',
    difficulty: 'medium',
    tags: [TAG_EXP],
  }),
  makeQuestion({
    id: 'ph29-algexp-3',
    topic_id: NODE_EXP,
    question_text: 'Simplify: (x + 2)(x + 3) − (x − 1)(x + 6).',
    options: ['0', '6', '12', '10x'],
    correctIndex: 2,
    explanation: '(x² + 5x + 6) - (x² + 5x - 6) = 6 - (-6) = 12.',
    difficulty: 'easy',
    tags: [TAG_EXP],
  }),
  makeQuestion({
    id: 'ph29-algexp-4',
    topic_id: NODE_EXP,
    question_text: 'If a − b = 3 and a³ − b³ = 117 (with a, b > 0), find a + b.',
    options: ['5', '7', '9', '11'],
    correctIndex: 1,
    explanation: 'a³ - b³ = (a - b)((a - b)² + 3ab) => 117 = 3(9 + 3ab) => ab = 10. Thus (a + b)² = 9 + 40 = 49 => a + b = 7.',
    difficulty: 'hard',
    tags: [TAG_EXP],
  }),
  makeQuestion({
    id: 'ph29-algexp-pyq-1',
    topic_id: NODE_EXP,
    question_text: 'If x + y + z = 0 (with x, y, z ≠ 0), find the value of x²/(yz) + y²/(zx) + z²/(xy).',
    options: ['0', '1', '2', '3'],
    correctIndex: 3,
    explanation: 'Combining fractions gives (x³ + y³ + z³) / (xyz) = 3xyz / xyz = 3.',
    difficulty: 'medium',
    tags: [TAG_EXP, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph29-algexp-pyq-2',
    topic_id: NODE_EXP,
    question_text: 'If a = 2 and b = −3, find the value of a² + b² + 2ab.',
    options: ['1', '5', '13', '25'],
    correctIndex: 0,
    explanation: 'a² + b² + 2ab = (a + b)² = (2 - 3)² = (-1)² = 1.',
    difficulty: 'easy',
    tags: [TAG_EXP, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Linear Equations (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph29-lin-1',
    topic_id: NODE_LIN,
    question_text: 'For what value of k does the system 2x + 3y = 7 and 4x + ky = 10 have NO solution?',
    options: ['4', '5', '6', '8'],
    correctIndex: 2,
    explanation: 'For no solution: 2/4 = 3/k ≠ 7/10 => 1/2 = 3/k => k = 6.',
    difficulty: 'easy',
    tags: [TAG_LIN],
  }),
  makeQuestion({
    id: 'ph29-lin-2',
    topic_id: NODE_LIN,
    question_text: 'Solve for x: 3(x − 2) + 4 = 2(2x − 5).',
    options: ['4', '6', '8', '10'],
    correctIndex: 2,
    explanation: '3x - 6 + 4 = 4x - 10 => 3x - 2 = 4x - 10 => x = 8.',
    difficulty: 'easy',
    tags: [TAG_LIN],
  }),
  makeQuestion({
    id: 'ph29-lin-3',
    topic_id: NODE_LIN,
    question_text: 'If 3x + 2y = 19 and 2x + 3y = 16, find the value of x + y.',
    options: ['5', '6', '7', '8'],
    correctIndex: 2,
    explanation: 'Adding both equations gives 5(x + y) = 35 => x + y = 7.',
    difficulty: 'easy',
    tags: [TAG_LIN],
  }),
  makeQuestion({
    id: 'ph29-lin-4',
    topic_id: NODE_LIN,
    question_text: 'A fraction becomes 1/2 when 1 is added to its numerator, and becomes 1/3 when 1 is added to its denominator. Find the fraction.',
    options: ['2/5', '3/7', '3/8', '4/9'],
    correctIndex: 2,
    explanation: '(n + 1)/d = 1/2 => d = 2n + 2. Also n/(d + 1) = 1/3 => 3n = 2n + 3 => n = 3, d = 8 => 3/8.',
    difficulty: 'medium',
    tags: [TAG_LIN],
  }),
  makeQuestion({
    id: 'ph29-lin-pyq-1',
    topic_id: NODE_LIN,
    question_text: 'For what value of k do the equations 3x − y + 8 = 0 and 6x − ky + 16 = 0 represent coincident lines?',
    options: ['1', '2', '3', '4'],
    correctIndex: 1,
    explanation: 'Coincident lines satisfy 3/6 = (-1)/(-k) = 8/16 => 1/2 = 1/k => k = 2.',
    difficulty: 'easy',
    tags: [TAG_LIN, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph29-lin-pyq-2',
    topic_id: NODE_LIN,
    question_text: 'The cost of 5 pens and 3 notebooks is ₹115, while 3 pens and 5 notebooks cost ₹125. Find the total cost of 1 pen and 1 notebook.',
    options: ['₹25', '₹30', '₹35', '₹40'],
    correctIndex: 1,
    explanation: 'Adding both gives 8(P + N) = 240 => P + N = ₹30.',
    difficulty: 'easy',
    tags: [TAG_LIN, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Quadratic Equations (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph29-quad-1',
    topic_id: NODE_QUAD,
    question_text: 'Find the roots of the quadratic equation x² − 7x + 12 = 0.',
    options: ['2, 6', '3, 4', '−3, −4', '1, 12'],
    correctIndex: 1,
    explanation: 'x² - 7x + 12 = (x - 3)(x - 4) = 0 => x = 3, 4.',
    difficulty: 'easy',
    tags: [TAG_QUAD],
  }),
  makeQuestion({
    id: 'ph29-quad-2',
    topic_id: NODE_QUAD,
    question_text: 'If α and β are the roots of 2x² − 6x + 5 = 0, find the sum and product of the roots.',
    options: ['Sum = 3, Product = 5/2', 'Sum = −3, Product = 5/2', 'Sum = 6, Product = 5', 'Sum = 3, Product = −5/2'],
    correctIndex: 0,
    explanation: 'Sum = -b/a = -(-6)/2 = 3. Product = c/a = 5/2.',
    difficulty: 'easy',
    tags: [TAG_QUAD],
  }),
  makeQuestion({
    id: 'ph29-quad-3',
    topic_id: NODE_QUAD,
    question_text: 'For what values of k does x² − kx + 9 = 0 have real and equal roots?',
    options: ['±3', '±6', '±9', '±12'],
    correctIndex: 1,
    explanation: 'Discriminant D = (-k)² - 4(1)(9) = 0 => k² = 36 => k = ±6.',
    difficulty: 'easy',
    tags: [TAG_QUAD],
  }),
  makeQuestion({
    id: 'ph29-quad-4',
    topic_id: NODE_QUAD,
    question_text: 'If α and β are the roots of x² − 5x + 6 = 0, find α² + β².',
    options: ['11', '13', '17', '25'],
    correctIndex: 1,
    explanation: 'α + β = 5 and αβ = 6 => α² + β² = (α + β)² - 2αβ = 25 - 12 = 13.',
    difficulty: 'medium',
    tags: [TAG_QUAD],
  }),
  makeQuestion({
    id: 'ph29-quad-pyq-1',
    topic_id: NODE_QUAD,
    question_text: 'Form the quadratic equation whose roots are 4 and −3.',
    options: ['x² + x − 12 = 0', 'x² − x − 12 = 0', 'x² − x + 12 = 0', 'x² + 7x − 12 = 0'],
    correctIndex: 1,
    explanation: 'Sum = 4 + (-3) = 1; Product = 4 × (-3) = -12 => x² - x - 12 = 0.',
    difficulty: 'easy',
    tags: [TAG_QUAD, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph29-quad-pyq-2',
    topic_id: NODE_QUAD,
    question_text: 'If one root of x² − 11x + k = 0 is 4, find the value of k.',
    options: ['21', '24', '28', '32'],
    correctIndex: 2,
    explanation: 'Sum of roots = 11 => other root = 11 - 4 = 7 => k = 4 × 7 = 28.',
    difficulty: 'easy',
    tags: [TAG_QUAD, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Polynomials (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph29-poly-1',
    topic_id: NODE_POLY,
    question_text: 'Find the remainder when P(x) = x³ − 3x² + 4x − 5 is divided by (x − 2).',
    options: ['−1', '0', '1', '3'],
    correctIndex: 0,
    explanation: 'By Remainder Theorem, remainder = P(2) = 8 - 12 + 8 - 5 = -1.',
    difficulty: 'easy',
    tags: [TAG_POLY],
  }),
  makeQuestion({
    id: 'ph29-poly-2',
    topic_id: NODE_POLY,
    question_text: 'If (x − 1) is a factor of 2x³ + kx² − 5x + 1, find the value of k.',
    options: ['1', '2', '3', '4'],
    correctIndex: 1,
    explanation: 'P(1) = 0 => 2(1) + k(1) - 5(1) + 1 = 0 => k - 2 = 0 => k = 2.',
    difficulty: 'easy',
    tags: [TAG_POLY],
  }),
  makeQuestion({
    id: 'ph29-poly-3',
    topic_id: NODE_POLY,
    question_text: 'What is the degree of the polynomial (x² + 1)(x³ − 2x + 5)?',
    options: ['2', '3', '5', '6'],
    correctIndex: 2,
    explanation: 'The highest-degree term is x² × x³ = x⁵, so the degree is 5.',
    difficulty: 'easy',
    tags: [TAG_POLY],
  }),
  makeQuestion({
    id: 'ph29-poly-4',
    topic_id: NODE_POLY,
    question_text: 'If x = −1 is a zero of the polynomial x³ + ax² − x + 4, find a.',
    options: ['−4', '−2', '2', '4'],
    correctIndex: 0,
    explanation: '(-1)³ + a(-1)² - (-1) + 4 = -1 + a + 1 + 4 = a + 4 = 0 => a = -4.',
    difficulty: 'easy',
    tags: [TAG_POLY],
  }),
  makeQuestion({
    id: 'ph29-poly-pyq-1',
    topic_id: NODE_POLY,
    question_text: 'If x³ + 3x² + 3x + 1 is divided by (x + 1), what is the remainder?',
    options: ['0', '1', '2', '−1'],
    correctIndex: 0,
    explanation: 'P(-1) = (-1)³ + 3(-1)² + 3(-1) + 1 = -1 + 3 - 3 + 1 = 0.',
    difficulty: 'easy',
    tags: [TAG_POLY, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph29-poly-pyq-2',
    topic_id: NODE_POLY,
    question_text: 'Find the sum of the zeroes of the cubic polynomial 2x³ − 8x² + 5x − 3.',
    options: ['−4', '5/2', '3/2', '4'],
    correctIndex: 3,
    explanation: 'For ax³ + bx² + cx + d, sum of zeroes = -b/a = -(-8)/2 = 4.',
    difficulty: 'easy',
    tags: [TAG_POLY, TAG_PYQ],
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

console.log(`Phase 29 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
