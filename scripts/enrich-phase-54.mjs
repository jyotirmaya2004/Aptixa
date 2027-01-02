import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_CLK = '0fb01d61-6bb1-5ca2-8f8d-a5d2bba1beea';
const NODE_MIO = '878d00d0-14f3-5dea-9caa-6d1fe1235247';
const NODE_CUBE = '598147ab-51da-528f-8f2a-96166967aa71';

const LESSONS = [
  {
    id: 'lesson-reason-clocks-calendar',
    course_node_id: NODE_CLK,
    title: 'Clocks & Calendar Logic: Hand Angles, Mirror Time & Odd Days',
    slug: 'clocks-and-calendar-logic',
    summary: 'Compute exact clock angles |30H - 5.5M|, find mirror time (11:60 - T), and crack any calendar date using odd-day counts.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-clk-1',
        title: 'Clock Angles, Coincidence & Mirror Time',
        content: 'Angle at H:M = |30H - 5.5M| (take 360° - θ if reflex > 180°). Hands coincide 11 times in 12 hrs (22 times in 24 hrs) at M = (60/11)×H past H. Mirror image time = 11:60 - H:M.',
      },
      {
        id: 'sec-clk-2',
        title: 'Calendar Odd-Days System',
        content: 'Normal year = +1 odd day; Leap year = +2 odd days. Century odd days: 100 yrs = 5, 200 = 3, 300 = 1, 400 = 0. Map 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat.',
      },
    ],
    methods: [
      {
        id: 'meth-clk-1',
        name: 'Date-Anchor Odd-Day Accumulation',
        description: 'Break target year Y into (last 400-multiple) + remaining completed centuries + remaining years (count leap years) + days elapsed in target year, reducing mod 7 at every step.',
      },
    ],
    tricks: [
      {
        id: 'trick-clk-1',
        title: '60/11 Coincidence Shortcut',
        content: 'Between H and H+1 o\'clock, hands overlap at exactly (60H / 11) minutes past H!',
      },
    ],
    examples: [
      {
        id: 'ex-clk-1',
        problem: 'Find angle between clock hands at 3:30.',
        solution: '|30(3) - 5.5(30)| = |90 - 165| = 75°.',
      },
    ],
  },
  {
    id: 'lesson-reason-machine-io',
    course_node_id: NODE_MIO,
    title: 'Machine Input-Output Tracing: Shift Rules & Step Counting',
    slug: 'input-output-and-machine-logic',
    summary: 'Decode sorting/alternating machine rules from sample steps, spot auto-placed elements, and trace exact intermediate steps.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-mio-1',
        title: 'Decoding the Sample Transformation',
        content: 'Compare Input with the Final Step first to see the target ordering (e.g., alphabetical words, ascending/descending numbers, or alternating word-number pairs). Then compare Step 1 -> Step 2 to see whether elements shift from left, right, or both ends.',
      },
      {
        id: 'sec-mio-2',
        title: 'Auto-Placement Rule',
        content: 'If the next target item is ALREADY in its required position when its turn arrives, the machine does NOT waste a step — it moves immediately to the next unplaced item!',
      },
    ],
    methods: [
      {
        id: 'meth-mio-1',
        name: 'Tag-and-Cross Trace',
        description: 'Write the input once and cross out each element as it gets locked into place, writing only the step number above it.',
      },
    ],
    tricks: [
      {
        id: 'trick-mio-1',
        title: 'Check Position-Based Arithmetic Rules',
        content: 'If input length stays fixed and values change (e.g., words reversed or numbers +10), test element-wise rules by odd/even index.',
      },
    ],
    examples: [
      {
        id: 'ex-mio-1',
        problem: 'Input: pen 24 book 91 desk 48. Rule: each step moves smallest unplaced word + largest unplaced number to left. Steps?',
        solution: 'Step 1: book 91 pen 24 desk 48. Step 2: book 91 desk 48 pen 24 (complete in 2 steps).',
      },
    ],
  },
  {
    id: 'lesson-reason-cubes-dice',
    course_node_id: NODE_CUBE,
    title: 'Cubes, Dice & Spatial Logic: Painted Cube Formulas & Opposite Faces',
    slug: 'cubes-dice-and-visual-logic',
    summary: 'Master the 3-2-1-0 painted-cube formulas for an n×n×n cube and find opposite faces via the 1-common-face clockwise rule.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cd-1',
        title: 'Painted Cube Formulas (n × n × n = n³ small cubes)',
        content: '3 faces painted (Corners) = 8 ALWAYS (for n >= 2).  2 faces painted (Edges) = 12(n - 2).  1 face painted (Faces) = 6(n - 2)^2.  0 faces painted (Inner core) = (n - 2)^3.',
      },
      {
        id: 'sec-cd-2',
        title: 'One-Common-Face Dice Rule',
        content: 'Given two views of a dice sharing exactly 1 common number X: list the 3 visible faces of each view CLOCKWISE starting from X. Matching positions are opposite each other!',
      },
    ],
    methods: [
      {
        id: 'meth-cd-1',
        name: 'n³ Sum Sanity Check',
        description: 'Always verify that 8 + 12(n-2) + 6(n-2)^2 + (n-2)^3 equals n^3! For n = 4: 8 + 24 + 24 + 8 = 64.',
      },
    ],
    tricks: [
      {
        id: 'trick-cd-1',
        title: 'Standard Dice Sum = 7',
        content: 'In a standard dice, opposite faces ALWAYS sum to 7: 1↔6, 2↔5, 3↔4.',
      },
    ],
    examples: [
      {
        id: 'ex-cd-1',
        problem: '4×4×4 painted cube cut into 64 unit cubes. How many have 2 faces painted?',
        solution: '12(n - 2) = 12(4 - 2) = 24.',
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

const TAG_CLK = { id: 'tag-clocks-calendar', name: 'Clocks & Calendar Logic', slug: 'clocks-and-calendar-logic' };
const TAG_MIO = { id: 'tag-machine-io', name: 'Machine Input-Output Tracing', slug: 'input-output-and-machine-logic' };
const TAG_CUBE = { id: 'tag-cubes-dice', name: 'Cubes, Dice & Spatial Logic', slug: 'cubes-dice-and-visual-logic' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Clocks & Calendar Logic (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph54-clk-1',
    topic_id: NODE_CLK,
    question_text: 'Find the acute angle between the hour hand and minute hand of a clock at 3:30.',
    options: ['60°', '75°', '90°', '105°'],
    correctIndex: 1,
    explanation: 'Angle = |30(3) - 5.5(30)| = |90 - 165| = 75°.',
    difficulty: 'easy',
    tags: [TAG_CLK],
  }),
  makeQuestion({
    id: 'ph54-clk-2',
    topic_id: NODE_CLK,
    question_text: 'How many times do the hour and minute hands of a clock coincide (overlap) in a 24-hour day?',
    options: ['11', '22', '24', '44'],
    correctIndex: 1,
    explanation: 'The hands coincide 11 times in every 12 hours, so 22 times in 24 hours.',
    difficulty: 'easy',
    tags: [TAG_CLK],
  }),
  makeQuestion({
    id: 'ph54-clk-3',
    topic_id: NODE_CLK,
    question_text: 'If 15th August 2022 was a Monday, what day of the week was 15th August 2023?',
    options: ['Sunday', 'Monday', 'Tuesday', 'Wednesday'],
    correctIndex: 2,
    explanation: '2023 is a non-leap year (+1 odd day), so Monday + 1 day = Tuesday.',
    difficulty: 'easy',
    tags: [TAG_CLK],
  }),
  makeQuestion({
    id: 'ph54-clk-4',
    topic_id: NODE_CLK,
    question_text: 'When viewed in a mirror, a clock shows 4:20. What is the actual time?',
    options: ['7:20', '7:40', '8:20', '8:40'],
    correctIndex: 1,
    explanation: 'Actual time = 11:60 - 4:20 = 7:40.',
    difficulty: 'easy',
    tags: [TAG_CLK],
  }),
  makeQuestion({
    id: 'ph54-clk-pyq-1',
    topic_id: NODE_CLK,
    question_text: 'What day of the week was 26th January 1950?',
    options: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    correctIndex: 2,
    explanation: '1900 gives 1 odd day; 49 years (12 leap + 37 normal) give 61 ≡ 5 odd days; Jan 26 gives 26 ≡ 5 odd days. Total = 11 ≡ 4 odd days => Thursday.',
    difficulty: 'medium',
    tags: [TAG_CLK, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph54-clk-pyq-2',
    topic_id: NODE_CLK,
    question_text: 'At what time between 2 and 3 o\'clock will the hands of a clock coincide?',
    options: ['2:10', '2:10 10/11', '2:11 1/11', '2:12'],
    correctIndex: 1,
    explanation: 'Minutes past 2 = (60 × 2) / 11 = 120 / 11 = 10 10/11 minutes => 2:10 10/11.',
    difficulty: 'medium',
    tags: [TAG_CLK, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Machine Input-Output Tracing (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph54-mio-1',
    topic_id: NODE_MIO,
    question_text: 'A word-number machine moves the alphabetically first unplaced word and the largest unplaced number to the next pair of slots from the left in each step. For Input "pen 24 book 91 desk 48", how many steps are needed to complete the arrangement?',
    options: ['1 step', '2 steps', '3 steps', '4 steps'],
    correctIndex: 1,
    explanation: 'Step 1: book 91 pen 24 desk 48. Step 2: book 91 desk 48 pen 24 (already complete in 2 steps).',
    difficulty: 'easy',
    tags: [TAG_MIO],
  }),
  makeQuestion({
    id: 'ph54-mio-2',
    topic_id: NODE_MIO,
    question_text: 'A number machine sorts ascending from the left by moving the smallest unplaced number to the next left slot in each step. Given Input "45 19 62 11 33", what is Step 2?',
    options: ['11 19 33 45 62', '11 19 45 62 33', '11 45 19 33 62', '19 11 45 62 33'],
    correctIndex: 1,
    explanation: 'Step 1 moves 11: "11 45 19 62 33". Step 2 moves 19: "11 19 45 62 33".',
    difficulty: 'easy',
    tags: [TAG_MIO],
  }),
  makeQuestion({
    id: 'ph54-mio-3',
    topic_id: NODE_MIO,
    question_text: 'A machine reverses each word and adds 10 to each number in Step 1 (e.g., "top 15 bin 22" -> "pot 25 nib 32"). What is Step 1 for "rat 40 cup 18"?',
    options: ['tar 50 puc 28', 'tar 30 puc 28', 'art 50 cup 28', 'tar 50 cup 18'],
    correctIndex: 0,
    explanation: 'Reverse "rat" -> "tar", 40+10 = 50, reverse "cup" -> "puc", 18+10 = 28 => "tar 50 puc 28".',
    difficulty: 'easy',
    tags: [TAG_MIO],
  }),
  makeQuestion({
    id: 'ph54-mio-4',
    topic_id: NODE_MIO,
    question_text: 'A machine converts a 4-number row into a 2-number row by summing adjacent pairs (e.g., "4 7 9 3" -> "11 12"). What is the output for "15 8 6 14"?',
    options: ['21 20', '23 20', '23 22', '24 20'],
    correctIndex: 1,
    explanation: '15 + 8 = 23 and 6 + 14 = 20 => "23 20".',
    difficulty: 'easy',
    tags: [TAG_MIO],
  }),
  makeQuestion({
    id: 'ph54-mio-pyq-1',
    topic_id: NODE_MIO,
    question_text: 'For Input "sky 48 moon 15 star 72", a machine places: Step 1 -> smallest word at pos 1; Step 2 -> largest number at pos 2; Step 3 -> next smallest word at pos 3. What is Step 3?',
    options: [
      'moon 72 star sky 48 15',
      'moon 72 sky star 48 15',
      'moon 72 star 48 sky 15',
      'moon 48 star sky 72 15',
    ],
    correctIndex: 0,
    explanation: 'Step 1: moon sky 48 15 star 72. Step 2: moon 72 sky 48 15 star. Step 3 (next word = star): moon 72 star sky 48 15.',
    difficulty: 'medium',
    tags: [TAG_MIO, TAG_PYQ],
    source: 'IBPS PO Practice Archive',
  }),
  makeQuestion({
    id: 'ph54-mio-pyq-2',
    topic_id: NODE_MIO,
    question_text: 'A machine transforms Input "2 5 8 11" by multiplying odd-position numbers by 2 and adding 3 to even-position numbers. What is the output for "4 7 6 9"?',
    options: ['8 10 12 12', '7 14 9 18', '8 14 12 18', '8 10 9 12'],
    correctIndex: 0,
    explanation: 'Pos 1: 4×2 = 8; Pos 2: 7+3 = 10; Pos 3: 6×2 = 12; Pos 4: 9+3 = 12 => "8 10 12 12".',
    difficulty: 'easy',
    tags: [TAG_MIO, TAG_PYQ],
    source: 'Placement Practice Archive',
  }),

  // Cubes, Dice & Spatial Logic (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph54-cube-1',
    topic_id: NODE_CUBE,
    question_text: 'A painted solid cube of side 4 cm is cut into 64 identical 1 cm unit cubes. How many unit cubes have EXACTLY 2 faces painted?',
    options: ['8', '12', '24', '32'],
    correctIndex: 2,
    explanation: '2-face painted cubes = 12(n - 2) = 12(4 - 2) = 24.',
    difficulty: 'easy',
    tags: [TAG_CUBE],
  }),
  makeQuestion({
    id: 'ph54-cube-2',
    topic_id: NODE_CUBE,
    question_text: 'In a 4 cm × 4 cm × 4 cm painted cube cut into 64 unit cubes, how many unit cubes have ZERO faces painted?',
    options: ['4', '8', '12', '16'],
    correctIndex: 1,
    explanation: 'Unpainted inner cubes = (n - 2)³ = (4 - 2)³ = 8.',
    difficulty: 'easy',
    tags: [TAG_CUBE],
  }),
  makeQuestion({
    id: 'ph54-cube-3',
    topic_id: NODE_CUBE,
    question_text: 'Two views of a dice share only the number 1. Reading clockwise from 1 gives (1, 2, 3) in View 1 and (1, 4, 5) in View 2. Which number is opposite to 2?',
    options: ['3', '4', '5', '6'],
    correctIndex: 1,
    explanation: 'Aligning clockwise from common face 1: 2 aligns with 4, and 3 aligns with 5. Thus 4 is opposite 2.',
    difficulty: 'easy',
    tags: [TAG_CUBE],
  }),
  makeQuestion({
    id: 'ph54-cube-4',
    topic_id: NODE_CUBE,
    question_text: 'A painted 5 × 5 × 5 cube is cut into 125 unit cubes. How many unit cubes have EXACTLY 1 face painted?',
    options: ['36', '48', '54', '60'],
    correctIndex: 2,
    explanation: '1-face painted cubes = 6(n - 2)² = 6(5 - 2)² = 6 × 9 = 54.',
    difficulty: 'easy',
    tags: [TAG_CUBE],
  }),
  makeQuestion({
    id: 'ph54-cube-pyq-1',
    topic_id: NODE_CUBE,
    question_text: 'In a standard dice where opposite faces always sum to 7, which number is opposite to 2?',
    options: ['3', '4', '5', '6'],
    correctIndex: 2,
    explanation: 'In a standard dice, 7 - 2 = 5 is opposite to 2.',
    difficulty: 'easy',
    tags: [TAG_CUBE, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph54-cube-pyq-2',
    topic_id: NODE_CUBE,
    question_text: 'A painted cube is cut into 27 identical small cubes. How many small cubes have EXACTLY 3 faces painted?',
    options: ['4', '6', '8', '12'],
    correctIndex: 2,
    explanation: 'Only the 8 corner cubes have 3 faces painted, regardless of n (for n ≥ 2).',
    difficulty: 'easy',
    tags: [TAG_CUBE, TAG_PYQ],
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

console.log(`Phase 54 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
