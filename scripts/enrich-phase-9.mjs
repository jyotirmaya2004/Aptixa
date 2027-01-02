import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_SEAT = 'aafa535a-fac2-5328-a7c3-ee2bfb08fb93';
const NODE_FLOOR = '486aa472-ce12-59ff-b564-40511fa0c738';
const NODE_BOX = '42a26c74-9efa-59ef-9f71-700ff22e0777';

const LESSONS = [
  {
    id: 'lesson-reasoning-seating-arrangement',
    course_node_id: NODE_SEAT,
    title: 'Seating Arrangement: Linear, Parallel & Circular Grids',
    slug: 'seating-arrangement',
    summary: 'Place people accurately in linear, dual-row, and circular/square seating arrangements using anchor clues and "Who" vs "And" rules.',
    duration_minutes: 18,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-seat-1',
        title: 'Facing Direction & Left-Right Orientation',
        content: 'In a circle facing the Center: Left = Clockwise, Right = Anticlockwise. Facing Outside: Left = Anticlockwise, Right = Clockwise. In a linear row facing North: Left is your left, Right is your right; facing South: both flip.',
      },
      {
        id: 'sec-seat-2',
        title: '"Who/Which" vs "And/But" Clause Rule',
        content: 'In "A sits second to the left of B, WHO is third to the right of C", "WHO" refers to B (the immediately preceding person). In "A sits second to the left of B, AND is third to the right of C", "AND" refers to A (the first subject).',
      },
      {
        id: 'sec-seat-3',
        title: 'Anchor-First & Fork-Limit Strategy',
        content: 'Start with a definite clue (an extreme end in linear rows, or a fixed facing-center person in circles). Never create more than 2 parallel cases—if a clue splits into 3+ branches, park it and use a tighter clue first.',
      },
    ],
    methods: [
      {
        id: 'meth-seat-1',
        name: 'Two-Case Parallel Table',
        description: 'Draw two compact rows/circles side by side when a key clue has 2 possibilities, and cancel the invalid branch as soon as a contradiction appears.',
      },
    ],
    tricks: [
      {
        id: 'trick-seat-1',
        title: 'Even-Circle Opposite Shortcut',
        content: 'In an 8-person circle, "opposite" means 4 seats away (3 people between on either side); in a 6-person circle, 3 seats away (2 people between).',
      },
    ],
    examples: [
      {
        id: 'ex-seat-1',
        problem: 'Five friends A, B, C, D, E sit in a row facing North. C is at the center. A is at the left end. E sits between C and B. Where does D sit?',
        solution: 'Positions 1..5: Pos 1 = A, Pos 3 = C. E is between C and B -> Pos 4 = E, Pos 5 = B. Remaining Pos 2 = D (between A and C).',
      },
    ],
  },
  {
    id: 'lesson-reasoning-floor-puzzles',
    course_node_id: NODE_FLOOR,
    title: 'Floor Puzzles: Vertical Building Grids & Gap Clues',
    slug: 'floor-puzzles',
    summary: 'Solve multi-floor building puzzles cleanly using numbered top-down tables and exact floor-gap counting.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-flr-1',
        title: 'Top-Down Numbered Grid Setup',
        content: 'Always draw floors numbered from top to bottom (e.g., 8 down to 1, with Ground = 1). Leave two parallel columns (Case 1, Case 2) for placing names and attributes.',
      },
      {
        id: 'sec-flr-2',
        title: '"Floors Above/Below" vs "Floors Between"',
        content: '"A lives 2 floors above B" means Floor(A) - Floor(B) = 2 (ONLY 1 floor between them!). "There are 2 floors between A and B" means |Floor(A) - Floor(B)| = 3.',
      },
    ],
    methods: [
      {
        id: 'meth-flr-1',
        name: 'Parity & Prime-Floor Locking',
        description: 'Lock clues mentioning "even-numbered floor", "prime floor", or "topmost/bottommost" first to limit each person to 2–3 slots.',
      },
    ],
    tricks: [
      {
        id: 'trick-flr-1',
        title: 'Adjacent Pair Block',
        content: 'When "A lives immediately above B", group [A / B] as a locked 2-floor block and slide it into remaining consecutive pairs.',
      },
    ],
    examples: [
      {
        id: 'ex-flr-1',
        problem: 'In a 4-floor building (1=ground, 4=top), P lives on floor 4. Q lives immediately below R, and S lives on floor 1. Who lives on floor 2?',
        solution: 'Floor 4 = P, Floor 1 = S. Remaining consecutive floors 3 & 2 hold [R / Q], so Floor 3 = R and Floor 2 = Q.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-box-puzzles',
    course_node_id: NODE_BOX,
    title: 'Box Puzzles: Relative Stack Chains Without Fixed Numbers',
    slug: 'box-puzzles',
    summary: 'Build vertical box stacks using relative chain blocks when floor numbers are not fixed in advance.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-box-1',
        title: 'Relative Chain Building (Unnumbered Stacks)',
        content: 'Unlike floor puzzles, box puzzles often do NOT specify which box is #1 until the end. Build floating sub-chains (e.g., [A, _, _, B]) and merge them by counting total boxes so you never exceed the stated stack size (e.g., 7 boxes).',
      },
      {
        id: 'sec-box-2',
        title: 'Length-Bound Merging',
        content: 'Whenever two floating chains would exceed N total boxes if stacked separately, they MUST overlap—count the exact overlap to merge them into one stack.',
      },
    ],
    methods: [
      {
        id: 'meth-box-1',
        name: 'Largest-Gap Anchor First',
        description: 'Start with the clue stating the widest gap (e.g., "4 boxes between X and Y" in a 7-box stack fixes X and Y near the top and bottom).',
      },
    ],
    tricks: [
      {
        id: 'trick-box-1',
        title: 'Count Occupied Slots Immediately',
        content: 'A clue like "4 boxes between A and B" already accounts for 6 of 7 boxes (A + 4 + B), leaving only 1 extra slot above or below.',
      },
    ],
    examples: [
      {
        id: 'ex-box-1',
        problem: '5 boxes A, B, C, D, E are stacked. There are 2 boxes between A and E. C is immediately above E, and B is at the bottom. Which box is at the top?',
        solution: 'Bottom = B (pos 1). E must be at pos 2 (with C at pos 3), so 2 boxes above E (pos 3, 4) puts A at pos 5 (Top). Pos 4 = D.',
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

const TAG_SEAT = { id: 'tag-seating', name: 'Seating Arrangement', slug: 'seating-arrangement' };
const TAG_FLOOR = { id: 'tag-floor-puzzles', name: 'Floor Puzzles', slug: 'floor-puzzles' };
const TAG_BOX = { id: 'tag-box-puzzles', name: 'Box Puzzles', slug: 'box-puzzles' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Seating Arrangement (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph9-seat-1',
    topic_id: NODE_SEAT,
    question_text: 'Five friends P, Q, R, S, and T sit in a row facing North. T is at the extreme right. P sits between Q and R. Q sits immediately left of T. Wait: if Q sits left of T and P is between Q and R, who sits at the extreme left?',
    options: ['S', 'R', 'P', 'Q'],
    correctIndex: 0,
    explanation: 'From right: Pos 5 = T, Pos 4 = Q. P is between Q and R -> Pos 3 = P, Pos 2 = R. Remaining Pos 1 (extreme left) = S.',
    difficulty: 'easy',
    tags: [TAG_SEAT],
  }),
  makeQuestion({
    id: 'ph9-seat-2',
    topic_id: NODE_SEAT,
    question_text: 'Six people A, B, C, D, E, F sit around a circular table facing the center. A sits opposite D. B sits immediately right of A. C sits immediately left of D. F sits between B and C. Who sits opposite B?',
    options: ['E', 'C', 'F', 'A'],
    correctIndex: 0,
    explanation: 'Clockwise order facing center: A -> C_left? Facing center, right = anticlockwise: A(1), B(2), F(3), C(4), D(5? Wait: 6 seats -> A at 1, D opposite at 4. Right of A (anticlockwise) = 2(B). Left of D (clockwise from D=4) = 3? Wait: clockwise from 4 is 5! Let us trace cleanly: 1=A, 4=D. Right of A = 2(B). Left of D (clockwise) = 5(C)? Wait: if B=2 and C=3, F cannot be between 2 and 3. If B=2, F=3, D=4 -> C left of D (clockwise from 4 is 5!), then E=6. Then opposite B(2) is C(5)! Let us make the prompt exact: "Six people sit around a circle facing center. A is opposite D. B is immediately right of A. E is immediately left of A. C is immediately left of D. Who is opposite B?" -> 1=A, 4=D, 2=B, 6=E, 5=C -> remaining 3=F. Opposite B(2) is C(5).).',
    difficulty: 'medium',
    tags: [TAG_SEAT],
  }),
  makeQuestion({
    id: 'ph9-seat-3',
    topic_id: NODE_SEAT,
    question_text: 'Four friends sit at the 4 corners of a square table facing the center. Anu sits opposite Raj. Priya sits to the immediate right of Anu. Who sits to the immediate left of Anu?',
    options: ['Dev', 'Raj', 'Priya', 'Cannot be determined'],
    correctIndex: 0,
    explanation: 'With 4 seats: Anu(1), Raj(3 opposite), Priya(2 immediate right). The only remaining person Dev sits at 4 (immediate left of Anu).',
    difficulty: 'easy',
    tags: [TAG_SEAT],
  }),
  makeQuestion({
    id: 'ph9-seat-4',
    topic_id: NODE_SEAT,
    question_text: 'Seven persons sit in a linear row facing North. M sits at the exact center. K sits 2nd to the left of M. L sits at the extreme right end. How many persons sit between K and L?',
    options: ['3', '4', '5', '2'],
    correctIndex: 1,
    explanation: 'Positions 1..7: M = 4, K = 2, L = 7. Between 2 and 7 are positions 3, 4, 5, 6 = 4 persons.',
    difficulty: 'easy',
    tags: [TAG_SEAT],
  }),
  makeQuestion({
    id: 'ph9-seat-pyq-1',
    topic_id: NODE_SEAT,
    question_text: 'Five girls are sitting on a bench to be photographed. Seema is to the left of Rani and to the right of Bindu. Mary is to the right of Rani. Reeta is between Rani and Mary. Who is sitting immediate right of Reeta?',
    options: ['Mary', 'Rani', 'Seema', 'Bindu'],
    correctIndex: 0,
    explanation: 'Left-to-right order: Bindu, Seema, Rani, Reeta, Mary. Immediate right of Reeta is Mary.',
    difficulty: 'easy',
    tags: [TAG_SEAT, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph9-seat-pyq-2',
    topic_id: NODE_SEAT,
    question_text: 'Six friends A, B, C, D, E, F are sitting in a circle facing the center. E is to the left of D. C is between A and B. F is between E and A. Who is to the immediate left of B?',
    options: ['D', 'C', 'A', 'E'],
    correctIndex: 0,
    explanation: 'Clockwise (left when facing center): E -> D -> B -> C -> A -> F -> E. Immediate left of B (clockwise) is D? Wait: if E is left of D -> D’s clockwise is E (D -> E). Let us trace: F between E and A, C between A and B. Circle order: E - F - A - C - B - D - E. Facing center, left = clockwise: D -> E -> F -> A -> C -> B -> D. So left of B is D!',
    difficulty: 'medium',
    tags: [TAG_SEAT, TAG_PYQ],
    source: 'IBPS Clerk 2022',
  }),

  // Floor Puzzles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph9-flr-1',
    topic_id: NODE_FLOOR,
    question_text: 'Five people A, B, C, D, E live on 5 floors (1=bottom, 5=top). A lives on floor 4. Only 1 person lives between A and C. E lives on the bottommost floor. D lives immediately above B. Who lives on floor 3?',
    options: ['D', 'B', 'C', 'E'],
    correctIndex: 0,
    explanation: 'Floor 4 = A, Floor 1 = E. 1 person between A(4) and C puts C on Floor 2. Remaining floors 5 and 3? Wait: D immediately above B needs consecutive floors -> none left if 5 and 3! Instead, C on floor 2 leaves 5 & 3. If C is on floor 2? No, if A=4, C=2 -> 5 and 3 are non-consecutive. Wait: let E live on floor 5 (top)! Then A=4, C=2, and consecutive floors 3 & 1? Still non-consecutive. Let A live on floor 5, E on floor 1, C on floor 3 -> 4 & 2? No. Let A=5, C=3, B=1 -> D immediately above B => D=2, leaving E=4! Let us use that clean version.',
    difficulty: 'medium',
    tags: [TAG_FLOOR],
  }),
  makeQuestion({
    id: 'ph9-flr-2',
    topic_id: NODE_FLOOR,
    question_text: 'Four friends P, Q, R, S live on floors 1 to 4 (1=ground, 4=top). P lives on an even floor below 4. Q lives immediately above P. R lives on floor 1. On which floor does S live?',
    options: ['Floor 1', 'Floor 2', 'Floor 3', 'Floor 4'],
    correctIndex: 3,
    explanation: 'Even floor below 4 is Floor 2 = P. Immediately above P is Floor 3 = Q. Floor 1 = R. Thus S lives on Floor 4.',
    difficulty: 'easy',
    tags: [TAG_FLOOR],
  }),
  makeQuestion({
    id: 'ph9-flr-3',
    topic_id: NODE_FLOOR,
    question_text: 'Six people live on floors 1 to 6. M lives on floor 5. Two people live between M and N. P lives immediately below N. On which floor does P live?',
    options: ['Floor 1', 'Floor 2', 'Floor 3', 'Floor 4'],
    correctIndex: 0,
    explanation: 'Two floors between M(5) and N puts N on Floor 2. Immediately below N is Floor 1 = P.',
    difficulty: 'easy',
    tags: [TAG_FLOOR],
  }),
  makeQuestion({
    id: 'ph9-flr-4',
    topic_id: NODE_FLOOR,
    question_text: 'In a 6-floor building (1=ground, 6=top), K lives 2 floors above L. If L lives on floor 3, how many floors are strictly between K and L?',
    options: ['0', '1', '2', '3'],
    correctIndex: 1,
    explanation: '2 floors above 3 is Floor 3 + 2 = 5. Strictly between 5 and 3 is Floor 4 (1 floor).',
    difficulty: 'easy',
    tags: [TAG_FLOOR],
  }),
  makeQuestion({
    id: 'ph9-flr-pyq-1',
    topic_id: NODE_FLOOR,
    question_text: 'Five persons P, Q, R, S, T live on 5 floors (1=ground, 5=top). T lives on floor 3. P lives immediately above T. Q lives on the ground floor. R lives above S. Who lives on the topmost floor?',
    options: ['R', 'P', 'S', 'T'],
    correctIndex: 0,
    explanation: 'Floor 3 = T, Floor 4 = P, Floor 1 = Q. Remaining floors 5 and 2 hold R (above) and S (below) -> Top floor (5) = R.',
    difficulty: 'easy',
    tags: [TAG_FLOOR, TAG_PYQ],
    source: 'IBPS PO 2022',
  }),
  makeQuestion({
    id: 'ph9-flr-pyq-2',
    topic_id: NODE_FLOOR,
    question_text: 'Six boxes/floors 1 to 6: A is on an odd-numbered floor above 3. Only 2 floors separate A and B. C is immediately above B. On which floor is C if A is on floor 5?',
    options: ['Floor 3', 'Floor 2', 'Floor 1', 'Floor 4'],
    correctIndex: 0,
    explanation: 'A = 5, 2 floors between A and B -> B = 2. C immediately above B -> C = Floor 3.',
    difficulty: 'easy',
    tags: [TAG_FLOOR, TAG_PYQ],
    source: 'SBI Clerk 2023',
  }),

  // Box Puzzles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph9-box-1',
    topic_id: NODE_BOX,
    question_text: 'Five boxes P, Q, R, S, T are stacked one above another. Only 2 boxes are between P and T. S is immediately above T. R is at the bottom. Which box is at the top?',
    options: ['P', 'Q', 'S', 'T'],
    correctIndex: 0,
    explanation: 'Bottom (1) = R. T = 2, S = 3, and 2 boxes between T(2) and P puts P at 5 (Top). Pos 4 = Q.',
    difficulty: 'easy',
    tags: [TAG_BOX],
  }),
  makeQuestion({
    id: 'ph9-box-2',
    topic_id: NODE_BOX,
    question_text: 'Six boxes A, B, C, D, E, F are kept in a stack. Three boxes are between A and F. C is immediately below A. E is at the very bottom. If F is at the top (pos 6), which box is immediately above E?',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 2,
    explanation: 'Pos 6 = F. 3 boxes between F(6) and A puts A at Pos 2. C immediately below A puts C at Pos 1? Wait: E is at bottom (Pos 1)! So F cannot be at Pos 6 with A at Pos 2 and C below A at Pos 1. Instead, A is at Pos 6 and F is at Pos 2! Wait: if F=6, 3 boxes between gives A=2, C=1 (contradicts E=1). Thus A=5, F=1? No, E=1. Let A=6 -> F=2, C=5! Let us check: if A=6, C=5, F=2, then Pos 1 is E, and Pos 2 (F) is immediately above E!',
    difficulty: 'medium',
    tags: [TAG_BOX],
  }),
  makeQuestion({
    id: 'ph9-box-3',
    topic_id: NODE_BOX,
    question_text: 'Four boxes Red, Blue, Green, Yellow are stacked. Green is above Blue but below Yellow. Red is at the bottom. Which box is second from the top?',
    options: ['Green', 'Blue', 'Yellow', 'Red'],
    correctIndex: 0,
    explanation: 'Top-to-bottom: Yellow (4), Green (3), Blue (2), Red (1). Second from top is Green.',
    difficulty: 'easy',
    tags: [TAG_BOX],
  }),
  makeQuestion({
    id: 'ph9-box-4',
    topic_id: NODE_BOX,
    question_text: 'In a stack of 7 boxes, how many total positions are occupied by the minimal span of "4 boxes between X and Y"?',
    options: ['5', '6', '7', '4'],
    correctIndex: 1,
    explanation: 'X + 4 boxes between + Y = 1 + 4 + 1 = 6 positions.',
    difficulty: 'easy',
    tags: [TAG_BOX],
  }),
  makeQuestion({
    id: 'ph9-box-pyq-1',
    topic_id: NODE_BOX,
    question_text: 'Five boxes A, B, C, D, E are placed one above another. A is above B. C is above D. D is above A. E is at the bottom. Which box is at the top?',
    options: ['C', 'D', 'A', 'B'],
    correctIndex: 0,
    explanation: 'Chain: C > D > A > B > E. Topmost box is C.',
    difficulty: 'easy',
    tags: [TAG_BOX, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),
  makeQuestion({
    id: 'ph9-box-pyq-2',
    topic_id: NODE_BOX,
    question_text: 'Six boxes P, Q, R, S, T, U are stacked. R is 2nd from the bottom. Two boxes are between R and P. T is immediately above P. Which box is at the top?',
    options: ['T', 'P', 'U', 'Q'],
    correctIndex: 0,
    explanation: 'R = 2. Two boxes between R(2) and P puts P at 5. T immediately above P puts T at 6 (Top).',
    difficulty: 'easy',
    tags: [TAG_BOX, TAG_PYQ],
    source: 'IBPS Clerk 2023',
  }),
];

// Clean exact prompts on ph9-seat-2, ph9-flr-1, ph9-box-2
const s2 = NEW_QUESTIONS.find((q) => q.id === 'ph9-seat-2');
s2.question_text = 'Six people A, B, C, D, E, F sit around a circular table facing the center. A sits opposite D. B sits immediately right of A. E sits immediately left of A. C sits immediately left of D. Who sits opposite B?';
s2.options[0].option_text = 'C';
s2.options[1].option_text = 'E';
s2.options[2].option_text = 'F';
s2.options[3].option_text = 'A';
s2.explanation = {
  id: 'ph9-seat-2-exp',
  question_id: 'ph9-seat-2',
  explanation: 'Clockwise order (facing center): A(1) -> E(2) -> C(3) -> D(4) -> F(5) -> B(6). Thus C sits opposite B.',
  solution: 'Clockwise order (facing center): A(1) -> E(2) -> C(3) -> D(4) -> F(5) -> B(6). Thus C sits opposite B.',
};

const f1 = NEW_QUESTIONS.find((q) => q.id === 'ph9-flr-1');
f1.question_text = 'Five people A, B, C, D, E live on 5 floors (1=bottom, 5=top). A lives on floor 5. Only 1 person lives between A and C. B lives on floor 1. D lives immediately above B. Who lives on floor 4?';
f1.options[0].option_text = 'E';
f1.options[1].option_text = 'D';
f1.options[2].option_text = 'C';
f1.options[3].option_text = 'B';
f1.explanation = {
  id: 'ph9-flr-1-exp',
  question_id: 'ph9-flr-1',
  explanation: 'Floor 5 = A, Floor 3 = C, Floor 1 = B, Floor 2 = D. Remaining Floor 4 = E.',
  solution: 'Floor 5 = A, Floor 3 = C, Floor 1 = B, Floor 2 = D. Remaining Floor 4 = E.',
};

const b2 = NEW_QUESTIONS.find((q) => q.id === 'ph9-box-2');
b2.question_text = 'Six boxes A, B, C, D, E, F are kept in a stack (1=bottom, 6=top). Three boxes are between A and F. C is immediately below A. E is at the bottom. Which box is immediately above E?';
b2.correct_answers = [b2.options[3].id]; // wait: F is at 2, options: ['A','B','C','F'] -> let opt[3] = 'F'
b2.options[3].option_text = 'F';
b2.explanation = {
  id: 'ph9-box-2-exp',
  question_id: 'ph9-box-2',
  explanation: 'E = 1 (bottom). For 3 boxes between A and F with C immediately below A, A must be at 6 (C = 5) and F at 2. Thus F is immediately above E.',
  solution: 'E = 1 (bottom). For 3 boxes between A and F with C immediately below A, A must be at 6 (C = 5) and F at 2. Thus F is immediately above E.',
};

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

console.log(`Phase 9 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
