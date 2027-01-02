import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_REM = 'f488955f-cb8f-5890-8612-f36ea41af24d';
const NODE_UD = '8f5a899b-d143-5b71-b22d-414209a2b5c2';
const NODE_LTD = 'f7953e8b-f599-584d-984a-eb7780fc30f7';
const NODE_FACT = '31c0c267-6505-527f-ab80-442ccbcbfd82';
const NODE_SIMP = 'dc1dd84d-626b-5200-b659-12106e36cf68';

const LESSONS = [
  {
    id: 'lesson-quant-remainder-theorem',
    course_node_id: NODE_REM,
    title: 'Remainder Theorem: Negative Remainders & Modular Cycles',
    slug: 'remainder-theorem',
    summary: 'Compute remainders of huge powers instantly using negative remainders, Fermat/Euler totient shortcuts, and divisor-factor splits.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-rem-1',
        title: 'Positive & Negative Remainders',
        content: 'When dividing a by d, if a = qd + r, then r is the positive remainder and (r - d) is the equivalent negative remainder. For example, 17 mod 18 = -1. Remainders can be added, subtracted, or multiplied directly before reducing mod d.',
      },
      {
        id: 'sec-rem-2',
        title: 'Euler Totient & Fermat Little Theorem',
        content: 'If gcd(a, n) = 1, then a^phi(n) ≡ 1 (mod n). For a prime p, phi(p) = p - 1, so a^(p-1) ≡ 1 (mod p). This lets you reduce huge exponents modulo phi(n).',
      },
    ],
    methods: [
      {
        id: 'meth-rem-1',
        name: 'Base-to-(±1) Reduction',
        description: 'Rewrite a^k mod d so a small power of a is ±1 mod d (e.g., 2^3 = 8 ≡ -1 mod 9, or 7^2 = 49 ≡ -1 mod 50), then evaluate (-1)^m.',
      },
    ],
    tricks: [
      {
        id: 'trick-rem-1',
        title: 'Dividing by a Factor of Previous Divisor',
        content: 'If a number leaves remainder R when divided by D, and d divides D, then the remainder when divided by d is simply R mod d.',
      },
    ],
    examples: [
      {
        id: 'ex-rem-1',
        problem: 'Find the remainder when 2^31 is divided by 5.',
        solution: '2^4 = 16 ≡ 1 (mod 5). Since 31 = 4 × 7 + 3, 2^31 ≡ (2^4)^7 × 2^3 ≡ 1 × 8 ≡ 3 (mod 5).',
      },
    ],
  },
  {
    id: 'lesson-quant-unit-digit',
    course_node_id: NODE_UD,
    title: 'Unit Digit: Cyclicity of 0–9 & Factorial Endings',
    slug: 'unit-digit',
    summary: 'Find the units digit of any exponential product, sum, or factorial expression using the 1-2-4 cyclicity rule.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ud-1',
        title: 'The Three Cyclicity Groups',
        content: 'Cycle 1 (always same): 0, 1, 5, 6. Cycle 2 (odd/even): 4 (odd->4, even->6) and 9 (odd->9, even->1). Cycle 4: 2, 3, 7, 8 repeat every 4 powers.',
      },
      {
        id: 'sec-ud-2',
        title: 'Multiple of 4 Exponent Rule',
        content: 'For bases ending in 2, 3, 7, or 8, divide the exponent by 4. If the remainder is 0, use power 4 (2^4->6, 3^4->1, 7^4->1, 8^4->6) — never power 0!',
      },
    ],
    methods: [
      {
        id: 'meth-ud-1',
        name: 'Last-Digit Isolation',
        description: 'Drop all digits except the units digit of the base, and keep only the last two digits of the exponent when reducing mod 4.',
      },
    ],
    tricks: [
      {
        id: 'trick-ud-1',
        title: 'Subtraction Borrowing Rule',
        content: 'If a unit-digit subtraction gives a negative result like 3 - 9, borrow 10 to get 13 - 9 = 4.',
      },
    ],
    examples: [
      {
        id: 'ex-ud-1',
        problem: 'Find the unit digit of 7^95 - 3^58.',
        solution: '95 mod 4 = 3 => 7^3 ends in 3. 58 mod 4 = 2 => 3^2 ends in 9. Borrowing 10: 13 - 9 = 4.',
      },
    ],
  },
  {
    id: 'lesson-quant-last-two-digits',
    course_node_id: NODE_LTD,
    title: 'Last Two Digits: Base-1, Base-24 & Mod 100 Shortcuts',
    slug: 'last-two-digits',
    summary: 'Determine the tens and units digits of large powers using mod-100 patterns for endings in 1, 3, 7, 9, and powers of 2.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ltd-1',
        title: 'Numbers Ending in 1 (a1)^b',
        content: 'The units digit is always 1, and the tens digit is simply (a × last digit of b) mod 10. Example: 41^278 -> tens = (4 × 8) mod 10 = 2 -> 21.',
      },
      {
        id: 'sec-ltd-2',
        title: 'Numbers Ending in 3, 7, 9 & Powers of 2',
        content: 'Convert 3, 7, 9 to end in 1: 3^4 = 81, 7^4 = 2401 (01), 9^2 = 81. For powers of 2, use 2^10 = 1024 ≡ 24 (mod 100), where 24^odd ≡ 24 and 24^even ≡ 76 (mod 100).',
      },
    ],
    methods: [
      {
        id: 'meth-ltd-1',
        name: 'Base-1 Reduction Pipeline',
        description: 'Rewrite x^n as (x^k)^q × x^r where x^k ends in 1, apply the (a1)^b tens-digit formula, then multiply by x^r mod 100.',
      },
    ],
    tricks: [
      {
        id: 'trick-ltd-1',
        title: '76 Is Multiplicatively Sticky with Even Powers of 2',
        content: '76 × 2^n ≡ 2^n (mod 100) for any n >= 2! That makes 24^(even) × 2^r effortless.',
      },
    ],
    examples: [
      {
        id: 'ex-ltd-1',
        problem: 'Find the last two digits of 2^543.',
        solution: '2^543 = (2^10)^54 × 2^3 ≡ 24^54 × 8 ≡ 76 × 8 = 608 ≡ 08 (mod 100).',
      },
    ],
  },
  {
    id: 'lesson-quant-factorial',
    course_node_id: NODE_FACT,
    title: 'Factorials: Legendre Formula & Trailing Zeroes',
    slug: 'factorial',
    summary: 'Count trailing zeroes and find the highest power of any prime or composite number dividing n! using Legendre successive division.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-fact-1',
        title: 'Legendre Formula for Prime Powers in n!',
        content: 'The highest power of a prime p dividing n! is floor(n/p) + floor(n/p^2) + floor(n/p^3) + ... Keep dividing the previous quotient by p until it becomes 0.',
      },
      {
        id: 'sec-fact-2',
        title: 'Trailing Zeroes & Composite Divisors',
        content: 'Trailing zeroes in n! equal the highest power of 5 (since 2s are always more abundant than 5s). For a composite divisor like 12 = 2^2 × 3, check both bottleneck prime powers and take the minimum.',
      },
    ],
    methods: [
      {
        id: 'meth-fact-1',
        name: 'Successive Quotient Ladder',
        description: 'Divide n by p, then divide that integer quotient by p again, and sum all integer quotients.',
      },
    ],
    tricks: [
      {
        id: 'trick-fact-1',
        title: 'Sum of Factorials Trailing Zeroes',
        content: 'The number of trailing zeroes in a! + b! (where a < b) is governed by the smaller factorial a! (unless a and b share the exact same power of 10 and their leading digits sum to a multiple of 10).',
      },
    ],
    examples: [
      {
        id: 'ex-fact-1',
        problem: 'Find the number of trailing zeroes in 125!.',
        solution: '125/5 = 25, 25/5 = 5, 5/5 = 1. Total = 25 + 5 + 1 = 31 zeroes.',
      },
    ],
  },
  {
    id: 'lesson-quant-simplification',
    course_node_id: NODE_SIMP,
    title: 'Simplification: VBODMAS, Algebraic Identities & Surds',
    slug: 'simplification',
    summary: 'Solve complex arithmetic expressions fast using VBODMAS, standard algebraic identities, telescoping fractions, and infinite nested radicals.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-simp-1',
        title: 'VBODMAS Order of Operations',
        content: 'Always evaluate in strict order: Vinculum (bar) -> Brackets -> Of -> Division & Multiplication (left to right) -> Addition & Subtraction (left to right).',
      },
      {
        id: 'sec-simp-2',
        title: 'Algebraic Identities & Telescoping Series',
        content: 'Spot (a^3 + b^3)/(a^2 - ab + b^2) = a + b, ((a+b)^2 - (a-b)^2)/(ab) = 4, and 1/(n(n+1)) = 1/n - 1/(n+1) to cancel intermediate terms in one line.',
      },
    ],
    methods: [
      {
        id: 'meth-simp-1',
        name: 'Consecutive Factor Rule for Infinite Surds',
        description: 'For sqrt(N + sqrt(N + ...)) where N = k(k+1), the value is (k+1); with minus signs it is k.',
      },
    ],
    tricks: [
      {
        id: 'trick-simp-1',
        title: 'Split Mixed Fractions Separately',
        content: 'In sums like 999(1/7) + 999(2/7) + ..., add the integer parts (6 × 999) and the fractional parts (21/7 = 3) separately.',
      },
    ],
    examples: [
      {
        id: 'ex-simp-1',
        problem: 'Evaluate 1/(1×2) + 1/(2×3) + ... + 1/(99×100).',
        solution: '(1 - 1/2) + (1/2 - 1/3) + ... + (1/99 - 1/100) = 1 - 1/100 = 99/100.',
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

const TAG_REM = { id: 'tag-remainder-theorem', name: 'Remainder Theorem', slug: 'remainder-theorem' };
const TAG_UD = { id: 'tag-unit-digit', name: 'Unit Digit', slug: 'unit-digit' };
const TAG_LTD = { id: 'tag-last-two-digits', name: 'Last Two Digits', slug: 'last-two-digits' };
const TAG_FACT = { id: 'tag-factorial', name: 'Factorial', slug: 'factorial' };
const TAG_SIMP = { id: 'tag-simplification', name: 'Simplification', slug: 'simplification' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Remainder Theorem (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph21-rem-1',
    topic_id: NODE_REM,
    question_text: 'What is the remainder when 17^200 is divided by 18?',
    options: ['1', '17', '0', '9'],
    correctIndex: 0,
    explanation: '17 ≡ -1 (mod 18). So 17^200 ≡ (-1)^200 = 1 (mod 18).',
    difficulty: 'easy',
    tags: [TAG_REM],
  }),
  makeQuestion({
    id: 'ph21-rem-2',
    topic_id: NODE_REM,
    question_text: 'Find the remainder when 2^31 is divided by 5.',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation: '2^4 = 16 ≡ 1 (mod 5). Since 31 = 4×7 + 3, 2^31 ≡ 2^3 = 8 ≡ 3 (mod 5).',
    difficulty: 'medium',
    tags: [TAG_REM],
  }),
  makeQuestion({
    id: 'ph21-rem-3',
    topic_id: NODE_REM,
    question_text: 'A number when divided by 119 leaves a remainder of 19. What remainder will it leave when divided by 17?',
    options: ['2', '3', '5', '12'],
    correctIndex: 0,
    explanation: 'Since 17 divides 119 (119 = 17 × 7), divide 19 by 17 directly: remainder = 2.',
    difficulty: 'easy',
    tags: [TAG_REM],
  }),
  makeQuestion({
    id: 'ph21-rem-4',
    topic_id: NODE_REM,
    question_text: 'Find the remainder when (67^67 + 67) is divided by 68.',
    options: ['1', '63', '66', '67'],
    correctIndex: 2,
    explanation: '67 ≡ -1 (mod 68). (-1)^67 + (-1) = -1 - 1 = -2 ≡ 66 (mod 68).',
    difficulty: 'medium',
    tags: [TAG_REM],
  }),
  makeQuestion({
    id: 'ph21-rem-pyq-1',
    topic_id: NODE_REM,
    question_text: 'What is the remainder when 7^19 + 2 is divided by 6?',
    options: ['1', '2', '3', '5'],
    correctIndex: 2,
    explanation: '7 ≡ 1 (mod 6), so 7^19 + 2 ≡ 1^19 + 2 = 3 (mod 6).',
    difficulty: 'easy',
    tags: [TAG_REM, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph21-rem-pyq-2',
    topic_id: NODE_REM,
    question_text: 'Find the remainder when 3^21 is divided by 5.',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation: '3^4 = 81 ≡ 1 (mod 5). Since 21 = 4×5 + 1, 3^21 ≡ 3^1 = 3 (mod 5).',
    difficulty: 'easy',
    tags: [TAG_REM, TAG_PYQ],
    source: 'SSC CPO 2022',
  }),

  // Unit Digit (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph21-ud-1',
    topic_id: NODE_UD,
    question_text: 'Find the unit digit of (7^95 - 3^58).',
    options: ['0', '4', '6', '7'],
    correctIndex: 1,
    explanation: '95 mod 4 = 3 => 7^3 ends in 3. 58 mod 4 = 2 => 3^2 ends in 9. Borrowing 10: 13 - 9 = 4.',
    difficulty: 'medium',
    tags: [TAG_UD],
  }),
  makeQuestion({
    id: 'ph21-ud-2',
    topic_id: NODE_UD,
    question_text: 'What is the unit digit of (264)^102 + (264)^103?',
    options: ['0', '4', '6', '8'],
    correctIndex: 0,
    explanation: '4^(even) ends in 6 and 4^(odd) ends in 4. Thus 6 + 4 = 10, giving unit digit 0.',
    difficulty: 'easy',
    tags: [TAG_UD],
  }),
  makeQuestion({
    id: 'ph21-ud-3',
    topic_id: NODE_UD,
    question_text: 'Find the unit digit of 1! + 2! + 3! + 4! + ... + 100!.',
    options: ['0', '1', '3', '9'],
    correctIndex: 2,
    explanation: 'All terms from 5! onward end in 0. Sum of first four: 1 + 2 + 6 + 24 = 33, so unit digit is 3.',
    difficulty: 'medium',
    tags: [TAG_UD],
  }),
  makeQuestion({
    id: 'ph21-ud-4',
    topic_id: NODE_UD,
    question_text: 'What is the unit digit of ((137)^13)^47?',
    options: ['1', '3', '7', '9'],
    correctIndex: 1,
    explanation: 'Exponent is 13 × 47. Mod 4: 13 ≡ 1 and 47 ≡ 3, so product ≡ 3 (mod 4). 7^3 = 343 ends in 3.',
    difficulty: 'medium',
    tags: [TAG_UD],
  }),
  makeQuestion({
    id: 'ph21-ud-pyq-1',
    topic_id: NODE_UD,
    question_text: 'Find the unit digit of (432)^412 × (499)^431.',
    options: ['2', '4', '6', '8'],
    correctIndex: 1,
    explanation: '412 is a multiple of 4 => 2^4 ends in 6. 431 is odd => 9^odd ends in 9. 6 × 9 = 54 => unit digit 4.',
    difficulty: 'easy',
    tags: [TAG_UD, TAG_PYQ],
    source: 'SSC CGL 2021',
  }),
  makeQuestion({
    id: 'ph21-ud-pyq-2',
    topic_id: NODE_UD,
    question_text: 'What is the unit digit of 3^40?',
    options: ['1', '3', '7', '9'],
    correctIndex: 0,
    explanation: '40 is divisible by 4, so 3^40 has the same unit digit as 3^4 = 81, which is 1.',
    difficulty: 'easy',
    tags: [TAG_UD, TAG_PYQ],
    source: 'RRB NTPC 2021',
  }),

  // Last Two Digits (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph21-ltd-1',
    topic_id: NODE_LTD,
    question_text: 'Find the last two digits of 3^400.',
    options: ['01', '21', '41', '81'],
    correctIndex: 0,
    explanation: '3^400 = (3^4)^100 = 81^100. Tens digit = (8 × 100) mod 10 = 0, units = 1 => 01.',
    difficulty: 'medium',
    tags: [TAG_LTD],
  }),
  makeQuestion({
    id: 'ph21-ltd-2',
    topic_id: NODE_LTD,
    question_text: 'What are the last two digits of 7^2008?',
    options: ['01', '07', '43', '49'],
    correctIndex: 0,
    explanation: '7^4 = 2401 ≡ 01 (mod 100). Since 2008 = 4 × 502, 7^2008 ≡ (01)^502 = 01 (mod 100).',
    difficulty: 'medium',
    tags: [TAG_LTD],
  }),
  makeQuestion({
    id: 'ph21-ltd-3',
    topic_id: NODE_LTD,
    question_text: 'Find the last two digits of 2^543.',
    options: ['08', '24', '32', '76'],
    correctIndex: 0,
    explanation: '2^543 = (2^10)^54 × 2^3 ≡ 24^54 × 8 ≡ 76 × 8 = 608 ≡ 08 (mod 100).',
    difficulty: 'hard',
    tags: [TAG_LTD],
  }),
  makeQuestion({
    id: 'ph21-ltd-4',
    topic_id: NODE_LTD,
    question_text: 'What are the last two digits of 41^278?',
    options: ['21', '41', '61', '81'],
    correctIndex: 0,
    explanation: 'For (a1)^b, tens digit = (a × last digit of b) mod 10 = (4 × 8) mod 10 = 2. Thus 21.',
    difficulty: 'easy',
    tags: [TAG_LTD],
  }),
  makeQuestion({
    id: 'ph21-ltd-pyq-1',
    topic_id: NODE_LTD,
    question_text: 'Find the last two digits of 19^26.',
    options: ['01', '21', '61', '81'],
    correctIndex: 3,
    explanation: '19^2 = 361 ≡ 61 (mod 100). So 19^26 ≡ 61^13. Tens digit = (6 × 13) mod 10 = 8, units = 1 => 81.',
    difficulty: 'hard',
    tags: [TAG_LTD, TAG_PYQ],
    source: 'CAT Practice Archive',
  }),
  makeQuestion({
    id: 'ph21-ltd-pyq-2',
    topic_id: NODE_LTD,
    question_text: 'What are the last two digits of the product 31 × 33 × 35 × 37 × 39?',
    options: ['05', '15', '25', '75'],
    correctIndex: 1,
    explanation: '31 × 33 = 1023 ≡ 23; 23 × 35 = 805 ≡ 05; 05 × 37 = 185 ≡ 85; 85 × 39 = 3315 ≡ 15 (mod 100).',
    difficulty: 'medium',
    tags: [TAG_LTD, TAG_PYQ],
    source: 'SSC CGL Tier-II',
  }),

  // Factorial (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph21-fact-1',
    topic_id: NODE_FACT,
    question_text: 'How many trailing zeroes are there in 100!?',
    options: ['20', '24', '25', '28'],
    correctIndex: 1,
    explanation: 'floor(100/5) + floor(100/25) = 20 + 4 = 24 trailing zeroes.',
    difficulty: 'easy',
    tags: [TAG_FACT],
  }),
  makeQuestion({
    id: 'ph21-fact-2',
    topic_id: NODE_FACT,
    question_text: 'Find the highest power of 3 that divides 85!.',
    options: ['39', '40', '41', '42'],
    correctIndex: 2,
    explanation: 'floor(85/3) + floor(85/9) + floor(85/27) + floor(85/81) = 28 + 9 + 3 + 1 = 41.',
    difficulty: 'medium',
    tags: [TAG_FACT],
  }),
  makeQuestion({
    id: 'ph21-fact-3',
    topic_id: NODE_FACT,
    question_text: 'Find the highest power of 6 that divides 50!.',
    options: ['20', '22', '24', '47'],
    correctIndex: 1,
    explanation: '6 = 2 × 3, and 3 is the limiting prime. Power of 3 in 50! = 16 + 5 + 1 = 22.',
    difficulty: 'medium',
    tags: [TAG_FACT],
  }),
  makeQuestion({
    id: 'ph21-fact-4',
    topic_id: NODE_FACT,
    question_text: 'How many trailing zeroes are there in 15! + 20!?',
    options: ['3', '4', '7', '12'],
    correctIndex: 0,
    explanation: '15! has 3 trailing zeroes and 20! has 4 trailing zeroes. Their sum ends with min(3, 4) = 3 zeroes.',
    difficulty: 'easy',
    tags: [TAG_FACT],
  }),
  makeQuestion({
    id: 'ph21-fact-pyq-1',
    topic_id: NODE_FACT,
    question_text: 'Find the number of zeroes at the end of 125!.',
    options: ['25', '30', '31', '32'],
    correctIndex: 2,
    explanation: '125/5 + 125/25 + 125/125 = 25 + 5 + 1 = 31 zeroes.',
    difficulty: 'easy',
    tags: [TAG_FACT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph21-fact-pyq-2',
    topic_id: NODE_FACT,
    question_text: 'What is the highest power of 12 that divides 60!?',
    options: ['26', '27', '28', '30'],
    correctIndex: 2,
    explanation: '12 = 2^2 × 3. Power of 2 in 60! is 30+15+7+3+1 = 56 => 28 pairs of 2^2. Power of 3 is 20+6+2 = 28. Min = 28.',
    difficulty: 'hard',
    tags: [TAG_FACT, TAG_PYQ],
    source: 'CAT Practice Archive',
  }),

  // Simplification (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph21-simp-1',
    topic_id: NODE_SIMP,
    question_text: 'Evaluate: 1/(1×2) + 1/(2×3) + 1/(3×4) + ... + 1/(99×100).',
    options: ['99/100', '100/99', '1/100', '98/99'],
    correctIndex: 0,
    explanation: 'Using 1/(n(n+1)) = 1/n - 1/(n+1), all middle terms cancel: 1 - 1/100 = 99/100.',
    difficulty: 'easy',
    tags: [TAG_SIMP],
  }),
  makeQuestion({
    id: 'ph21-simp-2',
    topic_id: NODE_SIMP,
    question_text: 'Simplify: [(0.87)^3 + (0.13)^3] / [(0.87)^2 - 0.87 × 0.13 + (0.13)^2].',
    options: ['0.74', '1', '1.13', '0.87'],
    correctIndex: 1,
    explanation: 'Using (a^3 + b^3)/(a^2 - ab + b^2) = a + b, we get 0.87 + 0.13 = 1.',
    difficulty: 'easy',
    tags: [TAG_SIMP],
  }),
  makeQuestion({
    id: 'ph21-simp-3',
    topic_id: NODE_SIMP,
    question_text: 'Evaluate: 120 ÷ 6 × 2 + 8 - 4 × 3.',
    options: ['22', '36', '44', '14'],
    correctIndex: 1,
    explanation: 'By BODMAS: (120 ÷ 6) × 2 + 8 - (4 × 3) = 20 × 2 + 8 - 12 = 40 + 8 - 12 = 36.',
    difficulty: 'easy',
    tags: [TAG_SIMP],
  }),
  makeQuestion({
    id: 'ph21-simp-4',
    topic_id: NODE_SIMP,
    question_text: 'Find the value of √(12 + √(12 + √(12 + ... ∞))).',
    options: ['3', '4', '6', '12'],
    correctIndex: 1,
    explanation: '12 = 3 × 4 (consecutive integers). With + signs, the value is the larger factor = 4.',
    difficulty: 'easy',
    tags: [TAG_SIMP],
  }),
  makeQuestion({
    id: 'ph21-simp-pyq-1',
    topic_id: NODE_SIMP,
    question_text: 'Simplify: [(759 + 441)^2 - (759 - 441)^2] / (759 × 441).',
    options: ['2', '4', '8', '1200'],
    correctIndex: 1,
    explanation: 'Using [(a + b)^2 - (a - b)^2] / (ab) = 4ab / ab = 4.',
    difficulty: 'easy',
    tags: [TAG_SIMP, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph21-simp-pyq-2',
    topic_id: NODE_SIMP,
    question_text: 'Find the sum: 999(1/7) + 999(2/7) + 999(3/7) + 999(4/7) + 999(5/7) + 999(6/7).',
    options: ['5994', '5997', '5999', '6000'],
    correctIndex: 1,
    explanation: '6 × 999 + (1+2+3+4+5+6)/7 = 5994 + 21/7 = 5994 + 3 = 5997.',
    difficulty: 'medium',
    tags: [TAG_SIMP, TAG_PYQ],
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

console.log(`Phase 21 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
