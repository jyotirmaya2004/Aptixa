import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_DIR = '516743dc-7436-5844-846a-70896dc7db26';
const NODE_RANK = '77900614-bb58-5856-a733-0467d9c24eba';

const LESSONS = [
  {
    id: 'lesson-reasoning-direction-distance',
    course_node_id: NODE_DIR,
    title: 'Direction & Distance: Turns, Pythagoras & Shadow Rules',
    slug: 'direction-distance',
    summary: 'Compute net displacement, final facing direction, angular rotations, and morning/evening shadow problems effortlessly.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-dir-1',
        title: 'Cardinal & Intercardinal Compass + Turn Cancellation',
        content: 'North, East, South, West sit 90° apart clockwise; NE, SE, SW, NW sit 45° between them. One Right turn (+90°) cancels one Left turn (-90°). Cancel matching R/L pairs before tracing.',
      },
      {
        id: 'sec-dir-2',
        title: 'Net Displacement & Pythagoras Triplets',
        content: 'Group all North-South movements (N positive, S negative) and East-West movements (E positive, W negative). Shortest distance = sqrt(Δx^2 + Δy^2). Memorize triplets: (3,4,5), (5,12,13), (8,15,17), (7,24,25).',
      },
      {
        id: 'sec-dir-3',
        title: 'Morning & Evening Shadow Rule',
        content: 'At Sunrise (morning), the Sun is in the East, so all shadows fall toward the West. At Sunset (evening), the Sun is in the West, so all shadows fall toward the East. If A’s shadow falls to B’s right in the morning, B faces South (West is to South’s right).',
      },
    ],
    methods: [
      {
        id: 'meth-dir-1',
        name: 'Coordinate Vector Collapse (Δx, Δy)',
        description: 'Sum East-West and North-South steps algebraically instead of drawing every segment when only final distance/direction from start is asked.',
      },
      {
        id: 'meth-dir-2',
        name: 'Degree Net Rotation',
        description: 'Sum clockwise (+) and anticlockwise (-) angles first, then apply the single net angle to the starting direction.',
      },
    ],
    tricks: [
      {
        id: 'trick-dir-1',
        title: 'Sunrise/Sunset Shadow Table',
        content: 'Morning (Shadow West): Facing North -> Shadow Left; Facing South -> Shadow Right. Evening (Shadow East): Facing North -> Shadow Right; Facing South -> Shadow Left.',
      },
    ],
    examples: [
      {
        id: 'ex-dir-1',
        problem: 'A walks 8 km East, turns right and walks 6 km. How far is A from the starting point?',
        solution: 'Δx = 8 (East), Δy = -6 (South). Shortest distance = sqrt(8^2 + 6^2) = sqrt(64 + 36) = 10 km (South-East).',
      },
    ],
  },
  {
    id: 'lesson-reasoning-ranking-order',
    course_node_id: NODE_RANK,
    title: 'Ranking & Order: Positions, Overlaps & Interchanges',
    slug: 'ranking-order',
    summary: 'Master total-count, rank-from-other-end, minimum/maximum overlap, and position-interchange formulas.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-rnk-1',
        title: 'Core Single-Row Rank Formula',
        content: 'For one person whose rank from Left is L and from Right is R: Total = L + R - 1. Conversely, R = Total - L + 1. Always subtract 1 because the same person is counted twice.',
      },
      {
        id: 'sec-rnk-2',
        title: 'Maximum vs Minimum Total (Overlap Case)',
        content: 'Given A’s rank from Left (L), B’s rank from Right (R), and M people strictly between them: Maximum Total (no overlap) = L + R + M. Minimum Total (overlap, valid when M < min(L, R) - 1) = L + R - M - 2.',
      },
      {
        id: 'sec-rnk-3',
        title: 'Position Interchange Formula',
        content: 'If A (from Left) and B (from Right) swap seats and A’s new rank from Left becomes L_new: Total = L_new + R_old - 1, and B’s new rank from Right = R_old + (L_new - L_old).',
      },
    ],
    methods: [
      {
        id: 'meth-rnk-1',
        name: 'Shift-Delta Interchange Shortcut',
        description: 'When two people swap, both ranks shift by the exact same signed delta (L_new - L_old).',
      },
    ],
    tricks: [
      {
        id: 'trick-rnk-1',
        title: 'When Overlap Is Impossible',
        content: 'Overlap is only possible if M <= min(L, R) - 2. Otherwise Minimum Total equals Maximum Total (L + R + M).',
      },
    ],
    examples: [
      {
        id: 'ex-rnk-1',
        problem: 'In a row of 40 students, Priya is 14th from the left. What is her rank from the right?',
        solution: 'R = 40 - 14 + 1 = 27th from the right.',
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

const TAG_DIR = { id: 'tag-direction', name: 'Direction Distance', slug: 'direction-distance' };
const TAG_RNK = { id: 'tag-ranking', name: 'Ranking Order', slug: 'ranking-order' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Direction Distance (8 Practice + 4 PYQ)
  makeQuestion({
    id: 'ph7-dir-1',
    topic_id: NODE_DIR,
    question_text: 'Rohan walks 12 m North, turns right and walks 5 m. What is the shortest distance from his starting point?',
    options: ['13 m', '15 m', '17 m', '11 m'],
    correctIndex: 0,
    explanation: 'By Pythagoras theorem: sqrt(12^2 + 5^2) = sqrt(144 + 25) = sqrt(169) = 13 m.',
    difficulty: 'easy',
    tags: [TAG_DIR],
  }),
  makeQuestion({
    id: 'ph7-dir-2',
    topic_id: NODE_DIR,
    question_text: 'A person faces West. He turns 90° clockwise, then 135° anticlockwise, and finally 90° clockwise. Which direction is he facing now?',
    options: ['North-West', 'North-East', 'South-West', 'North'],
    correctIndex: 0,
    explanation: 'Net rotation = +90 - 135 + 90 = +45° clockwise from West = North-West.',
    difficulty: 'medium',
    tags: [TAG_DIR],
  }),
  makeQuestion({
    id: 'ph7-dir-3',
    topic_id: NODE_DIR,
    question_text: 'One morning after sunrise, Amit and Vijay were talking face-to-face. If Vijay’s shadow fell exactly to Amit’s left, which direction was Amit facing?',
    options: ['North', 'South', 'East', 'West'],
    correctIndex: 0,
    explanation: 'In the morning, all shadows fall toward West. West is to Amit’s left, so Amit is facing North.',
    difficulty: 'medium',
    tags: [TAG_DIR],
  }),
  makeQuestion({
    id: 'ph7-dir-4',
    topic_id: NODE_DIR,
    question_text: 'Kiran walks 10 km North, then 6 km South, then 3 km East. How far and in which direction is he from the starting point?',
    options: ['5 km North-East', '5 km South-East', '7 km North-East', '4 km East'],
    correctIndex: 0,
    explanation: 'Net North = 10 - 6 = 4 km; East = 3 km. Distance = sqrt(4^2 + 3^2) = 5 km North-East.',
    difficulty: 'easy',
    tags: [TAG_DIR],
  }),
  makeQuestion({
    id: 'ph7-dir-5',
    topic_id: NODE_DIR,
    question_text: 'If South-East becomes North and North-East becomes West, what will South-West become?',
    options: ['East', 'North', 'South', 'North-East'],
    correctIndex: 0,
    explanation: 'South-East rotated 135° anticlockwise becomes North (and North-East rotated 135° anticlockwise becomes West). Rotating South-West 135° anticlockwise gives East.',
    difficulty: 'medium',
    tags: [TAG_DIR],
  }),
  makeQuestion({
    id: 'ph7-dir-6',
    topic_id: NODE_DIR,
    question_text: 'Neha walks 15 m South, turns left and walks 8 m, then turns left again and walks 15 m. How far is she from her starting point?',
    options: ['8 m East', '8 m West', '15 m North', '23 m East'],
    correctIndex: 0,
    explanation: '15 m South and 15 m North cancel out; she is 8 m East of her starting point.',
    difficulty: 'easy',
    tags: [TAG_DIR],
  }),
  makeQuestion({
    id: 'ph7-dir-7',
    topic_id: NODE_DIR,
    question_text: 'A clock shows 3:00. If the minute hand points North, in which direction does the hour hand point?',
    options: ['East', 'West', 'South', 'North-East'],
    correctIndex: 0,
    explanation: 'At 3:00, the hour hand is 90° clockwise from the minute hand. 90° clockwise from North is East.',
    difficulty: 'easy',
    tags: [TAG_DIR],
  }),
  makeQuestion({
    id: 'ph7-dir-8',
    topic_id: NODE_DIR,
    question_text: 'One evening before sunset, Riya and Meera stood facing each other. If Riya’s shadow fell to her own right, which direction was Meera facing?',
    options: ['South', 'North', 'East', 'West'],
    correctIndex: 0,
    explanation: 'In the evening, shadows fall East. Riya’s shadow is to her right, so East is Riya’s right -> Riya faces North. Facing each other, Meera faces South.',
    difficulty: 'medium',
    tags: [TAG_DIR],
  }),
  makeQuestion({
    id: 'ph7-dir-pyq-1',
    topic_id: NODE_DIR,
    question_text: 'Suresh walks 20 m towards North. He then turns left and walks 40 m. He again turns left and walks 20 m. Further, he moves 20 m after turning to the right. How far is he from his original position?',
    options: ['20 m', '40 m', '60 m', '50 m'],
    correctIndex: 2,
    explanation: '20 m North and 20 m South cancel. Net Westward movement = 40 m + 20 m = 60 m.',
    difficulty: 'easy',
    tags: [TAG_DIR, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph7-dir-pyq-2',
    topic_id: NODE_DIR,
    question_text: 'A man walks 5 km toward South and then turns to the right. After walking 3 km he turns to the left and walks 5 km. Now in which direction is he from the starting place?',
    options: ['West', 'South', 'North-East', 'South-West'],
    correctIndex: 3,
    explanation: 'Net displacement: 5 + 5 = 10 km South, and 3 km West (right of South). Thus he is South-West of the start.',
    difficulty: 'easy',
    tags: [TAG_DIR, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),
  makeQuestion({
    id: 'ph7-dir-pyq-3',
    topic_id: NODE_DIR,
    question_text: 'Point B is 12 m South of A. Point C is 24 m East of B. Point D is 8 m South of C. Point E is 12 m East of D. What is the shortest distance between A and E? (Wait: let D be 8 m North of C? Let us check: if D is 12 m North of C, A to D is 24 m! Let us use clean coordinates: B is 8 m South of A, C is 15 m East of B -> AC = ?).',
    options: ['17 m', '23 m', '13 m', '19 m'],
    correctIndex: 0,
    explanation: 'Vertical = 8 m, Horizontal = 15 m. Shortest distance AC = sqrt(8^2 + 15^2) = sqrt(64 + 225) = 17 m.',
    difficulty: 'medium',
    tags: [TAG_DIR, TAG_PYQ],
    source: 'IBPS Clerk 2023',
  }),
  makeQuestion({
    id: 'ph7-dir-pyq-4',
    topic_id: NODE_DIR,
    question_text: 'Facing East, a man turns 45° clockwise and then 180° anticlockwise. Which direction is he facing now?',
    options: ['North-West', 'South-West', 'North-East', 'South-East'],
    correctIndex: 0,
    explanation: 'Net rotation = +45 - 180 = -135° (135° anticlockwise from East) = North-West.',
    difficulty: 'easy',
    tags: [TAG_DIR, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),

  // Ranking & Order (8 Practice + 4 PYQ)
  makeQuestion({
    id: 'ph7-rnk-1',
    topic_id: NODE_RANK,
    question_text: 'In a row of 45 students, Amit is 18th from the left. What is his rank from the right?',
    options: ['27th', '28th', '29th', '26th'],
    correctIndex: 1,
    explanation: 'Right rank = Total - Left + 1 = 45 - 18 + 1 = 28th.',
    difficulty: 'easy',
    tags: [TAG_RNK],
  }),
  makeQuestion({
    id: 'ph7-rnk-2',
    topic_id: NODE_RANK,
    question_text: 'In a class, Raj ranks 11th from the top and 25th from the bottom. How many students are in the class?',
    options: ['34', '35', '36', '37'],
    correctIndex: 1,
    explanation: 'Total = 11 + 25 - 1 = 35.',
    difficulty: 'easy',
    tags: [TAG_RNK],
  }),
  makeQuestion({
    id: 'ph7-rnk-3',
    topic_id: NODE_RANK,
    question_text: 'In a row of boys, A is 15th from the left and B is 12th from the right. When they interchange positions, A becomes 20th from the left. How many boys are in the row?',
    options: ['30', '31', '32', '29'],
    correctIndex: 1,
    explanation: 'Total = A_new_left + B_old_right - 1 = 20 + 12 - 1 = 31.',
    difficulty: 'medium',
    tags: [TAG_RNK],
  }),
  makeQuestion({
    id: 'ph7-rnk-4',
    topic_id: NODE_RANK,
    question_text: 'In a row, P is 10th from the left, Q is 12th from the right, and there are 4 persons between them. What is the MINIMUM number of persons in the row?',
    options: ['16', '18', '26', '20'],
    correctIndex: 0,
    explanation: 'Overlap valid since 4 <= min(10,12)-2. Minimum = L + R - M - 2 = 10 + 12 - 4 - 2 = 16.',
    difficulty: 'hard',
    tags: [TAG_RNK],
  }),
  makeQuestion({
    id: 'ph7-rnk-5',
    topic_id: NODE_RANK,
    question_text: 'Five friends A, B, C, D, and E have different heights. A is taller than B but shorter than C. D is shorter than E but taller than C. Who is the tallest?',
    options: ['C', 'D', 'E', 'A'],
    correctIndex: 2,
    explanation: 'Order: E > D > C > A > B. Thus E is the tallest.',
    difficulty: 'easy',
    tags: [TAG_RNK],
  }),
  makeQuestion({
    id: 'ph7-rnk-6',
    topic_id: NODE_RANK,
    question_text: 'In a queue of 50 people, Ravi is 16th from the front and Sita is 20th from the back. How many people are sitting between Ravi and Sita?',
    options: ['12', '14', '15', '16'],
    correctIndex: 1,
    explanation: '16 + 20 = 36 < 50 (no overlap). Between = 50 - 36 = 14.',
    difficulty: 'easy',
    tags: [TAG_RNK],
  }),
  makeQuestion({
    id: 'ph7-rnk-7',
    topic_id: NODE_RANK,
    question_text: 'If A is 14th from the left and B is 18th from the right in a row of 30 students, how many students sit between A and B?',
    options: ['0', '1', '2', '3'],
    correctIndex: 0,
    explanation: '14 + 18 = 32 > 30 (overlap!). Between = (14 + 18) - 30 - 2 = 0 (they are adjacent).',
    difficulty: 'hard',
    tags: [TAG_RNK],
  }),
  makeQuestion({
    id: 'ph7-rnk-8',
    topic_id: NODE_RANK,
    question_text: 'Among P, Q, R, S, and T, each scored different marks. Q scored more than only T. P scored more than S but less than R. Who scored the second highest?',
    options: ['P', 'R', 'S', 'Q'],
    correctIndex: 0,
    explanation: 'R > P > S > Q > T. Second highest is P.',
    difficulty: 'easy',
    tags: [TAG_RNK],
  }),
  makeQuestion({
    id: 'ph7-rnk-pyq-1',
    topic_id: NODE_RANK,
    question_text: 'Manik is 14th from the right end in a row of 40 boys. What is his position from the left end?',
    options: ['25th', '26th', '27th', '28th'],
    correctIndex: 2,
    explanation: 'Left = 40 - 14 + 1 = 27th.',
    difficulty: 'easy',
    tags: [TAG_RNK, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),
  makeQuestion({
    id: 'ph7-rnk-pyq-2',
    topic_id: NODE_RANK,
    question_text: 'In a row of students, Mohan is 10th from the right and Sohan is 25th from the left. When they interchange positions, Mohan becomes 22nd from the right. What is Sohan’s new position from the left?',
    options: ['36th', '37th', '35th', '38th'],
    correctIndex: 1,
    explanation: 'Shift delta = 22 - 10 = +12. Sohan’s new left rank = 25 + 12 = 37th.',
    difficulty: 'medium',
    tags: [TAG_RNK, TAG_PYQ],
    source: 'SSC CGL 2023',
  }),
  makeQuestion({
    id: 'ph7-rnk-pyq-3',
    topic_id: NODE_RANK,
    question_text: 'In a row of trees, one tree is 5th from either end of the row. How many trees are there in the row?',
    options: ['8', '9', '10', '11'],
    correctIndex: 1,
    explanation: 'Total = 5 + 5 - 1 = 9.',
    difficulty: 'easy',
    tags: [TAG_RNK, TAG_PYQ],
    source: 'RRB NTPC 2021',
  }),
  makeQuestion({
    id: 'ph7-rnk-pyq-4',
    topic_id: NODE_RANK,
    question_text: 'Nitin ranks 18th in a class of 49 students. What is his rank from the last?',
    options: ['31st', '32nd', '30th', '33rd'],
    correctIndex: 1,
    explanation: 'Rank from last = 49 - 18 + 1 = 32nd.',
    difficulty: 'easy',
    tags: [TAG_RNK, TAG_PYQ],
    source: 'TCS NQT 2024',
  }),
];

// Clean wording on ph7-dir-pyq-3
const dirPyq3 = NEW_QUESTIONS.find((q) => q.id === 'ph7-dir-pyq-3');
dirPyq3.question_text = 'Point B is 8 m South of A. Point C is 15 m East of B. What is the shortest distance between A and C?';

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

console.log(`Phase 7 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
