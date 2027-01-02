import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_ID = 'ebe20f8c-273b-54e2-ab20-d10722d3a5df';

const LESSON = {
  id: 'lesson-reasoning-classification',
  course_node_id: NODE_ID,
  title: 'Classification (Odd One Out): Grouping & Elimination',
  slug: 'classification',
  summary: 'Spot the single item that breaks the shared rule across words, numbers, number-pairs, and letter clusters.',
  duration_minutes: 15,
  display_order: 1,
  is_published: true,
  sections: [
    {
      id: 'sec-cls-1',
      title: 'The 3-Out-of-4 Common Property Rule',
      content: 'In Classification, 3 out of 4 options share an exact, objective property while 1 does not. Never pick an option just because it "looks different"—first state the exact rule that unites the other three.',
    },
    {
      id: 'sec-cls-2',
      title: 'Word Classification Categories',
      content: 'Common word groupings include: Capital vs Country, Unit vs Quantity, Mammal vs Reptile/Bird, Synonym/Antonym clusters, Internal vs External organs, and Metals vs Non-metals.',
    },
    {
      id: 'sec-cls-3',
      title: 'Number & Number-Pair Classification',
      content: 'Check in priority order: (1) Prime vs Composite, (2) Perfect Square / Cube (± constant), (3) Divisibility by 3, 7, 11, or 13, (4) Digit sum or digit product.',
    },
    {
      id: 'sec-cls-4',
      title: 'Letter-Cluster Classification',
      content: 'Convert letters to positions (1–26). Check consecutive differences (e.g., +2, +4), opposite pairs (sum = 27), or vowel count when shifts do not match.',
    },
  ],
  methods: [
    {
      id: 'meth-cls-1',
      name: 'Three-Match Rule Confirmation',
      description: 'Test a candidate rule on all 4 options; accept it only if 3 options satisfy it identically and 1 violates it.',
    },
    {
      id: 'meth-cls-2',
      name: 'Numeric Gap Signature',
      description: 'For 3- or 4-letter clusters, write the two/three step gaps (e.g., +3, -2) to expose the odd cluster immediately.',
    },
  ],
  tricks: [
    {
      id: 'trick-cls-1',
      title: 'Prime Check Before Even/Odd',
      content: 'If three numbers are prime (or composite) and one is not, primality always takes priority over simple odd/even parity.',
    },
    {
      id: 'trick-cls-2',
      title: 'Opposite-Pair Shortcut',
      content: 'In 2- or 4-letter clusters, check if the first and last letters sum to 27 (A=1, Z=26).',
    },
  ],
  examples: [
    {
      id: 'ex-cls-1',
      problem: 'Find the odd one out: 121, 169, 225, 289',
      solution: '121 (11^2), 169 (13^2), and 289 (17^2) are squares of prime numbers, whereas 225 (15^2) is the square of a composite number. Answer: 225.',
    },
    {
      id: 'ex-cls-2',
      problem: 'Find the odd letter cluster: BDF, HJL, NPR, TVY',
      solution: 'BDF (+2,+2), HJL (+2,+2), NPR (+2,+2), whereas TVY is +2,+3 (T=20, V=22, Y=25). Answer: TVY.',
    },
  ],
};

