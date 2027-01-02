import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_RAT = 'c106a59d-bbc3-5c94-8d57-c1d8dd8ea41e';
const NODE_ID = '385324fd-4748-5848-ad21-b8828685c25f';
const NODE_ANG = '65ecd402-9380-5358-856f-78ba1abd46ee';

const LESSONS = [
  {
    id: 'lesson-quant-trig-ratios',
    course_node_id: NODE_RAT,
    title: 'Trigonometric Ratios: SOH-CAH-TOA, Triples & Homogeneous Splits',
    slug: 'trigonometric-ratios',
    summary: 'Recover all six trig ratios from any one ratio using Pythagorean triples, and evaluate sin-cos fractions in 1 step from tan/cot.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-trat-1',
        title: 'Six Ratios & Reciprocal Pairs',
        content: 'sinθ = P/H, cosθ = B/H, tanθ = P/B = sinθ/cosθ. Reciprocals: cscθ = 1/sinθ, secθ = 1/cosθ, cotθ = 1/tanθ.',
      },
      {
        id: 'sec-trat-2',
        title: 'Homogeneous sin–cos Fraction Shortcut',
        content: 'If tanθ = a/b is given and you need (p sinθ ± q cosθ) / (r sinθ ± s cosθ), simply plug sinθ = a and cosθ = b directly (the hypotenuse H cancels out)!',
      },
    ],
    methods: [
      {
        id: 'meth-trat-1',
        name: 'Triple-to-Ratio Instant Lookup',
        description: 'Pair common triples (3-4-5, 5-12-13, 8-15-17, 7-24-25) with the given ratio to read the missing side immediately.',
      },
    ],
    tricks: [
      {
        id: 'trick-trat-1',
        title: 'Direct P/B Plug-In for tanθ = a/b',
        content: 'For 4tanθ = 3 => tanθ = 3/4, plug sinθ = 3, cosθ = 4 into (4sinθ - cosθ)/(4sinθ + cosθ) = (12 - 4)/(12 + 4) = 8/16 = 1/2!',
      },
    ],
    examples: [
      {
        id: 'ex-trat-1',
        problem: 'If sinθ = 5/13 (acute), find tanθ + secθ.',
        solution: '5-12-13 triple => cosθ = 12/13, tanθ = 5/12, secθ = 13/12. Sum = 18/12 = 1.5.',
      },
    ],
  },
  {
    id: 'lesson-quant-trig-identities',
    course_node_id: NODE_ID,
    title: 'Trigonometric Identities: Pythagorean Conjugates & x + 1/x = 2',
    slug: 'trigonometric-identities',
    summary: 'Apply the 3 Pythagorean identities, reciprocal sec±tan / csc±cot conjugates, and the sinθ + cscθ = 2 => θ = 90° shortcut.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-tid-1',
        title: 'Three Fundamental Identities',
        content: '1) sin^2θ + cos^2θ = 1.  2) sec^2θ - tan^2θ = 1.  3) csc^2θ - cot^2θ = 1.',
      },
      {
        id: 'sec-tid-2',
        title: 'Conjugate Reciprocals',
        content: 'From a^2 - b^2 = (a+b)(a-b) = 1: secθ + tanθ = k <=> secθ - tanθ = 1/k. Similarly, cscθ + cotθ = k <=> cscθ - cotθ = 1/k.',
      },
    ],
    methods: [
      {
        id: 'meth-tid-1',
        name: 'Value-Substitution & sinθ + cscθ = 2 Rule',
        description: 'Whenever sinθ + cscθ = 2 (or cosθ + secθ = 2, or tanθ + cotθ = 2), each term MUST equal 1, so any power sum sin^nθ + csc^nθ = 2!',
      },
    ],
    tricks: [
      {
        id: 'trick-tid-1',
        title: '(1 + tan^2 A)/(1 + cot^2 A) = tan^2 A',
        content: 'Replace 1 + tan^2 A with sec^2 A and 1 + cot^2 A with csc^2 A => (1/cos^2 A)/(1/sin^2 A) = tan^2 A.',
      },
    ],
    examples: [
      {
        id: 'ex-tid-1',
        problem: 'If secθ + tanθ = 5, find secθ - tanθ.',
        solution: 'Reciprocal of 5 = 1/5 = 0.2.',
      },
    ],
  },
  {
    id: 'lesson-quant-standard-angles',
    course_node_id: NODE_ANG,
    title: 'Standard Angles: 0°, 30°, 45°, 60°, 90° Value Table & Equations',
    slug: 'standard-angles',
    summary: 'Recall exact trig values for 0°–90° effortlessly using the √(n/4) pattern and solve simultaneous angle equations.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ang-1',
        title: 'The √(0,1,2,3,4)/2 Sine Pattern',
        content: 'sin(0°, 30°, 45°, 60°, 90°) = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1. Reverse the order for cos! Divide sin/cos for tan: 0, 1/√3, 1, √3, undefined.',
      },
      {
        id: 'sec-ang-2',
        title: 'Compound & Double-Angle Recognition',
        content: 'Spot sin(A + B) = sinA cosB + cosA sinB and sin(2A) = 2tanA / (1 + tan^2 A) to evaluate multi-term expressions in 1 step.',
      },
    ],
    methods: [
      {
        id: 'meth-ang-1',
        name: 'Angle-Sum/Difference System',
        description: 'Convert trig(A + B) = val1 and trig(A - B) = val2 into two linear equations for (A + B) and (A - B), then add and halve.',
      },
    ],
    tricks: [
      {
        id: 'trick-ang-1',
        title: '45° Symmetry Check',
        content: 'At 45°, sin = cos = 1/√2, tan = cot = 1, and sec = csc = √2.',
      },
    ],
    examples: [
      {
        id: 'ex-ang-1',
        problem: 'If tan(A + B) = √3 and tan(A - B) = 1/√3, find A and B.',
        solution: 'A + B = 60°, A - B = 30° => A = 45°, B = 15°.',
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

const TAG_RAT = { id: 'tag-trig-ratios', name: 'Trigonometric Ratios', slug: 'trigonometric-ratios' };
const TAG_ID = { id: 'tag-trig-identities', name: 'Trigonometric Identities', slug: 'trigonometric-identities' };
const TAG_ANG = { id: 'tag-standard-angles', name: 'Standard Angles', slug: 'standard-angles' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Trigonometric Ratios (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph37-trat-1',
    topic_id: NODE_RAT,
    question_text: 'If sinθ = 5/13 (0° < θ < 90°), find the value of tanθ + secθ.',
    options: ['1', '1.5', '2', '2.5'],
    correctIndex: 1,
    explanation: 'Using the 5-12-13 right triangle: cosθ = 12/13, tanθ = 5/12, secθ = 13/12. Sum = (5 + 13)/12 = 18/12 = 1.5.',
    difficulty: 'easy',
    tags: [TAG_RAT],
  }),
  makeQuestion({
    id: 'ph37-trat-2',
    topic_id: NODE_RAT,
    question_text: 'If 4 tanθ = 3, find the value of (4 sinθ − cosθ) / (4 sinθ + cosθ).',
    options: ['1/3', '1/2', '2/3', '3/4'],
    correctIndex: 1,
    explanation: 'tanθ = 3/4. Dividing numerator and denominator by cosθ gives (4 tanθ - 1) / (4 tanθ + 1) = (3 - 1) / (3 + 1) = 2/4 = 1/2.',
    difficulty: 'easy',
    tags: [TAG_RAT],
  }),
  makeQuestion({
    id: 'ph37-trat-3',
    topic_id: NODE_RAT,
    question_text: 'In a right-angled triangle △ABC (∠B = 90°), AB = 8 cm and BC = 15 cm. Find csc A.',
    options: ['15/17', '17/15', '17/8', '8/17'],
    correctIndex: 1,
    explanation: 'Hypotenuse AC = sqrt(8² + 15²) = 17 cm. sin A = BC / AC = 15/17 => csc A = 17/15.',
    difficulty: 'easy',
    tags: [TAG_RAT],
  }),
  makeQuestion({
    id: 'ph37-trat-4',
    topic_id: NODE_RAT,
    question_text: 'If secθ = 17/8 (0° < θ < 90°), find the value of cotθ.',
    options: ['8/15', '15/8', '8/17', '15/17'],
    correctIndex: 0,
    explanation: 'Using the 8-15-17 triple: Base = 8, Hypotenuse = 17, Perpendicular = 15. Thus cotθ = B / P = 8/15.',
    difficulty: 'easy',
    tags: [TAG_RAT],
  }),
  makeQuestion({
    id: 'ph37-trat-pyq-1',
    topic_id: NODE_RAT,
    question_text: 'If 3 cotθ = 4, find the value of (5 sinθ + 3 cosθ) / (5 sinθ − 3 cosθ).',
    options: ['1/9', '3', '7', '9'],
    correctIndex: 3,
    explanation: 'cotθ = 4/3. Dividing top and bottom by sinθ: (5 + 3 cotθ) / (5 - 3 cotθ) = (5 + 4) / (5 - 4) = 9.',
    difficulty: 'easy',
    tags: [TAG_RAT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph37-trat-pyq-2',
    topic_id: NODE_RAT,
    question_text: 'If sinθ = 3/5 (acute angle), find the value of cos²θ − sin²θ.',
    options: ['7/25', '9/25', '12/25', '24/25'],
    correctIndex: 0,
    explanation: 'cosθ = 4/5. Thus cos²θ - sin²θ = 16/25 - 9/25 = 7/25.',
    difficulty: 'easy',
    tags: [TAG_RAT, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Trigonometric Identities (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph37-tid-1',
    topic_id: NODE_ID,
    question_text: 'If secθ + tanθ = 5, find the value of secθ − tanθ.',
    options: ['0.2', '0.25', '0.4', '0.5'],
    correctIndex: 0,
    explanation: 'Since sec²θ - tan²θ = 1, (secθ + tanθ)(secθ - tanθ) = 1 => secθ - tanθ = 1/5 = 0.2.',
    difficulty: 'easy',
    tags: [TAG_ID],
  }),
  makeQuestion({
    id: 'ph37-tid-2',
    topic_id: NODE_ID,
    question_text: 'Simplify: (sinθ + cosθ)² + (sinθ − cosθ)².',
    options: ['0', '1', '2', '4'],
    correctIndex: 2,
    explanation: '(a + b)² + (a - b)² = 2(a² + b²) = 2(sin²θ + cos²θ) = 2(1) = 2.',
    difficulty: 'easy',
    tags: [TAG_ID],
  }),
  makeQuestion({
    id: 'ph37-tid-3',
    topic_id: NODE_ID,
    question_text: 'If cscθ − cotθ = 1/3, find the value of cscθ + cotθ.',
    options: ['1/3', '2/3', '3', '9'],
    correctIndex: 2,
    explanation: 'Since csc²θ - cot²θ = 1, cscθ + cotθ = 1 / (1/3) = 3.',
    difficulty: 'easy',
    tags: [TAG_ID],
  }),
  makeQuestion({
    id: 'ph37-tid-4',
    topic_id: NODE_ID,
    question_text: 'Evaluate: 9 sec²θ − 9 tan²θ.',
    options: ['0', '1', '9', '81'],
    correctIndex: 2,
    explanation: '9(sec²θ - tan²θ) = 9 × 1 = 9.',
    difficulty: 'easy',
    tags: [TAG_ID],
  }),
  makeQuestion({
    id: 'ph37-tid-pyq-1',
    topic_id: NODE_ID,
    question_text: 'If sinθ + cscθ = 2 (0° < θ ≤ 90°), find the value of sin¹⁰⁰θ + csc¹⁰⁰θ.',
    options: ['0', '1', '2', '100'],
    correctIndex: 2,
    explanation: 'sinθ + 1/sinθ = 2 => sinθ = 1 => 1¹⁰⁰ + 1¹⁰⁰ = 2.',
    difficulty: 'easy',
    tags: [TAG_ID, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph37-tid-pyq-2',
    topic_id: NODE_ID,
    question_text: 'Simplify: (1 + tan²A) / (1 + cot²A).',
    options: ['sin²A', 'cos²A', 'tan²A', 'sec²A'],
    correctIndex: 2,
    explanation: '(1 + tan²A)/(1 + cot²A) = sec²A / csc²A = sin²A / cos²A = tan²A.',
    difficulty: 'easy',
    tags: [TAG_ID, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Standard Angles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph37-ang-1',
    topic_id: NODE_ANG,
    question_text: 'Evaluate: sin² 30° + cos² 60° + tan² 45°.',
    options: ['1', '3/2', '2', '5/4'],
    correctIndex: 1,
    explanation: '(1/2)² + (1/2)² + 1² = 1/4 + 1/4 + 1 = 3/2.',
    difficulty: 'easy',
    tags: [TAG_ANG],
  }),
  makeQuestion({
    id: 'ph37-ang-2',
    topic_id: NODE_ANG,
    question_text: 'If tan(A + B) = √3 and tan(A − B) = 1/√3 (0° < A + B ≤ 90°, A > B), find A and B.',
    options: ['A = 45°, B = 15°', 'A = 60°, B = 30°', 'A = 30°, B = 15°', 'A = 45°, B = 30°'],
    correctIndex: 0,
    explanation: 'A + B = 60° and A - B = 30° => adding gives 2A = 90° => A = 45°, B = 15°.',
    difficulty: 'easy',
    tags: [TAG_ANG],
  }),
  makeQuestion({
    id: 'ph37-ang-3',
    topic_id: NODE_ANG,
    question_text: 'Evaluate: (2 tan 30°) / (1 + tan² 30°).',
    options: ['1/2', '1/√2', '√3/2', '√3'],
    correctIndex: 2,
    explanation: '2(1/√3) / (1 + 1/3) = (2/√3) / (4/3) = 3 / (2√3) = √3 / 2 (= sin 60°).',
    difficulty: 'medium',
    tags: [TAG_ANG],
  }),
  makeQuestion({
    id: 'ph37-ang-4',
    topic_id: NODE_ANG,
    question_text: 'If 2 cos 3θ = 1 (0° < θ < 30°), find θ.',
    options: ['10°', '15°', '20°', '30°'],
    correctIndex: 2,
    explanation: 'cos 3θ = 1/2 = cos 60° => 3θ = 60° => θ = 20°.',
    difficulty: 'easy',
    tags: [TAG_ANG],
  }),
  makeQuestion({
    id: 'ph37-ang-pyq-1',
    topic_id: NODE_ANG,
    question_text: 'Evaluate: sin 60° cos 30° + sin 30° cos 60°.',
    options: ['0', '1/2', '√3/2', '1'],
    correctIndex: 3,
    explanation: 'sin(60° + 30°) = sin 90° = 1 (or (√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 1).',
    difficulty: 'easy',
    tags: [TAG_ANG, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph37-ang-pyq-2',
    topic_id: NODE_ANG,
    question_text: 'Find the value of sec² 45° − tan² 45° + sin 30°.',
    options: ['1/2', '1', '3/2', '2'],
    correctIndex: 2,
    explanation: '(√2)² - 1² + 1/2 = 2 - 1 + 1/2 = 3/2.',
    difficulty: 'easy',
    tags: [TAG_ANG, TAG_PYQ],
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

console.log(`Phase 37 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
