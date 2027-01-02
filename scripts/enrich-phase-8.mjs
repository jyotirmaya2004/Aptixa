import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_LOG_SEQ = '53cecd70-4599-5e87-8fdf-a70545fda7ce';
const NODE_SYL = '2f1fca6b-d132-57c3-9b4a-ce94316ad4d4';
const NODE_INEQ = '4a0c8a6b-dfb3-5ae1-93e0-603661cfac9d';
const NODE_VENN = '1eb9d210-1ce5-54be-b4cf-e4175f5f857e';

const LESSONS = [
  {
    id: 'lesson-reasoning-logical-sequence',
    course_node_id: NODE_LOG_SEQ,
    title: 'Logical Sequence of Words: Natural Progression & Hierarchy',
    slug: 'logical-sequence',
    summary: 'Order terms logically by size, chronological life cycle, process stages, or administrative hierarchy.',
    duration_minutes: 10,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-lseq-1',
        title: 'Four Standard Ordering Axes',
        content: 'Exam word sequences always follow one of four objective axes: (1) Size/Scale (Atom -> Molecule -> Cell -> Tissue), (2) Chronological/Life Cycle (Seed -> Plant -> Flower -> Fruit), (3) Process Workflow (Application -> Interview -> Selection -> Appointment), or (4) Hierarchy (Village -> District -> State -> Country).',
      },
    ],
    methods: [
      {
        id: 'meth-lseq-1',
        name: 'Start & End Anchor Check',
        description: 'Identify the smallest/earliest item and largest/latest item first, then eliminate options that do not begin or end with them.',
      },
    ],
    tricks: [
      {
        id: 'trick-lseq-1',
        title: 'Check Ascending vs Descending',
        content: 'Options may be either smallest-to-largest OR largest-to-smallest—always check both directions against the choices.',
      },
    ],
    examples: [
      {
        id: 'ex-lseq-1',
        problem: 'Arrange: (1) Key, (2) Door, (3) Lock, (4) Room, (5) Switch on',
        solution: 'Pick Key (1) -> Insert in Lock (3) -> Open Door (2) -> Enter Room (4) -> Switch on (5) => 1, 3, 2, 4, 5.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-syllogism',
    course_node_id: NODE_SYL,
    title: 'Syllogism: Venn Rules, Possibilities & Either-Or',
    slug: 'syllogism',
    summary: 'Evaluate deductive conclusions accurately using minimum-overlap Venn diagrams, complementary Either-Or rules, and "Only a few" logic.',
    duration_minutes: 18,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-syl-1',
        title: 'Minimum-Overlap Basic Venn Rule',
        content: 'Draw the simplest Venn diagram with minimum overlap. A definite conclusion holds ONLY if it is true in EVERY valid diagram. A Possibility conclusion holds if it is true in AT LEAST ONE valid diagram.',
      },
      {
        id: 'sec-syl-2',
        title: 'Either-Or Complementary Pair Conditions',
        content: '"Either I or II follows" holds when ALL three hold: (1) Both conclusions are individually false (uncertain), (2) Both share the same subject and predicate terms, and (3) They form a complementary pair: (Some + No) or (All + Some not). Note: (All + No) is NOT Either-Or!',
      },
      {
        id: 'sec-syl-3',
        title: '"Only a Few" & "Only" Statements',
        content: '"Only a few A are B" means BOTH "Some A are B" AND "Some A are NOT B". "Only A are B" means "All B are A" (and B cannot touch anything else).',
      },
    ],
    methods: [
      {
        id: 'meth-syl-1',
        name: 'Base Diagram + Counterexample Test',
        description: 'Check definite conclusions on the base diagram; if one passes, try to draw a single counterexample diagram to disprove it.',
      },
    ],
    tricks: [
      {
        id: 'trick-syl-1',
        title: 'Positive Statements Cannot Yield Negative Definite Conclusions',
        content: 'If all statements are positive ("All", "Some"), any definite negative conclusion ("No", "Some not") is immediately false.',
      },
    ],
    examples: [
      {
        id: 'ex-syl-1',
        problem: 'Statements: Some cats are dogs. No dog is a rat. Conclusions: I. Some cats are not rats. II. All rats being cats is a possibility.',
        solution: 'The cats that are dogs cannot be rats, so I follows. Rats can still sit inside the remaining part of cats, so II also follows.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-inequality',
    course_node_id: NODE_INEQ,
    title: 'Inequality: Priority Chain & Either-Or Rules',
    slug: 'inequality',
    summary: 'Solve direct and coded inequalities in seconds using symbol priority gates and complementary Either-Or checks.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ineq-1',
        title: 'Symbol Priority Hierarchy',
        content: 'Priority 1 (Strict): > or <. Priority 2 (Inclusive): >= or <=. Priority 3 (Equal): =. Along a path from A to B, if all signs point the same way, the highest-priority sign wins. If opposite signs (> and <) appear between A and B, NO definite relation holds.',
      },
      {
        id: 'sec-ineq-2',
        title: 'Either-Or in Inequalities',
        content: 'When A and B have opposite signs between them, 3 relations are possible (>, <, =). "Either I or II" holds if the two conclusions together cover all 3 (e.g., A > B and A <= B), OR when A >= B fails to confirm strict > / = and the two conclusions are A > B and A = B.',
      },
    ],
    methods: [
      {
        id: 'meth-ineq-1',
        name: 'Open-Gate / Closed-Gate Scan',
        description: 'Treat > as an open gate from left to right. You can walk from A to B only if every gate along the path opens in your travel direction.',
      },
    ],
    tricks: [
      {
        id: 'trick-ineq-1',
        title: '3-Symbol Complementary Check',
        content: 'Whenever two elements have "No Relation" (opposite signs), check if the two conclusions together include all three signs: >, <, and =.',
      },
    ],
    examples: [
      {
        id: 'ex-ineq-1',
        problem: 'Statement: A >= B > C = D <= E. Conclusions: I. A > D  II. B >= E',
        solution: 'From A to D: >=, >, = -> strict > wins, so A > D is TRUE. From B to E: > and <= face opposite ways -> II is FALSE.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-venn-diagram',
    course_node_id: NODE_VENN,
    title: 'Venn Diagrams: Logical Classification & Set Counts',
    slug: 'venn-diagram',
    summary: 'Model class inclusion, partial overlap, and disjoint sets, and extract exact region counts from multi-circle diagrams.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-venn-1',
        title: 'Three Core Set Relationships',
        content: 'Every pair of classes falls into one of three shapes: (1) Complete Inclusion (one circle inside another, e.g., Dogs & Mammals), (2) Partial Overlap (two intersecting circles, e.g., Doctors & Singers), or (3) Disjoint (separate circles, e.g., Tables & Chairs).',
      },
      {
        id: 'sec-venn-2',
        title: 'Data-Based Venn Region Reading',
        content: 'Watch the word "ONLY": "Students who play Cricket ONLY" means the non-overlapping part of the Cricket circle, whereas "Students who play Cricket" includes all overlapping regions inside Cricket.',
      },
    ],
    methods: [
      {
        id: 'meth-venn-1',
        name: 'Pairwise All/Some/No Test',
        description: 'For 3 classes (A, B, C), test each pair (A-B, B-C, A-C) with "All, Some, or No" to pick the exact diagram.',
      },
    ],
    tricks: [
      {
        id: 'trick-venn-1',
        title: '"Only" Excludes Intersections',
        content: 'Sum only the single-shape region when a question asks for "only X", and sum all regions inside X when "only" is absent.',
      },
    ],
    examples: [
      {
        id: 'ex-venn-1',
        problem: 'Which diagram represents: Rose, Flower, Stone?',
        solution: 'All Roses are Flowers (Rose circle inside Flower circle), and Stone is completely separate (disjoint circle).',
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

const TAG_LSEQ = { id: 'tag-logical-sequence', name: 'Logical Sequence', slug: 'logical-sequence' };
const TAG_SYL = { id: 'tag-syllogism', name: 'Syllogism', slug: 'syllogism' };
const TAG_INEQ = { id: 'tag-inequality', name: 'Inequality', slug: 'inequality' };
const TAG_VENN = { id: 'tag-venn-diagram', name: 'Venn Diagram', slug: 'venn-diagram' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Logical Sequence (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph8-lseq-1',
    topic_id: NODE_LOG_SEQ,
    question_text: 'Arrange in logical order: (1) Seed, (2) Fruit, (3) Plant, (4) Flower, (5) Tree',
    options: ['1, 3, 5, 4, 2', '1, 3, 4, 5, 2', '1, 5, 3, 4, 2', '3, 1, 5, 4, 2'],
    correctIndex: 0,
    explanation: 'Seed (1) -> Plant (3) -> Tree (5) -> Flower (4) -> Fruit (2) => 1, 3, 5, 4, 2.',
    difficulty: 'easy',
    tags: [TAG_LSEQ],
  }),
  makeQuestion({
    id: 'ph8-lseq-2',
    topic_id: NODE_LOG_SEQ,
    question_text: 'Arrange in logical order: (1) Crime, (2) Police, (3) Judge, (4) Judgment, (5) Punishment',
    options: ['1, 2, 3, 4, 5', '1, 3, 2, 4, 5', '2, 1, 3, 4, 5', '1, 2, 4, 3, 5'],
    correctIndex: 0,
    explanation: 'Crime (1) -> Police (2) -> Judge (3) -> Judgment (4) -> Punishment (5).',
    difficulty: 'easy',
    tags: [TAG_LSEQ],
  }),
  makeQuestion({
    id: 'ph8-lseq-3',
    topic_id: NODE_LOG_SEQ,
    question_text: 'Arrange from smallest to largest: (1) District, (2) Village, (3) State, (4) Nation, (5) Town',
    options: ['2, 5, 1, 3, 4', '2, 1, 5, 3, 4', '5, 2, 1, 3, 4', '2, 5, 3, 1, 4'],
    correctIndex: 0,
    explanation: 'Village (2) < Town (5) < District (1) < State (3) < Nation (4) => 2, 5, 1, 3, 4.',
    difficulty: 'easy',
    tags: [TAG_LSEQ],
  }),
  makeQuestion({
    id: 'ph8-lseq-4',
    topic_id: NODE_LOG_SEQ,
    question_text: 'Arrange in meaningful order: (1) Interview, (2) Job, (3) Application, (4) Appointment, (5) Advertisement',
    options: ['5, 3, 1, 4, 2', '3, 5, 1, 4, 2', '5, 3, 4, 1, 2', '5, 1, 3, 4, 2'],
    correctIndex: 0,
    explanation: 'Advertisement (5) -> Application (3) -> Interview (1) -> Appointment (4) -> Job (2).',
    difficulty: 'easy',
    tags: [TAG_LSEQ],
  }),
  makeQuestion({
    id: 'ph8-lseq-pyq-1',
    topic_id: NODE_LOG_SEQ,
    question_text: 'Arrange in logical order: (1) Poverty, (2) Population, (3) Death, (4) Unemployment, (5) Disease',
    options: ['2, 4, 1, 5, 3', '2, 1, 4, 5, 3', '4, 2, 1, 5, 3', '1, 2, 4, 5, 3'],
    correctIndex: 0,
    explanation: 'Population (2) -> Unemployment (4) -> Poverty (1) -> Disease (5) -> Death (3).',
    difficulty: 'medium',
    tags: [TAG_LSEQ, TAG_PYQ],
    source: 'SSC CGL 2021',
  }),
  makeQuestion({
    id: 'ph8-lseq-pyq-2',
    topic_id: NODE_LOG_SEQ,
    question_text: 'Arrange in logical order: (1) Word, (2) Paragraph, (3) Sentence, (4) Letter, (5) Book',
    options: ['4, 1, 3, 2, 5', '4, 1, 2, 3, 5', '1, 4, 3, 2, 5', '4, 3, 1, 2, 5'],
    correctIndex: 0,
    explanation: 'Letter (4) -> Word (1) -> Sentence (3) -> Paragraph (2) -> Book (5).',
    difficulty: 'easy',
    tags: [TAG_LSEQ, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Syllogism (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph8-syl-1',
    topic_id: NODE_SYL,
    question_text: 'Statements: All pens are pencils. All pencils are erasers.\nConclusions: I. All pens are erasers. II. Some erasers are pens.',
    options: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'],
    correctIndex: 2,
    explanation: 'Pens ⊂ Pencils ⊂ Erasers, so All pens are erasers (I) and Some erasers are pens (II) both definitely follow.',
    difficulty: 'easy',
    tags: [TAG_SYL],
  }),
  makeQuestion({
    id: 'ph8-syl-2',
    topic_id: NODE_SYL,
    question_text: 'Statements: Some books are tables. No table is a chair.\nConclusions: I. Some books are not chairs. II. Some chairs are books.',
    options: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Both follow'],
    correctIndex: 0,
    explanation: 'The books that are tables cannot be chairs, so I follows. II is only a possibility, not definite.',
    difficulty: 'medium',
    tags: [TAG_SYL],
  }),
  makeQuestion({
    id: 'ph8-syl-3',
    topic_id: NODE_SYL,
    question_text: 'Statements: Some cars are bikes. Some bikes are buses.\nConclusions: I. Some cars are buses. II. No car is a bus.',
    options: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'],
    correctIndex: 2,
    explanation: 'Both I and II are uncertain individually, share "cars" and "buses", and form a complementary (Some + No) pair => Either I or II follows.',
    difficulty: 'medium',
    tags: [TAG_SYL],
  }),
  makeQuestion({
    id: 'ph8-syl-4',
    topic_id: NODE_SYL,
    question_text: 'Statements: Only a few rivers are lakes. All lakes are oceans.\nConclusions: I. Some rivers are oceans. II. All rivers can be lakes.',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 0,
    explanation: 'Some rivers are lakes and All lakes are oceans -> Some rivers are oceans (I follows). "Only a few rivers are lakes" means Some rivers are NOT lakes, so All rivers cannot be lakes (II is false).',
    difficulty: 'hard',
    tags: [TAG_SYL],
  }),
  makeQuestion({
    id: 'ph8-syl-pyq-1',
    topic_id: NODE_SYL,
    question_text: 'Statements: All apples are bananas. No banana is a mango.\nConclusions: I. No apple is a mango. II. Some bananas are apples.',
    options: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'],
    correctIndex: 2,
    explanation: 'Apples lie inside Bananas, which are disjoint from Mangoes, so No apple is a mango (I). Also Some bananas are apples (II). Both follow.',
    difficulty: 'easy',
    tags: [TAG_SYL, TAG_PYQ],
    source: 'SSC CGL 2023',
  }),
  makeQuestion({
    id: 'ph8-syl-pyq-2',
    topic_id: NODE_SYL,
    question_text: 'Statements: Some keys are locks. All locks are doors.\nConclusions: I. All doors are keys. II. Some keys are doors.',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 1,
    explanation: 'Since some keys are locks and all locks are doors, Some keys are doors (II) follows. All doors are keys (I) is not definite.',
    difficulty: 'easy',
    tags: [TAG_SYL, TAG_PYQ],
    source: 'IBPS Clerk 2023',
  }),

  // Inequality (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph8-ineq-1',
    topic_id: NODE_INEQ,
    question_text: 'Statement: P > Q >= R = S < T\nConclusions: I. P > S  II. Q >= T',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 0,
    explanation: 'From P to S: >, >=, = -> strict > wins, so P > S is true. From Q to T: >= and < face opposite ways, so II is false.',
    difficulty: 'easy',
    tags: [TAG_INEQ],
  }),
  makeQuestion({
    id: 'ph8-ineq-2',
    topic_id: NODE_INEQ,
    question_text: 'Statement: A <= B = C >= D > E\nConclusions: I. B > E  II. A <= C',
    options: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'],
    correctIndex: 2,
    explanation: 'B = C >= D > E gives B > E (true). A <= B = C gives A <= C (true). Both follow.',
    difficulty: 'easy',
    tags: [TAG_INEQ],
  }),
  makeQuestion({
    id: 'ph8-ineq-3',
    topic_id: NODE_INEQ,
    question_text: 'Statement: M >= N = O >= P\nConclusions: I. M > P  II. M = P',
    options: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'],
    correctIndex: 2,
    explanation: 'Statement gives M >= P, meaning either M > P or M = P must hold, while neither is certain alone => Either I or II follows.',
    difficulty: 'medium',
    tags: [TAG_INEQ],
  }),
  makeQuestion({
    id: 'ph8-ineq-4',
    topic_id: NODE_INEQ,
    question_text: 'Statement: X < Y <= Z; Z > W >= V\nConclusions: I. Y > V  II. X < Z',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 1,
    explanation: 'X < Y <= Z gives X < Z (II true). Between Y and V, Y <= Z and Z > V have opposite signs, so I is false.',
    difficulty: 'medium',
    tags: [TAG_INEQ],
  }),
  makeQuestion({
    id: 'ph8-ineq-pyq-1',
    topic_id: NODE_INEQ,
    question_text: 'Statement: H > I >= J = K < L <= M\nConclusions: I. H > K  II. M > J',
    options: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'],
    correctIndex: 2,
    explanation: 'H > I >= J = K gives H > K (I true). J = K < L <= M gives J < M, i.e., M > J (II true). Both follow.',
    difficulty: 'easy',
    tags: [TAG_INEQ, TAG_PYQ],
    source: 'IBPS PO 2023',
  }),
  makeQuestion({
    id: 'ph8-ineq-pyq-2',
    topic_id: NODE_INEQ,
    question_text: 'Statement: P = Q <= R; S > R >= T\nConclusions: I. S > P  II. T <= Q',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 0,
    explanation: 'S > R >= Q = P gives S > P (I true). Between T and Q, Q <= R and T <= R have opposite directions -> II is uncertain/false.',
    difficulty: 'medium',
    tags: [TAG_INEQ, TAG_PYQ],
    source: 'SBI Clerk 2022',
  }),

  // Venn Diagram (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph8-venn-1',
    topic_id: NODE_VENN,
    question_text: 'Which relationship best represents: Dogs, Animals, Cats?',
    options: [
      'Two separate circles inside one larger circle',
      'Three overlapping circles',
      'Three concentric circles',
      'Three completely separate circles',
    ],
    correctIndex: 0,
    explanation: 'Both Dogs and Cats are Animals (inside the Animals circle), and no Dog is a Cat (disjoint from each other).',
    difficulty: 'easy',
    tags: [TAG_VENN],
  }),
  makeQuestion({
    id: 'ph8-venn-2',
    topic_id: NODE_VENN,
    question_text: 'Which relationship best represents: Doctors, Fathers, Men?',
    options: [
      'Fathers completely inside Men, and Doctors overlapping both',
      'Three separate circles',
      'Doctors inside Men inside Fathers',
      'Fathers and Men completely separate',
    ],
    correctIndex: 0,
    explanation: 'All Fathers are Men (Fathers ⊂ Men), while some Doctors are Fathers, some are Men (not fathers), and some are women.',
    difficulty: 'medium',
    tags: [TAG_VENN],
  }),
  makeQuestion({
    id: 'ph8-venn-3',
    topic_id: NODE_VENN,
    question_text: 'In a class of 60 students, 35 play Cricket, 25 play Football, and 10 play both. How many play ONLY Cricket?',
    options: ['15', '20', '25', '35'],
    correctIndex: 2,
    explanation: 'Only Cricket = Total Cricket - Both = 35 - 10 = 25.',
    difficulty: 'easy',
    tags: [TAG_VENN],
  }),
  makeQuestion({
    id: 'ph8-venn-4',
    topic_id: NODE_VENN,
    question_text: 'In a survey of 100 people, 60 read Newspaper A, 50 read Newspaper B, and 20 read both. How many read NEITHER newspaper?',
    options: ['10', '15', '20', '5'],
    correctIndex: 0,
    explanation: 'At least one = 60 + 50 - 20 = 90. Neither = 100 - 90 = 10.',
    difficulty: 'easy',
    tags: [TAG_VENN],
  }),
  makeQuestion({
    id: 'ph8-venn-pyq-1',
    topic_id: NODE_VENN,
    question_text: 'Which best represents the relationship among: Earth, Sea, Sun?',
    options: [
      'Sea inside Earth, Sun separate',
      'All three overlapping',
      'Three concentric circles',
      'Earth and Sun overlapping, Sea separate',
    ],
    correctIndex: 0,
    explanation: 'Sea is part of Earth (Sea ⊂ Earth), while Sun is a separate celestial body.',
    difficulty: 'easy',
    tags: [TAG_VENN, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph8-venn-pyq-2',
    topic_id: NODE_VENN,
    question_text: 'Which best represents the relationship among: Athletes, Sprinters, Marathon Runners?',
    options: [
      'Sprinters and Marathon Runners overlapping inside Athletes',
      'Three separate circles',
      'Sprinters inside Marathon Runners inside Athletes',
      'Athletes inside Sprinters',
    ],
    correctIndex: 0,
    explanation: 'Both Sprinters and Marathon Runners are Athletes, and some athletes compete in both.',
    difficulty: 'medium',
    tags: [TAG_VENN, TAG_PYQ],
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

console.log(`Phase 8 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
