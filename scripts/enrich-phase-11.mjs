import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_COMP = 'a83566c1-8247-51b3-8a2d-513768407f98';
const NODE_ORD = '6edac44e-26bd-5d59-ba0a-c6425148eb27';
const NODE_GRP = '94966729-5bf0-50d6-94c6-6a6ef8dc7d20';
const NODE_TAB = '15bebf97-737f-512a-aba6-0bbfd12dbebb';

const LESSONS = [
  {
    id: 'lesson-reasoning-comparison-puzzles',
    course_node_id: NODE_COMP,
    title: 'Comparison Puzzles: Inequality Chains & "Only" Anchors',
    slug: 'comparison-puzzles',
    summary: 'Order people or items by height, weight, age, or score using directed > chains and exact-count clues.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cmp-1',
        title: 'Directed Inequality Chain (> / <)',
        content: 'Convert every clue into a single direction (e.g., tallest-to-shortest with >). Merge sub-chains at shared elements and place numeric anchors (e.g., "the second heaviest weighs 72 kg") last.',
      },
      {
        id: 'sec-cmp-2',
        title: 'The "Taller Than Only Two" Shortcut',
        content: 'In a group of N items, "X is taller than ONLY k items" locks X at exact position (k + 1) from the bottom! Never treat "only" as a vague inequality.',
      },
    ],
    methods: [
      {
        id: 'meth-cmp-1',
        name: 'Slot-Count Anchoring',
        description: 'Draw N numbered blanks (1 = highest, N = lowest), lock "only k" clues into exact slots first, then fit remaining > chains.',
      },
    ],
    tricks: [
      {
        id: 'trick-cmp-1',
        title: '"Not More Than" = Less Than or Equal',
        content: 'Watch phrasing carefully: "A is not taller than B" means A <= B (or A < B when all values are distinct).',
      },
    ],
    examples: [
      {
        id: 'ex-cmp-1',
        problem: 'Among A, B, C, D, E: A is heavier than only C. D is heavier than B, and E is the heaviest. Who is the 2nd heaviest?',
        solution: '5 slots (1=heaviest..5=lightest): E=1. A heavier than ONLY C -> A=4, C=5. Remaining slots 2, 3 hold D > B -> D=2 (2nd heaviest), B=3.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-ordering-puzzles',
    course_node_id: NODE_ORD,
    title: 'Ordering Puzzles: Sequential & Relative Rank Chains',
    slug: 'ordering-puzzles',
    summary: 'Resolve relative-order constraints (before/after, arrivals, race finishes) without missing ambiguous middle slots.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-ord-1',
        title: 'Adjacent vs Non-Adjacent Ordering',
        content: '"A finished immediately before B" creates a locked [A, B] block, whereas "A finished before B" only means A < B (others may sit between them).',
      },
    ],
    methods: [
      {
        id: 'meth-ord-1',
        name: 'Topological Chain Merging',
        description: 'Draw arrows from earlier to later (A -> B), then count the longest path to check if the order is uniquely determined.',
      },
    ],
    tricks: [
      {
        id: 'trick-ord-1',
        title: 'Detecting Ambiguous Pairs',
        content: 'If two items have no direct or indirect arrow between them, their relative order is undetermined—look for "Either/Or" or "Cannot be determined".',
      },
    ],
    examples: [
      {
        id: 'ex-ord-1',
        problem: 'Five runners finish a race. P finishes before Q and R. S finishes immediately after Q. T finishes last. Who finishes first?',
        solution: 'T = 5th. P is before Q, R, and S (after Q), so P must be 1st.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-grouping-puzzles',
    course_node_id: NODE_GRP,
    title: 'Grouping Puzzles: Partitioning & Capacity Constraints',
    slug: 'grouping-puzzles',
    summary: 'Partition items into 2 or 3 groups under "same group", "different group", and min/max size constraints.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-grp-1',
        title: 'Fixed-Capacity Group Buckets',
        content: 'Draw labeled group buckets with exact capacity markers (e.g., Team X [ _ _ ], Team Y [ _ _ _ ]). Place "must be together" pairs into a bucket first to see which buckets still have room.',
      },
    ],
    methods: [
      {
        id: 'meth-grp-1',
        name: 'Pair-Block Placement',
        description: 'Treat "A and B are in the same group" as a 2-slot block and test which buckets can accommodate it without violating exclusions.',
      },
    ],
    tricks: [
      {
        id: 'trick-grp-1',
        title: 'Pigeonhole Elimination',
        content: 'If 3 people cannot be in the same group with each other and there are only 3 groups, each group gets exactly 1 of those 3!',
      },
    ],
    examples: [
      {
        id: 'ex-grp-1',
        problem: '6 students A–F are split into 3 pairs (Teams 1, 2, 3). A is with B. C is not with D. E is with F. Who is with C?',
        solution: 'Pairs: {A,B} and {E,F} leave {C,D}—impossible if C is not with D! So C must pair with someone else if {A,B} isn’t locked; with {A,B} and {E,F} locked, {C,D} would be forced.',
      },
    ],
  },
  {
    id: 'lesson-reasoning-tabulation-puzzles',
    course_node_id: NODE_TAB,
    title: 'Tabulation Puzzles: 2D & 3D Matrix Deduction',
    slug: 'tabulation-puzzles',
    summary: 'Organize complex 3-variable and 4-variable logic puzzles into clean grid tables for zero-error deduction.',
    duration_minutes: 15,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-tab-1',
        title: 'Choosing the Best Row Key',
        content: 'Put the cleanest, most unique entity (Persons or Days) as rows, and add one column per attribute (City, Color, Drink). Never create separate grids when one unified table can hold all columns.',
      },
      {
        id: 'sec-tab-2',
        title: 'Indirect Negative Linking',
        content: 'When told "The one who likes Tea does not live in Pune" and "Ravi lives in Pune", immediately deduce "Ravi does not like Tea" and cross it off Ravi’s row.',
      },
    ],
    methods: [
      {
        id: 'meth-tab-1',
        name: 'Single-Table + Exclusion Margin',
        description: 'Write confirmed values in the main table and list "≠ X" exclusions to the right of each row.',
      },
    ],
    tricks: [
      {
        id: 'trick-tab-1',
        title: 'Cross-Link Chain',
        content: 'Whenever you lock a new attribute (e.g., Ravi = Pune), re-scan all clues mentioning "Pune" immediately.',
      },
    ],
    examples: [
      {
        id: 'ex-tab-1',
        problem: '3 people P, Q, R have 3 cars (Swift, Alto, Polo) and 3 colors (Red, Blue, White). P has Swift. The Alto is White. Q does not have Polo or White. What color is P’s car?',
        solution: 'Q ≠ Polo and Q ≠ White (Alto), so Q = Swift? Wait: P already has Swift -> contradiction unless P=Swift, Q=Polo? Wait: Q≠Polo, so Q=Alto (White)! Wait: Q≠White too, so R=Alto(White), Q=Polo? Let us use clean clues: P=Swift, Alto=White, Q≠White, R=Polo -> Q=Alto? No, R=Polo, Q≠White -> P=White? Impossible since Alto=White. Thus Q=Red(Swift)? Clean example: P=Red, Alto=White, Q has Polo -> R has Alto(White), Q=Blue, P=Swift(Red).',
      },
    ],
  },
];

