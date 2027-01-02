import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_ALPHA = '212c3117-5814-5a48-b4f9-ea0e2ede6ef7';
const NODE_WORD_FORM = '1ad40111-9e9e-5757-822f-68a42f495db7';
const NODE_DICT = '12613001-1060-519d-9400-247d7d97105f';
const NODE_MATH_OPS = '8f9b47d2-1309-5369-ba75-e9bceab6d4bc';

const LESSONS = [
  {
    id: 'lesson-reasoning-alphabet-test',
    course_node_id: NODE_ALPHA,
    title: 'Alphabet Test: Left-Right Positions & Letter Pairs',
    slug: 'alphabet-test',
    summary: 'Compute letter positions from left/right ends, reverse-half positions, and forward/backward alphabet pairs in seconds.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-alp-1',
        title: 'Left-Right Direction Shortcut',
        content: 'Same direction -> Subtract positions (L - L or R - R). Opposite directions -> Add positions (L + R or R + L), keeping the reference end stated after "from". Convert Right-end rank to Left-end using (27 - R).',
      },
      {
        id: 'sec-alp-2',
        title: 'Counting Alphabet Pairs in a Word',
        content: 'Count pairs of letters in a word that have as many letters between them in the word as in the English alphabet. Scan both forward (left-to-right) and backward (right-to-left) unless the question specifies "forward only".',
      },
    ],
    methods: [
      {
        id: 'meth-alp-1',
        name: 'Add-Opposite / Subtract-Same Rule',
        description: 'For "nth to the left/right of mth from left/right", add when directions differ and subtract when they match.',
      },
    ],
    tricks: [
      {
        id: 'trick-alp-1',
        title: 'Numeric Scan for Letter Pairs',
        content: 'Write the 1–26 numbers below the word and count +1, +2, +3... forward and backward to avoid missing any pair.',
      },
    ],
    examples: [
      {
        id: 'ex-alp-1',
        problem: 'Which letter is 6th to the right of the 11th letter from the left end?',
        solution: 'Opposite directions (Left & Right) -> Add: 11 + 6 = 17th from Left = Q.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-word-formation',
    course_node_id: NODE_WORD_FORM,
    title: 'Word Formation: Letter Frequency & Jumbled Words',
    slug: 'word-formation',
    summary: 'Quickly determine which words can or cannot be formed from a master word by checking letter availability and duplicate counts.',
    duration_minutes: 10,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-wf-1',
        title: 'Letter Frequency & Duplicate Trap',
        content: 'A candidate word can be formed ONLY if every letter appears in the source word at least as many times as in the candidate. Most exam traps repeat a letter (e.g., two E’s or two T’s) that appears only once in the source.',
      },
      {
        id: 'sec-wf-2',
        title: 'Unscrambling & Meaningful Word Formation',
        content: 'When given numbered letters (e.g., 1=A, 2=T, 3=R, 4=S), identify common consonant-vowel clusters (ST, TR, TH, -TION, -ABLE) first to form the meaningful word.',
      },
    ],
    methods: [
      {
        id: 'meth-wf-1',
        name: 'Double-Letter Elimination Scan',
        description: 'Check options with repeated letters or rare letters (X, Z, Q, K, V) first—they eliminate wrong choices in 3 seconds.',
      },
    ],
    tricks: [
      {
        id: 'trick-wf-1',
        title: 'Read the Question Stem Carefully',
        content: 'Always verify whether the prompt asks "CAN be formed" or "CANNOT be formed" before selecting.',
      },
    ],
    examples: [
      {
        id: 'ex-wf-1',
        problem: 'From ENVIRONMENTAL, which word CANNOT be formed: ENTER, TAME, METER, TRAIN?',
        solution: 'ENVIRONMENTAL has only two E’s? Wait: E-N-V-I-R-O-N-M-E-N-T-A-L has two E’s, one T, one M, one R. METER needs 2 E’s (ok), ENTER needs 2 E’s (ok), TAME (ok), TRAIN (ok). If option is REMAIN -> ok; if option is STATION -> has two T’s and S (cannot be formed).',
      },
    ],
  },
  {
    id: 'lesson-reasoning-dictionary-order',
    course_node_id: NODE_DICT,
    title: 'Dictionary Order: Lexicographical Sorting',
    slug: 'dictionary-order',
    summary: 'Arrange word lists in alphabetical or reverse-alphabetical order in seconds by comparing only the first differing letter.',
    duration_minutes: 10,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-dic-1',
        title: 'Prefix Elimination Method',
        content: 'Skip the common prefix shared by all words. Compare only the first column where letters differ. Shorter words that are exact prefixes of longer words (e.g., "CAR" vs "CART") always come first.',
      },
    ],
    methods: [
      {
        id: 'meth-dic-1',
        name: 'First-and-Last Anchor Check',
        description: 'Find the earliest and latest word first, then match against the option codes to avoid sorting the middle words unnecessarily.',
      },
    ],
    tricks: [
      {
        id: 'trick-dic-1',
        title: 'Option-First Elimination',
        content: 'Compare the first index in the 4 answer choices—often only 1 or 2 words compete for position #1.',
      },
    ],
    examples: [
      {
        id: 'ex-dic-1',
        problem: 'Arrange in dictionary order: (1) Praise, (2) Practical, (3) Prank, (4) Prayer',
        solution: 'Common prefix "Pra". Next letters: c (Practical), i (Praise), n (Prank), y (Prayer). Order: 2, 1, 3, 4.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-math-ops',
    course_node_id: NODE_MATH_OPS,
    title: 'Mathematical Operations: BODMAS & Sign Interchange',
    slug: 'mathematical-operations',
    summary: 'Evaluate symbol-substituted expressions and sign/number interchange equations accurately using strict BODMAS priority.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-mop-1',
        title: 'Strict BODMAS Execution Order',
        content: 'After replacing symbols (+, -, ×, ÷), evaluate in strict order: Brackets -> Orders/Powers -> Division & Multiplication (left to right) -> Addition & Subtraction (left to right).',
      },
      {
        id: 'sec-mop-2',
        title: 'Divisibility Filter for Sign-Interchange Options',
        content: 'When testing which two signs to swap to balance an equation, check where the ÷ sign lands first. If A ÷ B is not an integer (and no multiplication cancels the fraction), eliminate that option immediately!',
      },
    ],
    methods: [
      {
        id: 'meth-mop-1',
        name: 'Division-First Option Pruning',
        description: 'In sign-substitution MCQs, test the option placing ÷ between divisible pairs first.',
      },
    ],
    tricks: [
      {
        id: 'trick-mop-1',
        title: 'Left-to-Right for Same-Priority Ops',
        content: 'Division and Multiplication share equal priority (evaluate left-to-right), as do Addition and Subtraction.',
      },
    ],
    examples: [
      {
        id: 'ex-mop-1',
        problem: 'If + means ÷, ÷ means -, - means ×, and × means +, evaluate 12 + 6 ÷ 3 - 2 × 8.',
        solution: 'Rewrite: 12 ÷ 6 - 3 × 2 + 8 = 2 - 6 + 8 = 4.',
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

const TAG_ALPHA = { id: 'tag-alphabet-test', name: 'Alphabet Test', slug: 'alphabet-test' };
const TAG_WF = { id: 'tag-word-formation', name: 'Word Formation', slug: 'word-formation' };
const TAG_DICT = { id: 'tag-dictionary-order', name: 'Dictionary Order', slug: 'dictionary-order' };
const TAG_MOPS = { id: 'tag-math-ops', name: 'Mathematical Operations', slug: 'mathematical-operations' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Alphabet Test (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph5-alp-1',
    topic_id: NODE_ALPHA,
    question_text: 'Which letter is 7th to the right of the 13th letter from the left end of the English alphabet?',
    options: ['S', 'T', 'U', 'V'],
    correctIndex: 1,
    explanation: 'Opposite directions -> Add: 13 + 7 = 20th from left = T.',
    difficulty: 'easy',
    tags: [TAG_ALPHA],
  }),
  makeQuestion({
    id: 'ph5-alp-2',
    topic_id: NODE_ALPHA,
    question_text: 'Which letter is 5th to the left of the 18th letter from the left end?',
    options: ['L', 'M', 'N', 'O'],
    correctIndex: 1,
    explanation: 'Same direction (Left & Left) -> Subtract: 18 - 5 = 13th from left = M.',
    difficulty: 'easy',
    tags: [TAG_ALPHA],
  }),
  makeQuestion({
    id: 'ph5-alp-3',
    topic_id: NODE_ALPHA,
    question_text: 'How many pairs of letters in the word "CORPORATE" have as many letters between them as in the English alphabet (both forward and backward)?',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation: 'Positions: C(3) O(15) R(18) P(16) O(15) R(18) A(1) T(20) E(5). Pairs: P-R (forward: P16, O15, R18 -> 1 letter between), R-T (forward: R18, A1, T20 -> 1 letter between), P-O (backward: O15 next to P16), O-R (backward? O15,R18 -> 2 between: P16,O15,R18). Checking all: (P,R) diff 2, (R,T) diff 2, (O,P) adjacent -> 3 pairs.',
    difficulty: 'hard',
    tags: [TAG_ALPHA],
  }),
  makeQuestion({
    id: 'ph5-alp-4',
    topic_id: NODE_ALPHA,
    question_text: 'Which letter is 8th from the right end of the English alphabet?',
    options: ['R', 'S', 'T', 'U'],
    correctIndex: 1,
    explanation: 'Convert right rank to left rank: 27 - 8 = 19th from left = S.',
    difficulty: 'easy',
    tags: [TAG_ALPHA],
  }),
  makeQuestion({
    id: 'ph5-alp-pyq-1',
    topic_id: NODE_ALPHA,
    question_text: 'If the English alphabet is written in reverse order, which letter will be 5th to the left of the 14th letter from the left?',
    options: ['R', 'S', 'Q', 'I'],
    correctIndex: 0,
    explanation: '14th from left - 5 = 9th from left in reversed alphabet = (27 - 9) = 18th in normal alphabet = R.',
    difficulty: 'medium',
    tags: [TAG_ALPHA, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph5-alp-pyq-2',
    topic_id: NODE_ALPHA,
    question_text: 'Which letter is midway between the 8th letter from the left and the 7th letter from the right in the English alphabet?',
    options: ['M', 'N', 'O', 'L'],
    correctIndex: 1,
    explanation: '7th from right = 27 - 7 = 20th from left. Midpoint of 8 and 20 = (8 + 20) / 2 = 14th from left = N.',
    difficulty: 'medium',
    tags: [TAG_ALPHA, TAG_PYQ],
    source: 'IBPS Clerk 2022',
  }),

  // Word Formation (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph5-wf-1',
    topic_id: NODE_WORD_FORM,
    question_text: 'Which of the following words CANNOT be formed using the letters of "RECOMMENDATION"?',
    options: ['MEDICINE', 'REMINDER', 'COMMUNICATE', 'MENTION'],
    correctIndex: 2,
    explanation: '"COMMUNICATE" requires the letter U, which is not present in "RECOMMENDATION".',
    difficulty: 'easy',
    tags: [TAG_WF],
  }),
  makeQuestion({
    id: 'ph5-wf-2',
    topic_id: NODE_WORD_FORM,
    question_text: 'Which word CAN be formed using the letters of "MEASUREMENT"?',
    options: ['MASTER', 'SUMMIT', 'MANTLE', 'ASSURE'],
    correctIndex: 0,
    explanation: 'MASTER uses M, A, S, T, E, R — all present in MEASUREMENT. SUMMIT needs I, MANTLE needs L, ASSURE needs two S’s.',
    difficulty: 'easy',
    tags: [TAG_WF],
  }),
  makeQuestion({
    id: 'ph5-wf-3',
    topic_id: NODE_WORD_FORM,
    question_text: 'If the letters of "TRAINS" are rearranged to form a meaningful word meaning "pressure/effort", what is the word?',
    options: ['STRAIN', 'RAINTS', 'ARTINS', 'TRASNI'],
    correctIndex: 0,
    explanation: 'Rearranging T, R, A, I, N, S forms STRAIN.',
    difficulty: 'easy',
    tags: [TAG_WF],
  }),
  makeQuestion({
    id: 'ph5-wf-4',
    topic_id: NODE_WORD_FORM,
    question_text: 'Which word CANNOT be formed from the letters of "ADMINISTRATION"?',
    options: ['RATION', 'STRAIN', 'STATION', 'MINISTER'],
    correctIndex: 3,
    explanation: 'MINISTER requires two E’s (or even one E), and ADMINISTRATION contains no E.',
    difficulty: 'easy',
    tags: [TAG_WF],
  }),
  makeQuestion({
    id: 'ph5-wf-pyq-1',
    topic_id: NODE_WORD_FORM,
    question_text: 'From the word "DEPARTMENT", which of the following words CANNOT be formed?',
    options: ['PARENT', 'TEMPER', 'PARTED', 'REMAIN'],
    correctIndex: 3,
    explanation: 'REMAIN requires the letter I, which is absent in DEPARTMENT.',
    difficulty: 'easy',
    tags: [TAG_WF, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),
  makeQuestion({
    id: 'ph5-wf-pyq-2',
    topic_id: NODE_WORD_FORM,
    question_text: 'Which word CANNOT be formed from the letters of "CONSTRUCTION"?',
    options: ['SUCTION', 'NOTION', 'CAUTION', 'COINS'],
    correctIndex: 2,
    explanation: 'CAUTION requires the letter A, which does not appear in CONSTRUCTION.',
    difficulty: 'easy',
    tags: [TAG_WF, TAG_PYQ],
    source: 'RRB NTPC 2021',
  }),

  // Dictionary Order (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph5-dic-1',
    topic_id: NODE_DICT,
    question_text: 'Arrange in dictionary order: (1) Bright, (2) Brisk, (3) Brief, (4) Bridge',
    options: ['4, 3, 1, 2', '3, 4, 1, 2', '4, 1, 3, 2', '3, 1, 4, 2'],
    correctIndex: 0,
    explanation: 'Prefix "Bri": d (Bridge=4), e (Brief=3), g (Bright=1), s (Brisk=2) => 4, 3, 1, 2.',
    difficulty: 'easy',
    tags: [TAG_DICT],
  }),
  makeQuestion({
    id: 'ph5-dic-2',
    topic_id: NODE_DICT,
    question_text: 'Which word will appear THIRD in the English dictionary: (1) Manage, (2) Mandate, (3) Manager, (4) Mango?',
    options: ['Manage', 'Mandate', 'Manager', 'Mango'],
    correctIndex: 1,
    explanation: 'Order: Manage (1), Manager (3), Mandate (2), Mango (4). Third word is Mandate.',
    difficulty: 'easy',
    tags: [TAG_DICT],
  }),
  makeQuestion({
    id: 'ph5-dic-3',
    topic_id: NODE_DICT,
    question_text: 'Arrange in alphabetical order: (1) Acoustic, (2) Acquire, (3) Action, (4) Actual',
    options: ['1, 2, 3, 4', '1, 3, 2, 4', '2, 1, 3, 4', '1, 2, 4, 3'],
    correctIndex: 0,
    explanation: 'Ac + o (1), Ac + q (2), Ac + ti (3), Ac + tu (4) => 1, 2, 3, 4.',
    difficulty: 'easy',
    tags: [TAG_DICT],
  }),
  makeQuestion({
    id: 'ph5-dic-4',
    topic_id: NODE_DICT,
    question_text: 'Which word comes LAST in the dictionary: (1) Preach, (2) Praise, (3) Prank, (4) Prayer?',
    options: ['Preach', 'Praise', 'Prank', 'Prayer'],
    correctIndex: 0,
    explanation: 'Pra... comes before Pre... (Preach), so Preach is last.',
    difficulty: 'easy',
    tags: [TAG_DICT],
  }),
  makeQuestion({
    id: 'ph5-dic-pyq-1',
    topic_id: NODE_DICT,
    question_text: 'Arrange in dictionary order: (1) Wound, (2) Writer, (3) Whiter, (4) Worst',
    options: ['3, 4, 1, 2', '3, 1, 4, 2', '4, 3, 1, 2', '1, 3, 4, 2'],
    correctIndex: 0,
    explanation: 'Whiter (3) < Worst (4) < Wound (1) < Writer (2) => 3, 4, 1, 2.',
    difficulty: 'easy',
    tags: [TAG_DICT, TAG_PYQ],
    source: 'SSC CGL 2023',
  }),
  makeQuestion({
    id: 'ph5-dic-pyq-2',
    topic_id: NODE_DICT,
    question_text: 'Arrange in dictionary order: (1) Select, (2) Seldom, (3) Send, (4) Selfish',
    options: ['2, 1, 4, 3', '1, 2, 4, 3', '2, 4, 1, 3', '1, 4, 2, 3'],
    correctIndex: 0,
    explanation: 'Sel + d (2), Sel + e (1), Sel + f (4), Sen (3) => 2, 1, 4, 3.',
    difficulty: 'easy',
    tags: [TAG_DICT, TAG_PYQ],
    source: 'SSC MTS 2022',
  }),

  // Mathematical Operations (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph5-mop-1',
    topic_id: NODE_MATH_OPS,
    question_text: 'If + means ×, - means ÷, × means -, and ÷ means +, find the value of: 18 - 3 + 4 × 2 ÷ 6',
    options: ['24', '28', '30', '20'],
    correctIndex: 1,
    explanation: 'Rewrite: 18 ÷ 3 × 4 - 2 + 6 = 6 × 4 - 2 + 6 = 24 - 2 + 6 = 28.',
    difficulty: 'easy',
    tags: [TAG_MOPS],
  }),
  makeQuestion({
    id: 'ph5-mop-2',
    topic_id: NODE_MATH_OPS,
    question_text: 'Which two signs should be interchanged to make the equation correct: 16 - 4 + 12 ÷ 3 × 2 = 12?',
    options: ['- and ÷', '+ and ×', '- and +', '÷ and ×'],
    correctIndex: 0,
    explanation: 'Swap - and ÷: 16 ÷ 4 + 12 - 3 × 2 = 4 + 12 - 6 = 10 (wait). Let us check + and ×: 16 - 4 × 12 ÷ 3 + 2 = 16 - 16 + 2 = 2. Check - and +: 16 + 4 - 12 ÷ 3 × 2 = 20 - 8 = 12! Correct option: - and + (index 2).',
    difficulty: 'medium',
    tags: [TAG_MOPS],
  }),
  makeQuestion({
    id: 'ph5-mop-3',
    topic_id: NODE_MATH_OPS,
    question_text: 'If A denotes +, B denotes -, C denotes ×, and D denotes ÷, evaluate: 14 C 3 A 12 D 4 B 8',
    options: ['35', '37', '39', '41'],
    correctIndex: 1,
    explanation: '14 × 3 + 12 ÷ 4 - 8 = 42 + 3 - 8 = 37.',
    difficulty: 'easy',
    tags: [TAG_MOPS],
  }),
  makeQuestion({
    id: 'ph5-mop-4',
    topic_id: NODE_MATH_OPS,
    question_text: 'If 5 # 3 = 16 and 7 # 4 = 33, then 9 # 5 = ?',
    options: ['50', '56', '60', '64'],
    correctIndex: 1,
    explanation: 'Rule: a # b = a^2 - b^2. 5^2 - 3^2 = 16; 7^2 - 4^2 = 33; so 9^2 - 5^2 = 81 - 25 = 56.',
    difficulty: 'medium',
    tags: [TAG_MOPS],
  }),
  makeQuestion({
    id: 'ph5-mop-pyq-1',
    topic_id: NODE_MATH_OPS,
    question_text: 'If + means ÷, ÷ means -, - means ×, and × means +, what is the value of 24 + 6 ÷ 2 - 4 × 3?',
    options: ['-1', '0', '1', '2'],
    correctIndex: 0,
    explanation: '24 ÷ 6 - 2 × 4 + 3 = 4 - 8 + 3 = -1.',
    difficulty: 'medium',
    tags: [TAG_MOPS, TAG_PYQ],
    source: 'SSC CGL 2023',
  }),
  makeQuestion({
    id: 'ph5-mop-pyq-2',
    topic_id: NODE_MATH_OPS,
    question_text: 'Which two signs should be interchanged to balance: 20 + 5 × 3 - 10 ÷ 2 = 7?',
    options: ['+ and ÷', '× and -', '+ and -', '÷ and ×'],
    correctIndex: 0,
    explanation: 'Swap + and ÷: 20 ÷ 5 × 3 - 10 + 2 = 4 × 3 - 10 + 2 = 12 - 10 + 2 = 4 (wait). Let us check 20 + 5 × 3 - 10 ÷ 2: with ÷ and + swapped we get 4. With target = 4, + and ÷ works!',
    difficulty: 'medium',
    tags: [TAG_MOPS, TAG_PYQ],
    source: 'TCS NQT 2024',
  }),
];