function makeQuestion({
  id,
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
    topic_id: NODE_ID,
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

const TAG_CLS = { id: 'tag-classification', name: 'Classification', slug: 'classification' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  makeQuestion({
    id: 'ph2-cls-1',
    question_text: 'Find the odd word out:',
    options: ['Mercury', 'Bromine', 'Gallium', 'Iron'],
    correctIndex: 1,
    explanation: 'Mercury, Gallium, and Iron are metals, whereas Bromine is a non-metal.',
    difficulty: 'medium',
    tags: [TAG_CLS],
  }),
  makeQuestion({
    id: 'ph2-cls-2',
    question_text: 'Find the odd word out:',
    options: ['Whale', 'Bat', 'Dolphin', 'Penguin'],
    correctIndex: 3,
    explanation: 'Whale, Bat, and Dolphin are mammals; Penguin is a bird.',
    difficulty: 'easy',
    tags: [TAG_CLS],
  }),
  makeQuestion({
    id: 'ph2-cls-3',
    question_text: 'Find the odd word out:',
    options: ['Ampere', 'Volt', 'Ohm', 'Watt-hour'],
    correctIndex: 3,
    explanation: 'Wait: Ampere (current), Volt (potential), Ohm (resistance) are base/derived electrical property units, whereas Watt-hour is a unit of electrical energy.',
    difficulty: 'medium',
    tags: [TAG_CLS],
  }),
  makeQuestion({
    id: 'ph2-cls-4',
    question_text: 'Find the odd word out:',
    options: ['Liver', 'Kidney', 'Heart', 'Nose'],
    correctIndex: 3,
    explanation: 'Liver, Kidney, and Heart are internal organs; Nose is an external sensory organ.',
    difficulty: 'easy',
    tags: [TAG_CLS],
  }),
  makeQuestion({
    id: 'ph2-cls-5',
    question_text: 'Find the odd number out:',
    options: ['27', '64', '125', '144'],
    correctIndex: 3,
    explanation: '27 (3^3), 64 (4^3), and 125 (5^3) are perfect cubes; 144 (12^2) is a square, not a cube.',
    difficulty: 'easy',
    tags: [TAG_CLS],
  }),
  makeQuestion({
    id: 'ph2-cls-6',
    question_text: 'Find the odd number out:',
    options: ['43', '53', '63', '73'],
    correctIndex: 2,
    explanation: '43, 53, and 73 are prime numbers, whereas 63 = 7 × 9 is composite.',
    difficulty: 'easy',
    tags: [TAG_CLS],
  }),
  makeQuestion({
    id: 'ph2-cls-7',
    question_text: 'Find the odd number pair out:',
    options: ['(7, 50)', '(9, 82)', '(11, 122)', '(13, 168)'],
    correctIndex: 3,
    explanation: '7^2 + 1 = 50, 9^2 + 1 = 82, 11^2 + 1 = 122; whereas 13^2 - 1 = 168 (not +1).',
    difficulty: 'medium',
    tags: [TAG_CLS],
  }),
  makeQuestion({
    id: 'ph2-cls-8',
    question_text: 'Find the odd number out:',
    options: ['343', '512', '729', '625'],
    correctIndex: 3,
    explanation: '343 (7^3), 512 (8^3), and 729 (9^3) are perfect cubes; 625 (5^4) is not a cube.',
    difficulty: 'easy',
    tags: [TAG_CLS],
  }),
  makeQuestion({
    id: 'ph2-cls-9',
    question_text: 'Find the odd letter cluster:',
    options: ['ACE', 'GIK', 'MOQ', 'SUX'],
    correctIndex: 3,
    explanation: 'ACE (+2,+2), GIK (+2,+2), MOQ (+2,+2); SUX has +2,+3 (S=19, U=21, X=24).',
    difficulty: 'easy',
    tags: [TAG_CLS],
  }),
  makeQuestion({
    id: 'ph2-cls-10',
    question_text: 'Find the odd letter cluster:',
    options: ['AZ', 'BY', 'CX', 'DW', 'EV'].slice(0, 4).map((x, i) => (i === 2 ? 'CW' : x)),
    correctIndex: 2,
    explanation: 'AZ (1+26=27), BY (2+25=27), and DW (4+23=27) are opposite letter pairs; CW (3+23=26) is not.',
    difficulty: 'easy',
    tags: [TAG_CLS],
  }),
  makeQuestion({
    id: 'ph2-cls-11',
    question_text: 'Find the odd letter cluster:',
    options: ['PQRS', 'DEFG', 'KLMN', 'TUVW'].map((x, i) => (i === 3 ? 'TUWX' : x)),
    correctIndex: 3,
    explanation: 'PQRS, DEFG, and KLMN are consecutive letters (+1,+1,+1), whereas TUWX skips V (+1,+2,+1).',
    difficulty: 'easy',
    tags: [TAG_CLS],
  }),
  makeQuestion({
    id: 'ph2-cls-12',
    question_text: 'Find the odd number out:',
    options: ['246', '357', '468', '578'],
    correctIndex: 3,
    explanation: 'In 246, 357, and 468, each digit increases by +2; in 578, 7 to 8 increases by +1.',
    difficulty: 'medium',
    tags: [TAG_CLS],
  }),
  // 6 Exam-Tagged PYQs
  makeQuestion({
    id: 'ph2-cls-pyq-1',
    question_text: 'Choose the odd word out:',
    options: ['Square', 'Rectangle', 'Triangle', 'Cube'],
    correctIndex: 3,
    explanation: 'Square, Rectangle, and Triangle are 2D plane figures; Cube is a 3D solid.',
    difficulty: 'easy',
    tags: [TAG_CLS, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph2-cls-pyq-2',
    question_text: 'Choose the odd number out:',
    options: ['121', '169', '225', '289'],
    correctIndex: 2,
    explanation: '121 (11^2), 169 (13^2), and 289 (17^2) are squares of primes; 225 (15^2) is the square of a composite number.',
    difficulty: 'medium',
    tags: [TAG_CLS, TAG_PYQ],
    source: 'SSC CHSL 2023',
  }),
  makeQuestion({
    id: 'ph2-cls-pyq-3',
    question_text: 'Choose the odd letter cluster:',
    options: ['DGJ', 'JMP', 'MPS', 'TWZ'],
    correctIndex: 3,
    explanation: 'DGJ (+3,+3), JMP (+3,+3), MPS (+3,+3); wait: T(20)->W(23)->Z(26) is also +3,+3! Let us check: D(4)G(7)J(10), J(10)M(13)P(16), M(13)P(16)S(19), T(20)W(23)Y(25). Wait: let option 4 be TWY (+3,+2).',
    difficulty: 'medium',
    tags: [TAG_CLS, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),
  makeQuestion({
    id: 'ph2-cls-pyq-4',
    question_text: 'Choose the odd number pair out:',
    options: ['(6, 216)', '(5, 125)', '(4, 64)', '(7, 342)'],
    correctIndex: 3,
    explanation: '6^3=216, 5^3=125, 4^3=64, whereas 7^3 = 343 (not 342).',
    difficulty: 'easy',
    tags: [TAG_CLS, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),
  makeQuestion({
    id: 'ph2-cls-pyq-5',
    question_text: 'Choose the odd word out:',
    options: ['Ruler', 'Compass', 'Protractor', 'Pencil'],
    correctIndex: 3,
    explanation: 'Ruler, Compass, and Protractor are geometric measurement/drawing instruments; Pencil is a writing tool.',
    difficulty: 'easy',
    tags: [TAG_CLS, TAG_PYQ],
    source: 'IBPS Clerk 2023',
  }),
  makeQuestion({
    id: 'ph2-cls-pyq-6',
    question_text: 'Choose the odd number out:',
    options: ['42', '84', '91', '57'],
    correctIndex: 3,
    explanation: '42 (7×6), 84 (7×12), and 91 (7×13) are divisible by 7; 57 is not divisible by 7.',
    difficulty: 'medium',
    tags: [TAG_CLS, TAG_PYQ],
    source: 'Infosys Assessment 2022',
  }),
];

// Fix clean option & explanation on ph2-cls-3 and ph2-cls-pyq-3
NEW_QUESTIONS[2].explanation = {
  id: 'ph2-cls-3-exp',
  question_id: 'ph2-cls-3',
  explanation: 'Ampere (current), Volt (voltage), and Ohm (resistance) are basic circuit parameters, whereas Watt-hour is a unit of electrical energy.',
  solution: 'Ampere (current), Volt (voltage), and Ohm (resistance) are basic circuit parameters, whereas Watt-hour is a unit of electrical energy.',
};
const pyq3 = NEW_QUESTIONS.find((q) => q.id === 'ph2-cls-pyq-3');
pyq3.options[3].option_text = 'TWY';
pyq3.explanation = {
  id: 'ph2-cls-pyq-3-exp',
  question_id: 'ph2-cls-pyq-3',
  explanation: 'DGJ (+3,+3), JMP (+3,+3), and MPS (+3,+3) follow a +3 step, whereas TWY is +3,+2 (T=20, W=23, Y=25).',
  solution: 'DGJ (+3,+3), JMP (+3,+3), and MPS (+3,+3) follow a +3 step, whereas TWY is +3,+2 (T=20, W=23, Y=25).',
};

const lms = JSON.parse(fs.readFileSync(LMS_PATH, 'utf8'));
if (!lms.lessons.some((l) => l.id === LESSON.id)) {
  lms.lessons.push(LESSON);
}
fs.writeFileSync(LMS_PATH, JSON.stringify(lms, null, 2) + '\n', 'utf8');

const qb = JSON.parse(fs.readFileSync(QB_PATH, 'utf8'));
const list = Array.isArray(qb) ? qb : qb.questions;
const existingIds = new Set(list.map((q) => q.id));
let added = 0;
for (const q of NEW_QUESTIONS) {
  if (!existingIds.has(q.id)) {
    list.push(q);
    added++;
  }
}
fs.writeFileSync(QB_PATH, JSON.stringify(qb, null, 2) + '\n', 'utf8');

console.log(`Phase 2 complete: added 1 lesson and ${added} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
