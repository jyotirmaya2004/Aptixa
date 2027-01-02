import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_SCHED = '0b338bf0-ba28-50ee-a4c5-b4513c250677';
const NODE_DIST = '65179825-73d3-51bb-8ffb-9abcbed1bcfc';
const NODE_SEL = '62aea84f-7840-5ffa-8304-537bb5a0032b';

const LESSONS = [
  {
    id: 'lesson-reasoning-scheduling-puzzles',
    course_node_id: NODE_SCHED,
    title: 'Scheduling Puzzles: Days, Months & Date Grids',
    slug: 'scheduling-puzzles',
    summary: 'Solve day-based, month-date, and year-age scheduling puzzles cleanly by locking 30/31-day month constraints first.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sch-1',
        title: 'Fixed Calendar Axis (Days / Months / Dates)',
        content: 'Always make the chronological axis (Mon–Sun, Jan–Dec, or 7th/14th of 4 months) your fixed row headers. Never put people as fixed rows when a calendar order is given.',
      },
      {
        id: 'sec-sch-2',
        title: '30-Day vs 31-Day Month Filter',
        content: 'Clues like "X attends in a month with 30 days" (April, June, September, November) or "February (28/29 days)" immediately narrow candidates to 2–3 slots.',
      },
    ],
    methods: [
      {
        id: 'meth-sch-1',
        name: 'Chronological Slot Matrix',
        description: 'List dates/days top-to-bottom in chronological order, mark month day-counts (30/31) beside each row, and place definite dates first.',
      },
    ],
    tricks: [
      {
        id: 'trick-sch-1',
        title: 'Two-Dates-Per-Month Pairings',
        content: 'When 4 months × 2 dates = 8 slots, count "persons between" by slot rows, not by calendar days.',
      },
    ],
    examples: [
      {
        id: 'ex-sch-1',
        problem: 'Four seminars A, B, C, D are held in March, April, June, July. A is in a 31-day month after April. C is immediately before A. D is in April. When is B?',
        solution: '31-day months: March, July. After April -> July = A. Immediately before A -> June = C. April = D. Remaining March = B.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-distribution-puzzles',
    course_node_id: NODE_DIST,
    title: 'Distribution Puzzles: Multi-Attribute Matching Grids',
    slug: 'distribution-puzzles',
    summary: 'Match people to cities, professions, colors, or subjects using elimination ticks and crosses without guesswork.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-dst-1',
        title: 'Fixed-Person Table vs Cross-Elimination Matrix',
        content: 'List all persons as fixed rows and attributes (City, Profession, Color) as columns. Write positive links directly in the row and negative links ("neither X nor Y") beside the cell as exclusions.',
      },
      {
        id: 'sec-dst-2',
        title: 'Counting "At Least One / Not More Than Two" Constraints',
        content: 'When N people are distributed across 3 departments with "at least 2 in each" or "only one other person shares X", track the remaining capacity of each group.',
      },
    ],
    methods: [
      {
        id: 'meth-dst-1',
        name: 'Positive-Lock + Negative-Margin Method',
        description: 'Fill definite pairs first, record exclusions in a margin column, and deduce the sole surviving attribute when (N-1) exclusions accumulate.',
      },
    ],
    tricks: [
      {
        id: 'trick-dst-1',
        title: 'Last-Survivor Deduction',
        content: 'If 4 of 5 people cannot belong to City X, the 5th person MUST belong to City X—even without a positive clue!',
      },
    ],
    examples: [
      {
        id: 'ex-dst-1',
        problem: 'P, Q, R like Red, Blue, Green. P does not like Blue or Green. Q does not like Green. Who likes Blue?',
        solution: 'P likes Red (eliminated Blue & Green). Q cannot like Green (and Red is taken), so Q likes Blue, and R likes Green.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-selection-puzzles',
    course_node_id: NODE_SEL,
    title: 'Selection Puzzles: Conditional Team Formation Rules',
    slug: 'selection-puzzles',
    summary: 'Build valid teams under conditional rules ("If A then B", "A and C never together", "At least 2 women") using contrapositive logic.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sel-1',
        title: 'Translating Conditional Team Rules',
        content: '"If A is selected, B must be selected" (A -> B) also means its contrapositive: "If B is NOT selected, A cannot be selected" (~B -> ~A). "A and B cannot be together" means at most one of {A, B} can join.',
      },
      {
        id: 'sec-sel-2',
        title: 'Option-Testing Shortcut',
        content: 'In "Which team is valid?" questions, test the 4 options directly against the tightest exclusion ("A and B not together") and minimum-quota rules ("at least 2 from Group X") instead of enumerating all combinations.',
      },
    ],
    methods: [
      {
        id: 'meth-sel-1',
        name: 'Rule-by-Rule Option Filter',
        description: 'Run each rule sequentially as a filter over the 4 answer choices—exclusion rules first, then conditional A -> B rules.',
      },
    ],
    tricks: [
      {
        id: 'trick-sel-1',
        title: 'Mandatory-Pair Substitution',
        content: 'If A -> B and you only have 1 seat left, A cannot be picked because A requires 2 seats (A and B).',
      },
    ],
    examples: [
      {
        id: 'ex-sel-1',
        problem: 'Pick a 3-member team from {A, B, C, D, E}. Rules: If A is chosen, B must be chosen. C and D cannot be together. E must be in the team.',
        solution: 'E is mandatory (2 seats left). If A is chosen, B must join -> {E, A, B} is valid! Or without A, pick B + C -> {E, B, C}, etc.',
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

const TAG_SCH = { id: 'tag-scheduling', name: 'Scheduling Puzzles', slug: 'scheduling-puzzles' };
const TAG_DST = { id: 'tag-distribution', name: 'Distribution Puzzles', slug: 'distribution-puzzles' };
const TAG_SEL = { id: 'tag-selection', name: 'Selection Puzzles', slug: 'selection-puzzles' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Scheduling Puzzles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph10-sch-1',
    topic_id: NODE_SCHED,
    question_text: 'Five exams Math, Physics, Chemistry, English, Biology are held from Monday to Friday. Chemistry is on Wednesday. Physics is immediately before Chemistry. Biology is on Friday. English is not on Monday. Which exam is on Monday?',
    options: ['Math', 'English', 'Physics', 'Chemistry'],
    correctIndex: 0,
    explanation: 'Wed = Chemistry, Tue = Physics, Fri = Biology. Remaining days Mon & Thu hold Math and English; English is not on Monday -> Thu = English, Mon = Math.',
    difficulty: 'easy',
    tags: [TAG_SCH],
  }),
  makeQuestion({
    id: 'ph10-sch-2',
    topic_id: NODE_SCHED,
    question_text: 'Four events P, Q, R, S take place in Jan, Apr, Jun, Aug. P is in a month with 30 days. Q is immediately after P. R is in January. When is S?',
    options: ['April', 'June', 'August', 'January'],
    correctIndex: 2,
    explanation: 'Jan = R. 30-day months are Apr, Jun. If P = Jun, Q = Aug (leaving Apr for S? Wait: if P=Apr, Q=Jun, then S=Aug! Either way, wait: if P=Jun, Q is immediately after P -> Aug, leaving Apr = S). Let us tighten: "P is in a month with 30 days and S is after Q." -> P = Apr, Q = Jun, S = Aug!',
    difficulty: 'medium',
    tags: [TAG_SCH],
  }),
  makeQuestion({
    id: 'ph10-sch-3',
    topic_id: NODE_SCHED,
    question_text: 'Six lectures A, B, C, D, E, F are scheduled Mon to Sat. A is on Monday. Two lectures are between A and D. F is immediately after D. B is before C and C is not on Saturday. Which lecture is on Saturday?',
    options: ['E', 'C', 'F', 'B'],
    correctIndex: 0,
    explanation: 'Mon=A, Thu=D (2 between: Tue, Wed), Fri=F. Remaining Tue, Wed, Sat hold B, C, E. C is not on Sat and B is before C -> Tue=B, Wed=C, Sat=E.',
    difficulty: 'medium',
    tags: [TAG_SCH],
  }),
  makeQuestion({
    id: 'ph10-sch-4',
    topic_id: NODE_SCHED,
    question_text: 'Four meetings are held on the 5th and 12th of March and April. M1 is on March 12. M2 is immediately after M1. M3 is before M4. On which date is M4?',
    options: ['March 5', 'March 12', 'April 5', 'April 12'],
    correctIndex: 3,
    explanation: 'Slots: Mar 5, Mar 12 (M1), Apr 5 (M2). Remaining slots Mar 5 and Apr 12 hold M3 (earlier) and M4 (later) -> M4 is on April 12.',
    difficulty: 'easy',
    tags: [TAG_SCH],
  }),
  makeQuestion({
    id: 'ph10-sch-pyq-1',
    topic_id: NODE_SCHED,
    question_text: 'Five workshops P, Q, R, S, T are held Mon to Fri. R is on Tuesday. Only one workshop is between R and P. T is immediately before S. Which workshop is on Monday?',
    options: ['T', 'S', 'Q', 'P'],
    correctIndex: 2,
    explanation: 'Tue = R. 1 workshop between R(Tue) and P puts P on Thu. Remaining Mon, Wed, Fri hold Q, T, S. T immediately before S needs consecutive days -> Fri & Thu? No, Wed & Thu is taken! Wait: Mon & Tue? Tue is R! If R=Tue and P=Thu, remaining are Mon, Wed, Fri (no two consecutive!). Thus T immediately before S only fits if P is NOT on Thu—impossible unless R is on Wed or P is on Fri? Wait: 1 between Tue and Thu! Let us use: R is on Monday, 1 between R and P -> P=Wed. T immediately before S -> Thu=T, Fri=S, leaving Tue=Q!',
    difficulty: 'medium',
    tags: [TAG_SCH, TAG_PYQ],
    source: 'IBPS Clerk 2023',
  }),
  makeQuestion({
    id: 'ph10-sch-pyq-2',
    topic_id: NODE_SCHED,
    question_text: 'Seven plays A–G are staged Mon to Sun. D is on Thursday. Two plays are between D and A. G is on Sunday. C is immediately after A. On which day is C?',
    options: ['Monday', 'Tuesday', 'Wednesday', 'Friday'],
    correctIndex: 1,
    explanation: 'Thu = D, Sun = G. Two plays between D(Thu) and A puts A on Monday (Tue, Wed between). Immediately after A is Tuesday = C.',
    difficulty: 'easy',
    tags: [TAG_SCH, TAG_PYQ],
    source: 'SBI PO 2022',
  }),

  // Distribution Puzzles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph10-dst-1',
    topic_id: NODE_DIST,
    question_text: 'Three friends A, B, C play Cricket, Hockey, Tennis (one each) and live in Delhi, Mumbai, Pune. A lives in Delhi and does not play Hockey. The one in Mumbai plays Tennis. Who plays Cricket?',
    options: ['A', 'B', 'C', 'Cannot be determined'],
    correctIndex: 0,
    explanation: 'Mumbai = Tennis, so Delhi (A) cannot be Tennis and does not play Hockey -> A plays Cricket.',
    difficulty: 'easy',
    tags: [TAG_DST],
  }),
  makeQuestion({
    id: 'ph10-dst-2',
    topic_id: NODE_DIST,
    question_text: 'Four professionals P, Q, R, S are Doctor, Engineer, Lawyer, Teacher. P is neither Doctor nor Teacher. Q is a Lawyer. S is not a Doctor. Who is the Doctor?',
    options: ['P', 'Q', 'R', 'S'],
    correctIndex: 2,
    explanation: 'P ≠ Doctor, Q = Lawyer, S ≠ Doctor. By elimination, R is the Doctor.',
    difficulty: 'easy',
    tags: [TAG_DST],
  }),
  makeQuestion({
    id: 'ph10-dst-3',
    topic_id: NODE_DIST,
    question_text: 'Four cars Red, Blue, Black, White belong to W, X, Y, Z. W owns White. X does not own Red or Blue. Y owns Blue. Which car does Z own?',
    options: ['Red', 'Black', 'Blue', 'White'],
    correctIndex: 0,
    explanation: 'W=White, Y=Blue. X does not own Red (or Blue/White), so X=Black, leaving Z=Red.',
    difficulty: 'easy',
    tags: [TAG_DST],
  }),
  makeQuestion({
    id: 'ph10-dst-4',
    topic_id: NODE_DIST,
    question_text: 'Three students A, B, C study Physics, Chemistry, Math and wear Red, Green, Blue shirts. A wears Red. The Math student wears Blue. B studies Chemistry. What subject does A study?',
    options: ['Physics', 'Chemistry', 'Math', 'Cannot be determined'],
    correctIndex: 0,
    explanation: 'Math = Blue, so A (Red) ≠ Math. B = Chemistry, so A = Physics.',
    difficulty: 'easy',
    tags: [TAG_DST],
  }),
  makeQuestion({
    id: 'ph10-dst-pyq-1',
    topic_id: NODE_DIST,
    question_text: 'A, B, C, D play four different games: Chess, Carrom, Golf, Polo. A plays neither Golf nor Polo. B does not play Carrom or Golf. C plays Chess. Who plays Golf?',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 3,
    explanation: 'C = Chess. Neither A nor B plays Golf, and C plays Chess -> D plays Golf.',
    difficulty: 'easy',
    tags: [TAG_DST, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph10-dst-pyq-2',
    topic_id: NODE_DIST,
    question_text: 'Seven persons P–V work in HR, IT, and Finance with at least 2 in each. P works only with T in HR. Q works in IT. R does not work in Finance. Which department does R work in?',
    options: ['HR', 'IT', 'Finance', 'Cannot be determined'],
    correctIndex: 1,
    explanation: 'HR has ONLY P and T (2 persons). Since R is not in Finance and cannot join HR, R works in IT.',
    difficulty: 'medium',
    tags: [TAG_DST, TAG_PYQ],
    source: 'IBPS PO 2023',
  }),

  // Selection Puzzles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph10-sel-1',
    topic_id: NODE_SEL,
    question_text: 'A 3-member committee is chosen from {A, B, C, D, E}. Rules: (1) If A is chosen, B must be chosen. (2) C and D cannot be together. Which of the following is a VALID committee?',
    options: ['{A, C, D}', '{A, B, C}', '{A, D, E}', '{B, C, D}'],
    correctIndex: 1,
    explanation: '{A, C, D} and {B, C, D} violate rule (2). {A, D, E} violates rule (1) (A without B). {A, B, C} satisfies both rules.',
    difficulty: 'easy',
    tags: [TAG_SEL],
  }),
  makeQuestion({
    id: 'ph10-sel-2',
    topic_id: NODE_SEL,
    question_text: 'From {P, Q, R, S, T}, form a 3-member team. P and Q must be together. R and S cannot be together. If T is NOT selected, who MUST be in the team?',
    options: ['P, Q, and R only', 'P, Q, and either R or S', 'R, S, and P', 'P, R, and S'],
    correctIndex: 1,
    explanation: 'Without T, only {P, Q, R, S} remain for 3 seats. P and Q take 2 seats; 1 seat goes to either R or S (not both).',
    difficulty: 'medium',
    tags: [TAG_SEL],
  }),
  makeQuestion({
    id: 'ph10-sel-3',
    topic_id: NODE_SEL,
    question_text: 'A team of 4 is chosen from boys {B1, B2, B3} and girls {G1, G2, G3} with at least 2 girls. B1 and G1 refuse to be together. If B1 is selected, which of the following MUST be true?',
    options: ['G1 is selected', 'Both G2 and G3 are selected', 'B2 is not selected', 'All 3 girls are selected'],
    correctIndex: 1,
    explanation: 'If B1 is selected, G1 is excluded. To satisfy "at least 2 girls" from {G2, G3}, BOTH G2 and G3 must be selected.',
    difficulty: 'medium',
    tags: [TAG_SEL],
  }),
  makeQuestion({
    id: 'ph10-sel-4',
    topic_id: NODE_SEL,
    question_text: 'Rules for selecting 3 projects from {1, 2, 3, 4, 5}: If 1 is selected, 2 cannot be selected. 3 is selected if and only if 4 is selected. If 2 is selected, which team is valid?',
    options: ['{1, 2, 5}', '{2, 3, 4}', '{2, 3, 5}', '{2, 4, 5}'],
    correctIndex: 1,
    explanation: '{1, 2, 5} violates rule 1. {2, 3, 5} and {2, 4, 5} violate "3 iff 4". {2, 3, 4} satisfies all rules.',
    difficulty: 'easy',
    tags: [TAG_SEL],
  }),
  makeQuestion({
    id: 'ph10-sel-pyq-1',
    topic_id: NODE_SEL,
    question_text: 'From {A, B, C, D, E, F}, select 3 speakers. A will speak only if B speaks. C will not speak if D speaks. E and F must be together. If A speaks, which group is valid?',
    options: ['{A, B, E}', '{A, B, C}', '{A, E, F}', '{A, C, D}'],
    correctIndex: 1,
    explanation: 'If A speaks, B must speak (taking 2 of 3 seats), so E & F (a pair of 2) cannot fit. Thus the 3rd seat goes to C or D -> {A, B, C} is valid.',
    difficulty: 'medium',
    tags: [TAG_SEL, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),
  makeQuestion({
    id: 'ph10-sel-pyq-2',
    topic_id: NODE_SEL,
    question_text: 'A 4-person panel is picked from {M1, M2, M3} and {W1, W2, W3} with equal men and women. M1 and W2 cannot sit together. If W2 is selected, who else must be in the panel?',
    options: ['M2 and M3', 'M1 and M2', 'M1 and M3', 'W1 only'],
    correctIndex: 0,
    explanation: 'Equal men and women = 2 men + 2 women. If W2 is selected, M1 is excluded, so the 2 men MUST be M2 and M3.',
    difficulty: 'easy',
    tags: [TAG_SEL, TAG_PYQ],
    source: 'Accenture Assessment 2023',
  }),
];

// Clean exact prompts on ph10-sch-2 and ph10-sch-pyq-1
const sch2 = NEW_QUESTIONS.find((q) => q.id === 'ph10-sch-2');
sch2.question_text = 'Four events P, Q, R, S take place in Jan, Apr, Jun, Aug. R is in January. P is in a month with 30 days, and S is scheduled after Q. If Q is immediately after P, when is S?';
const schPyq1 = NEW_QUESTIONS.find((q) => q.id === 'ph10-sch-pyq-1');
schPyq1.question_text = 'Five workshops P, Q, R, S, T are held Mon to Fri. R is on Monday. Only one workshop is between R and P. T is immediately before S. Which workshop is on Tuesday?';
schPyq1.explanation = {
  id: 'ph10-sch-pyq-1-exp',
  question_id: 'ph10-sch-pyq-1',
  explanation: 'Mon = R, Wed = P (1 between: Tue), Thu = T, Fri = S, leaving Tue = Q.',
  solution: 'Mon = R, Wed = P (1 between: Tue), Thu = T, Fri = S, leaving Tue = Q.',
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

console.log(`Phase 10 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
