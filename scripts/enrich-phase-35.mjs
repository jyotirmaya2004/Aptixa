import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_CUBE = 'a211bf5e-0129-5746-aeaa-0ec03c53f85f';
const NODE_CUBOID = '72d3d883-08d8-50f5-bf63-a1925fbb3586';
const NODE_CYL = '22da24c2-cac9-5e7f-a75b-2256548c69c2';
const NODE_CONE = '1ba7aadb-3c56-5f61-9645-658161da16e8';

const LESSONS = [
  {
    id: 'lesson-quant-3d-cube',
    course_node_id: NODE_CUBE,
    title: '3D Mensuration — Cube: Diagonal, Melting & Joined Cubes',
    slug: 'cube',
    summary: 'Master cube volume, TSA/LSA, space diagonal (a√3), melting-recasting conservation, and joined-cube surface areas.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cube-1',
        title: 'Core Cube Formulas',
        content: 'For a cube of edge a: Volume = a^3; Lateral Surface Area = 4a^2; Total Surface Area = 6a^2; Face Diagonal = a√2; Space Diagonal = a√3.',
      },
      {
        id: 'sec-cube-2',
        title: 'Melting & Cutting Conservation',
        content: 'When small cubes are melted into one big cube, Volume is conserved: A^3 = a1^3 + a2^3 + a3^3 (remember 3^3 + 4^3 + 5^3 = 6^3!). Number of small cubes cut from a big cube = (A / a)^3.',
      },
    ],
    methods: [
      {
        id: 'meth-cube-1',
        name: 'Joined-Cubes Face Counting',
        description: 'When 2 identical cubes of side a are joined end-to-end, 2 faces disappear inside, leaving 12 - 2 = 10 exposed faces => TSA = 10a^2.',
      },
    ],
    tricks: [
      {
        id: 'trick-cube-1',
        title: '3-4-5-6 Cube Sum Identity',
        content: '3^3 + 4^3 + 5^3 = 27 + 64 + 125 = 216 = 6^3 — one of the most frequent exam melting triples!',
      },
    ],
    examples: [
      {
        id: 'ex-cube-1',
        problem: 'Space diagonal of a cube is 8√3 cm. Find its TSA.',
        solution: 'a√3 = 8√3 => a = 8 cm. TSA = 6 × 8^2 = 384 cm^2.',
      },
    ],
  },
  {
    id: 'lesson-quant-3d-cuboid',
    course_node_id: NODE_CUBOID,
    title: '3D Mensuration — Cuboid: Longest Rod, Four Walls & Adjacent Faces',
    slug: 'cuboid',
    summary: 'Compute longest-rod space diagonals, room four-wall area, brick counts, and volume from three adjacent face areas.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cuboid-1',
        title: 'Volume, Surface Area & Space Diagonal',
        content: 'Volume = L×B×H; TSA = 2(LB + BH + HL); Area of 4 walls (LSA) = 2(L + B) × H; Longest rod (space diagonal) = sqrt(L^2 + B^2 + H^2).',
      },
      {
        id: 'sec-cuboid-2',
        title: 'Volume from Adjacent Face Areas',
        content: 'If three adjacent faces have areas X = LB, Y = BH, Z = HL, then (LBH)^2 = X×Y×Z, so Volume = sqrt(X × Y × Z) directly!',
      },
    ],
    methods: [
      {
        id: 'meth-cuboid-1',
        name: 'Uniform Unit Brick Counter',
        description: 'Convert all wall and brick dimensions to centimetres first, then divide (Wall L × B × H) by (Brick l × b × h).',
      },
    ],
    tricks: [
      {
        id: 'trick-cuboid-1',
        title: '12-9-8 = 17 Space Triple',
        content: 'Just like 2D triples, 12^2 + 9^2 + 8^2 = 144 + 81 + 64 = 289 = 17^2!',
      },
    ],
    examples: [
      {
        id: 'ex-cuboid-1',
        problem: 'Adjacent face areas of a cuboid are 12, 15, and 20 cm^2. Find volume.',
        solution: 'Volume = sqrt(12 × 15 × 20) = sqrt(3600) = 60 cm^3.',
      },
    ],
  },
  {
    id: 'lesson-quant-3d-cylinder',
    course_node_id: NODE_CYL,
    title: '3D Mensuration — Cylinder: CSA, TSA, Paper Rolling & Ratios',
    slug: 'cylinder',
    summary: 'Compute cylinder volumes and surface areas fast using r=7 anchors, paper-rolling circumference links, and ratio scaling.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cyl-1',
        title: 'Core Cylinder Formulas',
        content: 'Volume = πr^2h; Curved Surface Area (CSA) = 2πrh; Total Surface Area (TSA) = 2πr(r + h). Note: CSA × r / 2 = Volume!',
      },
      {
        id: 'sec-cyl-2',
        title: 'Rolling a Rectangular Sheet',
        content: 'When a L × B sheet is rolled along its length L, Circumference 2πr = L and Height h = B. Rolled along breadth B => 2πr = B and h = L.',
      },
    ],
    methods: [
      {
        id: 'meth-cyl-1',
        name: 'Ratio-Power Scaling',
        description: 'For two cylinders, Volume ratio = (r1/r2)^2 × (h1/h2) and CSA ratio = (r1/r2) × (h1/h2) — π cancels immediately!',
      },
    ],
    tricks: [
      {
        id: 'trick-cyl-1',
        title: 'r = 7 Base Area = 154 Shortcut',
        content: 'Whenever r = 7, πr^2 = 154 and 2πr = 44, so Volume = 154 × h and CSA = 44 × h.',
      },
    ],
    examples: [
      {
        id: 'ex-cyl-1',
        problem: 'A 44 cm × 18 cm sheet is rolled along its 44 cm length. Find cylinder volume.',
        solution: '2πr = 44 => r = 7 cm, h = 18 cm. Volume = 154 × 18 = 2,772 cm^3.',
      },
    ],
  },
  {
    id: 'lesson-quant-3d-cone',
    course_node_id: NODE_CONE,
    title: '3D Mensuration — Cone: Slant Height, Canvas Tent & Recasting',
    slug: 'cone',
    summary: 'Use r-h-l Pythagorean triples, compute conical tent canvas area (πrl), and equate volumes when recasting cylinders into cones.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cone-1',
        title: 'Core Cone Formulas',
        content: 'Slant height l = sqrt(r^2 + h^2). Volume = (1/3)πr^2h (exactly 1/3 of a cylinder with same r and h). CSA = πrl; TSA = πr(r + l).',
      },
      {
        id: 'sec-cone-2',
        title: 'Conical Tent & Cylinder-to-Cone Melting',
        content: 'Canvas required for a conical tent = CSA = πrl (floor excluded). When melting a cylinder into a cone, π cancels: r_cyl^2 × h_cyl = (1/3) × r_cone^2 × h_cone.',
      },
    ],
    methods: [
      {
        id: 'meth-cone-1',
        name: 'r-h-l Triple Lookup',
        description: 'Spot (r, h, l) right triples: (3, 4, 5), (6, 8, 10), (5, 12, 13), (7, 24, 25) to avoid squaring and taking square roots.',
      },
    ],
    tricks: [
      {
        id: 'trick-cone-1',
        title: 'CSA Ratio-x Solver',
        content: 'If r : l = a : b and CSA is given, write π(ax)(bx) = CSA to solve for x^2 in one step.',
      },
    ],
    examples: [
      {
        id: 'ex-cone-1',
        problem: 'Conical tent has r = 7 m, h = 24 m. Canvas area?',
        solution: '7-24-25 triple => l = 25 m. CSA = (22/7) × 7 × 25 = 550 m^2.',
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

const TAG_CUBE = { id: 'tag-3d-cube', name: 'Cube', slug: 'cube' };
const TAG_CUBOID = { id: 'tag-3d-cuboid', name: 'Cuboid', slug: 'cuboid' };
const TAG_CYL = { id: 'tag-3d-cylinder', name: 'Cylinder', slug: 'cylinder' };
const TAG_CONE = { id: 'tag-3d-cone', name: 'Cone', slug: 'cone' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Cube (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph35-cube-1',
    topic_id: NODE_CUBE,
    question_text: 'The total surface area of a cube is 150 cm². Find its volume.',
    options: ['100 cm³', '125 cm³', '150 cm³', '216 cm³'],
    correctIndex: 1,
    explanation: '6a² = 150 => a² = 25 => a = 5 cm. Volume = 5³ = 125 cm³.',
    difficulty: 'easy',
    tags: [TAG_CUBE],
  }),
  makeQuestion({
    id: 'ph35-cube-2',
    topic_id: NODE_CUBE,
    question_text: 'The space diagonal of a cube is 8√3 cm. Find its total surface area.',
    options: ['256 cm²', '320 cm²', '384 cm²', '512 cm²'],
    correctIndex: 2,
    explanation: 'a√3 = 8√3 => a = 8 cm. TSA = 6 × 8² = 6 × 64 = 384 cm².',
    difficulty: 'easy',
    tags: [TAG_CUBE],
  }),
  makeQuestion({
    id: 'ph35-cube-3',
    topic_id: NODE_CUBE,
    question_text: 'Three solid cubes of edges 3 cm, 4 cm, and 5 cm are melted and recast into a single large cube. Find the edge of the new cube.',
    options: ['6 cm', '7 cm', '8 cm', '9 cm'],
    correctIndex: 0,
    explanation: 'New volume = 3³ + 4³ + 5³ = 27 + 64 + 125 = 216 cm³ => edge = 6 cm.',
    difficulty: 'easy',
    tags: [TAG_CUBE],
  }),
  makeQuestion({
    id: 'ph35-cube-4',
    topic_id: NODE_CUBE,
    question_text: 'How many small cubes of side 2 cm can be cut from a solid cube of side 8 cm?',
    options: ['16', '32', '64', '128'],
    correctIndex: 2,
    explanation: 'Number of cubes = (8 / 2)³ = 4³ = 64.',
    difficulty: 'easy',
    tags: [TAG_CUBE],
  }),
  makeQuestion({
    id: 'ph35-cube-pyq-1',
    topic_id: NODE_CUBE,
    question_text: 'If the edge of a cube is increased by 50%, by what percentage does its surface area increase?',
    options: ['100%', '125%', '150%', '237.5%'],
    correctIndex: 1,
    explanation: 'Surface area scales as a²: 50 + 50 + (50 × 50)/100 = 125%.',
    difficulty: 'easy',
    tags: [TAG_CUBE, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph35-cube-pyq-2',
    topic_id: NODE_CUBE,
    question_text: 'Two cubes of side 6 cm each are joined end to end. Find the total surface area of the resulting cuboid.',
    options: ['324 cm²', '360 cm²', '396 cm²', '432 cm²'],
    correctIndex: 1,
    explanation: '10 exposed faces of area 6² each: TSA = 10 × 36 = 360 cm².',
    difficulty: 'easy',
    tags: [TAG_CUBE, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Cuboid (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph35-cuboid-1',
    topic_id: NODE_CUBOID,
    question_text: 'Find the length of the longest rod that can be placed inside a room of dimensions 12 m × 9 m × 8 m.',
    options: ['15 m', '16 m', '17 m', '19 m'],
    correctIndex: 2,
    explanation: 'Space diagonal = sqrt(12² + 9² + 8²) = sqrt(144 + 81 + 64) = sqrt(289) = 17 m.',
    difficulty: 'easy',
    tags: [TAG_CUBOID],
  }),
  makeQuestion({
    id: 'ph35-cuboid-2',
    topic_id: NODE_CUBOID,
    question_text: 'The dimensions of a cuboid are 10 cm × 8 cm × 5 cm. Find its total surface area.',
    options: ['300 cm²', '320 cm²', '340 cm²', '400 cm²'],
    correctIndex: 2,
    explanation: 'TSA = 2(10×8 + 8×5 + 5×10) = 2(80 + 40 + 50) = 340 cm².',
    difficulty: 'easy',
    tags: [TAG_CUBOID],
  }),
  makeQuestion({
    id: 'ph35-cuboid-3',
    topic_id: NODE_CUBOID,
    question_text: 'The areas of three adjacent faces of a cuboid are 12 cm², 15 cm², and 20 cm². Find the volume of the cuboid.',
    options: ['45 cm³', '50 cm³', '60 cm³', '75 cm³'],
    correctIndex: 2,
    explanation: 'Volume = sqrt(12 × 15 × 20) = sqrt(3600) = 60 cm³.',
    difficulty: 'medium',
    tags: [TAG_CUBOID],
  }),
  makeQuestion({
    id: 'ph35-cuboid-4',
    topic_id: NODE_CUBOID,
    question_text: 'A room is 8 m long, 6 m wide, and 4 m high. Find the area of its four walls.',
    options: ['96 m²', '104 m²', '112 m²', '128 m²'],
    correctIndex: 2,
    explanation: 'Area of 4 walls = 2(L + B) × H = 2(8 + 6) × 4 = 28 × 4 = 112 m².',
    difficulty: 'easy',
    tags: [TAG_CUBOID],
  }),
  makeQuestion({
    id: 'ph35-cuboid-pyq-1',
    topic_id: NODE_CUBOID,
    question_text: 'The length, breadth, and height of a cuboid are in the ratio 3 : 2 : 1 and its volume is 384 cm³. Find its total surface area.',
    options: ['320 cm²', '336 cm²', '352 cm²', '384 cm²'],
    correctIndex: 2,
    explanation: '6x³ = 384 => x³ = 64 => x = 4. Sides = 12, 8, 4 cm. TSA = 2(96 + 32 + 48) = 352 cm².',
    difficulty: 'medium',
    tags: [TAG_CUBOID, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph35-cuboid-pyq-2',
    topic_id: NODE_CUBOID,
    question_text: 'How many bricks of dimensions 20 cm × 10 cm × 5 cm are needed to build a wall 4 m long, 3 m high, and 20 cm thick?',
    options: ['1,800', '2,000', '2,400', '3,000'],
    correctIndex: 2,
    explanation: 'Bricks = (400 × 300 × 20) / (20 × 10 × 5) = 2,400,000 / 1,000 = 2,400.',
    difficulty: 'easy',
    tags: [TAG_CUBOID, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Cylinder (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph35-cyl-1',
    topic_id: NODE_CYL,
    question_text: 'Find the volume of a right circular cylinder of radius 7 cm and height 10 cm. (Use π = 22/7)',
    options: ['1,320 cm³', '1,440 cm³', '1,540 cm³', '1,760 cm³'],
    correctIndex: 2,
    explanation: 'Volume = (22/7) × 7² × 10 = 154 × 10 = 1,540 cm³.',
    difficulty: 'easy',
    tags: [TAG_CYL],
  }),
  makeQuestion({
    id: 'ph35-cyl-2',
    topic_id: NODE_CYL,
    question_text: 'The curved surface area of a cylinder is 440 cm² and its height is 10 cm. Find its radius. (Use π = 22/7)',
    options: ['3.5 cm', '7 cm', '10.5 cm', '14 cm'],
    correctIndex: 1,
    explanation: '2 × (22/7) × r × 10 = 440 => (440/7)r = 440 => r = 7 cm.',
    difficulty: 'easy',
    tags: [TAG_CYL],
  }),
  makeQuestion({
    id: 'ph35-cyl-3',
    topic_id: NODE_CYL,
    question_text: 'Find the total surface area of a solid cylinder of radius 7 cm and height 13 cm. (Use π = 22/7)',
    options: ['660 cm²', '770 cm²', '880 cm²', '924 cm²'],
    correctIndex: 2,
    explanation: 'TSA = 2πr(r + h) = 2 × (22/7) × 7 × (7 + 13) = 44 × 20 = 880 cm².',
    difficulty: 'easy',
    tags: [TAG_CYL],
  }),
  makeQuestion({
    id: 'ph35-cyl-4',
    topic_id: NODE_CYL,
    question_text: 'A rectangular sheet of paper 44 cm × 18 cm is rolled along its 44 cm length to form a cylinder. Find the volume of the cylinder. (Use π = 22/7)',
    options: ['2,464 cm³', '2,640 cm³', '2,772 cm³', '2,940 cm³'],
    correctIndex: 2,
    explanation: '2πr = 44 => r = 7 cm, h = 18 cm. Volume = (22/7) × 7² × 18 = 154 × 18 = 2,772 cm³.',
    difficulty: 'medium',
    tags: [TAG_CYL],
  }),
  makeQuestion({
    id: 'ph35-cyl-pyq-1',
    topic_id: NODE_CYL,
    question_text: 'If the radius of a cylinder is doubled and its height is halved, what happens to its volume?',
    options: ['Remains same', 'Doubled', 'Halved', 'Quadrupled'],
    correctIndex: 1,
    explanation: 'V_new = π(2r)²(h/2) = 2πr²h, so the volume is doubled.',
    difficulty: 'easy',
    tags: [TAG_CYL, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph35-cyl-pyq-2',
    topic_id: NODE_CYL,
    question_text: 'The radii of two cylinders are in the ratio 2 : 3 and their heights are in the ratio 5 : 4. Find the ratio of their volumes.',
    options: ['4 : 9', '5 : 9', '5 : 6', '10 : 9'],
    correctIndex: 1,
    explanation: 'V1 : V2 = (2² × 5) : (3² × 4) = 20 : 36 = 5 : 9.',
    difficulty: 'easy',
    tags: [TAG_CYL, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Cone (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph35-cone-1',
    topic_id: NODE_CONE,
    question_text: 'A right circular cone has base radius 6 cm and height 8 cm. Find its curved surface area.',
    options: ['48π cm²', '60π cm²', '80π cm²', '96π cm²'],
    correctIndex: 1,
    explanation: 'Slant height l = sqrt(6² + 8²) = 10 cm. CSA = πrl = π × 6 × 10 = 60π cm².',
    difficulty: 'easy',
    tags: [TAG_CONE],
  }),
  makeQuestion({
    id: 'ph35-cone-2',
    topic_id: NODE_CONE,
    question_text: 'Find the volume of a cone of radius 7 cm and height 12 cm. (Use π = 22/7)',
    options: ['462 cm³', '616 cm³', '770 cm³', '1,848 cm³'],
    correctIndex: 1,
    explanation: 'Volume = (1/3) × (22/7) × 7² × 12 = 154 × 4 = 616 cm³.',
    difficulty: 'easy',
    tags: [TAG_CONE],
  }),
  makeQuestion({
    id: 'ph35-cone-3',
    topic_id: NODE_CONE,
    question_text: 'A conical tent has base radius 7 m and height 24 m. Find the area of canvas required to make the tent. (Use π = 22/7)',
    options: ['440 m²', '528 m²', '550 m²', '704 m²'],
    correctIndex: 2,
    explanation: 'l = sqrt(7² + 24²) = 25 m. Canvas area = CSA = (22/7) × 7 × 25 = 550 m².',
    difficulty: 'easy',
    tags: [TAG_CONE],
  }),
  makeQuestion({
    id: 'ph35-cone-4',
    topic_id: NODE_CONE,
    question_text: 'A solid cylinder and a cone have the same base radius and the same height. Find the ratio of the volume of the cylinder to that of the cone.',
    options: ['1 : 3', '2 : 1', '3 : 1', '3 : 2'],
    correctIndex: 2,
    explanation: 'V_cyl : V_cone = πr²h : (1/3)πr²h = 3 : 1.',
    difficulty: 'easy',
    tags: [TAG_CONE],
  }),
  makeQuestion({
    id: 'ph35-cone-pyq-1',
    topic_id: NODE_CONE,
    question_text: 'The radius and slant height of a cone are in the ratio 4 : 7. If its curved surface area is 792 cm², find its radius. (Use π = 22/7)',
    options: ['8 cm', '12 cm', '16 cm', '21 cm'],
    correctIndex: 1,
    explanation: '(22/7) × (4x) × (7x) = 792 => 88x² = 792 => x² = 9 => x = 3. Radius = 4 × 3 = 12 cm.',
    difficulty: 'medium',
    tags: [TAG_CONE, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph35-cone-pyq-2',
    topic_id: NODE_CONE,
    question_text: 'A solid metallic cylinder of radius 3 cm and height 4 cm is melted and recast into a cone of base radius 6 cm. Find the height of the cone.',
    options: ['2 cm', '3 cm', '4 cm', '6 cm'],
    correctIndex: 1,
    explanation: 'π × 3² × 4 = (1/3) × π × 6² × h => 36 = 12h => h = 3 cm.',
    difficulty: 'medium',
    tags: [TAG_CONE, TAG_PYQ],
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

console.log(`Phase 35 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
