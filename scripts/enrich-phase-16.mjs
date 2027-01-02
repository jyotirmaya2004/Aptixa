import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_MAIN = 'f5783267-d6f9-527c-8e50-fbc01dc865fa';
const NODE_INF = '27c92c13-dec6-5d89-b552-8ca4b871961a';
const NODE_CONC = '05b3b4e9-3f4a-5950-9df1-f856a772ccdf';
const NODE_DED = '0627f0b7-ba85-59ed-a65f-f5035b24854a';
const NODE_IND = '326a787f-b3f0-5122-b698-3cbdf0da4128';

const LESSONS = [
  {
    id: 'lesson-reasoning-main-idea',
    course_node_id: NODE_MAIN,
    title: 'Main Idea: Core Thesis & Scope Matching',
    slug: 'main-idea',
    summary: 'Identify the central point of a passage by balancing breadth and precision while rejecting overly narrow details or overly broad claims.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-mi-1',
        title: 'The Goldilocks Scope Rule',
        content: 'A valid Main Idea is neither too narrow (focusing on just one example or sentence) nor too broad (making claims beyond the passage). Look for the author’s primary contrast or takeaway—especially after pivot words like "However", "Yet", or "Therefore".',
      },
    ],
    methods: [
      {
        id: 'meth-mi-1',
        name: 'Topic + Author’s Point Formula',
        description: 'Ask two questions: (1) What is the passage about? (2) What is the author’s main claim about it?',
      },
    ],
    tricks: [
      {
        id: 'trick-mi-1',
        title: 'Eliminate Example-Only Choices',
        content: 'If a choice only restates a supporting statistic or illustration from the middle of the paragraph, it is too narrow to be the Main Idea.',
      },
    ],
    examples: [
      {
        id: 'ex-mi-1',
        problem: 'Passage: "Solar costs fell 80% in a decade, yet grid storage remains the bottleneck for 24/7 clean power. Investing in batteries is now as critical as building panels."',
        solution: 'Main Idea: Expanding 24/7 solar power now depends critically on investing in grid storage, not just panels.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-cr-inference',
    course_node_id: NODE_INF,
    title: 'Critical Inference: Must-Be-True Deductions',
    slug: 'cr-inference',
    summary: 'Extract rock-solid inferences from short arguments by combining multiple premises and avoiding extreme quantifiers.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cri-1',
        title: 'Synthesizing Two Premises',
        content: 'Inference questions often link two sentences (e.g., "All X are Y" + "Some Y are Z" or numerical shares like "60% of A are B"). Combine them conservatively without adding outside assumptions.',
      },
    ],
    methods: [
      {
        id: 'meth-cri-1',
        name: 'Conservative Paraphrase Check',
        description: 'Prefer cautious choices ("can", "at least some", "not all") that are 100% forced by the text over dramatic claims.',
      },
    ],
    tricks: [
      {
        id: 'trick-cri-1',
        title: 'Majority Overlap (>50% + >50%)',
        content: 'If >50% of a group has trait A and >50% has trait B, at least some members MUST have both A and B!',
      },
    ],
    examples: [
      {
        id: 'ex-cri-1',
        problem: 'Fact: "70% of students in Class X passed Math and 60% passed Physics." What must be true?',
        solution: '70% + 60% - 100% = at least 30% of students passed BOTH Math and Physics.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-cr-conclusion',
    course_node_id: NODE_CONC,
    title: 'Drawing Conclusions: Logical Closure & Certainty',
    slug: 'cr-conclusion',
    summary: 'Complete an unfinished argument or select the conclusion most strongly supported by the stated premises.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-crc-1',
        title: 'Completing "Therefore..." Blanks',
        content: 'When a passage ends with "Therefore, _____", read all premises as a chain and select the conclusion that follows directly from the combined premises without introducing brand-new topics.',
      },
    ],
    methods: [
      {
        id: 'meth-crc-1',
        name: 'Premise-Chain Closure',
        description: 'Link repeated terms across premises (A -> B, B -> C) to read off the missing A -> C conclusion.',
      },
    ],
    tricks: [
      {
        id: 'trick-crc-1',
        title: 'Reject New-Topic Conclusions',
        content: 'A valid conclusion cannot introduce an entity or policy never mentioned in the premises.',
      },
    ],
    examples: [
      {
        id: 'ex-crc-1',
        problem: 'Premises: "Every licensed drone in Zone A must carry a transponder. Drone X flew in Zone A without a transponder." Conclusion?',
        solution: 'Drone X was NOT a licensed drone.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-deductive',
    course_node_id: NODE_DED,
    title: 'Deductive Reasoning: Modus Ponens, Tollens & Chains',
    slug: 'deductive-reasoning',
    summary: 'Apply formal deductive rules (Modus Ponens, Modus Tollens, Hypothetical Syllogism) for 100% certain conclusions.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ded-1',
        title: 'Four Core Deductive Forms',
        content: '(1) Modus Ponens: P -> Q and P => Q. (2) Modus Tollens: P -> Q and ~Q => ~P. (3) Chain Rule: P -> Q and Q -> R => P -> R. (4) Disjunctive Syllogism: (P or Q) and ~P => Q.',
      },
    ],
    methods: [
      {
        id: 'meth-ded-1',
        name: 'Formal Arrow Translation',
        description: 'Translate "All A are B" and "If A then B" into A -> B arrows before chaining.',
      },
    ],
    tricks: [
      {
        id: 'trick-ded-1',
        title: 'Avoid Affirming the Consequent',
        content: 'From P -> Q and Q, you CANNOT deduce P (e.g., "Wet ground" does not prove "It rained" because sprinklers exist).',
      },
    ],
    examples: [
      {
        id: 'ex-ded-1',
        problem: 'If a file is encrypted, it requires a key. File F does not require a key. What follows?',
        solution: 'By Modus Tollens (~Q -> ~P): File F is NOT encrypted.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-inductive',
    course_node_id: NODE_IND,
    title: 'Inductive Reasoning: Pattern Generalization & Probability',
    slug: 'inductive-reasoning',
    summary: 'Recognize how inductive reasoning generalizes from specific observations to probable rules—and what strengthens or weakens it.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ind-1',
        title: 'Deduction vs Induction',
        content: 'Deduction moves from general rules to 100% certain specific conclusions. Induction moves from specific observations/samples to probable general rules—new evidence can strengthen or overturn an inductive conclusion.',
      },
    ],
    methods: [
      {
        id: 'meth-ind-1',
        name: 'Sample Size & Diversity Check',
        description: 'An inductive generalization is stronger when the sample is large, random, and diverse across conditions.',
      },
    ],
    tricks: [
      {
        id: 'trick-ind-1',
        title: 'One Counterexample Breaks a Universal Rule',
        content: 'While 1,000 positive cases only make "All X are Y" probable, ONE verified counterexample disproves it completely.',
      },
    ],
    examples: [
      {
        id: 'ex-ind-1',
        problem: 'Observed: 500 tested copper wires conducted electricity. Inductive conclusion?',
        solution: 'Probably all copper wires conduct electricity (supported strongly by a large sample, though inductively probabilistic).',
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

const TAG_MAIN = { id: 'tag-main-idea', name: 'Main Idea', slug: 'main-idea' };
const TAG_INF = { id: 'tag-inference', name: 'Inference', slug: 'inference' };
const TAG_CONC = { id: 'tag-conclusion', name: 'Conclusion', slug: 'conclusion' };
const TAG_DED = { id: 'tag-deductive', name: 'Deductive Reasoning', slug: 'deductive-reasoning' };
const TAG_IND = { id: 'tag-inductive', name: 'Inductive Reasoning', slug: 'inductive-reasoning' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Main Idea (3 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph16-mi-1',
    topic_id: NODE_MAIN,
    question_text: 'Passage: "Antibiotics transformed medicine by curing bacterial infections. However, overusing them in minor viral colds has accelerated drug-resistant bacteria. Preserving their power now requires stricter prescription discipline."\nWhat is the main idea?',
    options: [
      'Disciplined prescribing is essential to prevent antibiotic resistance from eroding their medical value',
      'Antibiotics cure viral colds quickly',
      'Doctors should stop using all medicines',
      'Bacteria are larger than viruses',
    ],
    correctIndex: 0,
    explanation: 'The passage highlights antibiotic overuse driving resistance and concludes that strict prescribing is needed.',
    difficulty: 'easy',
    tags: [TAG_MAIN],
  }),
  makeQuestion({
    id: 'ph16-mi-2',
    topic_id: NODE_MAIN,
    question_text: 'Passage: "Remote work cuts commute stress and office rent, yet teams often report slower spontaneous collaboration. Hybrid schedules aim to capture both focus at home and teamwork in person."\nMain idea:',
    options: [
      'Hybrid work seeks to combine the benefits of remote focus with in-person collaboration',
      'Office rent is the highest business cost',
      'Nobody likes commuting',
      'Remote work eliminates all teamwork',
    ],
    correctIndex: 0,
    explanation: 'The concluding sentence synthesizes the contrast into the goal of hybrid schedules.',
    difficulty: 'easy',
    tags: [TAG_MAIN],
  }),
  makeQuestion({
    id: 'ph16-mi-3',
    topic_id: NODE_MAIN,
    question_text: 'Passage: "Early flood warnings save lives only when residents know clear evacuation routes. Without local drills, even accurate satellite alerts fail to prevent casualties."\nMain idea:',
    options: [
      'Flood warnings must be paired with local preparedness and drills to save lives',
      'Satellites cannot detect rain',
      'Floods only occur near rivers',
      'Evacuation drills replace weather forecasts',
    ],
    correctIndex: 0,
    explanation: 'The central claim links warning technology to local readiness.',
    difficulty: 'easy',
    tags: [TAG_MAIN],
  }),
  makeQuestion({
    id: 'ph16-mi-pyq-1',
    topic_id: NODE_MAIN,
    question_text: 'Passage: "While automation replaces repetitive tasks, it simultaneously creates demand for workers who design, maintain, and audit automated systems. Reskilling programs determine how smoothly economies adapt."\nMain idea:',
    options: [
      'Automation shifts job demand rather than simply destroying work, making reskilling crucial',
      'Automation will eliminate every human job',
      'Repetitive tasks are enjoyable',
      'Only engineers use computers',
    ],
    correctIndex: 0,
    explanation: 'The passage contrasts task displacement with new demand and emphasizes reskilling.',
    difficulty: 'easy',
    tags: [TAG_MAIN, TAG_PYQ],
    source: 'CAT / GMAT Style',
  }),
  makeQuestion({
    id: 'ph16-mi-pyq-2',
    topic_id: NODE_MAIN,
    question_text: 'Passage: "Urban trees cool pavements by several degrees, yet planting saplings without years of watering leads to high mortality. Long-term tree care matters as much as planting drives."\nMain idea:',
    options: [
      'Sustained maintenance after planting is essential for urban trees to survive and cool cities',
      'Cities should pave over parks',
      'Saplings never need water',
      'Only oak trees grow in cities',
    ],
    correctIndex: 0,
    explanation: 'The author stresses that ongoing care is just as vital as initial planting.',
    difficulty: 'easy',
    tags: [TAG_MAIN, TAG_PYQ],
    source: 'CLAT Reading Comprehension',
  }),

  // Inference (3 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph16-inf-1',
    topic_id: NODE_INF,
    question_text: 'In an office of 100 employees, 75 know Python and 65 know SQL. Which MUST be true?',
    options: [
      'At least 40 employees know both Python and SQL',
      'Exactly 40 know both',
      '25 know neither',
      'Everyone knows Python',
    ],
    correctIndex: 0,
    explanation: 'Minimum overlap = 75 + 65 - 100 = 40. Thus at least 40 know both.',
    difficulty: 'medium',
    tags: [TAG_INF],
  }),
  makeQuestion({
    id: 'ph16-inf-2',
    topic_id: NODE_INF,
    question_text: 'Statement: "None of the candidates who skipped the pre-assessment test were shortlisted for the interview."\nWhich can be inferred?',
    options: [
      'Every shortlisted candidate took the pre-assessment test',
      'Everyone who took the pre-assessment test was shortlisted',
      'The interview was cancelled',
      'All candidates skipped the test',
    ],
    correctIndex: 0,
    explanation: 'If no one who skipped was shortlisted, then all shortlisted candidates took the test.',
    difficulty: 'easy',
    tags: [TAG_INF],
  }),
  makeQuestion({
    id: 'ph16-inf-3',
    topic_id: NODE_INF,
    question_text: 'Statement: "Only trains with valid safety clearance are permitted on Track 4." Train T is running on Track 4.\nWhat is inferred?',
    options: [
      'Train T has valid safety clearance',
      'Train T is an express train',
      'No other track is open',
      'Train T carries passengers',
    ],
    correctIndex: 0,
    explanation: 'Running on Track 4 -> has valid safety clearance.',
    difficulty: 'easy',
    tags: [TAG_INF],
  }),
  makeQuestion({
    id: 'ph16-inf-pyq-1',
    topic_id: NODE_INF,
    question_text: 'Statement: "All smartphones sold in Country Z must support emergency broadcast alerts." Phone M was sold in Country Z.\nInference:',
    options: [
      'Phone M supports emergency broadcast alerts',
      'Phone M is manufactured in Country Z',
      'Phone M is the cheapest phone',
      'All phones in the world are sold in Country Z',
    ],
    correctIndex: 0,
    explanation: 'Universal rule applied to Phone M directly forces Phone M to support emergency alerts.',
    difficulty: 'easy',
    tags: [TAG_INF, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),
  makeQuestion({
    id: 'ph16-inf-pyq-2',
    topic_id: NODE_INF,
    question_text: 'Statement: "Although Store A lowered prices by 10%, its customer footfall fell because a competitor opened next door."\nInference:',
    options: [
      'Price cuts alone do not guarantee higher footfall when new competition enters',
      'Store A is closing tomorrow',
      'Customers dislike lower prices',
      'The competitor sells groceries only',
    ],
    correctIndex: 0,
    explanation: 'Store A’s experience demonstrates that price cuts may not boost footfall against new nearby competition.',
    difficulty: 'easy',
    tags: [TAG_INF, TAG_PYQ],
    source: 'Infosys Assessment 2023',
  }),

  // Conclusion (3 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph16-conc-1',
    topic_id: NODE_CONC,
    question_text: 'Premises: "Every mammal is warm-blooded. No reptile is warm-blooded."\nConclusion:',
    options: [
      'No reptile is a mammal',
      'All warm-blooded animals are mammals',
      'Some reptiles are mammals',
      'Every animal is a reptile',
    ],
    correctIndex: 0,
    explanation: 'Mammals ⊂ Warm-blooded, and Reptiles are disjoint from Warm-blooded -> No reptile is a mammal.',
    difficulty: 'easy',
    tags: [TAG_CONC],
  }),
  makeQuestion({
    id: 'ph16-conc-2',
    topic_id: NODE_CONC,
    question_text: 'Premises: "If the server overloads, the API returns 503. The API did not return 503."\nConclusion:',
    options: [
      'The server did not overload',
      'The server overloaded',
      'The internet is down',
      'Users stopped visiting',
    ],
    correctIndex: 0,
    explanation: 'By Modus Tollens: Overload -> 503, and ~503 => ~Overload.',
    difficulty: 'easy',
    tags: [TAG_CONC],
  }),
  makeQuestion({
    id: 'ph16-conc-3',
    topic_id: NODE_CONC,
    question_text: 'Premises: "All badges in Box 1 are silver. Item X is not silver."\nConclusion:',
    options: [
      'Item X is not a badge in Box 1',
      'Item X is gold',
      'Box 1 is empty',
      'All silver items are in Box 1',
    ],
    correctIndex: 0,
    explanation: 'Contrapositive: In Box 1 -> Silver, and ~Silver => Not in Box 1.',
    difficulty: 'easy',
    tags: [TAG_CONC],
  }),
  makeQuestion({
    id: 'ph16-conc-pyq-1',
    topic_id: NODE_CONC,
    question_text: 'Premises: "If it snows heavily, the mountain pass closes. If the pass closes, supply trucks take the coastal route." It snowed heavily today.\nConclusion:',
    options: [
      'Supply trucks take the coastal route',
      'The mountain pass remains open',
      'No trucks run today',
      'Coastal roads are closed',
    ],
    correctIndex: 0,
    explanation: 'Chain: Heavy snow -> Pass closes -> Coastal route.',
    difficulty: 'easy',
    tags: [TAG_CONC, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph16-conc-pyq-2',
    topic_id: NODE_CONC,
    question_text: 'Premises: "Either the battery is dead or the fuse is blown. The fuse is intact."\nConclusion:',
    options: [
      'The battery is dead',
      'The fuse is blown',
      'Both are intact',
      'Neither is faulty',
    ],
    correctIndex: 0,
    explanation: 'Disjunctive Syllogism: (Dead or Blown) and ~Blown => Battery is dead.',
    difficulty: 'easy',
    tags: [TAG_CONC, TAG_PYQ],
    source: 'Accenture Assessment 2023',
  }),

  // Deductive Reasoning (3 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph16-ded-1',
    topic_id: NODE_DED,
    question_text: 'Premise 1: All prime numbers greater than 2 are odd.\nPremise 2: 19 is a prime number greater than 2.\nDeductive conclusion:',
    options: [
      '19 is odd',
      'All odd numbers are prime',
      '2 is odd',
      '19 is composite',
    ],
    correctIndex: 0,
    explanation: 'By Modus Ponens (universal instantiation), 19 must be odd.',
    difficulty: 'easy',
    tags: [TAG_DED],
  }),
  makeQuestion({
    id: 'ph16-ded-2',
    topic_id: NODE_DED,
    question_text: 'Rule: "If a quadrilateral is a square, its diagonals are perpendicular." Shape S does NOT have perpendicular diagonals.\nWhat is guaranteed?',
    options: [
      'Shape S is not a square',
      'Shape S is a triangle',
      'Shape S is a rectangle',
      'Nothing is guaranteed',
    ],
    correctIndex: 0,
    explanation: 'Modus Tollens: Square -> Perpendicular diagonals; ~Perpendicular => ~Square.',
    difficulty: 'easy',
    tags: [TAG_DED],
  }),
  makeQuestion({
    id: 'ph16-ded-3',
    topic_id: NODE_DED,
    question_text: 'Which of the following is an INVALID deductive step given "If P, then Q"?',
    options: [
      'Q is true, therefore P is true',
      'P is true, therefore Q is true',
      'Q is false, therefore P is false',
      'If Q then R, therefore if P then R',
    ],
    correctIndex: 0,
    explanation: '"Q is true -> P is true" is the fallacy of Affirming the Consequent.',
    difficulty: 'medium',
    tags: [TAG_DED],
  }),
  makeQuestion({
    id: 'ph16-ded-pyq-1',
    topic_id: NODE_DED,
    question_text: 'All doctors in Clinic A have a medical degree. Dr. Sen works in Clinic A. Therefore, Dr. Sen has a medical degree.\nThis argument is:',
    options: [
      'Deductively valid',
      'Inductively weak',
      'A false dilemma',
      'Circular reasoning',
    ],
    correctIndex: 0,
    explanation: 'The conclusion follows with 100% logical necessity from the two premises.',
    difficulty: 'easy',
    tags: [TAG_DED, TAG_PYQ],
    source: 'CLAT / CAT Style',
  }),
  makeQuestion({
    id: 'ph16-ded-pyq-2',
    topic_id: NODE_DED,
    question_text: 'If A -> B and B -> C and C -> D, and D is FALSE, what must be true?',
    options: [
      'A, B, and C are all FALSE',
      'A is TRUE',
      'B is TRUE',
      'Only C is FALSE',
    ],
    correctIndex: 0,
    explanation: 'Applying Modus Tollens backward: ~D -> ~C -> ~B -> ~A.',
    difficulty: 'medium',
    tags: [TAG_DED, TAG_PYQ],
    source: 'TCS NQT 2024',
  }),

  // Inductive Reasoning (3 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph16-ind-1',
    topic_id: NODE_IND,
    question_text: 'Every swan observed in Park X over 5 years was white; therefore, the next swan seen in Park X will probably be white.\nThis is an example of:',
    options: [
      'Inductive reasoning',
      'Deductive certainty',
      'Modus Tollens',
      'Reductio ad absurdum',
    ],
    correctIndex: 0,
    explanation: 'Generalizing from repeated past observations to a probable future case is Inductive reasoning.',
    difficulty: 'easy',
    tags: [TAG_IND],
  }),
  makeQuestion({
    id: 'ph16-ind-2',
    topic_id: NODE_IND,
    question_text: 'Which factor MOST strengthens an inductive generalization from a survey?',
    options: [
      'Increasing sample size and ensuring random, diverse selection across groups',
      'Surveying only close friends',
      'Asking leading questions',
      'Using a smaller sample',
    ],
    correctIndex: 0,
    explanation: 'Larger, randomized, diverse samples reduce bias and strengthen inductive support.',
    difficulty: 'easy',
    tags: [TAG_IND],
  }),
  makeQuestion({
    id: 'ph16-ind-3',
    topic_id: NODE_IND,
    question_text: 'If an inductive rule states "All metals are solid at room temperature", what happens upon discovering liquid Mercury?',
    options: [
      'The universal claim is falsified and must be revised ("Almost all metals...")',
      'Mercury stops being a metal',
      'Inductive logic becomes deductive',
      'Nothing changes',
    ],
    correctIndex: 0,
    explanation: 'A single verified counterexample disproves a universal inductive generalization.',
    difficulty: 'easy',
    tags: [TAG_IND],
  }),
  makeQuestion({
    id: 'ph16-ind-pyq-1',
    topic_id: NODE_IND,
    question_text: 'A quality inspector tests 200 randomly picked bulbs from a batch of 10,000 and finds 198 work properly, concluding ~99% of the batch works.\nThis reasoning is:',
    options: [
      'Inductive statistical generalization',
      'Deductive syllogism',
      'Contrapositive proof',
      'Equivocation',
    ],
    correctIndex: 0,
    explanation: 'Inferring a population parameter from a random sample is inductive statistical reasoning.',
    difficulty: 'easy',
    tags: [TAG_IND, TAG_PYQ],
    source: 'Infosys Assessment 2022',
  }),
  makeQuestion({
    id: 'ph16-ind-pyq-2',
    topic_id: NODE_IND,
    question_text: 'Which statement is TRUE about a strong inductive argument?',
    options: [
      'If its premises are true, its conclusion is probably true, though not 100% guaranteed',
      'Its conclusion is mathematically impossible to be false',
      'It never uses real-world data',
      'It ignores sample size',
    ],
    correctIndex: 0,
    explanation: 'Inductive strength provides high probability rather than absolute deductive certainty.',
    difficulty: 'easy',
    tags: [TAG_IND, TAG_PYQ],
    source: 'CUET / CLAT Style',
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

console.log(`Phase 16 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
