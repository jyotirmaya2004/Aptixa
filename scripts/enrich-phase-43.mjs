import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_FCP = 'f5fd45b3-5568-5dc3-a8b7-87620aa7cae8';
const NODE_PERM = '072751ea-4a3a-5353-a9fb-e28e261dfc54';
const NODE_COMB = '5154247d-9171-5aef-ada2-3884bc756560';
const NODE_CIRC = '4f8b777b-7c03-53b0-8347-8d197ccd261d';

const LESSONS = [
  {
    id: 'lesson-quant-fcp',
    course_node_id: NODE_FCP,
    title: 'Fundamental Counting Principle: Addition vs Multiplication & Digit Slots',
    slug: 'fundamental-counting-principle',
    summary: 'Master slot-filling for multi-digit numbers with/without repetition, zero-leading constraints, and even/odd units restrictions.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-fcp-1',
        title: 'Multiplication (AND) vs Addition (OR)',
        content: 'If Stage 1 has m ways AND Stage 2 has n ways, total ways = m × n. If Choice A has m ways OR Choice B has n mutually exclusive ways, total ways = m + n.',
      },
      {
        id: 'sec-fcp-2',
        title: 'Digit-Slot Priority Order',
        content: 'Always fill the MOST RESTRICTED slot first! For 3-digit odd/even numbers including 0 without repetition: fill the UNITS digit first (odd/even), then the HUNDREDS digit (cannot be 0 or units), then the TENS digit.',
      },
    ],
    methods: [
      {
        id: 'meth-fcp-1',
        name: 'Box-Slot Constraint Filling',
        description: 'Draw one box per digit/position, write the exact count of valid choices above each box starting with constrained ends, and multiply.',
      },
    ],
    tricks: [
      {
        id: 'trick-fcp-1',
        title: 'MCQ Answer-Key Counting',
        content: 'For N independent questions with K choices each, total ways = K^N (e.g., 5 questions × 4 options = 4^5 = 1,024).',
      },
    ],
    examples: [
      {
        id: 'ex-fcp-1',
        problem: 'How many 3-digit odd numbers from {0,1,2,3,4,5} without repetition?',
        solution: 'Units (1,3,5): 3 ways. Hundreds (not 0, not units): 4 ways. Tens: 4 ways. Total = 4 × 4 × 3 = 48.',
      },
    ],
  },
  {
    id: 'lesson-quant-permutations',
    course_node_id: NODE_PERM,
    title: 'Permutations & Arrangements: Repeats, Tie-Together & Position Locks',
    slug: 'permutations-and-arrangements',
    summary: 'Compute nPr, divide out identical letter factorials, and use the tie-together block method for "all together" arrangements.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-perm-1',
        title: 'nPr & Repeated-Item Permutations',
        content: 'Arranging r items from n distinct items: nPr = n! / (n - r)!. Arranging n items where p, q are identical: n! / (p! × q!).',
      },
      {
        id: 'sec-perm-2',
        title: 'Tie-Together (String) Method',
        content: 'When K items must ALWAYS stay together, tie them into 1 super-block. Arrange the remaining items + 1 block = (Total - K + 1)! ways, then multiply by K! internal arrangements inside the block.',
      },
    ],
    methods: [
      {
        id: 'meth-perm-1',
        name: 'Locked-Position Placement',
        description: 'For "vowels in odd positions", place vowels into the odd slots first (m_P_v), then place all remaining consonants in the remaining slots.',
      },
    ],
    tricks: [
      {
        id: 'trick-perm-1',
        title: 'Factorial Anchors (0! to 7!)',
        content: '0!=1, 1!=1, 2!=2, 3!=6, 4!=24, 5!=120, 6!=720, 7!=5040.',
      },
    ],
    examples: [
      {
        id: 'ex-perm-1',
        problem: 'Arrange 5 boys and 3 girls in a row with all 3 girls together.',
        solution: 'Tie 3 girls into 1 unit => 6! ways × 3! internal = 720 × 6 = 4,320.',
      },
    ],
  },
  {
    id: 'lesson-quant-combinations',
    course_node_id: NODE_COMB,
    title: 'Combinations & Selections: nCr, Committees & Handshakes',
    slug: 'combinations-and-selections',
    summary: 'Distinguish selection (nCr) from arrangement (nPr), use nCa = nCb => n = a + b, and solve "at least 1" via Total - Opposite.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-combpc-1',
        title: 'Core Combination Properties',
        content: 'nCr = n! / [r!(n - r)!]. Key identities: nCr = nC(n - r); if nCa = nCb with a != b, then n = a + b. Handshakes among n people = nC2 = n(n - 1)/2.',
      },
      {
        id: 'sec-combpc-2',
        title: 'Select-Then-Arrange vs "At Least 1"',
        content: 'To form words with specific vowels & consonants: FIRST select (nCr), THEN arrange (k!). For "at least 1 woman", compute Total committees minus All-men committees!',
      },
    ],
    methods: [
      {
        id: 'meth-combpc-1',
        name: 'Complement Committee Subtraction',
        description: 'Avoid multi-case addition on "at least 1" by subtracting the single excluded case (0 of that group) from nCr.',
      },
    ],
    tricks: [
      {
        id: 'trick-combpc-1',
        title: 'Polygon Triangles = nC3',
        content: 'Number of triangles from n non-collinear points = nC3 = n(n-1)(n-2)/6.',
      },
    ],
    examples: [
      {
        id: 'ex-combpc-1',
        problem: 'From 5 men and 4 women, form a team of 3 with at least 1 woman.',
        solution: 'Total 9C3 - All-men 5C3 = 84 - 10 = 74.',
      },
    ],
  },
  {
    id: 'lesson-quant-circular-restricted',
    course_node_id: NODE_CIRC,
    title: 'Circular & Restricted Arrangements: (n-1)!, Necklaces & Gap Method',
    slug: 'circular-and-restricted-arrangements',
    summary: 'Master circular permutations (n-1)!, flip-symmetric necklaces (n-1)!/2, and the Gap Method for "no two together".',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cirrpc-1',
        title: 'Circular Tables vs Necklaces',
        content: 'n distinct people around a circular table: (n - 1)! ways (fix 1 person as reference). For garlands/necklaces where flipping upside down gives the same arrangement: (n - 1)! / 2 ways.',
      },
      {
        id: 'sec-cirrpc-2',
        title: 'Gap Method ("No Two Together")',
        content: 'To seat R restricted items so NO TWO sit together: FIRST seat the remaining N items (N! in a row, or (N - 1)! in a circle). Count the gaps created (N + 1 in a row, N in a circle), and place the R items into those gaps via (gaps)_P_R!',
      },
    ],
    methods: [
      {
        id: 'meth-cirrpc-1',
        name: 'Total Minus Together (2-Item Exclusion)',
        description: 'When only 2 specific items (P and Q) must NOT sit together, compute Total - (P & Q tied together) — faster than the Gap Method!',
      },
    ],
    tricks: [
      {
        id: 'trick-cirrpc-1',
        title: 'Circle vs Row Gap Count',
        content: 'N people in a ROW create (N + 1) gaps; N people in a CIRCLE create exactly N gaps!',
      },
    ],
    examples: [
      {
        id: 'ex-cirrpc-1',
        problem: '5 men and 5 women sit around a circle alternating. Total ways?',
        solution: 'Fix 5 men: (5 - 1)! = 24. Seat 5 women in 5 gaps: 5! = 120. Total = 24 × 120 = 2,880.',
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

const TAG_FCP = { id: 'tag-fcp', name: 'Fundamental Counting Principle', slug: 'fundamental-counting-principle' };
const TAG_PERM = { id: 'tag-permutations', name: 'Permutations and Arrangements', slug: 'permutations-and-arrangements' };
const TAG_COMB = { id: 'tag-combinations', name: 'Combinations and Selections', slug: 'combinations-and-selections' };
const TAG_CIRC = { id: 'tag-circular-restricted', name: 'Circular and Restricted Arrangements', slug: 'circular-and-restricted-arrangements' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Fundamental Counting Principle (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph43-fcp-1',
    topic_id: NODE_FCP,
    question_text: 'How many 3-digit numbers can be formed using the digits 1, 2, 3, 4, 5 if repetition of digits is NOT allowed?',
    options: ['45', '60', '100', '125'],
    correctIndex: 1,
    explanation: '5 × 4 × 3 = 60 numbers.',
    difficulty: 'easy',
    tags: [TAG_FCP],
  }),
  makeQuestion({
    id: 'ph43-fcp-2',
    topic_id: NODE_FCP,
    question_text: 'How many 3-digit EVEN numbers can be formed using the digits 1, 2, 3, 4, 5, 6 if repetition of digits IS allowed?',
    options: ['72', '96', '108', '216'],
    correctIndex: 2,
    explanation: 'Units digit has 3 choices (2, 4, 6); hundreds and tens each have 6 choices => 6 × 6 × 3 = 108.',
    difficulty: 'easy',
    tags: [TAG_FCP],
  }),
  makeQuestion({
    id: 'ph43-fcp-3',
    topic_id: NODE_FCP,
    question_text: 'There are 4 roads from City A to City B and 5 roads from City B to City C. In how many ways can a person travel from A to C via B and return to A without reusing either road taken on the onward trip?',
    options: ['120', '240', '300', '400'],
    correctIndex: 1,
    explanation: 'Onward: 4 × 5 = 20 ways. Return (excluding 1 B-C road and 1 A-B road): 4 × 3 = 12 ways. Total = 20 × 12 = 240.',
    difficulty: 'medium',
    tags: [TAG_FCP],
  }),
  makeQuestion({
    id: 'ph43-fcp-4',
    topic_id: NODE_FCP,
    question_text: 'How many 4-letter codes can be formed using the first 6 letters of the English alphabet (A–F) if repetition is allowed?',
    options: ['360', '720', '1,296', '1,536'],
    correctIndex: 2,
    explanation: 'Each of the 4 positions has 6 choices => 6⁴ = 1,296.',
    difficulty: 'easy',
    tags: [TAG_FCP],
  }),
  makeQuestion({
    id: 'ph43-fcp-pyq-1',
    topic_id: NODE_FCP,
    question_text: 'How many 3-digit ODD numbers can be formed from the digits 0, 1, 2, 3, 4, 5 if repetition of digits is NOT allowed?',
    options: ['36', '48', '54', '60'],
    correctIndex: 1,
    explanation: 'Units digit (1, 3, 5): 3 ways. Hundreds digit (cannot be 0 or units): 4 ways. Tens digit: 4 ways. Total = 4 × 4 × 3 = 48.',
    difficulty: 'medium',
    tags: [TAG_FCP, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph43-fcp-pyq-2',
    topic_id: NODE_FCP,
    question_text: 'A multiple-choice quiz has 5 questions, each with 4 options. In how many ways can a student answer all 5 questions?',
    options: ['20', '625', '1,024', '3,125'],
    correctIndex: 2,
    explanation: '4 × 4 × 4 × 4 × 4 = 4⁵ = 1,024 ways.',
    difficulty: 'easy',
    tags: [TAG_FCP, TAG_PYQ],
    source: 'Placement Practice Archive',
  }),

  // Permutations and Arrangements (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph43-perm-1',
    topic_id: NODE_PERM,
    question_text: 'In how many distinct ways can the letters of the word APPLE be arranged?',
    options: ['60', '120', '240', '30'],
    correctIndex: 0,
    explanation: 'APPLE has 5 letters with P repeated twice => 5! / 2! = 120 / 2 = 60.',
    difficulty: 'easy',
    tags: [TAG_PERM],
  }),
  makeQuestion({
    id: 'ph43-perm-2',
    topic_id: NODE_PERM,
    question_text: 'Find the value of ⁷P₃.',
    options: ['35', '105', '210', '420'],
    correctIndex: 2,
    explanation: '⁷P₃ = 7 × 6 × 5 = 210.',
    difficulty: 'easy',
    tags: [TAG_PERM],
  }),
  makeQuestion({
    id: 'ph43-perm-3',
    topic_id: NODE_PERM,
    question_text: 'In how many ways can 5 boys and 3 girls sit in a row such that ALL 3 girls sit together?',
    options: ['720', '1,440', '4,320', '5,040'],
    correctIndex: 2,
    explanation: 'Treat 3 girls as 1 block: (5 + 1)! × 3! = 6! × 3! = 720 × 6 = 4,320.',
    difficulty: 'medium',
    tags: [TAG_PERM],
  }),
  makeQuestion({
    id: 'ph43-perm-4',
    topic_id: NODE_PERM,
    question_text: 'In how many distinct ways can the letters of the word LEADER be arranged?',
    options: ['180', '360', '720', '120'],
    correctIndex: 1,
    explanation: 'LEADER has 6 letters with E appearing twice => 6! / 2! = 720 / 2 = 360.',
    difficulty: 'easy',
    tags: [TAG_PERM],
  }),
  makeQuestion({
    id: 'ph43-perm-pyq-1',
    topic_id: NODE_PERM,
    question_text: 'In how many ways can the letters of the word MACHINE be arranged so that the vowels occupy ONLY the odd positions?',
    options: ['144', '288', '576', '720'],
    correctIndex: 2,
    explanation: '7 positions: 4 odd, 3 even. 3 vowels (A, I, E) in 4 odd slots = ⁴P₃ = 24. Remaining 4 consonants in 4 slots = 4! = 24. Total = 24 × 24 = 576.',
    difficulty: 'hard',
    tags: [TAG_PERM, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph43-perm-pyq-2',
    topic_id: NODE_PERM,
    question_text: 'How many 4-letter arrangements (with or without meaning) can be formed from the letters of LOGARITHMS without repetition?',
    options: ['210', '2,520', '5,040', '10,000'],
    correctIndex: 2,
    explanation: 'LOGARITHMS has 10 distinct letters => ¹⁰P₄ = 10 × 9 × 8 × 7 = 5,040.',
    difficulty: 'easy',
    tags: [TAG_PERM, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Combinations and Selections (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph43-comb-1',
    topic_id: NODE_COMB,
    question_text: 'If ⁿC₄ = ⁿC₆, find the value of n.',
    options: ['8', '10', '12', '24'],
    correctIndex: 1,
    explanation: 'When ⁿCₐ = ⁿCᵦ with a ≠ b, n = a + b = 4 + 6 = 10.',
    difficulty: 'easy',
    tags: [TAG_COMB],
  }),
  makeQuestion({
    id: 'ph43-comb-2',
    topic_id: NODE_COMB,
    question_text: 'In how many ways can a committee of 4 people be chosen from 6 men and 4 women if it must consist of 2 men and 2 women?',
    options: ['60', '75', '90', '120'],
    correctIndex: 2,
    explanation: '⁶C₂ × ⁴C₂ = 15 × 6 = 90.',
    difficulty: 'easy',
    tags: [TAG_COMB],
  }),
  makeQuestion({
    id: 'ph43-comb-3',
    topic_id: NODE_COMB,
    question_text: 'There are 10 people at a meeting. If every person shakes hands with every other person exactly once, how many handshakes occur?',
    options: ['40', '45', '50', '90'],
    correctIndex: 1,
    explanation: '¹⁰C₂ = (10 × 9) / 2 = 45 handshakes.',
    difficulty: 'easy',
    tags: [TAG_COMB],
  }),
  makeQuestion({
    id: 'ph43-comb-4',
    topic_id: NODE_COMB,
    question_text: 'How many triangles can be formed by joining 8 points marked on a circle?',
    options: ['28', '56', '112', '336'],
    correctIndex: 1,
    explanation: '⁸C₃ = (8 × 7 × 6) / (3 × 2 × 1) = 56 triangles.',
    difficulty: 'easy',
    tags: [TAG_COMB],
  }),
  makeQuestion({
    id: 'ph43-comb-pyq-1',
    topic_id: NODE_COMB,
    question_text: 'Out of 7 consonants and 4 vowels, how many distinct words of 3 consonants and 2 vowels can be formed?',
    options: ['210', '2,520', '21,000', '25,200'],
    correctIndex: 3,
    explanation: 'Select: ⁷C₃ × ⁴C₂ = 35 × 6 = 210. Arrange 5 letters: 5! = 120. Total = 210 × 120 = 25,200.',
    difficulty: 'hard',
    tags: [TAG_COMB, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph43-comb-pyq-2',
    topic_id: NODE_COMB,
    question_text: 'From a group of 5 men and 4 women, a team of 3 is to be formed containing AT LEAST 1 woman. In how many ways can this be done?',
    options: ['64', '70', '74', '80'],
    correctIndex: 2,
    explanation: 'Total teams - all-men teams = ⁹C₃ - ⁵C₃ = 84 - 10 = 74.',
    difficulty: 'medium',
    tags: [TAG_COMB, TAG_PYQ],
    source: 'Placement Practice Archive',
  }),

  // Circular and Restricted Arrangements (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph43-circ-1',
    topic_id: NODE_CIRC,
    question_text: 'In how many ways can 6 people be seated around a circular table?',
    options: ['60', '120', '360', '720'],
    correctIndex: 1,
    explanation: 'Circular permutations of n distinct items = (n - 1)! = (6 - 1)! = 5! = 120.',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph43-circ-2',
    topic_id: NODE_CIRC,
    question_text: 'In how many ways can 7 beads of different colours be strung into a necklace?',
    options: ['180', '360', '720', '2,520'],
    correctIndex: 1,
    explanation: 'For a necklace (clockwise/anticlockwise identical): (7 - 1)! / 2 = 720 / 2 = 360.',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph43-circ-3',
    topic_id: NODE_CIRC,
    question_text: 'In how many ways can 5 men and 5 women sit around a circular table so that no two women sit together?',
    options: ['1,440', '2,400', '2,880', '5,760'],
    correctIndex: 2,
    explanation: 'Seat 5 men in a circle: (5 - 1)! = 24. Seat 5 women in the 5 gaps: 5! = 120. Total = 24 × 120 = 2,880.',
    difficulty: 'medium',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph43-circ-4',
    topic_id: NODE_CIRC,
    question_text: 'In how many ways can 6 people A, B, C, D, E, and F sit around a circular table if A and B must sit next to each other?',
    options: ['24', '48', '96', '120'],
    correctIndex: 1,
    explanation: 'Treat (AB) as 1 unit + 4 others = 5 units around a circle: (5 - 1)! × 2! = 24 × 2 = 48.',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph43-circ-pyq-1',
    topic_id: NODE_CIRC,
    question_text: 'In how many ways can 5 people sit around a circular table if two specific people P and Q must NOT sit together?',
    options: ['6', '12', '18', '24'],
    correctIndex: 1,
    explanation: 'Total circular = 4! = 24. Together = 3! × 2! = 12. Not together = 24 - 12 = 12.',
    difficulty: 'medium',
    tags: [TAG_CIRC, TAG_PYQ],
    source: 'CAT Practice Archive',
  }),
  makeQuestion({
    id: 'ph43-circ-pyq-2',
    topic_id: NODE_CIRC,
    question_text: 'In how many ways can 4 boys and 3 girls be seated in a row so that no two girls sit together?',
    options: ['720', '1,200', '1,440', '2,880'],
    correctIndex: 2,
    explanation: 'Seat 4 boys: 4! = 24. Place 3 girls in 5 gaps: ⁵P₃ = 60. Total = 24 × 60 = 1,440.',
    difficulty: 'medium',
    tags: [TAG_CIRC, TAG_PYQ],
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

console.log(`Phase 43 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
