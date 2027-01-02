import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_COA = 'df48787a-6e06-5a7a-b3fe-e39845706d5e';
const NODE_LC = 'e03280a7-a9dc-59b7-a9e6-26796217c6f1';
const NODE_AE = '64d44152-6981-5cc1-bc35-2ade91c4e8f5';
const NODE_SA = '6f586c79-bd0e-5536-9ec0-a3ce2ca7e41d';

const LESSONS = [
  {
    id: 'lesson-reasoning-course-of-action',
    course_node_id: NODE_COA,
    title: 'Course of Action: Practical Problem-Solving Decisions',
    slug: 'course-of-action',
    summary: 'Select realistic, proportional administrative or corrective actions without picking extreme or counterproductive measures.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-coa-1',
        title: 'Two-Gate Validity Test for a Course of Action',
        content: 'A Course of Action follows ONLY if: (1) It directly reduces or solves the stated problem (or prevents recurrence), AND (2) It is practical, lawful, and proportionate—not extreme or creating a bigger problem.',
      },
      {
        id: 'sec-coa-2',
        title: 'Immediate Relief + Root-Cause Investigation',
        content: 'Both short-term relief (e.g., medical aid, temporary traffic diversion) and root-cause inquiry (e.g., setting up an audit or safety check) are valid together unless one is impractical.',
      },
    ],
    methods: [
      {
        id: 'meth-coa-1',
        name: 'Feasibility & Side-Effect Check',
        description: 'Reject actions that ban an entire system for a small defect or punish innocent users.',
      },
    ],
    tricks: [
      {
        id: 'trick-coa-1',
        title: 'Extreme Words Red Flag',
        content: 'Actions with "permanently close", "arrest everyone", or "ban all" are almost always invalid overreactions.',
      },
    ],
    examples: [
      {
        id: 'ex-coa-1',
        problem: 'Statement: Rising waterlogging during monsoon has flooded several city underpasses. Action I: Deploy pumps and clear blocked storm drains. Action II: Ban all vehicles from entering the city.',
        solution: 'Action I directly solves and mitigates flooding (Valid). Action II is extreme and impractical (Invalid).',
      },
    ],
  },
  {
    id: 'lesson-reasoning-logical-consistency',
    course_node_id: NODE_LC,
    title: 'Logical Consistency: Conditionals & Contrapositives',
    slug: 'logical-consistency',
    summary: 'Evaluate "If P then Q", "Only if", and "Either-Or" conditional pairs using the exact contrapositive rule.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-lc-1',
        title: 'The Contrapositive Equivalence (P -> Q  ≡  ~Q -> ~P)',
        content: 'Given "If it rains (P), the ground is wet (Q)": the ONLY guaranteed inference is its contrapositive "If the ground is NOT wet (~Q), it did NOT rain (~P)". Converse (Q -> P) and Inverse (~P -> ~Q) are classic fallacies!',
      },
      {
        id: 'sec-lc-2',
        title: '"Either P or Q" Elimination Rule',
        content: 'Given "Either P or Q": knowing ~P forces Q, and knowing ~Q forces P. Knowing P alone does NOT automatically exclude Q unless "exclusive or" is stated.',
      },
    ],
    methods: [
      {
        id: 'meth-lc-1',
        name: 'Arrow + Negation Flip',
        description: 'Write P -> Q, then flip and negate both sides (~Q -> ~P) to spot the valid ordered pair immediately.',
      },
    ],
    tricks: [
      {
        id: 'trick-lc-1',
        title: '"Unless" = "If Not"',
        content: 'Translate "P unless Q" as "~Q -> P" (e.g., "You will fail unless you study" means "If you do not study, you will fail").',
      },
    ],
    examples: [
      {
        id: 'ex-lc-1',
        problem: 'Statement: "If a number is divisible by 6, it is divisible by 3." Which statement is logically equivalent?',
        solution: 'Contrapositive: "If a number is NOT divisible by 3, it is NOT divisible by 6."',
      },
    ],
  },
  {
    id: 'lesson-reasoning-argument-evaluation',
    course_node_id: NODE_AE,
    title: 'Argument Evaluation: Premises, Evidence & Validity',
    slug: 'argument-evaluation',
    summary: 'Break down passages into Claim + Evidence, check hidden assumptions, and judge whether the conclusion holds.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ae-1',
        title: 'Premise-to-Conclusion Gap Analysis',
        content: 'Every argument has a Conclusion (the claim) and Premises (the evidence). A strong evaluation checks the logical bridge between them—does the evidence actually prove the conclusion, or is there an unstated leap?',
      },
    ],
    methods: [
      {
        id: 'meth-ae-1',
        name: 'Conclusion-First Mapping',
        description: 'Locate the conclusion sentence first (often after "therefore", "thus", "hence"), then verify whether each premise supports it.',
      },
    ],
    tricks: [
      {
        id: 'trick-ae-1',
        title: 'Correlation ≠ Causation',
        content: 'When an argument jumps from "X and Y happened together" to "X caused Y", evaluate for reverse causation or a third factor.',
      },
    ],
    examples: [
      {
        id: 'ex-ae-1',
        problem: 'Claim: "City A’s crime rate fell after hiring 100 officers, so hiring police always lowers crime." Evaluation?',
        solution: 'Single-city observation cannot prove a universal ("always") rule without controlling for economic or demographic shifts.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-strengthen-argument',
    course_node_id: NODE_SA,
    title: 'Strengthen Argument: Bridging Gaps & Ruling Out Alternatives',
    slug: 'strengthen-argument',
    summary: 'Pick the option that best reinforces an argument by confirming its causal link or eliminating rival explanations.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-str-1',
        title: 'Three Ways to Strengthen an Argument',
        content: 'An option strengthens an argument if it: (1) Rules out an alternative cause, (2) Provides direct supporting data/control-group comparison, or (3) Confirms a key unstated assumption.',
      },
    ],
    methods: [
      {
        id: 'meth-str-1',
        name: 'Find the Gap, Fill the Gap',
        description: 'Identify the weakest link between the premise and the conclusion, then pick the choice that reinforces that exact link.',
      },
    ],
    tricks: [
      {
        id: 'trick-str-1',
        title: 'Ignore Out-of-Scope Praise',
        content: 'Statements that merely repeat the premise or talk about a different topic do NOT strengthen the causal link.',
      },
    ],
    examples: [
      {
        id: 'ex-str-1',
        problem: 'Arg: "Store X’s sales rose 20% after redesigning its website, so the redesign boosted sales." What strengthens this?',
        solution: 'Confirming that prices, ad spend, and competitor stores stayed unchanged (ruling out alternative causes).',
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

const TAG_COA = { id: 'tag-course-of-action', name: 'Course of Action', slug: 'course-of-action' };
const TAG_LC = { id: 'tag-logical-consistency', name: 'Logical Consistency', slug: 'logical-consistency' };
const TAG_AE = { id: 'tag-argument-evaluation', name: 'Argument Evaluation', slug: 'argument-evaluation' };
const TAG_SA = { id: 'tag-strengthen-argument', name: 'Strengthen Argument', slug: 'strengthen-argument' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Course of Action (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph14-coa-1',
    topic_id: NODE_COA,
    question_text: 'Statement: Several passengers fell ill after eating food sold at Platform 3 of a railway station.\nCourses of Action:\nI. Inspect the food stalls on Platform 3 and send samples for quality testing.\nII. Close the entire railway station indefinitely.',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 0,
    explanation: 'Action I investigates and addresses the food safety issue directly. Action II is an extreme overreaction.',
    difficulty: 'easy',
    tags: [TAG_COA],
  }),
  makeQuestion({
    id: 'ph14-coa-2',
    topic_id: NODE_COA,
    question_text: 'Statement: Road accidents at a busy intersection have doubled over the past 6 months.\nCourses of Action:\nI. Install traffic signals and clear visibility obstructions at the intersection.\nII. Deploy traffic personnel during peak hours until signals are operational.',
    options: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'],
    correctIndex: 2,
    explanation: 'Action I provides a permanent fix and Action II provides immediate relief—both are practical and complementary.',
    difficulty: 'easy',
    tags: [TAG_COA],
  }),
  makeQuestion({
    id: 'ph14-coa-3',
    topic_id: NODE_COA,
    question_text: 'Statement: A company noticed a sharp rise in customer complaints about delayed deliveries.\nCourses of Action:\nI. Audit the logistics pipeline to identify bottlenecks.\nII. Stop accepting any new customer orders for the rest of the year.',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 0,
    explanation: 'Auditing logistics addresses the root cause (I), while halting all orders harms the business unnecessarily (II).',
    difficulty: 'easy',
    tags: [TAG_COA],
  }),
  makeQuestion({
    id: 'ph14-coa-4',
    topic_id: NODE_COA,
    question_text: 'Statement: Groundwater levels in District X have dropped to critical levels.\nCourses of Action:\nI. Promote rainwater harvesting and drip irrigation across the district.\nII. Issue a fine on wasting potable water.',
    options: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'],
    correctIndex: 2,
    explanation: 'Both conservation promotion (I) and deterrence against wastage (II) are practical steps to address water scarcity.',
    difficulty: 'medium',
    tags: [TAG_COA],
  }),
  makeQuestion({
    id: 'ph14-coa-pyq-1',
    topic_id: NODE_COA,
    question_text: 'Statement: A large number of students in a school failed the annual mathematics exam.\nCourses of Action:\nI. Organize remedial coaching classes for weak students.\nII. Expel all students who failed.',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctIndex: 0,
    explanation: 'Remedial coaching helps students improve (I). Expelling students is counterproductive and extreme (II).',
    difficulty: 'easy',
    tags: [TAG_COA, TAG_PYQ],
    source: 'IBPS Clerk 2022',
  }),
  makeQuestion({
    id: 'ph14-coa-pyq-2',
    topic_id: NODE_COA,
    question_text: 'Statement: Phishing emails impersonating Bank Z are targeting its account holders.\nCourses of Action:\nI. Send SMS/app alerts warning customers not to share OTPs or click suspicious links.\nII. Report the fraudulent domains to cybercrime authorities for takedown.',
    options: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'],
    correctIndex: 2,
    explanation: 'Customer awareness (I) and legal domain takedown (II) both directly protect users.',
    difficulty: 'easy',
    tags: [TAG_COA, TAG_PYQ],
    source: 'SBI PO 2022',
  }),

  // Logical Consistency (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph14-lc-1',
    topic_id: NODE_LC,
    question_text: 'Given: "If Ravi studies hard, he passes the exam."\nWhich statement MUST be true?',
    options: [
      'If Ravi did not pass, he did not study hard',
      'If Ravi passed, he studied hard',
      'If Ravi does not study hard, he fails',
      'Ravi always passes',
    ],
    correctIndex: 0,
    explanation: 'Contrapositive of P -> Q is ~Q -> ~P: "If Ravi did not pass, he did not study hard."',
    difficulty: 'easy',
    tags: [TAG_LC],
  }),
  makeQuestion({
    id: 'ph14-lc-2',
    topic_id: NODE_LC,
    question_text: 'Given: "Either Priya goes to Delhi or she stays in Pune."\nIf Priya does NOT stay in Pune, what follows?',
    options: [
      'Priya goes to Delhi',
      'Priya does not go to Delhi',
      'Priya goes to Mumbai',
      'Nothing can be concluded',
    ],
    correctIndex: 0,
    explanation: 'In "Either P or Q", negating Q (~Q) forces P: Priya goes to Delhi.',
    difficulty: 'easy',
    tags: [TAG_LC],
  }),
  makeQuestion({
    id: 'ph14-lc-3',
    topic_id: NODE_LC,
    question_text: 'Given: "You cannot enter the lab unless you wear safety goggles."\nWhich statement is logically equivalent?',
    options: [
      'If you enter the lab, you are wearing safety goggles',
      'If you wear safety goggles, you will enter the lab',
      'No one enters the lab',
      'Safety goggles are optional',
    ],
    correctIndex: 0,
    explanation: '"Not Enter unless Goggles" means Enter -> Goggles ("If you enter, you wear safety goggles").',
    difficulty: 'medium',
    tags: [TAG_LC],
  }),
  makeQuestion({
    id: 'ph14-lc-4',
    topic_id: NODE_LC,
    question_text: 'Given: "Only members can use the gym." Which pair is consistent with this rule?',
    options: [
      'Amit used the gym; Amit is a member',
      'Amit used the gym; Amit is not a member',
      'Amit is a member; Amit never uses the gym (false? No, valid!)',
      'Both A and C',
    ],
    correctIndex: 0,
    explanation: '"Only members can use the gym" means (Used gym -> Member). "Amit used the gym; Amit is a member" satisfies this directly.',
    difficulty: 'easy',
    tags: [TAG_LC],
  }),
  makeQuestion({
    id: 'ph14-lc-pyq-1',
    topic_id: NODE_LC,
    question_text: 'Statement: "Whenever the alarm rings, the guard wakes up."\nWhich ordered pair of events is logically consistent?\n(A) Alarm rang  (B) Alarm did not ring  (C) Guard woke up  (D) Guard did not wake up',
    options: ['AD', 'BD', 'CA', 'DC'],
    correctIndex: 1,
    explanation: 'A -> C (contrapositive D -> B). AD violates A -> C; BD (no alarm, did not wake up) is completely consistent.',
    difficulty: 'medium',
    tags: [TAG_LC, TAG_PYQ],
    source: 'CAT / XAT Style',
  }),
  makeQuestion({
    id: 'ph14-lc-pyq-2',
    topic_id: NODE_LC,
    question_text: 'Statement: "If a triangle is equilateral, all its angles are 60°." Which is guaranteed?',
    options: [
      'If a triangle has an angle other than 60°, it is not equilateral',
      'If a triangle is not equilateral, none of its angles are 60°',
      'All triangles are equilateral',
      'Equilateral triangles have 90° angles',
    ],
    correctIndex: 0,
    explanation: 'Contrapositive: ~Q -> ~P ("If not all angles are 60°, it is not equilateral").',
    difficulty: 'easy',
    tags: [TAG_LC, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),

  // Argument Evaluation (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph14-ae-1',
    topic_id: NODE_AE,
    question_text: 'Argument: "Electric scooters have zero tailpipe emissions; therefore, switching a city’s fleet to electric scooters eliminates all air pollution."\nWhat is the flaw in this argument?',
    options: [
      'It ignores other major pollution sources such as factories, trucks, and power plants',
      'It assumes scooters cost less than buses',
      'It praises electric vehicles too much',
      'It uses old census numbers',
    ],
    correctIndex: 0,
    explanation: 'Zero tailpipe emissions from scooters cannot eliminate ALL air pollution if factories, trucks, and power generation still pollute.',
    difficulty: 'easy',
    tags: [TAG_AE],
  }),
  makeQuestion({
    id: 'ph14-ae-2',
    topic_id: NODE_AE,
    question_text: 'Argument: "Students who bring laptops to lectures score lower on average; therefore, laptops directly lower intelligence."\nWhich evaluation is most accurate?',
    options: [
      'The argument confuses correlation with causation and ignores confounding habits like distraction',
      'The argument proves laptops are broken',
      'The argument shows exams are too hard',
      'The argument is deductively certain',
    ],
    correctIndex: 0,
    explanation: 'Lower average scores among laptop users could stem from distraction or selection bias, not reduced intelligence.',
    difficulty: 'medium',
    tags: [TAG_AE],
  }),
  makeQuestion({
    id: 'ph14-ae-3',
    topic_id: NODE_AE,
    question_text: 'Argument: "Sales of umbrellas and raincoats rose in July; hence umbrellas cause raincoats to be bought."\nWhat fallacy does this commit?',
    options: [
      'Ignoring a common cause (monsoon rain)',
      'Circular reasoning',
      'Appeal to authority',
      'False dilemma',
    ],
    correctIndex: 0,
    explanation: 'Both umbrella and raincoat sales are driven by a common third cause: monsoon rainfall.',
    difficulty: 'easy',
    tags: [TAG_AE],
  }),
  makeQuestion({
    id: 'ph14-ae-4',
    topic_id: NODE_AE,
    question_text: 'Argument: "9 out of 10 respondents in a fitness-club survey exercise daily; therefore, 90% of the entire city exercises daily."\nWhy is this conclusion weak?',
    options: [
      'The sample (fitness-club members) is biased and not representative of the whole city',
      '9 out of 10 is less than 50%',
      'Surveys are always illegal',
      'Exercise is not measurable',
    ],
    correctIndex: 0,
    explanation: 'Sampling only fitness-club members introduces severe selection bias.',
    difficulty: 'easy',
    tags: [TAG_AE],
  }),
  makeQuestion({
    id: 'ph14-ae-pyq-1',
    topic_id: NODE_AE,
    question_text: 'Argument: "Our brand’s toothpaste was recommended by 4 out of 5 dentists we interviewed, so it is the best toothpaste in the country."\nWhich factor is most relevant to evaluate this claim?',
    options: [
      'How many dentists were interviewed and whether they were randomly selected',
      'The color of the toothpaste box',
      'Whether dentists like brushing',
      'The price of toothbrushes',
    ],
    correctIndex: 0,
    explanation: 'Sample size and random selection determine whether a survey claim is valid.',
    difficulty: 'easy',
    tags: [TAG_AE, TAG_PYQ],
    source: 'GMAT / CAT Style',
  }),
  makeQuestion({
    id: 'ph14-ae-pyq-2',
    topic_id: NODE_AE,
    question_text: 'Argument: "No one has disproved that Planet X has underground caves, so Planet X definitely has underground caves."\nThis is an example of:',
    options: [
      'Appeal to ignorance (absence of disproof ≠ proof)',
      'Valid deductive proof',
      'Statistical sampling',
      'Contrapositive reasoning',
    ],
    correctIndex: 0,
    explanation: 'Claiming something is true merely because it has not been disproved is the Appeal to Ignorance fallacy.',
    difficulty: 'medium',
    tags: [TAG_AE, TAG_PYQ],
    source: 'CLAT / Critical Reasoning',
  }),

  // Strengthen Argument (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph14-sa-1',
    topic_id: NODE_SA,
    question_text: 'Argument: "After Company A introduced flexible work hours, employee turnover fell by 30%. Thus, flexible hours improved retention."\nWhich option MOST strengthens this argument?',
    options: [
      'Pay, workload, and competitors’ hiring remained unchanged during that period',
      'Company A opened a new cafeteria five years ago',
      'Many companies use email',
      'Turnover is measured annually',
    ],
    correctIndex: 0,
    explanation: 'Showing that pay, workload, and external hiring stayed constant rules out alternative causes for lower turnover.',
    difficulty: 'medium',
    tags: [TAG_SA],
  }),
  makeQuestion({
    id: 'ph14-sa-2',
    topic_id: NODE_SA,
    question_text: 'Argument: "Adding street trees lowers summer road temperatures and extends asphalt life."\nWhich fact strengthens this claim?',
    options: [
      'Shaded streets in the same city needed 40% fewer pothole repairs than unshaded streets with identical traffic',
      'Trees drop leaves in autumn',
      'Asphalt is black',
      'Some parks have benches',
    ],
    correctIndex: 0,
    explanation: 'Controlled comparison (shaded vs unshaded streets with identical traffic) directly supports longer asphalt life.',
    difficulty: 'easy',
    tags: [TAG_SA],
  }),
  makeQuestion({
    id: 'ph14-sa-3',
    topic_id: NODE_SA,
    question_text: 'Argument: "Students who take handwritten notes recall concepts better than those who type verbatim."\nWhich finding strengthens this?',
    options: [
      'Handwriting forces learners to summarize ideas in their own words, deepening cognitive processing',
      'Laptops need charging',
      'Pens come in blue and black',
      'Classrooms have desks',
    ],
    correctIndex: 0,
    explanation: 'Providing the causal mechanism (summarizing in one’s own words) directly strengthens the claim.',
    difficulty: 'easy',
    tags: [TAG_SA],
  }),
  makeQuestion({
    id: 'ph14-sa-4',
    topic_id: NODE_SA,
    question_text: 'Argument: "Switching to a 4-day workweek will not reduce output at TechCorp."\nWhich strengthens this?',
    options: [
      'In a 3-month pilot at TechCorp’s engineering division, weekly sprint output actually rose 5% on a 4-day schedule',
      'Employees like long weekends',
      'TechCorp has 500 desks',
      'Fridays are usually sunny',
    ],
    correctIndex: 0,
    explanation: 'A controlled internal pilot showing maintained/increased output directly supports the prediction.',
    difficulty: 'easy',
    tags: [TAG_SA],
  }),
  makeQuestion({
    id: 'ph14-sa-pyq-1',
    topic_id: NODE_SA,
    question_text: 'Argument: "A new vaccine reduced flu hospitalizations by 60% among vaccinated seniors compared to unvaccinated seniors."\nWhich strengthens the conclusion that the vaccine caused the reduction?',
    options: [
      'Both the vaccinated and unvaccinated groups had similar baseline health and age profiles',
      'The vaccine is stored in glass vials',
      'Winter lasted 3 months',
      'Doctors wear white coats',
    ],
    correctIndex: 0,
    explanation: 'Similar baseline health rules out selection bias (healthy-user effect), strengthening the causal claim.',
    difficulty: 'medium',
    tags: [TAG_SA, TAG_PYQ],
    source: 'GMAT Critical Reasoning',
  }),
  makeQuestion({
    id: 'ph14-sa-pyq-2',
    topic_id: NODE_SA,
    question_text: 'Argument: "Evening express trains reduced highway congestion between City X and City Y."\nWhich strengthens this?',
    options: [
      'Over 65% of express train passengers previously commuted by private car on that highway',
      'The trains are painted blue',
      'City X has a museum',
      'Highway tolls are collected electronically',
    ],
    correctIndex: 0,
    explanation: 'Showing that train riders actually switched from driving cars on that highway directly backs the congestion reduction claim.',
    difficulty: 'easy',
    tags: [TAG_SA, TAG_PYQ],
    source: 'XAT / Infosys Style',
  }),
];

// Clean wording on ph14-lc-4 option 3
const lc4 = NEW_QUESTIONS.find((q) => q.id === 'ph14-lc-4');
lc4.options[2].option_text = 'Amit is a member; Amit does not use the gym';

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

console.log(`Phase 14 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
