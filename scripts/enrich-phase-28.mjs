import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_RACE = '1095e771-4081-505c-a7d2-257525d11f1b';
const NODE_CIRC = '5dda3cf8-e900-584a-ac5b-924cd35a725e';
const NODE_MEET = 'dfa6581a-f0b0-5c22-bf8c-a2f57c427bf5';
const NODE_STOP = 'd30f9ffe-34b4-5e42-b8c9-147cfa8e4400';

const LESSONS = [
  {
    id: 'lesson-quant-races',
    course_node_id: NODE_RACE,
    title: 'Races & Games: Head Starts, Time Leads & Chain Ratios',
    slug: 'races',
    summary: 'Translate distance and time head starts into exact speed ratios, and chain multi-runner race results (A beats B, B beats C).',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-race-1',
        title: 'Distance Beat vs Time Beat',
        content: '"A beats B by d metres or t seconds" in an L-metre race immediately gives B\'s speed = d / t, because B covers the remaining d metres in t seconds!',
      },
      {
        id: 'sec-race-2',
        title: 'Chaining Three Runners (A, B, C)',
        content: 'If in a 100 m race A beats B by 10 m and B beats C by 10 m, write ratios A:B = 100:90 and B:C = 100:90 => A:B:C = 100:90:81. So A beats C by 19 m (NOT 20 m!).',
      },
    ],
    methods: [
      {
        id: 'meth-race-1',
        name: 'Equal-Time Distance Ratio',
        description: 'When A gives B a head start of H metres and both finish together (dead heat), A covers L while B covers (L - H), so Speed(A)/Speed(B) = L / (L - H).',
      },
    ],
    tricks: [
      {
        id: 'trick-race-1',
        title: 'Winner-Beats-Loser Speed Recovery',
        content: 'Once you find B\'s time for the full race (L / Speed_B), subtract the time lead t to get A\'s exact race time.',
      },
    ],
    examples: [
      {
        id: 'ex-race-1',
        problem: 'In a 100 m race, A beats B by 10 m and B beats C by 10 m. By how much does A beat C?',
        solution: 'A:B = 10:9, B:C = 10:9 => A:B:C = 100:90:81. A beats C by 100 - 81 = 19 m.',
      },
    ],
  },
  {
    id: 'lesson-quant-circular-tracks',
    course_node_id: NODE_CIRC,
    title: 'Circular Tracks: First Meet, Starting-Point LCM & Distinct Points',
    slug: 'circular-tracks',
    summary: 'Master the three classic circular-track questions: first meeting anywhere, first meeting at start, and total distinct meeting points.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-circ-1',
        title: 'First Meeting Anywhere vs At Starting Point',
        content: 'First meeting ANYWHERE on track of length L: Time = L / Relative Speed (S1 - S2 for same direction, S1 + S2 for opposite). First meeting AT START: Time = LCM(L/S1, L/S2, ...).',
      },
      {
        id: 'sec-circ-2',
        title: 'Number of Distinct Meeting Points',
        content: 'Reduce the speed ratio S1 : S2 to lowest coprime integers a : b. Same direction => |a - b| distinct points; Opposite direction => (a + b) distinct points.',
      },
    ],
    methods: [
      {
        id: 'meth-circ-1',
        name: '3-Runner Starting-Point LCM',
        description: 'Compute each runner\'s single-lap time T_i = L / S_i, then take LCM(T_1, T_2, T_3) — works regardless of directions!',
      },
    ],
    tricks: [
      {
        id: 'trick-circ-1',
        title: 'Coprime Reduction Before Counting Points',
        content: 'Always simplify 6 m/s : 4 m/s to 3 : 2 BEFORE computing |a - b| or (a + b).',
      },
    ],
    examples: [
      {
        id: 'ex-circ-1',
        problem: 'A, B, C run on a 1200 m track at 6, 8, 10 m/s. When do all three meet at the start?',
        solution: 'Lap times = 200 s, 150 s, 120 s. LCM(200, 150, 120) = 600 s = 10 minutes.',
      },
    ],
  },
  {
    id: 'lesson-quant-meeting-catching',
    course_node_id: NODE_MEET,
    title: 'Meeting & Catching: Post-Meeting Times & Bounce-Back Paths',
    slug: 'meeting-and-catching',
    summary: 'Apply the square-root post-meeting speed formula, solve two-way turn-back meetings, and find distance from speed differences.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-meet-1',
        title: 'Post-Meeting Time Square-Root Formula',
        content: 'If A and B start simultaneously toward each other and after meeting take t_A and t_B hours respectively to reach opposite ends: S_A / S_B = sqrt(t_B / t_A).',
      },
      {
        id: 'sec-meet-2',
        title: 'Bounce-Back (Turn-Around) Meeting',
        content: 'When two movers start from opposite ends (distance D) or same end toward a wall (distance D), and the faster one bounces back to meet the slower one, their COMBINED distance covered is 2D! Time = 2D / (S1 + S2).',
      },
    ],
    methods: [
      {
        id: 'meth-meet-1',
        name: '2D Combined-Distance Method',
        description: 'Compute meeting time T = 2D / (S1 + S2), then multiply T by S_slow to find the meeting point\'s exact position.',
      },
    ],
    tricks: [
      {
        id: 'trick-meet-1',
        title: 'Equal-Time Gap-to-Total Shortcut',
        content: 'When two trains meet and one travelled ΔD km more than the other, Meeting Time = ΔD / |S1 - S2|, and Total Distance = (S1 + S2) × Meeting Time.',
      },
    ],
    examples: [
      {
        id: 'ex-meet-1',
        problem: 'After meeting, A takes 4h and B takes 9h to finish. Find S_A : S_B.',
        solution: 'S_A / S_B = sqrt(9 / 4) = 3 : 2.',
      },
    ],
  },
  {
    id: 'lesson-quant-stoppage-delay',
    course_node_id: NODE_STOP,
    title: 'Stoppage & Delay: Stoppage Minutes/Hour & Interval Stops',
    slug: 'stoppage-and-delay',
    summary: 'Compute average stoppage minutes per hour from non-stop vs with-stoppage speeds, and count stops accurately without off-by-one errors.',
    duration_minutes: 11,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-stop-1',
        title: 'Stoppage Minutes per Hour Formula',
        content: 'If speed WITHOUT stoppages is S_fast and WITH stoppages is S_slow: Stoppage Time per Hour = [(S_fast - S_slow) / S_fast] × 60 minutes.',
      },
      {
        id: 'sec-stop-2',
        title: 'Counting Interval Stops (n - 1 Rule)',
        content: 'If a train stops for m minutes after every d km over a total distance D (where D is a multiple of d), you do NOT count a stop at the final destination: Stops = (D / d) - 1.',
      },
    ],
    methods: [
      {
        id: 'meth-stop-1',
        name: 'Lost-Distance-to-Time Conversion',
        description: 'In 1 hour, the bus loses (S_fast - S_slow) km of travel; the time needed to cover that lost distance at S_fast is the exact stoppage time.',
      },
    ],
    tricks: [
      {
        id: 'trick-stop-1',
        title: 'Non-Divisible Distance Stops',
        content: 'If D is NOT an exact multiple of d, the number of stops before the destination is simply floor(D / d).',
      },
    ],
    examples: [
      {
        id: 'ex-stop-1',
        problem: 'Bus runs at 54 km/h without stops and 45 km/h with stops. Stoppage minutes per hour?',
        solution: '[(54 - 45) / 54] × 60 = (9 / 54) × 60 = 10 minutes/hour.',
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

const TAG_RACE = { id: 'tag-races', name: 'Races', slug: 'races' };
const TAG_CIRC = { id: 'tag-circular-tracks', name: 'Circular Tracks', slug: 'circular-tracks' };
const TAG_MEET = { id: 'tag-meeting-catching', name: 'Meeting and Catching', slug: 'meeting-and-catching' };
const TAG_STOP = { id: 'tag-stoppage-delay', name: 'Stoppage and Delay', slug: 'stoppage-and-delay' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Races (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph28-race-1',
    topic_id: NODE_RACE,
    question_text: 'In a 100 m race, A beats B by 10 m and B beats C by 10 m. By how many metres does A beat C in the same 100 m race?',
    options: ['18 m', '19 m', '20 m', '21 m'],
    correctIndex: 1,
    explanation: 'A : B = 100 : 90 and B : C = 100 : 90 => A : B : C = 100 : 90 : 81. A beats C by 100 - 81 = 19 m.',
    difficulty: 'easy',
    tags: [TAG_RACE],
  }),
  makeQuestion({
    id: 'ph28-race-2',
    topic_id: NODE_RACE,
    question_text: 'In a 500 m race, A can give B a start of 50 m or 10 seconds. Find the time taken by A to finish the 500 m race.',
    options: ['80 sec', '90 sec', '100 sec', '110 sec'],
    correctIndex: 1,
    explanation: 'B covers 50 m in 10 s => B\'s speed = 5 m/s. B\'s time for 500 m = 500/5 = 100 s. A\'s time = 100 - 10 = 90 seconds.',
    difficulty: 'medium',
    tags: [TAG_RACE],
  }),
  makeQuestion({
    id: 'ph28-race-3',
    topic_id: NODE_RACE,
    question_text: 'A runs 1⅔ times as fast as B. If A gives B a head start of 80 m, how far must the winning post be so that A and B reach it at the same time?',
    options: ['160 m', '180 m', '200 m', '240 m'],
    correctIndex: 2,
    explanation: 'Speed A : B = 5 : 3. In equal time, distances are 5x and 3x. Gap = 2x = 80 => x = 40. Winning post = 5 × 40 = 200 m.',
    difficulty: 'medium',
    tags: [TAG_RACE],
  }),
  makeQuestion({
    id: 'ph28-race-4',
    topic_id: NODE_RACE,
    question_text: 'In a 1 km race, A beats B by 200 m or 25 seconds. Find the speed of A.',
    options: ['8 m/s', '10 m/s', '12 m/s', '12.5 m/s'],
    correctIndex: 1,
    explanation: 'B\'s speed = 200 / 25 = 8 m/s => B\'s time = 1000 / 8 = 125 s. A\'s time = 125 - 25 = 100 s => A\'s speed = 1000 / 100 = 10 m/s.',
    difficulty: 'medium',
    tags: [TAG_RACE],
  }),
  makeQuestion({
    id: 'ph28-race-pyq-1',
    topic_id: NODE_RACE,
    question_text: 'In a 1000 m race, A beats B by 100 m, and in a 400 m race, B beats C by 40 m. If they run a 500 m race, by how many metres will A beat C?',
    options: ['90 m', '95 m', '100 m', '105 m'],
    correctIndex: 1,
    explanation: 'A:B = 10:9, B:C = 10:9 => A:B:C = 100:90:81. In 500 m (5×100), C covers 5×81 = 405 m. A beats C by 500 - 405 = 95 m.',
    difficulty: 'hard',
    tags: [TAG_RACE, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph28-race-pyq-2',
    topic_id: NODE_RACE,
    question_text: 'In a 200 m race, P runs at 8 m/s. P gives Q a start of 20 m and still beats Q by 5 seconds. Find Q\'s speed.',
    options: ['5 m/s', '6 m/s', '6.5 m/s', '7 m/s'],
    correctIndex: 1,
    explanation: 'P\'s time = 200 / 8 = 25 s. Q runs 200 - 20 = 180 m in 25 + 5 = 30 s => Q\'s speed = 180 / 30 = 6 m/s.',
    difficulty: 'easy',
    tags: [TAG_RACE, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Circular Tracks (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph28-circ-1',
    topic_id: NODE_CIRC,
    question_text: 'A and B run on a 600 m circular track at 6 m/s and 4 m/s in the same direction from the same point. After how many minutes will they meet for the first time?',
    options: ['2 mins', '3 mins', '5 mins', '6 mins'],
    correctIndex: 2,
    explanation: 'Relative speed = 6 - 4 = 2 m/s. Time = 600 / 2 = 300 seconds = 5 minutes.',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph28-circ-2',
    topic_id: NODE_CIRC,
    question_text: 'Two cyclists start from the same point on a 1200 m circular track in opposite directions at 8 m/s and 4 m/s. After how many seconds will they meet for the first time?',
    options: ['80 sec', '100 sec', '120 sec', '150 sec'],
    correctIndex: 1,
    explanation: 'Relative speed = 8 + 4 = 12 m/s. Time = 1200 / 12 = 100 seconds.',
    difficulty: 'easy',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph28-circ-3',
    topic_id: NODE_CIRC,
    question_text: 'A and B start from the same point on a 400 m circular track at 5 m/s and 4 m/s in the same direction. After how many seconds will they meet at the starting point for the first time?',
    options: ['200 sec', '300 sec', '400 sec', '800 sec'],
    correctIndex: 2,
    explanation: 'Lap times: A = 400/5 = 80 s, B = 400/4 = 100 s. First meet at start = LCM(80, 100) = 400 seconds.',
    difficulty: 'medium',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph28-circ-4',
    topic_id: NODE_CIRC,
    question_text: 'Two runners run on a circular track in opposite directions with speeds in the ratio 3 : 5. At how many distinct points on the track will they meet?',
    options: ['2', '4', '6', '8'],
    correctIndex: 3,
    explanation: 'For opposite directions with coprime speed ratio a : b, distinct meeting points = a + b = 3 + 5 = 8.',
    difficulty: 'medium',
    tags: [TAG_CIRC],
  }),
  makeQuestion({
    id: 'ph28-circ-pyq-1',
    topic_id: NODE_CIRC,
    question_text: 'A, B, and C run around a 1200 m circular track at 6 m/s, 8 m/s, and 10 m/s in the same direction from the same point. After how many minutes will all three meet at the starting point?',
    options: ['8 mins', '10 mins', '12 mins', '15 mins'],
    correctIndex: 1,
    explanation: 'Lap times = 200 s, 150 s, 120 s. LCM(200, 150, 120) = 600 seconds = 10 minutes.',
    difficulty: 'medium',
    tags: [TAG_CIRC, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph28-circ-pyq-2',
    topic_id: NODE_CIRC,
    question_text: 'Two runners run in the same direction on a circular track with speeds in the ratio 7 : 3. At how many distinct points on the track do they meet?',
    options: ['3', '4', '7', '10'],
    correctIndex: 1,
    explanation: 'For same direction with coprime speed ratio a : b, distinct meeting points = |a - b| = 7 - 3 = 4.',
    difficulty: 'easy',
    tags: [TAG_CIRC, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Meeting and Catching (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph28-meet-1',
    topic_id: NODE_MEET,
    question_text: 'Two trains A and B start simultaneously from X and Y towards each other. After meeting, A takes 4 hours to reach Y and B takes 9 hours to reach X. Find the ratio of their speeds (S_A : S_B).',
    options: ['2 : 3', '3 : 2', '4 : 9', '9 : 4'],
    correctIndex: 1,
    explanation: 'S_A / S_B = sqrt(t_B / t_A) = sqrt(9 / 4) = 3 : 2.',
    difficulty: 'medium',
    tags: [TAG_MEET],
  }),
  makeQuestion({
    id: 'ph28-meet-2',
    topic_id: NODE_MEET,
    question_text: 'A and B start simultaneously from P and Q (60 km apart) towards each other at 4 km/h and 6 km/h. B reaches P and immediately turns back to meet A at R. Find the distance PR.',
    options: ['36 km', '42 km', '48 km', '54 km'],
    correctIndex: 2,
    explanation: 'Combined distance covered = 2 × 60 = 120 km. Time = 120 / (4 + 6) = 12 hrs. Distance PR = 4 × 12 = 48 km.',
    difficulty: 'hard',
    tags: [TAG_MEET],
  }),
  makeQuestion({
    id: 'ph28-meet-3',
    topic_id: NODE_MEET,
    question_text: 'A car leaves City A at 6:00 AM at 50 km/h. Another car leaves City A at 8:00 AM at 70 km/h in the same direction. How far from City A will the second car catch the first?',
    options: ['250 km', '300 km', '350 km', '400 km'],
    correctIndex: 2,
    explanation: 'Head start = 2 × 50 = 100 km. Catch time = 100 / (70 - 50) = 5 hrs. Distance = 70 × 5 = 350 km.',
    difficulty: 'medium',
    tags: [TAG_MEET],
  }),
  makeQuestion({
    id: 'ph28-meet-4',
    topic_id: NODE_MEET,
    question_text: 'Two cyclists start from the same point towards a destination 60 km away at 10 km/h and 14 km/h. The faster cyclist reaches the destination, immediately turns back, and meets the slower one at M. How far is M from the destination?',
    options: ['8 km', '10 km', '12 km', '15 km'],
    correctIndex: 1,
    explanation: 'Combined distance = 2 × 60 = 120 km. Time = 120 / (10 + 14) = 5 hrs. Slower covers 50 km, so M is 60 - 50 = 10 km from the destination.',
    difficulty: 'hard',
    tags: [TAG_MEET],
  }),
  makeQuestion({
    id: 'ph28-meet-pyq-1',
    topic_id: NODE_MEET,
    question_text: 'Two trains start at the same time from Aligarh and Delhi towards each other at 16 km/h and 21 km/h. When they meet, one train has travelled 60 km more than the other. Find the distance between Aligarh and Delhi.',
    options: ['404 km', '424 km', '444 km', '464 km'],
    correctIndex: 2,
    explanation: 'Meeting time = 60 / (21 - 16) = 12 hrs. Total distance = (16 + 21) × 12 = 37 × 12 = 444 km.',
    difficulty: 'medium',
    tags: [TAG_MEET, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph28-meet-pyq-2',
    topic_id: NODE_MEET,
    question_text: 'After crossing each other, P and Q take 16 hours and 25 hours respectively to reach their destinations. If P\'s speed is 15 km/h, find Q\'s speed.',
    options: ['10 km/h', '12 km/h', '12.5 km/h', '14 km/h'],
    correctIndex: 1,
    explanation: 'S_P / S_Q = sqrt(25 / 16) = 5 / 4 => 15 / S_Q = 5 / 4 => S_Q = 12 km/h.',
    difficulty: 'medium',
    tags: [TAG_MEET, TAG_PYQ],
    source: 'CAT Practice Archive',
  }),

  // Stoppage and Delay (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph28-stop-1',
    topic_id: NODE_STOP,
    question_text: 'Excluding stoppages, the speed of a bus is 54 km/h, and including stoppages it is 45 km/h. For how many minutes does the bus stop per hour?',
    options: ['8 mins', '9 mins', '10 mins', '12 mins'],
    correctIndex: 2,
    explanation: 'Stoppage per hour = [(54 - 45) / 54] × 60 = (9/54) × 60 = 10 minutes.',
    difficulty: 'easy',
    tags: [TAG_STOP],
  }),
  makeQuestion({
    id: 'ph28-stop-2',
    topic_id: NODE_STOP,
    question_text: 'Excluding stoppages, a train runs at 80 km/h, and including stoppages it runs at 60 km/h. How many minutes per hour does the train stop?',
    options: ['12 mins', '15 mins', '18 mins', '20 mins'],
    correctIndex: 1,
    explanation: 'Stoppage per hour = [(80 - 60) / 80] × 60 = (20/80) × 60 = 15 minutes.',
    difficulty: 'easy',
    tags: [TAG_STOP],
  }),
  makeQuestion({
    id: 'ph28-stop-3',
    topic_id: NODE_STOP,
    question_text: 'A train covers a 600 km journey at 100 km/h, stopping for 3 minutes after every 75 km. How long does it take to reach the destination?',
    options: ['6 hrs 18 mins', '6 hrs 21 mins', '6 hrs 24 mins', '6 hrs 30 mins'],
    correctIndex: 1,
    explanation: 'Running time = 600/100 = 6 hrs. Stops = (600/75) - 1 = 7 stops. Stop time = 7 × 3 = 21 mins => 6 hrs 21 mins.',
    difficulty: 'medium',
    tags: [TAG_STOP],
  }),
  makeQuestion({
    id: 'ph28-stop-4',
    topic_id: NODE_STOP,
    question_text: 'A bus travels without stoppages at 60 km/h and with stoppages at 48 km/h. Over a 5-hour trip, how many minutes of stoppage did it have in total?',
    options: ['45 mins', '50 mins', '60 mins', '75 mins'],
    correctIndex: 2,
    explanation: 'Stoppage per hour = [(60 - 48)/60] × 60 = 12 mins/hr. Over 5 hours = 5 × 12 = 60 minutes.',
    difficulty: 'easy',
    tags: [TAG_STOP],
  }),
  makeQuestion({
    id: 'ph28-stop-pyq-1',
    topic_id: NODE_STOP,
    question_text: 'A train without stoppage travels at an average speed of 72 km/h and with stoppages at 60 km/h. How many minutes does the train stop on average per hour?',
    options: ['8 mins', '10 mins', '12 mins', '15 mins'],
    correctIndex: 1,
    explanation: 'Stoppage per hour = [(72 - 60) / 72] × 60 = (12/72) × 60 = 10 minutes.',
    difficulty: 'easy',
    tags: [TAG_STOP, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph28-stop-pyq-2',
    topic_id: NODE_STOP,
    question_text: 'A car travels 300 km at 60 km/h, taking a 10-minute break after every 50 km. What is the total time taken for the journey?',
    options: ['5 hrs 40 mins', '5 hrs 50 mins', '6 hrs 00 mins', '6 hrs 10 mins'],
    correctIndex: 1,
    explanation: 'Driving time = 300/60 = 5 hrs. Breaks = (300/50) - 1 = 5 breaks × 10 mins = 50 mins => 5 hrs 50 mins.',
    difficulty: 'easy',
    tags: [TAG_STOP, TAG_PYQ],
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

console.log(`Phase 28 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
