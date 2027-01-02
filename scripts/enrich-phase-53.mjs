import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_FILT = '683c546e-8749-5703-a52b-0c74aec00187';
const NODE_VENN = '8fc8dce4-b45e-5ddf-8fdb-8d84d4ac24de';
const NODE_SCH = '49e8e3cb-2f0a-5cfa-ab8f-87a5b986279d';

const LESSONS = [
  {
    id: 'lesson-reason-info-filtering',
    course_node_id: NODE_FILT,
    title: 'Information Filtering & Eligibility Rules: Criteria & Exception Trees',
    slug: 'data-sufficiency-and-information-filtering',
    summary: 'Evaluate multi-condition eligibility checklists, verify exception clauses, and apply AND/OR Boolean filters accurately.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-filt-1',
        title: 'Checklist + Exception Verification',
        content: 'Read every mandatory criterion (A, B, C) and mark Pass/Fail for the candidate. If ALL pass => Select. If 2+ fail => Reject. If EXACTLY ONE criterion fails, check whether an Exception Clause covers that specific criterion!',
      },
      {
        id: 'sec-filt-2',
        title: 'Boolean AND vs OR Filters',
        content: 'In "(Python AND SQL) OR (Java AND 2+ yrs)", at least one entire bracket must be True. Any global AND condition (like "Notice <= 30 days") failing rejects the candidate immediately.',
      },
    ],
    methods: [
      {
        id: 'meth-filt-1',
        name: 'Pass/Fail Tally Matrix',
        description: 'Write [1: Pass/Fail, 2: Pass/Fail, 3: Pass/Fail] before looking at options so you never overlook a hidden boundary like "< 30%".',
      },
    ],
    tricks: [
      {
        id: 'trick-filt-1',
        title: 'Strict Inequality Boundary Check',
        content: 'Check ">= 80%" vs "> 80%" and "≤ 30 days" carefully — exact boundary values often decide between Select and Reject!',
      },
    ],
    examples: [
      {
        id: 'ex-filt-1',
        problem: 'Rules: GPA>=8, Income<=6L, 0 backlogs. Exception: if only Income fails & GPA>=9 => Dean. Rhea: GPA 9.2, Income 7.5L, 0 backlogs?',
        solution: '1: Pass, 2: Fail, 3: Pass. Exception triggers (GPA 9.2 >= 9) => Refer to Dean\'s Committee.',
      },
    ],
  },
  {
    id: 'lesson-reason-venn-grids',
    course_node_id: NODE_VENN,
    title: 'Venn & Multi-Attribute Logical Grids: Inclusion–Exclusion & Matrix Elimination',
    slug: 'venn-and-logical-matrices',
    summary: 'Compute "only A", "both", and "exactly one" in 2- and 3-set Venn diagrams, and solve multi-attribute puzzles with elimination grids.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-venn-1',
        title: '2-Set & 3-Set Inclusion–Exclusion',
        content: '2 Sets: n(A ∪ B) = n(A) + n(B) - n(A ∩ B); Exactly one = n(A) + n(B) - 2×n(A ∩ B). 3 Sets: n(A ∪ B ∪ C) = Σn(A) - Σn(A ∩ B) + n(A ∩ B ∩ C).',
      },
      {
        id: 'sec-venn-2',
        title: 'Multi-Attribute Grid Elimination',
        content: 'For puzzles matching People × Cities × Pets, make a table with People as rows and Attributes as columns. Fill direct locks first, then propagate negative clues ("does not own Cat").',
      },
    ],
    methods: [
      {
        id: 'meth-venn-1',
        name: 'Centre-Out Venn Filling',
        description: 'Always fill the innermost intersection (Both, or A∩B∩C) FIRST, then subtract outward to get "Only A" and "Only B".',
      },
    ],
    tricks: [
      {
        id: 'trick-venn-1',
        title: 'Only-A + Only-B = Exactly One',
        content: 'To find "exactly one", subtract the overlap from EACH set first, then add: (n(A) - both) + (n(B) - both).',
      },
    ],
    examples: [
      {
        id: 'ex-venn-1',
        problem: 'Class of 60: 35 Math, 30 Science, 10 neither. How many like both?',
        solution: 'At least one = 60 - 10 = 50. Both = 35 + 30 - 50 = 15.',
      },
    ],
  },
  {
    id: 'lesson-reason-scheduling',
    course_node_id: NODE_SCH,
    title: 'Scheduling & Constraint Satisfaction: Anchors, Blocks & Critical Path',
    slug: 'information-ordering-and-scheduling',
    summary: 'Lock fixed slots first, treat adjacent items as glued blocks, and find minimum project duration via longest dependency path.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sch-1',
        title: 'Slot-Anchor & Adjacency-Block Strategy',
        content: 'Write numbered/day slots (Mon–Fri or 1–4). Place fixed anchors first (e.g., S4 = Slot 4). Glue adjacent pairs like (R before T) into a single 2-slot block and test where the block fits!',
      },
      {
        id: 'sec-sch-2',
        title: 'Parallel Tasks & Critical Path',
        content: 'When tasks run in parallel, total minimum time is NOT the sum of all task durations — it is the MAXIMUM duration across all dependency chains (the Critical Path)!',
      },
    ],
    methods: [
      {
        id: 'meth-sch-1',
        name: 'Negative-Clue Slot Elimination',
        description: 'When a block has 2 candidate positions, apply negative clues ("S cannot be on Tuesday") to lock the unique valid schedule.',
      },
    ],
    tricks: [
      {
        id: 'trick-sch-1',
        title: 'Gap-Preserving Block Fit',
        content: 'A 2-item adjacent block (S3, S1) can NEVER fit into two non-adjacent free slots like (Slot 1, Slot 3) — forcing S2 to the end of the free slots!',
      },
    ],
    examples: [
      {
        id: 'ex-sch-1',
        problem: 'Slots 1–4: S4=4, S2 not in 1 or 4, S3 immediately before S1. Where is S2?',
        solution: 'Free slots 1,2,3. Adjacent (S3,S1) must be (1,2) since S2 cannot be 1 => S2 = Slot 3.',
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

const TAG_FILT = { id: 'tag-info-filtering', name: 'Information Filtering & Eligibility Rules', slug: 'data-sufficiency-and-information-filtering' };
const TAG_VENN = { id: 'tag-venn-grids', name: 'Venn & Multi-Attribute Logical Grids', slug: 'venn-and-logical-matrices' };
const TAG_SCH = { id: 'tag-scheduling', name: 'Scheduling & Constraint Satisfaction', slug: 'information-ordering-and-scheduling' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Information Filtering & Eligibility Rules (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph53-filt-1',
    topic_id: NODE_FILT,
    question_text: 'Scholarship criteria: (1) GPA ≥ 8.0, (2) Family income ≤ ₹6 lakh, (3) 0 active backlogs. Exception: if ONLY (2) fails AND GPA ≥ 9.0, refer to Dean\'s Committee. Rhea has GPA 9.2, income ₹7.5 lakh, and 0 backlogs. What is the decision?',
    options: ['Select directly', 'Reject directly', 'Refer to Dean\'s Committee', 'Data insufficient'],
    correctIndex: 2,
    explanation: 'Rhea passes (1) and (3), fails only (2), and meets the GPA ≥ 9.0 exception => Refer to Dean\'s Committee.',
    difficulty: 'easy',
    tags: [TAG_FILT],
  }),
  makeQuestion({
    id: 'ph53-filt-2',
    topic_id: NODE_FILT,
    question_text: 'Job eligibility: (i) Engineering graduate ≥ 65%, (ii) Age 21–28, (iii) ≥ 1 year experience. Exception: if ONLY (iii) fails AND marks ≥ 80%, refer to HR Head. Arjun is an Engineering graduate with 72%, age 24, and 6 months experience. Decision?',
    options: ['Select directly', 'Reject directly', 'Refer to HR Head', 'Waitlist'],
    correctIndex: 1,
    explanation: 'Arjun fails (iii) and does not meet the ≥ 80% exception (he has 72%), so he is rejected directly.',
    difficulty: 'easy',
    tags: [TAG_FILT],
  }),
  makeQuestion({
    id: 'ph53-filt-3',
    topic_id: NODE_FILT,
    question_text: 'Loan approval requires ALL three: (A) Credit score ≥ 720, (B) Monthly salary ≥ ₹50,000, (C) Existing EMI < 30% of salary. Karan has Credit score 750, Salary ₹60,000, and Existing EMI ₹21,000. Decision?',
    options: ['Approve loan', 'Reject loan', 'Approve at higher interest', 'Data insufficient'],
    correctIndex: 1,
    explanation: '30% of ₹60,000 = ₹18,000. Karan\'s EMI (₹21,000) is not less than ₹18,000, so he fails (C) and the loan is rejected.',
    difficulty: 'easy',
    tags: [TAG_FILT],
  }),
  makeQuestion({
    id: 'ph53-filt-4',
    topic_id: NODE_FILT,
    question_text: 'Club membership requires: (1) Age ≥ 18, AND (2) Resident OR Alumni. Meera is 20 years old, lives outside the city (non-resident), and is an Alumni. Is Meera eligible?',
    options: ['Eligible', 'Not eligible', 'Only with Dean approval', 'Data insufficient'],
    correctIndex: 0,
    explanation: 'Age 20 ≥ 18 (True) AND (Non-resident OR Alumni = True) => Eligible.',
    difficulty: 'easy',
    tags: [TAG_FILT],
  }),
  makeQuestion({
    id: 'ph53-filt-pyq-1',
    topic_id: NODE_FILT,
    question_text: 'Selection criteria: (a) Graduate ≥ 60%, (b) Age ≤ 26, (c) Written test ≥ 70%. Exception: if ONLY (a) fails AND written test ≥ 85%, refer to Director. Vikram has 58% in graduation, age 24, and 88% in the written test. Decision?',
    options: ['Select directly', 'Reject directly', 'Refer to Director', 'Data insufficient'],
    correctIndex: 2,
    explanation: 'Vikram passes (b) and (c), fails only (a), and satisfies written test ≥ 85% => Refer to Director.',
    difficulty: 'easy',
    tags: [TAG_FILT, TAG_PYQ],
    source: 'IBPS PO Decision Making Archive',
  }),
  makeQuestion({
    id: 'ph53-filt-pyq-2',
    topic_id: NODE_FILT,
    question_text: 'A recruiter filters for: [(Python AND SQL) OR (Java AND ≥ 2 yrs exp)] AND [Notice Period ≤ 30 days]. Neha knows Java and SQL (no Python), has 3 years experience, and a 45-day notice period. Does Neha pass?',
    options: [
      'Yes, passes all criteria',
      'No, fails the Notice Period filter',
      'No, fails the skills filter',
      'Only if she learns Python',
    ],
    correctIndex: 1,
    explanation: 'Neha satisfies (Java AND ≥ 2 yrs exp), but 45 days > 30 days, so she fails the Notice Period filter.',
    difficulty: 'easy',
    tags: [TAG_FILT, TAG_PYQ],
    source: 'Placement Screening Archive',
  }),

  // Venn & Multi-Attribute Logical Grids (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph53-venn-1',
    topic_id: NODE_VENN,
    question_text: 'In a survey of 100 people, 65 drink Tea, 50 drink Coffee, and 25 drink both. How many drink ONLY Tea?',
    options: ['25', '35', '40', '50'],
    correctIndex: 2,
    explanation: 'Only Tea = 65 - 25 = 40.',
    difficulty: 'easy',
    tags: [TAG_VENN],
  }),
  makeQuestion({
    id: 'ph53-venn-2',
    topic_id: NODE_VENN,
    question_text: 'In a class of 60 students, 35 like Math, 30 like Science, and 10 like neither. How many students like BOTH Math and Science?',
    options: ['10', '15', '20', '25'],
    correctIndex: 1,
    explanation: 'At least one = 60 - 10 = 50. Both = 35 + 30 - 50 = 15.',
    difficulty: 'easy',
    tags: [TAG_VENN],
  }),
  makeQuestion({
    id: 'ph53-venn-3',
    topic_id: NODE_VENN,
    question_text: 'Three friends A, B, C own 3 different pets (Dog, Cat, Bird) and live in 3 cities (Delhi, Pune, Goa). (1) A lives in Delhi and does not own a Cat. (2) The Pune resident owns a Dog. (3) B does not live in Pune. Who owns the Bird?',
    options: ['A', 'B', 'C', 'Cannot be determined'],
    correctIndex: 0,
    explanation: 'From (2) & (3), C lives in Pune and owns Dog. From (1), A (Delhi) cannot own Cat or Dog => A owns Bird (and B lives in Goa with Cat).',
    difficulty: 'medium',
    tags: [TAG_VENN],
  }),
  makeQuestion({
    id: 'ph53-venn-4',
    topic_id: NODE_VENN,
    question_text: 'In a 3-set survey of 120 students: |A| = 50, |B| = 45, |C| = 40, |A∩B| = 15, |B∩C| = 12, |A∩C| = 10, and |A∩B∩C| = 4. How many students belong to AT LEAST ONE of A, B, or C?',
    options: ['98', '100', '102', '106'],
    correctIndex: 2,
    explanation: '|A∪B∪C| = 50 + 45 + 40 - (15 + 12 + 10) + 4 = 135 - 37 + 4 = 102.',
    difficulty: 'medium',
    tags: [TAG_VENN],
  }),
  makeQuestion({
    id: 'ph53-venn-pyq-1',
    topic_id: NODE_VENN,
    question_text: 'In a group of 80 people, 45 speak Hindi, 40 speak English, and 20 speak both. How many speak EXACTLY ONE of these two languages?',
    options: ['35', '40', '45', '50'],
    correctIndex: 2,
    explanation: 'Only Hindi = 45 - 20 = 25; Only English = 40 - 20 = 20. Exactly one = 25 + 20 = 45.',
    difficulty: 'easy',
    tags: [TAG_VENN, TAG_PYQ],
    source: 'CAT Practice Archive',
  }),
  makeQuestion({
    id: 'ph53-venn-pyq-2',
    topic_id: NODE_VENN,
    question_text: 'Which Venn diagram relationship accurately represents: Doctors, Women, Mothers?',
    options: [
      'Three disjoint circles',
      'Mothers completely inside Women, and Doctors overlapping both',
      'Women completely inside Mothers, and Doctors disjoint',
      'Three concentric circles',
    ],
    correctIndex: 1,
    explanation: 'All Mothers are Women (Mothers ⊂ Women), while some Doctors are Women and some are Mothers (overlapping both).',
    difficulty: 'easy',
    tags: [TAG_VENN, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),

  // Scheduling & Constraint Satisfaction (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph53-sch-1',
    topic_id: NODE_SCH,
    question_text: 'Five meetings (P, Q, R, S, T) are held Monday to Friday (1 per day). P is on Monday. Q is on Friday. R is immediately before T. S is NOT on Tuesday. Which meeting is on Wednesday?',
    options: ['R', 'S', 'T', 'P'],
    correctIndex: 2,
    explanation: 'Mon=P, Fri=Q. Free: Tue, Wed, Thu. Since S ≠ Tue and (R,T) are adjacent, R=Tue, T=Wed, S=Thu. Wednesday = T.',
    difficulty: 'medium',
    tags: [TAG_SCH],
  }),
  makeQuestion({
    id: 'ph53-sch-2',
    topic_id: NODE_SCH,
    question_text: 'Six tasks (A–F) have dependencies: A before B and C; B before D; C and D both before E; E before F. Which task MUST be executed LAST?',
    options: ['D', 'E', 'F', 'C'],
    correctIndex: 2,
    explanation: 'Every chain terminates at E -> F, so F must be executed last.',
    difficulty: 'easy',
    tags: [TAG_SCH],
  }),
  makeQuestion({
    id: 'ph53-sch-3',
    topic_id: NODE_SCH,
    question_text: 'Four shifts (9 AM, 11 AM, 1 PM, 3 PM) are assigned to doctors W, X, Y, Z. W is earlier than X. Y is at 1 PM. Z is immediately after Y. Which doctor has the 9 AM shift?',
    options: ['W', 'X', 'Y', 'Z'],
    correctIndex: 0,
    explanation: 'Y = 1 PM, Z = 3 PM. Remaining shifts 9 AM and 11 AM go to W and X with W earlier => W = 9 AM.',
    difficulty: 'easy',
    tags: [TAG_SCH],
  }),
  makeQuestion({
    id: 'ph53-sch-4',
    topic_id: NODE_SCH,
    question_text: 'A project has 3 tasks: Task 1 (4 days), Task 2 (6 days, must start after Task 1 finishes), and Task 3 (5 days, runs in parallel with Tasks 1 & 2). What is the MINIMUM total time to complete all 3 tasks?',
    options: ['6 days', '10 days', '11 days', '15 days'],
    correctIndex: 1,
    explanation: 'Critical path is Task 1 + Task 2 = 4 + 6 = 10 days (Task 3 finishes in 5 days in parallel).',
    difficulty: 'easy',
    tags: [TAG_SCH],
  }),
  makeQuestion({
    id: 'ph53-sch-pyq-1',
    topic_id: NODE_SCH,
    question_text: 'Seven lectures (L1–L7) are held Monday to Sunday. L4 is on Thursday. L1 is two days before L4. L7 is immediately after L4. On which day is L1 held?',
    options: ['Monday', 'Tuesday', 'Wednesday', 'Friday'],
    correctIndex: 1,
    explanation: 'Two days before Thursday is Tuesday => L1 is on Tuesday.',
    difficulty: 'easy',
    tags: [TAG_SCH, TAG_PYQ],
    source: 'CAT / Placement Archive',
  }),
  makeQuestion({
    id: 'ph53-sch-pyq-2',
    topic_id: NODE_SCH,
    question_text: 'Four servers (S1, S2, S3, S4) are scheduled in slots 1 to 4. S4 is in slot 4. S2 cannot be in slot 1 or 4. S3 must be immediately before S1. Which slot is S2 in?',
    options: ['Slot 1', 'Slot 2', 'Slot 3', 'Slot 4'],
    correctIndex: 2,
    explanation: 'Free slots: 1, 2, 3. Adjacent pair (S3, S1) must take (1, 2) because S2 ≠ 1. Thus S2 is in Slot 3.',
    difficulty: 'medium',
    tags: [TAG_SCH, TAG_PYQ],
    source: 'Placement Constraint Archive',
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

console.log(`Phase 53 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
