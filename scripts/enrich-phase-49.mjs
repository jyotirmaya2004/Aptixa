import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_PROP = 'd8c151fb-dc7a-5a5d-b5ef-fb7ae62778b0';
const NODE_COND = '34126c64-243b-5f71-9aa5-539489dd0009';
const NODE_SYL = '3262e95b-abf9-5a56-ad66-cdd4b1a6f0a4';

const LESSONS = [
  {
    id: 'lesson-reason-propositional-logic',
    course_node_id: NODE_PROP,
    title: 'Propositional Logic & Truth Tables: Connectives & De Morgan Laws',
    slug: 'propositional-logic',
    summary: 'Evaluate AND, OR, NOT truth tables, identify tautologies/contradictions, and simplify negations using De Morgan Laws.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-prop-1',
        title: 'Core Connectives & Truth Table Size',
        content: 'Conjunction (p ∧ q) is True ONLY when both are True. Disjunction (p ∨ q) is False ONLY when both are False. A truth table with n variables has exactly 2^n rows.',
      },
      {
        id: 'sec-prop-2',
        title: 'De Morgan Laws & Tautologies',
        content: '¬(p ∧ q) ≡ ¬p ∨ ¬q, and ¬(p ∨ q) ≡ ¬p ∧ ¬q. A Tautology is ALWAYS True (e.g., p ∨ ¬p); a Contradiction is ALWAYS False (e.g., p ∧ ¬p).',
      },
    ],
    methods: [
      {
        id: 'meth-prop-1',
        name: 'Negation Distribution Flip',
        description: 'When pushing ¬ inside parentheses, negate every variable AND flip ∧ to ∨ (or ∨ to ∧). Double negation ¬(¬p) cancels to p.',
      },
    ],
    tricks: [
      {
        id: 'trick-prop-1',
        title: 'Single-False Check for OR',
        content: 'If p ∨ q is False, BOTH p and q are locked to False immediately — no branching needed!',
      },
    ],
    examples: [
      {
        id: 'ex-prop-1',
        problem: 'Simplify ¬(¬p ∨ q).',
        solution: 'Apply De Morgan: ¬(¬p) ∧ ¬q = p ∧ ¬q.',
      },
    ],
  },
  {
    id: 'lesson-reason-conditional-inference',
    course_node_id: NODE_COND,
    title: 'Conditional & Biconditional Inference: Contrapositive & Modus Tollens',
    slug: 'conditional-and-biconditional-rules',
    summary: 'Distinguish p → q from its converse/inverse/contrapositive, translate "only if", and apply Modus Ponens & Modus Tollens.',
    duration_minutes: 14,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-condr-1',
        title: 'Conditional (p → q) & Its Contrapositive',
        content: 'p → q is False ONLY when p is True and q is False! Logically: p → q ≡ ¬p ∨ q ≡ (¬q → ¬p) [Contrapositive]. Warning: Converse (q → p) and Inverse (¬p → ¬q) are NOT equivalent to p → q!',
      },
      {
        id: 'sec-condr-2',
        title: 'Biconditional (p ↔ q) & "Only If"',
        content: '"p ONLY IF q" means p → q (NOT q → p!). Biconditional p ↔ q ("p if and only if q") is True whenever p and q share the SAME truth value.',
      },
    ],
    methods: [
      {
        id: 'meth-condr-1',
        name: 'Modus Ponens & Modus Tollens',
        description: 'Given p → q: if p is True => q is True (Modus Ponens). If q is False => p is False (Modus Tollens).',
      },
    ],
    tricks: [
      {
        id: 'trick-condr-1',
        title: 'Only-If Arrow Rule',
        content: 'Read "A only if B" as "A -> B" directly (B is necessary for A).',
      },
    ],
    examples: [
      {
        id: 'ex-condr-1',
        problem: 'Contrapositive of "If it rains (p), match is cancelled (q)"?',
        solution: '¬q → ¬p: "If the match is not cancelled, then it does not rain."',
      },
    ],
  },
  {
    id: 'lesson-reason-formal-syllogisms',
    course_node_id: NODE_SYL,
    title: 'Formal Syllogisms & Quantifiers: Universal/Existential Negation',
    slug: 'formal-syllogistic-deduction',
    summary: 'Negate ∀ and ∃ statements accurately, spot undistributed-middle fallacies, and test syllogisms via minimal Venn diagrams.',
    duration_minutes: 13,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-syl-1',
        title: 'Quantifier Negation Rules',
        content: '¬(All A are B) ≡ "Some A are NOT B" (NOT "No A are B"!). ¬(Some A are B) ≡ "No A are B".',
      },
      {
        id: 'sec-syl-2',
        title: 'Valid Conversion & Undistributed Middle',
        content: '"Some A are B" converts validly to "Some B are A". "No A is B" converts to "No B is A". From "All A are B" and "Some B are C", NO definite link between A and C follows!',
      },
    ],
    methods: [
      {
        id: 'meth-syl-1',
        name: 'Minimum-Overlap Venn Check',
        description: 'A conclusion "necessarily follows" ONLY if it holds in EVERY valid Venn diagram, including the diagram with minimum overlap.',
      },
    ],
    tricks: [
      {
        id: 'trick-syl-1',
        title: 'Some + No = Some Not',
        content: '"Some A are B" + "No B is C" ALWAYS yields "Some A are NOT C"!',
      },
    ],
    examples: [
      {
        id: 'ex-syl-1',
        problem: 'Negate: "All engineers are logical."',
        solution: '"At least one engineer is not logical."',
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

const TAG_PROP = { id: 'tag-propositional-logic', name: 'Propositional Logic & Truth Tables', slug: 'propositional-logic' };
const TAG_COND = { id: 'tag-conditional-inference', name: 'Conditional & Biconditional Inference', slug: 'conditional-and-biconditional-rules' };
const TAG_SYL = { id: 'tag-formal-syllogisms', name: 'Formal Syllogisms & Quantifiers', slug: 'formal-syllogistic-deduction' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Propositional Logic (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph49-prop-1',
    topic_id: NODE_PROP,
    question_text: 'If p is TRUE and q is FALSE, what is the truth value of (p ∧ ¬q) ∨ (¬p ∧ q)?',
    options: ['True', 'False', 'Undetermined', 'Both True and False'],
    correctIndex: 0,
    explanation: '(T ∧ T) ∨ (F ∧ F) = T ∨ F = True.',
    difficulty: 'easy',
    tags: [TAG_PROP],
  }),
  makeQuestion({
    id: 'ph49-prop-2',
    topic_id: NODE_PROP,
    question_text: 'Which of the following compound propositions is a TAUTOLOGY (always True)?',
    options: ['p ∧ ¬p', 'p ∨ ¬p', 'p → ¬p', '¬(p ∨ ¬p)'],
    correctIndex: 1,
    explanation: 'By the Law of Excluded Middle, p ∨ ¬p is True regardless of whether p is True or False.',
    difficulty: 'easy',
    tags: [TAG_PROP],
  }),
  makeQuestion({
    id: 'ph49-prop-3',
    topic_id: NODE_PROP,
    question_text: 'By De Morgan\'s Law, the negation ¬(p ∧ q) is logically equivalent to:',
    options: ['¬p ∧ ¬q', '¬p ∨ ¬q', 'p ∨ ¬q', '¬p → q'],
    correctIndex: 1,
    explanation: 'De Morgan\'s Law states ¬(p ∧ q) ≡ ¬p ∨ ¬q.',
    difficulty: 'easy',
    tags: [TAG_PROP],
  }),
  makeQuestion({
    id: 'ph49-prop-4',
    topic_id: NODE_PROP,
    question_text: 'How many rows does a truth table for a compound proposition with 4 distinct variables (p, q, r, s) have?',
    options: ['4', '8', '16', '32'],
    correctIndex: 2,
    explanation: 'A truth table with n variables has 2^n = 2⁴ = 16 rows.',
    difficulty: 'easy',
    tags: [TAG_PROP],
  }),
  makeQuestion({
    id: 'ph49-prop-pyq-1',
    topic_id: NODE_PROP,
    question_text: 'If the disjunction (p ∨ q) is FALSE, what must be the truth values of p and q?',
    options: ['Both True', 'p True, q False', 'p False, q True', 'Both False'],
    correctIndex: 3,
    explanation: 'p ∨ q is False only when BOTH p and q are False.',
    difficulty: 'easy',
    tags: [TAG_PROP, TAG_PYQ],
    source: 'GATE / Placement Archive',
  }),
  makeQuestion({
    id: 'ph49-prop-pyq-2',
    topic_id: NODE_PROP,
    question_text: 'Which of the following is logically equivalent to ¬(¬p ∨ q)?',
    options: ['p ∧ ¬q', '¬p ∧ q', 'p ∨ ¬q', '¬p ∨ ¬q'],
    correctIndex: 0,
    explanation: '¬(¬p ∨ q) ≡ ¬(¬p) ∧ ¬q ≡ p ∧ ¬q.',
    difficulty: 'medium',
    tags: [TAG_PROP, TAG_PYQ],
    source: 'UGC NET / Placement Archive',
  }),

  // Conditional & Biconditional Inference (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph49-cond-1',
    topic_id: NODE_COND,
    question_text: 'What is the CONTRAPOSITIVE of: "If it rains, then the match is cancelled"?',
    options: [
      'If the match is cancelled, then it rains',
      'If it does not rain, then the match is not cancelled',
      'If the match is not cancelled, then it does not rain',
      'It rains and the match is cancelled',
    ],
    correctIndex: 2,
    explanation: 'The contrapositive of p → q is ¬q → ¬p: "If the match is not cancelled, then it does not rain."',
    difficulty: 'easy',
    tags: [TAG_COND],
  }),
  makeQuestion({
    id: 'ph49-cond-2',
    topic_id: NODE_COND,
    question_text: 'Under which truth assignment is the conditional statement p → q FALSE?',
    options: ['p True, q True', 'p True, q False', 'p False, q True', 'p False, q False'],
    correctIndex: 1,
    explanation: 'A conditional p → q is False ONLY when the hypothesis p is True and the conclusion q is False.',
    difficulty: 'easy',
    tags: [TAG_COND],
  }),
  makeQuestion({
    id: 'ph49-cond-3',
    topic_id: NODE_COND,
    question_text: 'Given: "If a number is divisible by 6, it is divisible by 3." Suppose n is NOT divisible by 3. What can we validly conclude?',
    options: ['n is divisible by 6', 'n is not divisible by 6', 'n is divisible by 2', 'No valid conclusion'],
    correctIndex: 1,
    explanation: 'By Modus Tollens (p → q and ¬q imply ¬p), n is not divisible by 6.',
    difficulty: 'easy',
    tags: [TAG_COND],
  }),
  makeQuestion({
    id: 'ph49-cond-4',
    topic_id: NODE_COND,
    question_text: 'When is the biconditional statement p ↔ q TRUE?',
    options: [
      'Only when both are True',
      'Only when both are False',
      'Whenever p and q have the same truth value',
      'Whenever p and q have opposite truth values',
    ],
    correctIndex: 2,
    explanation: 'p ↔ q is True whenever both p and q are True or both are False (same truth value).',
    difficulty: 'easy',
    tags: [TAG_COND],
  }),
  makeQuestion({
    id: 'ph49-cond-pyq-1',
    topic_id: NODE_COND,
    question_text: 'The statement "You get a bonus (B) ONLY IF you meet your target (T)" translates logically to:',
    options: ['T → B', 'B → T', '¬B → T', 'B ↔ T'],
    correctIndex: 1,
    explanation: '"B only if T" means T is necessary for B, i.e., if you got a bonus then you met your target (B → T).',
    difficulty: 'medium',
    tags: [TAG_COND, TAG_PYQ],
    source: 'CAT / Placement Archive',
  }),
  makeQuestion({
    id: 'ph49-cond-pyq-2',
    topic_id: NODE_COND,
    question_text: 'Which of the following is logically equivalent to the conditional p → q?',
    options: ['p ∧ ¬q', '¬p ∨ q', 'p ∨ ¬q', '¬p ∧ q'],
    correctIndex: 1,
    explanation: 'The implication identity states p → q ≡ ¬p ∨ q.',
    difficulty: 'easy',
    tags: [TAG_COND, TAG_PYQ],
    source: 'GATE / Placement Archive',
  }),

  // Formal Syllogisms & Quantifiers (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph49-syl-1',
    topic_id: NODE_SYL,
    question_text: 'What is the logical negation of the quantified statement: "All engineers are logical"?',
    options: [
      'No engineers are logical',
      'All non-engineers are logical',
      'At least one engineer is not logical',
      'Some logical people are not engineers',
    ],
    correctIndex: 2,
    explanation: 'The negation of ∀x (E(x) → L(x)) is ∃x (E(x) ∧ ¬L(x)): "At least one engineer is not logical."',
    difficulty: 'easy',
    tags: [TAG_SYL],
  }),
  makeQuestion({
    id: 'ph49-syl-2',
    topic_id: NODE_SYL,
    question_text: 'Premise 1: All roses are flowers. Premise 2: Some flowers fade quickly. Which conclusion MUST be true?',
    options: [
      'All roses fade quickly',
      'Some roses fade quickly',
      'No roses fade quickly',
      'None of these necessarily follows',
    ],
    correctIndex: 3,
    explanation: 'The middle term "flowers" is undistributed in both premises, so no definite link between roses and fading quickly follows.',
    difficulty: 'medium',
    tags: [TAG_SYL],
  }),
  makeQuestion({
    id: 'ph49-syl-3',
    topic_id: NODE_SYL,
    question_text: 'Premise 1: No reptiles have fur. Premise 2: All snakes are reptiles. What necessarily follows?',
    options: [
      'Some snakes have fur',
      'No snakes have fur',
      'All animals without fur are snakes',
      'Some reptiles are not snakes',
    ],
    correctIndex: 1,
    explanation: 'Since snakes ⊂ reptiles and reptiles ∩ fur = ∅, no snakes have fur.',
    difficulty: 'easy',
    tags: [TAG_SYL],
  }),
  makeQuestion({
    id: 'ph49-syl-4',
    topic_id: NODE_SYL,
    question_text: 'What is the negation of: "There exists a student in this class who scored 100%"?',
    options: [
      'Some students did not score 100%',
      'No student in this class scored 100%',
      'At least two students scored 100%',
      'All students scored 100%',
    ],
    correctIndex: 1,
    explanation: 'The negation of ∃x S(x) is ∀x ¬S(x): "No student in this class scored 100%."',
    difficulty: 'easy',
    tags: [TAG_SYL],
  }),
  makeQuestion({
    id: 'ph49-syl-pyq-1',
    topic_id: NODE_SYL,
    question_text: 'Statements: (1) All dogs are animals. (2) Some animals are pets. Conclusions: I. Some dogs are pets. II. Some pets are animals. Which follows?',
    options: ['Only Conclusion I follows', 'Only Conclusion II follows', 'Both I and II follow', 'Neither I nor II follows'],
    correctIndex: 1,
    explanation: 'II is the valid conversion of "Some animals are pets". I does not necessarily follow because dogs and pets may not overlap.',
    difficulty: 'easy',
    tags: [TAG_SYL, TAG_PYQ],
    source: 'SSC CGL Practice Archive',
  }),
  makeQuestion({
    id: 'ph49-syl-pyq-2',
    topic_id: NODE_SYL,
    question_text: 'Statements: (1) Some books are pens. (2) No pen is a pencil. Conclusion: "Some books are NOT pencils." Does this conclusion necessarily follow?',
    options: ['Yes, it necessarily follows', 'No, it does not follow', 'Only if all pens are books', 'Cannot be determined'],
    correctIndex: 0,
    explanation: 'The books that are pens cannot be pencils, so at least those books are NOT pencils — it necessarily follows.',
    difficulty: 'medium',
    tags: [TAG_SYL, TAG_PYQ],
    source: 'IBPS PO Practice Archive',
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

console.log(`Phase 49 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
