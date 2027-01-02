import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_ASSUMP_ID = '2b5a546b-6ff1-5f7f-897e-6f9866f90cc4';
const NODE_WEAKEN = 'fa26bae8-5bcc-517f-8b82-790bc2d1614b';
const NODE_FALLACY = '69f3e9ac-bea6-5794-8473-afa2d6c45e8d';
const NODE_PARADOX = 'bb86d305-8ee9-5d11-9dba-ad0bc18289b1';

const LESSONS = [
  {
    id: 'lesson-reasoning-assumption-identification',
    course_node_id: NODE_ASSUMP_ID,
    title: 'Assumption Identification: Necessary Unstated Links',
    slug: 'assumption-identification',
    summary: 'Spot the exact unstated premise required for a Critical Reasoning argument to hold using the Negation Test.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ai-1',
        title: 'Necessary vs Sufficient Assumptions',
        content: 'An Assumption is a NECESSARY link—if it is false, the conclusion falls apart. Look for new terms introduced in the conclusion that were missing from the premise; the assumption bridges that exact gap.',
      },
    ],
    methods: [
      {
        id: 'meth-ai-1',
        name: 'Term-Gap + Negation Test',
        description: 'Spot the concept present in the conclusion but absent in the premise, then negate the candidate answer to confirm the argument breaks.',
      },
    ],
    tricks: [
      {
        id: 'trick-ai-1',
        title: 'Defensive / "No Counter-Factor" Assumptions',
        content: 'Assumptions often take the form "X will NOT happen" or "Y is NOT caused by something else".',
      },
    ],
    examples: [
      {
        id: 'ex-ai-1',
        problem: 'Premise: "Hybrid buses emit 30% less CO2 per km than diesel buses." Conclusion: "Replacing diesel buses with hybrids will cut city bus emissions by 30%."',
        solution: 'Necessary assumption: The city will not increase total bus kilometers driven (or fleet size) enough to offset the per-km savings.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-weaken-argument',
    course_node_id: NODE_WEAKEN,
    title: 'Weaken Argument: Alternative Causes & Counterexamples',
    slug: 'weaken-argument',
    summary: 'Undermine an argument’s conclusion by introducing an alternative cause, reverse causation, or a flaw in the data.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-wk-1',
        title: 'Four Classic Ways to Weaken',
        content: 'An option weakens an argument if it shows: (1) An alternative cause produced the effect, (2) Reverse causation (Y caused X), (3) Cause occurred WITHOUT the effect (or effect WITHOUT the cause), or (4) The cited sample is unrepresentative.',
      },
    ],
    methods: [
      {
        id: 'meth-wk-1',
        name: 'Attack the Bridge, Not the Fact',
        description: 'Accept the stated premises as true, and pick the choice that breaks the inference from premise to conclusion.',
      },
    ],
    tricks: [
      {
        id: 'trick-wk-1',
        title: 'Percentage vs Absolute Number Trap',
        content: 'If a conclusion confuses a percentage drop with an absolute drop (or rate vs total), an option showing a larger total base weakens it immediately.',
      },
    ],
    examples: [
      {
        id: 'ex-wk-1',
        problem: 'Claim: "City Y widened its main highway, yet traffic congestion worsened; therefore, widening roads causes congestion." What weakens this?',
        solution: 'Showing that a major new IT park opened beside the highway that same year, adding 20,000 daily commuters (alternative cause).',
      },
    ],
  },
  {
    id: 'lesson-reasoning-logical-fallacies',
    course_node_id: NODE_FALLACY,
    title: 'Logical Fallacies: Spotting Flawed Reasoning Patterns',
    slug: 'logical-fallacies',
    summary: 'Recognize common reasoning errors including Straw Man, Ad Hominem, False Dilemma, Slippery Slope, and Equivocation.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-lf-1',
        title: 'High-Frequency Exam Fallacies',
        content: 'Know these 6 core fallacies: (1) Ad Hominem (attacking the person, not the claim), (2) Straw Man (distorting an opponent’s view to attack it), (3) False Dilemma (presenting only 2 extreme choices), (4) Circular Reasoning (restating the conclusion as its own proof), (5) Post Hoc (A before B => A caused B), and (6) Equivocation (shifting a word’s meaning mid-argument).',
      },
    ],
    methods: [
      {
        id: 'meth-lf-1',
        name: 'Structure-First Diagnosis',
        description: 'Summarize what the speaker actually did ("attacked motive instead of evidence", "assumed only two options") before reading the answer choices.',
      },
    ],
    tricks: [
      {
        id: 'trick-lf-1',
        title: 'Part-to-Whole (Composition) vs Whole-to-Part (Division)',
        content: 'Assuming what is true of each member is true of the whole group (Composition) or vice versa (Division) is a frequent test trap.',
      },
    ],
    examples: [
      {
        id: 'ex-lf-1',
        problem: '"Every player on this team is a star; therefore, the team will definitely win the championship." What fallacy is this?',
        solution: 'Fallacy of Composition—individual excellence does not guarantee team cohesion or victory.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-paradox-resolution',
    course_node_id: NODE_PARADOX,
    title: 'Paradox Resolution: Reconciling Contradictory Facts',
    slug: 'paradox-resolution',
    summary: 'Resolve apparent contradictions by identifying the hidden third variable that makes both facts true simultaneously.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-px-1',
        title: 'How Paradox Questions Work',
        content: 'A Paradox presents two seemingly contradictory facts: Fact A and Fact B. Your job is NOT to disprove either fact—both are true! Pick the option that explains how BOTH Fact A and Fact B can happen together.',
      },
    ],
    methods: [
      {
        id: 'meth-px-1',
        name: 'Hidden-Factor Bridge',
        description: 'Look for a distinguishing factor (price vs volume, rate vs total, reporting vs actual incidence) that reconciles the two numbers.',
      },
    ],
    tricks: [
      {
        id: 'trick-px-1',
        title: 'Reject Choices That Explain Only One Side',
        content: 'If an option only reinforces Fact A or only reinforces Fact B without connecting them, it does not resolve the paradox.',
      },
    ],
    examples: [
      {
        id: 'ex-px-1',
        problem: 'Fact A: Airline ticket prices fell by 20% this year. Fact B: Total airline revenue rose by 15%. How can both be true?',
        solution: 'The lower ticket price attracted 45% more passengers, increasing total revenue despite lower per-ticket price.',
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

const TAG_AI = { id: 'tag-assumption-id', name: 'Assumption Identification', slug: 'assumption-identification' };
const TAG_WK = { id: 'tag-weaken-argument', name: 'Weaken Argument', slug: 'weaken-argument' };
const TAG_LF = { id: 'tag-logical-fallacies', name: 'Logical Fallacies', slug: 'logical-fallacies' };
const TAG_PX = { id: 'tag-paradox-resolution', name: 'Paradox Resolution', slug: 'paradox-resolution' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Assumption Identification (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph15-ai-1',
    topic_id: NODE_ASSUMP_ID,
    question_text: 'Argument: "Town X has more bike lanes per kilometer than Town Y; therefore, cycling in Town X is safer than in Town Y."\nWhich assumption is required?',
    options: [
      'Having more bike lanes actually reduces cycling accident risk (or other safety hazards are not worse in Town X)',
      'Town X has more residents than Town Y',
      'Everyone in Town X owns a bicycle',
      'Town Y has no cars',
    ],
    correctIndex: 0,
    explanation: 'The argument bridges "more bike lanes" to "safer cycling", which assumes bike lanes contribute to safety rather than being offset by other hazards.',
    difficulty: 'medium',
    tags: [TAG_AI],
  }),
  makeQuestion({
    id: 'ph15-ai-2',
    topic_id: NODE_ASSUMP_ID,
    question_text: 'Argument: "No employee in Department A has taken sick leave this month; therefore, everyone in Department A is in good health."\nWhich assumption does this rely on?',
    options: [
      'Employees who are unwell do not come to work without taking sick leave',
      'Department A has 50 employees',
      'Sick leave is paid',
      'Flu season is over',
    ],
    correctIndex: 0,
    explanation: 'If sick employees simply worked while sick (without taking leave), the conclusion fails.',
    difficulty: 'easy',
    tags: [TAG_AI],
  }),
  makeQuestion({
    id: 'ph15-ai-3',
    topic_id: NODE_ASSUMP_ID,
    question_text: 'Argument: "Installing rooftop solar panels cuts a home’s grid bill by ₹2,000 per month, so every homeowner will recover the ₹1,20,000 cost in 5 years."\nWhich assumption is necessary?',
    options: [
      'Maintenance costs and electricity tariff drops do not significantly reduce the ₹2,000 monthly savings over 5 years',
      'Solar panels are blue',
      'Homeowners never sell their houses',
      'Electricity is free at night',
    ],
    correctIndex: 0,
    explanation: '1,20,000 / 2,000 = 60 months (5 years) holds ONLY if net savings stay ~₹2,000/month without major extra costs.',
    difficulty: 'medium',
    tags: [TAG_AI],
  }),
  makeQuestion({
    id: 'ph15-ai-4',
    topic_id: NODE_ASSUMP_ID,
    question_text: 'Argument: "The new textbook includes 200 more practice questions than the old edition; hence students using it will score higher."\nWhich assumption is implicit?',
    options: [
      'Solving more practice questions helps students perform better on exams',
      'The new textbook has a blue cover',
      'Students dislike reading theory',
      'Teachers will assign all 200 questions as homework',
    ],
    correctIndex: 0,
    explanation: 'Negating "more practice questions help performance" breaks the link to higher scores.',
    difficulty: 'easy',
    tags: [TAG_AI],
  }),
  makeQuestion({
    id: 'ph15-ai-pyq-1',
    topic_id: NODE_ASSUMP_ID,
    question_text: 'Argument: "Because Brand K’s smartphone passed a 1.5-meter drop test on carpet, it will not break if dropped on a sidewalk."\nWhat is the flawed assumption?',
    options: [
      'A drop on carpet subjects the phone to the same impact force as a drop on a hard sidewalk',
      'Smartphones are expensive',
      'Carpets are sold in many colors',
      'Sidewalks are outdoors',
    ],
    correctIndex: 0,
    explanation: 'The argument assumes carpet and concrete sidewalks exert equal impact on the phone.',
    difficulty: 'easy',
    tags: [TAG_AI, TAG_PYQ],
    source: 'GMAT / CAT Style',
  }),
  makeQuestion({
    id: 'ph15-ai-pyq-2',
    topic_id: NODE_ASSUMP_ID,
    question_text: 'Argument: "Since the city’s library lending count doubled after adding e-books, residents are reading twice as many books as before."\nWhich assumption is made?',
    options: [
      'Borrowers actually read the e-books they check out rather than returning them unread',
      'E-books cost more than paperbacks',
      'Libraries employ more librarians',
      'Print books are banned',
    ],
    correctIndex: 0,
    explanation: 'Equating "lending count" with "books read" assumes borrowed items are actually read.',
    difficulty: 'medium',
    tags: [TAG_AI, TAG_PYQ],
    source: 'CLAT Critical Reasoning',
  }),

  // Weaken Argument (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph15-wk-1',
    topic_id: NODE_WEAKEN,
    question_text: 'Argument: "Sales of Ice Cream Brand X surged 50% after hiring a celebrity endorser; therefore, the celebrity caused the sales surge."\nWhich option MOST weakens this?',
    options: [
      'During the same period, Brand X halved its retail price while a record heatwave hit the country',
      'The celebrity also endorses watches',
      'Ice cream is sold in tubs',
      'Brand X has 12 flavors',
    ],
    correctIndex: 0,
    explanation: 'Price cuts + a record heatwave provide strong alternative causes for the sales surge.',
    difficulty: 'easy',
    tags: [TAG_WK],
  }),
  makeQuestion({
    id: 'ph15-wk-2',
    topic_id: NODE_WEAKEN,
    question_text: 'Argument: "Drivers of red cars receive more speeding tickets than drivers of white cars, proving red paint encourages reckless driving."\nWhich weakens this?',
    options: [
      'Bright red cars are far more likely to be sports cars bought by thrill-seeking drivers',
      'Red paint costs the same as blue paint',
      'White cars show dust easily',
      'Speeding tickets are issued by police',
    ],
    correctIndex: 0,
    explanation: 'Buyer self-selection (thrill-seekers choosing sports cars) explains the higher ticket rate without red paint causing recklessness.',
    difficulty: 'medium',
    tags: [TAG_WK],
  }),
  makeQuestion({
    id: 'ph15-wk-3',
    topic_id: NODE_WEAKEN,
    question_text: 'Argument: "Hospital A has a higher patient mortality rate than Clinic B; therefore, Hospital A provides worse medical care."\nWhich weakens this?',
    options: [
      'Hospital A is a tertiary trauma center that receives the most critical emergency cases, while Clinic B handles routine checkups',
      'Hospital A has 400 beds',
      'Clinic B is open on Saturdays',
      'Doctors at both places wear scrubs',
    ],
    correctIndex: 0,
    explanation: 'Sicker baseline patients at Hospital A explain the higher mortality rate without worse care.',
    difficulty: 'easy',
    tags: [TAG_WK],
  }),
  makeQuestion({
    id: 'ph15-wk-4',
    topic_id: NODE_WEAKEN,
    question_text: 'Argument: "Switching to paper bags will eliminate all plastic waste from supermarkets."\nWhich weakens this?',
    options: [
      'Supermarkets still wrap fresh produce, dairy, and snacks in single-use plastic packaging',
      'Paper bags are brown',
      'Some shoppers bring cloth bags',
      'Supermarkets sell groceries',
    ],
    correctIndex: 0,
    explanation: 'If product packaging still uses plastic, switching checkout bags alone will NOT eliminate all plastic waste.',
    difficulty: 'easy',
    tags: [TAG_WK],
  }),
  makeQuestion({
    id: 'ph15-wk-pyq-1',
    topic_id: NODE_WEAKEN,
    question_text: 'Argument: "A study found that people who drink coffee daily live longer; therefore, coffee directly extends human lifespan."\nWhich weakens this?',
    options: [
      'Moderate coffee drinkers in the study were also wealthier and had better access to healthcare and nutrition',
      'Coffee beans grow in tropical climates',
      'Tea also contains caffeine',
      'Coffee is served hot or iced',
    ],
    correctIndex: 0,
    explanation: 'Higher income and better healthcare act as confounding variables explaining longer life.',
    difficulty: 'medium',
    tags: [TAG_WK, TAG_PYQ],
    source: 'GMAT Critical Reasoning',
  }),
  makeQuestion({
    id: 'ph15-wk-pyq-2',
    topic_id: NODE_WEAKEN,
    question_text: 'Argument: "Reported cybercrimes doubled in 2024 compared to 2020, showing the internet has become twice as unsafe."\nWhich weakens this?',
    options: [
      'In 2023, a one-click online reporting portal was launched, encouraging victims to report minor incidents that previously went unreported',
      'More people own laptops',
      'Passwords use letters and numbers',
      'Internet speeds increased',
    ],
    correctIndex: 0,
    explanation: 'Higher reporting due to an easier portal explains higher "reported" numbers without actual crime doubling.',
    difficulty: 'medium',
    tags: [TAG_WK, TAG_PYQ],
    source: 'XAT / CAT Style',
  }),

  // Logical Fallacies (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph15-lf-1',
    topic_id: NODE_FALLACY,
    question_text: 'Person A: "We should invest more in public parks." Person B: "So you want to shut down all schools and spend every rupee on grass?"\nWhat fallacy did Person B commit?',
    options: ['Straw Man', 'Ad Hominem', 'Circular Reasoning', 'Appeal to Authority'],
    correctIndex: 0,
    explanation: 'Distorting Person A’s moderate proposal into an extreme caricature ("shut down all schools") is a Straw Man fallacy.',
    difficulty: 'easy',
    tags: [TAG_LF],
  }),
  makeQuestion({
    id: 'ph15-lf-2',
    topic_id: NODE_FALLACY,
    question_text: '"You shouldn’t listen to Dr. Rao’s report on air quality because he once got a parking ticket."\nWhich fallacy is this?',
    options: ['Ad Hominem', 'False Dilemma', 'Slippery Slope', 'Composition'],
    correctIndex: 0,
    explanation: 'Attacking the speaker’s character/unrelated conduct instead of addressing the evidence is Ad Hominem.',
    difficulty: 'easy',
    tags: [TAG_LF],
  }),
  makeQuestion({
    id: 'ph15-lf-3',
    topic_id: NODE_FALLACY,
    question_text: '"Either we ban all cars from the city today or the planet will be uninhabitable by Friday."\nWhich fallacy is this?',
    options: ['False Dilemma', 'Circular Reasoning', 'Equivocation', 'Division'],
    correctIndex: 0,
    explanation: 'Presenting only two extreme options when many moderate solutions exist is a False Dilemma.',
    difficulty: 'easy',
    tags: [TAG_LF],
  }),
  makeQuestion({
    id: 'ph15-lf-4',
    topic_id: NODE_FALLACY,
    question_text: '"This medicine is effective because it works very well to cure patients."\nWhich fallacy is this?',
    options: ['Circular Reasoning', 'Straw Man', 'Post Hoc', 'Ad Hominem'],
    correctIndex: 0,
    explanation: 'Using the conclusion ("it works well") as its own premise ("is effective") is Circular Reasoning.',
    difficulty: 'easy',
    tags: [TAG_LF],
  }),
  makeQuestion({
    id: 'ph15-lf-pyq-1',
    topic_id: NODE_FALLACY,
    question_text: '"I wore my lucky blue pen today and scored 98%; therefore, the pen caused my high score."\nThis commits which fallacy?',
    options: ['Post Hoc (False Cause)', 'False Dilemma', 'Straw Man', 'Division'],
    correctIndex: 0,
    explanation: 'Assuming event A caused event B solely because A happened before B is the Post Hoc fallacy.',
    difficulty: 'easy',
    tags: [TAG_LF, TAG_PYQ],
    source: 'CLAT Logical Reasoning',
  }),
  makeQuestion({
    id: 'ph15-lf-pyq-2',
    topic_id: NODE_FALLACY,
    question_text: '"If we allow students to submit homework 1 hour late, soon they will stop coming to class altogether and the school will collapse."\nThis is an example of:',
    options: ['Slippery Slope', 'Circular Reasoning', 'Ad Hominem', 'Equivocation'],
    correctIndex: 0,
    explanation: 'Claiming a small initial step will inevitably trigger an extreme chain reaction without proof is Slippery Slope.',
    difficulty: 'easy',
    tags: [TAG_LF, TAG_PYQ],
    source: 'LSAT / CAT Style',
  }),

  // Paradox Resolution (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph15-px-1',
    topic_id: NODE_PARADOX,
    question_text: 'Paradox: A city widened its busiest bridge from 4 lanes to 6 lanes, yet peak-hour crossing time per car increased.\nWhich best explains this?',
    options: [
      'Drivers who previously took trains or longer side routes switched to the wider bridge, increasing traffic volume beyond its added capacity',
      'The bridge was painted grey',
      '6 is greater than 4',
      'Fewer people live in the city now',
    ],
    correctIndex: 0,
    explanation: 'Induced demand (commuters switching from trains/side routes) explains how wider lanes still increased crossing time.',
    difficulty: 'medium',
    tags: [TAG_PX],
  }),
  makeQuestion({
    id: 'ph15-px-2',
    topic_id: NODE_PARADOX,
    question_text: 'Paradox: Bookshop Z reduced its average book price by 25%, yet its total quarterly profit rose by 20%.\nWhich resolves this?',
    options: [
      'Unit sales volume doubled at the lower price, more than offsetting the smaller margin per book',
      'Bookshop Z closed on Sundays',
      'Paper prices tripled',
      'Fewer customers entered the shop',
    ],
    correctIndex: 0,
    explanation: 'Doubled unit sales volume × lower per-unit price still yields higher total profit.',
    difficulty: 'easy',
    tags: [TAG_PX],
  }),
  makeQuestion({
    id: 'ph15-px-3',
    topic_id: NODE_PARADOX,
    question_text: 'Paradox: Country M’s literacy rate rose from 65% to 85% over a decade, yet the total number of non-literate adults remained nearly unchanged.\nWhich explains this?',
    options: [
      'Total adult population grew rapidly over that decade, so 15% of the larger population roughly equals 35% of the smaller earlier population',
      'Books became heavier',
      'Schools only teach math',
      'The census counted children twice',
    ],
    correctIndex: 0,
    explanation: '15% of a much larger population can equal 35% of a smaller earlier population.',
    difficulty: 'medium',
    tags: [TAG_PX],
  }),
  makeQuestion({
    id: 'ph15-px-4',
    topic_id: NODE_PARADOX,
    question_text: 'Paradox: After cars were mandated to have airbags, minor-injury claims per accident rose slightly while fatal crashes fell sharply.\nWhich resolves this?',
    options: [
      'High-speed crashes that previously caused fatalities now result in survivable minor injuries',
      'Airbags are made of nylon',
      'Car colors changed',
      'Drivers forgot how to brake',
    ],
    correctIndex: 0,
    explanation: 'Airbags convert fatal crashes into survivable minor-injury crashes, raising minor-injury counts while slashing deaths.',
    difficulty: 'easy',
    tags: [TAG_PX],
  }),
  makeQuestion({
    id: 'ph15-px-pyq-1',
    topic_id: NODE_PARADOX,
    question_text: 'Paradox: More people are using fuel-efficient hybrid cars than ever before, yet total national petrol consumption hit an all-time high.\nWhich resolves this?',
    options: [
      'Total vehicle ownership and average annual kilometers driven grew faster than per-car fuel efficiency gains',
      'Hybrid cars have larger trunks',
      'Petrol stations sell snacks',
      'Trains run on electricity',
    ],
    correctIndex: 0,
    explanation: 'Growth in total fleet size and miles driven outweighs per-vehicle efficiency improvements.',
    difficulty: 'medium',
    tags: [TAG_PX, TAG_PYQ],
    source: 'GMAT Critical Reasoning',
  }),
  makeQuestion({
    id: 'ph15-px-pyq-2',
    topic_id: NODE_PARADOX,
    question_text: 'Paradox: A company’s average employee salary rose by 10% this year even though no individual employee received a raise.\nWhich explains this?',
    options: [
      'The company laid off several low-paid junior staff and hired a few high-paid senior specialists',
      'Office rent decreased',
      'All employees worked fewer hours',
      'The company moved to a new building',
    ],
    correctIndex: 0,
    explanation: 'Changing the workforce mix (fewer low earners, more high earners) raises the mean salary without any individual raise.',
    difficulty: 'medium',
    tags: [TAG_PX, TAG_PYQ],
    source: 'CAT / XAT Style',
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

console.log(`Phase 15 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
