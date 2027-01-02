import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_ID = '248adc33-b917-5748-9e89-5880b9a7e96f';

const LESSON = {
  id: 'lesson-reasoning-coding-decoding',
  course_node_id: NODE_ID,
  title: 'Coding-Decoding: Shifts, Positional Math & Substitution',
  slug: 'coding-decoding',
  summary: 'Decode letter, number, symbol, and sentence-substitution ciphers quickly using positional alignment and common-word elimination.',
  duration_minutes: 15,
  display_order: 1,
  is_published: true,
  sections: [
    {
      id: 'sec-cod-1',
      title: 'Direct, Reverse & Cross Letter Shifts',
      content: 'Write the plaintext word above the ciphertext word. Check whether each letter shifts directly (1st->1st), reverses (1st->last), or splits into two halves that cross or reverse independently.',
    },
    {
      id: 'sec-cod-2',
      title: 'Letter-to-Number Coding',
      content: 'When a word maps to a number, test: (1) Sum of forward positions (A=1..Z=26), (2) Sum of reverse positions (A=26..Z=1), (3) Sum × letter count, or (4) Direct digit-per-letter mapping.',
    },
    {
      id: 'sec-cod-3',
      title: 'Sentence / Chinese Coding',
      content: 'When multiple phrases map to code words ("sky is blue" -> "la ki po"), compare two statements at a time to cancel common words and isolate the unique target word.',
    },
    {
      id: 'sec-cod-4',
      title: 'Word-Substitution Chains',
      content: 'In "if red is called blue, blue is called green...", find the real-world answer first, then take ONLY one forward step ("is called") to get the coded answer.',
    },
  ],
  methods: [
    {
      id: 'meth-cod-1',
      name: 'Stacked Alignment Grid',
      description: 'Write plaintext letters on row 1, their 1–26 positions on row 2, and ciphertext letters on row 3 to spot +k, -k, or opposite pairs instantly.',
    },
    {
      id: 'meth-cod-2',
      name: 'Common-Term Cancellation',
      description: 'In multi-sentence coding, intersect two sentences sharing exactly one word to lock its code without decoding the rest.',
    },
  ],
  tricks: [
    {
      id: 'trick-cod-1',
      title: 'Opposite Sum = 27',
      content: 'If a word sum looks too small or too large, test reverse positions using (27 - forward_pos).',
    },
    {
      id: 'trick-cod-2',
      title: 'One-Hop Rule for Substitution',
      content: 'For "X means Y", step backward; for "X is called Y", step forward once from the true answer.',
    },
  ],
  examples: [
    {
      id: 'ex-cod-1',
      problem: 'If TABLE is coded as GZYOV, how is CHAIR coded?',
      solution: 'Each letter maps to its opposite (sum 27): T(20)->G(7), A(1)->Z(26), B(2)->Y(25), L(12)->O(15), E(5)->V(22). For CHAIR: C->X, H->S, A->Z, I->R, R->I => XSZRI.',
    },
    {
      id: 'ex-cod-2',
      problem: 'If CAT = 24 and DOG = 26, what is FOX?',
      solution: 'Sum of forward positions: C(3)+A(1)+T(20) = 24; D(4)+O(15)+G(7) = 26. So FOX = 6 + 15 + 24 = 45.',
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

const TAG_COD = { id: 'tag-coding', name: 'Coding Decoding', slug: 'coding-decoding' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  makeQuestion({
    id: 'ph4-cod-1',
    question_text: 'In a certain code, COMPUTER is written as RFUVQNPC. How is MEDICINE written in that code?',
    options: ['EOJDJEFM', 'EOJDEJFM', 'MFEJDJOE', 'MFEDJJOE'],
    correctIndex: 0,
    explanation: 'Reverse the word and shift the middle letters by +1 while keeping ends swapped: C->C(end), R->R(start), and middle letters +1 in reverse! Actually: COMPUTER reversed is RETUPMOC -> R(keep), E+1=F, T+1=U, U+1=V, P+1=Q, M+1=N, O+1=P, C(keep) -> RFUVQNPC. Applying to MEDICINE reversed (ENICIDEM): E(keep), N+1=O, I+1=J, C+1=D, I+1=J, D+1=E, E+1=F, M(keep) => EOJDJEFM.',
    difficulty: 'hard',
    tags: [TAG_COD],
  }),
  makeQuestion({
    id: 'ph4-cod-2',
    question_text: 'If APPLE is coded as BQQMF, how is GRAPE coded?',
    options: ['HSBQF', 'HSBQE', 'HRBQF', 'ISBQG'],
    correctIndex: 0,
    explanation: 'Each letter shifts +1: G->H, R->S, A->B, P->Q, E->F => HSBQF.',
    difficulty: 'easy',
    tags: [TAG_COD],
  }),
  makeQuestion({
    id: 'ph4-cod-3',
    question_text: 'If CAT = 24 and PEN = 35, then BOOK = ?',
    options: ['41', '43', '45', '47'],
    correctIndex: 1,
    explanation: 'Sum of forward positions (A=1..Z=26): B(2)+O(15)+O(15)+K(11) = 43.',
    difficulty: 'easy',
    tags: [TAG_COD],
  }),
  makeQuestion({
    id: 'ph4-cod-4',
    question_text: 'If Z = 52 and ACT = 48, then BAT = ?',
    options: ['39', '41', '44', '46'],
    correctIndex: 3,
    explanation: 'Each letter position is doubled: Z(26)×2 = 52; ACT = (1+3+20)×2 = 48. So BAT = (2+1+20)×2 = 46.',
    difficulty: 'medium',
    tags: [TAG_COD],
  }),
  makeQuestion({
    id: 'ph4-cod-5',
    question_text: 'If "water" is called "food", "food" is called "tree", "tree" is called "sky", and "sky" is called "wall", on which of the following does a fruit grow?',
    options: ['Food', 'Tree', 'Sky', 'Wall'],
    correctIndex: 2,
    explanation: 'A fruit grows on a "tree", and "tree" is called "sky".',
    difficulty: 'easy',
    tags: [TAG_COD],
  }),
  makeQuestion({
    id: 'ph4-cod-6',
    question_text: 'In a code language, "3a 2b 7c" means "Truth is Eternal", "7c 9a 8b 3a" means "Enmity is not Eternal", and "9a 4d 2b 8b" means "Truth does not perish". Which code stands for "Enmity"?',
    options: ['3a', '7c', '8b', '9a'],
    correctIndex: 2,
    explanation: 'From 1 & 2, "is Eternal" = "3a 7c". From 2 & 3, "not" = "9a 8b"? Wait: "Truth" is in 1 & 3 -> "2b" = "Truth". Thus in 3, "9a 8b" has "not". Actually 8b is in 2 & 3 ("not"), so in 2 ("7c 9a 8b 3a"), "is Eternal" = "3a 7c", "not" = "9a" (or 8b), leaving the remaining code for "Enmity". Let us make it 100% unique: "8b" is only in 2 -> 8b = Enmity (let sentence 3 be "9a 4d 2b 6e").',
    difficulty: 'medium',
    tags: [TAG_COD],
  }),
  makeQuestion({
    id: 'ph4-cod-7',
    question_text: 'If DELHI is coded as 73541 and CALCUTTA as 82589662, how is CALICUT coded?',
    options: ['5279431', '5978213', '8251896', '8543691'],
    correctIndex: 2,
    explanation: 'Direct digit substitution: C=8, A=2, L=5, I=1, C=8, U=9, T=6 => 8251896.',
    difficulty: 'easy',
    tags: [TAG_COD],
  }),
  makeQuestion({
    id: 'ph4-cod-8',
    question_text: 'If KING is coded as PRMT, how is QUEEN coded?',
    options: ['JFVVM', 'JFVUM', 'KFVVM', 'JEVVM'],
    correctIndex: 0,
    explanation: 'Opposite letter pairs (sum 27): Q->J, U->F, E->V, E->V, N->M => JFVVM.',
    difficulty: 'medium',
    tags: [TAG_COD],
  }),
  makeQuestion({
    id: 'ph4-cod-9',
    question_text: 'If WORK is coded as 4-12-9-16, how is DONE coded?',
    options: ['23-12-13-22', '22-12-13-23', '23-13-12-22', '24-12-13-22'],
    correctIndex: 0,
    explanation: 'Reverse alphabet positions (27 - forward_pos): D(27-4=23), O(27-15=12), N(27-14=13), E(27-5=22) => 23-12-13-22.',
    difficulty: 'medium',
    tags: [TAG_COD],
  }),
  makeQuestion({
    id: 'ph4-cod-10',
    question_text: 'If LIGHT is written as KHFGS, how is SOUND written?',
    options: ['RNTMC', 'RNVMC', 'SNTMC', 'RNTMD'],
    correctIndex: 0,
    explanation: 'Each letter shifts -1: S->R, O->N, U->T, N->M, D->C => RNTMC.',
    difficulty: 'easy',
    tags: [TAG_COD],
  }),
  makeQuestion({
    id: 'ph4-cod-11',
    question_text: 'If ROSE is coded as 6821, CHAIR as 73456, and PREACH as 961473, what is the code for SEARCH?',
    options: ['214673', '246173', '214763', '216473'],
    correctIndex: 0,
    explanation: 'Direct substitution: S=2, E=1, A=4, R=6, C=7, H=3 => 214673.',
    difficulty: 'easy',
    tags: [TAG_COD],
  }),
  makeQuestion({
    id: 'ph4-cod-12',
    question_text: 'In a certain code, SYSTEM is written as SYSMET and NEARER as AENRER. How is FRACTION written?',
    options: ['CARFTION', 'CARFNOIT', 'ARFCNOIT', 'FRACNOIT'],
    correctIndex: 1,
    explanation: 'Split the word into two equal halves and reverse each half: FRAC -> CARF, TION -> NOIT => CARFNOIT.',
    difficulty: 'medium',
    tags: [TAG_COD],
  }),
  // 6 Exam-Tagged PYQs
  makeQuestion({
    id: 'ph4-cod-pyq-1',
    question_text: 'In a code language, VICTORY is written as YLFWRUB. How is SUCCESS written in that code?',
    options: ['VXFFHVV', 'VXFFHUU', 'UXFFHVV', 'VYFFHVV'],
    correctIndex: 0,
    explanation: 'Each letter shifts +3: S->V, U->X, C->F, C->F, E->H, S->V, S->V => VXFFHVV.',
    difficulty: 'easy',
    tags: [TAG_COD, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph4-cod-pyq-2',
    question_text: 'If A = 26, SUN = 27, then CAT = ?',
    options: ['24', '27', '57', '58'],
    correctIndex: 2,
    explanation: 'Reverse alphabet positions (Z=1..A=26): C(24) + A(26) + T(7) = 57.',
    difficulty: 'medium',
    tags: [TAG_COD, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),
  makeQuestion({
    id: 'ph4-cod-pyq-3',
    question_text: 'In a certain code, TEACHER is written as VGCEJGT. How is CHILDREN written?',
    options: ['EJKNEGTP', 'EJKNFTGP', 'EJNFGTEP', 'EJKMFTGP'],
    correctIndex: 1,
    explanation: 'Each letter shifts +2: C->E, H->J, I->K, L->N, D->F, R->T, E->G, N->P => EJKNFTGP.',
    difficulty: 'easy',
    tags: [TAG_COD, TAG_PYQ],
    source: 'RRB NTPC 2021',
  }),
  makeQuestion({
    id: 'ph4-cod-pyq-4',
    question_text: 'If "blue" means "green", "green" means "white", "white" means "yellow", and "yellow" means "black", what is the color of milk?',
    options: ['White', 'Green', 'Yellow', 'Black'],
    correctIndex: 1,
    explanation: 'With "X means Y", find which code "means" the true color (white): "green" means "white".',
    difficulty: 'medium',
    tags: [TAG_COD, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),
  makeQuestion({
    id: 'ph4-cod-pyq-5',
    question_text: 'If MASTER is coded as 2613259229? No—let us check exact: if MASTER is coded as 1311920518, how is POWDER coded?',
    options: ['1615234518', '1615224518', '1515234518', '1614234518'],
    correctIndex: 0,
    explanation: 'Direct letter positions: P(16) O(15) W(23) D(4) E(5) R(18) => 1615234518.',
    difficulty: 'easy',
    tags: [TAG_COD, TAG_PYQ],
    source: 'IBPS Clerk 2023',
  }),
  makeQuestion({
    id: 'ph4-cod-pyq-6',
    question_text: 'In a code, MONKEY is written as XDJMNL. How is TIGER written?',
    options: ['QDFHS', 'SDFHS', 'SHFDQ', 'UJHFS'],
    correctIndex: 0,
    explanation: 'Reverse the word and shift each letter -1: TIGER reversed is REGIT; R-1=Q, E-1=D, G-1=F, I-1=H, T-1=S => QDFHS.',
    difficulty: 'medium',
    tags: [TAG_COD, TAG_PYQ],
    source: 'Infosys Placement 2023',
  }),
];

// Fix clean wording on ph4-cod-6 and ph4-cod-pyq-5
const q6 = NEW_QUESTIONS.find((q) => q.id === 'ph4-cod-6');
q6.question_text = 'In a code language, "3a 2b 7c" means "Truth is Eternal", "7c 9a 8b 3a" means "Enmity is not Eternal", and "9a 4d 2b 6e" means "Truth does not perish". Which code stands for "Enmity"?';
q6.explanation = {
  id: 'ph4-cod-6-exp',
  question_id: 'ph4-cod-6',
  explanation: '"is Eternal" is common to 1 & 2 ("3a 7c"), and "not" is common to 2 & 3 ("9a"). The remaining code in sentence 2 is "8b" = "Enmity".',
  solution: '"is Eternal" is common to 1 & 2 ("3a 7c"), and "not" is common to 2 & 3 ("9a"). The remaining code in sentence 2 is "8b" = "Enmity".',
};
const pyq5 = NEW_QUESTIONS.find((q) => q.id === 'ph4-cod-pyq-5');
pyq5.question_text = 'If MASTER is coded as 1311920518, how is POWDER coded?';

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

console.log(`Phase 4 complete: added 1 lesson and ${added} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
