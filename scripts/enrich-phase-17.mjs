import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_SIT = 'e3781bb4-624b-5cf2-b12a-18e341dc70ba';
const NODE_QUANT_R = '5aa8eb2f-bc21-540b-af39-3108e64ecdd6';
const NODE_DATA_INFO = '617dbe7d-7a92-5b48-8a70-b1054db21ab0';
const NODE_MISC = '086c0c26-a246-5b99-bf25-d1430e2b9755';

const LESSONS = [
  {
    id: 'lesson-reasoning-situational',
    course_node_id: NODE_SIT,
    title: 'Situational Reasoning: Ethical, Calm & Constructive Judgment',
    slug: 'situational-reasoning',
    summary: 'Choose the most responsible, lawful, and solution-focused response in workplace, emergency, and civic scenarios.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sit-1',
        title: 'Priority Hierarchy in Situation Reaction',
        content: 'Evaluate reactions in strict priority: (1) Human safety & immediate aid first, (2) Integrity & lawful escalation, (3) Constructive problem-solving over blame or avoidance.',
      },
    ],
    methods: [
      {
        id: 'meth-sit-1',
        name: 'Safety -> Fact-Check -> Action',
        description: 'Eliminate panic, walk-away, or aggressive responses immediately; pick the calm, proactive step.',
      },
    ],
    tricks: [
      {
        id: 'trick-sit-1',
        title: 'Never Ignore or Escalate Hostilely',
        content: 'Options that "pretend not to see" or "argue angrily" are always wrong in Situational Judgment Tests.',
      },
    ],
    examples: [
      {
        id: 'ex-sit-1',
        problem: 'You notice a teammate accidentally sent a confidential client report to the wrong external email. What should you do first?',
        solution: 'Immediately inform the teammate and your manager/security team so recall/mitigation steps can begin right away.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-quantitative',
    course_node_id: NODE_QUANT_R,
    title: 'Quantitative Reasoning: Number Grids, Missing Numbers & Ages',
    slug: 'quantitative-reasoning',
    summary: 'Solve number matrices, circle/triangle puzzles, and logical age/head-leg problems with quick arithmetic relations.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-qr-1',
        title: '3×3 Matrix Row/Column Scan',
        content: 'In missing-number grids, check whether the largest number sits in the last row or last column. Test: (1) Row/column sum = constant, (2) a×b ± c, (3) a^2 ± b^2, or (4) Product/difference of outer numbers.',
      },
      {
        id: 'sec-qr-2',
        title: 'Heads & Legs + Handshake Formulas',
        content: 'For 2-legged and 4-legged animals: 4-legged count = (Total Legs - 2 × Heads) / 2. For N people shaking hands once with everyone else: Total Handshakes = N(N - 1) / 2.',
      },
    ],
    methods: [
      {
        id: 'meth-qr-1',
        name: 'Target-Cell Direction Check',
        description: 'Scan toward the largest number in each row/column first to decide whether the rule operates horizontally or vertically.',
      },
    ],
    tricks: [
      {
        id: 'trick-qr-1',
        title: 'Cut-in-Half / Two-Leg Shortcut',
        content: '4-legged animals = (Legs / 2) - Heads. Instant 3-second mental math!',
      },
    ],
    examples: [
      {
        id: 'ex-qr-1',
        problem: 'A farm has cows and hens. There are 40 heads and 112 legs. How many cows are there?',
        solution: 'Cows = (112 / 2) - 40 = 56 - 40 = 16 cows (and 24 hens).',
      },
    ],
  },
  {
    id: 'lesson-reasoning-data-info',
    course_node_id: NODE_DATA_INFO,
    title: 'Data Information Reasoning: Decision Criteria & Flowcharts',
    slug: 'data-information-reasoning',
    summary: 'Apply multi-condition eligibility rules, exception clauses, and decision tables accurately to candidate profiles.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-di-1',
        title: 'Checklist + Exception Clause Mapping',
        content: 'Eligibility questions list primary criteria (i–iv) plus exception clauses ("However, if a candidate fails (ii) ONLY, refer to Director"). Create a quick 4-column tick/cross checklist for each candidate.',
      },
    ],
    methods: [
      {
        id: 'meth-di-1',
        name: 'Binary Criterion Matrix',
        description: 'Mark ✓ or ✗ for each numbered criterion and check exceptions ONLY when exactly one criterion has an ✗.',
      },
    ],
    tricks: [
      {
        id: 'trick-di-1',
        title: 'Watch "As on Date" Cutoffs',
        content: 'Always verify age/experience cutoff dates (e.g., "as on 1 Jan 2026") and whether "Data Inadequate" applies if one criterion’s date/score is missing.',
      },
    ],
    examples: [
      {
        id: 'ex-di-1',
        problem: 'Rule: >=60% marks AND >=2 yrs experience (Exception: if <2 yrs exp ONLY, refer to VP if marks >=75%). Candidate has 78% marks and 1 yr experience.',
        solution: 'Passes marks (78% >= 60%), fails experience ONLY, and meets exception (>=75%) -> Refer to VP.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-misc',
    course_node_id: NODE_MISC,
    title: 'Miscellaneous Reasoning: Clocks, Calendars, Cubes & Dice',
    slug: 'miscellaneous-reasoning',
    summary: 'Master high-yield miscellaneous topics: clock angles, calendar odd days, painted cube cuts, and opposite faces on dice.',
    duration_minutes: 16,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-msc-1',
        title: 'Clock Angle & Calendar Odd-Day Formulas',
        content: 'Clock angle at H:M = |30H - 5.5M| (take 360 - θ if reflex angle is excluded). Calendar odd days: Ordinary year = 1 odd day, Leap year = 2 odd days; 100 yrs = 5, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0 odd days.',
      },
      {
        id: 'sec-msc-2',
        title: 'Painted Cube & Standard Dice Rules',
        content: 'For an n×n×n painted cube cut into 1×1×1 cubes: 3-face painted = 8 (always corners); 2-face = 12(n - 2); 1-face = 6(n - 2)^2; 0-face = (n - 2)^3. On a standard die, opposite faces sum to 7; in two dice views sharing one face, rotate clockwise from that face to pair opposites.',
      },
    ],
    methods: [
      {
        id: 'meth-msc-1',
        name: 'Single-Common-Face Clockwise Rotation',
        description: 'When two dice views share 1 number, list 3 faces clockwise from it in both views—corresponding positions are opposite!',
      },
    ],
    tricks: [
      {
        id: 'trick-msc-1',
        title: 'Two-Common-Faces Instant Opposite',
        content: 'If two dice views share TWO numbers (say 2 and 5), the remaining two unmatched numbers are guaranteed opposites!',
      },
    ],
    examples: [
      {
        id: 'ex-msc-1',
        problem: 'Find the smaller angle between clock hands at 4:20.',
        solution: '|30(4) - 5.5(20)| = |120 - 110| = 10°.',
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

const TAG_SIT = { id: 'tag-situational', name: 'Situational Reasoning', slug: 'situational-reasoning' };
const TAG_QR = { id: 'tag-quant-reasoning', name: 'Quantitative Reasoning', slug: 'quantitative-reasoning' };
const TAG_DI = { id: 'tag-data-info-reasoning', name: 'Data Information Reasoning', slug: 'data-information-reasoning' };
const TAG_MISC = { id: 'tag-misc-reasoning', name: 'Miscellaneous Reasoning', slug: 'miscellaneous-reasoning' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Situational Reasoning (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph17-sit-1',
    topic_id: NODE_SIT,
    question_text: 'While walking to an exam center, you witness a cyclist slip and injure his knee. What should you do?',
    options: [
      'Help him safely to the roadside, arrange basic help/call emergency contact, and proceed',
      'Ignore him completely and keep walking',
      'Take a selfie and post it online',
      'Blame him for riding fast',
    ],
    correctIndex: 0,
    explanation: 'Safety and immediate constructive aid come first while balancing your responsibility.',
    difficulty: 'easy',
    tags: [TAG_SIT],
  }),
  makeQuestion({
    id: 'ph17-sit-2',
    topic_id: NODE_SIT,
    question_text: 'You discover a minor calculation bug in a shared module 2 hours before a client demo. What is the best action?',
    options: [
      'Immediately alert your team lead, patch and test the fix, and verify the demo flow',
      'Hide it and hope the client does not notice',
      'Blame the previous developer in front of the client',
      'Cancel the demo without telling anyone',
    ],
    correctIndex: 0,
    explanation: 'Transparency + immediate constructive fix is the responsible professional response.',
    difficulty: 'easy',
    tags: [TAG_SIT],
  }),
  makeQuestion({
    id: 'ph17-sit-3',
    topic_id: NODE_SIT,
    question_text: 'Two colleagues in your project team disagree strongly on an architecture choice, delaying sprint work. As team coordinator, you should:',
    options: [
      'Facilitate a focused meeting comparing pros/cons objectively and decide on a clear path forward',
      'Let them argue indefinitely',
      'Pick your friend’s option without listening',
      'Remove both from the project immediately',
    ],
    correctIndex: 0,
    explanation: 'Objective evaluation and conflict resolution keep the team productive and fair.',
    difficulty: 'easy',
    tags: [TAG_SIT],
  }),
  makeQuestion({
    id: 'ph17-sit-4',
    topic_id: NODE_SIT,
    question_text: 'A customer is upset because their order arrived damaged. What should you do?',
    options: [
      'Apologize calmly, inspect the issue, and initiate a quick replacement or refund per policy',
      'Argue that it was their fault',
      'Disconnect the call',
      'Tell them to read the terms and conditions',
    ],
    correctIndex: 0,
    explanation: 'Empathy + prompt resolution within policy turns a negative experience into trust.',
    difficulty: 'easy',
    tags: [TAG_SIT],
  }),
  makeQuestion({
    id: 'ph17-sit-pyq-1',
    topic_id: NODE_SIT,
    question_text: 'You find an unattended wallet containing cash and an ID card on a college bench. What should you do?',
    options: [
      'Deposit it at the college lost-and-found / security office with a record',
      'Keep the cash and throw the wallet',
      'Leave it there unattended',
      'Give it to a random passerby',
    ],
    correctIndex: 0,
    explanation: 'Handing it to the official lost-and-found ensures safe return to the owner.',
    difficulty: 'easy',
    tags: [TAG_SIT, TAG_PYQ],
    source: 'NDA / CDS SRT',
  }),
  makeQuestion({
    id: 'ph17-sit-pyq-2',
    topic_id: NODE_SIT,
    question_text: 'You smell smoke coming from a lab electrical panel. What is your FIRST step?',
    options: [
      'Alert people nearby, switch off the main power supply if safe, and call campus fire safety',
      'Throw water directly onto the live electrical panel',
      'Lock the door and leave quietly',
      'Open all windows and continue working',
    ],
    correctIndex: 0,
    explanation: 'Never throw water on an electrical fire; cut power safely, alert others, and call emergency services.',
    difficulty: 'easy',
    tags: [TAG_SIT, TAG_PYQ],
    source: 'TCS / Infosys SJT',
  }),

  // Quantitative Reasoning (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph17-qr-1',
    topic_id: NODE_QUANT_R,
    question_text: 'In a parking lot with cars and motorcycles, there are 50 vehicles and 140 wheels. How many cars are there?',
    options: ['15', '20', '25', '30'],
    correctIndex: 1,
    explanation: 'Cars (4 wheels) = (140 / 2) - 50 = 70 - 50 = 20 cars.',
    difficulty: 'easy',
    tags: [TAG_QR],
  }),
  makeQuestion({
    id: 'ph17-qr-2',
    topic_id: NODE_QUANT_R,
    question_text: 'At a conference, 10 people shake hands with every other person exactly once. How many total handshakes occur?',
    options: ['45', '50', '90', '100'],
    correctIndex: 0,
    explanation: 'Handshakes = N(N - 1)/2 = 10 × 9 / 2 = 45.',
    difficulty: 'easy',
    tags: [TAG_QR],
  }),
  makeQuestion({
    id: 'ph17-qr-3',
    topic_id: NODE_QUANT_R,
    question_text: 'Find the missing number in the 3×3 grid:\nRow 1: 4, 7, 15\nRow 2: 6, 5, 17\nRow 3: 8, 9, ?',
    options: ['23', '25', '27', '21'],
    correctIndex: 1,
    explanation: 'Rule: 2×(Col 1) + Col 2 = Col 3. Row 1: 2(4)+7=15; Row 2: 2(6)+5=17; Row 3: 2(8)+9 = 25.',
    difficulty: 'medium',
    tags: [TAG_QR],
  }),
  makeQuestion({
    id: 'ph17-qr-4',
    topic_id: NODE_QUANT_R,
    question_text: 'A snail climbs 3 m up a 12 m pole each day and slips 2 m down each night. On which day does it reach the top?',
    options: ['9th day', '10th day', '11th day', '12th day'],
    correctIndex: 1,
    explanation: 'Net gain = 1 m/day. After 9 days, it is at 9 m. On Day 10, it climbs +3 m to reach 12 m (top) before night!',
    difficulty: 'medium',
    tags: [TAG_QR],
  }),
  makeQuestion({
    id: 'ph17-qr-pyq-1',
    topic_id: NODE_QUANT_R,
    question_text: 'Find the missing number:\nRow 1: 5, 4, 41\nRow 2: 7, 3, 58\nRow 3: 6, 8, ?',
    options: ['96', '100', '104', '88'],
    correctIndex: 1,
    explanation: 'Rule: a^2 + b^2 = c. 5^2 + 4^2 = 41; 7^2 + 3^2 = 58; 6^2 + 8^2 = 36 + 64 = 100.',
    difficulty: 'easy',
    tags: [TAG_QR, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph17-qr-pyq-2',
    topic_id: NODE_QUANT_R,
    question_text: 'A father is 3 times as old as his son. After 12 years, he will be twice as old as his son. What is the son’s present age?',
    options: ['10 years', '12 years', '14 years', '16 years'],
    correctIndex: 1,
    explanation: '3x + 12 = 2(x + 12) => 3x + 12 = 2x + 24 => x = 12 years.',
    difficulty: 'easy',
    tags: [TAG_QR, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Data Information Reasoning (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph17-di-1',
    topic_id: NODE_DATA_INFO,
    question_text: 'Scholarship Rule: (i) >=80% in 12th, (ii) Family income < ₹4 lakh. Exception: If (i) fails ONLY, refer to Dean if income < ₹2 lakh.\nRiya scored 76% and has family income ₹1.8 lakh. Decision:',
    options: ['Grant directly', 'Refer to Dean', 'Reject', 'Data inadequate'],
    correctIndex: 1,
    explanation: 'Riya fails (i) only, passes (ii), and meets the Dean exception (income < ₹2 lakh) -> Refer to Dean.',
    difficulty: 'easy',
    tags: [TAG_DI],
  }),
  makeQuestion({
    id: 'ph17-di-2',
    topic_id: NODE_DATA_INFO,
    question_text: 'Loan Criteria: (i) Age 21–55, (ii) Monthly salary >= ₹35,000, (iii) Credit score >= 700.\nAman is 30 years old, earns ₹42,000/month, and has a credit score of 680 (no exceptions apply). Decision:',
    options: ['Approve loan', 'Reject loan', 'Refer to Manager', 'Data inadequate'],
    correctIndex: 1,
    explanation: 'Aman fails criterion (iii) (680 < 700) with no exception clause -> Reject loan.',
    difficulty: 'easy',
    tags: [TAG_DI],
  }),
  makeQuestion({
    id: 'ph17-di-3',
    topic_id: NODE_DATA_INFO,
    question_text: 'Hiring Rule: (i) B.Tech/MCA, (ii) >=65% aggregate, (iii) Pass coding test.\nNeha is a B.Tech graduate with 72% aggregate; her coding test score is not mentioned in her file. Decision:',
    options: ['Select Neha', 'Reject Neha', 'Data inadequate', 'Refer to HR'],
    correctIndex: 2,
    explanation: 'Criterion (iii) cannot be verified because her coding test result is missing -> Data inadequate.',
    difficulty: 'easy',
    tags: [TAG_DI],
  }),
  makeQuestion({
    id: 'ph17-di-4',
    topic_id: NODE_DATA_INFO,
    question_text: 'Exam Entry Rule: Must carry (i) Admit Card AND (ii) Valid Photo ID (Exception: if Photo ID is missing ONLY, allow provisional entry upon Principal’s verification).\nKabir has his Admit Card, forgot his Photo ID, and gets Principal’s verification. Decision:',
    options: ['Deny entry', 'Allow provisional entry', 'Data inadequate', 'Allow without check'],
    correctIndex: 1,
    explanation: 'Passes (i), fails (ii) only, and satisfies the Principal verification exception -> Allow provisional entry.',
    difficulty: 'easy',
    tags: [TAG_DI],
  }),
  makeQuestion({
    id: 'ph17-di-pyq-1',
    topic_id: NODE_DATA_INFO,
    question_text: 'Management Trainee Criteria: (i) Graduate with >=60%, (ii) Age 22–28 as on 01.01.2026, (iii) Written score >=70. Exception: If (i) fails ONLY, refer to Director if Written >=85.\nDev (born 15.05.2000) has 58% in graduation and 88 in written test. Decision:',
    options: ['Select', 'Refer to Director', 'Reject', 'Data inadequate'],
    correctIndex: 1,
    explanation: 'Age ~25.6 (passes ii), Written 88 (passes iii & exception >=85), fails (i) only -> Refer to Director.',
    difficulty: 'medium',
    tags: [TAG_DI, TAG_PYQ],
    source: 'IBPS PO Style',
  }),
  makeQuestion({
    id: 'ph17-di-pyq-2',
    topic_id: NODE_DATA_INFO,
    question_text: 'Using the same criteria (Graduate >=60%, Age 22–28, Written >=70; exception only for graduation if Written >=85): Sara is 24, has 75% in graduation, and scored 66 in written test. Decision:',
    options: ['Select', 'Refer to Director', 'Reject', 'Data inadequate'],
    correctIndex: 2,
    explanation: 'Sara fails Written score (66 < 70), and no exception applies to the written test -> Reject.',
    difficulty: 'easy',
    tags: [TAG_DI, TAG_PYQ],
    source: 'SBI Clerk Style',
  }),

  // Miscellaneous Reasoning (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph17-msc-1',
    topic_id: NODE_MISC,
    question_text: 'Find the smaller angle between the hour and minute hands of a clock at 3:30.',
    options: ['65°', '75°', '80°', '90°'],
    correctIndex: 1,
    explanation: '|30(3) - 5.5(30)| = |90 - 165| = 75°.',
    difficulty: 'easy',
    tags: [TAG_MISC],
  }),
  makeQuestion({
    id: 'ph17-msc-2',
    topic_id: NODE_MISC,
    question_text: 'If 1st January 2024 was a Monday, what day of the week was 1st January 2025?',
    options: ['Tuesday', 'Wednesday', 'Thursday', 'Monday'],
    correctIndex: 1,
    explanation: '2024 is a leap year (includes Feb 29), so it has 2 odd days. Monday + 2 = Wednesday.',
    difficulty: 'easy',
    tags: [TAG_MISC],
  }),
  makeQuestion({
    id: 'ph17-msc-3',
    topic_id: NODE_MISC,
    question_text: 'A 4×4×4 cube painted red on all outer faces is cut into 64 unit cubes. How many unit cubes have EXACTLY 2 faces painted?',
    options: ['12', '24', '8', '16'],
    correctIndex: 1,
    explanation: '2-face painted cubes = 12(n - 2) = 12(4 - 2) = 24.',
    difficulty: 'medium',
    tags: [TAG_MISC],
  }),
  makeQuestion({
    id: 'ph17-msc-4',
    topic_id: NODE_MISC,
    question_text: 'Two positions of a dice show faces {1, 2, 3} and {1, 3, 5}. Which number is opposite to 2?',
    options: ['5', '1', '3', '4'],
    correctIndex: 0,
    explanation: 'Both views share TWO faces (1 and 3), so the remaining faces (2 and 5) must be opposite each other.',
    difficulty: 'easy',
    tags: [TAG_MISC],
  }),
  makeQuestion({
    id: 'ph17-msc-pyq-1',
    topic_id: NODE_MISC,
    question_text: 'Find the angle between the hands of a clock at 5:10.',
    options: ['85°', '90°', '95°', '100°'],
    correctIndex: 2,
    explanation: '|30(5) - 5.5(10)| = |150 - 55| = 95°.',
    difficulty: 'easy',
    tags: [TAG_MISC, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph17-msc-pyq-2',
    topic_id: NODE_MISC,
    question_text: 'A 5×5×5 cube painted blue on all sides is cut into 125 smaller cubes. How many smaller cubes have NO face painted at all?',
    options: ['8', '27', '54', '64'],
    correctIndex: 1,
    explanation: 'Unpainted inner cubes = (n - 2)^3 = (5 - 2)^3 = 3^3 = 27.',
    difficulty: 'medium',
    tags: [TAG_MISC, TAG_PYQ],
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

console.log(`Phase 17 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
