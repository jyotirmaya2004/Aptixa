import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_HD = '7d6c75f1-11c0-5db3-82ce-71a29b4b1265';
const NODE_COMP = '851e39b5-b958-5e47-b19d-c5d236c0737c';
const NODE_EQ = 'b94c567f-96a1-5011-9934-b4bb55bb983b';

const LESSONS = [
  {
    id: 'lesson-quant-heights-distances',
    course_node_id: NODE_HD,
    title: 'Heights & Distances: 30°-60°-90° Ratios & Two-Angle Shifts',
    slug: 'heights-and-distances',
    summary: 'Solve elevation and depression problems in seconds using 1 : √3 : 2 and 1 : 1 : √2 side templates and d = h(cotθ1 - cotθ2).',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-hd-1',
        title: 'Special Right-Triangle Templates',
        content: 'In a 30°-60°-90° triangle, sides opposite (30°, 60°, 90°) are in ratio 1 : √3 : 2. In a 45°-45°-90° triangle, sides are 1 : 1 : √2. Angle of depression from top = Angle of elevation from bottom.',
      },
      {
        id: 'sec-hd-2',
        title: 'Two-Position Shadow / Ship Shift Formula',
        content: 'When an observer or shadow on the SAME side moves distance d between angles α and β (α < β): d = h(cot α - cot β). For 30° and 60°: d = 2h / √3. For 30° and 45°: d = h(√3 - 1).',
      },
    ],
    methods: [
      {
        id: 'meth-hd-1',
        name: 'Ratio-Unit Scaling',
        description: 'Draw the 30°-60°-45° right triangles sharing the same vertical height h, match h in ratio units (e.g., √3), and read the horizontal gap directly.',
      },
    ],
    tricks: [
      {
        id: 'trick-hd-1',
        title: '30°-to-60° Shadow Halving',
        content: 'At 60°, shadow = h/√3; at 30°, shadow = h√3 (3 times as long!). The shift d equals TWICE the 60° shadow!',
      },
    ],
    examples: [
      {
        id: 'ex-hd-1',
        problem: 'Shadow of a tower decreases by 40 m when sun altitude goes from 30° to 60°. Height?',
        solution: 'd = 2h/√3 = 40 => h = 20√3 m.',
      },
    ],
  },
  {
    id: 'lesson-quant-complementary-angles',
    course_node_id: NODE_COMP,
    title: 'Complementary Angles: 90°-Pair Cancellation & Product Chains',
    slug: 'complementary-angles',
    summary: 'Collapse multi-term trig sums and products instantly using sin(90-θ)=cosθ, tan(90-θ)=cotθ, and sin^2 A + sin^2 B = 1.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-comp-1',
        title: 'Complementary Pair Rules (A + B = 90°)',
        content: 'If A + B = 90°: sinA = cosB (so sinA / cosB = 1); tanA = cotB (so tanA × tanB = 1); secA = cscB; and sin^2 A + sin^2 B = 1, cos^2 A + cos^2 B = 1.',
      },
      {
        id: 'sec-comp-2',
        title: 'Product Chains & Zero Traps',
        content: 'tan 1° × tan 2° × ... × tan 89° = 1 (all complementary pairs cancel to 1, middle tan 45° = 1). Watch out for cos 1° × cos 2° × ... × cos 180° — it contains cos 90° = 0, so the entire product is 0!',
      },
    ],
    methods: [
      {
        id: 'meth-comp-1',
        name: '90°-Sum Angle Solver',
        description: 'Whenever sin(f(θ)) = cos(g(θ)) or tan(f(θ)) × tan(g(θ)) = 1 for acute angles, immediately set f(θ) + g(θ) = 90°.',
      },
    ],
    tricks: [
      {
        id: 'trick-comp-1',
        title: 'Square-Sum Pairing',
        content: 'Count how many (A, 90-A) pairs exist in cos^2 A1 + cos^2 A2 + ...; each pair sums to 1!',
      },
    ],
    examples: [
      {
        id: 'ex-comp-1',
        problem: 'If tan 2θ · tan 4θ = 1 (acute), find sin 3θ.',
        solution: '2θ + 4θ = 90° => 6θ = 90° => θ = 15° => sin 45° = 1/√2.',
      },
    ],
  },
  {
    id: 'lesson-quant-trig-equations',
    course_node_id: NODE_EQ,
    title: 'Trigonometric Equations: Quadratic Conversion & Option Plug-In',
    slug: 'trigonometric-equations',
    summary: 'Reduce mixed sin-cos or sec-tan equations to single-function quadratics and verify acute-angle solutions rapidly.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-teq-1',
        title: 'Single-Function Quadratic Reduction',
        content: 'Convert mixed equations into a single trig ratio using sin^2θ = 1 - cos^2θ, cos^2θ = 1 - sin^2θ, or sec^2θ = 1 + tan^2θ. Factor the quadratic and reject roots outside [-1, 1] or outside the given quadrant.',
      },
      {
        id: 'sec-teq-2',
        title: 'Common Equation Anchors',
        content: 'sinθ = cosθ => θ = 45° (in first quadrant). tanθ + cotθ = 2 => tanθ = 1 => θ = 45°.',
      },
    ],
    methods: [
      {
        id: 'meth-teq-1',
        name: 'Standard-Angle Option Testing',
        description: 'When options are 30°, 45°, 60°, test 45° first (fastest), then 30°/60° — often faster than factoring!',
      },
    ],
    tricks: [
      {
        id: 'trick-teq-1',
        title: 'Reject Impossible Roots Immediately',
        content: 'In quadratics like (2sinθ - 1)(sinθ + 2) = 0, discard sinθ = -2 at once since |sinθ| <= 1.',
      },
    ],
    examples: [
      {
        id: 'ex-teq-1',
        problem: 'Solve for acute θ: 3sinθ = 2cos^2θ.',
        solution: '3sinθ = 2(1 - sin^2θ) => 2sin^2θ + 3sinθ - 2 = 0 => sinθ = 1/2 => θ = 30°.',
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

const TAG_HD = { id: 'tag-heights-distances', name: 'Heights and Distances', slug: 'heights-and-distances' };
const TAG_COMP = { id: 'tag-complementary-angles', name: 'Complementary Angles', slug: 'complementary-angles' };
const TAG_EQ = { id: 'tag-trig-equations', name: 'Trigonometric Equations', slug: 'trigonometric-equations' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Heights and Distances (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph38-hd-1',
    topic_id: NODE_HD,
    question_text: 'A ladder 10 m long leans against a vertical wall making an angle of 30° with the ground. Find the height on the wall reached by the ladder.',
    options: ['5 m', '5√2 m', '5√3 m', '10/√3 m'],
    correctIndex: 0,
    explanation: 'sin 30° = h / 10 => h = 10 × (1/2) = 5 m.',
    difficulty: 'easy',
    tags: [TAG_HD],
  }),
  makeQuestion({
    id: 'ph38-hd-2',
    topic_id: NODE_HD,
    question_text: 'From a point 20 m away from the foot of a vertical tower, the angle of elevation of its top is 60°. Find the height of the tower.',
    options: ['20 m', '20/√3 m', '20√3 m', '40 m'],
    correctIndex: 2,
    explanation: 'tan 60° = h / 20 => h = 20√3 m.',
    difficulty: 'easy',
    tags: [TAG_HD],
  }),
  makeQuestion({
    id: 'ph38-hd-3',
    topic_id: NODE_HD,
    question_text: 'When the Sun\'s altitude changes from 30° to 60°, the shadow of a tower decreases by 40 m. Find the height of the tower.',
    options: ['20 m', '20√3 m', '40/√3 m', '40√3 m'],
    correctIndex: 1,
    explanation: 'd = h(cot 30° - cot 60°) = h(√3 - 1/√3) = 2h/√3 = 40 => h = 20√3 m.',
    difficulty: 'medium',
    tags: [TAG_HD],
  }),
  makeQuestion({
    id: 'ph38-hd-4',
    topic_id: NODE_HD,
    question_text: 'A kite is flying at a height of 30√3 m above the ground with a taut string inclined at 60° to the horizontal. Find the length of the string.',
    options: ['30 m', '45 m', '60 m', '60√3 m'],
    correctIndex: 2,
    explanation: 'sin 60° = 30√3 / L => √3 / 2 = 30√3 / L => L = 60 m.',
    difficulty: 'easy',
    tags: [TAG_HD],
  }),
  makeQuestion({
    id: 'ph38-hd-pyq-1',
    topic_id: NODE_HD,
    question_text: 'From the top of a 60 m high lighthouse, the angles of depression of two ships on the same side of it are 30° and 45°. Find the distance between the two ships.',
    options: ['60(√3 + 1) m', '60(√3 − 1) m', '30(√3 − 1) m', '60/√3 m'],
    correctIndex: 1,
    explanation: 'Distance = h(cot 30° - cot 45°) = 60(√3 - 1) m.',
    difficulty: 'medium',
    tags: [TAG_HD, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph38-hd-pyq-2',
    topic_id: NODE_HD,
    question_text: 'The ratio of the length of a vertical rod to the length of its shadow is 1 : √3. What is the angle of elevation of the Sun?',
    options: ['30°', '45°', '60°', '90°'],
    correctIndex: 0,
    explanation: 'tanθ = height / shadow = 1 / √3 => θ = 30°.',
    difficulty: 'easy',
    tags: [TAG_HD, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Complementary Angles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph38-comp-1',
    topic_id: NODE_COMP,
    question_text: 'Evaluate: (sin 37° / cos 53°) + (tan 25° / cot 65°).',
    options: ['0', '1', '2', '3'],
    correctIndex: 2,
    explanation: 'sin 37° = cos 53° and tan 25° = cot 65°, so the expression equals 1 + 1 = 2.',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph38-comp-2',
    topic_id: NODE_COMP,
    question_text: 'Find the value of tan 1° · tan 2° · tan 3° ... tan 89°.',
    options: ['0', '1', '1/√3', '√3'],
    correctIndex: 1,
    explanation: 'Each complementary pair (tan k° · tan(90-k)°) = 1, and middle term tan 45° = 1 => product = 1.',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph38-comp-3',
    topic_id: NODE_COMP,
    question_text: 'If sin 3θ = cos(θ − 26°) where 3θ is an acute angle, find θ.',
    options: ['24°', '26°', '29°', '32°'],
    correctIndex: 2,
    explanation: '3θ + (θ - 26°) = 90° => 4θ = 116° => θ = 29°.',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph38-comp-4',
    topic_id: NODE_COMP,
    question_text: 'Evaluate: cos² 20° + cos² 70° + sin² 45°.',
    options: ['1', '3/2', '2', '5/2'],
    correctIndex: 1,
    explanation: 'cos² 20° + cos² 70° = cos² 20° + sin² 20° = 1. Adding sin² 45° = 1/2 gives 3/2.',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph38-comp-pyq-1',
    topic_id: NODE_COMP,
    question_text: 'If tan 2θ · tan 4θ = 1 (where 2θ and 4θ are acute), find sin 3θ.',
    options: ['1/2', '1/√2', '√3/2', '1'],
    correctIndex: 1,
    explanation: '2θ + 4θ = 90° => 6θ = 90° => θ = 15°. Thus sin 3θ = sin 45° = 1/√2.',
    difficulty: 'easy',
    tags: [TAG_COMP, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph38-comp-pyq-2',
    topic_id: NODE_COMP,
    question_text: 'Evaluate: cos 1° · cos 2° · cos 3° ... cos 180°.',
    options: ['−1', '0', '1', '1/2'],
    correctIndex: 1,
    explanation: 'Since cos 90° = 0 is one of the factors in the product, the entire product equals 0.',
    difficulty: 'easy',
    tags: [TAG_COMP, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Trigonometric Equations (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph38-eq-1',
    topic_id: NODE_EQ,
    question_text: 'Solve for θ (0° < θ ≤ 90°): 2 sin²θ − sinθ = 0.',
    options: ['15°', '30°', '45°', '60°'],
    correctIndex: 1,
    explanation: 'sinθ(2 sinθ - 1) = 0. Since θ > 0°, sinθ = 1/2 => θ = 30°.',
    difficulty: 'easy',
    tags: [TAG_EQ],
  }),
  makeQuestion({
    id: 'ph38-eq-2',
    topic_id: NODE_EQ,
    question_text: 'If 2 cos²θ + 3 sinθ = 3 (0° < θ < 90°), find θ.',
    options: ['15°', '30°', '45°', '60°'],
    correctIndex: 1,
    explanation: '2(1 - sin²θ) + 3 sinθ = 3 => 2 sin²θ - 3 sinθ + 1 = 0 => sinθ = 1/2 => θ = 30° (since θ < 90°).',
    difficulty: 'medium',
    tags: [TAG_EQ],
  }),
  makeQuestion({
    id: 'ph38-eq-3',
    topic_id: NODE_EQ,
    question_text: 'If tanθ + cotθ = 2 (0° < θ < 90°), find θ.',
    options: ['30°', '45°', '60°', '90°'],
    correctIndex: 1,
    explanation: 'tanθ + 1/tanθ = 2 => tanθ = 1 => θ = 45°.',
    difficulty: 'easy',
    tags: [TAG_EQ],
  }),
  makeQuestion({
    id: 'ph38-eq-4',
    topic_id: NODE_EQ,
    question_text: 'Solve for θ (0° < θ < 90°): sec²θ + tan²θ = 7.',
    options: ['30°', '45°', '60°', '75°'],
    correctIndex: 2,
    explanation: '(1 + tan²θ) + tan²θ = 7 => 2 tan²θ = 6 => tan²θ = 3 => tanθ = √3 => θ = 60°.',
    difficulty: 'medium',
    tags: [TAG_EQ],
  }),
  makeQuestion({
    id: 'ph38-eq-pyq-1',
    topic_id: NODE_EQ,
    question_text: 'If 3 sinθ = 2 cos²θ (0° < θ < 90°), find θ.',
    options: ['30°', '45°', '60°', '75°'],
    correctIndex: 0,
    explanation: '3 sinθ = 2(1 - sin²θ) => 2 sin²θ + 3 sinθ - 2 = 0 => (2 sinθ - 1)(sinθ + 2) = 0 => sinθ = 1/2 => θ = 30°.',
    difficulty: 'medium',
    tags: [TAG_EQ, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph38-eq-pyq-2',
    topic_id: NODE_EQ,
    question_text: 'If sinθ − cosθ = 0 (0° < θ < 90°), find the value of sin⁴θ + cos⁴θ.',
    options: ['1/4', '1/2', '3/4', '1'],
    correctIndex: 1,
    explanation: 'sinθ = cosθ => θ = 45°. Then (1/√2)⁴ + (1/√2)⁴ = 1/4 + 1/4 = 1/2.',
    difficulty: 'easy',
    tags: [TAG_EQ, TAG_PYQ],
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

console.log(`Phase 38 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
