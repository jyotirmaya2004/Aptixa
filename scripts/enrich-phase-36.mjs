import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_SPH = 'a06c31df-63ae-5001-88ab-9cd2fda7eba3';
const NODE_HEMI = 'bd6dcc9f-deb4-58da-8c42-64ff22d8ab8b';
const NODE_FRUS = '20643f8d-39b5-56bc-ad04-89fb6acb3bae';
const NODE_CSOL = 'ac0534b6-e3b0-5555-890b-8f2665ccab2b';

const LESSONS = [
  {
    id: 'lesson-quant-3d-sphere',
    course_node_id: NODE_SPH,
    title: '3D Mensuration — Sphere: Volume, Surface Area & Melting Triples',
    slug: 'sphere',
    summary: 'Master sphere TSA (4πr^2) and Volume (4/3 πr^3), lead-shot counting via (R/r)^3, and 6-8-10-12 sphere melting triples.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sph-1',
        title: 'Core Sphere Formulas',
        content: 'For a sphere of radius r: Surface Area = 4πr^2 (no separate CSA/TSA); Volume = (4/3)πr^3. Notice: dV/dr = Surface Area!',
      },
      {
        id: 'sec-sph-2',
        title: 'Melting Spheres & Shot Counting',
        content: 'Number of small spheres of radius r from a big sphere of radius R = (R / r)^3. When spheres of radii r1, r2, r3 melt into one: R^3 = r1^3 + r2^3 + r3^3 (remember 6^3 + 8^3 + 10^3 = 12^3!).',
      },
    ],
    methods: [
      {
        id: 'meth-sph-1',
        name: 'Cube-Ratio Volume Scaling',
        description: 'Since (4/3)π is constant, Volume scales as r^3 and Surface Area scales as r^2 — compare radii directly without plugging π.',
      },
    ],
    tricks: [
      {
        id: 'trick-sph-1',
        title: '6-8-10 = 12 Sphere Triple',
        content: 'Just like 3-4-5 = 6 in cubes, doubling it gives 6^3 + 8^3 + 10^3 = 216 + 512 + 1000 = 1728 = 12^3!',
      },
    ],
    examples: [
      {
        id: 'ex-sph-1',
        problem: 'Three spheres of radii 6, 8, and 10 cm melt into one sphere. Find new radius.',
        solution: 'R^3 = 6^3 + 8^3 + 10^3 = 1728 => R = 12 cm.',
      },
    ],
  },
  {
    id: 'lesson-quant-3d-hemisphere',
    course_node_id: NODE_HEMI,
    title: '3D Mensuration — Hemisphere: 2πr^2 vs 3πr^2 & Hollow Shells',
    slug: 'hemisphere',
    summary: 'Distinguish CSA (2πr^2) from solid TSA (3πr^2), compute cut-sphere area increases, and solve hollow hemispherical shell volumes.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-hemi-1',
        title: 'CSA, TSA & Volume of a Hemisphere',
        content: 'Volume = (2/3)πr^3; Curved Surface Area (CSA) = 2πr^2; Total Surface Area (TSA) = 2πr^2 + πr^2 = 3πr^2 (includes the flat circular base!).',
      },
      {
        id: 'sec-hemi-2',
        title: 'Cutting a Sphere & Hollow Shells',
        content: 'Cutting a sphere into two hemispheres exposes two new circular faces (+2πr^2), increasing TSA from 4πr^2 to 6πr^2 (+50%). Hollow shell volume = (2/3)π(R^3 - r^3).',
      },
    ],
    methods: [
      {
        id: 'meth-hemi-1',
        name: '3πr^2-to-Volume Bridge',
        description: 'From solid TSA = 3πr^2, divide by 3π to get r^2, take sqrt to get r, then plug into (2/3)πr^3.',
      },
    ],
    tricks: [
      {
        id: 'trick-hemi-1',
        title: 'π-Free Bottle/Bowl Counting',
        content: 'When pouring from a hemispherical bowl into cylindrical bottles, cancel π before dividing (2/3)R^3 by r^2 h.',
      },
    ],
    examples: [
      {
        id: 'ex-hemi-1',
        problem: 'TSA of a solid hemisphere is 108π cm^2. Find its volume.',
        solution: '3πr^2 = 108π => r^2 = 36 => r = 6 cm. Volume = (2/3)π(6^3) = 144π cm^3.',
      },
    ],
  },
  {
    id: 'lesson-quant-3d-frustum',
    course_node_id: NODE_FRUS,
    title: '3D Mensuration — Frustum: Slant Height, Volume & Cone-Cut Ratios',
    slug: 'frustum',
    summary: 'Apply frustum volume/CSA formulas cleanly and solve cone-cutting similarity ratios using the cube of height ratio.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-frus-1',
        title: 'Core Frustum Formulas (Radii R and r, Height h)',
        content: 'Slant height l = sqrt(h^2 + (R - r)^2). CSA = π(R + r)l. TSA = π(R + r)l + πR^2 + πr^2. Volume = (1/3)πh(R^2 + Rr + r^2).',
      },
      {
        id: 'sec-frus-2',
        title: 'Cone-Cut Volume Ratio (1 : 7 Rule)',
        content: 'When a cone is cut parallel to its base at height ratio h1 : H = 1 : 2 from the vertex, Upper Cone : Full Cone = (1/2)^3 = 1 : 8, so Upper Cone : Frustum = 1 : 7!',
      },
    ],
    methods: [
      {
        id: 'meth-frus-1',
        name: 'Difference-Radius Right Triangle',
        description: 'To find slant height l, always take the DIFFERENCE (R - r) as the horizontal leg with h as the vertical leg.',
      },
    ],
    tricks: [
      {
        id: 'trick-frus-1',
        title: 'General k-Cut Cone-to-Frustum Ratio',
        content: 'If a cone is cut at k/n of its height from the apex, Upper Cone : Frustum = k^3 : (n^3 - k^3).',
      },
    ],
    examples: [
      {
        id: 'ex-frus-1',
        problem: 'Frustum has R = 8 cm, r = 2 cm, h = 8 cm. Find slant height l.',
        solution: 'l = sqrt(8^2 + (8 - 2)^2) = sqrt(64 + 36) = 10 cm.',
      },
    ],
  },
  {
    id: 'lesson-quant-3d-composite-solids',
    course_node_id: NODE_CSOL,
    title: '3D Mensuration — Composite Solids: Exposed Surfaces & Cavities',
    slug: 'composite-solids',
    summary: 'Compute volumes by adding/subtracting components and surface areas by summing ONLY exposed faces (outer + inner cavities).',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-csol-1',
        title: 'Volume Addition vs Subtraction',
        content: 'Mounted solids (cone on hemisphere, capsule = cylinder + 2 hemispheres): ADD volumes. Hollowed-out cavities (cone carved from cylinder): SUBTRACT volumes.',
      },
      {
        id: 'sec-csol-2',
        title: 'Surface Area = Sum of ALL Exposed Surfaces',
        content: 'Never add two full TSAs when solids are joined — shared bases disappear! Conversely, when a cavity is carved out of a cylinder, the inner cone CSA is EXPOSED, so ADD it to the outer cylinder CSA + remaining base!',
      },
    ],
    methods: [
      {
        id: 'meth-csol-1',
        name: 'Factored πr Surface Sum',
        description: 'Factor πr out before plugging 22/7! E.g., for cylinder-minus-cone cavity: TSA = πr(2h + r + l).',
      },
    ],
    tricks: [
      {
        id: 'trick-csol-1',
        title: '2/3 Cylinder Rule for Same-Base Cone Cavity',
        content: 'Hollowing out a cone of the same r and h from a cylinder ALWAYS leaves (1 - 1/3) = 2/3 of the cylinder\'s volume.',
      },
    ],
    examples: [
      {
        id: 'ex-csol-1',
        problem: 'Cone (r=3, h=4) mounted on hemisphere (r=3). Find TSA.',
        solution: 'l = 5. Exposed TSA = πrl + 2πr^2 = 15π + 18π = 33π cm^2.',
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

const TAG_SPH = { id: 'tag-3d-sphere', name: 'Sphere', slug: 'sphere' };
const TAG_HEMI = { id: 'tag-3d-hemisphere', name: 'Hemisphere', slug: 'hemisphere' };
const TAG_FRUS = { id: 'tag-3d-frustum', name: 'Frustum', slug: 'frustum' };
const TAG_CSOL = { id: 'tag-3d-composite-solids', name: 'Composite Solids', slug: 'composite-solids' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Sphere (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph36-sph-1',
    topic_id: NODE_SPH,
    question_text: 'Find the surface area of a sphere of radius 7 cm. (Use π = 22/7)',
    options: ['308 cm²', '462 cm²', '616 cm²', '770 cm²'],
    correctIndex: 2,
    explanation: 'Surface area = 4 × (22/7) × 7² = 4 × 154 = 616 cm².',
    difficulty: 'easy',
    tags: [TAG_SPH],
  }),
  makeQuestion({
    id: 'ph36-sph-2',
    topic_id: NODE_SPH,
    question_text: 'Find the volume of a sphere of radius 3 cm.',
    options: ['18π cm³', '27π cm³', '36π cm³', '48π cm³'],
    correctIndex: 2,
    explanation: 'Volume = (4/3) × π × 3³ = 4 × 9π = 36π cm³.',
    difficulty: 'easy',
    tags: [TAG_SPH],
  }),
  makeQuestion({
    id: 'ph36-sph-3',
    topic_id: NODE_SPH,
    question_text: 'How many solid lead shots of radius 1 cm can be made from a solid lead sphere of radius 4 cm?',
    options: ['16', '32', '64', '128'],
    correctIndex: 2,
    explanation: 'Number of shots = (4 / 1)³ = 64.',
    difficulty: 'easy',
    tags: [TAG_SPH],
  }),
  makeQuestion({
    id: 'ph36-sph-4',
    topic_id: NODE_SPH,
    question_text: 'Three metallic spheres of radii 6 cm, 8 cm, and 10 cm are melted to form a single large sphere. Find the radius of the new sphere.',
    options: ['11 cm', '12 cm', '13 cm', '14 cm'],
    correctIndex: 1,
    explanation: 'R³ = 6³ + 8³ + 10³ = 216 + 512 + 1000 = 1728 => R = 12 cm.',
    difficulty: 'easy',
    tags: [TAG_SPH],
  }),
  makeQuestion({
    id: 'ph36-sph-pyq-1',
    topic_id: NODE_SPH,
    question_text: 'If the radius of a sphere is doubled, what is the ratio of the volume of the new sphere to that of the original sphere?',
    options: ['2 : 1', '4 : 1', '6 : 1', '8 : 1'],
    correctIndex: 3,
    explanation: 'Volume scales as r³: 2³ : 1³ = 8 : 1.',
    difficulty: 'easy',
    tags: [TAG_SPH, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph36-sph-pyq-2',
    topic_id: NODE_SPH,
    question_text: 'Find the radius of a sphere whose surface area is numerically equal to its volume.',
    options: ['2 units', '3 units', '4 units', '6 units'],
    correctIndex: 1,
    explanation: '4πr² = (4/3)πr³ => r = 3 units.',
    difficulty: 'easy',
    tags: [TAG_SPH, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Hemisphere (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph36-hemi-1',
    topic_id: NODE_HEMI,
    question_text: 'Find the curved surface area (CSA) and total surface area (TSA) of a solid hemisphere of radius 7 cm. (Use π = 22/7)',
    options: [
      'CSA = 308 cm², TSA = 462 cm²',
      'CSA = 154 cm², TSA = 308 cm²',
      'CSA = 308 cm², TSA = 616 cm²',
      'CSA = 462 cm², TSA = 616 cm²',
    ],
    correctIndex: 0,
    explanation: 'CSA = 2πr² = 2 × 154 = 308 cm². TSA = 3πr² = 3 × 154 = 462 cm².',
    difficulty: 'easy',
    tags: [TAG_HEMI],
  }),
  makeQuestion({
    id: 'ph36-hemi-2',
    topic_id: NODE_HEMI,
    question_text: 'Find the volume of a hemisphere of radius 6 cm.',
    options: ['72π cm³', '108π cm³', '144π cm³', '216π cm³'],
    correctIndex: 2,
    explanation: 'Volume = (2/3) × π × 6³ = (2/3) × 216π = 144π cm³.',
    difficulty: 'easy',
    tags: [TAG_HEMI],
  }),
  makeQuestion({
    id: 'ph36-hemi-3',
    topic_id: NODE_HEMI,
    question_text: 'A hemispherical bowl has an inner radius of 3 cm. How many cylindrical bottles of radius 1 cm and height 2 cm can be completely filled from the full bowl?',
    options: ['6', '8', '9', '12'],
    correctIndex: 2,
    explanation: 'Bowl volume = (2/3)π(3³) = 18π. Bottle volume = π(1²)(2) = 2π. Bottles = 18π / 2π = 9.',
    difficulty: 'medium',
    tags: [TAG_HEMI],
  }),
  makeQuestion({
    id: 'ph36-hemi-4',
    topic_id: NODE_HEMI,
    question_text: 'A solid sphere is cut into two equal hemispheres. What is the percentage increase in the total surface area?',
    options: ['25%', '33.33%', '50%', '100%'],
    correctIndex: 2,
    explanation: 'Original TSA = 4πr². Two hemispheres TSA = 2 × 3πr² = 6πr². Increase = (2πr² / 4πr²) × 100 = 50%.',
    difficulty: 'easy',
    tags: [TAG_HEMI],
  }),
  makeQuestion({
    id: 'ph36-hemi-pyq-1',
    topic_id: NODE_HEMI,
    question_text: 'The total surface area of a solid hemisphere is 108π cm². Find its volume.',
    options: ['72π cm³', '108π cm³', '144π cm³', '288π cm³'],
    correctIndex: 2,
    explanation: '3πr² = 108π => r² = 36 => r = 6 cm. Volume = (2/3)π(6³) = 144π cm³.',
    difficulty: 'medium',
    tags: [TAG_HEMI, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph36-hemi-pyq-2',
    topic_id: NODE_HEMI,
    question_text: 'A hollow hemispherical shell has outer radius 5 cm and inner radius 3 cm. Find the volume of metal used.',
    options: ['98π/3 cm³', '144π/3 cm³', '196π/3 cm³', '392π/3 cm³'],
    correctIndex: 2,
    explanation: 'Volume = (2/3)π(5³ - 3³) = (2/3)π(125 - 27) = (2/3)π(98) = 196π/3 cm³.',
    difficulty: 'medium',
    tags: [TAG_HEMI, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Frustum (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph36-frus-1',
    topic_id: NODE_FRUS,
    question_text: 'A frustum of a cone has end radii 6 cm and 3 cm, and height 4 cm. Find its slant height.',
    options: ['4 cm', '5 cm', '6 cm', '7 cm'],
    correctIndex: 1,
    explanation: 'l = sqrt(h² + (R - r)²) = sqrt(4² + (6 - 3)²) = sqrt(16 + 9) = 5 cm.',
    difficulty: 'easy',
    tags: [TAG_FRUS],
  }),
  makeQuestion({
    id: 'ph36-frus-2',
    topic_id: NODE_FRUS,
    question_text: 'Find the volume of a frustum of a cone of height 6 cm and circular end radii 4 cm and 2 cm.',
    options: ['48π cm³', '52π cm³', '56π cm³', '64π cm³'],
    correctIndex: 2,
    explanation: 'V = (1/3)πh(R² + Rr + r²) = (1/3)π(6)(16 + 8 + 4) = 2π × 28 = 56π cm³.',
    difficulty: 'medium',
    tags: [TAG_FRUS],
  }),
  makeQuestion({
    id: 'ph36-frus-3',
    topic_id: NODE_FRUS,
    question_text: 'Find the curved surface area of a frustum with end radii 7 cm and 3 cm and slant height 5 cm.',
    options: ['35π cm²', '40π cm²', '50π cm²', '60π cm²'],
    correctIndex: 2,
    explanation: 'CSA = π(R + r)l = π(7 + 3) × 5 = 50π cm².',
    difficulty: 'easy',
    tags: [TAG_FRUS],
  }),
  makeQuestion({
    id: 'ph36-frus-4',
    topic_id: NODE_FRUS,
    question_text: 'A bucket in the shape of a frustum has top radius 14 cm, bottom radius 7 cm, and height 15 cm. Find its capacity. (Use π = 22/7)',
    options: ['4,850 cm³', '5,120 cm³', '5,390 cm³', '5,640 cm³'],
    correctIndex: 2,
    explanation: 'V = (1/3)(22/7)(15)(196 + 98 + 49) = (110/7) × 343 = 110 × 49 = 5,390 cm³.',
    difficulty: 'medium',
    tags: [TAG_FRUS],
  }),
  makeQuestion({
    id: 'ph36-frus-pyq-1',
    topic_id: NODE_FRUS,
    question_text: 'A cone of height 10 cm is cut by a plane parallel to its base at half its height (5 cm from the vertex). Find the ratio of the volume of the small upper cone to the volume of the lower frustum.',
    options: ['1 : 3', '1 : 4', '1 : 7', '1 : 8'],
    correctIndex: 2,
    explanation: 'Upper cone : Full cone = (1/2)³ = 1 : 8. Thus Upper cone : Frustum = 1 : (8 - 1) = 1 : 7.',
    difficulty: 'medium',
    tags: [TAG_FRUS, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph36-frus-pyq-2',
    topic_id: NODE_FRUS,
    question_text: 'A frustum of a cone has end radii 8 cm and 2 cm, and height 8 cm. Find its slant height.',
    options: ['8 cm', '9 cm', '10 cm', '12 cm'],
    correctIndex: 2,
    explanation: 'l = sqrt(8² + (8 - 2)²) = sqrt(64 + 36) = 10 cm.',
    difficulty: 'easy',
    tags: [TAG_FRUS, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Composite Solids (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph36-csol-1',
    topic_id: NODE_CSOL,
    question_text: 'A toy is in the form of a cone of radius 3 cm and height 4 cm mounted on a hemisphere of the same radius 3 cm. Find the total surface area of the toy.',
    options: ['24π cm²', '30π cm²', '33π cm²', '42π cm²'],
    correctIndex: 2,
    explanation: 'Slant height l = sqrt(3² + 4²) = 5 cm. Exposed TSA = πrl + 2πr² = 15π + 18π = 33π cm².',
    difficulty: 'medium',
    tags: [TAG_CSOL],
  }),
  makeQuestion({
    id: 'ph36-csol-2',
    topic_id: NODE_CSOL,
    question_text: 'A capsule is in the shape of a cylinder of radius 3 cm and cylindrical length 10 cm with two hemispheres attached at each end. Find the total volume of the capsule.',
    options: ['108π cm³', '117π cm³', '126π cm³', '144π cm³'],
    correctIndex: 2,
    explanation: 'Cylinder = π(3²)(10) = 90π. Two hemispheres = 1 sphere = (4/3)π(3³) = 36π. Total = 126π cm³.',
    difficulty: 'easy',
    tags: [TAG_CSOL],
  }),
  makeQuestion({
    id: 'ph36-csol-3',
    topic_id: NODE_CSOL,
    question_text: 'From a solid wooden cylinder of radius 7 cm and height 12 cm, a conical cavity of the same radius 7 cm and height 12 cm is hollowed out. Find the volume of the remaining solid. (Use π = 22/7)',
    options: ['616 cm³', '1,078 cm³', '1,232 cm³', '1,540 cm³'],
    correctIndex: 2,
    explanation: 'Remaining volume = (2/3) × V_cyl = (2/3) × (22/7) × 7² × 12 = 154 × 8 = 1,232 cm³.',
    difficulty: 'medium',
    tags: [TAG_CSOL],
  }),
  makeQuestion({
    id: 'ph36-csol-4',
    topic_id: NODE_CSOL,
    question_text: 'A tent is cylindrical up to a height of 4 m and conical above it. If the common base radius is 7 m and the slant height of the cone is 10 m, find the total area of canvas required. (Use π = 22/7)',
    options: ['352 m²', '374 m²', '396 m²', '440 m²'],
    correctIndex: 2,
    explanation: 'Canvas = πr(2h + l) = (22/7) × 7 × (8 + 10) = 22 × 18 = 396 m².',
    difficulty: 'medium',
    tags: [TAG_CSOL],
  }),
  makeQuestion({
    id: 'ph36-csol-pyq-1',
    topic_id: NODE_CSOL,
    question_text: 'From a solid cylinder of height 24 cm and radius 7 cm, a conical cavity of the same height and same radius is hollowed out. Find the total surface area of the remaining solid. (Use π = 22/7)',
    options: ['1,540 cm²', '1,650 cm²', '1,760 cm²', '1,848 cm²'],
    correctIndex: 2,
    explanation: 'l = sqrt(7² + 24²) = 25 cm. Exposed TSA = 2πrh + πr² + πrl = πr(2h + r + l) = 22 × (48 + 7 + 25) = 22 × 80 = 1,760 cm².',
    difficulty: 'hard',
    tags: [TAG_CSOL, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph36-csol-pyq-2',
    topic_id: NODE_CSOL,
    question_text: 'A solid iron pole consists of a cylinder of height 100 cm and base radius 10 cm, surmounted by another cylinder of height 50 cm and radius 5 cm. Find the total volume of the pole.',
    options: ['10,250π cm³', '11,000π cm³', '11,250π cm³', '12,500π cm³'],
    correctIndex: 2,
    explanation: 'Total volume = π(10²)(100) + π(5²)(50) = 10,000π + 1,250π = 11,250π cm³.',
    difficulty: 'easy',
    tags: [TAG_CSOL, TAG_PYQ],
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

console.log(`Phase 36 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
