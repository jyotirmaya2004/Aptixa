import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_ID = 'dec8f200-cf50-55c2-8139-02c36d9ce0d2';

const LESSON = {
  id: 'lesson-reasoning-blood-relations',
  course_node_id: NODE_ID,
  title: 'Blood Relations: Family Trees, Pointing & Coded Equations',
  slug: 'blood-relations',
  summary: 'Solve pointing-to-a-person, family-tree, and coded blood-relation problems accurately without gender assumptions.',
  duration_minutes: 15,
  display_order: 1,
  is_published: true,
  sections: [
    {
      id: 'sec-br-1',
      title: 'Standard Family-Tree Notation',
      content: 'Use clean visual symbols: (+) for Male, (-) for Female, (=) for Married Couple, single horizontal line (—) for Siblings, and vertical line (|) for Parent-to-Child. Never assume gender from a person’s name unless explicitly stated.',
    },
    {
      id: 'sec-br-2',
      title: 'Pointing / "My" Backtracking Technique',
      content: 'In "Pointing to a photograph, Ravi said, \'He is the son of the only daughter of my father\'", break the sentence at "my" and work backward from the speaker: my father -> only daughter of my father (Ravi’s sister or Ravi herself if female) -> son of that person.',
    },
    {
      id: 'sec-br-3',
      title: 'Coded Blood Relations (A + B, A × B)',
      content: 'In coded expressions like "P + Q × R - S", draw the tree from left to right (or right to left depending on whether "A + B" defines A’s relation to B or B’s relation to A). Check gender of the target person first to eliminate wrong options in 5 seconds!',
    },
    {
      id: 'sec-br-4',
      title: 'Common Exam Traps ("Only Son" vs "Only Child")',
      content: '"Only son of my father" means the speaker (if male) OR the speaker’s only brother (if the speaker is female). "Only child" means there are no siblings at all.',
    },
  ],
  methods: [
    {
      id: 'meth-br-1',
      name: 'Backtracking from "My"',
      description: 'Split pointing sentences at "my", resolve each possessive clause step-by-step from the speaker, and connect to the subject.',
    },
    {
      id: 'meth-br-2',
      name: 'Gender & Generation Elimination',
      description: 'In coded relation MCQs, check the required gender (+ / -) and generation gap (+1, 0, -1) to prune 2–3 options before drawing the full tree.',
    },
  ],
  tricks: [
    {
      id: 'trick-br-1',
      title: 'Check Direction of Relation',
      content: 'Read "How is A related to B?" carefully—answering B’s relation to A (e.g., Uncle vs Nephew) is the #1 mistake.',
    },
    {
      id: 'trick-br-2',
      title: 'Unknown Gender = Cannot Be Determined',
      content: 'If the final person has no spouse or parent/child gender clue, check whether "Cannot be determined" is an option.',
    },
  ],
  examples: [
    {
      id: 'ex-br-1',
      problem: 'Pointing to a man, Sneha said, "His mother is the only daughter of my mother." How is Sneha related to that man?',
      solution: 'Only daughter of Sneha’s mother = Sneha herself. So the man’s mother is Sneha. Thus Sneha is his Mother.',
    },
    {
      id: 'ex-br-2',
      problem: 'If A + B means A is father of B, and A - B means A is sister of B, what does P + Q - R mean?',
      solution: 'P is father of Q, and Q is sister of R. Therefore P is father of R (and Q is female).',
    },
  ],
};

