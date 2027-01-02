import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_LA = 'a2ffb0ab-5c93-52ab-9934-7b169badc0fc';
const NODE_TRI = 'ddd096fe-7735-5a16-861b-025de043f96d';
const NODE_CONG = '127bf9d4-c02d-57d3-be24-f914cb0f4fdf';
const NODE_SIM = '897e3eed-1fce-5617-8a7a-54ac65eb7428';
const NODE_QUAD = '918e1b27-c100-5257-b516-fc46886b925d';

const LESSONS = [
  {
    id: 'lesson-quant-lines-angles',
    course_node_id: NODE_LA,
    title: 'Lines & Angles: Complements, Supplements & Transversals',
    slug: 'lines-and-angles',
    summary: 'Master complementary/supplementary relations, vertically opposite angles, and parallel-line transversal angle pairs.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-la-1',
        title: 'Complementary, Supplementary & Vertically Opposite',
        content: 'Complementary angles sum to 90° (complement of x is 90 - x). Supplementary angles sum to 180° (supplement of x is 180 - x). Vertically opposite angles formed by intersecting lines are ALWAYS equal.',
      },
      {
        id: 'sec-la-2',
        title: 'Parallel Lines & Transversal Rules',
        content: 'When a transversal cuts two parallel lines: Corresponding angles are EQUAL; Alternate interior/exterior angles are EQUAL; Co-interior (allied) angles on the same side sum to 180°.',
      },
    ],
    methods: [
      {
        id: 'meth-la-1',
        name: 'Linear Equation Setup for Angle Ratios',
        description: 'For complementary or supplementary ratios a : b, equate (a + b) units to 90° or 180° directly without introducing x.',
      },
    ],
    tricks: [
      {
        id: 'trick-la-1',
        title: 'Supplement − Complement = 90°',
        content: 'For ANY angle θ, (180° - θ) - (90° - θ) is ALWAYS 90°!',
      },
    ],
    examples: [
      {
        id: 'ex-la-1',
        problem: 'Supplement of an angle is 3 times its complement. Find the angle.',
        solution: '180 - x = 3(90 - x) => 180 - x = 270 - 3x => 2x = 90 => x = 45°.',
      },
    ],
  },
  {
    id: 'lesson-quant-triangles',
    course_node_id: NODE_TRI,
    title: 'Triangles: Inequality, Exterior Angle & Centres',
    slug: 'triangles',
    summary: 'Apply triangle inequality, exterior-angle theorem, and angle formulas for Incentre, Circumcentre, and Orthocentre.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-tri-1',
        title: 'Triangle Inequality & Exterior Angle',
        content: 'Three sides a, b, c form a triangle iff sum of any two > third (|a - b| < c < a + b). Exterior angle at any vertex equals the sum of the two opposite interior angles.',
      },
      {
        id: 'sec-tri-2',
        title: 'Incentre vs Circumcentre Angles',
        content: 'Incentre I (internal angle bisectors): ∠BIC = 90° + ∠A / 2. Circumcentre O (perpendicular bisectors): ∠BOC = 2 × ∠A (in acute triangles). Orthocentre H: ∠BHC = 180° - ∠A.',
      },
    ],
    methods: [
      {
        id: 'meth-tri-1',
        name: 'Quick Inequality Check',
        description: 'To check if (a, b, c) can form a triangle, simply test if (smallest + middle) > largest.',
      },
    ],
    tricks: [
      {
        id: 'trick-tri-1',
        title: 'External Bisector Angle',
        content: 'If external bisectors of ∠B and ∠C meet at E, then ∠BEC = 90° - ∠A / 2.',
      },
    ],
    examples: [
      {
        id: 'ex-tri-1',
        problem: 'In △ABC, ∠A = 50° and internal bisectors of ∠B, ∠C meet at I. Find ∠BIC.',
        solution: '∠BIC = 90° + 50°/2 = 90° + 25° = 115°.',
      },
    ],
  },
  {
    id: 'lesson-quant-congruence',
    course_node_id: NODE_CONG,
    title: 'Congruence: SSS, SAS, ASA, AAS, RHS & CPCT',
    slug: 'congruence',
    summary: 'Identify valid congruence criteria, avoid the AAA/SSA traps, and match corresponding vertices using CPCT.',
    duration_minutes: 11,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cong-1',
        title: 'Valid Congruence Criteria',
        content: 'Two triangles are congruent (identical in shape AND size) under SSS, SAS (included angle), ASA, AAS, or RHS (Right angle, Hypotenuse, Side). Note: AAA only gives SIMILARITY, not congruence!',
      },
      {
        id: 'sec-cong-2',
        title: 'Vertex Order & CPCT',
        content: 'In △ABC ≅ △PQR, vertex order is sacred: A ↔ P, B ↔ Q, C ↔ R. By CPCT, AB = PQ, BC = QR, AC = PR, and ∠A = ∠P, ∠B = ∠Q, ∠C = ∠R.',
      },
    ],
    methods: [
      {
        id: 'meth-cong-1',
        name: 'Positional Vertex Mapping',
        description: 'Write the two triangle names stacked vertically (ABC over PQR) so corresponding sides and angles align 1-to-1.',
      },
    ],
    tricks: [
      {
        id: 'trick-cong-1',
        title: 'Equal Perimeters & Areas',
        content: 'Congruent triangles always have equal perimeters and equal areas; use known sides of one to find missing sides of the other.',
      },
    ],
    examples: [
      {
        id: 'ex-cong-1',
        problem: 'If △ABC ≅ △DEF with perimeter 28 cm, DE = 8 cm, EF = 11 cm, find AC.',
        solution: 'AC = DF = 28 - (8 + 11) = 9 cm.',
      },
    ],
  },
  {
    id: 'lesson-quant-similarity',
    course_node_id: NODE_SIM,
    title: 'Similarity: Thales (BPT) & Area-Square Scaling',
    slug: 'similarity',
    summary: 'Use AA/SAS/SSS similarity, Basic Proportionality Theorem (DE || BC), and the Area = (Side)^2 theorem.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sim-1',
        title: 'Side, Perimeter & Area Scaling',
        content: 'If △ABC ~ △PQR with side ratio k = AB/PQ, then Perimeter ratio = k, Altitude/Median ratio = k, and Area(△ABC) / Area(△PQR) = k^2.',
      },
      {
        id: 'sec-sim-2',
        title: 'Basic Proportionality Theorem (Thales)',
        content: 'If DE || BC in △ABC (D on AB, E on AC), then AD/DB = AE/EC, AND △ADE ~ △ABC so DE/BC = AD/AB (use full side AB, NOT DB, when finding DE!).',
      },
    ],
    methods: [
      {
        id: 'meth-sim-1',
        name: 'Square-Root Area-to-Side Bridge',
        description: 'When given Area1 : Area2, immediately take the square root to get the linear side/perimeter ratio before solving for any side.',
      },
    ],
    tricks: [
      {
        id: 'trick-sim-1',
        title: 'DE || BC Denominator Trap',
        content: 'For AD/DB = AE/EC use the segment DB; for DE/BC ALWAYS use the full side AB = AD + DB!',
      },
    ],
    examples: [
      {
        id: 'ex-sim-1',
        problem: 'In △ABC, DE || BC, AD = 4 cm, DB = 5 cm, BC = 18 cm. Find DE.',
        solution: 'DE / BC = AD / AB = 4 / (4 + 5) = 4 / 9 => DE = (4/9) × 18 = 8 cm.',
      },
    ],
  },
  {
    id: 'lesson-quant-quadrilaterals',
    course_node_id: NODE_QUAD,
    title: 'Quadrilaterals: Parallelogram, Rhombus, Trapezium & Cyclic Rules',
    slug: 'quadrilaterals',
    summary: 'Distinguish diagonal properties across squares, rectangles, rhombi, and trapezia, and apply cyclic-quadrilateral angle rules.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-quad-1',
        title: 'Diagonal & Angle Hierarchy',
        content: 'Parallelogram: opposite sides/angles equal, adjacent angles sum to 180°, diagonals bisect. Rectangle: diagonals equal. Rhombus: diagonals perpendicular. Square: diagonals BOTH equal AND perpendicular.',
      },
      {
        id: 'sec-quad-2',
        title: 'Cyclic Quadrilateral & Trapezium Median',
        content: 'In a cyclic quadrilateral (all 4 vertices on a circle), opposite angles sum to 180°. In a trapezium with parallel sides a and b, the line joining midpoints of non-parallel sides = (a + b) / 2.',
      },
    ],
    methods: [
      {
        id: 'meth-quad-1',
        name: 'Half-Diagonal Right Triangle (Rhombus)',
        description: 'Since rhombus diagonals bisect at 90°, side = sqrt((d1/2)^2 + (d2/2)^2).',
      },
    ],
    tricks: [
      {
        id: 'trick-quad-1',
        title: 'Angle Sum = 360°',
        content: 'For any quadrilateral with angle ratio a:b:c:d, 1 unit = 360° / (a + b + c + d).',
      },
    ],
    examples: [
      {
        id: 'ex-quad-1',
        problem: 'Diagonals of a rhombus are 12 cm and 16 cm. Find its side.',
        solution: 'Half-diagonals are 6 cm and 8 cm => side = sqrt(6^2 + 8^2) = 10 cm.',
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

const TAG_LA = { id: 'tag-lines-angles', name: 'Lines and Angles', slug: 'lines-and-angles' };
const TAG_TRI = { id: 'tag-triangles', name: 'Triangles', slug: 'triangles' };
const TAG_CONG = { id: 'tag-congruence', name: 'Congruence', slug: 'congruence' };
const TAG_SIM = { id: 'tag-similarity', name: 'Similarity', slug: 'similarity' };
const TAG_QUAD = { id: 'tag-quadrilaterals', name: 'Quadrilaterals', slug: 'quadrilaterals' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Lines and Angles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph31-la-1',
    topic_id: NODE_LA,
    question_text: 'An angle is 24° more than its complement. Find the measure of the angle.',
    options: ['33°', '57°', '66°', '72°'],
    correctIndex: 1,
    explanation: 'x + (x - 24) = 90 => 2x = 114 => x = 57°.',
    difficulty: 'easy',
    tags: [TAG_LA],
  }),
  makeQuestion({
    id: 'ph31-la-2',
    topic_id: NODE_LA,
    question_text: 'Two supplementary angles are in the ratio 4 : 5. Find the larger angle.',
    options: ['80°', '90°', '100°', '120°'],
    correctIndex: 2,
    explanation: '4 + 5 = 9 units = 180° => 1 unit = 20°. Larger angle = 5 × 20° = 100°.',
    difficulty: 'easy',
    tags: [TAG_LA],
  }),
  makeQuestion({
    id: 'ph31-la-3',
    topic_id: NODE_LA,
    question_text: 'Two parallel lines are cut by a transversal. If the two co-interior angles are (3x + 15)° and (2x + 15)°, find x.',
    options: ['25', '30', '35', '40'],
    correctIndex: 1,
    explanation: 'Co-interior angles sum to 180°: (3x + 15) + (2x + 15) = 180 => 5x = 150 => x = 30.',
    difficulty: 'easy',
    tags: [TAG_LA],
  }),
  makeQuestion({
    id: 'ph31-la-4',
    topic_id: NODE_LA,
    question_text: 'Two straight lines AB and CD intersect at O. If ∠AOC = (3x − 10)° and ∠BOD = (2x + 25)°, find ∠AOC.',
    options: ['85°', '90°', '95°', '105°'],
    correctIndex: 2,
    explanation: 'Vertically opposite angles are equal: 3x - 10 = 2x + 25 => x = 35 => ∠AOC = 3(35) - 10 = 95°.',
    difficulty: 'easy',
    tags: [TAG_LA],
  }),
  makeQuestion({
    id: 'ph31-la-pyq-1',
    topic_id: NODE_LA,
    question_text: 'If the supplement of an angle is 3 times its complement, find the angle.',
    options: ['30°', '45°', '60°', '75°'],
    correctIndex: 1,
    explanation: '180 - x = 3(90 - x) => 180 - x = 270 - 3x => 2x = 90 => x = 45°.',
    difficulty: 'easy',
    tags: [TAG_LA, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph31-la-pyq-2',
    topic_id: NODE_LA,
    question_text: 'If two parallel lines are intersected by a transversal and one alternate interior angle is 68°, what is the measure of the other alternate interior angle?',
    options: ['22°', '68°', '112°', '136°'],
    correctIndex: 1,
    explanation: 'Alternate interior angles between parallel lines are equal, so the other angle is 68°.',
    difficulty: 'easy',
    tags: [TAG_LA, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Triangles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph31-tri-1',
    topic_id: NODE_TRI,
    question_text: 'Which of the following sets of side lengths CANNOT form a triangle?',
    options: ['3, 4, 5', '5, 12, 13', '3, 4, 8', '6, 7, 10'],
    correctIndex: 2,
    explanation: 'Triangle inequality requires sum of two smaller sides > largest side. For (3, 4, 8): 3 + 4 = 7 < 8, so it cannot form a triangle.',
    difficulty: 'easy',
    tags: [TAG_TRI],
  }),
  makeQuestion({
    id: 'ph31-tri-2',
    topic_id: NODE_TRI,
    question_text: 'In △ABC, ∠A = 50° and the internal bisectors of ∠B and ∠C meet at incentre I. Find ∠BIC.',
    options: ['105°', '115°', '125°', '130°'],
    correctIndex: 1,
    explanation: '∠BIC = 90° + ∠A / 2 = 90° + 50°/2 = 115°.',
    difficulty: 'easy',
    tags: [TAG_TRI],
  }),
  makeQuestion({
    id: 'ph31-tri-3',
    topic_id: NODE_TRI,
    question_text: 'In △ABC, side BC is produced to D. If ∠ACD = 125° and ∠A = 55°, find ∠B.',
    options: ['55°', '65°', '70°', '75°'],
    correctIndex: 2,
    explanation: 'Exterior angle ∠ACD = ∠A + ∠B => 125° = 55° + ∠B => ∠B = 70°.',
    difficulty: 'easy',
    tags: [TAG_TRI],
  }),
  makeQuestion({
    id: 'ph31-tri-4',
    topic_id: NODE_TRI,
    question_text: 'In an isosceles triangle, the vertical angle is 80°. Find the measure of each base angle.',
    options: ['40°', '50°', '60°', '80°'],
    correctIndex: 1,
    explanation: 'Base angles are equal: (180° - 80°) / 2 = 50°.',
    difficulty: 'easy',
    tags: [TAG_TRI],
  }),
  makeQuestion({
    id: 'ph31-tri-pyq-1',
    topic_id: NODE_TRI,
    question_text: 'In △ABC, O is the circumcentre and ∠BAC = 55°. Find ∠BOC.',
    options: ['95°', '105°', '110°', '125°'],
    correctIndex: 2,
    explanation: 'Angle at circumcentre is twice the angle at the vertex: ∠BOC = 2 × 55° = 110°.',
    difficulty: 'easy',
    tags: [TAG_TRI, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph31-tri-pyq-2',
    topic_id: NODE_TRI,
    question_text: 'The angles of a triangle are in the ratio 2 : 3 : 4. Find the largest angle.',
    options: ['60°', '70°', '80°', '90°'],
    correctIndex: 2,
    explanation: '2 + 3 + 4 = 9 units = 180° => 1 unit = 20°. Largest angle = 4 × 20° = 80°.',
    difficulty: 'easy',
    tags: [TAG_TRI, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Congruence (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph31-cong-1',
    topic_id: NODE_CONG,
    question_text: 'Which of the following is NOT a valid criterion for congruence of two triangles?',
    options: ['SSS', 'SAS', 'ASA', 'AAA'],
    correctIndex: 3,
    explanation: 'AAA guarantees similarity (same shape), NOT congruence (same size).',
    difficulty: 'easy',
    tags: [TAG_CONG],
  }),
  makeQuestion({
    id: 'ph31-cong-2',
    topic_id: NODE_CONG,
    question_text: 'If △ABC ≅ △PQR, AB = 5 cm, ∠B = 60°, and BC = 7 cm, what is the length of QR?',
    options: ['5 cm', '6 cm', '7 cm', '12 cm'],
    correctIndex: 2,
    explanation: 'By CPCT, BC corresponds to QR, so QR = BC = 7 cm.',
    difficulty: 'easy',
    tags: [TAG_CONG],
  }),
  makeQuestion({
    id: 'ph31-cong-3',
    topic_id: NODE_CONG,
    question_text: 'In two right triangles △ABC and △DEF, ∠B = ∠E = 90°, hypotenuse AC = DF, and AB = DE. Which congruence rule applies?',
    options: ['SAS', 'ASA', 'RHS', 'SSS'],
    correctIndex: 2,
    explanation: 'Right angle (90°), equal Hypotenuse (AC = DF), and equal Side (AB = DE) satisfy the RHS congruence rule.',
    difficulty: 'easy',
    tags: [TAG_CONG],
  }),
  makeQuestion({
    id: 'ph31-cong-4',
    topic_id: NODE_CONG,
    question_text: 'If △XYZ ≅ △LMN with ∠X = 45° and ∠M = 65°, find ∠Z.',
    options: ['45°', '65°', '70°', '110°'],
    correctIndex: 2,
    explanation: 'By CPCT, ∠Y = ∠M = 65°. Therefore ∠Z = 180° - (45° + 65°) = 70°.',
    difficulty: 'easy',
    tags: [TAG_CONG],
  }),
  makeQuestion({
    id: 'ph31-cong-pyq-1',
    topic_id: NODE_CONG,
    question_text: 'If △ABC ≅ △DEF, the perimeter of △ABC is 28 cm, DE = 8 cm, and EF = 11 cm, find AC.',
    options: ['7 cm', '8 cm', '9 cm', '10 cm'],
    correctIndex: 2,
    explanation: 'Perimeter of △DEF = 28 cm, so AC = DF = 28 - (8 + 11) = 9 cm.',
    difficulty: 'easy',
    tags: [TAG_CONG, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph31-cong-pyq-2',
    topic_id: NODE_CONG,
    question_text: 'If △PQR ≅ △XYZ, which angle of △XYZ is equal to ∠QRP?',
    options: ['∠XYZ', '∠YXZ', '∠YZX', '∠ZXY'],
    correctIndex: 2,
    explanation: 'Vertex correspondence P↔X, Q↔Y, R↔Z gives ∠QRP = ∠YZX.',
    difficulty: 'easy',
    tags: [TAG_CONG, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Similarity (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph31-sim-1',
    topic_id: NODE_SIM,
    question_text: 'If △ABC ~ △PQR and AB : PQ = 3 : 5, find the ratio of Area(△ABC) : Area(△PQR).',
    options: ['3 : 5', '9 : 25', '6 : 10', '27 : 125'],
    correctIndex: 1,
    explanation: 'Ratio of areas of similar triangles equals the square of the ratio of corresponding sides: 3² : 5² = 9 : 25.',
    difficulty: 'easy',
    tags: [TAG_SIM],
  }),
  makeQuestion({
    id: 'ph31-sim-2',
    topic_id: NODE_SIM,
    question_text: 'In △ABC, DE || BC where D is on AB and E is on AC. If AD = 3 cm, DB = 6 cm, and AE = 4 cm, find EC.',
    options: ['6 cm', '8 cm', '10 cm', '12 cm'],
    correctIndex: 1,
    explanation: 'By Thales theorem (BPT), AD / DB = AE / EC => 3 / 6 = 4 / EC => EC = 8 cm.',
    difficulty: 'easy',
    tags: [TAG_SIM],
  }),
  makeQuestion({
    id: 'ph31-sim-3',
    topic_id: NODE_SIM,
    question_text: 'The perimeters of two similar triangles are 24 cm and 36 cm. If one side of the first triangle is 8 cm, find the corresponding side of the second triangle.',
    options: ['10 cm', '12 cm', '14 cm', '18 cm'],
    correctIndex: 1,
    explanation: 'Ratio of sides = ratio of perimeters = 24 : 36 = 2 : 3. Thus 8 / x = 2 / 3 => x = 12 cm.',
    difficulty: 'easy',
    tags: [TAG_SIM],
  }),
  makeQuestion({
    id: 'ph31-sim-4',
    topic_id: NODE_SIM,
    question_text: 'A vertical pole 6 m high casts a shadow 4 m long. At the same time, a tower casts a shadow 28 m long. Find the height of the tower.',
    options: ['36 m', '40 m', '42 m', '48 m'],
    correctIndex: 2,
    explanation: 'By similar triangles: 6 / 4 = H / 28 => H = 6 × 7 = 42 m.',
    difficulty: 'easy',
    tags: [TAG_SIM],
  }),
  makeQuestion({
    id: 'ph31-sim-pyq-1',
    topic_id: NODE_SIM,
    question_text: '△ABC ~ △DEF and their areas are 64 cm² and 121 cm² respectively. If EF = 15.4 cm, find BC.',
    options: ['10.4 cm', '11.2 cm', '12.1 cm', '12.8 cm'],
    correctIndex: 1,
    explanation: 'BC / EF = sqrt(64 / 121) = 8 / 11 => BC = (8 / 11) × 15.4 = 8 × 1.4 = 11.2 cm.',
    difficulty: 'medium',
    tags: [TAG_SIM, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph31-sim-pyq-2',
    topic_id: NODE_SIM,
    question_text: 'In △ABC, DE || BC with D on AB and E on AC. If AD = 4 cm, DB = 5 cm, and BC = 18 cm, find DE.',
    options: ['6 cm', '8 cm', '10 cm', '12 cm'],
    correctIndex: 1,
    explanation: '△ADE ~ △ABC => DE / BC = AD / AB = 4 / (4 + 5) = 4 / 9 => DE = (4/9) × 18 = 8 cm.',
    difficulty: 'medium',
    tags: [TAG_SIM, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Quadrilaterals (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph31-quad-1',
    topic_id: NODE_QUAD,
    question_text: 'The angles of a quadrilateral are in the ratio 1 : 2 : 3 : 4. Find the largest angle.',
    options: ['108°', '120°', '144°', '160°'],
    correctIndex: 2,
    explanation: '1 + 2 + 3 + 4 = 10 units = 360° => 1 unit = 36°. Largest angle = 4 × 36° = 144°.',
    difficulty: 'easy',
    tags: [TAG_QUAD],
  }),
  makeQuestion({
    id: 'ph31-quad-2',
    topic_id: NODE_QUAD,
    question_text: 'In a parallelogram ABCD, ∠A = 70°. Find ∠B.',
    options: ['70°', '90°', '110°', '140°'],
    correctIndex: 2,
    explanation: 'Adjacent angles of a parallelogram are supplementary: ∠B = 180° - 70° = 110°.',
    difficulty: 'easy',
    tags: [TAG_QUAD],
  }),
  makeQuestion({
    id: 'ph31-quad-3',
    topic_id: NODE_QUAD,
    question_text: 'In a cyclic quadrilateral ABCD, ∠A = 85°. Find the opposite angle ∠C.',
    options: ['85°', '95°', '105°', '115°'],
    correctIndex: 1,
    explanation: 'Opposite angles of a cyclic quadrilateral sum to 180°: ∠C = 180° - 85° = 95°.',
    difficulty: 'easy',
    tags: [TAG_QUAD],
  }),
  makeQuestion({
    id: 'ph31-quad-4',
    topic_id: NODE_QUAD,
    question_text: 'The diagonals of a rhombus are 12 cm and 16 cm. Find the length of each side of the rhombus.',
    options: ['8 cm', '10 cm', '12 cm', '14 cm'],
    correctIndex: 1,
    explanation: 'Half-diagonals are 6 cm and 8 cm meeting at 90° => side = sqrt(6² + 8²) = 10 cm.',
    difficulty: 'easy',
    tags: [TAG_QUAD],
  }),
  makeQuestion({
    id: 'ph31-quad-pyq-1',
    topic_id: NODE_QUAD,
    question_text: 'If the diagonals of a quadrilateral bisect each other at right angles and are equal in length, the quadrilateral MUST be a:',
    options: ['Rhombus', 'Rectangle', 'Square', 'Trapezium'],
    correctIndex: 2,
    explanation: 'Diagonals that bisect each other at 90° AND are equal in length uniquely characterize a Square.',
    difficulty: 'easy',
    tags: [TAG_QUAD, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph31-quad-pyq-2',
    topic_id: NODE_QUAD,
    question_text: 'In a trapezium ABCD (AB || CD), if AB = 14 cm and CD = 10 cm, find the length of the line segment joining the midpoints of AD and BC.',
    options: ['10 cm', '11 cm', '12 cm', '13 cm'],
    correctIndex: 2,
    explanation: 'The median of a trapezium equals (AB + CD) / 2 = (14 + 10) / 2 = 12 cm.',
    difficulty: 'easy',
    tags: [TAG_QUAD, TAG_PYQ],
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

console.log(`Phase 31 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
