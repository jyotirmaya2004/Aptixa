import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_BSDT = '29f7e98d-e74b-5bbd-82f8-52a96c0f84d8';
const NODE_AVGS = 'a44ea4ea-3f80-5bf8-90cb-823f4e8617d6';
const NODE_REL = '6aedd3e0-f85d-5ea1-a04b-96c5726131ed';
const NODE_TRN = '65222aa0-3134-546d-8929-d05cd8aa4245';
const NODE_BOAT = '94c09f51-d11c-5905-88a1-f7a338335063';

const LESSONS = [
  {
    id: 'lesson-quant-basic-sdt',
    course_node_id: NODE_BSDT,
    title: 'Basic Speed, Distance & Time: Inverse Ratios & Late/Early Formula',
    slug: 'basic-speed-distance-time',
    summary: 'Use the inverse Speed–Time ratio for fixed distances and compute exact distance from two speeds and arrival-time differences.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-bsdt-1',
        title: 'Constant-Distance Inverse Ratio',
        content: 'When Distance is constant, Speed is INVERSELY proportional to Time: if Speed becomes a/b of usual, Time becomes b/a of usual.',
      },
      {
        id: 'sec-bsdt-2',
        title: 'Two-Speed Late/Early Distance Formula',
        content: 'If a journey at speed S1 vs S2 creates a time difference ΔT (late + early = add; both late or both early = subtract), Distance = [(S1 × S2) / |S1 - S2|] × ΔT.',
      },
    ],
    methods: [
      {
        id: 'meth-bsdt-1',
        name: 'Equal-Time Distance-Gap Trick',
        description: 'If walking at S2 instead of S1 covers ΔD extra distance in the same time, then Time = ΔD / (S2 - S1) immediately.',
      },
    ],
    tricks: [
      {
        id: 'trick-bsdt-1',
        title: 'Fractional Speed Change Time-Shift',
        content: 'Walking at 3/4 speed makes time 4/3 -> extra 1/3 of usual time = late minutes. Multiply late minutes by 3 to get usual time!',
      },
    ],
    examples: [
      {
        id: 'ex-bsdt-1',
        problem: 'At 20 km/h a man is 15 min late; at 30 km/h he is 5 min early. Distance?',
        solution: 'ΔT = (15 + 5)/60 = 1/3 hr. Distance = [(20 × 30) / (30 - 20)] × 1/3 = 60 × 1/3 = 20 km.',
      },
    ],
  },
  {
    id: 'lesson-quant-average-speed',
    course_node_id: NODE_AVGS,
    title: 'Average Speed: Harmonic Mean & Weighted Distance Splits',
    slug: 'average-speed',
    summary: 'Compute true average speed using Total Distance / Total Time, harmonic mean for equal legs, and LCM distance assumption for 3+ segments.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-avgs-1',
        title: 'Golden Definition: Total Distance / Total Time',
        content: 'Average Speed is NEVER the simple average of speeds (unless durations are equal). Always compute Total Distance ÷ Total Time.',
      },
      {
        id: 'sec-avgs-2',
        title: 'Equal-Distance Shortcuts',
        content: 'For 2 equal distances at u and v: Avg Speed = 2uv / (u + v). For 3 equal distances at u, v, w: assume each leg = LCM(u, v, w) and divide 3×LCM by sum of times.',
      },
    ],
    methods: [
      {
        id: 'meth-avgs-1',
        name: 'LCM Distance Assumption',
        description: 'When fractional or equal distance legs are given with speeds like 10, 20, 60, pick a clean Total Distance divisible by all speeds to avoid nested fractions.',
      },
    ],
    tricks: [
      {
        id: 'trick-avgs-1',
        title: 'Equal Time = Arithmetic Mean',
        content: 'Only when the TIME intervals are equal (e.g., 2 hours at u and 2 hours at v) is Average Speed simply (u + v) / 2.',
      },
    ],
    examples: [
      {
        id: 'ex-avgs-1',
        problem: 'Three equal legs at 10, 20, and 60 km/h. Average speed?',
        solution: 'Let each leg = 60 km. Times = 6 + 3 + 1 = 10 hrs. Avg Speed = 180 / 10 = 18 km/h.',
      },
    ],
  },
  {
    id: 'lesson-quant-relative-speed',
    course_node_id: NODE_REL,
    title: 'Relative Speed: Opposite vs Same Direction & Chase Problems',
    slug: 'relative-speed',
    summary: 'Solve head-on meeting, police-thief chase, and staggered-start overtake problems using signed relative speeds.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-rel-1',
        title: 'Opposite vs Same Direction',
        content: 'Moving TOWARDS each other (or away in opposite directions): Relative Speed = S1 + S2. Moving in the SAME direction: Relative Speed = |S1 - S2|.',
      },
      {
        id: 'sec-rel-2',
        title: 'Staggered Start Adjustment',
        content: 'When A starts before B, first compute the distance A covers alone up to B\'s start time. Update the gap between them, then divide that gap by their relative speed.',
      },
    ],
    methods: [
      {
        id: 'meth-rel-1',
        name: 'Reference-Time Gap Alignment',
        description: 'Align both movers to the later departure clock before applying Time = Gap / Relative Speed.',
      },
    ],
    tricks: [
      {
        id: 'trick-rel-1',
        title: 'Distance Covered During Chase',
        content: 'Once you find Catch Time = Initial Gap / (S_fast - S_slow), multiply Catch Time by S_fast to get the exact overtaking distance.',
      },
    ],
    examples: [
      {
        id: 'ex-rel-1',
        problem: 'Stations 110 km apart: A starts at 7 AM (20 km/h), B at 8 AM (25 km/h) toward A. Meeting time?',
        solution: 'By 8 AM, A covers 20 km; gap = 90 km. Relative speed = 20 + 25 = 45 km/h => 90/45 = 2 hrs after 8 AM = 10:00 AM.',
      },
    ],
  },
  {
    id: 'lesson-quant-trains',
    course_node_id: NODE_TRN,
    title: 'Trains: Pole, Platform & Two-Train Crossing Lengths',
    slug: 'trains',
    summary: 'Master exact crossing-distance rules for poles, platforms/bridges, moving pedestrians, and opposite/same-direction trains.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-trn-1',
        title: 'What Distance Must Be Covered?',
        content: 'Crossing a point object (pole, standing man, moving person): Distance = Length of Train (L). Crossing a platform/bridge/tunnel of length P: Distance = L + P. Two trains: Distance = L1 + L2.',
      },
      {
        id: 'sec-trn-2',
        title: 'Speed Unit Discipline',
        content: 'Lengths are in metres and crossing times in seconds, so ALWAYS convert train speeds from km/h to m/s by multiplying by 5/18.',
      },
    ],
    methods: [
      {
        id: 'meth-trn-1',
        name: 'Pole-vs-Platform Time Difference',
        description: 'If a train crosses a pole in t1 seconds and a platform of length P in t2 seconds, Train Speed = P / (t2 - t1), and Train Length = Speed × t1.',
      },
    ],
    tricks: [
      {
        id: 'trick-trn-1',
        title: 'Sitting-Man Crossing Shortcut',
        content: 'When a person sitting in Train A watches Train B pass completely, the crossing distance is ONLY Train B\'s length (L_B), NOT L_A + L_B!',
      },
    ],
    examples: [
      {
        id: 'ex-trn-1',
        problem: 'Train crosses a pole in 12 s and a 150 m bridge in 22 s. Train length?',
        solution: 'Speed = 150 / (22 - 12) = 15 m/s. Train length = 15 × 12 = 180 m.',
      },
    ],
  },
  {
    id: 'lesson-quant-boats-streams',
    course_node_id: NODE_BOAT,
    title: 'Boats & Streams: Downstream, Upstream & Still-Water Recovery',
    slug: 'boats-and-streams',
    summary: 'Convert effortlessly between still-water speed (B), stream speed (S), downstream (D), and upstream (U) speeds.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-boat-1',
        title: 'The Four Core Equations',
        content: 'Downstream D = B + S; Upstream U = B - S. Recovering from D and U: Still-water speed B = (D + U) / 2; Stream speed S = (D - U) / 2.',
      },
      {
        id: 'sec-boat-2',
        title: 'Round-Trip & Time-Ratio Shortcuts',
        content: 'For a round trip of distance d each way: Total Time = d/(B+S) + d/(B-S) = 2dB / (B^2 - S^2). If Upstream time = k × Downstream time, then B / S = (k + 1) / (k - 1).',
      },
    ],
    methods: [
      {
        id: 'meth-boat-1',
        name: 'Simultaneous 1/U and 1/D Elimination',
        description: 'Given two mixed upstream/downstream trips with total times, treat u = 1/U and d = 1/D as linear variables or spot HCF of the distances.',
      },
    ],
    tricks: [
      {
        id: 'trick-boat-1',
        title: 'Componendo-Dividendo for B/S',
        content: 'Whenever you know D : U = p : q, immediately get B : S = (p + q) : (p - q).',
      },
    ],
    examples: [
      {
        id: 'ex-boat-1',
        problem: 'Boat takes twice as long upstream as downstream. Stream = 3 km/h. Boat speed?',
        solution: 'D : U = 2 : 1 => B : S = (2+1) : (2-1) = 3 : 1. Since S = 3, B = 9 km/h.',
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

const TAG_BSDT = { id: 'tag-basic-sdt', name: 'Basic Speed Distance Time', slug: 'basic-speed-distance-time' };
const TAG_AVGS = { id: 'tag-average-speed', name: 'Average Speed', slug: 'average-speed' };
const TAG_REL = { id: 'tag-relative-speed', name: 'Relative Speed', slug: 'relative-speed' };
const TAG_TRN = { id: 'tag-trains', name: 'Trains', slug: 'trains' };
const TAG_BOAT = { id: 'tag-boats-streams', name: 'Boats and Streams', slug: 'boats-and-streams' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Basic Speed Distance Time (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph27-bsdt-1',
    topic_id: NODE_BSDT,
    question_text: 'Walking at 3/4 of his usual speed, a man is 20 minutes late to his office. Find his usual time to reach the office.',
    options: ['45 mins', '60 mins', '75 mins', '80 mins'],
    correctIndex: 1,
    explanation: 'Speed ratio = 3 : 4 => Time ratio = 4 : 3. Difference = 1 unit = 20 mins => Usual time = 3 × 20 = 60 mins.',
    difficulty: 'easy',
    tags: [TAG_BSDT],
  }),
  makeQuestion({
    id: 'ph27-bsdt-2',
    topic_id: NODE_BSDT,
    question_text: 'A cyclist covers 1.5 km in 2.5 minutes. What is his speed in km/h?',
    options: ['24 km/h', '30 km/h', '36 km/h', '40 km/h'],
    correctIndex: 2,
    explanation: '2.5 mins = 2.5/60 = 1/24 hour. Speed = 1.5 / (1/24) = 36 km/h.',
    difficulty: 'easy',
    tags: [TAG_BSDT],
  }),
  makeQuestion({
    id: 'ph27-bsdt-3',
    topic_id: NODE_BSDT,
    question_text: 'A man travels from home to school at 20 km/h and reaches 15 minutes late. Next day he travels at 30 km/h and reaches 5 minutes early. Find the distance.',
    options: ['15 km', '18 km', '20 km', '25 km'],
    correctIndex: 2,
    explanation: 'ΔT = (15 + 5)/60 = 1/3 hr. Distance = [(20 × 30) / (30 - 20)] × (1/3) = 60 × 1/3 = 20 km.',
    difficulty: 'medium',
    tags: [TAG_BSDT],
  }),
  makeQuestion({
    id: 'ph27-bsdt-4',
    topic_id: NODE_BSDT,
    question_text: 'A car covers 240 km in 4 hours. If its speed is reduced by 10 km/h, how much more time will it take to cover the same distance?',
    options: ['36 mins', '40 mins', '45 mins', '48 mins'],
    correctIndex: 3,
    explanation: 'Original speed = 240/4 = 60 km/h. New speed = 50 km/h. New time = 240/50 = 4.8 hrs = 4 hrs 48 mins => 48 mins more.',
    difficulty: 'easy',
    tags: [TAG_BSDT],
  }),
  makeQuestion({
    id: 'ph27-bsdt-pyq-1',
    topic_id: NODE_BSDT,
    question_text: 'A car travels 450 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less. Find the original speed of the car.',
    options: ['40 km/h', '45 km/h', '50 km/h', '55 km/h'],
    correctIndex: 1,
    explanation: '450/x - 450/(x+5) = 1 => x(x+5) = 2250 = 45 × 50 => x = 45 km/h.',
    difficulty: 'medium',
    tags: [TAG_BSDT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph27-bsdt-pyq-2',
    topic_id: NODE_BSDT,
    question_text: 'If a person walks at 14 km/h instead of 10 km/h, he would have walked 20 km more in the same time. Find the actual distance travelled by him.',
    options: ['40 km', '50 km', '60 km', '70 km'],
    correctIndex: 1,
    explanation: 'Time = ΔD / ΔS = 20 / (14 - 10) = 5 hours. Actual distance = 10 × 5 = 50 km.',
    difficulty: 'easy',
    tags: [TAG_BSDT, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Average Speed (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph27-avgs-1',
    topic_id: NODE_AVGS,
    question_text: 'A car covers the first half of a journey at 30 km/h and the second half at 60 km/h. Find its average speed.',
    options: ['40 km/h', '42 km/h', '45 km/h', '48 km/h'],
    correctIndex: 0,
    explanation: 'Average speed = (2 × 30 × 60) / (30 + 60) = 3600 / 90 = 40 km/h.',
    difficulty: 'easy',
    tags: [TAG_AVGS],
  }),
  makeQuestion({
    id: 'ph27-avgs-2',
    topic_id: NODE_AVGS,
    question_text: 'A man travels three equal distances at speeds of 10 km/h, 20 km/h, and 60 km/h. Find his average speed for the whole journey.',
    options: ['15 km/h', '18 km/h', '20 km/h', '30 km/h'],
    correctIndex: 1,
    explanation: 'Let each leg = 60 km. Times = 6 + 3 + 1 = 10 hrs. Avg speed = 180 / 10 = 18 km/h.',
    difficulty: 'medium',
    tags: [TAG_AVGS],
  }),
  makeQuestion({
    id: 'ph27-avgs-3',
    topic_id: NODE_AVGS,
    question_text: 'A bus travels 120 km at 40 km/h and the next 180 km at 60 km/h. What is its average speed for the entire trip?',
    options: ['48 km/h', '50 km/h', '52 km/h', '54 km/h'],
    correctIndex: 1,
    explanation: 'Total distance = 120 + 180 = 300 km. Total time = 3 + 3 = 6 hrs. Avg speed = 300 / 6 = 50 km/h.',
    difficulty: 'easy',
    tags: [TAG_AVGS],
  }),
  makeQuestion({
    id: 'ph27-avgs-4',
    topic_id: NODE_AVGS,
    question_text: 'A cyclist rides for 2 hours at 15 km/h and then for 3 hours at 20 km/h. Find his average speed.',
    options: ['17 km/h', '17.5 km/h', '18 km/h', '18.5 km/h'],
    correctIndex: 2,
    explanation: 'Total distance = 2(15) + 3(20) = 90 km. Total time = 5 hrs. Avg speed = 90 / 5 = 18 km/h.',
    difficulty: 'easy',
    tags: [TAG_AVGS],
  }),
  makeQuestion({
    id: 'ph27-avgs-pyq-1',
    topic_id: NODE_AVGS,
    question_text: 'A person covers 25% of a distance at 30 km/h and the remaining 75% at 45 km/h. Find the average speed for the whole journey.',
    options: ['36 km/h', '37.5 km/h', '40 km/h', '42 km/h'],
    correctIndex: 2,
    explanation: 'Let total distance = 100 km. Time = 25/30 + 75/45 = 5/6 + 5/3 = 2.5 hrs. Avg speed = 100 / 2.5 = 40 km/h.',
    difficulty: 'medium',
    tags: [TAG_AVGS, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph27-avgs-pyq-2',
    topic_id: NODE_AVGS,
    question_text: 'A man goes to a place at 24 km/h and returns at 36 km/h. Find his average speed for the round trip.',
    options: ['28.8 km/h', '29.4 km/h', '30 km/h', '31.2 km/h'],
    correctIndex: 0,
    explanation: 'Average speed = (2 × 24 × 36) / (24 + 36) = 1728 / 60 = 28.8 km/h.',
    difficulty: 'easy',
    tags: [TAG_AVGS, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Relative Speed (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph27-rel-1',
    topic_id: NODE_REL,
    question_text: 'Two cars start from two towns 300 km apart and move towards each other at 45 km/h and 55 km/h. After how many hours will they meet?',
    options: ['2 hours', '2.5 hours', '3 hours', '3.5 hours'],
    correctIndex: 2,
    explanation: 'Relative speed = 45 + 55 = 100 km/h. Meeting time = 300 / 100 = 3 hours.',
    difficulty: 'easy',
    tags: [TAG_REL],
  }),
  makeQuestion({
    id: 'ph27-rel-2',
    topic_id: NODE_REL,
    question_text: 'A thief is spotted by a policeman from 200 m away. The thief runs at 8 km/h and the policeman chases at 10 km/h. In how many minutes will the policeman catch the thief?',
    options: ['4 mins', '5 mins', '6 mins', '8 mins'],
    correctIndex: 2,
    explanation: 'Relative speed = 2 km/h = 2 × (5/18) = 5/9 m/s. Time = 200 / (5/9) = 360 sec = 6 minutes.',
    difficulty: 'medium',
    tags: [TAG_REL],
  }),
  makeQuestion({
    id: 'ph27-rel-3',
    topic_id: NODE_REL,
    question_text: 'Two friends start from the same point and walk in the same direction at 5 km/h and 7 km/h. After 4 hours, how far apart are they?',
    options: ['6 km', '8 km', '10 km', '12 km'],
    correctIndex: 1,
    explanation: 'Relative speed = 7 - 5 = 2 km/h. Separation = 2 × 4 = 8 km.',
    difficulty: 'easy',
    tags: [TAG_REL],
  }),
  makeQuestion({
    id: 'ph27-rel-4',
    topic_id: NODE_REL,
    question_text: 'A bus starts at 8:00 AM at 40 km/h. A car starts from the same point at 9:30 AM in the same direction at 60 km/h. At what time will the car overtake the bus?',
    options: ['11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM'],
    correctIndex: 2,
    explanation: 'By 9:30 AM, bus is ahead by 1.5 × 40 = 60 km. Relative speed = 60 - 40 = 20 km/h. Time = 60/20 = 3 hrs after 9:30 AM = 12:30 PM.',
    difficulty: 'medium',
    tags: [TAG_REL],
  }),
  makeQuestion({
    id: 'ph27-rel-pyq-1',
    topic_id: NODE_REL,
    question_text: 'Two stations A and B are 110 km apart. One train starts from A at 7 AM at 20 km/h towards B. Another starts from B at 8 AM at 25 km/h towards A. At what time will they meet?',
    options: ['9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM'],
    correctIndex: 1,
    explanation: 'By 8 AM, Train A covers 20 km; remaining gap = 90 km. Relative speed = 45 km/h => 90/45 = 2 hrs after 8 AM = 10:00 AM.',
    difficulty: 'medium',
    tags: [TAG_REL, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph27-rel-pyq-2',
    topic_id: NODE_REL,
    question_text: 'A dog chases a rabbit that is 150 m ahead. If the dog runs at 16 m/s and the rabbit at 11 m/s, in how many seconds will the dog catch the rabbit?',
    options: ['25 sec', '30 sec', '35 sec', '40 sec'],
    correctIndex: 1,
    explanation: 'Relative speed = 16 - 11 = 5 m/s. Time = 150 / 5 = 30 seconds.',
    difficulty: 'easy',
    tags: [TAG_REL, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),

  // Trains (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph27-trn-1',
    topic_id: NODE_TRN,
    question_text: 'A 150 m long train is running at 54 km/h. How many seconds will it take to cross a standing pole?',
    options: ['8 sec', '10 sec', '12 sec', '15 sec'],
    correctIndex: 1,
    explanation: '54 km/h = 54 × 5/18 = 15 m/s. Time = 150 / 15 = 10 seconds.',
    difficulty: 'easy',
    tags: [TAG_TRN],
  }),
  makeQuestion({
    id: 'ph27-trn-2',
    topic_id: NODE_TRN,
    question_text: 'A train 200 m long crosses a 300 m long platform in 25 seconds. Find the speed of the train in km/h.',
    options: ['54 km/h', '60 km/h', '72 km/h', '80 km/h'],
    correctIndex: 2,
    explanation: 'Total distance = 200 + 300 = 500 m. Speed = 500 / 25 = 20 m/s = 20 × 18/5 = 72 km/h.',
    difficulty: 'easy',
    tags: [TAG_TRN],
  }),
  makeQuestion({
    id: 'ph27-trn-3',
    topic_id: NODE_TRN,
    question_text: 'Two trains of lengths 120 m and 180 m run in opposite directions at 42 km/h and 48 km/h. In how many seconds will they cross each other?',
    options: ['10 sec', '12 sec', '15 sec', '18 sec'],
    correctIndex: 1,
    explanation: 'Total length = 120 + 180 = 300 m. Relative speed = 42 + 48 = 90 km/h = 25 m/s. Time = 300 / 25 = 12 seconds.',
    difficulty: 'easy',
    tags: [TAG_TRN],
  }),
  makeQuestion({
    id: 'ph27-trn-4',
    topic_id: NODE_TRN,
    question_text: 'A train 180 m long running at 60 km/h overtakes a man walking in the same direction at 6 km/h. How long does it take to pass him?',
    options: ['10 sec', '12 sec', '14 sec', '15 sec'],
    correctIndex: 1,
    explanation: 'Relative speed = 60 - 6 = 54 km/h = 15 m/s. Time = 180 / 15 = 12 seconds.',
    difficulty: 'easy',
    tags: [TAG_TRN],
  }),
  makeQuestion({
    id: 'ph27-trn-pyq-1',
    topic_id: NODE_TRN,
    question_text: 'A train crosses a pole in 12 seconds and a 150 m long bridge in 22 seconds. Find the length of the train.',
    options: ['150 m', '160 m', '180 m', '200 m'],
    correctIndex: 2,
    explanation: 'Extra 10 seconds covers the 150 m bridge => Speed = 150/10 = 15 m/s. Train length = 15 × 12 = 180 m.',
    difficulty: 'medium',
    tags: [TAG_TRN, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph27-trn-pyq-2',
    topic_id: NODE_TRN,
    question_text: 'Two trains 140 m and 160 m long run in the same direction on parallel tracks at 60 km/h and 42 km/h. How long will the faster train take to completely pass the slower train?',
    options: ['45 sec', '50 sec', '60 sec', '75 sec'],
    correctIndex: 2,
    explanation: 'Total length = 140 + 160 = 300 m. Relative speed = 60 - 42 = 18 km/h = 5 m/s. Time = 300 / 5 = 60 seconds.',
    difficulty: 'medium',
    tags: [TAG_TRN, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Boats and Streams (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph27-boat-1',
    topic_id: NODE_BOAT,
    question_text: 'A boatman rows 36 km downstream in 4 hours and returns upstream in 6 hours. Find the speed of the boat in still water.',
    options: ['6.5 km/h', '7 km/h', '7.5 km/h', '8 km/h'],
    correctIndex: 2,
    explanation: 'D = 36/4 = 9 km/h, U = 36/6 = 6 km/h. Still-water speed = (9 + 6) / 2 = 7.5 km/h.',
    difficulty: 'easy',
    tags: [TAG_BOAT],
  }),
  makeQuestion({
    id: 'ph27-boat-2',
    topic_id: NODE_BOAT,
    question_text: 'The speed of a boat in still water is 12 km/h and the speed of the stream is 3 km/h. How much time will it take to go 45 km downstream and 27 km upstream?',
    options: ['5 hours', '6 hours', '7 hours', '8 hours'],
    correctIndex: 1,
    explanation: 'D = 15 km/h => 45/15 = 3 hrs. U = 9 km/h => 27/9 = 3 hrs. Total time = 3 + 3 = 6 hours.',
    difficulty: 'easy',
    tags: [TAG_BOAT],
  }),
  makeQuestion({
    id: 'ph27-boat-3',
    topic_id: NODE_BOAT,
    question_text: 'A man can row at 8 km/h in still water. If the river flows at 2 km/h, it takes him 4 hours to row to a place and return. How far is the place?',
    options: ['12 km', '15 km', '16 km', '18 km'],
    correctIndex: 1,
    explanation: 'D = 10, U = 6. d/10 + d/6 = 4 => 8d/30 = 4 => d = 15 km.',
    difficulty: 'medium',
    tags: [TAG_BOAT],
  }),
  makeQuestion({
    id: 'ph27-boat-4',
    topic_id: NODE_BOAT,
    question_text: 'A boat takes twice as long to row upstream as to row the same distance downstream. If the speed of the stream is 3 km/h, find the speed of the boat in still water.',
    options: ['6 km/h', '8 km/h', '9 km/h', '12 km/h'],
    correctIndex: 2,
    explanation: 'D : U = 2 : 1 => B : S = (2+1) : (2-1) = 3 : 1. Since S = 3, B = 9 km/h.',
    difficulty: 'medium',
    tags: [TAG_BOAT],
  }),
  makeQuestion({
    id: 'ph27-boat-pyq-1',
    topic_id: NODE_BOAT,
    question_text: 'A boat covers 24 km upstream and 36 km downstream in 6 hours, while it covers 36 km upstream and 24 km downstream in 6.5 hours. Find the speed of the stream.',
    options: ['1 km/h', '1.5 km/h', '2 km/h', '2.5 km/h'],
    correctIndex: 2,
    explanation: 'Adding: 60/U + 60/D = 12.5 => 1/U + 1/D = 5/24. Subtracting: 12/U - 12/D = 0.5 => 1/U - 1/D = 1/24. Solving: U = 8, D = 12 => Stream = (12 - 8)/2 = 2 km/h.',
    difficulty: 'hard',
    tags: [TAG_BOAT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph27-boat-pyq-2',
    topic_id: NODE_BOAT,
    question_text: 'A swimmer swims 18 km downstream in 3 hours and 10 km upstream in 5 hours. Find the speed of the stream.',
    options: ['1 km/h', '2 km/h', '3 km/h', '4 km/h'],
    correctIndex: 1,
    explanation: 'D = 18/3 = 6 km/h, U = 10/5 = 2 km/h. Stream speed = (6 - 2) / 2 = 2 km/h.',
    difficulty: 'easy',
    tags: [TAG_BOAT, TAG_PYQ],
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

console.log(`Phase 27 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
