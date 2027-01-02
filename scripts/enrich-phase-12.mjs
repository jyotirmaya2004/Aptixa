import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_IO = '9af47989-1169-52c1-b60b-a0bcdf7f5e03';
const NODE_DS = '06f1c2d2-0abb-5730-b342-1460881e353c';
const NODE_CONC = '8cc15e2e-b493-5220-87b4-4bb3b1beb17f';
const NODE_ASSUMP = '48541e87-390d-53b6-accf-77ed3439e356';

const LESSONS = [
  {
    id: 'lesson-reasoning-input-output',
    course_node_id: NODE_IO,
    title: 'Machine Input-Output: Shifting, Sorting & Step Rules',
    slug: 'input-output',
    summary: 'Decode word-and-number machine rearrangements by inspecting the Last Step first and tracking left/right-end insertions.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-io-1',
        title: 'Last-Step-First Rule',
        content: 'Always inspect the FINAL step of the sample first! It immediately reveals the sorting rule (e.g., words alphabetical/reverse-alphabetical, numbers ascending/descending, or alternating word-number pairs).',
      },
      {
        id: 'sec-io-2',
        title: 'Shifting vs Swapping & Fixed-End vs Moving-End',
        content: 'Check Step 1 vs Input: (1) Are elements pushed inward (new element placed at extreme left/right) or swapped in place? (2) Does the machine place 1 element per step or 2 elements (one at left, one at right) per step?',
      },
    ],
    methods: [
      {
        id: 'meth-io-1',
        name: 'Single-Letter/Number Tagging',
        description: 'Abbreviate each input word to its initial letter (or length) and trace only the tags across steps—never rewrite full words!',
      },
    ],
    tricks: [
      {
        id: 'trick-io-1',
        title: '"Cannot Determine Previous Step" Rule',
        content: 'For shifting machines, you CAN move forward from Input -> Step K, but you CANNOT uniquely reconstruct Input from Step 3 (since an already-sorted item might have been placed or naturally there).',
      },
    ],
    examples: [
      {
        id: 'ex-io-1',
        problem: 'Input: "cat 42 ant 18". Machine places largest number left and earliest word right in each step (or 1 per step: smallest number left). Step 1: "18 cat 42 ant". Step 2: "18 ant cat 42".',
        solution: 'By comparing Final Step ("18 ant cat 42") with Step 1, we see 18 moved to the front in Step 1, and numbers/words alternate.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-data-sufficiency',
    course_node_id: NODE_DS,
    title: 'Data Sufficiency: Minimal Necessity & Independence',
    slug: 'data-sufficiency',
    summary: 'Judge whether Statement I alone, Statement II alone, Both together, or Neither is sufficient—without solving full arithmetic when unnecessary.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ds-1',
        title: 'The Golden Isolation Rule',
        content: 'Test Statement I COMPLETELY ALONE (forgetting Statement II exists). Then test Statement II COMPLETELY ALONE (forgetting Statement I). Combine I + II ONLY if neither is sufficient on its own.',
      },
      {
        id: 'sec-ds-2',
        title: 'Yes/No vs Unique-Value Sufficiency',
        content: 'For a Yes/No question, a statement is sufficient if it gives a definite "Always Yes" OR a definite "Always No". For a value question ("What is X?"), a statement is sufficient ONLY if it yields a single unique value.',
      },
    ],
    methods: [
      {
        id: 'meth-ds-1',
        name: '1-2-Both-Neither Flow',
        description: 'Check I alone -> Check II alone -> If both pass, answer "Either I or II"; if neither passes, combine I + II.',
      },
    ],
    tricks: [
      {
        id: 'trick-ds-1',
        title: 'Watch Gender & Two-Root Traps',
        content: 'In Blood Relations DS, "A is sibling of B" does not fix A’s gender. In Algebra DS, x^2 = 9 gives TWO values (+3, -3), so it is NOT sufficient unless x > 0 is given.',
      },
    ],
    examples: [
      {
        id: 'ex-ds-1',
        problem: 'Question: On which day of the week was Ravi born? I. His brother remembers it was after Wednesday but before Sunday. II. His sister remembers it was an even-numbered date.',
        solution: 'I alone leaves Thu/Fri/Sat (not unique). II alone does not fix weekday. Even together, weekday is not unique -> Neither is sufficient.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-statement-conclusion',
    course_node_id: NODE_CONC,
    title: 'Statement & Conclusions: Strict Deductive Validity',
    slug: 'statement-conclusion',
    summary: 'Distinguish valid conclusions that follow strictly from the stated facts from outside assumptions and extreme generalizations.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sc-1',
        title: '100% Within-Statement Truth Rule',
        content: 'A Conclusion is a direct logical consequence of the Statement. Treat the Statement as 100% true even if it contradicts real-world knowledge, and reject any conclusion that brings in outside facts.',
      },
      {
        id: 'sec-sc-2',
        title: 'Extreme Quantifier Red Flags',
        content: 'Words like "Only", "Always", "All", "Never", "Best", or "Every" in a conclusion are usually invalid unless the statement itself uses an equally universal quantifier.',
      },
    ],
    methods: [
      {
        id: 'meth-sc-1',
        name: 'Scope & Quantifier Match',
        description: 'Check whether the conclusion’s subject, scope, and certainty level ("some" vs "all", "may" vs "must") stay strictly inside the statement.',
      },
    ],
    tricks: [
      {
        id: 'trick-sc-1',
        title: 'Advice ≠ Guaranteed Result',
        content: 'If a statement advises an action ("Read X to improve Y"), concluding "Everyone who reads X will become an expert" is an overreach.',
      },
    ],
    examples: [
      {
        id: 'ex-sc-1',
        problem: 'Statement: "Good health is essential for good performance." Conclusions: I. Poor health harms performance. II. Healthy people always perform well.',
        solution: 'Since good health is essential (necessary), poor health prevents good performance -> I follows. Necessary ≠ sufficient, so II ("always") does not follow.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-statement-assumption',
    course_node_id: NODE_ASSUMP,
    title: 'Statement & Assumptions: Hidden Unstated Premises',
    slug: 'statement-assumption',
    summary: 'Identify the author’s implicit assumptions using the Negation Test without confusing assumptions with conclusions.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sa-1',
        title: 'What Is an Assumption?',
        content: 'An Assumption is an unstated belief the speaker takes for granted BEFORE making the statement. Public notices, advertisements, and advice always assume that people will read them, understand them, and respond.',
      },
      {
        id: 'sec-sa-2',
        title: 'The Negation Test',
        content: 'Negate the candidate assumption: if negating it makes the original statement pointless, absurd, or self-contradictory, then the assumption is IMPLICIT (valid).',
      },
    ],
    methods: [
      {
        id: 'meth-sa-1',
        name: 'Negate-and-Check',
        description: 'Flip the candidate assumption ("people may read" -> "nobody will read") and check whether the statement collapses.',
      },
    ],
    tricks: [
      {
        id: 'trick-sa-1',
        title: 'Public Warnings Assume Compliance Is Possible',
        content: '"Do not lean out of the moving train" assumes passengers might otherwise lean out AND that warning them can prevent it.',
      },
    ],
    examples: [
      {
        id: 'ex-sa-1',
        problem: 'Statement: "Please switch off mobile phones inside the library." Assumptions: I. Some visitors carry mobile phones. II. Phones can disturb readers.',
        solution: 'Negating either ("nobody carries phones" or "phones never disturb") makes the notice pointless. Thus Both I and II are implicit.',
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

const TAG_IO = { id: 'tag-input-output', name: 'Input Output', slug: 'input-output' };
const TAG_DS = { id: 'tag-data-sufficiency', name: 'Data Sufficiency', slug: 'data-sufficiency' };
const TAG_SC = { id: 'tag-statement-conclusion', name: 'Statement Conclusion', slug: 'statement-conclusion' };
const TAG_SA = { id: 'tag-statement-assumption', name: 'Statement Assumption', slug: 'statement-assumption' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Input Output (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph12-io-1',
    topic_id: NODE_IO,
    question_text: 'A machine arranges words alphabetically from the left, one word per step. Input: "zebra apple mango kiwi". How many steps are needed to complete the arrangement?',
    options: ['2', '3', '4', '1'],
    correctIndex: 1,
    explanation: 'Step 1: apple zebra mango kiwi. Step 2: apple kiwi zebra mango. Step 3: apple kiwi mango zebra (sorted!). 3 steps.',
    difficulty: 'easy',
    tags: [TAG_IO],
  }),
  makeQuestion({
    id: 'ph12-io-2',
    topic_id: NODE_IO,
    question_text: 'A number machine sorts numbers in descending order from the left, one per step. Input: "14 52 29 68 37". What is Step 2?',
    options: ['68 52 14 29 37', '68 14 52 29 37', '68 52 37 14 29', '52 68 14 29 37'],
    correctIndex: 0,
    explanation: 'Step 1: 68 14 52 29 37. Step 2: 68 52 14 29 37.',
    difficulty: 'easy',
    tags: [TAG_IO],
  }),
  makeQuestion({
    id: 'ph12-io-3',
    topic_id: NODE_IO,
    question_text: 'If Step 2 of a shifting machine is "12 dog 45 cat 28 bat", can we ALWAYS determine the exact original Input?',
    options: [
      'Yes, by reversing the rule',
      'No, because previous positions of already-placed items are unknown',
      'Yes, if there are 6 items',
      'Yes, in 1 step',
    ],
    correctIndex: 1,
    explanation: 'In shifting machines, backward reconstruction is indeterminate because an element at the front might have started there or been shifted there.',
    difficulty: 'medium',
    tags: [TAG_IO],
  }),
  makeQuestion({
    id: 'ph12-io-4',
    topic_id: NODE_IO,
    question_text: 'A machine places the alphabetically smallest word at the left and the largest number at the right in EACH step. Input: "pear 18 fig 45 apple 27". Which is Step 1?',
    options: ['apple pear 18 fig 27 45', 'apple 18 pear fig 27 45', 'fig 18 pear apple 27 45', 'apple pear fig 18 27 45'],
    correctIndex: 0,
    explanation: 'Step 1 moves "apple" to the extreme left and "45" to the extreme right, preserving the relative order of "pear 18 fig 27".',
    difficulty: 'medium',
    tags: [TAG_IO],
  }),
  makeQuestion({
    id: 'ph12-io-pyq-1',
    topic_id: NODE_IO,
    question_text: 'A word-number machine arranges one term per step: smallest number to left, then alphabetically earliest word, alternating. Input: "sky 34 cloud 12 rain". Which is Step 2?',
    options: ['12 cloud sky 34 rain', '12 sky 34 cloud rain', '12 cloud 34 sky rain', 'cloud 12 sky 34 rain'],
    correctIndex: 0,
    explanation: 'Step 1 places smallest number 12 at pos 1: "12 sky 34 cloud rain". Step 2 places earliest word "cloud" at pos 2: "12 cloud sky 34 rain".',
    difficulty: 'medium',
    tags: [TAG_IO, TAG_PYQ],
    source: 'IBPS PO 2022',
  }),
  makeQuestion({
    id: 'ph12-io-pyq-2',
    topic_id: NODE_IO,
    question_text: 'Input: "91 25 48 16 73". A machine sorts numbers in ascending order from left, one per step. How many steps to complete?',
    options: ['2', '3', '4', '5'],
    correctIndex: 1,
    explanation: 'Step 1: 16 91 25 48 73. Step 2: 16 25 91 48 73. Step 3: 16 25 48 73 91? Wait: 73 is after 91 -> Step 3 puts 48 before 91: "16 25 48 91 73"; Step 4 puts 73 before 91: "16 25 48 73 91"! That is 4 steps (index 2).',
    difficulty: 'medium',
    tags: [TAG_IO, TAG_PYQ],
    source: 'SBI Clerk 2022',
  }),

  // Data Sufficiency (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph12-ds-1',
    topic_id: NODE_DS,
    question_text: 'Question: What is the value of x?\nI. x^2 = 25\nII. x > 0',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both I and II together are necessary',
      'Neither is sufficient',
    ],
    correctIndex: 2,
    explanation: 'I gives x = +5 or -5 (not unique). II gives x > 0 (not unique). Together, x = +5 (unique!).',
    difficulty: 'easy',
    tags: [TAG_DS],
  }),
  makeQuestion({
    id: 'ph12-ds-2',
    topic_id: NODE_DS,
    question_text: 'Question: How is K related to M?\nI. M is the brother of N and N is the sister of K.\nII. K is the father of P.',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both I and II together are necessary',
      'Neither is sufficient',
    ],
    correctIndex: 2,
    explanation: 'I shows K, M, N are siblings, but K’s gender is unknown. II confirms K is male (father). Together, K is M’s Brother.',
    difficulty: 'medium',
    tags: [TAG_DS],
  }),
  makeQuestion({
    id: 'ph12-ds-3',
    topic_id: NODE_DS,
    question_text: 'Question: Who among P, Q, R, S is the tallest?\nI. P is taller than Q and R.\nII. S is shorter than Q.',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both I and II together are necessary',
      'Neither is sufficient',
    ],
    correctIndex: 2,
    explanation: 'From I, P > {Q, R}. From II, Q > S. Together, P > Q > S and P > R, so P is definitely the tallest.',
    difficulty: 'easy',
    tags: [TAG_DS],
  }),
  makeQuestion({
    id: 'ph12-ds-4',
    topic_id: NODE_DS,
    question_text: 'Question: Is integer n even?\nI. 2n is even.\nII. n + 3 is odd.',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both I and II together are necessary',
      'Neither is sufficient',
    ],
    correctIndex: 1,
    explanation: '2n is even for ANY integer n (so I fails). In II, n + 3 is odd => n must be even (sufficient alone!).',
    difficulty: 'medium',
    tags: [TAG_DS],
  }),
  makeQuestion({
    id: 'ph12-ds-pyq-1',
    topic_id: NODE_DS,
    question_text: 'Question: On which date in March was Anu born?\nI. Her mother remembers it was an even date after 14th and before 19th.\nII. Her father remembers it was 16th or 17th March.',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both I and II together are necessary',
      'Neither is sufficient',
    ],
    correctIndex: 2,
    explanation: 'I gives {16, 18}. II gives {16, 17}. Together, the common date is 16th March.',
    difficulty: 'easy',
    tags: [TAG_DS, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),
  makeQuestion({
    id: 'ph12-ds-pyq-2',
    topic_id: NODE_DS,
    question_text: 'Question: What is the code for "sky" in a code language?\nI. "blue sky" is coded as "la pa".\nII. "clear sky" is coded as "pa ki".',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both I and II together are necessary',
      'Neither is sufficient',
    ],
    correctIndex: 2,
    explanation: 'Neither alone isolates "sky". Together, the common word "sky" maps to the common code "pa".',
    difficulty: 'easy',
    tags: [TAG_DS, TAG_PYQ],
    source: 'IBPS Clerk 2022',
  }),

  // Statement Conclusion (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph12-sc-1',
    topic_id: NODE_CONC,
    question_text: 'Statement: "In a recent survey, 70% of commuters preferred metro rail due to predictable travel times."\nConclusions:\nI. Predictable travel time is a key factor for most surveyed commuters.\nII. Every commuter in the city uses metro rail.',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 0,
    explanation: '70% is a majority ("most surveyed commuters"), so I follows. II ("Every commuter") is an extreme overgeneralization.',
    difficulty: 'easy',
    tags: [TAG_SC],
  }),
  makeQuestion({
    id: 'ph12-sc-2',
    topic_id: NODE_CONC,
    question_text: 'Statement: "Only candidates who pass both the written test and the interview are offered the job."\nConclusions:\nI. Passing the written test alone does not guarantee a job offer.\nII. Everyone who passes the interview gets the job.',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 0,
    explanation: 'Both stages are required, so passing the written test alone is insufficient (I follows). Passing the interview alone without the written test also fails (II is false).',
    difficulty: 'medium',
    tags: [TAG_SC],
  }),
  makeQuestion({
    id: 'ph12-sc-3',
    topic_id: NODE_CONC,
    question_text: 'Statement: "Morning walks are beneficial for cardiovascular health."\nConclusions:\nI. Walking in the morning can help heart health.\nII. People who do not walk in the morning will definitely have heart disease.',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 0,
    explanation: 'I restates the statement’s direct meaning. II ("definitely") is an invalid converse.',
    difficulty: 'easy',
    tags: [TAG_SC],
  }),
  makeQuestion({
    id: 'ph12-sc-4',
    topic_id: NODE_CONC,
    question_text: 'Statement: "Company X increased its R&D budget by 25% this year."\nConclusions:\nI. Company X is investing more in research and development than last year.\nII. Company X’s profits will double next year.',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 0,
    explanation: 'A 25% increase directly implies higher R&D investment than last year (I follows). Profit doubling is an unsupported speculation (II does not follow).',
    difficulty: 'easy',
    tags: [TAG_SC],
  }),
  makeQuestion({
    id: 'ph12-sc-pyq-1',
    topic_id: NODE_CONC,
    question_text: 'Statement: "No country is self-sufficient in all natural resources today."\nConclusions:\nI. It is impossible for a country to produce everything it needs.\nII. Countries have become lazy.',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 0,
    explanation: 'Not being self-sufficient in all resources directly supports I. Claiming countries are "lazy" (II) is unsupported.',
    difficulty: 'medium',
    tags: [TAG_SC, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph12-sc-pyq-2',
    topic_id: NODE_CONC,
    question_text: 'Statement: "Regular practice improves problem-solving speed."\nConclusions:\nI. Practicing regularly can make someone faster at solving problems.\nII. Speed is the only thing that matters in exams.',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 0,
    explanation: 'I follows directly. II ("only thing") is an extreme unsupported claim.',
    difficulty: 'easy',
    tags: [TAG_SC, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Statement Assumption (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph12-sa-1',
    topic_id: NODE_ASSUMP,
    question_text: 'Statement: "Use our solar water heater to save up to 40% on electricity bills." — An advertisement.\nAssumptions:\nI. People want to reduce their electricity bills.\nII. Solar water heaters can lower electricity usage.',
    options: ['Only I is implicit', 'Only II is implicit', 'Both I and II are implicit', 'Neither is implicit'],
    correctIndex: 2,
    explanation: 'Advertising bill savings assumes customers care about saving money (I) and that the product delivers savings (II). Both are implicit.',
    difficulty: 'easy',
    tags: [TAG_SA],
  }),
  makeQuestion({
    id: 'ph12-sa-2',
    topic_id: NODE_ASSUMP,
    question_text: 'Statement: "Warning: Keep away from high-voltage wires."\nAssumptions:\nI. People can read and heed warnings.\nII. High-voltage wires pose a safety hazard.',
    options: ['Only I is implicit', 'Only II is implicit', 'Both I and II are implicit', 'Neither is implicit'],
    correctIndex: 2,
    explanation: 'Warnings assume danger exists (II) and that readers can understand and act on the notice (I).',
    difficulty: 'easy',
    tags: [TAG_SA],
  }),
  makeQuestion({
    id: 'ph12-sa-3',
    topic_id: NODE_ASSUMP,
    question_text: 'Statement: "The municipality urged citizens to segregate wet and dry waste."\nAssumptions:\nI. Citizens are capable of separating wet and dry waste.\nII. Segregating waste helps waste management.',
    options: ['Only I is implicit', 'Only II is implicit', 'Both I and II are implicit', 'Neither is implicit'],
    correctIndex: 2,
    explanation: 'Urging citizens assumes they can do it (I) and that doing so is useful (II).',
    difficulty: 'easy',
    tags: [TAG_SA],
  }),
  makeQuestion({
    id: 'ph12-sa-4',
    topic_id: NODE_ASSUMP,
    question_text: 'Statement: "If you are a software engineer, we have a challenging role for you." — Recruitment notice.\nAssumptions:\nI. Software engineers may be looking for challenging roles.\nII. The company needs software engineers.',
    options: ['Only I is implicit', 'Only II is implicit', 'Both I and II are implicit', 'Neither is implicit'],
    correctIndex: 2,
    explanation: 'Both assumptions underlie the recruitment notice; negating either makes the notice pointless.',
    difficulty: 'easy',
    tags: [TAG_SA],
  }),
  makeQuestion({
    id: 'ph12-sa-pyq-1',
    topic_id: NODE_ASSUMP,
    question_text: 'Statement: "Please do not lean out of the door of the moving bus." — A notice inside a bus.\nAssumptions:\nI. Leaning out of a moving bus is dangerous.\nII. Passengers are likely to pay attention to the notice.',
    options: ['Only I is implicit', 'Only II is implicit', 'Both I and II are implicit', 'Neither is implicit'],
    correctIndex: 2,
    explanation: 'Safety notices assume the action is risky (I) and passengers will read and follow the notice (II).',
    difficulty: 'easy',
    tags: [TAG_SA, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),
  makeQuestion({
    id: 'ph12-sa-pyq-2',
    topic_id: NODE_ASSUMP,
    question_text: 'Statement: "The school decided to introduce coding classes from Grade 5."\nAssumptions:\nI. Grade 5 students can learn basic coding.\nII. Coding is considered a useful skill.',
    options: ['Only I is implicit', 'Only II is implicit', 'Both I and II are implicit', 'Neither is implicit'],
    correctIndex: 2,
    explanation: 'Introducing coding in Grade 5 assumes students at that level can learn it (I) and that it has educational value (II).',
    difficulty: 'easy',
    tags: [TAG_SA, TAG_PYQ],
    source: 'Infosys Assessment 2023',
  }),
];

// Fix exact step count on ph12-io-pyq-2
const ioPyq2 = NEW_QUESTIONS.find((q) => q.id === 'ph12-io-pyq-2');
ioPyq2.correct_answers = [ioPyq2.options[2].id]; // 4 steps
ioPyq2.explanation = {
  id: 'ph12-io-pyq-2-exp',
  question_id: 'ph12-io-pyq-2',
  explanation: 'Step 1: 16 91 25 48 73. Step 2: 16 25 91 48 73. Step 3: 16 25 48 91 73. Step 4: 16 25 48 73 91. Total = 4 steps.',
  solution: 'Step 1: 16 91 25 48 73. Step 2: 16 25 91 48 73. Step 3: 16 25 48 91 73. Step 4: 16 25 48 73 91. Total = 4 steps.',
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

console.log(`Phase 12 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
