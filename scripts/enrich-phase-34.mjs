import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_PARA = 'e7ff70b5-8056-58fb-bc8e-c5677c45fc9c';
const NODE_RHOM = 'de45cd04-d4ff-5cb7-b34a-e7183e9f823a';
const NODE_TRAP = '16290568-0805-51e1-b7c2-682950fe03c2';
const NODE_COMP = '9c5ba65b-07ee-51e3-9288-ceb543e99c23';

const LESSONS = [
  {
    id: 'lesson-quant-2d-parallelogram',
    course_node_id: NODE_PARA,
    title: '2D Mensuration — Parallelogram: Base×Height & Diagonal Identity',
    slug: 'parallelogram',
    summary: 'Equate base1×height1 = base2×height2, use ab sinθ, and apply the parallelogram diagonal-side law.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-para-1',
        title: 'Area Formulas & Dual-Height Equivalence',
        content: 'Area = Base × Height = a × b × sinθ. Since the area is fixed, Base_1 × Height_1 = Base_2 × Height_2 — use this to find the second altitude immediately!',
      },
      {
        id: 'sec-para-2',
        title: 'Diagonal-Side Identity & Triangle Split',
        content: 'Each diagonal splits a parallelogram into two congruent triangles (so Area = 2 × Heron-Area(a, b, d)). Also, d1^2 + d2^2 = 2(a^2 + b^2).',
      },
    ],
    methods: [
      {
        id: 'meth-para-1',
        name: 'Area-Bridge Height Finder',
        description: 'Multiply the known side by its corresponding height to get Area, then divide by the other side.',
      },
    ],
    tricks: [
      {
        id: 'trick-para-1',
        title: 'Diagonal Split with Known Triple',
        content: 'When adjacent sides and a diagonal form a known triangle (like 13-14-15), double the triangle area (2 × 84 = 168) instantly.',
      },
    ],
    examples: [
      {
        id: 'ex-para-1',
        problem: 'Sides 12 cm and 9 cm; height on 12 cm side is 6 cm. Height on 9 cm side?',
        solution: '12 × 6 = 9 × h2 => h2 = 72 / 9 = 8 cm.',
      },
    ],
  },
  {
    id: 'lesson-quant-2d-rhombus',
    course_node_id: NODE_RHOM,
    title: '2D Mensuration — Rhombus: Half-Diagonal Triples & Dual Area',
    slug: 'rhombus',
    summary: 'Compute rhombus area from (1/2)d1×d2 or base×height, and link diagonals to side length via Pythagoras.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-rhom-1',
        title: 'Area & Perimeter Formulas',
        content: 'Area = (1/2) × d1 × d2 = Side × Height. Perimeter = 4 × Side.',
      },
      {
        id: 'sec-rhom-2',
        title: 'The 4 Right-Triangle Quadrants',
        content: 'Diagonals bisect each other at 90°, creating 4 congruent right triangles with legs (d1/2), (d2/2), and hypotenuse = Side. So (d1/2)^2 + (d2/2)^2 = Side^2.',
      },
    ],
    methods: [
      {
        id: 'meth-rhom-1',
        name: 'Half-Diagonal Triple Lookup',
        description: 'Halve the given diagonals to spot 3-4-5, 5-12-13, or 8-15-17 triples for instant side length.',
      },
    ],
    tricks: [
      {
        id: 'trick-rhom-1',
        title: 'd1^2 + d2^2 = 4a^2',
        content: 'Need the second diagonal from side a and d1? Use d2 = sqrt(4a^2 - d1^2).',
      },
    ],
    examples: [
      {
        id: 'ex-rhom-1',
        problem: 'Area = 216 cm^2 and d1 = 24 cm. Find side.',
        solution: '(1/2)(24)(d2) = 216 => d2 = 18 cm. Half-diagonals 12 and 9 => side = sqrt(12^2 + 9^2) = 15 cm.',
      },
    ],
  },
  {
    id: 'lesson-quant-2d-trapezium',
    course_node_id: NODE_TRAP,
    title: '2D Mensuration — Trapezium: Parallel Sum & Isosceles Drop',
    slug: 'trapezium',
    summary: 'Apply the trapezium area formula and drop perpendiculars in isosceles trapezia to recover height via Pythagoras.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-trap-1',
        title: 'Core Trapezium Area',
        content: 'Area = (1/2) × (a + b) × h, where a and b are the two PARALLEL sides and h is the perpendicular distance between them.',
      },
      {
        id: 'sec-trap-2',
        title: 'Isosceles Trapezium Height Recovery',
        content: 'When non-parallel sides are equal (each = s) and parallel sides are a and b (b > a), dropping two altitudes leaves two symmetric right triangles with base x = (b - a) / 2, so h = sqrt(s^2 - x^2).',
      },
    ],
    methods: [
      {
        id: 'meth-trap-1',
        name: 'Projection-Height Right Triangle',
        description: 'Compute x = (longer parallel - shorter parallel) / 2, then h = sqrt(slant^2 - x^2), then Area = (1/2)(a + b)h.',
      },
    ],
    tricks: [
      {
        id: 'trick-trap-1',
        title: 'Average Parallel Side × Height',
        content: 'Think of Area as (Median) × Height, where Median = (a + b)/2.',
      },
    ],
    examples: [
      {
        id: 'ex-trap-1',
        problem: 'Parallel sides 20 cm and 10 cm; non-parallel sides 13 cm each. Area?',
        solution: 'x = (20 - 10)/2 = 5 cm => h = sqrt(13^2 - 5^2) = 12 cm. Area = (1/2)(30)(12) = 180 cm^2.',
      },
    ],
  },
  {
    id: 'lesson-quant-2d-composite',
    course_node_id: NODE_COMP,
    title: '2D Mensuration — Composite Figures: Shaded Regions & Cutouts',
    slug: 'composite-figures',
    summary: 'Break complex shapes into clean rectangles, circles, sectors, and squares, and avoid perimeter interior-edge traps.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-comp-1',
        title: 'Additive & Subtractive Area Decomposition',
        content: 'Shaded Area = Outer Shape Area - Unshaded Cutout(s). Group fractional sectors (like 4 quarter-circles, or 3 triangle-corner sectors summing to 180°) into whole or half circles!',
      },
      {
        id: 'sec-comp-2',
        title: 'Outer Boundary Perimeter Rule',
        content: 'When computing the perimeter of a composite shape, sum ONLY the OUTER boundary segments — NEVER include shared internal edges where shapes touch!',
      },
    ],
    methods: [
      {
        id: 'meth-comp-1',
        name: 'Angle-Sum Sector Grouping',
        description: 'For equal-radius sectors at all vertices of a triangle (sum 180°) or quadrilateral (sum 360°), combine them into (1/2)πr^2 or πr^2 directly.',
      },
    ],
    tricks: [
      {
        id: 'trick-comp-1',
        title: 'Square-Minus-Circle r = 7 Anchor',
        content: 'A 14×14 square minus its inscribed circle (r = 7) leaves 196 - 154 = 42 cm^2 (which is (6/7) r^2)!',
      },
    ],
    examples: [
      {
        id: 'ex-comp-1',
        problem: 'Three horses tethered with 7 m ropes at the 3 corners of a triangle. Total grazed area?',
        solution: 'Three angles sum to 180° = 1 semicircle => (1/2) × (22/7) × 7^2 = 77 m^2.',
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

const TAG_PARA = { id: 'tag-2d-parallelogram', name: 'Parallelogram', slug: 'parallelogram' };
const TAG_RHOM = { id: 'tag-2d-rhombus', name: 'Rhombus', slug: 'rhombus' };
const TAG_TRAP = { id: 'tag-2d-trapezium', name: 'Trapezium', slug: 'trapezium' };
const TAG_COMP = { id: 'tag-2d-composite', name: 'Composite Figures', slug: 'composite-figures' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Parallelogram (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph34-para-1',
    topic_id: NODE_PARA,
    question_text: 'The base and corresponding height of a parallelogram are 15 cm and 8 cm respectively. Find its area.',
    options: ['60 cm²', '100 cm²', '120 cm²', '150 cm²'],
    correctIndex: 2,
    explanation: 'Area = Base × Height = 15 × 8 = 120 cm².',
    difficulty: 'easy',
    tags: [TAG_PARA],
  }),
  makeQuestion({
    id: 'ph34-para-2',
    topic_id: NODE_PARA,
    question_text: 'Adjacent sides of a parallelogram are 12 cm and 9 cm. If the distance between the longer sides is 6 cm, find the distance between the shorter sides.',
    options: ['6 cm', '7.5 cm', '8 cm', '9 cm'],
    correctIndex: 2,
    explanation: 'Area = 12 × 6 = 72 cm². Thus 9 × h2 = 72 => h2 = 8 cm.',
    difficulty: 'easy',
    tags: [TAG_PARA],
  }),
  makeQuestion({
    id: 'ph34-para-3',
    topic_id: NODE_PARA,
    question_text: 'Two adjacent sides of a parallelogram are 10 cm and 6 cm, and the angle between them is 30°. Find its area.',
    options: ['25 cm²', '30 cm²', '30√3 cm²', '60 cm²'],
    correctIndex: 1,
    explanation: 'Area = a × b × sin(30°) = 10 × 6 × (1/2) = 30 cm².',
    difficulty: 'medium',
    tags: [TAG_PARA],
  }),
  makeQuestion({
    id: 'ph34-para-4',
    topic_id: NODE_PARA,
    question_text: 'Find the area of a parallelogram whose adjacent sides are 13 cm and 14 cm and one diagonal is 15 cm.',
    options: ['84 cm²', '144 cm²', '168 cm²', '196 cm²'],
    correctIndex: 2,
    explanation: 'The diagonal splits it into two 13-14-15 triangles, each of area 84 cm². Total area = 2 × 84 = 168 cm².',
    difficulty: 'medium',
    tags: [TAG_PARA],
  }),
  makeQuestion({
    id: 'ph34-para-pyq-1',
    topic_id: NODE_PARA,
    question_text: 'The perimeter of a parallelogram is 48 cm. If the height corresponding to a 14 cm base is 8 cm, find the height corresponding to the other side.',
    options: ['9.6 cm', '10.5 cm', '11.2 cm', '12.4 cm'],
    correctIndex: 2,
    explanation: '2(14 + b) = 48 => b = 10 cm. Area = 14 × 8 = 112 cm². Height on 10 cm side = 112 / 10 = 11.2 cm.',
    difficulty: 'medium',
    tags: [TAG_PARA, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph34-para-pyq-2',
    topic_id: NODE_PARA,
    question_text: 'The adjacent sides of a parallelogram are 7 cm and 9 cm, and one diagonal is 8 cm. Find the length of the other diagonal.',
    options: ['10 cm', '12 cm', '14 cm', '16 cm'],
    correctIndex: 2,
    explanation: 'Using d1² + d2² = 2(a² + b²): 8² + d2² = 2(7² + 9²) = 2(49 + 81) = 260 => d2² = 196 => d2 = 14 cm.',
    difficulty: 'medium',
    tags: [TAG_PARA, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Rhombus (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph34-rhom-1',
    topic_id: NODE_RHOM,
    question_text: 'The diagonals of a rhombus are 10 cm and 24 cm. Find its area.',
    options: ['100 cm²', '120 cm²', '140 cm²', '240 cm²'],
    correctIndex: 1,
    explanation: 'Area = (1/2) × 10 × 24 = 120 cm².',
    difficulty: 'easy',
    tags: [TAG_RHOM],
  }),
  makeQuestion({
    id: 'ph34-rhom-2',
    topic_id: NODE_RHOM,
    question_text: 'The diagonals of a rhombus are 16 cm and 30 cm. Find its perimeter.',
    options: ['52 cm', '60 cm', '68 cm', '72 cm'],
    correctIndex: 2,
    explanation: 'Half-diagonals are 8 cm and 15 cm => side = sqrt(8² + 15²) = 17 cm. Perimeter = 4 × 17 = 68 cm.',
    difficulty: 'easy',
    tags: [TAG_RHOM],
  }),
  makeQuestion({
    id: 'ph34-rhom-3',
    topic_id: NODE_RHOM,
    question_text: 'The perimeter of a rhombus is 40 cm and one of its diagonals is 12 cm. Find its area.',
    options: ['72 cm²', '84 cm²', '96 cm²', '108 cm²'],
    correctIndex: 2,
    explanation: 'Side = 40/4 = 10 cm. Half of d1 = 6 cm => half of d2 = sqrt(10² - 6²) = 8 cm => d2 = 16 cm. Area = (1/2) × 12 × 16 = 96 cm².',
    difficulty: 'medium',
    tags: [TAG_RHOM],
  }),
  makeQuestion({
    id: 'ph34-rhom-4',
    topic_id: NODE_RHOM,
    question_text: 'A rhombus has a side of 10 cm and a height of 7 cm. Find its area.',
    options: ['35 cm²', '60 cm²', '70 cm²', '80 cm²'],
    correctIndex: 2,
    explanation: 'Area of a rhombus = Base × Height = 10 × 7 = 70 cm².',
    difficulty: 'easy',
    tags: [TAG_RHOM],
  }),
  makeQuestion({
    id: 'ph34-rhom-pyq-1',
    topic_id: NODE_RHOM,
    question_text: 'The area of a rhombus is 216 cm² and the length of one of its diagonals is 24 cm. Find the length of each side of the rhombus.',
    options: ['12 cm', '15 cm', '18 cm', '20 cm'],
    correctIndex: 1,
    explanation: '(1/2) × 24 × d2 = 216 => d2 = 18 cm. Half-diagonals are 12 cm and 9 cm => side = sqrt(12² + 9²) = 15 cm.',
    difficulty: 'medium',
    tags: [TAG_RHOM, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph34-rhom-pyq-2',
    topic_id: NODE_RHOM,
    question_text: 'The diagonals of a rhombus are in the ratio 3 : 4 and its area is 96 cm². Find its perimeter.',
    options: ['32 cm', '36 cm', '40 cm', '48 cm'],
    correctIndex: 2,
    explanation: '(1/2)(3x)(4x) = 6x² = 96 => x = 4. Diagonals = 12, 16 => half = 6, 8 => side = 10 cm. Perimeter = 40 cm.',
    difficulty: 'medium',
    tags: [TAG_RHOM, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Trapezium (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph34-trap-1',
    topic_id: NODE_TRAP,
    question_text: 'The parallel sides of a trapezium are 14 cm and 18 cm, and the perpendicular distance between them is 9 cm. Find its area.',
    options: ['128 cm²', '144 cm²', '160 cm²', '288 cm²'],
    correctIndex: 1,
    explanation: 'Area = (1/2) × (14 + 18) × 9 = 16 × 9 = 144 cm².',
    difficulty: 'easy',
    tags: [TAG_TRAP],
  }),
  makeQuestion({
    id: 'ph34-trap-2',
    topic_id: NODE_TRAP,
    question_text: 'The area of a trapezium is 180 cm² and its height is 12 cm. If one parallel side is 18 cm, find the other parallel side.',
    options: ['10 cm', '12 cm', '14 cm', '15 cm'],
    correctIndex: 1,
    explanation: '(1/2)(18 + b) × 12 = 180 => 6(18 + b) = 180 => 18 + b = 30 => b = 12 cm.',
    difficulty: 'easy',
    tags: [TAG_TRAP],
  }),
  makeQuestion({
    id: 'ph34-trap-3',
    topic_id: NODE_TRAP,
    question_text: 'In an isosceles trapezium, the parallel sides are 10 cm and 22 cm, and each non-parallel side is 10 cm. Find its area.',
    options: ['112 cm²', '120 cm²', '128 cm²', '144 cm²'],
    correctIndex: 2,
    explanation: 'Projection = (22 - 10)/2 = 6 cm. Height = sqrt(10² - 6²) = 8 cm. Area = (1/2)(10 + 22) × 8 = 128 cm².',
    difficulty: 'medium',
    tags: [TAG_TRAP],
  }),
  makeQuestion({
    id: 'ph34-trap-4',
    topic_id: NODE_TRAP,
    question_text: 'The parallel sides of a trapezium are in the ratio 3 : 5 and the height is 10 cm. If its area is 160 cm², find the longer parallel side.',
    options: ['12 cm', '16 cm', '20 cm', '24 cm'],
    correctIndex: 2,
    explanation: '(1/2)(3x + 5x) × 10 = 40x = 160 => x = 4. Longer parallel side = 5 × 4 = 20 cm.',
    difficulty: 'easy',
    tags: [TAG_TRAP],
  }),
  makeQuestion({
    id: 'ph34-trap-pyq-1',
    topic_id: NODE_TRAP,
    question_text: 'The parallel sides of a trapezium are 20 cm and 10 cm, and its non-parallel sides are both 13 cm. Find the area of the trapezium.',
    options: ['150 cm²', '165 cm²', '180 cm²', '195 cm²'],
    correctIndex: 2,
    explanation: 'Projection = (20 - 10)/2 = 5 cm. Height = sqrt(13² - 5²) = 12 cm. Area = (1/2)(20 + 10) × 12 = 180 cm².',
    difficulty: 'medium',
    tags: [TAG_TRAP, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph34-trap-pyq-2',
    topic_id: NODE_TRAP,
    question_text: 'The area of a trapezium is 105 cm² and its parallel sides are 9 cm and 12 cm. Find the distance between the parallel sides.',
    options: ['8 cm', '9 cm', '10 cm', '12 cm'],
    correctIndex: 2,
    explanation: '(1/2)(9 + 12) × h = 105 => 10.5h = 105 => h = 10 cm.',
    difficulty: 'easy',
    tags: [TAG_TRAP, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Composite Figures (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph34-comp-1',
    topic_id: NODE_COMP,
    question_text: 'A square of side 14 cm has the largest possible circle inscribed in it. Find the area of the region inside the square but outside the circle. (Use π = 22/7)',
    options: ['36 cm²', '42 cm²', '48 cm²', '56 cm²'],
    correctIndex: 1,
    explanation: 'Square area = 14² = 196 cm². Circle radius = 7 cm => area = (22/7)×7² = 154 cm². Outside area = 196 - 154 = 42 cm².',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph34-comp-2',
    topic_id: NODE_COMP,
    question_text: 'A field consists of a rectangle 100 m × 70 m with two semicircles attached externally on the two 70 m sides. Find the total area of the field. (Use π = 22/7)',
    options: ['9,850 m²', '10,450 m²', '10,850 m²', '11,250 m²'],
    correctIndex: 2,
    explanation: 'Rectangle = 7,000 m². Two semicircles (r = 35 m) = 1 circle = (22/7)×35² = 3,850 m². Total = 10,850 m².',
    difficulty: 'medium',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph34-comp-3',
    topic_id: NODE_COMP,
    question_text: 'Four equal circles of radius 7 cm are placed so that each touches two others externally, forming a square of centres of side 14 cm. Find the area enclosed between the four circles. (Use π = 22/7)',
    options: ['28 cm²', '42 cm²', '49 cm²', '56 cm²'],
    correctIndex: 1,
    explanation: 'Square = 14² = 196 cm². Four 90° sectors = 1 full circle (r = 7) = 154 cm². Enclosed area = 196 - 154 = 42 cm².',
    difficulty: 'medium',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph34-comp-4',
    topic_id: NODE_COMP,
    question_text: 'A circle is circumscribed around a square of side 10 cm. Find the area of the circle.',
    options: ['25π cm²', '50π cm²', '75π cm²', '100π cm²'],
    correctIndex: 1,
    explanation: 'Diameter = diagonal of square = 10√2 cm => radius r = 5√2 cm. Area = π(5√2)² = 50π cm².',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph34-comp-pyq-1',
    topic_id: NODE_COMP,
    question_text: 'Three horses are tethered at the three corners of a triangular field of sides 20 m, 34 m, and 42 m with ropes of length 7 m each. Find the total area they can graze. (Use π = 22/7)',
    options: ['66 m²', '77 m²', '88 m²', '154 m²'],
    correctIndex: 1,
    explanation: 'The three corner angles sum to 180° (half a circle). Total grazed area = (1/2) × (22/7) × 7² = 77 m².',
    difficulty: 'medium',
    tags: [TAG_COMP, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph34-comp-pyq-2',
    topic_id: NODE_COMP,
    question_text: 'Find the perimeter of a figure formed by a square of side 14 cm with a semicircle drawn outward on one of its sides. (Use π = 22/7)',
    options: ['56 cm', '60 cm', '64 cm', '78 cm'],
    correctIndex: 2,
    explanation: 'Outer boundary = 3 sides of square + semicircular arc = 3(14) + (22/7)(7) = 42 + 22 = 64 cm.',
    difficulty: 'easy',
    tags: [TAG_COMP, TAG_PYQ],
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

console.log(`Phase 34 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