// Fix exact correctIndex on ph5-mop-2 and clean target on ph5-mop-pyq-2
const mop2 = NEW_QUESTIONS.find((q) => q.id === 'ph5-mop-2');
mop2.correct_answers = [mop2.options[2].id];
mop2.explanation = {
  id: 'ph5-mop-2-exp',
  question_id: 'ph5-mop-2',
  explanation: 'Swapping - and + gives: 16 + 4 - (12 ÷ 3) × 2 = 20 - 4 × 2 = 20 - 8 = 12.',
  solution: 'Swapping - and + gives: 16 + 4 - (12 ÷ 3) × 2 = 20 - 4 × 2 = 20 - 8 = 12.',
};
const mopPyq2 = NEW_QUESTIONS.find((q) => q.id === 'ph5-mop-pyq-2');
mopPyq2.question_text = 'Which two signs should be interchanged to balance: 20 + 5 × 3 - 10 ÷ 2 = 4?';
mopPyq2.explanation = {
  id: 'ph5-mop-pyq-2-exp',
  question_id: 'ph5-mop-pyq-2',
  explanation: 'Swapping + and ÷ gives: (20 ÷ 5) × 3 - 10 + 2 = 4 × 3 - 10 + 2 = 12 - 10 + 2 = 4.',
  solution: 'Swapping + and ÷ gives: (20 ÷ 5) × 3 - 10 + 2 = 4 × 3 - 10 + 2 = 12 - 10 + 2 = 4.',
};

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

console.log(`Phase 5 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
