import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_DEP = 'b82578b4-5770-560e-82ef-fc3e14c4cd7d';
const NODE_COND = '0763d032-9aaa-5673-a0d5-70993e8d9e31';
const NODE_DC = '3359da9a-080b-57eb-9f9e-5abc59c47635';

const LESSONS = [
  {
    id: 'lesson-quant-dependent-events',
    course_node_id: NODE_DEP,
    title: 'Dependent Events: Without-Replacement Drawing & Sequential Updates',
    slug: 'dependent-events',
    summary: 'Update both numerator and denominator after each draw without replacement, and handle order-dependent vs different-colour draws.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-dep-1',
        title: 'Without-Replacement Chain Rule',
        content: 'When drawing without replacement, the second event depends on the first: P(A then B) = P(A) × P(B | A). Always decrement the total count (and matching colour count if the same colour is drawn again)!',
      },
      {
        id: 'sec-dep-2',
        title: 'Unordered "Different Colours" Factor of 2',
        content: 'When drawing two balls of DIFFERENT colours without replacement (e.g., 1 Green, 1 Yellow), there are TWO orders: (G then Y) OR (Y then G) — multiply the single-order probability by 2 (or use C(g,1)×C(y,1)/C(total,2)).',
      },
    ],
    methods: [
      {
        id: 'meth-dep-1',
        name: 'Sequential Fraction Reduction',
        description: 'Write the chain (e.g., 8/12 × 7/11), reduce each fraction first (2/3 × 7/11), and multiply cleanly to 14/33.',
      },
    ],
    tricks: [
      {
        id: 'trick-dep-1',
        title: 'Same-Rank Card Pair = 1/221',
        content: 'Drawing two Aces (or two Kings, or any specific rank) without replacement from 52 cards is ALWAYS (4/52) × (3/51) = (1/13) × (1/17) = 1/221.',
      },
    ],
    examples: [
      {
        id: 'ex-dep-1',
        problem: 'Bag has 5 red, 3 blue balls. Two drawn without replacement; both red?',
        solution: '(5/8) × (4/7) = 20/56 = 5/14.',
      },
    ],
  },
  {
    id: 'lesson-quant-conditional-probability',
    course_node_id: NODE_COND,
    title: 'Conditional Probability: P(A | B) & Sample-Space Shrinking',
    slug: 'conditional-probability',
    summary: 'Compute P(A | B) = P(A ∩ B)/P(B) and solve dice/coin/card conditionals rapidly by shrinking the sample space to the given condition B.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cond-1',
        title: 'Conditional Probability Definition',
        content: 'P(A | B) = P(A ∩ B) / P(B) (for P(B) > 0). Rearranging gives the General Multiplication Law: P(A ∩ B) = P(B) × P(A | B) = P(A) × P(B | A).',
      },
      {
        id: 'sec-cond-2',
        title: 'Reduced Sample-Space Method',
        content: 'When a condition B is given (e.g., "given the die is even", or "given at least one Head"), simply restrict your sample space to ONLY outcomes satisfying B, and count how many of those also satisfy A!',
      },
    ],
    methods: [
      {
        id: 'meth-cond-1',
        name: 'Condition-First Filtering',
        description: 'List the reduced outcomes of B (e.g., {HH, HT, TH} for >=1 Head), then divide count(A inside B) by count(B).',
      },
    ],
    tricks: [
      {
        id: 'trick-cond-1',
        title: 'Venn Overlap-to-Conditional',
        content: 'When given % passing A, % passing B, and % passing both, P(B | A) is immediately (% Both) / (% A).',
      },
    ],
    examples: [
      {
        id: 'ex-cond-1',
        problem: 'Two coins tossed. Given at least 1 Head, probability both are Heads?',
        solution: 'Reduced space = {HH, HT, TH} (3 outcomes). Both Heads = {HH} (1) => 1/3.',
      },
    ],
  },
  {
    id: 'lesson-quant-dice-cards',
    course_node_id: NODE_DC,
    title: 'Dice & Cards Probability: Sum Triangles & 52-Card Anatomy',
    slug: 'dice-and-cards-probability',
    summary: 'Count 2-dice sums in 2 seconds using the symmetric 1-2-3-4-5-6-5-4-3-2-1 triangle and master the 52-card deck structure.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-dc-1',
        title: 'Two-Dice Sum Triangle (36 Outcomes)',
        content: 'For 2 fair dice (36 outcomes), the number of ways to get Sum S = 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 is: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1! Doublets: 6/36 = 1/6.',
      },
      {
        id: 'sec-dc-2',
        title: 'Standard 52-Card Deck Breakdown',
        content: '4 suits × 13 cards = 52 (26 Red: Hearts, Diamonds; 26 Black: Spades, Clubs). 12 Face cards (4 Jacks, 4 Queens, 4 Kings). 4 Aces. Always subtract the 1 overlap when using OR across a Suit and a Rank!',
      },
    ],
    methods: [
      {
        id: 'meth-dc-1',
        name: '13 - |S - 7|... Wait: (6 - |S - 7|) Ways',
        description: 'For any two-dice sum S (2 to 12), the exact number of outcomes is (6 - |S - 7|). E.g., S = 8 => 6 - 1 = 5 ways!',
      },
    ],
    tricks: [
      {
        id: 'trick-dc-1',
        title: 'Suit OR Rank = 16/52 = 4/13',
        content: 'Any "Specific Suit OR Specific Rank" (e.g., Spade or Ace) has 13 + 4 - 1 = 16 cards => 16/52 = 4/13.',
      },
    ],
    examples: [
      {
        id: 'ex-dc-1',
        problem: 'Two dice thrown. Probability of getting a sum greater than 9?',
        solution: 'Sums 10, 11, 12 have 3 + 2 + 1 = 6 ways => 6/36 = 1/6.',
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

const TAG_DEP = { id: 'tag-dependent-events', name: 'Dependent Events', slug: 'dependent-events' };
const TAG_COND = { id: 'tag-conditional-probability', name: 'Conditional Probability', slug: 'conditional-probability' };
const TAG_DC = { id: 'tag-dice-cards', name: 'Dice and Cards Probability', slug: 'dice-and-cards-probability' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Dependent Events (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph42-dep-1',
    topic_id: NODE_DEP,
    question_text: 'A bag contains 5 red and 3 blue balls. Two balls are drawn one after another without replacement. Find the probability that both are red.',
    options: ['25/64', '5/14', '3/14', '1/4'],
    correctIndex: 1,
    explanation: 'P(both red) = (5/8) × (4/7) = 20/56 = 5/14.',
    difficulty: 'easy',
    tags: [TAG_DEP],
  }),
  makeQuestion({
    id: 'ph42-dep-2',
    topic_id: NODE_DEP,
    question_text: 'A box has 6 white and 4 black marbles. Two marbles are drawn sequentially without replacement. What is the probability that the first is white and the second is black?',
    options: ['6/25', '4/15', '8/15', '2/5'],
    correctIndex: 1,
    explanation: 'P(W then B) = (6/10) × (4/9) = 24/90 = 4/15.',
    difficulty: 'easy',
    tags: [TAG_DEP],
  }),
  makeQuestion({
    id: 'ph42-dep-3',
    topic_id: NODE_DEP,
    question_text: 'From a standard deck of 52 cards, 2 cards are drawn without replacement. Find the probability that both cards are Aces.',
    options: ['1/169', '1/221', '2/221', '1/1326'],
    correctIndex: 1,
    explanation: 'P(both Aces) = (4/52) × (3/51) = (1/13) × (1/17) = 1/221.',
    difficulty: 'easy',
    tags: [TAG_DEP],
  }),
  makeQuestion({
    id: 'ph42-dep-4',
    topic_id: NODE_DEP,
    question_text: 'A lot of 12 bulbs contains 4 defective bulbs. Two bulbs are chosen at random without replacement. Find the probability that BOTH are non-defective.',
    options: ['14/33', '4/9', '7/22', '16/33'],
    correctIndex: 0,
    explanation: 'Non-defective = 8. P(both good) = (8/12) × (7/11) = (2/3) × (7/11) = 14/33.',
    difficulty: 'medium',
    tags: [TAG_DEP],
  }),
  makeQuestion({
    id: 'ph42-dep-pyq-1',
    topic_id: NODE_DEP,
    question_text: 'An urn contains 4 green and 6 yellow balls. Two balls are drawn one by one without replacement. Find the probability that they are of different colours.',
    options: ['7/15', '8/15', '9/15', '12/25'],
    correctIndex: 1,
    explanation: 'P(G,Y) + P(Y,G) = 2 × (4/10) × (6/9) = 2 × (2/5) × (2/3) = 8/15.',
    difficulty: 'medium',
    tags: [TAG_DEP, TAG_PYQ],
    source: 'IBPS PO Practice Archive',
  }),
  makeQuestion({
    id: 'ph42-dep-pyq-2',
    topic_id: NODE_DEP,
    question_text: 'A jar contains 3 red, 4 blue, and 5 green candies. Two candies are drawn without replacement. Find the probability that both are green.',
    options: ['5/33', '25/144', '4/33', '1/6'],
    correctIndex: 0,
    explanation: 'Total = 12. P(both green) = (5/12) × (4/11) = 20/132 = 5/33.',
    difficulty: 'easy',
    tags: [TAG_DEP, TAG_PYQ],
    source: 'Placement Practice Archive',
  }),

  // Conditional Probability (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph42-cond-1',
    topic_id: NODE_COND,
    question_text: 'Given P(A) = 0.5, P(B) = 0.4, and P(A ∩ B) = 0.2, find P(A | B).',
    options: ['0.2', '0.4', '0.5', '0.8'],
    correctIndex: 2,
    explanation: 'P(A | B) = P(A ∩ B) / P(B) = 0.2 / 0.4 = 0.5.',
    difficulty: 'easy',
    tags: [TAG_COND],
  }),
  makeQuestion({
    id: 'ph42-cond-2',
    topic_id: NODE_COND,
    question_text: 'A fair six-sided die is rolled once. Given that the number rolled is EVEN, what is the probability that it is greater than 3?',
    options: ['1/3', '1/2', '2/3', '5/6'],
    correctIndex: 2,
    explanation: 'Even outcomes = {2, 4, 6} (3 outcomes). Those > 3 are {4, 6} (2 outcomes) => 2/3.',
    difficulty: 'easy',
    tags: [TAG_COND],
  }),
  makeQuestion({
    id: 'ph42-cond-3',
    topic_id: NODE_COND,
    question_text: 'Two fair coins are tossed. Given that at least one coin shows a Head, what is the probability that both coins show Heads?',
    options: ['1/4', '1/3', '1/2', '2/3'],
    correctIndex: 1,
    explanation: 'Reduced sample space for at least 1 Head = {HH, HT, TH} (3 outcomes). Both Heads = {HH} (1) => 1/3.',
    difficulty: 'medium',
    tags: [TAG_COND],
  }),
  makeQuestion({
    id: 'ph42-cond-4',
    topic_id: NODE_COND,
    question_text: 'In a class, 60% passed Math, 50% passed Physics, and 30% passed both. If a randomly selected student passed Math, what is the probability that they also passed Physics?',
    options: ['0.3', '0.5', '0.6', '0.75'],
    correctIndex: 1,
    explanation: 'P(Physics | Math) = P(Both) / P(Math) = 0.30 / 0.60 = 0.5.',
    difficulty: 'easy',
    tags: [TAG_COND],
  }),
  makeQuestion({
    id: 'ph42-cond-pyq-1',
    topic_id: NODE_COND,
    question_text: 'If P(A) = 0.4, P(B) = 0.8, and P(B | A) = 0.6, find P(A ∪ B).',
    options: ['0.84', '0.88', '0.92', '0.96'],
    correctIndex: 3,
    explanation: 'P(A ∩ B) = P(A) × P(B | A) = 0.4 × 0.6 = 0.24. Then P(A ∪ B) = 0.4 + 0.8 - 0.24 = 0.96.',
    difficulty: 'medium',
    tags: [TAG_COND, TAG_PYQ],
    source: 'GATE / Placement Archive',
  }),
  makeQuestion({
    id: 'ph42-cond-pyq-2',
    topic_id: NODE_COND,
    question_text: 'A card is drawn at random from a standard 52-card deck. Given that it is a face card (Jack, Queen, or King), what is the probability that it is a King?',
    options: ['1/13', '1/4', '1/3', '1/2'],
    correctIndex: 2,
    explanation: 'There are 12 face cards in total, of which 4 are Kings => 4/12 = 1/3.',
    difficulty: 'easy',
    tags: [TAG_COND, TAG_PYQ],
    source: 'CAT Practice Archive',
  }),

  // Dice and Cards Probability (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph42-dc-1',
    topic_id: NODE_DC,
    question_text: 'Two fair six-sided dice are rolled simultaneously. What is the probability of getting a sum of 8?',
    options: ['1/9', '5/36', '1/6', '7/36'],
    correctIndex: 1,
    explanation: 'Pairs summing to 8: (2,6), (3,5), (4,4), (5,3), (6,2) = 5 out of 36 => 5/36.',
    difficulty: 'easy',
    tags: [TAG_DC],
  }),
  makeQuestion({
    id: 'ph42-dc-2',
    topic_id: NODE_DC,
    question_text: 'Two fair dice are thrown together. Find the probability of getting a doublet (the same number on both dice).',
    options: ['1/12', '1/9', '1/6', '1/3'],
    correctIndex: 2,
    explanation: 'Doublets are (1,1), (2,2), (3,3), (4,4), (5,5), (6,6) = 6 out of 36 => 1/6.',
    difficulty: 'easy',
    tags: [TAG_DC],
  }),
  makeQuestion({
    id: 'ph42-dc-3',
    topic_id: NODE_DC,
    question_text: 'One card is drawn at random from a well-shuffled deck of 52 cards. What is the probability that it is a red King?',
    options: ['1/52', '1/26', '1/13', '2/13'],
    correctIndex: 1,
    explanation: 'There are 2 red Kings (Hearts and Diamonds) in 52 cards => 2/52 = 1/26.',
    difficulty: 'easy',
    tags: [TAG_DC],
  }),
  makeQuestion({
    id: 'ph42-dc-4',
    topic_id: NODE_DC,
    question_text: 'One card is drawn from a standard 52-card deck. What is the probability that it is either a Spade OR an Ace?',
    options: ['4/13', '17/52', '1/4', '5/13'],
    correctIndex: 0,
    explanation: '13 Spades + 4 Aces - 1 Ace of Spades = 16 cards => 16/52 = 4/13.',
    difficulty: 'easy',
    tags: [TAG_DC],
  }),
  makeQuestion({
    id: 'ph42-dc-pyq-1',
    topic_id: NODE_DC,
    question_text: 'Two dice are thrown simultaneously. What is the probability of getting a sum greater than 9?',
    options: ['1/9', '5/36', '1/6', '7/36'],
    correctIndex: 2,
    explanation: 'Sums > 9 are 10 (3 ways), 11 (2 ways), 12 (1 way) = 6 out of 36 => 1/6.',
    difficulty: 'easy',
    tags: [TAG_DC, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph42-dc-pyq-2',
    topic_id: NODE_DC,
    question_text: 'A card is drawn at random from a standard deck of 52 cards. What is the probability that it is the Queen of Hearts?',
    options: ['1/52', '1/26', '1/13', '1/4'],
    correctIndex: 0,
    explanation: 'There is only 1 Queen of Hearts in a 52-card deck => 1/52.',
    difficulty: 'easy',
    tags: [TAG_DC, TAG_PYQ],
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

console.log(`Phase 42 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
