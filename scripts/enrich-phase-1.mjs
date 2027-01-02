import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const ANALOGY_LESSONS = [
  {
    id: 'lesson-reasoning-analogy-overview',
    course_node_id: 'adcbff85-c4f6-50ca-8214-43d52fcc388c',
    title: 'Analogy: Relationship Mapping & Pattern Recognition',
    slug: 'analogy-overview',
    summary: 'Master how to identify the exact relationship between the first pair and apply the same rule to find the missing term.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ana-1',
        title: 'The Core Principle of Analogy (A : B :: C : D)',
        content: 'An analogy tests whether you can spot the exact rule connecting A to B and mirror that same rule from C to D. Always state the relationship as a clear sentence (e.g., "A is the tool used by B") before checking the options.',
      },
      {
        id: 'sec-ana-2',
        title: 'Four Major Analogy Families',
        content: 'Exam analogies fall into four families: Word/Semantic (synonyms, antonyms, cause-effect), Functional (tool-worker, part-whole, habitat), Number (squares, cubes, prime offsets, digit sums), and Alphabet (forward/backward shifts, opposite pairs).',
      },
      {
        id: 'sec-ana-3',
        title: 'Direction & Order Precision',
        content: 'Check direction carefully: Worker : Tool is not the same as Tool : Worker. If A is the creator and B is the creation, C must also be the creator and D the creation.',
      },
    ],
    methods: [
      {
        id: 'meth-ana-1',
        name: 'Bridge-Sentence Method',
        description: 'Form a short active sentence linking A and B, then test each option for D using the identical sentence.',
      },
      {
        id: 'meth-ana-2',
        name: 'Operation Ladder for Numbers',
        description: 'Check operations in order: Squares/Cubes (±k) -> Multiplication (±k) -> Prime shifts -> Digit sum/product.',
      },
    ],
    tricks: [
      {
        id: 'trick-ana-1',
        title: 'EJOTY & Opposite Sum 27',
        content: 'Use E=5, J=10, O=15, T=20, Y=25 for instant letter positions. Opposite letters (A-Z, B-Y, C-X) always sum to 27.',
      },
      {
        id: 'trick-ana-2',
        title: 'Eliminate Reversed Pairs',
        content: 'If two options seem related, check which one preserves the exact left-to-right direction of the prompt pair.',
      },
    ],
    examples: [
      {
        id: 'ex-ana-1',
        problem: 'Doctor : Stethoscope :: Carpenter : ?',
        solution: 'Bridge sentence: "A Doctor uses a Stethoscope." Applying to Carpenter: "A Carpenter uses a Saw."',
      },
      {
        id: 'ex-ana-2',
        problem: '6 : 222 :: 7 : ?',
        solution: 'Rule: n : n^3 + n. 6^3 + 6 = 216 + 6 = 222. Therefore 7^3 + 7 = 343 + 7 = 350.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-word-analogy',
    course_node_id: '553cd80c-ec1e-5e8c-afb4-fdb1be76155e',
    title: 'Word Analogy: Vocabulary, Pairs & Associations',
    slug: 'word-analogy',
    summary: 'Solve word-pair analogies quickly using bridge sentences across synonyms, intensity, collective nouns, and domain pairs.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-wana-1',
        title: 'Common Word Pair Categories',
        content: 'Word analogies test Country-Capital, Currency, Study-Subject (-logy), Instrument-Measurement, Animal-Young One, and Degree of Intensity (e.g., Warm : Hot :: Cool : Frigid).',
      },
      {
        id: 'sec-wana-2',
        title: 'Handling Multiple Plausible Options',
        content: 'When two options fit a broad bridge ("is related to"), tighten the bridge sentence using part of speech (noun-to-noun) and specificity.',
      },
    ],
    methods: [
      {
        id: 'meth-wana-1',
        name: 'Tight Bridge + Part-of-Speech Check',
        description: 'Match both the exact semantic link and the grammatical form (e.g., adjective : noun).',
      },
    ],
    tricks: [
      {
        id: 'trick-wana-1',
        title: 'Intensity Ladder',
        content: 'Check if A is mild and B is extreme (e.g., Dislike : Hatred, Breeze : Gale).',
      },
    ],
    examples: [
      {
        id: 'ex-wana-1',
        problem: 'Ornithology : Birds :: Entomology : ?',
        solution: 'Ornithology is the scientific study of Birds. Entomology is the scientific study of Insects.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-number-analogy',
    course_node_id: '59b77a65-6302-5b0d-9c97-c89dcce49fdc',
    title: 'Number Analogy: Squares, Cubes & Digit Rules',
    slug: 'number-analogy',
    summary: 'Recognize arithmetic, power, prime, and digit-level transformations in seconds.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-nana-1',
        title: 'Priority Order of Number Rules',
        content: 'Always test in this order: (1) Prime numbers, (2) Squares/Cubes ± constant (n^2 ± k, n^3 ± k), (3) Multiplication + offset (an + b), (4) Digit sum or digit product.',
      },
      {
        id: 'sec-nana-2',
        title: 'Set-Based Number Analogies (a, b, c)',
        content: 'In triplet analogies like (4, 16, 64), look for row-wise rules connecting the first and second numbers to produce the third, such as a^2 + b or (a + b) × k.',
      },
    ],
    methods: [
      {
        id: 'meth-nana-1',
        name: 'Nearest Cube/Square Anchor',
        description: 'Compare large target numbers against memorized cubes (1^3 to 15^3) and squares (1^2 to 30^2) first.',
      },
    ],
    tricks: [
      {
        id: 'trick-nana-1',
        title: 'n(n+1) and n^3 - n Patterns',
        content: 'Numbers like 6, 12, 20, 30, 42, 56 are n(n+1); 6, 24, 60, 120, 210 are n^3 - n.',
      },
    ],
    examples: [
      {
        id: 'ex-nana-1',
        problem: '12 : 140 :: 15 : ?',
        solution: '12^2 - 4 = 144 - 4 = 140. Similarly, 15^2 - 4 = 225 - 4 = 221.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-alphabet-analogy',
    course_node_id: '2a7da100-9c74-5fff-9de9-c7b23632768d',
    title: 'Alphabet Analogy: Letter Shifts & Opposite Pairs',
    slug: 'alphabet-analogy',
    summary: 'Decode positional shifts, reverse orderings, vowel/consonant rules, and opposite-letter pairs effortlessly.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-aana-1',
        title: 'Positional Shifts & Cross Patterns',
        content: 'Write the A=1..Z=26 values above each letter. Shifts can be uniform (+3, +3, +3), progressive (+1, +2, +3), or cross-paired (first maps to last).',
      },
      {
        id: 'sec-aana-2',
        title: 'Opposite Letter Pairs (Sum = 27)',
        content: 'If shifts look irregular, check if each letter maps to its mirror opposite: A<->Z (1+26=27), B<->Y (2+25=27), C<->X, etc.',
      },
    ],
    methods: [
      {
        id: 'meth-aana-1',
        name: 'Numeric Conversion Method',
        description: 'Convert letters to numbers 1–26, compute differences, and wrap around modulo 26.',
      },
    ],
    tricks: [
      {
        id: 'trick-aana-1',
        title: 'Mnemonic Opposite Words',
        content: 'AZad, BoY, CraX, DeW, EVen, FUll, GReat, HighSchool, IndianRailway, JungleQueen, KanPur, LOve, MaN.',
      },
    ],
    examples: [
      {
        id: 'ex-aana-1',
        problem: 'ACEG : ZXVT :: BDFH : ?',
        solution: 'Each letter maps to its opposite (sum 27): B->Y, D->W, F->U, H->S. Answer: YWUS.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-semantic-analogy',
    course_node_id: '2a3c4bd0-8342-5c2a-83ba-b67782efbc4a',
    title: 'Semantic Analogy: Meaning, Nuance & Classification',
    slug: 'semantic-analogy',
    summary: 'Master synonym, antonym, part-to-whole, and conceptual hierarchy relationships.',
    duration_minutes: 10,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sana-1',
        title: 'Meaning-Based Links',
        content: 'Semantic analogies focus on meaning rather than spelling: Synonyms (Candid : Frank), Antonyms (Frugal : Extravagant), Category-Member (Oak : Tree), and Part-Whole (Stanza : Poem).',
      },
    ],
    methods: [
      {
        id: 'meth-sana-1',
        name: 'Connotation & Polarity Check',
        description: 'Check if the first pair shares positive/negative tone (synonym) or flips tone (antonym).',
      },
    ],
    tricks: [
      {
        id: 'trick-sana-1',
        title: 'Root Word Clues',
        content: 'Use Latin/Greek roots (e.g., bene = good, mal = bad, chrono = time) when encountering unfamiliar words.',
      },
    ],
    examples: [
      {
        id: 'ex-sana-1',
        problem: 'Ephemeral : Permanent :: Mitigate : ?',
        solution: 'Ephemeral and Permanent are antonyms. The antonym of Mitigate (lessen) is Aggravate (worsen).',
      },
    ],
  },
  {
    id: 'lesson-reasoning-functional-analogy',
    course_node_id: 'e1cdc72b-876d-5e04-90be-616c4c1b4ddf',
    title: 'Functional Analogy: Tools, Actions & Cause-Effect',
    slug: 'functional-analogy',
    summary: 'Identify worker-tool, tool-action, cause-effect, and raw-material-to-product relationships.',
    duration_minutes: 10,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-fana-1',
        title: 'Action & Utility Relationships',
        content: 'Functional analogies link an object or person to its primary purpose: Tool : Action (Knife : Cut), Worker : Workplace (Chef : Kitchen), Cause : Effect (Virus : Disease), Raw Material : Product (Clay : Pottery).',
      },
    ],
    methods: [
      {
        id: 'meth-fana-1',
        name: 'Purpose Verb Test',
        description: 'Insert a verb between A and B ("A is used to ___ B" or "A produces B") and match the exact verb type.',
      },
    ],
    tricks: [
      {
        id: 'trick-fana-1',
        title: 'Primary Use First',
        content: 'Always pick the primary/intended function of an instrument rather than a secondary use.',
      },
    ],
    examples: [
      {
        id: 'ex-fana-1',
        problem: 'Anemometer : Wind :: Barometer : ?',
        solution: 'An Anemometer measures Wind speed; a Barometer measures Atmospheric Pressure.',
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

const TAG_ANALOGY = { id: 'tag-analogy', name: 'Analogy', slug: 'analogy' };
const TAG_WORD = { id: 'tag-word-analogy', name: 'Word Analogy', slug: 'word-analogy' };
const TAG_NUM = { id: 'tag-number-analogy', name: 'Number Analogy', slug: 'number-analogy' };
const TAG_ALPHA = { id: 'tag-alphabet-analogy', name: 'Alphabet Analogy', slug: 'alphabet-analogy' };
const TAG_SEM = { id: 'tag-semantic-analogy', name: 'Semantic Analogy', slug: 'semantic-analogy' };
const TAG_FUNC = { id: 'tag-functional-analogy', name: 'Functional Analogy', slug: 'functional-analogy' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Word Analogy (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph1-wana-1',
    topic_id: '553cd80c-ec1e-5e8c-afb4-fdb1be76155e',
    question_text: 'Select the related word: Ornithology : Birds :: Mycology : ?',
    options: ['Insects', 'Fungi', 'Reptiles', 'Fossils'],
    correctIndex: 1,
    explanation: 'Ornithology is the study of Birds; Mycology is the study of Fungi.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_WORD],
  }),
  makeQuestion({
    id: 'ph1-wana-2',
    topic_id: '553cd80c-ec1e-5e8c-afb4-fdb1be76155e',
    question_text: 'Select the related word: Japan : Yen :: South Korea : ?',
    options: ['Baht', 'Won', 'Ringgit', 'Peso'],
    correctIndex: 1,
    explanation: 'The currency of Japan is Yen; the currency of South Korea is Won.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_WORD],
  }),
  makeQuestion({
    id: 'ph1-wana-3',
    topic_id: '553cd80c-ec1e-5e8c-afb4-fdb1be76155e',
    question_text: 'Select the related word: Lion : Pride :: Wolf : ?',
    options: ['Herd', 'Pack', 'Swarm', 'Flock'],
    correctIndex: 1,
    explanation: 'A group of lions is called a Pride; a group of wolves is called a Pack.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_WORD],
  }),
  makeQuestion({
    id: 'ph1-wana-4',
    topic_id: '553cd80c-ec1e-5e8c-afb4-fdb1be76155e',
    question_text: 'Select the related word: Horse : Colt :: Deer : ?',
    options: ['Calf', 'Fawn', 'Cub', 'Foal'],
    correctIndex: 1,
    explanation: 'A young horse is a Colt; a young deer is a Fawn.',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_WORD],
  }),
  makeQuestion({
    id: 'ph1-wana-pyq-1',
    topic_id: '553cd80c-ec1e-5e8c-afb4-fdb1be76155e',
    question_text: 'Court : Justice :: School : ?',
    options: ['Teacher', 'Student', 'Education', 'Building'],
    correctIndex: 2,
    explanation: 'A Court is an institution that provides Justice; a School provides Education.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_WORD, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph1-wana-pyq-2',
    topic_id: '553cd80c-ec1e-5e8c-afb4-fdb1be76155e',
    question_text: 'Scurvy : Vitamin C :: Rickets : ?',
    options: ['Vitamin A', 'Vitamin B12', 'Vitamin D', 'Vitamin K'],
    correctIndex: 2,
    explanation: 'Scurvy is caused by Vitamin C deficiency; Rickets is caused by Vitamin D deficiency.',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_WORD, TAG_PYQ],
    source: 'RRB NTPC 2021',
  }),

  // Number Analogy (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph1-nana-1',
    topic_id: '59b77a65-6302-5b0d-9c97-c89dcce49fdc',
    question_text: 'Select the related number: 9 : 720 :: 11 : ?',
    options: ['1320', '1331', '1210', '1342'],
    correctIndex: 0,
    explanation: 'Rule: n : n^3 - n. 9^3 - 9 = 729 - 9 = 720. So 11^3 - 11 = 1331 - 11 = 1320.',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_NUM],
  }),
  makeQuestion({
    id: 'ph1-nana-2',
    topic_id: '59b77a65-6302-5b0d-9c97-c89dcce49fdc',
    question_text: 'Select the related number: 14 : 210 :: 16 : ?',
    options: ['256', '272', '240', '288'],
    correctIndex: 1,
    explanation: 'Rule: n : n(n + 1). 14 × 15 = 210. Similarly, 16 × 17 = 272.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_NUM],
  }),
  makeQuestion({
    id: 'ph1-nana-3',
    topic_id: '59b77a65-6302-5b0d-9c97-c89dcce49fdc',
    question_text: 'Select the related number: 23 : 29 :: 41 : ?',
    options: ['43', '45', '47', '49'],
    correctIndex: 0,
    explanation: '29 is the next prime number after 23. The next prime number after 41 is 43.',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_NUM],
  }),
  makeQuestion({
    id: 'ph1-nana-4',
    topic_id: '59b77a65-6302-5b0d-9c97-c89dcce49fdc',
    question_text: 'Select the related number: 35 : 34 :: 64 : ?',
    options: ['48', '52', '56', '60'],
    correctIndex: 1,
    explanation: 'Rule: sum of squares of digits. 3^2 + 5^2 = 9 + 25 = 34. Therefore 6^2 + 4^2 = 36 + 16 = 52.',
    difficulty: 'hard',
    tags: [TAG_ANALOGY, TAG_NUM],
  }),
  makeQuestion({
    id: 'ph1-nana-pyq-1',
    topic_id: '59b77a65-6302-5b0d-9c97-c89dcce49fdc',
    question_text: '7 : 56 :: 9 : ?',
    options: ['63', '81', '90', '99'],
    correctIndex: 2,
    explanation: 'Rule: n : n(n + 1). 7 × 8 = 56. Therefore 9 × 10 = 90.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_NUM, TAG_PYQ],
    source: 'SSC CHSL 2023',
  }),
  makeQuestion({
    id: 'ph1-nana-pyq-2',
    topic_id: '59b77a65-6302-5b0d-9c97-c89dcce49fdc',
    question_text: '12 : 149 :: 15 : ?',
    options: ['225', '230', '220', '235'],
    correctIndex: 1,
    explanation: 'Rule: n : n^2 + 5. 12^2 + 5 = 144 + 5 = 149. Therefore 15^2 + 5 = 225 + 5 = 230.',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_NUM, TAG_PYQ],
    source: 'TCS NQT 2024',
  }),

  // Alphabet Analogy (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph1-aana-1',
    topic_id: '2a7da100-9c74-5fff-9de9-c7b23632768d',
    question_text: 'BDF : EGI :: MOQ : ?',
    options: ['PRT', 'PSU', 'QRT', 'PRU'],
    correctIndex: 0,
    explanation: 'Each letter shifts forward by +3: B(+3)=E, D(+3)=G, F(+3)=I. Applying +3 to MOQ: M->P, O->R, Q->T => PRT.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_ALPHA],
  }),
  makeQuestion({
    id: 'ph1-aana-2',
    topic_id: '2a7da100-9c74-5fff-9de9-c7b23632768d',
    question_text: 'AZBY : CXDW :: EVFU : ?',
    options: ['GTHS', 'HSGT', 'GTHU', 'IRJQ'],
    correctIndex: 0,
    explanation: 'Consecutive opposite pairs: AZ, BY -> CX, DW -> EV, FU -> GT, HS => GTHS.',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_ALPHA],
  }),
  makeQuestion({
    id: 'ph1-aana-3',
    topic_id: '2a7da100-9c74-5fff-9de9-c7b23632768d',
    question_text: 'CAT : ECV :: DOG : ?',
    options: ['FQI', 'EQI', 'FRJ', 'FPI'],
    correctIndex: 0,
    explanation: 'Shift each letter by +2: C->E, A->C, T->V. Applying +2 to DOG: D->F, O->Q, G->I => FQI.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_ALPHA],
  }),
  makeQuestion({
    id: 'ph1-aana-4',
    topic_id: '2a7da100-9c74-5fff-9de9-c7b23632768d',
    question_text: 'MIND : NJOE :: PLAN : ?',
    options: ['QMBO', 'QMCP', 'RNBO', 'PLBO'],
    correctIndex: 0,
    explanation: 'Each letter advances by +1: M->N, I->J, N->O, D->E. For PLAN: P->Q, L->M, A->B, N->O => QMBO.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_ALPHA],
  }),
  makeQuestion({
    id: 'ph1-aana-pyq-1',
    topic_id: '2a7da100-9c74-5fff-9de9-c7b23632768d',
    question_text: 'KML : NPO :: CED : ?',
    options: ['FHG', 'FGH', 'GFH', 'EGF'],
    correctIndex: 0,
    explanation: 'Each letter shifts +3: K(11)->N(14), M(13)->P(16), L(12)->O(15). Applying +3 to CED: C(3)->F(6), E(5)->H(8), D(4)->G(7) => FHG.',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_ALPHA, TAG_PYQ],
    source: 'SSC CGL 2023',
  }),
  makeQuestion({
    id: 'ph1-aana-pyq-2',
    topic_id: '2a7da100-9c74-5fff-9de9-c7b23632768d',
    question_text: 'ROAD : URDG :: SWAN : ?',
    options: ['VZDQ', 'VZDP', 'UYDQ', 'UZDP'],
    correctIndex: 0,
    explanation: 'Each letter shifts +3: R->U, O->R, A->D, D->G. Applying +3 to SWAN: S->V, W->Z, A->D, N->Q => VZDQ.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_ALPHA, TAG_PYQ],
    source: 'IBPS Clerk 2022',
  }),

  // Semantic Analogy (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph1-sana-1',
    topic_id: '2a3c4bd0-8342-5c2a-83ba-b67782efbc4a',
    question_text: 'Candid : Frank :: Frugal : ?',
    options: ['Extravagant', 'Thrifty', 'Wealthy', 'Careless'],
    correctIndex: 1,
    explanation: 'Candid and Frank are synonyms. Frugal and Thrifty are synonyms.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_SEM],
  }),
  makeQuestion({
    id: 'ph1-sana-2',
    topic_id: '2a3c4bd0-8342-5c2a-83ba-b67782efbc4a',
    question_text: 'Stanza : Poem :: Act : ?',
    options: ['Stage', 'Play', 'Actor', 'Script'],
    correctIndex: 1,
    explanation: 'A Stanza is a structural division of a Poem; an Act is a structural division of a Play.',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_SEM],
  }),
  makeQuestion({
    id: 'ph1-sana-3',
    topic_id: '2a3c4bd0-8342-5c2a-83ba-b67782efbc4a',
    question_text: 'Ephemeral : Permanent :: Mitigate : ?',
    options: ['Alleviate', 'Aggravate', 'Calm', 'Reduce'],
    correctIndex: 1,
    explanation: 'Ephemeral and Permanent are antonyms. The antonym of Mitigate (reduce) is Aggravate (worsen).',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_SEM],
  }),
  makeQuestion({
    id: 'ph1-sana-4',
    topic_id: '2a3c4bd0-8342-5c2a-83ba-b67782efbc4a',
    question_text: 'Breeze : Cyclone :: Drizzle : ?',
    options: ['Cloud', 'Downpour', 'Mist', 'Drought'],
    correctIndex: 1,
    explanation: 'Intensity relationship: a Cyclone is an intense Breeze; a Downpour is an intense Drizzle.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_SEM],
  }),
  makeQuestion({
    id: 'ph1-sana-pyq-1',
    topic_id: '2a3c4bd0-8342-5c2a-83ba-b67782efbc4a',
    question_text: 'Optimist : Cheerful :: Pessimist : ?',
    options: ['Gloomy', 'Helpful', 'Petty', 'Mean'],
    correctIndex: 0,
    explanation: 'An Optimist is characteristically Cheerful; a Pessimist is characteristically Gloomy.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_SEM, TAG_PYQ],
    source: 'SSC MTS 2022',
  }),
  makeQuestion({
    id: 'ph1-sana-pyq-2',
    topic_id: '2a3c4bd0-8342-5c2a-83ba-b67782efbc4a',
    question_text: 'Opaque : Transparent :: Lucid : ?',
    options: ['Clear', 'Obscure', 'Bright', 'Simple'],
    correctIndex: 1,
    explanation: 'Opaque and Transparent are antonyms. Lucid means clear, and its antonym is Obscure.',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_SEM, TAG_PYQ],
    source: 'Infosys Placement 2023',
  }),

  // Functional Analogy (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph1-fana-1',
    topic_id: 'e1cdc72b-876d-5e04-90be-616c4c1b4ddf',
    question_text: 'Anemometer : Wind :: Hygrometer : ?',
    options: ['Pressure', 'Humidity', 'Earthquake', 'Altitude'],
    correctIndex: 1,
    explanation: 'An Anemometer measures Wind speed; a Hygrometer measures Humidity.',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_FUNC],
  }),
  makeQuestion({
    id: 'ph1-fana-2',
    topic_id: 'e1cdc72b-876d-5e04-90be-616c4c1b4ddf',
    question_text: 'Sculptor : Chisel :: Tailor : ?',
    options: ['Hammer', 'Needle', 'Brush', 'Saw'],
    correctIndex: 1,
    explanation: 'A Sculptor works with a Chisel; a Tailor works with a Needle.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_FUNC],
  }),
  makeQuestion({
    id: 'ph1-fana-3',
    topic_id: 'e1cdc72b-876d-5e04-90be-616c4c1b4ddf',
    question_text: 'Pulp : Paper :: Hemp : ?',
    options: ['Basket', 'Yarn', 'Rope', 'Cotton'],
    correctIndex: 2,
    explanation: 'Raw material to product: Paper is made from Pulp; Rope is made from Hemp.',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_FUNC],
  }),
  makeQuestion({
    id: 'ph1-fana-4',
    topic_id: 'e1cdc72b-876d-5e04-90be-616c4c1b4ddf',
    question_text: 'Oar : Row :: Rudder : ?',
    options: ['Anchor', 'Steer', 'Sail', 'Float'],
    correctIndex: 1,
    explanation: 'An Oar is used to Row a boat; a Rudder is used to Steer a boat.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_FUNC],
  }),
  makeQuestion({
    id: 'ph1-fana-pyq-1',
    topic_id: 'e1cdc72b-876d-5e04-90be-616c4c1b4ddf',
    question_text: 'Seismograph : Earthquake :: Thermometer : ?',
    options: ['Fever', 'Temperature', 'Mercury', 'Doctor'],
    correctIndex: 1,
    explanation: 'A Seismograph measures Earthquake intensity; a Thermometer measures Temperature.',
    difficulty: 'easy',
    tags: [TAG_ANALOGY, TAG_FUNC, TAG_PYQ],
    source: 'SSC CGL 2021',
  }),
  makeQuestion({
    id: 'ph1-fana-pyq-2',
    topic_id: 'e1cdc72b-876d-5e04-90be-616c4c1b4ddf',
    question_text: 'Chef : Kitchen :: Astronomer : ?',
    options: ['Telescope', 'Observatory', 'Laboratory', 'Planet'],
    correctIndex: 1,
    explanation: 'Worker to workplace: a Chef works in a Kitchen; an Astronomer works in an Observatory.',
    difficulty: 'medium',
    tags: [TAG_ANALOGY, TAG_FUNC, TAG_PYQ],
    source: 'Accenture Assessment 2023',
  }),
];

const lms = JSON.parse(fs.readFileSync(LMS_PATH, 'utf8'));
const existingLessonIds = new Set((lms.lessons || []).map((l) => l.id));
let addedLessons = 0;
for (const lesson of ANALOGY_LESSONS) {
  if (!existingLessonIds.has(lesson.id)) {
    lms.lessons.push(lesson);
    addedLessons++;
  }
}
fs.writeFileSync(LMS_PATH, JSON.stringify(lms, null, 2) + '\n', 'utf8');

const qb = JSON.parse(fs.readFileSync(QB_PATH, 'utf8'));
const list = Array.isArray(qb) ? qb : qb.questions;
const existingQIds = new Set(list.map((q) => q.id));
let addedQuestions = 0;
for (const q of NEW_QUESTIONS) {
  if (!existingQIds.has(q.id)) {
    list.push(q);
    addedQuestions++;
  }
}
fs.writeFileSync(QB_PATH, JSON.stringify(qb, null, 2) + '\n', 'utf8');

console.log(`Phase 1 complete: added ${addedLessons} lessons and ${addedQuestions} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