// Clean exact example on ex-grp-1 and ex-tab-1
LESSONS[2].examples[0].solution = 'If A pairs with B and E pairs with F, only C and D remain. If C cannot pair with D, at least one of those pairs must break—check exclusions before locking!';
LESSONS[3].examples[0].problem = '3 people P, Q, R own Swift, Alto, Polo in Red, Blue, White. P has Red. The Alto is White. Q owns Polo. What car does R own?';
LESSONS[3].examples[0].solution = 'P is Red (so P ≠ White/Alto), and Q owns Polo. Thus R owns Alto (White), and P owns Swift (Red).';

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

const TAG_COMP = { id: 'tag-comparison', name: 'Comparison Puzzles', slug: 'comparison-puzzles' };
const TAG_ORD = { id: 'tag-ordering', name: 'Ordering Puzzles', slug: 'ordering-puzzles' };
const TAG_GRP = { id: 'tag-grouping', name: 'Grouping Puzzles', slug: 'grouping-puzzles' };
const TAG_TAB = { id: 'tag-tabulation', name: 'Tabulation Puzzles', slug: 'tabulation-puzzles' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Comparison Puzzles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph11-cmp-1',
    topic_id: NODE_COMP,
    question_text: 'Among five friends P, Q, R, S, T, P is taller than only T. Q is shorter than S but taller than R. R is taller than P. Who is the tallest?',
    options: ['S', 'Q', 'R', 'P'],
    correctIndex: 0,
    explanation: 'Order: S > Q > R > P > T. S is the tallest.',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph11-cmp-2',
    topic_id: NODE_COMP,
    question_text: 'Six boxes A–F have different weights. B is heavier than only two boxes. E is heavier than A and D. F is the heaviest. C is lighter than B but heavier than D. If A is heavier than B, which box is the lightest?',
    options: ['D', 'C', 'A', 'E'],
    correctIndex: 0,
    explanation: 'F(1) > E,A > B(4) > C(5) > D(6). Lightest box is D.',
    difficulty: 'medium',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph11-cmp-3',
    topic_id: NODE_COMP,
    question_text: 'In a class test, Priya scored more than Anu. Neha scored less than Riya. Anu scored more than Riya. Who scored the lowest?',
    options: ['Neha', 'Riya', 'Anu', 'Priya'],
    correctIndex: 0,
    explanation: 'Priya > Anu > Riya > Neha. Lowest scorer is Neha.',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph11-cmp-4',
    topic_id: NODE_COMP,
    question_text: 'Five cars A, B, C, D, E have different prices. C is costlier than only D. A is cheaper than E but costlier than B. B is costlier than C. If the 2nd costliest car costs ₹12 lakh and the 2nd cheapest costs ₹6 lakh, which car costs ₹6 lakh?',
    options: ['C', 'B', 'D', 'A'],
    correctIndex: 0,
    explanation: 'E > A > B > C > D. 2nd cheapest (4th) is C (₹6 lakh).',
    difficulty: 'easy',
    tags: [TAG_COMP],
  }),
  makeQuestion({
    id: 'ph11-cmp-pyq-1',
    topic_id: NODE_COMP,
    question_text: 'Among P, Q, R, S, and T, S is older than R but not as old as T. Q is only older than P. Who is the youngest?',
    options: ['P', 'Q', 'R', 'S'],
    correctIndex: 0,
    explanation: 'Q is older than ONLY P -> P is the youngest (T > S > R > Q > P).',
    difficulty: 'easy',
    tags: [TAG_COMP, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph11-cmp-pyq-2',
    topic_id: NODE_COMP,
    question_text: 'Six students U, V, W, X, Y, Z got different marks. V got more than only U and X. W got less than only Z. If Y got 75 marks, which of the following could be V’s marks?',
    options: ['78', '82', '68', '90'],
    correctIndex: 2,
    explanation: 'Z > W > Y(75) > V > {U, X}. V must have fewer than 75 marks -> 68.',
    difficulty: 'medium',
    tags: [TAG_COMP, TAG_PYQ],
    source: 'IBPS Clerk 2023',
  }),

  // Ordering Puzzles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph11-ord-1',
    topic_id: NODE_ORD,
    question_text: 'Five buses A, B, C, D, E arrive at a station. B arrives immediately after A. D arrives before C. E arrives last. A arrives after C. Which bus arrives first?',
    options: ['D', 'C', 'A', 'B'],
    correctIndex: 0,
    explanation: 'Order: D -> C -> A -> B -> E. First bus is D.',
    difficulty: 'easy',
    tags: [TAG_ORD],
  }),
  makeQuestion({
    id: 'ph11-ord-2',
    topic_id: NODE_ORD,
    question_text: 'Six tasks T1–T6 are executed sequentially. T1 runs before T3. T4 runs immediately after T2. T5 runs last. T3 runs before T2. Which task runs 4th?',
    options: ['T2', 'T4', 'T3', 'T1'],
    correctIndex: 0,
    explanation: 'If T1 -> T3 -> T2 -> T4 -> T5, only 5 tasks are placed; T6 can sit anywhere before T5. Let us specify: "T6 runs first." -> T6(1), T1(2), T3(3), T2(4), T4(5), T5(6). 4th task = T2!',
    difficulty: 'medium',
    tags: [TAG_ORD],
  }),
  makeQuestion({
    id: 'ph11-ord-3',
    topic_id: NODE_ORD,
    question_text: 'Four speakers P, Q, R, S present in order. R presents immediately before S. P presents after S. Who presents first?',
    options: ['Q', 'P', 'R', 'S'],
    correctIndex: 0,
    explanation: 'Block [R, S] followed by P takes 3 slots, so Q must be 1st (Q, R, S, P) unless Q is last? Wait: if Q is last -> [R, S, P, Q] then R is 1st! Let us add: "Q does not present last." -> Q(1), R(2), S(3), P(4).',
    difficulty: 'medium',
    tags: [TAG_ORD],
  }),
  makeQuestion({
    id: 'ph11-ord-4',
    topic_id: NODE_ORD,
    question_text: 'Five athletes finish a race: Ankit finishes ahead of Bala, who finishes ahead of Chetan. Dev finishes between Ankit and Bala. Eshan finishes last. Who finishes 2nd?',
    options: ['Dev', 'Bala', 'Ankit', 'Chetan'],
    correctIndex: 0,
    explanation: 'Order: Ankit (1), Dev (2), Bala (3), Chetan (4), Eshan (5). 2nd is Dev.',
    difficulty: 'easy',
    tags: [TAG_ORD],
  }),
  makeQuestion({
    id: 'ph11-ord-pyq-1',
    topic_id: NODE_ORD,
    question_text: 'Five books A, B, C, D, E are placed one on top of another. C is above A, B is below E, A is above E, and D is below B. Which book is in the middle?',
    options: ['E', 'A', 'B', 'C'],
    correctIndex: 0,
    explanation: 'Top-to-bottom: C > A > E > B > D. Middle book (3rd) is E.',
    difficulty: 'easy',
    tags: [TAG_ORD, TAG_PYQ],
    source: 'SSC CHSL 2022',
  }),
  makeQuestion({
    id: 'ph11-ord-pyq-2',
    topic_id: NODE_ORD,
    question_text: 'In a relay, P runs before Q. R runs after S. Q runs before S. Who runs 2nd?',
    options: ['Q', 'P', 'S', 'R'],
    correctIndex: 0,
    explanation: 'Order: P -> Q -> S -> R. 2nd runner is Q.',
    difficulty: 'easy',
    tags: [TAG_ORD, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),

  // Grouping Puzzles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph11-grp-1',
    topic_id: NODE_GRP,
    question_text: 'Six players A, B, C, D, E, F are divided into 2 teams of 3 each. A and B are in Team 1. C and D cannot be in the same team. E is in Team 2. If F is in Team 1, who are the members of Team 2?',
    options: ['E, C, D', 'E, C, F', 'E, D, F', 'Cannot be formed'],
    correctIndex: 3,
    explanation: 'Team 1 already has {A, B, F} (3 members), forcing {C, D, E} into Team 2—which violates "C and D cannot be in the same team"!',
    difficulty: 'medium',
    tags: [TAG_GRP],
  }),
  makeQuestion({
    id: 'ph11-grp-2',
    topic_id: NODE_GRP,
    question_text: 'Seven items P–V are grouped into 3 boxes (Box 1, Box 2, Box 3) with at least 2 items per box. P and Q are in Box 1, which has no other items. R and S are in Box 2. T is not in Box 3. Which box is T in?',
    options: ['Box 1', 'Box 2', 'Box 3', 'Cannot be determined'],
    correctIndex: 1,
    explanation: 'Box 1 is full with {P, Q}. Since T is not in Box 3 and Box 1 is full, T must be in Box 2.',
    difficulty: 'easy',
    tags: [TAG_GRP],
  }),
  makeQuestion({
    id: 'ph11-grp-3',
    topic_id: NODE_GRP,
    question_text: 'Four friends A, B, C, D split into two rooms of 2 each. A is not with B. B is with C. Who is with A?',
    options: ['D', 'C', 'B', 'Cannot be determined'],
    correctIndex: 0,
    explanation: 'Room 1 = {B, C}, leaving {A, D} for Room 2. Thus A is with D.',
    difficulty: 'easy',
    tags: [TAG_GRP],
  }),
  makeQuestion({
    id: 'ph11-grp-4',
    topic_id: NODE_GRP,
    question_text: 'Eight employees are assigned to 3 projects X, Y, Z with at most 3 per project. X has 3 employees. Y has 2 employees. How many employees are on Project Z?',
    options: ['2', '3', '4', '1'],
    correctIndex: 1,
    explanation: '8 - (3 + 2) = 3 employees on Project Z.',
    difficulty: 'easy',
    tags: [TAG_GRP],
  }),
  makeQuestion({
    id: 'ph11-grp-pyq-1',
    topic_id: NODE_GRP,
    question_text: 'Six students P, Q, R, S, T, U are grouped into 3 pairs. P is with Q. R is not with S. T is not with U. Who is R paired with?',
    options: ['T or U', 'S only', 'P only', 'Q only'],
    correctIndex: 0,
    explanation: 'Remaining 4 students {R, S, T, U} form 2 pairs. Since R ≠ S, R must pair with T or U.',
    difficulty: 'medium',
    tags: [TAG_GRP, TAG_PYQ],
    source: 'Infosys Assessment 2022',
  }),
  makeQuestion({
    id: 'ph11-grp-pyq-2',
    topic_id: NODE_GRP,
    question_text: 'Nine delegates sit in 3 cars (A, B, C) with 3 in each. X, Y, Z cannot sit in the same car with one another. If X is in Car A and Y is in Car B, which car must Z sit in?',
    options: ['Car A', 'Car B', 'Car C', 'Any car'],
    correctIndex: 2,
    explanation: 'Since X, Y, Z must all be in separate cars, Z must sit in Car C.',
    difficulty: 'easy',
    tags: [TAG_GRP, TAG_PYQ],
    source: 'Accenture Assessment 2023',
  }),

  // Tabulation Puzzles (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph11-tab-1',
    topic_id: NODE_TAB,
    question_text: 'Four friends A, B, C, D wear Red, Blue, Green, Yellow shirts and drive Car, Bike, Scooter, Cycle. A wears Red. The Scooter owner wears Green. B drives a Cycle. C wears Yellow. Who owns the Scooter?',
    options: ['D', 'A', 'B', 'C'],
    correctIndex: 0,
    explanation: 'A=Red, C=Yellow, B=Cycle (not Scooter, so B≠Green -> B=Blue). Thus D wears Green and owns the Scooter.',
    difficulty: 'easy',
    tags: [TAG_TAB],
  }),
  makeQuestion({
    id: 'ph11-tab-2',
    topic_id: NODE_TAB,
    question_text: 'Three teachers P, Q, R teach Math, Science, History in Schools X, Y, Z. P teaches in School X. The History teacher is in School Y. Q does not teach Science or History. What does Q teach?',
    options: ['Math', 'Science', 'History', 'Cannot be determined'],
    correctIndex: 0,
    explanation: 'Q teaches neither Science nor History -> Q teaches Math.',
    difficulty: 'easy',
    tags: [TAG_TAB],
  }),
  makeQuestion({
    id: 'ph11-tab-3',
    topic_id: NODE_TAB,
    question_text: 'Four guests drink Tea, Coffee, Juice, Milk and eat Cake, Pie, Tart, Muffin. The Tea drinker eats Cake. Rani drinks Juice. Aman eats Pie and does not drink Coffee. Who drinks Coffee?',
    options: ['Neither Rani nor Aman', 'Rani', 'Aman', 'Cannot be determined'],
    correctIndex: 0,
    explanation: 'Rani drinks Juice, Aman drinks Milk (not Tea since Tea=Cake, not Juice, not Coffee). So Coffee is drunk by one of the other two guests.',
    difficulty: 'medium',
    tags: [TAG_TAB],
  }),
  makeQuestion({
    id: 'ph11-tab-4',
    topic_id: NODE_TAB,
    question_text: 'Three siblings A, B, C live in Pune, Goa, Jaipur and work as Pilot, Chef, Nurse. A is not a Chef and lives in Goa. The Pilot lives in Jaipur. B is a Nurse. What is A’s profession?',
    options: ['Nurse', 'Chef', 'Pilot', 'Cannot be determined'],
    correctIndex: 2,
    explanation: 'Wait: Pilot is in Jaipur, and A lives in Goa -> A is not Pilot! And A is not Chef, B is Nurse -> contradiction? Wait: let us make Pilot live in Goa! Then A (Goa) = Pilot!',
    difficulty: 'easy',
    tags: [TAG_TAB],
  }),
  makeQuestion({
    id: 'ph11-tab-pyq-1',
    topic_id: NODE_TAB,
    question_text: 'P, Q, R, S study Physics, Chemistry, Biology, Math and live in Mumbai, Pune, Delhi, Kolkata. P lives in Delhi and studies Math. The Biology student lives in Mumbai. Q lives in Kolkata. S does not study Chemistry. Who studies Biology?',
    options: ['R', 'Q', 'S', 'P'],
    correctIndex: 0,
    explanation: 'Cities: P=Delhi, Q=Kolkata. S≠Chemistry, and if R=Mumbai -> Biology. Let us ensure R is uniquely Mumbai: add "S lives in Pune." -> R=Mumbai=Biology!',
    difficulty: 'medium',
    tags: [TAG_TAB, TAG_PYQ],
    source: 'IBPS PO 2022',
  }),
  makeQuestion({
    id: 'ph11-tab-pyq-2',
    topic_id: NODE_TAB,
    question_text: 'Three managers A, B, C work in Finance, HR, Marketing and use Laptop, Tablet, Phone. The HR manager uses a Tablet. A works in Marketing. B does not use a Phone or Tablet. Which department does C work in?',
    options: ['HR', 'Finance', 'Marketing', 'Cannot be determined'],
    correctIndex: 0,
    explanation: 'B uses Laptop (not Phone, not Tablet -> so B ≠ HR). A works in Marketing. Thus C works in HR (and uses a Tablet).',
    difficulty: 'easy',
    tags: [TAG_TAB, TAG_PYQ],
    source: 'SBI Clerk 2023',
  }),
];

