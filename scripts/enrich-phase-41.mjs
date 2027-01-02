import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_BP = 'cae2c095-cc04-585b-8f3d-657fa22a54af';
const NODE_EVT = '36226110-8145-5866-8dba-561057df1fea';
const NODE_IND = '40cd07b1-e158-5c3d-98cd-a71bade69eb2';

const LESSONS = [
  {
    id: 'lesson-quant-basic-probability',
    course_node_id: NODE_BP,
    title: 'Basic Probability: Sample Space, Complements & Leap-Year Traps',
    slug: 'basic-probability',
    summary: 'Compute classical probabilities P(E) = n(E)/n(S), use complement shortcuts for "at least / at most", and solve calendar/coin questions.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-bp-1',
        title: 'Classical Probability & Complement Rule',
        content: 'P(E) = Favourable Outcomes / Total Outcomes, always with 0 <= P(E) <= 1. Complement: P(not E) = 1 - P(E). For "at least 1" or "at most k", it is often much faster to subtract the opposite extreme from 1!',
      },
      {
        id: 'sec-bp-2',
        title: 'Coins & Leap Year Sample Spaces',
        content: 'Tossing n fair coins gives 2^n outcomes. A leap year has 366 days = 52 full weeks + 2 consecutive extra days (7 possible pairs, 2 containing Sunday => P(53 Sundays) = 2/7).',
      },
    ],
    methods: [
      {
        id: 'meth-bp-1',
        name: '1 - P(Opposite) Shortcut',
        description: 'For "at least one head" in 2 coins or "at most two heads" in 3 coins, compute 1 - P(all tails) or 1 - P(all heads) in one line.',
      },
    ],
    tricks: [
      {
        id: 'trick-bp-1',
        title: 'Divisibility Union Count',
        content: 'To count multiples of A or B up to N, use floor(N/A) + floor(N/B) - floor(N/LCM(A,B)).',
      },
    ],
    examples: [
      {
        id: 'ex-bp-1',
        problem: 'Probability that a random leap year has 53 Sundays?',
        solution: '366 days = 52 weeks + 2 extra days. 2 of 7 pairs {(Sat,Sun), (Sun,Mon)} include Sunday => 2/7.',
      },
    ],
  },
  {
    id: 'lesson-quant-probability-events',
    course_node_id: NODE_EVT,
    title: 'Events: Mutually Exclusive, Exhaustive, Addition Rule & Odds',
    slug: 'events',
    summary: 'Apply the general addition law P(A ∪ B), distinguish mutually exclusive vs exhaustive events, and convert odds to probability.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-evt-1',
        title: 'Addition Theorem & Event Types',
        content: 'General Addition Law: P(A ∪ B) = P(A) + P(B) - P(A ∩ B). Mutually Exclusive (disjoint): P(A ∩ B) = 0, so P(A ∪ B) = P(A) + P(B). Exhaustive events cover the entire sample space: sum of probabilities = 1.',
      },
      {
        id: 'sec-evt-2',
        title: 'Odds in Favour & Odds Against',
        content: 'If odds in favour of E are a : b, then P(E) = a / (a + b) and P(not E) = b / (a + b). If odds against E are a : b, then P(E) = b / (a + b).',
      },
    ],
    methods: [
      {
        id: 'meth-evt-1',
        name: 'Union–Intersection Bridge',
        description: 'Given any 3 of {P(A), P(B), P(A ∪ B), P(A ∩ B)}, rearrange P(A ∪ B) = P(A) + P(B) - P(A ∩ B) to find the 4th.',
      },
    ],
    tricks: [
      {
        id: 'trick-evt-1',
        title: 'Odds Ratio Denominator',
        content: 'Never write a/b as a probability — always add the two ratio parts (a + b) for the denominator!',
      },
    ],
    examples: [
      {
        id: 'ex-evt-1',
        problem: 'Odds in favour of E are 3 : 5. Find P(E).',
        solution: 'P(E) = 3 / (3 + 5) = 3/8.',
      },
    ],
  },
  {
    id: 'lesson-quant-independent-events',
    course_node_id: NODE_IND,
    title: 'Independent Events: Multiplication Rule & "At Least One" Solver',
    slug: 'independent-events',
    summary: 'Multiply probabilities for independent trials P(A ∩ B) = P(A)P(B) and solve "at least one succeeds" via 1 - P(all fail).',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ind-1',
        title: 'Multiplication Rule for Independent Events',
        content: 'Events A and B are independent iff P(A ∩ B) = P(A) × P(B). Note: Independent is NOT the same as Mutually Exclusive! Also, if A and B are independent, so are (A, B\') and (A\', B\').',
      },
      {
        id: 'sec-ind-2',
        title: 'The "Problem Solved / At Least One Hits" Formula',
        content: 'When independent trials have success probabilities p1, p2, ..., pn: P(at least one succeeds) = 1 - (1 - p1)(1 - p2)...(1 - pn).',
      },
    ],
    methods: [
      {
        id: 'meth-ind-1',
        name: 'All-Fail Complement Pipeline',
        description: 'Convert each success probability p_i to failure (1 - p_i), multiply all failure probabilities together, and subtract from 1.',
      },
    ],
    tricks: [
      {
        id: 'trick-ind-1',
        title: 'Telescoping Failure Fractions',
        content: 'For 1/2, 1/3, 1/4: failures are 1/2 × 2/3 × 3/4 — numerators and denominators cancel diagonally to 1/4, so success = 3/4!',
      },
    ],
    examples: [
      {
        id: 'ex-ind-1',
        problem: 'Three students solve independently with chances 1/2, 1/3, 1/4. Chance problem is solved?',
        solution: '1 - (1/2)(2/3)(3/4) = 1 - 1/4 = 3/4.',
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

const TAG_BP = { id: 'tag-basic-probability', name: 'Basic Probability', slug: 'basic-probability' };
const TAG_EVT = { id: 'tag-events', name: 'Events', slug: 'events' };
const TAG_IND = { id: 'tag-independent-events', name: 'Independent Events', slug: 'independent-events' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Basic Probability (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph41-bp-1',
    topic_id: NODE_BP,
    question_text: 'A bag contains 4 red, 5 blue, and 3 green balls. One ball is drawn at random. Find the probability that it is NOT blue.',
    options: ['5/12', '7/12', '1/3', '3/4'],
    correctIndex: 1,
    explanation: 'Total balls = 4 + 5 + 3 = 12. Non-blue balls = 4 + 3 = 7. Probability = 7/12.',
    difficulty: 'easy',
    tags: [TAG_BP],
  }),
  makeQuestion({
    id: 'ph41-bp-2',
    topic_id: NODE_BP,
    question_text: 'Two unbiased coins are tossed simultaneously. What is the probability of getting at least one head?',
    options: ['1/4', '1/2', '3/4', '2/3'],
    correctIndex: 2,
    explanation: 'Outcomes = {HH, HT, TH, TT}. Only TT has no head, so P(at least 1 head) = 1 - 1/4 = 3/4.',
    difficulty: 'easy',
    tags: [TAG_BP],
  }),
  makeQuestion({
    id: 'ph41-bp-3',
    topic_id: NODE_BP,
    question_text: 'A letter is chosen at random from the word PROBABILITY. What is the probability that it is a vowel?',
    options: ['3/11', '4/11', '5/11', '2/11'],
    correctIndex: 1,
    explanation: 'PROBABILITY has 11 letters, of which 4 are vowels (O, A, I, I). Probability = 4/11.',
    difficulty: 'easy',
    tags: [TAG_BP],
  }),
  makeQuestion({
    id: 'ph41-bp-4',
    topic_id: NODE_BP,
    question_text: 'Tickets numbered 1 to 20 are mixed up and one ticket is drawn at random. What is the probability that the number drawn is a multiple of 3 or 5?',
    options: ['7/20', '9/20', '1/2', '11/20'],
    correctIndex: 1,
    explanation: 'Multiples of 3 = 6; multiples of 5 = 4; common (15) = 1. Favourable = 6 + 4 - 1 = 9 => 9/20.',
    difficulty: 'medium',
    tags: [TAG_BP],
  }),
  makeQuestion({
    id: 'ph41-bp-pyq-1',
    topic_id: NODE_BP,
    question_text: 'What is the probability that a leap year selected at random will contain 53 Sundays?',
    options: ['1/7', '2/7', '3/7', '5/7'],
    correctIndex: 1,
    explanation: 'A leap year has 52 weeks and 2 extra days. Of the 7 consecutive day-pairs, 2 include Sunday ((Sat,Sun) and (Sun,Mon)) => 2/7.',
    difficulty: 'easy',
    tags: [TAG_BP, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph41-bp-pyq-2',
    topic_id: NODE_BP,
    question_text: 'Three unbiased coins are tossed together. What is the probability of getting at most 2 heads?',
    options: ['3/8', '1/2', '7/8', '5/8'],
    correctIndex: 2,
    explanation: 'Total outcomes = 8. Only HHH has 3 heads, so at most 2 heads = 1 - 1/8 = 7/8.',
    difficulty: 'easy',
    tags: [TAG_BP, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Events (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph41-evt-1',
    topic_id: NODE_EVT,
    question_text: 'If P(A) = 0.4, P(B) = 0.5, and A and B are mutually exclusive events, find P(A ∪ B).',
    options: ['0.2', '0.7', '0.9', '1.0'],
    correctIndex: 2,
    explanation: 'For mutually exclusive events, P(A ∪ B) = P(A) + P(B) = 0.4 + 0.5 = 0.9.',
    difficulty: 'easy',
    tags: [TAG_EVT],
  }),
  makeQuestion({
    id: 'ph41-evt-2',
    topic_id: NODE_EVT,
    question_text: 'If P(A) = 0.6, P(B) = 0.5, and P(A ∩ B) = 0.3, find P(A ∪ B).',
    options: ['0.7', '0.8', '0.9', '1.1'],
    correctIndex: 1,
    explanation: 'P(A ∪ B) = P(A) + P(B) - P(A ∩ B) = 0.6 + 0.5 - 0.3 = 0.8.',
    difficulty: 'easy',
    tags: [TAG_EVT],
  }),
  makeQuestion({
    id: 'ph41-evt-3',
    topic_id: NODE_EVT,
    question_text: 'If the probability of winning a game is 0.37, what is the probability of NOT winning it?',
    options: ['0.37', '0.53', '0.63', '0.73'],
    correctIndex: 2,
    explanation: 'P(not winning) = 1 - 0.37 = 0.63.',
    difficulty: 'easy',
    tags: [TAG_EVT],
  }),
  makeQuestion({
    id: 'ph41-evt-4',
    topic_id: NODE_EVT,
    question_text: 'Events E1, E2, and E3 are mutually exclusive and exhaustive. If P(E1) = 0.25 and P(E2) = 0.45, find P(E3).',
    options: ['0.20', '0.25', '0.30', '0.35'],
    correctIndex: 2,
    explanation: 'Mutually exclusive and exhaustive events sum to 1: P(E3) = 1 - (0.25 + 0.45) = 0.30.',
    difficulty: 'easy',
    tags: [TAG_EVT],
  }),
  makeQuestion({
    id: 'ph41-evt-pyq-1',
    topic_id: NODE_EVT,
    question_text: 'If P(A) = 0.5, P(B) = 0.4, and P(A ∪ B) = 0.7, find P(A ∩ B).',
    options: ['0.1', '0.2', '0.3', '0.4'],
    correctIndex: 1,
    explanation: 'P(A ∩ B) = P(A) + P(B) - P(A ∪ B) = 0.5 + 0.4 - 0.7 = 0.2.',
    difficulty: 'easy',
    tags: [TAG_EVT, TAG_PYQ],
    source: 'Placement Practice Archive',
  }),
  makeQuestion({
    id: 'ph41-evt-pyq-2',
    topic_id: NODE_EVT,
    question_text: 'The odds in favour of an event are 3 : 5. What is the probability that the event occurs?',
    options: ['3/5', '3/8', '5/8', '2/5'],
    correctIndex: 1,
    explanation: 'P(event) = 3 / (3 + 5) = 3/8.',
    difficulty: 'easy',
    tags: [TAG_EVT, TAG_PYQ],
    source: 'SSC CHSL Practice Archive',
  }),

  // Independent Events (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph41-ind-1',
    topic_id: NODE_IND,
    question_text: 'If A and B are independent events with P(A) = 0.5 and P(B) = 0.4, find P(A ∩ B).',
    options: ['0.10', '0.20', '0.45', '0.90'],
    correctIndex: 1,
    explanation: 'For independent events, P(A ∩ B) = P(A) × P(B) = 0.5 × 0.4 = 0.20.',
    difficulty: 'easy',
    tags: [TAG_IND],
  }),
  makeQuestion({
    id: 'ph41-ind-2',
    topic_id: NODE_IND,
    question_text: 'A fair coin is tossed and a fair six-sided die is rolled simultaneously. What is the probability of getting a Head on the coin AND an even number on the die?',
    options: ['1/6', '1/4', '1/3', '1/2'],
    correctIndex: 1,
    explanation: 'P(Head) × P(Even) = (1/2) × (3/6) = (1/2) × (1/2) = 1/4.',
    difficulty: 'easy',
    tags: [TAG_IND],
  }),
  makeQuestion({
    id: 'ph41-ind-3',
    topic_id: NODE_IND,
    question_text: 'Two archers hit a target independently with probabilities 0.6 and 0.7. Find the probability that AT LEAST ONE of them hits the target.',
    options: ['0.42', '0.76', '0.88', '0.92'],
    correctIndex: 2,
    explanation: 'P(at least one hits) = 1 - P(both miss) = 1 - (0.4 × 0.3) = 1 - 0.12 = 0.88.',
    difficulty: 'medium',
    tags: [TAG_IND],
  }),
  makeQuestion({
    id: 'ph41-ind-4',
    topic_id: NODE_IND,
    question_text: 'A problem is given to three students whose probabilities of solving it independently are 1/2, 1/3, and 1/4. What is the probability that the problem is solved?',
    options: ['1/4', '1/2', '2/3', '3/4'],
    correctIndex: 3,
    explanation: 'P(solved) = 1 - (1 - 1/2)(1 - 1/3)(1 - 1/4) = 1 - (1/2)(2/3)(3/4) = 1 - 1/4 = 3/4.',
    difficulty: 'medium',
    tags: [TAG_IND],
  }),
  makeQuestion({
    id: 'ph41-ind-pyq-1',
    topic_id: NODE_IND,
    question_text: 'If A and B are independent events with P(A) = 0.3 and P(B) = 0.6, find the probability that A occurs and B does NOT occur.',
    options: ['0.12', '0.18', '0.28', '0.42'],
    correctIndex: 0,
    explanation: 'P(A ∩ B\') = P(A) × (1 - P(B)) = 0.3 × 0.4 = 0.12.',
    difficulty: 'easy',
    tags: [TAG_IND, TAG_PYQ],
    source: 'IBPS PO Practice Archive',
  }),
  makeQuestion({
    id: 'ph41-ind-pyq-2',
    topic_id: NODE_IND,
    question_text: 'A fair die is rolled twice. What is the probability of getting a 6 on the first roll AND a number less than 5 on the second roll?',
    options: ['1/12', '1/9', '1/6', '2/9'],
    correctIndex: 1,
    explanation: 'P(6) × P(<5) = (1/6) × (4/6) = 4/36 = 1/9.',
    difficulty: 'easy',
    tags: [TAG_IND, TAG_PYQ],
    source: 'CAT Practice Archive',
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

console.log(`Phase 41 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
