import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_ARG = 'bc790a8b-2504-5981-97c2-1d41b3f0dd7c';
const NODE_INF = 'e21c14d0-7d61-5614-b5db-67ed87ba4f4f';
const NODE_CE = '78ebb63a-5716-5af2-be0c-b4d5832945d7';
const NODE_AR = '06a66291-91a2-562f-b5c4-db964f665e76';

const LESSONS = [
  {
    id: 'lesson-reasoning-statement-argument',
    course_node_id: NODE_ARG,
    title: 'Statement & Arguments: Strong vs Weak Criteria',
    slug: 'statement-argument',
    summary: 'Distinguish strong, practically grounded policy arguments from weak, emotional, or imitation-based arguments.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sarg-1',
        title: 'What Makes an Argument STRONG?',
        content: 'A Strong argument directly addresses the core proposal, is backed by logical reasoning or practical impact, and aligns with established facts or public welfare—regardless of whether it says "Yes" or "No".',
      },
      {
        id: 'sec-sarg-2',
        title: 'Four Weak-Argument Red Flags',
        content: 'Reject arguments that rely on: (1) Blind imitation ("Yes, other countries do it"), (2) Vague/superficial claims without a reason, (3) Ambiguity or emotional exaggeration, or (4) Extreme "only way" claims.',
      },
    ],
    methods: [
      {
        id: 'meth-sarg-1',
        name: 'Relevance + Consequence Test',
        description: 'Ask: Does the argument explain WHY the proposal works or fails with a concrete consequence? If yes, it is Strong.',
      },
    ],
    tricks: [
      {
        id: 'trick-sarg-1',
        title: 'Both "Yes" and "No" Can Be Strong',
        content: 'Do not pick a side based on personal opinion—a well-reasoned "Yes" and a well-reasoned "No" can both be Strong at the same time.',
      },
    ],
    examples: [
      {
        id: 'ex-sarg-1',
        problem: 'Statement: Should single-use plastic bags be banned? Arg I: Yes, they clog drains and pollute soil for decades. Arg II: Yes, everyone else is banning them.',
        solution: 'Arg I gives a concrete environmental/civic reason (Strong). Arg II relies on blind imitation (Weak).',
      },
    ],
  },
  {
    id: 'lesson-reasoning-statement-inference',
    course_node_id: NODE_INF,
    title: 'Statement & Inference: Reading Between the Lines Safely',
    slug: 'statement-inference',
    summary: 'Draw valid inferences from passages without overreaching into unsupported speculation or extreme claims.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-sinf-1',
        title: 'Inference vs Assumption vs Conclusion',
        content: 'An Inference is a fact you can logically deduce as definitely true (or probably true) FROM the stated evidence, even though it is not stated word-for-word.',
      },
      {
        id: 'sec-sinf-2',
        title: 'Avoiding Overreach',
        content: 'If a passage describes "several employees", you can infer "at least some employees", NEVER "all employees" or "the majority of employees".',
      },
    ],
    methods: [
      {
        id: 'meth-sinf-1',
        name: 'Evidence-Pin Check',
        description: 'Point to the exact phrase in the statement that forces the inference to be true. If no phrase supports it, reject it.',
      },
    ],
    tricks: [
      {
        id: 'trick-sinf-1',
        title: 'Watch Quantifier Creep',
        content: 'Passages with "some" or "often" only support inferences with "some" or "can", never "all" or "always".',
      },
    ],
    examples: [
      {
        id: 'ex-sinf-1',
        problem: 'Statement: "Since the city introduced dedicated cycle lanes, bicycle commuting rose by 35%." Inference: Dedicated infrastructure can encourage cycling.',
        solution: 'The rise after introducing lanes supports that dedicated lanes can encourage cycling.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-cause-effect',
    course_node_id: NODE_CE,
    title: 'Cause & Effect: Temporal Order & Common Causes',
    slug: 'cause-effect',
    summary: 'Identify whether Statement I causes II, II causes I, both are independent, or both stem from a common cause.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ce-1',
        title: 'The Four Standard Cause-Effect Outcomes',
        content: 'Test in order: (1) Does I happen first and directly trigger II? (2) Does II happen first and trigger I? (3) Are both effects of a shared third cause (e.g., heavy monsoon -> waterlogging AND train delays)? (4) Are they completely unrelated?',
      },
    ],
    methods: [
      {
        id: 'meth-ce-1',
        name: 'Chronology + Mechanism Check',
        description: 'A cause MUST precede its effect in time AND have a direct causal mechanism, not mere coincidence.',
      },
    ],
    tricks: [
      {
        id: 'trick-ce-1',
        title: 'Parallel Symptoms = Common Cause',
        content: 'When two statements describe two similar negative or positive events in the same domain (e.g., rising vegetable prices and rising fuel costs), check if both are effects of a common cause.',
      },
    ],
    examples: [
      {
        id: 'ex-ce-1',
        problem: 'I. Heavy rainfall lashed the city for 3 days. II. Many low-lying roads were waterlogged.',
        solution: 'I (heavy rain) directly caused II (waterlogging). Thus I is the cause and II is its effect.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-assertion-reason',
    course_node_id: NODE_AR,
    title: 'Assertion & Reason: Two-Step Truth & "Because" Test',
    slug: 'assertion-reason',
    summary: 'Evaluate Assertion (A) and Reason (R) independently first, then apply the "Because" test to check causal explanation.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ar-1',
        title: 'Independent Truth Check First',
        content: 'Step 1: Verify if Assertion (A) is factually true. Step 2: Verify if Reason (R) is factually true. If either is false, you immediately know the answer (A true/R false or A false/R true) without needing the explanation test.',
      },
      {
        id: 'sec-ar-2',
        title: 'The "A because R" Explanation Test',
        content: 'If BOTH A and R are true, read them aloud joined by "BECAUSE": "[A] because [R]". Only if R genuinely explains WHY A happens is R the correct explanation of A.',
      },
    ],
    methods: [
      {
        id: 'meth-ar-1',
        name: 'True/True -> Because Gate',
        description: 'Check A (T/F) -> Check R (T/F) -> Only if both T, test "A because R".',
      },
    ],
    tricks: [
      {
        id: 'trick-ar-1',
        title: 'Unrelated True Facts Trap',
        content: 'Two true statements from the same subject (e.g., two unrelated properties of water) are a classic trap—always run the "because" test!',
      },
    ],
    examples: [
      {
        id: 'ex-ar-1',
        problem: 'A: Copper is used in electrical wiring. R: Copper has low electrical resistance and high conductivity.',
        solution: 'Both A and R are true, and "Copper is used in wiring BECAUSE it has low resistance/high conductivity" is valid -> Both true and R explains A.',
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

const TAG_ARG = { id: 'tag-statement-argument', name: 'Statement Argument', slug: 'statement-argument' };
const TAG_INF = { id: 'tag-statement-inference', name: 'Statement Inference', slug: 'statement-inference' };
const TAG_CE = { id: 'tag-cause-effect', name: 'Cause Effect', slug: 'cause-effect' };
const TAG_AR = { id: 'tag-assertion-reason', name: 'Assertion Reason', slug: 'assertion-reason' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Statement Argument (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph13-arg-1',
    topic_id: NODE_ARG,
    question_text: 'Statement: Should public smoking be banned completely?\nArguments:\nI. Yes, passive smoking harms non-smokers’ health.\nII. No, because it looks stylish in movies.',
    options: ['Only I is strong', 'Only II is strong', 'Both are strong', 'Neither is strong'],
    correctIndex: 0,
    explanation: 'Arg I cites concrete public-health harm (Strong). Arg II is trivial/superficial (Weak).',
    difficulty: 'easy',
    tags: [TAG_ARG],
  }),
  makeQuestion({
    id: 'ph13-arg-2',
    topic_id: NODE_ARG,
    question_text: 'Statement: Should solar rooftop panels be subsidized for households?\nArguments:\nI. Yes, it reduces grid peak load and promotes clean energy.\nII. No, subsidies strain government budgets and could divert funds from other priorities.',
    options: ['Only I is strong', 'Only II is strong', 'Both I and II are strong', 'Neither is strong'],
    correctIndex: 2,
    explanation: 'Both sides present valid, substantive policy trade-offs (clean energy vs fiscal strain), so both I and II are strong.',
    difficulty: 'medium',
    tags: [TAG_ARG],
  }),
  makeQuestion({
    id: 'ph13-arg-3',
    topic_id: NODE_ARG,
    question_text: 'Statement: Should all college exams be replaced with open-book tests?\nArguments:\nI. Yes, open-book exams test conceptual application rather than rote memorization.\nII. Yes, all European universities already do this.',
    options: ['Only I is strong', 'Only II is strong', 'Both are strong', 'Neither is strong'],
    correctIndex: 0,
    explanation: 'Arg I states a valid educational reason (Strong). Arg II is blind imitation and factually exaggerated (Weak).',
    difficulty: 'easy',
    tags: [TAG_ARG],
  }),
  makeQuestion({
    id: 'ph13-arg-4',
    topic_id: NODE_ARG,
    question_text: 'Statement: Should helmets be mandatory for pillion riders as well?\nArguments:\nI. Yes, pillion riders face severe head-injury risks in accidents.\nII. No, carrying two helmets is inconvenient.',
    options: ['Only I is strong', 'Only II is strong', 'Both are strong', 'Neither is strong'],
    correctIndex: 0,
    explanation: 'Arg I protects human life (Strong); mere inconvenience cannot outweigh safety (Weak).',
    difficulty: 'easy',
    tags: [TAG_ARG],
  }),
  makeQuestion({
    id: 'ph13-arg-pyq-1',
    topic_id: NODE_ARG,
    question_text: 'Statement: Should school students be taught basic financial literacy?\nArguments:\nI. Yes, it helps young people manage budgets and avoid debt later in life.\nII. No, students will automatically learn it when they earn.',
    options: ['Only I is strong', 'Only II is strong', 'Both are strong', 'Neither is strong'],
    correctIndex: 0,
    explanation: 'Arg I gives a clear practical benefit (Strong). Arg II relies on an unverified assumption ("automatically learn", Weak).',
    difficulty: 'easy',
    tags: [TAG_ARG, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph13-arg-pyq-2',
    topic_id: NODE_ARG,
    question_text: 'Statement: Should rainwater harvesting be mandatory for all new apartments?\nArguments:\nI. Yes, it helps recharge depleting urban groundwater.\nII. No, it increases construction costs slightly for builders.',
    options: ['Only I is strong', 'Only II is strong', 'Both are strong', 'Neither is strong'],
    correctIndex: 0,
    explanation: 'Groundwater conservation is a major civic necessity (Strong), whereas a slight cost increase is weak against long-term water security.',
    difficulty: 'easy',
    tags: [TAG_ARG, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),

  // Statement Inference (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph13-inf-1',
    topic_id: NODE_INF,
    question_text: 'Statement: "After switching to LED streetlights, the town cut its annual lighting electricity bill by 45%."\nWhich inference is valid?',
    options: [
      'LED streetlights consume less electricity than the previous streetlights',
      'All towns in the country now use LED lights',
      'The town has zero electricity expenses now',
      'LED lights never need maintenance',
    ],
    correctIndex: 0,
    explanation: 'A 45% drop in the lighting bill after switching implies LEDs consume less power than the older lights.',
    difficulty: 'easy',
    tags: [TAG_INF],
  }),
  makeQuestion({
    id: 'ph13-inf-2',
    topic_id: NODE_INF,
    question_text: 'Statement: "Several candidates who attended the mock interview workshop cleared the final HR round."\nWhich inference is valid?',
    options: [
      'At least some workshop attendees succeeded in the final HR round',
      'All workshop attendees cleared the HR round',
      'No one outside the workshop cleared the HR round',
      'The written test was cancelled',
    ],
    correctIndex: 0,
    explanation: '"Several" supports "at least some", not "all" or "no one else".',
    difficulty: 'easy',
    tags: [TAG_INF],
  }),
  makeQuestion({
    id: 'ph13-inf-3',
    topic_id: NODE_INF,
    question_text: 'Statement: "Unlike print editions, digital textbooks allow instant updates whenever a syllabus changes."\nWhich inference is valid?',
    options: [
      'Updating print textbooks takes more effort or time than updating digital ones',
      'Print textbooks are no longer sold anywhere',
      'Digital textbooks are always free',
      'Syllabi change every week',
    ],
    correctIndex: 0,
    explanation: 'Saying "Unlike print editions, digital allows instant updates" implies print editions lack instant updatability.',
    difficulty: 'easy',
    tags: [TAG_INF],
  }),
  makeQuestion({
    id: 'ph13-inf-4',
    topic_id: NODE_INF,
    question_text: 'Statement: "Most errors in the math exam occurred in multi-step word problems rather than direct calculations."\nWhich inference is valid?',
    options: [
      'Students had comparatively fewer errors on direct calculation questions',
      'Students got 100% in direct calculations',
      'Word problems should be removed from exams',
      'No student solved any word problem correctly',
    ],
    correctIndex: 0,
    explanation: 'If most errors occurred in word problems, fewer errors occurred in direct calculations.',
    difficulty: 'easy',
    tags: [TAG_INF],
  }),
  makeQuestion({
    id: 'ph13-inf-pyq-1',
    topic_id: NODE_INF,
    question_text: 'Statement: "Despite a bumper harvest, onion prices rose sharply due to a breakdown in cold-storage transport."\nWhich inference is valid?',
    options: [
      'Supply-chain disruption can raise prices even when production is high',
      'Onion production was low this year',
      'Farmers stopped growing onions',
      'Cold storage is unnecessary for crops',
    ],
    correctIndex: 0,
    explanation: 'Bumper harvest (high supply) + transport breakdown -> sharp price rise directly supports that supply-chain disruption drives prices up.',
    difficulty: 'medium',
    tags: [TAG_INF, TAG_PYQ],
    source: 'IBPS PO 2022',
  }),
  makeQuestion({
    id: 'ph13-inf-pyq-2',
    topic_id: NODE_INF,
    question_text: 'Statement: "The library extended its evening hours from 6 PM to 9 PM after receiving petitions from working professionals."\nWhich inference is valid?',
    options: [
      'Working professionals wanted to use the library after 6 PM',
      'Students stopped visiting the library',
      'The library is now open 24 hours',
      'Working professionals do not read during weekends',
    ],
    correctIndex: 0,
    explanation: 'Extending hours to 9 PM in response to petitions from working professionals implies they wanted evening access after 6 PM.',
    difficulty: 'easy',
    tags: [TAG_INF, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),

  // Cause Effect (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph13-ce-1',
    topic_id: NODE_CE,
    question_text: 'I. A severe drought hit the agricultural belt this summer.\nII. Grain prices surged across local markets.',
    options: [
      'I is the cause and II is its effect',
      'II is the cause and I is its effect',
      'Both are independent causes',
      'Both are effects of independent causes',
    ],
    correctIndex: 0,
    explanation: 'Severe drought reduces crop supply (I), causing grain prices to surge (II).',
    difficulty: 'easy',
    tags: [TAG_CE],
  }),
  makeQuestion({
    id: 'ph13-ce-2',
    topic_id: NODE_CE,
    question_text: 'I. Traffic police installed automated speed cameras on the highway.\nII. Average highway speeding violations dropped by 40% over the next quarter.',
    options: [
      'I is the cause and II is its effect',
      'II is the cause and I is its effect',
      'Both are independent causes',
      'Both are effects of a common cause',
    ],
    correctIndex: 0,
    explanation: 'Installing speed cameras (I) deterred speeding and reduced violations (II).',
    difficulty: 'easy',
    tags: [TAG_CE],
  }),
  makeQuestion({
    id: 'ph13-ce-3',
    topic_id: NODE_CE,
    question_text: 'I. The city experienced continuous heavy downpour for 48 hours.\nII. Suburban train services were suspended and flights were delayed.',
    options: [
      'I is the cause and II is its effect',
      'II is the cause and I is its effect',
      'Both are independent causes',
      'Both are effects of independent causes',
    ],
    correctIndex: 0,
    explanation: '48-hour heavy downpour (I) disrupted rail and air transport (II).',
    difficulty: 'easy',
    tags: [TAG_CE],
  }),
  makeQuestion({
    id: 'ph13-ce-4',
    topic_id: NODE_CE,
    question_text: 'I. Both bus fares and auto-rickshaw fares increased by 15% this month.\nII. Crude oil and CNG prices rose sharply in the international market.',
    options: [
      'I is the cause and II is its effect',
      'II is the cause and I is its effect',
      'Both are independent causes',
      'Both are effects of independent causes',
    ],
    correctIndex: 1,
    explanation: 'Rising fuel/CNG costs (II) caused transport operators to raise bus and auto fares (I).',
    difficulty: 'easy',
    tags: [TAG_CE],
  }),
  makeQuestion({
    id: 'ph13-ce-pyq-1',
    topic_id: NODE_CE,
    question_text: 'I. Schools in the district declared a two-day holiday.\nII. A severe cold wave swept across the region.',
    options: [
      'I is the cause and II is its effect',
      'II is the cause and I is its effect',
      'Both are independent causes',
      'Both are effects of independent causes',
    ],
    correctIndex: 1,
    explanation: 'The severe cold wave (II) prompted schools to declare holidays (I).',
    difficulty: 'easy',
    tags: [TAG_CE, TAG_PYQ],
    source: 'IBPS Clerk 2022',
  }),
  makeQuestion({
    id: 'ph13-ce-pyq-2',
    topic_id: NODE_CE,
    question_text: 'I. Many residents in Ward 4 fell ill with waterborne infections.\nII. A municipal drinking-water pipeline developed a sewage leak.',
    options: [
      'I is the cause and II is its effect',
      'II is the cause and I is its effect',
      'Both are independent causes',
      'Both are effects of a common cause',
    ],
    correctIndex: 1,
    explanation: 'Contaminated water from the pipeline leak (II) caused residents to fall ill (I).',
    difficulty: 'easy',
    tags: [TAG_CE, TAG_PYQ],
    source: 'SSC CHSL 2023',
  }),

  // Assertion Reason (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph13-ar-1',
    topic_id: NODE_AR,
    question_text: 'Assertion (A): Ice floats on liquid water.\nReason (R): Ice has a lower density than liquid water due to its open hydrogen-bonded lattice.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is NOT the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true',
    ],
    correctIndex: 0,
    explanation: 'Both A and R are true, and lower density directly explains why ice floats on water.',
    difficulty: 'easy',
    tags: [TAG_AR],
  }),
  makeQuestion({
    id: 'ph13-ar-2',
    topic_id: NODE_AR,
    question_text: 'Assertion (A): Steel is used to build bridges.\nReason (R): Steel is an alloy of iron and carbon.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is NOT the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true',
    ],
    correctIndex: 1,
    explanation: 'Both A and R are true facts, but merely being an iron-carbon alloy does not explain why steel is chosen for bridges (high tensile strength/elasticity does).',
    difficulty: 'medium',
    tags: [TAG_AR],
  }),
  makeQuestion({
    id: 'ph13-ar-3',
    topic_id: NODE_AR,
    question_text: 'Assertion (A): We see lightning before we hear thunder.\nReason (R): Light travels much faster than sound in air.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is NOT the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true',
    ],
    correctIndex: 0,
    explanation: 'Both are true, and the higher speed of light (~3×10^8 m/s) vs sound (~343 m/s) directly explains why lightning is seen first.',
    difficulty: 'easy',
    tags: [TAG_AR],
  }),
  makeQuestion({
    id: 'ph13-ar-4',
    topic_id: NODE_AR,
    question_text: 'Assertion (A): Sound travels faster in vacuum than in steel.\nReason (R): Sound is a mechanical wave that requires a medium to propagate.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is NOT the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true',
    ],
    correctIndex: 3,
    explanation: 'Sound CANNOT travel in a vacuum at all (so A is false), whereas R is true.',
    difficulty: 'easy',
    tags: [TAG_AR],
  }),
  makeQuestion({
    id: 'ph13-ar-pyq-1',
    topic_id: NODE_AR,
    question_text: 'Assertion (A): Cooking food takes longer at high altitudes.\nReason (R): Atmospheric pressure decreases at high altitudes, lowering the boiling point of water.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is NOT the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true',
    ],
    correctIndex: 0,
    explanation: 'Lower atmospheric pressure lowers water’s boiling point (<100°C), so food cooks at a lower temperature and takes longer.',
    difficulty: 'medium',
    tags: [TAG_AR, TAG_PYQ],
    source: 'SSC CGL 2021',
  }),
  makeQuestion({
    id: 'ph13-ar-pyq-2',
    topic_id: NODE_AR,
    question_text: 'Assertion (A): Graphite is a good conductor of electricity.\nReason (R): Each carbon atom in graphite has one delocalized free electron.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is NOT the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true',
    ],
    correctIndex: 0,
    explanation: 'Both A and R are true, and the mobile delocalized electrons between graphite layers explain its electrical conductivity.',
    difficulty: 'medium',
    tags: [TAG_AR, TAG_PYQ],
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

console.log(`Phase 13 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
