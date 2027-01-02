import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_POLY = '90304dc9-95f3-5cc1-a6db-919b8f8c7239';
const NODE_CIRC = 'a322f24e-55db-5075-bc01-ef9bbc3a20d6';
const NODE_CHORD = 'd507d16e-4e8a-540d-a3e2-f6b6997b5f0a';
const NODE_THM = '9014c783-2953-5bbf-b256-76596d805ed8';

const LESSONS = [
  {
    id: 'lesson-quant-polygons',
    course_node_id: NODE_POLY,
    title: 'Polygons: Interior/Exterior Angles & Diagonals',
    slug: 'polygons',
    summary: 'Compute angle sums, regular polygon side counts via 360°/Exterior, and total diagonals in seconds.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-polyg-1',
        title: 'Angle Sum & Regular Polygon Formulas',
        content: 'For any n-sided polygon: Sum of interior angles = (n - 2) × 180°; Sum of ALL exterior angles = 360° ALWAYS. For a regular polygon: Each exterior angle E = 360° / n, and Interior I = 180° - E.',
      },
      {
        id: 'sec-polyg-2',
        title: 'Number of Diagonals',
        content: 'Total diagonals in an n-sided polygon = n(n - 3) / 2. E.g., Pentagon (5) -> 5, Hexagon (6) -> 9, Octagon (8) -> 20, Decagon (10) -> 35.',
      },
    ],
    methods: [
      {
        id: 'meth-polyg-1',
        name: 'Exterior-Angle-First Side Finder',
        description: 'Always find the exterior angle E = 180° - I FIRST, then divide 360° by E to get n in one mental step.',
      },
    ],
    tricks: [
      {
        id: 'trick-polyg-1',
        title: 'Ratio of Interior to Exterior = k : 1',
        content: 'If I = k × E, then (k + 1)E = 180° => E = 180°/(k + 1), and n = 2(k + 1) directly!',
      },
    ],
    examples: [
      {
        id: 'ex-polyg-1',
        problem: 'Each interior angle of a regular polygon is 144°. Find number of sides.',
        solution: 'Exterior angle = 180° - 144° = 36°. Sides n = 360° / 36° = 10.',
      },
    ],
  },
  {
    id: 'lesson-quant-circles',
    course_node_id: NODE_CIRC,
    title: 'Circles: Chords, Central Angles & Touching Circles',
    slug: 'circles',
    summary: 'Apply perpendicular-from-centre bisection, central-vs-inscribed angle doubling, and external/internal touching distances.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-circ-geom-1',
        title: 'Chord Bisection & Inscribed Angles',
        content: 'A perpendicular from the centre bisects any chord (forming a right triangle with r, d, and c/2). Angle at the centre = 2 × angle at circumference; angle in a semicircle = 90°.',
      },
      {
        id: 'sec-circ-geom-2',
        title: 'Two Circles Touching',
        content: 'Touching EXTERNALLY: distance between centres = r1 + r2. Touching INTERNALLY: distance between centres = |r1 - r2|.',
      },
    ],
    methods: [
      {
        id: 'meth-circ-geom-1',
        name: 'Parallel Chords Distance Split',
        description: 'Find perpendicular distances d1 and d2 of both chords using Pythagoras. Same side of centre => |d1 - d2|; Opposite sides => d1 + d2.',
      },
    ],
    tricks: [
      {
        id: 'trick-circ-geom-1',
        title: '3-4-5 / 6-8-10 Circle Triples',
        content: 'Most chord problems use 6-8-10 or 5-12-13 right triangles between radius, half-chord, and centre distance.',
      },
    ],
    examples: [
      {
        id: 'ex-circ-geom-1',
        problem: 'Parallel chords 12 cm and 16 cm on the same side of a circle of radius 10 cm. Distance between them?',
        solution: 'd1 = sqrt(10^2 - 8^2) = 6 cm; d2 = sqrt(10^2 - 6^2) = 8 cm. Same side => 8 - 6 = 2 cm.',
      },
    ],
  },
  {
    id: 'lesson-quant-chords-tangents',
    course_node_id: NODE_CHORD,
    title: 'Chords & Tangents: Power of a Point, Common Tangents & AST',
    slug: 'chords-and-tangents',
    summary: 'Master PA×PB = PC×PD, PT^2 = PA×PB, Direct/Transverse Common Tangents, and the Alternate Segment Theorem.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ct-1',
        title: 'Intersecting Chords & Tangent-Secant Theorem',
        content: 'Two chords AB and CD intersecting at P (inside or outside): PA × PB = PC × PD. Tangent PT and secant PAB: PT^2 = PA × PB (note PB = PA + AB!).',
      },
      {
        id: 'sec-ct-2',
        title: 'Common Tangents & Alternate Segment Theorem',
        content: 'Direct Common Tangent (DCT) = sqrt(d^2 - (r1 - r2)^2). Transverse Common Tangent (TCT) = sqrt(d^2 - (r1 + r2)^2). Alternate Segment Theorem: angle between tangent and chord equals angle in the alternate segment.',
      },
    ],
    methods: [
      {
        id: 'meth-ct-1',
        name: 'Tangent-Centre Right Triangle',
        description: 'Radius at point of contact is ALWAYS perpendicular to the tangent, so PT = sqrt(OP^2 - r^2), and ∠AOB + ∠APB = 180°.',
      },
    ],
    tricks: [
      {
        id: 'trick-ct-1',
        title: 'Secant Full-Length Reminder',
        content: 'In PT^2 = PA × PB, PB is the ENTIRE secant (PA + AB), never just the inner chord AB!',
      },
    ],
    examples: [
      {
        id: 'ex-ct-1',
        problem: 'Circles of radii 8 cm and 3 cm have centres 13 cm apart. Find Direct Common Tangent.',
        solution: 'DCT = sqrt(13^2 - (8 - 3)^2) = sqrt(169 - 25) = 12 cm.',
      },
    ],
  },
  {
    id: 'lesson-quant-geometrical-theorems',
    course_node_id: NODE_THM,
    title: 'Geometrical Theorems: Bisector, Midpoint, Apollonius & Altitude',
    slug: 'geometrical-theorems',
    summary: 'Apply Angle Bisector Theorem, Midpoint Theorem, Centroid 2:1 division, and right-triangle altitude/median theorems.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-thm-1',
        title: 'Angle Bisector, Midpoint & Centroid Theorems',
        content: 'Internal Angle Bisector AD of ∠A: AB / AC = BD / DC. Midpoint Theorem: segment joining midpoints of two sides is parallel to the third side and HALF its length. Centroid G divides every median in 2 : 1.',
      },
      {
        id: 'sec-thm-2',
        title: 'Right-Triangle Altitude & Apollonius Theorem',
        content: 'In right △ABC (∠B = 90°) with BD ⊥ AC: BD^2 = AD × CD, and median to hypotenuse BD = AC / 2. Apollonius Theorem: AB^2 + AC^2 = 2(AD^2 + BD^2) for median AD.',
      },
    ],
    methods: [
      {
        id: 'meth-thm-1',
        name: 'Right-Triangle Hypotenuse-Median Shortcut',
        description: 'Whenever a triangle\'s sides form a Pythagorean triple (e.g., 6-8-10 or 9-12-15), the median to the largest side is immediately half the hypotenuse.',
      },
    ],
    tricks: [
      {
        id: 'trick-thm-1',
        title: 'Geometric Mean Altitude',
        content: 'When an altitude drops to the hypotenuse splitting it into p and q, altitude h = sqrt(p × q) in one step.',
      },
    ],
    examples: [
      {
        id: 'ex-thm-1',
        problem: 'In right △ABC (∠B = 90°), BD ⊥ AC with AD = 4 cm, CD = 9 cm. Find BD.',
        solution: 'BD^2 = AD × CD = 4 × 9 = 36 => BD = 6 cm.',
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

const TAG_POLY = { id: 'tag-polygons', name: 'Polygons', slug: 'polygons' };
const TAG_CIRC = { id: 'tag-circles', name: 'Circles', slug: 'circles' };
const TAG_CHORD = { id: 'tag-chords-tangents', name: 'Chords and Tangents', slug: 'chords-and-tangents' };
const TAG_THM = { id: 'tag-geometrical-theorems', name: 'Geometrical Theorems', slug: 'geometrical-theorems' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Polygons (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph32-poly-1',
    topic_id: NODE_POLY,
    question_text: 'Find the sum of all interior angles of a regular octagon (8-sided polygon).',
    options: ['900°', '1080°', '1260°', '1440°'],
    correctIndex: 1,
    explanation: 'Sum of interior angles = (n - 2) × 180° = (8 - 2) × 180° = 6 × 180° = 1080°.',
    difficulty: 'easy',
    tags: [TAG_POLY],
  }),
  makeQuestion({
    id: 'ph32-poly-2',
    topic_id: NODE_POLY,
    question_text: 'How many diagonals does a decagon (10-sided polygon) have?',
    options: ['27', '30', '35', '45'],
    correctIndex: 2,
    explanation: 'Diagonals = n(n - 3) / 2 = 10 × 7 / 2 = 35.',
    difficulty: 'easy',
    tags: [TAG_POLY],
  }),
  makeQuestion({
    id: 'ph32-poly-3',
    topic_id: NODE_POLY,
    question_text: 'Each interior angle of a regular polygon is 144°. How many sides does the polygon have?',
    options: ['8', '9', '10', '12'],
    correctIndex: 2,
    explanation: 'Exterior angle = 180° - 144° = 36°. Number of sides = 360° / 36° = 10.',
    difficulty: 'easy',
    tags: [TAG_POLY],
  }),
  makeQuestion({
    id: 'ph32-poly-4',
    topic_id: NODE_POLY,
    question_text: 'A polygon has 27 diagonals. How many sides does it have?',
    options: ['8', '9', '10', '11'],
    correctIndex: 1,
    explanation: 'n(n - 3) / 2 = 27 => n(n - 3) = 54 = 9 × 6 => n = 9 sides.',
    difficulty: 'medium',
    tags: [TAG_POLY],
  }),
  makeQuestion({
    id: 'ph32-poly-pyq-1',
    topic_id: NODE_POLY,
    question_text: 'If each interior angle of a regular polygon is 5 times its exterior angle, find the number of sides of the polygon.',
    options: ['8', '10', '12', '15'],
    correctIndex: 2,
    explanation: 'E + 5E = 180° => E = 30°. Number of sides = 360° / 30° = 12.',
    difficulty: 'easy',
    tags: [TAG_POLY, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph32-poly-pyq-2',
    topic_id: NODE_POLY,
    question_text: 'Find the measure of each exterior angle of a regular hexagon (6-sided polygon).',
    options: ['45°', '60°', '72°', '120°'],
    correctIndex: 1,
    explanation: 'Exterior angle = 360° / 6 = 60°.',
    difficulty: 'easy',
    tags: [TAG_POLY, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Circles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph32-circ-1',
    topic_id: NODE_CIRC,
    question_text: 'A chord of length 16 cm is drawn in a circle of radius 10 cm. Find the perpendicular distance of the chord from the centre.',
    options: ['4 cm', '6 cm', '8 cm', '12 cm'],
    correctIndex: 1,
    explanation: 'Half-chord = 8 cm. Distance = sqrt(10² - 8²) = sqrt(100 - 64) = 6 cm.',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph32-circ-2',
    topic_id: NODE_CIRC,
    question_text: 'In a circle with centre O, an arc AB subtends ∠AOB = 110° at the centre. Find ∠ACB subtended by the same arc on the remaining part of the circle.',
    options: ['50°', '55°', '65°', '70°'],
    correctIndex: 1,
    explanation: 'Angle at circumference = (1/2) × angle at centre = 110° / 2 = 55°.',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph32-circ-3',
    topic_id: NODE_CIRC,
    question_text: 'What is the angle subtended by a diameter at any point on the circumference of a circle?',
    options: ['45°', '60°', '90°', '180°'],
    correctIndex: 2,
    explanation: 'The angle in a semicircle is always 90°.',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph32-circ-4',
    topic_id: NODE_CIRC,
    question_text: 'Two circles of radii 8 cm and 5 cm touch each other externally. Find the distance between their centres.',
    options: ['3 cm', '8 cm', '13 cm', '15 cm'],
    correctIndex: 2,
    explanation: 'When two circles touch externally, distance between centres = r1 + r2 = 8 + 5 = 13 cm.',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph32-circ-pyq-1',
    topic_id: NODE_CIRC,
    question_text: 'Two parallel chords of lengths 12 cm and 16 cm lie on the same side of the centre of a circle of radius 10 cm. Find the distance between the chords.',
    options: ['2 cm', '4 cm', '8 cm', '14 cm'],
    correctIndex: 0,
    explanation: 'Distance of 16 cm chord = sqrt(10² - 8²) = 6 cm. Distance of 12 cm chord = sqrt(10² - 6²) = 8 cm. Same side => 8 - 6 = 2 cm.',
    difficulty: 'medium',
    tags: [TAG_CIRC, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph32-circ-pyq-2',
    topic_id: NODE_CIRC,
    question_text: 'Two circles of radii 9 cm and 4 cm touch each other internally. Find the distance between their centres.',
    options: ['4 cm', '5 cm', '11 cm', '13 cm'],
    correctIndex: 1,
    explanation: 'When two circles touch internally, distance between centres = |r1 - r2| = 9 - 4 = 5 cm.',
    difficulty: 'easy',
    tags: [TAG_CIRC, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Chords and Tangents (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph32-ct-1',
    topic_id: NODE_CHORD,
    question_text: 'From an external point P, a tangent PT is drawn to a circle of radius 5 cm with centre O. If OP = 13 cm, find the length of PT.',
    options: ['8 cm', '10 cm', '12 cm', '15 cm'],
    correctIndex: 2,
    explanation: 'OT ⊥ PT, so PT = sqrt(OP² - OT²) = sqrt(13² - 5²) = 12 cm.',
    difficulty: 'easy',
    tags: [TAG_CHORD],
  }),
  makeQuestion({
    id: 'ph32-ct-2',
    topic_id: NODE_CHORD,
    question_text: 'Two tangents PA and PB from an external point P to a circle with centre O satisfy ∠APB = 70°. Find ∠AOB.',
    options: ['70°', '90°', '110°', '140°'],
    correctIndex: 2,
    explanation: '∠AOB + ∠APB = 180° => ∠AOB = 180° - 70° = 110°.',
    difficulty: 'easy',
    tags: [TAG_CHORD],
  }),
  makeQuestion({
    id: 'ph32-ct-3',
    topic_id: NODE_CHORD,
    question_text: 'Two chords AB and CD of a circle intersect internally at P. If AP = 6 cm, PB = 4 cm, and CP = 3 cm, find PD.',
    options: ['6 cm', '8 cm', '9 cm', '12 cm'],
    correctIndex: 1,
    explanation: 'AP × PB = CP × PD => 6 × 4 = 3 × PD => PD = 24 / 3 = 8 cm.',
    difficulty: 'easy',
    tags: [TAG_CHORD],
  }),
  makeQuestion({
    id: 'ph32-ct-4',
    topic_id: NODE_CHORD,
    question_text: 'A secant PAB and a tangent PT are drawn from an external point P to a circle. If PA = 4 cm and AB = 5 cm, find PT.',
    options: ['5 cm', '6 cm', '7 cm', '8 cm'],
    correctIndex: 1,
    explanation: 'PB = PA + AB = 4 + 5 = 9 cm. PT² = PA × PB = 4 × 9 = 36 => PT = 6 cm.',
    difficulty: 'medium',
    tags: [TAG_CHORD],
  }),
  makeQuestion({
    id: 'ph32-ct-pyq-1',
    topic_id: NODE_CHORD,
    question_text: 'Two circles of radii 8 cm and 3 cm have their centres 13 cm apart. Find the length of their direct common tangent.',
    options: ['10 cm', '11 cm', '12 cm', '14 cm'],
    correctIndex: 2,
    explanation: 'DCT = sqrt(d² - (r1 - r2)²) = sqrt(13² - (8 - 3)²) = sqrt(169 - 25) = 12 cm.',
    difficulty: 'medium',
    tags: [TAG_CHORD, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph32-ct-pyq-2',
    topic_id: NODE_CHORD,
    question_text: 'A tangent at point A on a circle makes an angle of 58° with chord AB. What is the angle subtended by chord AB in the alternate segment?',
    options: ['32°', '58°', '116°', '122°'],
    correctIndex: 1,
    explanation: 'By the Alternate Segment Theorem, the angle between tangent and chord equals the angle subtended by the chord in the alternate segment = 58°.',
    difficulty: 'easy',
    tags: [TAG_CHORD, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Geometrical Theorems (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph32-thm-1',
    topic_id: NODE_THM,
    question_text: 'In a right-angled triangle △ABC (∠B = 90°), AB = 9 cm and BC = 12 cm. Find the length of the median BD to the hypotenuse AC.',
    options: ['6 cm', '7.5 cm', '9 cm', '10.5 cm'],
    correctIndex: 1,
    explanation: 'AC = sqrt(9² + 12²) = 15 cm. Median to hypotenuse = AC / 2 = 7.5 cm.',
    difficulty: 'easy',
    tags: [TAG_THM],
  }),
  makeQuestion({
    id: 'ph32-thm-2',
    topic_id: NODE_THM,
    question_text: 'In △ABC, AD is the internal bisector of ∠A meeting BC at D. If AB = 6 cm, AC = 8 cm, and BD = 3 cm, find DC.',
    options: ['3 cm', '4 cm', '5 cm', '6 cm'],
    correctIndex: 1,
    explanation: 'By Angle Bisector Theorem: AB / AC = BD / DC => 6 / 8 = 3 / DC => DC = 4 cm.',
    difficulty: 'easy',
    tags: [TAG_THM],
  }),
  makeQuestion({
    id: 'ph32-thm-3',
    topic_id: NODE_THM,
    question_text: 'In △ABC, P and Q are the midpoints of AB and AC respectively. If BC = 14 cm, find PQ.',
    options: ['6 cm', '7 cm', '8 cm', '10 cm'],
    correctIndex: 1,
    explanation: 'By the Midpoint Theorem, PQ = BC / 2 = 14 / 2 = 7 cm.',
    difficulty: 'easy',
    tags: [TAG_THM],
  }),
  makeQuestion({
    id: 'ph32-thm-4',
    topic_id: NODE_THM,
    question_text: 'In △ABC, AB = 6 cm, AC = 8 cm, and BC = 10 cm. Find the length of the median AM to side BC.',
    options: ['4 cm', '5 cm', '6 cm', '7 cm'],
    correctIndex: 1,
    explanation: 'By Apollonius Theorem: 6² + 8² = 2(AM² + 5²) => 100 = 2(AM² + 25) => AM² = 25 => AM = 5 cm.',
    difficulty: 'medium',
    tags: [TAG_THM],
  }),
  makeQuestion({
    id: 'ph32-thm-pyq-1',
    topic_id: NODE_THM,
    question_text: 'In △ABC, the centroid G divides the median AD in what ratio (AG : GD)?',
    options: ['1 : 1', '2 : 1', '3 : 1', '3 : 2'],
    correctIndex: 1,
    explanation: 'The centroid of a triangle always divides each median in the ratio 2 : 1 from the vertex.',
    difficulty: 'easy',
    tags: [TAG_THM, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph32-thm-pyq-2',
    topic_id: NODE_THM,
    question_text: 'In a right-angled triangle △ABC (∠B = 90°) with BD ⊥ AC, if AD = 4 cm and CD = 9 cm, find BD.',
    options: ['5 cm', '6 cm', '6.5 cm', '7 cm'],
    correctIndex: 1,
    explanation: 'BD² = AD × CD = 4 × 9 = 36 => BD = 6 cm.',
    difficulty: 'easy',
    tags: [TAG_THM, TAG_PYQ],
    source: 'SSC CPO 2022',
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

console.log(`Phase 32 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