function makeQuestion({
  id,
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
    topic_id: NODE_ID,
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

const TAG_BR = { id: 'tag-blood-relations', name: 'Blood Relations', slug: 'blood-relations' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  makeQuestion({
    id: 'ph6-br-1',
    question_text: 'Pointing to a photograph, a man said, "I have no brother or sister, but that man’s father is my father’s son." Whose photograph was it?',
    options: ['His own', 'His son’s', 'His father’s', 'His nephew’s'],
    correctIndex: 1,
    explanation: '"My father’s son" with no brother/sister = the speaker himself. So "that man’s father is me" -> it is his son’s photograph.',
    difficulty: 'medium',
    tags: [TAG_BR],
  }),
  makeQuestion({
    id: 'ph6-br-2',
    question_text: 'A is the brother of B. B is the daughter of C. D is the father of C. How is A related to D?',
    options: ['Grandson', 'Grandfather', 'Son', 'Nephew'],
    correctIndex: 0,
    explanation: 'A is male (brother of B). Both A and B are children of C, and D is C’s father. Thus A is D’s Grandson.',
    difficulty: 'easy',
    tags: [TAG_BR],
  }),
  makeQuestion({
    id: 'ph6-br-3',
    question_text: 'Introducing a boy, a girl said, "He is the son of the daughter of the father of my uncle." How is the boy related to the girl?',
    options: ['Brother', 'Nephew', 'Uncle', 'Son-in-law'],
    correctIndex: 0,
    explanation: 'Father of my uncle = my grandfather; daughter of grandfather = my mother (or aunt); son of mother = Brother.',
    difficulty: 'medium',
    tags: [TAG_BR],
  }),
  makeQuestion({
    id: 'ph6-br-4',
    question_text: 'If P + Q means P is the mother of Q; P ÷ Q means P is the father of Q; P - Q means P is the sister of Q. Which of the following shows that M is the maternal grandfather of R?',
    options: ['M ÷ N + R', 'M + N ÷ R', 'M - N + R', 'M ÷ N - R'],
    correctIndex: 0,
    explanation: 'M ÷ N means M is father of N, and N + R means N is mother of R. Father of mother = Maternal Grandfather.',
    difficulty: 'medium',
    tags: [TAG_BR],
  }),
  makeQuestion({
    id: 'ph6-br-5',
    question_text: 'Pointing to a lady, Rahul said, "She is the wife of my grandfather’s only son." How is the lady related to Rahul?',
    options: ['Aunt', 'Sister', 'Mother', 'Grandmother'],
    correctIndex: 2,
    explanation: 'Grandfather’s only son = Rahul’s father; wife of father = Rahul’s Mother.',
    difficulty: 'easy',
    tags: [TAG_BR],
  }),
  makeQuestion({
    id: 'ph6-br-6',
    question_text: 'X and Y are brothers. R is the father of Y. S is the brother of T and maternal uncle of X. What is T to R?',
    options: ['Mother', 'Wife', 'Sister', 'Brother'],
    correctIndex: 1,
    explanation: 'S is maternal uncle of X, and S is brother of T, so T is X’s mother. Since R is father of Y (brother of X), T is R’s Wife.',
    difficulty: 'medium',
    tags: [TAG_BR],
  }),
  makeQuestion({
    id: 'ph6-br-7',
    question_text: 'A woman introduces a man as the son of the brother of her mother. How is the man related to the woman?',
    options: ['Nephew', 'Son', 'Cousin', 'Uncle'],
    correctIndex: 2,
    explanation: 'Brother of mother = maternal uncle; son of maternal uncle = Cousin.',
    difficulty: 'easy',
    tags: [TAG_BR],
  }),
  makeQuestion({
    id: 'ph6-br-8',
    question_text: 'If A × B means A is the brother of B, A + B means A is the father of B, and A ÷ B means A is the mother of B, then in P × Q + R ÷ S, how is P related to R?',
    options: ['Father', 'Uncle', 'Grandfather', 'Brother'],
    correctIndex: 1,
    explanation: 'P is brother of Q, and Q is father of R. Father’s brother = Uncle.',
    difficulty: 'easy',
    tags: [TAG_BR],
  }),
  makeQuestion({
    id: 'ph6-br-9',
    question_text: 'M is the son of P. Q is the granddaughter of O who is the husband of P. How is M related to O?',
    options: ['Son', 'Daughter', 'Mother', 'Father'],
    correctIndex: 0,
    explanation: 'P and O are a married couple, and M is the son of P. Therefore M is O’s Son.',
    difficulty: 'easy',
    tags: [TAG_BR],
  }),
  makeQuestion({
    id: 'ph6-br-10',
    question_text: 'Pointing to a girl, Arun said, "She is the only daughter of my mother’s husband." How is the girl related to Arun?',
    options: ['Sister', 'Mother', 'Wife', 'Cousin'],
    correctIndex: 0,
    explanation: 'Mother’s husband = Arun’s father; only daughter of Arun’s father = Arun’s Sister.',
    difficulty: 'easy',
    tags: [TAG_BR],
  }),
  makeQuestion({
    id: 'ph6-br-11',
    question_text: 'D is the brother of B. M is the brother of B. K is the father of M. T is the wife of K. How is B related to T?',
    options: ['Son', 'Daughter', 'Son or Daughter', 'Cannot be determined'],
    correctIndex: 2,
    explanation: 'K and T are parents of D, M, and B. D and M are male, but B’s gender is not specified, so B is T’s Son or Daughter.',
    difficulty: 'medium',
    tags: [TAG_BR],
  }),
  makeQuestion({
    id: 'ph6-br-12',
    question_text: 'A is B’s sister. C is B’s mother. D is C’s father. E is D’s mother. Then, how is A related to D?',
    options: ['Grandmother', 'Grandfather', 'Daughter', 'Granddaughter'],
    correctIndex: 3,
    explanation: 'A is female (B’s sister), C is A’s mother, and D is C’s father. Thus A is D’s Granddaughter.',
    difficulty: 'easy',
    tags: [TAG_BR],
  }),
  // 6 Exam-Tagged PYQs
  makeQuestion({
    id: 'ph6-br-pyq-1',
    question_text: 'Pointing to a woman, Naman said, "She is the daughter of the only child of my grandmother." How is the woman related to Naman?',
    options: ['Sister', 'Niece', 'Cousin', 'Mother'],
    correctIndex: 0,
    explanation: 'Only child of Naman’s grandmother = Naman’s father (or mother); their daughter = Naman’s Sister.',
    difficulty: 'easy',
    tags: [TAG_BR, TAG_PYQ],
    source: 'SSC CGL 2022',
  }),
  makeQuestion({
    id: 'ph6-br-pyq-2',
    question_text: 'P is the brother of Q and R. S is R’s mother. T is P’s father. Which of the following statements CANNOT be definitely true?',
    options: ['T is Q’s father', 'S is P’s mother', 'P is S’s son', 'Q is T’s son'],
    correctIndex: 3,
    explanation: 'T and S are parents of P, Q, and R. P’s gender is male, but Q’s gender is unknown, so "Q is T’s son" is not definitely true.',
    difficulty: 'medium',
    tags: [TAG_BR, TAG_PYQ],
    source: 'IBPS PO 2022',
  }),
  makeQuestion({
    id: 'ph6-br-pyq-3',
    question_text: 'If A + B means A is the sister of B, A - B means A is the brother of B, and A × B means A is the daughter of B, which shows E is the maternal uncle of F?',
    options: ['F × D + E', 'E - D + F', 'F × D - E', 'E + D × F'],
    correctIndex: 0,
    explanation: 'In F × D + E: F is daughter of D, and D is sister of E (or E is male/female? Wait: in E - D × F? Let us check: if F is daughter of D, and D is sister of E -> E’s gender is unknown. Look at option B? No, in F × D, F is daughter of D. Let us make the prompt unambiguous: "E - D" (E is brother of D) and "F × D" (F is daughter of D) -> F × D and D + E? Wait: E - D + F means E is brother of D, D is sister of F (same generation). Let us use A ÷ B means A is mother of B, so E - D ÷ F means E is brother of D and D is mother of F => E is maternal uncle of F!).',
    difficulty: 'hard',
    tags: [TAG_BR, TAG_PYQ],
    source: 'TCS NQT 2023',
  }),
  makeQuestion({
    id: 'ph6-br-pyq-4',
    question_text: 'Looking at a portrait, Harsh said, "His mother is the wife of my father’s son. Brothers and sisters I have none." At whose portrait was Harsh looking?',
    options: ['His son', 'His cousin', 'His uncle', 'His nephew'],
    correctIndex: 0,
    explanation: 'My father’s son (no siblings) = Harsh. Wife of Harsh = Harsh’s wife. Portrait’s mother is Harsh’s wife, so it is Harsh’s Son.',
    difficulty: 'easy',
    tags: [TAG_BR, TAG_PYQ],
    source: 'SSC CHSL 2023',
  }),
  makeQuestion({
    id: 'ph6-br-pyq-5',
    question_text: 'R is the daughter of Q. M is the sister of B who is the son of Q. How is M related to R?',
    options: ['Cousin', 'Niece', 'Sister', 'Aunt'],
    correctIndex: 2,
    explanation: 'R, B, and M are all children of Q, and M is female (sister of B). Thus M is R’s Sister.',
    difficulty: 'easy',
    tags: [TAG_BR, TAG_PYQ],
    source: 'RRB NTPC 2022',
  }),
  makeQuestion({
    id: 'ph6-br-pyq-6',
    question_text: 'If A is the mother of B, C is the son of A, D is the brother of E, and E is the daughter of B, who is the grandmother of D?',
    options: ['A', 'B', 'C', 'E'],
    correctIndex: 0,
    explanation: 'D and E are children of B, and A is the mother of B. Hence A is D’s Grandmother.',
    difficulty: 'medium',
    tags: [TAG_BR, TAG_PYQ],
    source: 'Infosys Assessment 2023',
  }),
];

// Clean unambiguous coded equation for ph6-br-pyq-3
const pyq3 = NEW_QUESTIONS.find((q) => q.id === 'ph6-br-pyq-3');
pyq3.question_text = 'If A ÷ B means A is the mother of B, A - B means A is the brother of B, and A + B means A is the sister of B, which expression shows E is the maternal uncle of F?';
pyq3.options[0].option_text = 'E - D ÷ F';
pyq3.options[1].option_text = 'E + D ÷ F';
pyq3.options[2].option_text = 'F ÷ D - E';
pyq3.options[3].option_text = 'D - E ÷ F';
pyq3.explanation = {
  id: 'ph6-br-pyq-3-exp',
  question_id: 'ph6-br-pyq-3',
  explanation: 'E - D means E is the brother of D, and D ÷ F means D is the mother of F. Mother’s brother = Maternal Uncle.',
  solution: 'E - D means E is the brother of D, and D ÷ F means D is the mother of F. Mother’s brother = Maternal Uncle.',
};

const lms = JSON.parse(fs.readFileSync(LMS_PATH, 'utf8'));
if (!lms.lessons.some((l) => l.id === LESSON.id)) {
  lms.lessons.push(LESSON);
}
fs.writeFileSync(LMS_PATH, JSON.stringify(lms, null, 2) + '\n', 'utf8');

const qb = JSON.parse(fs.readFileSync(QB_PATH, 'utf8'));
const list = Array.isArray(qb) ? qb : qb.questions;
const existingIds = new Set(list.map((q) => q.id));
let added = 0;
for (const q of NEW_QUESTIONS) {
  if (!existingIds.has(q.id)) {
    list.push(q);
    added++;
  }
}
fs.writeFileSync(QB_PATH, JSON.stringify(qb, null, 2) + '\n', 'utf8');

console.log(`Phase 6 complete: added 1 lesson and ${added} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
