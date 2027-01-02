import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_ID = 'c45a62ce-a425-57b7-a447-a311751145e6';

const LESSON = {
  id: 'lesson-reasoning-series-completion',
  course_node_id: NODE_ID,
  title: 'Series Completion: Number, Letter & Alpha-Numeric Patterns',
  slug: 'series-completion',
  summary: 'Solve missing-term and wrong-term series rapidly using difference tables, growth-rate checks, and positional letter math.',
  duration_minutes: 16,
  display_order: 1,
  is_published: true,
  sections: [
    {
      id: 'sec-ser-1',
      title: 'Step-Difference & Double-Difference Method',
      content: 'When numbers grow gradually, subtract consecutive terms to form Level-1 differences. If Level-1 is not constant or obvious, take Level-2 differences (differences of differences) to reveal arithmetic or square progressions.',
    },
    {
      id: 'sec-ser-2',
      title: 'Multiplication, Squares & Alternating Series',
      content: 'If terms double or triple rapidly, look for ×k ± offset (e.g., ×2 + 1, ×3 - 2) or n^2 / n^3 ± n. If values rise and fall irregularly, split the series into two interleaved sub-series (odd positions vs even positions).',
    },
    {
      id: 'sec-ser-3',
      title: 'Alphabet & Continuous Letter Series',
      content: 'For letter groups (like BDF, GIK), track each position independently using A=1..Z=26. For continuous fill-in-the-blank strings (a_ba_b_), count total characters first and split into equal repeating blocks (blocks of 3, 4, or 5).',
    },
    {
      id: 'sec-ser-4',
      title: 'Wrong-Number Series Strategy',
      content: 'Always verify the pattern across at least 3 consecutive transitions before declaring a term wrong. An isolated wrong term causes two consecutive differences (before and after it) to look broken.',
    },
  ],
  methods: [
    {
      id: 'meth-ser-1',
      name: 'Growth-Ratio Triage',
      description: 'Compare last two terms: ratio ~1–1.5 means difference series; ratio >= 2 means multiplication/power series.',
    },
    {
      id: 'meth-ser-2',
      name: 'Block-Factor Split for Letter Strings',
      description: 'Divide a 12- or 16-character blank-letter string into 3×4 or 4×4 blocks to spot the repeating cycle.',
    },
  ],
  tricks: [
    {
      id: 'trick-ser-1',
      title: '0.5 Step Multiplier Clue',
      content: 'If a series dips slightly at the start (e.g., 12, 6, 6, 9, 18...), test ×0.5, ×1, ×1.5, ×2, ×2.5!',
    },
    {
      id: 'trick-ser-2',
      title: 'Prime Gap Check',
      content: 'Differences like +2, +3, +5, +7, +11, +13 are consecutive prime numbers.',
    },
  ],
  examples: [
    {
      id: 'ex-ser-1',
      problem: 'Find the missing term: 4, 9, 20, 43, 90, ?',
      solution: 'Pattern: ×2 + 1, ×2 + 2, ×2 + 3, ×2 + 4, ×2 + 5. 90 × 2 + 5 = 185.',
    },
    {
      id: 'ex-ser-2',
      problem: 'Find the wrong term: 5, 11, 23, 47, 96, 191',
      solution: 'Rule is ×2 + 1: 5->11->23->47->95->191. Thus 96 is wrong (should be 95).',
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

const TAG_SER = { id: 'tag-series', name: 'Series Completion', slug: 'series-completion' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  makeQuestion({
    id: 'ph3-ser-1',
    question_text: 'Find the next number in the series: 7, 10, 15, 22, 31, ?',
    options: ['40', '42', '44', '46'],
    correctIndex: 1,
    explanation: 'Differences are consecutive odd numbers: +3, +5, +7, +9, +11. 31 + 11 = 42.',
    difficulty: 'easy',
    tags: [TAG_SER],
  }),
  makeQuestion({
    id: 'ph3-ser-2',
    question_text: 'Find the missing number: 3, 7, 16, 35, 74, ?',
    options: ['150', '153', '148', '155'],
    correctIndex: 1,
    explanation: 'Pattern: ×2 + 1, ×2 + 2, ×2 + 3, ×2 + 4, ×2 + 5. 74 × 2 + 5 = 153.',
    difficulty: 'medium',
    tags: [TAG_SER],
  }),
  makeQuestion({
    id: 'ph3-ser-3',
    question_text: 'Find the next number: 12, 6, 6, 9, 18, ?',
    options: ['36', '45', '54', '27'],
    correctIndex: 1,
    explanation: 'Multipliers increase by 0.5: ×0.5, ×1, ×1.5, ×2, ×2.5. 18 × 2.5 = 45.',
    difficulty: 'medium',
    tags: [TAG_SER],
  }),
  makeQuestion({
    id: 'ph3-ser-4',
    question_text: 'Find the missing number: 2, 12, 30, 56, 90, ?',
    options: ['120', '132', '140', '156'],
    correctIndex: 1,
    explanation: 'Terms are 1×2, 3×4, 5×6, 7×8, 9×10. Next is 11×12 = 132.',
    difficulty: 'medium',
    tags: [TAG_SER],
  }),
  makeQuestion({
    id: 'ph3-ser-5',
    question_text: 'Find the missing number in the alternating series: 15, 21, 18, 24, 21, 27, ?',
    options: ['24', '30', '23', '25'],
    correctIndex: 0,
    explanation: 'Odd-positioned terms (15, 18, 21, ?) increase by +3. Next term is 21 + 3 = 24.',
    difficulty: 'easy',
    tags: [TAG_SER],
  }),
  makeQuestion({
    id: 'ph3-ser-6',
    question_text: 'Find the wrong number in the series: 4, 9, 19, 39, 78, 159',
    options: ['9', '19', '39', '78'],
    correctIndex: 3,
    explanation: 'Rule is ×2 + 1: 4->9->19->39->79->159. Thus 78 is wrong (should be 79).',
    difficulty: 'medium',
    tags: [TAG_SER],
  }),
  makeQuestion({
    id: 'ph3-ser-7',
    question_text: 'Find the next letter cluster: ACE, FHJ, KMO, PRT, ?',
    options: ['UWY', 'UWZ', 'VXZ', 'TWY'],
    correctIndex: 0,
    explanation: 'Each group shifts by +5 from the previous group: P+5=U, R+5=W, T+5=Y => UWY.',
    difficulty: 'easy',
    tags: [TAG_SER],
  }),
  makeQuestion({
    id: 'ph3-ser-8',
    question_text: 'Find the next term: B2E, D5H, F12K, H27N, ?',
    options: ['J58Q', 'J56Q', 'I58P', 'J54R'],
    correctIndex: 0,
    explanation: 'First letters +2 (B,D,F,H,J); last letters +3 (E,H,K,N,Q); numbers: 2×2+1=5, 5×2+2=12, 12×2+3=27, 27×2+4=58. Answer: J58Q.',
    difficulty: 'hard',
    tags: [TAG_SER],
  }),
  makeQuestion({
    id: 'ph3-ser-9',
    question_text: 'Complete the repeating letter series: _bc_ca_ab_bc',
    options: ['abca', 'acba', 'bcaa', 'abbc'],
    correctIndex: 0,
    explanation: 'Split into 4 cyclic blocks of 3: [a]bc | [b]ca | [c]ab | [a]bc. Missing letters: abca.',
    difficulty: 'medium',
    tags: [TAG_SER],
  }),
  makeQuestion({
    id: 'ph3-ser-10',
    question_text: 'Find the missing number: 1, 8, 27, 64, 125, ?',
    options: ['196', '216', '225', '256'],
    correctIndex: 1,
    explanation: 'Cubes of natural numbers: 1^3, 2^3, 3^3, 4^3, 5^3, 6^3 = 216.',
    difficulty: 'easy',
    tags: [TAG_SER],
  }),
  makeQuestion({
    id: 'ph3-ser-11',
    question_text: 'Find the next number: 5, 6, 10, 19, 35, ?',
    options: ['55', '60', '64', '71'],
    correctIndex: 1,
    explanation: 'Differences are squares: +1^2 (+1), +2^2 (+4), +3^2 (+9), +4^2 (+16), +5^2 (+25). 35 + 25 = 60.',
    difficulty: 'medium',
    tags: [TAG_SER],
  }),
  makeQuestion({
    id: 'ph3-ser-12',
    question_text: 'Find the next letter cluster: Z, W, S, N, H, ?',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 0,
    explanation: 'Backward steps: Z(26)-3=W(23)-4=S(19)-5=N(14)-6=H(8)-7=A(1).',
    difficulty: 'medium',
    tags: [TAG_SER],
  }),
  // 6 Exam-Tagged PYQs
  makeQuestion({
    id: 'ph3-ser-pyq-1',
    question_text: 'Find the missing number: 11, 13, 17, 19, 23, 29, ?',
    options: ['31', '33', '35', '37'],
    correctIndex: 0,
    explanation: 'Consecutive prime numbers starting from 11. The next prime after 29 is 31.',
    difficulty: 'easy',
    tags: [TAG_SER, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph3-ser-pyq-2',
    question_text: 'Find the missing number: 2, 5, 11, 23, 47, ?',
    options: ['94', '95', '96', '97'],
    correctIndex: 1,
    explanation: 'Each term is previous × 2 + 1: 47 × 2 + 1 = 95.',
    difficulty: 'easy',
    tags: [TAG_SER, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),
  makeQuestion({
    id: 'ph3-ser-pyq-3',
    question_text: 'Find the wrong number: 10, 14, 28, 32, 64, 68, 132',
    options: ['28', '32', '68', '132'],
    correctIndex: 3,
    explanation: 'Alternating +4 and ×2: 10+4=14, 14×2=28, 28+4=32, 32×2=64, 64+4=68, 68×2=136 (not 132).',
    difficulty: 'medium',
    tags: [TAG_SER, TAG_PYQ],
    source: 'IBPS PO 2022',
  }),
  makeQuestion({
    id: 'ph3-ser-pyq-4',
    question_text: 'Find the next letter cluster: AZ, CX, FU, JQ, ?',
    options: ['OL', 'OM', 'PK', 'NM'],
    correctIndex: 0,
    explanation: 'First letters: A(+2)=C(+3)=F(+4)=J(+5)=O. Second letters are their opposites (sum 27): O(15) -> L(12). Answer: OL.',
    difficulty: 'medium',
    tags: [TAG_SER, TAG_PYQ],
    source: 'SSC CHSL 2023',
  }),
  makeQuestion({
    id: 'ph3-ser-pyq-5',
    question_text: 'Find the missing number: 6, 24, 60, 120, 210, ?',
    options: ['336', '343', '330', '350'],
    correctIndex: 0,
    explanation: 'Rule: n^3 - n for n = 2, 3, 4, 5, 6. Next for n=7: 7^3 - 7 = 343 - 7 = 336.',
    difficulty: 'medium',
    tags: [TAG_SER, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),
  makeQuestion({
    id: 'ph3-ser-pyq-6',
    question_text: 'Find the missing term: 3, 15, 35, 63, 99, ?',
    options: ['143', '145', '121', '144'],
    correctIndex: 0,
    explanation: 'Rule: n^2 - 1 for even n (2^2-1, 4^2-1, 6^2-1, 8^2-1, 10^2-1). Next: 12^2 - 1 = 143.',
    difficulty: 'medium',
    tags: [TAG_SER, TAG_PYQ],
    source: 'Accenture Assessment 2023',
  }),
];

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

console.log(`Phase 3 complete: added 1 lesson and ${added} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
