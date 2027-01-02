import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_IRR = 'eafd1594-fb10-5f3a-8266-6d53946af676';
const NODE_REAL = '6670c9d0-65db-59e2-b47f-326222caf02b';
const NODE_PRIME = '32c95e57-146a-5a13-a47a-cafa5604734e';
const NODE_COMP = 'b65413b0-f330-5335-91b8-d7adf73ac204';

const LESSONS = [
  {
    id: 'lesson-quant-irrational-numbers',
    course_node_id: NODE_IRR,
    title: 'Irrational Numbers: Surds, Rationalization & Decimal Nature',
    slug: 'irrational-numbers',
    summary: 'Identify irrational numbers, rationalize surd denominators, and compare radical expressions quickly.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-irr-1',
        title: 'Non-Terminating, Non-Repeating Decimals',
        content: 'An irrational number CANNOT be written as p/q (with integers p, q ≠ 0). Its decimal expansion never terminates and never repeats (e.g., √2, √3, π, e). Note: 22/7 is rational, while π is irrational!',
      },
      {
        id: 'sec-irr-2',
        title: 'Rationalizing Conjugate Pairs',
        content: 'To rationalize 1 / (√a + √b), multiply top and bottom by its conjugate (√a - √b) to get (√a - √b) / (a - b). Notice that the sum/product of two irrationals CAN be rational (e.g., (2 + √3) + (2 - √3) = 4).',
      },
    ],
    methods: [
      {
        id: 'meth-irr-1',
        name: 'Squaring Comparison for Surds',
        description: 'To compare √a + √b vs √c + √d (with equal sums a+b = c+d), compare the products a×b vs c×d—the larger product gives the larger sum!',
      },
    ],
    tricks: [
      {
        id: 'trick-irr-1',
        title: 'Rational + Irrational = Always Irrational',
        content: 'Adding or multiplying a non-zero rational with an irrational ALWAYS produces an irrational number.',
      },
    ],
    examples: [
      {
        id: 'ex-irr-1',
        problem: 'Rationalize 1 / (√5 - √3).',
        solution: 'Multiply by (√5 + √3)/(√5 + √3) = (√5 + √3) / (5 - 3) = (√5 + √3) / 2.',
      },
    ],
  },
  {
    id: 'lesson-quant-real-numbers',
    course_node_id: NODE_REAL,
    title: 'Real Numbers: Hierarchy, Field Laws & Euclid’s Lemma',
    slug: 'real-numbers',
    summary: 'Understand how Natural, Whole, Integer, Rational, and Irrational sets nest inside Real Numbers R, plus order and modulus properties.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-rl-1',
        title: 'Complete Number-Set Hierarchy',
        content: 'N ⊂ W ⊂ Z ⊂ Q ⊂ R, and R = Q ∪ (Irrationals), where Rationals Q and Irrationals are completely disjoint. Every point on the continuous number line corresponds to a unique real number.',
      },
      {
        id: 'sec-rl-2',
        title: 'Real Number Order & Square Properties',
        content: 'For every real number x, x^2 >= 0. If 0 < x < 1, then x^2 < x < √x (squaring makes proper positive fractions smaller!).',
      },
    ],
    methods: [
      {
        id: 'meth-rl-1',
        name: 'Boundary Value Testing (x = 0.5, -2, 2)',
        description: 'Test inequalities over real numbers using three sample zones: negative (-2), proper fraction (0.5), and >1 (2).',
      },
    ],
    tricks: [
      {
        id: 'trick-rl-1',
        title: 'Proper Fraction Reversal',
        content: 'For 0 < x < 1: 1/x > √x > x > x^2.',
      },
    ],
    examples: [
      {
        id: 'ex-rl-1',
        problem: 'If 0 < x < 1, arrange x, x^2, and √x in ascending order.',
        solution: 'Test x = 0.25: x^2 = 0.0625, x = 0.25, √x = 0.5. Order: x^2 < x < √x.',
      },
    ],
  },
  {
    id: 'lesson-quant-prime-numbers',
    course_node_id: NODE_PRIME,
    title: 'Prime Numbers: Sieve, √N Test & Co-Prime Pairs',
    slug: 'prime-numbers',
    summary: 'Check primality in seconds using the √N divisor rule, count primes up to 100, and distinguish twin and co-prime numbers.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-prm-1',
        title: 'Key Prime Facts (1 to 100)',
        content: '1 is NEITHER prime NOR composite. 2 is the ONLY even prime number. There are 25 primes below 100 (15 below 50, 10 between 50 and 100). Every prime > 3 is of the form 6k ± 1 (though not every 6k ± 1 is prime, e.g., 25 = 6(4)+1 = 5×5).',
      },
      {
        id: 'sec-prm-2',
        title: 'Fast √N Primality Test & Co-Primes',
        content: 'To test if N is prime, check divisibility ONLY by primes <= √N. Two numbers are Co-Prime (relatively prime) if HCF(a, b) = 1 (they do not have to be prime themselves, e.g., 8 and 15 are co-prime!).',
      },
    ],
    methods: [
      {
        id: 'meth-prm-1',
        name: '6k ± 1 + √N Filter',
        description: 'Reject any number > 3 not yielding remainder 1 or 5 mod 6; then test primes <= √N.',
      },
    ],
    tricks: [
      {
        id: 'trick-prm-1',
        title: 'Consecutive Integers Are Always Co-Prime',
        content: 'Any two consecutive integers n and n + 1 always have HCF = 1.',
      },
    ],
    examples: [
      {
        id: 'ex-prm-1',
        problem: 'Test whether 137 is prime.',
        solution: '√137 < 12. Primes <= 11 are 2, 3, 5, 7, 11. 137 is divisible by none of them -> 137 is Prime.',
      },
    ],
  },
  {
    id: 'lesson-quant-composite-numbers',
    course_node_id: NODE_COMP,
    title: 'Composite Numbers: Prime Factorization & Fundamental Theorem',
    slug: 'composite-numbers',
    summary: 'Break composite numbers into unique prime-power factorizations and spot smallest composite/odd-composite numbers.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cmp-n-1',
        title: 'Smallest & Odd Composite Benchmarks',
        content: 'A composite number has MORE than 2 distinct positive divisors (at least one divisor besides 1 and itself). The smallest composite number is 4 (since 1 is neither, and 2, 3 are prime). The smallest ODD composite number is 9.',
      },
      {
        id: 'sec-cmp-n-2',
        title: 'Unique Prime Factorization (Canonical Form)',
        content: 'Every composite number N > 1 factors uniquely as p1^a × p2^b × ... × pk^c. This canonical form immediately gives total factors = (a + 1)(b + 1)...(c + 1), HCF, and LCM.',
      },
    ],
    methods: [
      {
        id: 'meth-cmp-n-1',
        name: 'Smallest-Prime Ladder',
        description: 'Divide successively by 2, 3, 5, 7, 11... to write N in p1^a × p2^b form cleanly.',
      },
    ],
    tricks: [
      {
        id: 'trick-cmp-n-1',
        title: 'Squares of Primes Have Exactly 3 Factors',
        content: 'Numbers of the form p^2 (4, 9, 25, 49, 121...) are the ONLY numbers with exactly 3 positive divisors: {1, p, p^2}.',
      },
    ],
    examples: [
      {
        id: 'ex-cmp-n-1',
        problem: 'Find the sum of the smallest composite number and the smallest odd composite number.',
        solution: 'Smallest composite = 4; smallest odd composite = 9. Sum = 4 + 9 = 13.',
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

const TAG_IRR = { id: 'tag-irrational', name: 'Irrational Numbers', slug: 'irrational-numbers' };
const TAG_REAL = { id: 'tag-real', name: 'Real Numbers', slug: 'real-numbers' };
const TAG_PRIME = { id: 'tag-prime', name: 'Prime Numbers', slug: 'prime-numbers' };
const TAG_COMP = { id: 'tag-composite', name: 'Composite Numbers', slug: 'composite-numbers' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Irrational Numbers (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph19-irr-1',
    topic_id: NODE_IRR,
    question_text: 'Which of the following is an IRRATIONAL number?',
    options: ['22/7', '√16', '0.1010010001...', '0.3333...'],
    correctIndex: 2,
    explanation: '0.1010010001... is non-terminating and non-repeating, hence irrational. 22/7 and 0.333... (1/3) are rational, and √16 = 4.',
    difficulty: 'easy',
    tags: [TAG_IRR],
  }),
  makeQuestion({
    id: 'ph19-irr-2',
    topic_id: NODE_IRR,
    question_text: 'Simplify: 1 / (√7 - √6)',
    options: ['√7 - √6', '√7 + √6', '(√7 + √6)/2', '√13'],
    correctIndex: 1,
    explanation: 'Multiply top and bottom by (√7 + √6): (√7 + √6) / (7 - 6) = √7 + √6.',
    difficulty: 'easy',
    tags: [TAG_IRR],
  }),
  makeQuestion({
    id: 'ph19-irr-3',
    topic_id: NODE_IRR,
    question_text: 'Which of the following products is RATIONAL?',
    options: ['√2 × √3', '(3 + √5)(3 - √5)', '2 × π', '√8 × √3'],
    correctIndex: 1,
    explanation: '(3 + √5)(3 - √5) = 9 - 5 = 4, which is rational.',
    difficulty: 'easy',
    tags: [TAG_IRR],
  }),
  makeQuestion({
    id: 'ph19-irr-4',
    topic_id: NODE_IRR,
    question_text: 'Which is greater: √10 + √2 or √7 + √5?',
    options: ['√10 + √2', '√7 + √5', 'Both are equal', 'Cannot be determined'],
    correctIndex: 1,
    explanation: 'Square both (sums are both 12): (√10+√2)^2 = 12 + 2√20; (√7+√5)^2 = 12 + 2√35. Since 35 > 20, √7 + √5 is greater.',
    difficulty: 'medium',
    tags: [TAG_IRR],
  }),
  makeQuestion({
    id: 'ph19-irr-pyq-1',
    topic_id: NODE_IRR,
    question_text: 'Find the value of (√3 + 1)/(√3 - 1) + (√3 - 1)/(√3 + 1).',
    options: ['2', '4', '6', '√3'],
    correctIndex: 1,
    explanation: '[(√3 + 1)^2 + (√3 - 1)^2] / (3 - 1) = [2(3 + 1)] / 2 = 4.',
    difficulty: 'medium',
    tags: [TAG_IRR, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph19-irr-pyq-2',
    topic_id: NODE_IRR,
    question_text: 'The sum of a non-zero rational number and an irrational number is always:',
    options: ['Rational', 'Irrational', 'An integer', 'Zero'],
    correctIndex: 1,
    explanation: 'Rational + Irrational is always Irrational.',
    difficulty: 'easy',
    tags: [TAG_IRR, TAG_PYQ],
    source: 'RRB NTPC 2021',
  }),

  // Real Numbers (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph19-rl-1',
    topic_id: NODE_REAL,
    question_text: 'If 0 < x < 1, which of the following has the LARGEST value?',
    options: ['x', 'x^2', '√x', '1/x'],
    correctIndex: 3,
    explanation: 'For x = 0.25: x^2 = 0.0625, x = 0.25, √x = 0.5, 1/x = 4. Thus 1/x is largest.',
    difficulty: 'easy',
    tags: [TAG_REAL],
  }),
  makeQuestion({
    id: 'ph19-rl-2',
    topic_id: NODE_REAL,
    question_text: 'Which statement is ALWAYS true for any real number x?',
    options: ['x^2 > x', 'x^2 >= 0', '1/x is real', '√x is real'],
    correctIndex: 1,
    explanation: 'The square of any real number is non-negative (x^2 >= 0). 1/x fails at x=0, √x fails for x<0, and x^2>x fails for x=0.5.',
    difficulty: 'easy',
    tags: [TAG_REAL],
  }),
  makeQuestion({
    id: 'ph19-rl-3',
    topic_id: NODE_REAL,
    question_text: 'If a and b are real numbers with a < b < 0, which of the following is TRUE?',
    options: ['a^2 < b^2', 'a^2 > b^2', '1/a < 1/b', 'a + b > 0'],
    correctIndex: 1,
    explanation: 'Test a = -3, b = -2: (-3)^2 = 9 > (-2)^2 = 4, so a^2 > b^2.',
    difficulty: 'medium',
    tags: [TAG_REAL],
  }),
  makeQuestion({
    id: 'ph19-rl-4',
    topic_id: NODE_REAL,
    question_text: 'If |x - 3| = 5 for real x, what is the sum of all possible values of x?',
    options: ['6', '8', '10', '2'],
    correctIndex: 0,
    explanation: 'x - 3 = 5 => x = 8; x - 3 = -5 => x = -2. Sum = 8 + (-2) = 6.',
    difficulty: 'medium',
    tags: [TAG_REAL],
  }),
  makeQuestion({
    id: 'ph19-rl-pyq-1',
    topic_id: NODE_REAL,
    question_text: 'By Euclid’s division lemma, for any positive integer a and b = 3, a = 3q + r. What are the possible values of r?',
    options: ['0, 1, 2', '1, 2, 3', '0, 1, 2, 3', '0, 1'],
    correctIndex: 0,
    explanation: 'Remainder r satisfies 0 <= r < b, so for b = 3, r ∈ {0, 1, 2}.',
    difficulty: 'easy',
    tags: [TAG_REAL, TAG_PYQ],
    source: 'CBSE / SSC Style',
  }),
  makeQuestion({
    id: 'ph19-rl-pyq-2',
    topic_id: NODE_REAL,
    question_text: 'If x + 1/x = 2 for a real number x > 0, find x^10 + 1/x^10.',
    options: ['1', '2', '10', '20'],
    correctIndex: 1,
    explanation: 'x + 1/x = 2 => x = 1. Thus 1^10 + 1/1^10 = 2.',
    difficulty: 'easy',
    tags: [TAG_REAL, TAG_PYQ],
    source: 'SSC CHSL 2023',
  }),

  // Prime Numbers (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph19-prm-1',
    topic_id: NODE_PRIME,
    question_text: 'How many prime numbers are there between 1 and 50?',
    options: ['14', '15', '16', '17'],
    correctIndex: 1,
    explanation: 'Primes <= 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 = 15 primes.',
    difficulty: 'easy',
    tags: [TAG_PRIME],
  }),
  makeQuestion({
    id: 'ph19-prm-2',
    topic_id: NODE_PRIME,
    question_text: 'Which of the following is a prime number?',
    options: ['143', '161', '173', '187'],
    correctIndex: 2,
    explanation: '143 = 11×13, 161 = 7×23, 187 = 11×17. 173 is not divisible by primes <= 13 (2,3,5,7,11,13) -> 173 is prime.',
    difficulty: 'medium',
    tags: [TAG_PRIME],
  }),
  makeQuestion({
    id: 'ph19-prm-3',
    topic_id: NODE_PRIME,
    question_text: 'Which pair of numbers is CO-PRIME?',
    options: ['(12, 15)', '(14, 21)', '(16, 25)', '(18, 24)'],
    correctIndex: 2,
    explanation: 'HCF(16, 25) = 1, so (16, 25) is co-prime.',
    difficulty: 'easy',
    tags: [TAG_PRIME],
  }),
  makeQuestion({
    id: 'ph19-prm-4',
    topic_id: NODE_PRIME,
    question_text: 'If p, q, r are three distinct prime numbers such that p + q + r = 20, and p < q < r, what is p?',
    options: ['2', '3', '5', '7'],
    correctIndex: 0,
    explanation: 'Sum of 3 odd primes would be odd! Since 20 is even, one prime MUST be the only even prime = 2. (e.g., 2 + 5 + 13 = 20 or 2 + 7 + 11 = 20).',
    difficulty: 'medium',
    tags: [TAG_PRIME],
  }),
  makeQuestion({
    id: 'ph19-prm-pyq-1',
    topic_id: NODE_PRIME,
    question_text: 'What is the sum of all prime numbers between 60 and 80?',
    options: ['272', '351', '341', '280'],
    correctIndex: 1,
    explanation: 'Primes between 60 and 80: 61, 67, 71, 73, 79. Sum = 61 + 67 + 71 + 73 + 79 = 351.',
    difficulty: 'medium',
    tags: [TAG_PRIME, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph19-prm-pyq-2',
    topic_id: NODE_PRIME,
    question_text: 'What is the smallest 3-digit prime number?',
    options: ['101', '103', '107', '109'],
    correctIndex: 0,
    explanation: '100 is composite; 101 is not divisible by 2, 3, 5, 7 -> 101 is the smallest 3-digit prime.',
    difficulty: 'easy',
    tags: [TAG_PRIME, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),

  // Composite Numbers (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph19-cmp-1',
    topic_id: NODE_COMP,
    question_text: 'What is the smallest ODD composite number?',
    options: ['1', '3', '9', '15'],
    correctIndex: 2,
    explanation: '1 is neither prime nor composite; 3, 5, 7 are prime. The smallest odd composite is 9.',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph19-cmp-2',
    topic_id: NODE_COMP,
    question_text: 'How many composite numbers lie between 1 and 20 inclusive?',
    options: ['10', '11', '12', '9'],
    correctIndex: 1,
    explanation: 'From 1 to 20: 1 is neither; primes = 8 (2,3,5,7,11,13,17,19). Composites = 20 - 1 - 8 = 11.',
    difficulty: 'medium',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph19-cmp-3',
    topic_id: NODE_COMP,
    question_text: 'Which of the following composite numbers has EXACTLY 3 positive divisors?',
    options: ['12', '25', '18', '36'],
    correctIndex: 1,
    explanation: 'Only squares of primes p^2 have exactly 3 divisors: 25 = 5^2 has divisors {1, 5, 25}.',
    difficulty: 'medium',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph19-cmp-4',
    topic_id: NODE_COMP,
    question_text: 'Express 360 as a product of prime powers.',
    options: ['2^3 × 3^2 × 5', '2^2 × 3^3 × 5', '2^3 × 3 × 5^2', '2^4 × 3^2 × 5'],
    correctIndex: 0,
    explanation: '360 = 36 × 10 = (2^2 × 3^2) × (2 × 5) = 2^3 × 3^2 × 5.',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph19-cmp-pyq-1',
    topic_id: NODE_COMP,
    question_text: 'What is the average of the first four composite numbers?',
    options: ['6.5', '6.75', '7', '7.25'],
    correctIndex: 1,
    explanation: 'First four composites: 4, 6, 8, 9. Sum = 27. Average = 27 / 4 = 6.75.',
    difficulty: 'easy',
    tags: [TAG_COMP, TAG_PYQ],
    source: 'SSC MTS 2023',
  }),
  makeQuestion({
    id: 'ph19-cmp-pyq-2',
    topic_id: NODE_COMP,
    question_text: 'What is the HCF of the smallest prime number and the smallest composite number?',
    options: ['1', '2', '4', '8'],
    correctIndex: 1,
    explanation: 'Smallest prime = 2; smallest composite = 4. HCF(2, 4) = 2.',
    difficulty: 'easy',
    tags: [TAG_COMP, TAG_PYQ],
    source: 'CBSE / RRB NTPC',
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

console.log(`Phase 19 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
