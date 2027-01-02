import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_SQ = 'a91b073c-9ae5-55ee-98af-086f131fed6f';
const NODE_RECT = 'aa48dcb7-89f9-5734-a6ad-50d4dc9946a8';
const NODE_TRI = '1b775bd3-634e-5355-a838-68a1cdb1a5d9';
const NODE_CIRC = '5b79cfb7-a685-5dad-b24b-222d13c95333';

const LESSONS = [
  {
    id: 'lesson-quant-2d-square',
    course_node_id: NODE_SQ,
    title: '2D Mensuration — Square: Diagonal-Area Link & Border Paths',
    slug: 'square',
    summary: 'Compute square area directly from diagonal (d^2/2), handle outer/inner path areas, and apply % scaling.',
    duration_minutes: 11,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sq-1',
        title: 'Side, Perimeter, Diagonal & Area',
        content: 'For a square of side a: Perimeter = 4a; Diagonal d = a√2; Area = a^2 = d^2 / 2. Never waste time finding a first if diagonal d is given — use d^2 / 2 directly!',
      },
      {
        id: 'sec-sq-2',
        title: 'Uniform Border Path Around a Square',
        content: 'For a square of side a with an OUTER path of width w: Outer side = a + 2w, Path Area = (a + 2w)^2 - a^2 = 4w(a + w). For an INNER path: 4w(a - w).',
      },
    ],
    methods: [
      {
        id: 'meth-sq-1',
        name: 'Wire-Rebending Perimeter Invariant',
        description: 'When a wire is rebent from a circle/rectangle into a square, Perimeter stays constant: equate 4a to the original perimeter.',
      },
    ],
    tricks: [
      {
        id: 'trick-sq-1',
        title: 'Successive % for Square Area',
        content: 'If side changes by x%, Area changes by (2x + x^2/100)%. E.g., +20% side => +44% area.',
      },
    ],
    examples: [
      {
        id: 'ex-sq-1',
        problem: 'The diagonal of a square is 14 cm. Find its area.',
        solution: 'Area = d^2 / 2 = 14^2 / 2 = 196 / 2 = 98 cm^2.',
      },
    ],
  },
  {
    id: 'lesson-quant-2d-rectangle',
    course_node_id: NODE_RECT,
    title: '2D Mensuration — Rectangle: Crossroads, Tiling & Ratio Splits',
    slug: 'rectangle',
    summary: 'Master crossroad path formulas, square-tile paving counts, and successive L/B percentage changes.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-rect-1',
        title: 'Core Formulas & Crossroads',
        content: 'Area = L × B; Perimeter = 2(L + B); Diagonal = sqrt(L^2 + B^2). Area of two perpendicular crossroads of width w through the centre = w(L + B - w) — subtract w^2 once to avoid double-counting the centre square!',
      },
      {
        id: 'sec-rect-2',
        title: 'Floor Tiling & Unit Consistency',
        content: 'Number of tiles = Floor Area / Tile Area. Always convert metres to centimetres (1 m = 100 cm) BEFORE multiplying!',
      },
    ],
    methods: [
      {
        id: 'meth-rect-1',
        name: 'Successive Change for L and B',
        description: 'If length changes by x% and breadth by y%, Area changes by (x + y + xy/100)%.',
      },
    ],
    tricks: [
      {
        id: 'trick-rect-1',
        title: 'Ratio-Side Area Recovery',
        content: 'If L : B = p : q and Area = A, set L = px, B = qx => pq x^2 = A => x = sqrt(A / (pq)).',
      },
    ],
    examples: [
      {
        id: 'ex-rect-1',
        problem: 'A 30 m × 20 m park has two 2 m wide central crossroads. Find their area.',
        solution: 'Area = w(L + B - w) = 2(30 + 20 - 2) = 2 × 48 = 96 m^2.',
      },
    ],
  },
  {
    id: 'lesson-quant-2d-triangle',
    course_node_id: NODE_TRI,
    title: '2D Mensuration — Triangle: Heron, Equilateral & Right-Triangle Area',
    slug: 'triangle',
    summary: 'Compute triangle areas using 1/2×b×h, Heron formula, equilateral shortcuts, and perimeter-hypotenuse right-triangle identities.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-tri2d-1',
        title: 'Heron & Equilateral Formulas',
        content: 'Heron: s = (a+b+c)/2, Area = sqrt(s(s-a)(s-b)(s-c)). Equilateral (side a): Height h = (√3/2)a, Area = (√3/4)a^2 = h^2 / √3.',
      },
      {
        id: 'sec-tri2d-2',
        title: 'Equilateral Inradius, Circumradius & Right-Triangle Area',
        content: 'For equilateral triangle of side a: Inradius r = a / (2√3), Circumradius R = a / √3 (so R = 2r). For right triangle with perimeter P and hypotenuse H: Area = [(P - H)^2 - H^2] / 4.',
      },
    ],
    methods: [
      {
        id: 'meth-tri2d-1',
        name: 'Triple Recognition for Right Triangles',
        description: 'Spot Pythagorean triples (3-4-5, 5-12-13, 8-15-17, 10-24-26) immediately to read legs and compute (1/2) × leg1 × leg2.',
      },
    ],
    tricks: [
      {
        id: 'trick-tri2d-1',
        title: '13-14-15 Triangle Anchor',
        content: 'The classic 13-14-15 triangle ALWAYS has Area = 84 and altitude to base 14 equal to 12!',
      },
    ],
    examples: [
      {
        id: 'ex-tri2d-1',
        problem: 'Perimeter of a right triangle is 60 cm and hypotenuse is 26 cm. Find area.',
        solution: '10-24-26 triple (10 + 24 + 26 = 60). Area = (1/2) × 10 × 24 = 120 cm^2.',
      },
    ],
  },
  {
    id: 'lesson-quant-2d-circle',
    course_node_id: NODE_CIRC,
    title: '2D Mensuration — Circle: Sector, Ring, Semicircle & Wheel',
    slug: 'circle',
    summary: 'Memorize the r=7 anchor (C=44, A=154), compute sector/semicircle/ring areas, and solve wheel-revolution problems.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-circ2d-1',
        title: 'Circle, Semicircle & Sector',
        content: 'Circle: C = 2πr, A = πr^2. Semicircle: Area = (1/2)πr^2, Perimeter = πr + 2r (do NOT forget the diameter 2r!). Sector (angle θ): Arc = (θ/360) × 2πr, Area = (θ/360) × πr^2.',
      },
      {
        id: 'sec-circ2d-2',
        title: 'Circular Ring & Wheel Revolutions',
        content: 'Ring area between outer R and inner r = π(R^2 - r^2) = π(R - r)(R + r). Distance in N wheel revolutions = N × 2πr.',
      },
    ],
    methods: [
      {
        id: 'meth-circ2d-1',
        name: 'r = 7 Anchor Scaling',
        description: 'At r = 7, C = 44 and A = 154. If r scales by k (e.g., r = 14 => k = 2), Circumference scales by k (88) and Area scales by k^2 (4 × 154 = 616).',
      },
    ],
    tricks: [
      {
        id: 'trick-circ2d-1',
        title: 'Semicircle Perimeter 36/7 Rule',
        content: 'With π = 22/7, Semicircle Perimeter = (22/7 + 2)r = (36/7)r. For r = 7, Perimeter = 36 immediately!',
      },
    ],
    examples: [
      {
        id: 'ex-circ2d-1',
        problem: 'A wheel of radius 35 cm travels 110 m. How many revolutions?',
        solution: 'C = 2 × (22/7) × 35 = 220 cm = 2.2 m. Revolutions = 110 / 2.2 = 50.',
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

const TAG_SQ = { id: 'tag-2d-square', name: 'Square', slug: 'square' };
const TAG_RECT = { id: 'tag-2d-rectangle', name: 'Rectangle', slug: 'rectangle' };
const TAG_TRI = { id: 'tag-2d-triangle', name: 'Triangle', slug: 'triangle' };
const TAG_CIRC = { id: 'tag-2d-circle', name: 'Circle', slug: 'circle' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Square (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph33-sq-1',
    topic_id: NODE_SQ,
    question_text: 'The diagonal of a square is 10√2 cm. Find its area and perimeter.',
    options: [
      'Area = 100 cm², Perimeter = 40 cm',
      'Area = 200 cm², Perimeter = 40 cm',
      'Area = 100 cm², Perimeter = 20 cm',
      'Area = 50 cm², Perimeter = 20 cm',
    ],
    correctIndex: 0,
    explanation: 'Diagonal = a√2 = 10√2 => side a = 10 cm. Area = 10² = 100 cm², Perimeter = 4 × 10 = 40 cm.',
    difficulty: 'easy',
    tags: [TAG_SQ],
  }),
  makeQuestion({
    id: 'ph33-sq-2',
    topic_id: NODE_SQ,
    question_text: 'If the side of a square is increased by 20%, by what percentage does its area increase?',
    options: ['40%', '44%', '48%', '50%'],
    correctIndex: 1,
    explanation: 'Percentage increase = 20 + 20 + (20 × 20)/100 = 44%.',
    difficulty: 'easy',
    tags: [TAG_SQ],
  }),
  makeQuestion({
    id: 'ph33-sq-3',
    topic_id: NODE_SQ,
    question_text: 'The perimeter of a square is 48 cm. Find the length of its diagonal.',
    options: ['12 cm', '12√2 cm', '24 cm', '6√2 cm'],
    correctIndex: 1,
    explanation: 'Side = 48 / 4 = 12 cm. Diagonal = 12√2 cm.',
    difficulty: 'easy',
    tags: [TAG_SQ],
  }),
  makeQuestion({
    id: 'ph33-sq-4',
    topic_id: NODE_SQ,
    question_text: 'A square lawn has a side of 20 m. A 2 m wide path is built outside all around it. Find the area of the path.',
    options: ['144 m²', '160 m²', '176 m²', '196 m²'],
    correctIndex: 2,
    explanation: 'Outer side = 20 + 2(2) = 24 m. Path area = 24² - 20² = 576 - 400 = 176 m².',
    difficulty: 'easy',
    tags: [TAG_SQ],
  }),
  makeQuestion({
    id: 'ph33-sq-pyq-1',
    topic_id: NODE_SQ,
    question_text: 'The diagonal of a square is 14 cm. Find its area.',
    options: ['49 cm²', '98 cm²', '144 cm²', '196 cm²'],
    correctIndex: 1,
    explanation: 'Area = d² / 2 = 14² / 2 = 196 / 2 = 98 cm².',
    difficulty: 'easy',
    tags: [TAG_SQ, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph33-sq-pyq-2',
    topic_id: NODE_SQ,
    question_text: 'A wire in the shape of a circle of radius 14 cm is bent into a square. Find the side of the square. (Use π = 22/7)',
    options: ['18 cm', '20 cm', '22 cm', '24 cm'],
    correctIndex: 2,
    explanation: 'Circumference = 2 × (22/7) × 14 = 88 cm. Side of square = 88 / 4 = 22 cm.',
    difficulty: 'easy',
    tags: [TAG_SQ, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Rectangle (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph33-rect-1',
    topic_id: NODE_RECT,
    question_text: 'The length and breadth of a rectangle are 12 cm and 5 cm respectively. Find the length of its diagonal.',
    options: ['11 cm', '13 cm', '15 cm', '17 cm'],
    correctIndex: 1,
    explanation: 'Diagonal = sqrt(12² + 5²) = sqrt(144 + 25) = 13 cm.',
    difficulty: 'easy',
    tags: [TAG_RECT],
  }),
  makeQuestion({
    id: 'ph33-rect-2',
    topic_id: NODE_RECT,
    question_text: 'The perimeter of a rectangle is 60 cm and its length is 18 cm. Find its area.',
    options: ['180 cm²', '196 cm²', '216 cm²', '240 cm²'],
    correctIndex: 2,
    explanation: '2(L + B) = 60 => L + B = 30 => B = 12 cm. Area = 18 × 12 = 216 cm².',
    difficulty: 'easy',
    tags: [TAG_RECT],
  }),
  makeQuestion({
    id: 'ph33-rect-3',
    topic_id: NODE_RECT,
    question_text: 'If the length of a rectangle is increased by 25% and its breadth is decreased by 20%, what is the net percentage change in area?',
    options: ['No change', '5% increase', '5% decrease', '4% decrease'],
    correctIndex: 0,
    explanation: 'Net change = 25 - 20 - (25 × 20)/100 = 5 - 5 = 0% (No change).',
    difficulty: 'easy',
    tags: [TAG_RECT],
  }),
  makeQuestion({
    id: 'ph33-rect-4',
    topic_id: NODE_RECT,
    question_text: 'A rectangular park is 30 m long and 20 m wide. Two crossroads of width 2 m each run parallel to the length and breadth through the centre. Find the area of the crossroads.',
    options: ['92 m²', '96 m²', '100 m²', '104 m²'],
    correctIndex: 1,
    explanation: 'Area = w(L + B - w) = 2(30 + 20 - 2) = 2 × 48 = 96 m².',
    difficulty: 'medium',
    tags: [TAG_RECT],
  }),
  makeQuestion({
    id: 'ph33-rect-pyq-1',
    topic_id: NODE_RECT,
    question_text: 'The length of a rectangle is 3 times its breadth. If its area is 192 cm², find its perimeter.',
    options: ['48 cm', '56 cm', '64 cm', '72 cm'],
    correctIndex: 2,
    explanation: '3x × x = 192 => x² = 64 => x = 8 cm. L = 24 cm, B = 8 cm. Perimeter = 2(24 + 8) = 64 cm.',
    difficulty: 'easy',
    tags: [TAG_RECT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph33-rect-pyq-2',
    topic_id: NODE_RECT,
    question_text: 'How many square tiles of side 25 cm are required to pave a rectangular floor measuring 5 m × 4 m?',
    options: ['280', '300', '320', '360'],
    correctIndex: 2,
    explanation: 'Floor area = 500 × 400 = 200,000 cm². Tile area = 25 × 25 = 625 cm². Tiles = 200,000 / 625 = 320.',
    difficulty: 'easy',
    tags: [TAG_RECT, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Triangle (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph33-tri-1',
    topic_id: NODE_TRI,
    question_text: 'Find the area of a triangle whose sides are 13 cm, 14 cm, and 15 cm.',
    options: ['72 cm²', '84 cm²', '91 cm²', '96 cm²'],
    correctIndex: 1,
    explanation: 's = (13 + 14 + 15) / 2 = 21. Area = sqrt(21 × 8 × 7 × 6) = sqrt(7056) = 84 cm².',
    difficulty: 'easy',
    tags: [TAG_TRI],
  }),
  makeQuestion({
    id: 'ph33-tri-2',
    topic_id: NODE_TRI,
    question_text: 'Find the area of an equilateral triangle of side 8 cm.',
    options: ['8√3 cm²', '12√3 cm²', '16√3 cm²', '32√3 cm²'],
    correctIndex: 2,
    explanation: 'Area = (√3 / 4) × 8² = (√3 / 4) × 64 = 16√3 cm².',
    difficulty: 'easy',
    tags: [TAG_TRI],
  }),
  makeQuestion({
    id: 'ph33-tri-3',
    topic_id: NODE_TRI,
    question_text: 'The height of an equilateral triangle is 6√3 cm. Find its area.',
    options: ['18√3 cm²', '24√3 cm²', '36√3 cm²', '48√3 cm²'],
    correctIndex: 2,
    explanation: 'h = (√3/2)a = 6√3 => a = 12 cm. Area = (√3/4) × 12² = 36√3 cm².',
    difficulty: 'medium',
    tags: [TAG_TRI],
  }),
  makeQuestion({
    id: 'ph33-tri-4',
    topic_id: NODE_TRI,
    question_text: 'The base of a triangle is 16 cm and its area is 96 cm². Find its corresponding height.',
    options: ['8 cm', '10 cm', '12 cm', '14 cm'],
    correctIndex: 2,
    explanation: '(1/2) × 16 × h = 96 => 8h = 96 => h = 12 cm.',
    difficulty: 'easy',
    tags: [TAG_TRI],
  }),
  makeQuestion({
    id: 'ph33-tri-pyq-1',
    topic_id: NODE_TRI,
    question_text: 'The perimeter of a right-angled triangle is 60 cm and its hypotenuse is 26 cm. Find the area of the triangle.',
    options: ['100 cm²', '110 cm²', '120 cm²', '130 cm²'],
    correctIndex: 2,
    explanation: 'Legs are 10 cm and 24 cm (since 10 + 24 + 26 = 60 and 10² + 24² = 26²). Area = (1/2) × 10 × 24 = 120 cm².',
    difficulty: 'medium',
    tags: [TAG_TRI, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph33-tri-pyq-2',
    topic_id: NODE_TRI,
    question_text: 'Find the inradius of an equilateral triangle of side 6√3 cm.',
    options: ['2 cm', '3 cm', '4 cm', '6 cm'],
    correctIndex: 1,
    explanation: 'Inradius r = a / (2√3) = (6√3) / (2√3) = 3 cm.',
    difficulty: 'easy',
    tags: [TAG_TRI, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Circle (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph33-circ-1',
    topic_id: NODE_CIRC,
    question_text: 'Find the area of a circle whose circumference is 44 cm. (Use π = 22/7)',
    options: ['132 cm²', '144 cm²', '154 cm²', '176 cm²'],
    correctIndex: 2,
    explanation: '2 × (22/7) × r = 44 => r = 7 cm. Area = (22/7) × 7² = 154 cm².',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph33-circ-2',
    topic_id: NODE_CIRC,
    question_text: 'Find the area of a sector of a circle of radius 14 cm with a central angle of 90°. (Use π = 22/7)',
    options: ['77 cm²', '144 cm²', '154 cm²', '308 cm²'],
    correctIndex: 2,
    explanation: 'Sector area = (90/360) × (22/7) × 14 × 14 = (1/4) × 616 = 154 cm².',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph33-circ-3',
    topic_id: NODE_CIRC,
    question_text: 'A circular wheel has a radius of 35 cm. How many revolutions will it make to travel 110 metres? (Use π = 22/7)',
    options: ['40', '45', '50', '55'],
    correctIndex: 2,
    explanation: 'Circumference = 2 × (22/7) × 35 = 220 cm = 2.2 m. Revolutions = 110 / 2.2 = 50.',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph33-circ-4',
    topic_id: NODE_CIRC,
    question_text: 'Find the perimeter of a semicircle of radius 7 cm. (Use π = 22/7)',
    options: ['22 cm', '29 cm', '36 cm', '44 cm'],
    correctIndex: 2,
    explanation: 'Perimeter = πr + 2r = (22/7)×7 + 14 = 22 + 14 = 36 cm.',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph33-circ-pyq-1',
    topic_id: NODE_CIRC,
    question_text: 'If the radius of a circle is increased by 10%, by what percentage does its area increase?',
    options: ['10%', '20%', '21%', '25%'],
    correctIndex: 2,
    explanation: 'Area scales as r²: 10 + 10 + (10 × 10)/100 = 21%.',
    difficulty: 'easy',
    tags: [TAG_CIRC, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph33-circ-pyq-2',
    topic_id: NODE_CIRC,
    question_text: 'Find the area of a circular ring whose outer and inner radii are 10 cm and 8 cm respectively.',
    options: ['18π cm²', '24π cm²', '36π cm²', '64π cm²'],
    correctIndex: 2,
    explanation: 'Ring area = π(R² - r²) = π(10² - 8²) = π(100 - 64) = 36π cm².',
    difficulty: 'easy',
    tags: [TAG_CIRC, TAG_PYQ],
    source: 'SSC CHSL 2022',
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

console.log(`Phase 33 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