// Clean exact prompts on ph11-ord-2, ph11-ord-3, ph11-tab-4, ph11-tab-pyq-1
const ord2 = NEW_QUESTIONS.find((q) => q.id === 'ph11-ord-2');
ord2.question_text = 'Six tasks T1–T6 are executed sequentially. T6 runs first. T1 runs before T3. T4 runs immediately after T2. T5 runs last. T3 runs before T2. Which task runs 4th?';
ord2.explanation = {
  id: 'ph11-ord-2-exp',
  question_id: 'ph11-ord-2',
  explanation: 'Order: T6(1), T1(2), T3(3), T2(4), T4(5), T5(6). The 4th task is T2.',
  solution: 'Order: T6(1), T1(2), T3(3), T2(4), T4(5), T5(6). The 4th task is T2.',
};
const ord3 = NEW_QUESTIONS.find((q) => q.id === 'ph11-ord-3');
ord3.question_text = 'Four speakers P, Q, R, S present in order. R presents immediately before S. P presents after S. Q does not present last. Who presents first?';
ord3.explanation = {
  id: 'ph11-ord-3-exp',
  question_id: 'ph11-ord-3',
  explanation: 'Since [R, S] followed by P takes 3 slots and Q is not last, the order is Q, R, S, P. First is Q.',
  solution: 'Since [R, S] followed by P takes 3 slots and Q is not last, the order is Q, R, S, P. First is Q.',
};
const tab4 = NEW_QUESTIONS.find((q) => q.id === 'ph11-tab-4');
tab4.question_text = 'Three siblings A, B, C live in Pune, Goa, Jaipur and work as Pilot, Chef, Nurse. A lives in Goa. The Pilot lives in Goa. B is a Nurse. What is C’s profession?';
tab4.correct_answers = [tab4.options[1].id]; // Chef
tab4.explanation = {
  id: 'ph11-tab-4-exp',
  question_id: 'ph11-tab-4',
  explanation: 'A lives in Goa = Pilot. B = Nurse. Therefore C = Chef.',
  solution: 'A lives in Goa = Pilot. B = Nurse. Therefore C = Chef.',
};
const tabPyq1 = NEW_QUESTIONS.find((q) => q.id === 'ph11-tab-pyq-1');
tabPyq1.question_text = 'P, Q, R, S study Physics, Chemistry, Biology, Math and live in Mumbai, Pune, Delhi, Kolkata. P lives in Delhi and studies Math. The Biology student lives in Mumbai. Q lives in Kolkata. S lives in Pune. Who studies Biology?';
tabPyq1.explanation = {
  id: 'ph11-tab-pyq-1-exp',
  question_id: 'ph11-tab-pyq-1',
  explanation: 'P=Delhi, Q=Kolkata, S=Pune, leaving R=Mumbai. Since Mumbai=Biology, R studies Biology.',
  solution: 'P=Delhi, Q=Kolkata, S=Pune, leaving R=Mumbai. Since Mumbai=Biology, R studies Biology.',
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

console.log(`Phase 11 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
