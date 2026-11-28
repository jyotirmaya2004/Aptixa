import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateQuestionPayload,
  isDuplicateQuestionContent,
  type ManualQuestionInput,
} from '../src/lib/validators/question';
import { validateImportRecords } from '../src/lib/import/parser';
import {
  getQuizDeliveryForStudent,
  evaluateQuizSubmission,
} from '../src/lib/quiz/service';
import {
  resolveTagsForCourseNode,
  balanceQuestionsByTag,
  normalizeTagSlug,
} from '../src/lib/question-bank/tags';
import { parseStructuredExplanation } from '../src/lib/lms/explanation-parser';
import { compileVisualSequences } from '../src/components/lms/session/session-data';
import type { ParsedQuestionRecord } from '../src/types/import';

test('MCQ Validation Engine - Single Choice Requirements', () => {
  const invalidSingleChoice: ManualQuestionInput = {
    subject_id: 'a0000000-0000-0000-0000-000000000001',
    topic_id: 'b0000000-0000-0000-0000-000000000001',
    question_text: 'What is the value of 2 + 2?',
    question_type: 'single_choice',
    difficulty: 'easy',
    marks: 1.0,
    negative_marks: 0.25,
    language: 'en',
    status: 'draft',
    options: [
      { option_text: '3', option_order: 1, is_correct: false },
      { option_text: '4', option_order: 2, is_correct: true },
      { option_text: '5', option_order: 3, is_correct: true }, // Invalid: 2 correct for single choice!
    ],
    explanation: 'Basic arithmetic addition.',
    tags: ['math'],
    source_type: 'manual',
  };

  const result = validateQuestionPayload(invalidSingleChoice);
  assert.equal(result.success, false);
  if (!result.success) {
    assert.ok(result.errors.some((e) => e.message.includes('exactly one correct option')));
  }
});

test('MCQ Validation Engine - Valid Single Choice Passes', () => {
  const validSingleChoice: ManualQuestionInput = {
    subject_id: 'a0000000-0000-0000-0000-000000000001',
    topic_id: 'b0000000-0000-0000-0000-000000000001',
    question_text: 'What is the sum of angles in a triangle?',
    question_type: 'single_choice',
    difficulty: 'easy',
    marks: 1.0,
    negative_marks: 0.25,
    language: 'en',
    status: 'draft',
    options: [
      { option_text: '90 degrees', option_order: 1, is_correct: false },
      { option_text: '180 degrees', option_order: 2, is_correct: true },
      { option_text: '270 degrees', option_order: 3, is_correct: false },
      { option_text: '360 degrees', option_order: 4, is_correct: false },
    ],
    explanation: 'The sum of all interior angles of a Euclidean triangle is 180 degrees.',
    tags: ['geometry'],
    source_type: 'manual',
  };

  const result = validateQuestionPayload(validSingleChoice);
  assert.equal(result.success, true);
});

test('MCQ Validation Engine - Duplicate Content Detection', () => {
  const text1 = 'What is the speed of light in vacuum?';
  const text2 = 'What is the speed of light in vacuum?!';
  const text3 = 'What is the speed of sound?';

  assert.equal(isDuplicateQuestionContent(text1, text2), true);
  assert.equal(isDuplicateQuestionContent(text1, text3), false);
});

test('Bulk Import Validation Engine - Invalid Answer Key Reference', () => {
  const records: ParsedQuestionRecord[] = [
    {
      question: {
        question_key: 'Q_999',
        subject: 'Quantitative Aptitude',
        topic: 'Arithmetic',
        question_text: 'Evaluate 15 * 12.',
        question_type: 'single_choice',
        difficulty: 'easy',
        marks: 1.0,
        negative_marks: 0.0,
        explanation: '15 * 12 = 180.',
        language: 'en',
        status: 'draft',
        source_type: 'bulk_import',
        tags: [],
      },
      options: [
        { question_key: 'Q_999', option_key: 'A', option_text: '160', option_order: 1 },
        { question_key: 'Q_999', option_key: 'B', option_text: '180', option_order: 2 },
      ],
      answers: [
        { question_key: 'Q_999', correct_option_key: 'Z' }, // Invalid: 'Z' does not exist in options!
      ],
    },
  ];

  const validation = validateImportRecords(records);
  assert.equal(validation.isValid, false);
  assert.equal(validation.invalidRecords.length, 1);
  assert.ok(
    validation.invalidRecords[0]?.errors?.some((e) =>
      e.includes('references nonexistent option')
    )
  );
});

test('Security Architecture - Student Safe Delivery Never Exposes Answer Keys', async () => {
  const delivery = await getQuizDeliveryForStudent('quiz-001');
  assert.ok(delivery !== null);
  assert.ok(delivery.questions.length > 0);

  for (const q of delivery.questions) {
    const raw = q as unknown as Record<string, unknown>;
    assert.equal(raw['correct_answers'], undefined);
    assert.equal(raw['explanation'], undefined);
    assert.equal(raw['question_answers'], undefined);
  }
});

test('Quiz Evaluation Engine - Server-Side Scoring with Negative Marking', async () => {
  // Submit: question 1 correct ('opt-3'), question 2 incorrect ('opt-13')
  const responses = {
    'd0000000-0000-0000-0000-000000000001': 'opt-3', // Correct: +1.0
    'd0000000-0000-0000-0000-000000000002': 'opt-13', // Incorrect: -0.5
  };

  const evaluation = await evaluateQuizSubmission(
    'quiz-001',
    'student-test-01',
    responses,
    new Date().toISOString()
  );

  assert.equal(evaluation.totalQuestions, 2);
  assert.equal(evaluation.attempted, 2);
  assert.equal(evaluation.correct, 1);
  assert.equal(evaluation.incorrect, 1);
  // Total score = 1.0 - 0.5 = 0.5
  assert.equal(evaluation.totalScore, 0.5);
});

test('Tag Engine - Cross-Section Node Tag Resolution (Analogy & Geography)', () => {
  assert.equal(normalizeTagSlug('Countries & Capitals'), 'countries-and-capitals');

  const analogyTags = resolveTagsForCourseNode(
    '01_Reasoning_Ability/01_Verbal_Reasoning/Analogy/Word_Analogy',
    'Word Analogy',
    'Word_Analogy'
  );
  assert.ok(analogyTags.includes('analogy'));
  assert.ok(analogyTags.includes('word-analogy'));

  const geoTags = resolveTagsForCourseNode(
    '04_General_Studies/03_Indian_Geography/07_World_Geography/Countries_and_Capitals',
    'Countries and Capitals',
    'Countries_and_Capitals'
  );
  assert.ok(geoTags.includes('countries-and-capitals'));
  assert.ok(geoTags.includes('world-geography'));
  assert.ok(geoTags.includes('geography'));
});

test('Tag Engine - Equal-Tag-Basis Balanced Retrieval & Deduplication', () => {
  const pool = [
    {
      id: 'q-a1',
      tags: [{ slug: 'analogy' }, { slug: 'si-units' }],
    },
    {
      id: 'q-a2',
      tags: [{ slug: 'analogy' }],
    },
    {
      id: 'q-a3',
      tags: [{ slug: 'analogy' }],
    },
    {
      id: 'q-geo-analogy',
      tags: [{ slug: 'analogy' }, { slug: 'countries-and-capitals' }, { slug: 'geography' }, { slug: 'pyq' }],
    },
    {
      id: 'q-geo1',
      tags: [{ slug: 'geography' }],
    },
  ];

  // Selecting by both 'analogy' and 'geography' returns equal representation across tags without duplicates
  const balanced = balanceQuestionsByTag(pool, ['analogy', 'geography'], 4);
  assert.equal(balanced.length, 4);
  const ids = balanced.map((q) => q.id);
  assert.equal(new Set(ids).size, 4);
  // Both tags must be represented in the first two slots
  assert.equal(balanced[0]?.id, 'q-a1');
  assert.equal(balanced[1]?.id, 'q-geo-analogy');
});

test('Learning Feedback - Structured 6-Part Explanation Parser', () => {
  const structured = parseStructuredExplanation({
    options: [
      { id: 'o1', option_text: 'Tokyo' },
      { id: 'o2', option_text: 'Kyoto' },
    ],
    correctOptionIds: ['o1'],
    explanation:
      'New Delhi is the official capital city of India (Country : Capital). Kyoto was the former imperial capital distractor.',
    solution: 'Identify Country -> Capital mapping symmetrically.',
    tags: [
      { id: 't1', name: 'Countries & Capitals', slug: 'countries-and-capitals' },
      { id: 't2', name: 'Geography', slug: 'geography' },
    ],
    topicName: 'Word Analogy',
  });

  assert.equal(structured.correctAnswerLabel, '(A) Tokyo');
  assert.ok(structured.whyCorrect.includes('New Delhi'));
  assert.equal(structured.conceptOrRule, 'Country : Capital');
  assert.equal(structured.solvingMethod, 'Identify Country -> Capital mapping symmetrically.');
  assert.ok(structured.commonMistake?.includes('Kyoto'));
  assert.equal(structured.relatedConcepts.length, 2);
});

test('PPT Presentation Engine - Compiles Subject-Adaptive Templates from Supabase Lesson', () => {
  const quantSlides = compileVisualSequences(
    'Problems on Trains',
    {
      id: 'node-train',
      course_id: null,
      parent_id: null,
      course_branch: '02_Quantitative_Aptitude',
      serial_number: '02.04.04',
      slug: 'Trains',
      title: 'Problems on Trains',
      node_type: 'topic',
      depth: 3,
      path: '02_Quantitative_Aptitude/04_Time_Speed_Distance/Trains',
      description: null,
      difficulty: 'hard',
      display_order: 4,
      is_published: true,
    },
    {
      id: 'lesson-train',
      course_node_id: 'node-train',
      title: 'Train Kinematics',
      slug: 'train-kinematics',
      summary: 'Relative speed and unit conversion.',
      duration_minutes: 20,
      difficulty: 'hard',
      display_order: 1,
      is_published: true,
      methods: [
        {
          id: 'm1',
          lesson_id: 'lesson-train',
          course_node_id: 'node-train',
          name: 'Relative Velocity',
          approach_type: 'standard',
          description: 'Divide total length by relative speed.',
          steps: [{ step: 1, action: 'Convert km/h to m/s' }],
          pros: ['Works universally'],
          cons: ['Slightly slower for ratio cases'],
          formula: 'T = \\frac{L_1 + L_2}{S_1 \\pm S_2}',
          time_complexity_seconds: 30,
          display_order: 1,
          is_published: true,
        },
      ],
      examples: [
        {
          id: 'ex1',
          lesson_id: 'lesson-train',
          course_node_id: 'node-train',
          question_text: 'A 180m train at 54 km/h passes a pole. Find time.',
          question_latex: null,
          difficulty: 'easy',
          standard_solution: 'Step 1: Speed = 15 m/s.\nStep 2: Time = 180/15 = 12s.',
          alternative_solution: null,
          key_takeaway: 'Pole has zero length.',
          display_order: 1,
          is_published: true,
        },
      ],
    }
  );

  const types = quantSlides.map((s) => s.type);
  assert.ok(types.includes('concept_hook'));
  assert.ok(types.includes('formula_rule'));
  assert.ok(types.includes('worked_example'));
  assert.ok(types.includes('concept_summary'));
});

test('Analogy Subtopics - Next 4 Subtopics Compile Distinct Lessons, Tasks & Evaluations', async () => {
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const {
    ANALOGY_SUBTOPIC_BUNDLES,
    getAnalogySubtopicQuestionEvaluation,
  } = await import('../src/lib/lms/analogy-subtopics-data');

  for (const [key, bundle] of Object.entries(ANALOGY_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: null,
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };

    const slides = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);
    assert.ok(slides.length >= 5, `${key} should compile at least 5 visual slides`);
    assert.ok(tasks.length >= 4, `${key} should compile 4 interactive tasks`);
    assert.ok(
      slides.some((s) => Boolean(s.content.caseExplorer?.cases.length)),
      `${key} should expose an All-Cases Explorer slide`
    );

    const sampleQ = bundle.practiceQuestions[0]!;
    const evalOk = getAnalogySubtopicQuestionEvaluation(sampleQ.id, sampleQ.correct_option_id);
    assert.equal(evalOk?.isCorrect, true, `${key} evaluation should validate correct answer`);
  }
});

test('Classification Chapter & All 5 Subtopics - Complete Lessons, Variations, Tasks & Evaluations', async () => {
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const {
    CLASSIFICATION_SUBTOPIC_BUNDLES,
    ALL_CLASSIFICATION_PRACTICE_QUESTIONS,
    ALL_CLASSIFICATION_PYQS,
    getClassificationQuestionEvaluation,
  } = await import('../src/lib/lms/classification-data');
  const { resolveTagsForCourseNode, inferTagType } = await import(
    '../src/lib/question-bank/tags'
  );

  assert.equal(inferTagType('odd-one-out'), 'format');
  assert.equal(ALL_CLASSIFICATION_PRACTICE_QUESTIONS.length, 50);
  assert.equal(ALL_CLASSIFICATION_PYQS.length, 20);

  const chapterNode = {
    id: 'ebe20f8c-273b-54e2-ab20-d10722d3a5df',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '1.1.2',
    slug: 'Classification',
    title: 'Classification',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Classification',
    description: 'Odd-One-Out classification across all 5 variations.',
    difficulty: 'medium' as const,
    display_order: 2,
    is_published: true,
  };

  const chapterSlides = compileVisualSequences('Classification', chapterNode);
  const chapterTasks = compileInteractiveTasks('Classification', chapterNode);
  assert.ok(chapterSlides.length >= 6);
  assert.ok(chapterTasks.length >= 4);
  assert.ok(chapterSlides.some((s) => (s.content.caseExplorer?.cases.length ?? 0) >= 5));
  assert.ok(resolveTagsForCourseNode(chapterNode.path).includes('classification'));

  for (const [key, bundle] of Object.entries(CLASSIFICATION_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: chapterNode.id,
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };

    const slides = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);
    const slideTypes = slides.map((s) => s.type);

    assert.ok(slides.length >= 6, `${key} should compile all variation slides`);
    assert.ok(tasks.length >= 4, `${key} should compile 4 interactive tasks`);
    assert.ok(slideTypes.includes('formula_rule'), `${key} needs formula_rule`);
    assert.ok(slideTypes.includes('comparison'), `${key} needs comparison`);
    assert.ok(slideTypes.includes('worked_example'), `${key} needs worked_example`);
    assert.ok(slideTypes.includes('concept_summary'), `${key} needs concept_summary`);
    assert.ok(
      slides.some((s) => Boolean(s.content.caseExplorer?.cases.length)),
      `${key} should expose an All-Variations Case Explorer`
    );

    assert.equal(bundle.practiceQuestions.length, 10, `${key} must have 10 practice questions`);
    assert.equal(bundle.pyqs.length, 4, `${key} must have 4 PYQs`);

    for (const q of bundle.practiceQuestions) {
      const ok = getClassificationQuestionEvaluation(q.id, q.correct_option_id);
      assert.equal(ok?.isCorrect, true, `${key} ${q.id} should evaluate true for correct option`);
      const wrong = q.options.find((o) => o.id !== q.correct_option_id)!;
      const fail = getClassificationQuestionEvaluation(q.id, wrong.id);
      assert.equal(fail?.isCorrect, false, `${key} ${q.id} should evaluate false for wrong option`);
    }

    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id, `${key} ${p.id} must define correct_option_id`);
      const ok = getClassificationQuestionEvaluation(p.id, p.correct_option_id);
      assert.equal(ok?.isCorrect, true, `${key} ${p.id} PYQ evaluation mismatch`);
    }
  }
});

test('Series Completion & Coding-Decoding - Complete Subtopics, Variations, Tasks & Evaluations', async () => {
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const {
    SERIES_SUBTOPIC_BUNDLES,
    ALL_SERIES_PRACTICE_QUESTIONS,
    ALL_SERIES_PYQS,
    getSeriesQuestionEvaluation,
  } = await import('../src/lib/lms/series-completion-data');
  const {
    CODING_SUBTOPIC_BUNDLES,
    ALL_CODING_PRACTICE_QUESTIONS,
    ALL_CODING_PYQS,
    getCodingQuestionEvaluation,
  } = await import('../src/lib/lms/coding-decoding-data');
  const { resolveTagsForCourseNode, inferTagType } = await import(
    '../src/lib/question-bank/tags'
  );

  assert.equal(inferTagType('series-format'), 'format');
  assert.equal(inferTagType('coding-format'), 'format');
  assert.equal(ALL_SERIES_PRACTICE_QUESTIONS.length, 50);
  assert.equal(ALL_SERIES_PYQS.length, 20);
  assert.equal(ALL_CODING_PRACTICE_QUESTIONS.length, 100);
  assert.equal(ALL_CODING_PYQS.length, 50);

  const seriesChapter = {
    id: 'c45a62ce-a425-57b7-a447-a311751145e6',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.01.03',
    slug: 'Series_Completion',
    title: 'Series Completion',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Series_Completion',
    description: 'Series completion across number, alphabet, alphanumeric, continuous, and wrong-term.',
    difficulty: 'medium' as const,
    display_order: 3,
    is_published: true,
  };
  assert.ok(compileVisualSequences('Series Completion', seriesChapter).length >= 6);
  assert.ok(compileInteractiveTasks('Series Completion', seriesChapter).length >= 4);
  assert.ok(resolveTagsForCourseNode(seriesChapter.path).includes('series-completion'));

  for (const [key, bundle] of Object.entries(SERIES_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: seriesChapter.id,
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const slides = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);
    assert.ok(slides.length >= 6, `${key} needs 6+ lesson slides`);
    assert.ok(tasks.length >= 4, `${key} needs 4 interactive tasks`);
    assert.ok(slides.some((s) => Boolean(s.content.caseExplorer?.cases.length)), `${key} needs caseExplorer`);
    assert.equal(bundle.practiceQuestions.length, 10);
    assert.equal(bundle.pyqs.length, 4);
    for (const q of bundle.practiceQuestions) {
      assert.equal(getSeriesQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getSeriesQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }

  const codingChapter = {
    id: '248adc33-b917-5748-9e89-5880b9a7e96f',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.01.04',
    slug: 'Coding_Decoding',
    title: 'Coding Decoding',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Coding_Decoding',
    description: 'Coding-Decoding across shifting, opposite-position, symbol, sentence, and conditional/matrix.',
    difficulty: 'medium' as const,
    display_order: 4,
    is_published: true,
  };
  assert.ok(compileVisualSequences('Coding Decoding', codingChapter).length >= 6);
  assert.ok(compileInteractiveTasks('Coding Decoding', codingChapter).length >= 4);
  assert.ok(resolveTagsForCourseNode(codingChapter.path).includes('coding-decoding'));

  for (const [key, bundle] of Object.entries(CODING_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: codingChapter.id,
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const slides = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);
    assert.ok(slides.length >= 6, `${key} needs 6+ lesson slides`);
    assert.ok(tasks.length >= 4, `${key} needs 4 interactive tasks`);
    assert.ok(slides.some((s) => Boolean(s.content.caseExplorer?.cases.length)), `${key} needs caseExplorer`);
    assert.equal(bundle.practiceQuestions.length, 20);
    assert.equal(bundle.pyqs.length, 10);
    for (const q of bundle.practiceQuestions) {
      assert.equal(getCodingQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getCodingQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }
});

test('Alphabet Test - All 5 Subtopics, Interactive Lessons & 80 Questions Covered Without Skips', async () => {
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const {
    ALPHABET_SUBTOPIC_BUNDLES,
    ALL_ALPHABET_PRACTICE_QUESTIONS,
    ALL_ALPHABET_PYQS,
    getAlphabetQuestionEvaluation,
  } = await import('../src/lib/lms/alphabet-test-data');
  const { resolveTagsForCourseNode, inferTagType } = await import(
    '../src/lib/question-bank/tags'
  );

  const keys = Object.keys(ALPHABET_SUBTOPIC_BUNDLES);
  assert.equal(keys.length, 5);
  assert.equal(inferTagType('alphabet-format'), 'format');
  assert.equal(ALL_ALPHABET_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_ALPHABET_PYQS.length, 20);

  const alphabetChapter = {
    id: '212c3117-5814-5a48-b4f9-ea0e2ede6ef7',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.01.05',
    slug: 'Alphabet_Test',
    title: 'Alphabet Test',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Alphabet_Test',
    description: 'Alphabet Test across dictionary order, positional EJOTY math, letter-pair gap counting, half-flip reversals, and word formation.',
    difficulty: 'medium' as const,
    display_order: 5,
    is_published: true,
  };
  assert.ok(compileVisualSequences('Alphabet Test', alphabetChapter).length >= 8);
  assert.equal(compileInteractiveTasks('Alphabet Test', alphabetChapter).length, 4);
  assert.ok(resolveTagsForCourseNode(alphabetChapter.path).includes('alphabet-test'));

  for (const [key, bundle] of Object.entries(ALPHABET_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: alphabetChapter.id,
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);
    assert.ok(sequences.length >= 8, `Expected 8+ sequences for ${bundle.title}`);
    assert.equal(tasks.length, 4, `Expected 4 interactive tasks for ${bundle.title}`);
    assert.ok(sequences.some((s) => Boolean(s.content.caseExplorer?.cases.length)), `${key} needs caseExplorer`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);

    // Verify Supabase-hydrated lesson with logic_pattern & practice_embed blocks preserves full slides
    const dbHydratedLesson = {
      id: bundle.lessonId,
      course_node_id: bundle.nodeId,
      title: bundle.title,
      slug: key.replace(/_/g, '-'),
      summary: bundle.summary,
      duration_minutes: 20,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
      sections: [
        {
          id: `sec-c-${key}`,
          lesson_id: bundle.lessonId,
          section_type: 'concept_explanation' as const,
          title: `${bundle.title} Concepts & Models`,
          display_order: 1,
          is_published: true,
          blocks: bundle.sequences.map((seq, idx) => ({
            id: `blk-seq-${idx}`,
            section_id: `sec-c-${key}`,
            lesson_id: bundle.lessonId,
            block_type: 'logic_pattern' as const,
            title: seq.title,
            payload: seq as unknown as Record<string, unknown>,
            display_order: idx + 1,
            schema_version: 1,
            is_published: true,
          })),
        },
      ],
    };
    const hydratedSeqs = compileVisualSequences(bundle.title, node, dbHydratedLesson);
    assert.equal(hydratedSeqs.length, bundle.sequences.length, `${key} DB hydration must keep all slides`);
    assert.ok(hydratedSeqs.some((s) => Boolean(s.content.caseExplorer?.cases.length)), `${key} DB hydration needs caseExplorer`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const t of tasks) {
      assert.ok(t.title.length > 0);
      assert.ok(Boolean(t.type));
      assert.ok(Boolean(t.data));
    }
    for (const q of bundle.practiceQuestions) {
      assert.equal(getAlphabetQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getAlphabetQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }
});

test('Word Formation - All 5 Subtopics, Interactive Lessons & 80 Questions Covered Without Skips', async () => {
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const {
    WORD_FORMATION_SUBTOPIC_BUNDLES,
    ALL_WORD_FORMATION_PRACTICE_QUESTIONS,
    ALL_WORD_FORMATION_PYQS,
    getWordFormationQuestionEvaluation,
  } = await import('../src/lib/lms/word-formation-data');
  const { resolveAlphabetSubtopicKey } = await import('../src/lib/lms/alphabet-test-data');
  const { resolveTagsForCourseNode, inferTagType } = await import(
    '../src/lib/question-bank/tags'
  );

  const keys = Object.keys(WORD_FORMATION_SUBTOPIC_BUNDLES);
  assert.equal(keys.length, 5);
  assert.equal(inferTagType('word-formation-format'), 'format');
  assert.equal(ALL_WORD_FORMATION_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_WORD_FORMATION_PYQS.length, 20);

  const wfChapter = {
    id: '1ad40111-9e9e-5757-822f-68a42f495db7',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.01.06',
    slug: 'Word_Formation',
    title: 'Word Formation',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Word_Formation',
    description: 'Word Formation across subset checks, Nth-letter selection, jumbled anagrams, common affixes, and conditional word chains.',
    difficulty: 'medium' as const,
    display_order: 6,
    is_published: true,
  };

  // Ensure Word Formation chapter never collides with Alphabet Test subtopic resolver
  assert.equal(resolveAlphabetSubtopicKey(`${wfChapter.title} ${wfChapter.path} ${wfChapter.slug}`), null);
  assert.ok(compileVisualSequences('Word Formation', wfChapter).length >= 8);
  assert.equal(compileInteractiveTasks('Word Formation', wfChapter).length, 4);
  assert.ok(resolveTagsForCourseNode(wfChapter.path).includes('word-formation'));

  for (const [key, bundle] of Object.entries(WORD_FORMATION_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: wfChapter.id,
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);
    assert.ok(sequences.length >= 8, `Expected 8+ sequences for ${bundle.title}`);
    assert.equal(tasks.length, 4, `Expected 4 interactive tasks for ${bundle.title}`);
    assert.ok(sequences.some((s) => Boolean(s.content.caseExplorer?.cases.length)), `${key} needs caseExplorer`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(getWordFormationQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getWordFormationQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }
});

test('Dictionary Order - All 5 Subtopics, Interactive Lessons & 80 Questions Covered Without Skips', async () => {
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const {
    DICTIONARY_ORDER_SUBTOPIC_BUNDLES,
    ALL_DICTIONARY_ORDER_PRACTICE_QUESTIONS,
    ALL_DICTIONARY_ORDER_PYQS,
    getDictionaryOrderQuestionEvaluation,
  } = await import('../src/lib/lms/dictionary-order-data');
  const { resolveAlphabetSubtopicKey } = await import('../src/lib/lms/alphabet-test-data');
  const { resolveTagsForCourseNode, inferTagType } = await import(
    '../src/lib/question-bank/tags'
  );

  const keys = Object.keys(DICTIONARY_ORDER_SUBTOPIC_BUNDLES);
  assert.equal(keys.length, 5);
  assert.equal(inferTagType('dictionary-order-format'), 'format');
  assert.equal(ALL_DICTIONARY_ORDER_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_DICTIONARY_ORDER_PYQS.length, 20);

  const doChapter = {
    id: '12613001-1060-519d-9400-247d7d97105f',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.01.07',
    slug: 'Dictionary_Order',
    title: 'Dictionary Order',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Dictionary_Order',
    description: 'Dictionary Order across A-to-Z sequences, reverse Z-to-A order, deep prefix ties, word/sentence reordering, and conditional transforms.',
    difficulty: 'medium' as const,
    display_order: 7,
    is_published: true,
  };

  // Ensure Dictionary Order chapter never collides with Alphabet Test subtopic resolver
  assert.equal(resolveAlphabetSubtopicKey(`${doChapter.title} ${doChapter.path} ${doChapter.slug}`), null);
  assert.ok(compileVisualSequences('Dictionary Order', doChapter).length >= 8);
  assert.equal(compileInteractiveTasks('Dictionary Order', doChapter).length, 4);
  assert.ok(resolveTagsForCourseNode(doChapter.path).includes('dictionary-order'));

  for (const [key, bundle] of Object.entries(DICTIONARY_ORDER_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: doChapter.id,
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);
    assert.ok(sequences.length >= 8, `Expected 8+ sequences for ${bundle.title}`);
    assert.equal(tasks.length, 4, `Expected 4 interactive tasks for ${bundle.title}`);
    assert.ok(sequences.some((s) => Boolean(s.content.caseExplorer?.cases.length)), `${key} needs caseExplorer`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(getDictionaryOrderQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getDictionaryOrderQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }
});

test('Mathematical Operations (Verbal Reasoning) - All 5 Subtopics, Interactive Lessons & 80 Questions Without Arithmetic Collision', async () => {
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const {
    MATH_OPS_SUBTOPIC_BUNDLES,
    ALL_MATH_OPS_PRACTICE_QUESTIONS,
    ALL_MATH_OPS_PYQS,
    getMathOpsQuestionEvaluation,
  } = await import('../src/lib/lms/mathematical-operations-data');
  const { resolveTagsForCourseNode, inferTagType } = await import(
    '../src/lib/question-bank/tags'
  );

  const keys = Object.keys(MATH_OPS_SUBTOPIC_BUNDLES);
  assert.equal(keys.length, 5);
  assert.equal(inferTagType('math-ops-format'), 'format');
  assert.equal(ALL_MATH_OPS_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_MATH_OPS_PYQS.length, 20);

  const moChapter = {
    id: '8f9b47d2-1309-5369-ba75-e9bceab6d4bc',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.01.08',
    slug: 'Mathematical_Operations',
    title: 'Mathematical Operations',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Mathematical_Operations',
    description: 'Verbal Reasoning Mathematical Operations across BODMAS substitution, sign/number interchange, operator balancing, coded inequalities, and custom operators.',
    difficulty: 'medium' as const,
    display_order: 8,
    is_published: true,
  };

  assert.ok(compileVisualSequences('Mathematical Operations', moChapter).length >= 8);
  assert.equal(compileInteractiveTasks('Mathematical Operations', moChapter).length, 4);
  assert.ok(resolveTagsForCourseNode(moChapter.path).includes('mathematical-operations'));

  // Ensure Quantitative Aptitude -> Arithmetic -> Mathematical Operations is NOT hijacked
  const quantMathOps = {
    ...moChapter,
    id: 'quant-mo-test',
    course_branch: '02_Quantitative_Aptitude',
    path: '02_Quantitative_Aptitude/02_Arithmetic/Mathematical_Operations',
  };
  assert.equal(compileVisualSequences('Mathematical Operations', quantMathOps).length, 2);

  for (const [key, bundle] of Object.entries(MATH_OPS_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: moChapter.id,
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);
    assert.ok(sequences.length >= 8, `Expected 8+ sequences for ${bundle.title}`);
    assert.equal(tasks.length, 4, `Expected 4 interactive tasks for ${bundle.title}`);
    assert.ok(sequences.some((s) => Boolean(s.content.caseExplorer?.cases.length)), `${key} needs caseExplorer`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(getMathOpsQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getMathOpsQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }
});

test('Blood Relations - All 5 Subtopics, Interactive Lessons & 80 Questions Verified', async () => {
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const {
    BLOOD_RELATIONS_SUBTOPIC_BUNDLES,
    ALL_BLOOD_RELATIONS_PRACTICE_QUESTIONS,
    ALL_BLOOD_RELATIONS_PYQS,
    getBloodRelationsQuestionEvaluation,
  } = await import('../src/lib/lms/blood-relations-data');
  const { resolveTagsForCourseNode, inferTagType } = await import(
    '../src/lib/question-bank/tags'
  );

  const keys = Object.keys(BLOOD_RELATIONS_SUBTOPIC_BUNDLES);
  assert.equal(keys.length, 5);
  assert.equal(inferTagType('blood-relations-format'), 'format');
  assert.equal(ALL_BLOOD_RELATIONS_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_BLOOD_RELATIONS_PYQS.length, 20);

  const brChapter = {
    id: 'dec8f200-cf50-55c2-8139-02c36d9ce0d2',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.01.09',
    slug: 'Blood_Relations',
    title: 'Blood Relations',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Blood_Relations',
    description: 'Verbal Reasoning Blood Relations across pointing/introducing persons, coded family equations, jumbled family tree puzzles, paternal/maternal/in-law distinctions, and profession trees.',
    difficulty: 'medium' as const,
    display_order: 9,
    is_published: true,
  };

  assert.ok(compileVisualSequences('Blood Relations', brChapter).length >= 8);
  assert.equal(compileInteractiveTasks('Blood Relations', brChapter).length, 4);
  assert.ok(resolveTagsForCourseNode(brChapter.path).includes('blood-relations'));

  for (const [key, bundle] of Object.entries(BLOOD_RELATIONS_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: brChapter.id,
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);
    assert.ok(sequences.length >= 8, `Expected 8+ sequences for ${bundle.title}`);
    assert.equal(tasks.length, 4, `Expected 4 interactive tasks for ${bundle.title}`);
    assert.ok(sequences.some((s) => Boolean(s.content.caseExplorer?.cases.length)), `${key} needs caseExplorer`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(getBloodRelationsQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getBloodRelationsQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }
});

test('Direction Distance - All 5 Subtopics, Interactive Lessons & 80 Questions Verified', async () => {
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const {
    DIRECTION_DISTANCE_SUBTOPIC_BUNDLES,
    ALL_DIRECTION_DISTANCE_PRACTICE_QUESTIONS,
    ALL_DIRECTION_DISTANCE_PYQS,
    getDirectionDistanceQuestionEvaluation,
  } = await import('../src/lib/lms/direction-distance-data');
  const { resolveTagsForCourseNode, inferTagType } = await import(
    '../src/lib/question-bank/tags'
  );

  const keys = Object.keys(DIRECTION_DISTANCE_SUBTOPIC_BUNDLES);
  assert.equal(keys.length, 5);
  assert.equal(inferTagType('direction-sense-format'), 'format');
  assert.equal(ALL_DIRECTION_DISTANCE_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_DIRECTION_DISTANCE_PYQS.length, 20);

  const ddChapter = {
    id: '516743dc-7436-5844-846a-70896dc7db26',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.01.10',
    slug: 'Direction_Distance',
    title: 'Direction Distance',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Direction_Distance',
    description: 'Verbal Reasoning Direction & Distance across cardinal paths, angular & clock rotations, shadows, coded coordinate grids, and reverse/yoga postures.',
    difficulty: 'medium' as const,
    display_order: 10,
    is_published: true,
  };

  assert.ok(compileVisualSequences('Direction Distance', ddChapter).length >= 8);
  assert.equal(compileInteractiveTasks('Direction Distance', ddChapter).length, 4);
  assert.ok(resolveTagsForCourseNode(ddChapter.path).includes('direction-sense'));

  for (const [key, bundle] of Object.entries(DIRECTION_DISTANCE_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: ddChapter.id,
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);
    assert.ok(sequences.length >= 8, `Expected 8+ sequences for ${bundle.title}`);
    assert.equal(tasks.length, 4, `Expected 4 interactive tasks for ${bundle.title}`);
    assert.ok(sequences.some((s) => Boolean(s.content.caseExplorer?.cases.length)), `${key} needs caseExplorer`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(getDirectionDistanceQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getDirectionDistanceQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }
});

test('Ranking Order - All 5 Subtopics, Interactive Lessons & 80 Questions Verified', async () => {
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const {
    RANKING_ORDER_SUBTOPIC_BUNDLES,
    ALL_RANKING_ORDER_PRACTICE_QUESTIONS,
    ALL_RANKING_ORDER_PYQS,
    getRankingOrderQuestionEvaluation,
  } = await import('../src/lib/lms/ranking-order-data');
  const { resolveTagsForCourseNode, inferTagType } = await import(
    '../src/lib/question-bank/tags'
  );

  const keys = Object.keys(RANKING_ORDER_SUBTOPIC_BUNDLES);
  assert.equal(keys.length, 5);
  assert.equal(inferTagType('ranking-order-format'), 'format');
  assert.equal(ALL_RANKING_ORDER_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_RANKING_ORDER_PYQS.length, 20);

  const roChapter = {
    id: '77900614-bb58-5856-a733-0467d9c24eba',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.01.11',
    slug: 'Ranking_Order',
    title: 'Ranking Order',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Ranking_Order',
    description: 'Verbal Reasoning Ranking & Order across single-person totals, overlap max/min, interchange shifts, comparative chains, and ratio constraints.',
    difficulty: 'medium' as const,
    display_order: 11,
    is_published: true,
  };

  assert.ok(compileVisualSequences('Ranking Order', roChapter).length >= 8);
  assert.equal(compileInteractiveTasks('Ranking Order', roChapter).length, 4);
  assert.ok(resolveTagsForCourseNode(roChapter.path).includes('ranking-order'));

  for (const [key, bundle] of Object.entries(RANKING_ORDER_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: roChapter.id,
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);
    assert.ok(sequences.length >= 8, `Expected 8+ sequences for ${bundle.title}`);
    assert.equal(tasks.length, 4, `Expected 4 interactive tasks for ${bundle.title}`);
    assert.ok(sequences.some((s) => Boolean(s.content.caseExplorer?.cases.length)), `${key} needs caseExplorer`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(getRankingOrderQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getRankingOrderQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }
});

test('Logical Sequence - All 5 Subtopics, Interactive Lessons & 80 Questions Verified', async () => {
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const {
    LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES,
    ALL_LOGICAL_SEQUENCE_PRACTICE_QUESTIONS,
    ALL_LOGICAL_SEQUENCE_PYQS,
    getLogicalSequenceQuestionEvaluation,
  } = await import('../src/lib/lms/logical-sequence-data');
  const { resolveTagsForCourseNode, inferTagType } = await import(
    '../src/lib/question-bank/tags'
  );

  const keys = Object.keys(LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES);
  assert.equal(keys.length, 5);
  assert.equal(inferTagType('logical-sequence-format'), 'format');
  assert.equal(ALL_LOGICAL_SEQUENCE_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_LOGICAL_SEQUENCE_PYQS.length, 20);

  const lsChapter = {
    id: '53cecd70-4599-5e87-8fdf-a70545fda7ce',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.01.12',
    slug: 'Logical_Sequence',
    title: 'Logical Sequence',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Logical_Sequence',
    description: 'Verbal Reasoning Logical Sequence across spatial containment, manufacturing lifecycles, biological/legal/career progression, scales, and conditional chains.',
    difficulty: 'medium' as const,
    display_order: 12,
    is_published: true,
  };

  assert.ok(compileVisualSequences('Logical Sequence', lsChapter).length >= 8);
  assert.equal(compileInteractiveTasks('Logical Sequence', lsChapter).length, 4);
  assert.ok(resolveTagsForCourseNode(lsChapter.path).includes('logical-sequence'));

  for (const [key, bundle] of Object.entries(LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: lsChapter.id,
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);
    assert.ok(sequences.length >= 8, `Expected 8+ sequences for ${bundle.title}`);
    assert.equal(tasks.length, 4, `Expected 4 interactive tasks for ${bundle.title}`);
    assert.ok(sequences.some((s) => Boolean(s.content.caseExplorer?.cases.length)), `${key} needs caseExplorer`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(getLogicalSequenceQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getLogicalSequenceQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }
});

test('Complete Verbal & Logical Integrity Audit - Zero Duplicate IDs, Valid Answer Keys & Clean Content Across All 1,540 Questions', async () => {
  const [wa, ana, cls, ser, cod, alp, wf, do_, mo, br, dd, ro, ls, syl, ineq, vd, sc, sa, sarg] = await Promise.all([
    import('../src/lib/lms/word-analogy-data'),
    import('../src/lib/lms/analogy-subtopics-data'),
    import('../src/lib/lms/classification-data'),
    import('../src/lib/lms/series-completion-data'),
    import('../src/lib/lms/coding-decoding-data'),
    import('../src/lib/lms/alphabet-test-data'),
    import('../src/lib/lms/word-formation-data'),
    import('../src/lib/lms/dictionary-order-data'),
    import('../src/lib/lms/mathematical-operations-data'),
    import('../src/lib/lms/blood-relations-data'),
    import('../src/lib/lms/direction-distance-data'),
    import('../src/lib/lms/ranking-order-data'),
    import('../src/lib/lms/logical-sequence-data'),
    import('../src/lib/lms/syllogism-data'),
    import('../src/lib/lms/inequality-data'),
    import('../src/lib/lms/venn-diagram-data'),
    import('../src/lib/lms/statement-conclusion-data'),
    import('../src/lib/lms/statement-assumption-data'),
    import('../src/lib/lms/statement-argument-data'),
  ]);

  const seenIds = new Set<string>();
  const scratchRe = /(wait:|let us |make option|fix stem|clean stem|\? wait|no: let)/i;

  const allQuestions = [
    ...wa.WORD_ANALOGY_PRACTICE_QUESTIONS,
    ...wa.WORD_ANALOGY_PYQS,
    ...Object.values(ana.ANALOGY_SUBTOPIC_BUNDLES).flatMap((b) => [...b.practiceQuestions, ...b.pyqs]),
    ...cls.ALL_CLASSIFICATION_PRACTICE_QUESTIONS,
    ...cls.ALL_CLASSIFICATION_PYQS,
    ...ser.ALL_SERIES_PRACTICE_QUESTIONS,
    ...ser.ALL_SERIES_PYQS,
    ...cod.ALL_CODING_PRACTICE_QUESTIONS,
    ...cod.ALL_CODING_PYQS,
    ...alp.ALL_ALPHABET_PRACTICE_QUESTIONS,
    ...alp.ALL_ALPHABET_PYQS,
    ...wf.ALL_WORD_FORMATION_PRACTICE_QUESTIONS,
    ...wf.ALL_WORD_FORMATION_PYQS,
    ...do_.ALL_DICTIONARY_ORDER_PRACTICE_QUESTIONS,
    ...do_.ALL_DICTIONARY_ORDER_PYQS,
    ...mo.ALL_MATH_OPS_PRACTICE_QUESTIONS,
    ...mo.ALL_MATH_OPS_PYQS,
    ...br.ALL_BLOOD_RELATIONS_PRACTICE_QUESTIONS,
    ...br.ALL_BLOOD_RELATIONS_PYQS,
    ...dd.ALL_DIRECTION_DISTANCE_PRACTICE_QUESTIONS,
    ...dd.ALL_DIRECTION_DISTANCE_PYQS,
    ...ro.ALL_RANKING_ORDER_PRACTICE_QUESTIONS,
    ...ro.ALL_RANKING_ORDER_PYQS,
    ...ls.ALL_LOGICAL_SEQUENCE_PRACTICE_QUESTIONS,
    ...ls.ALL_LOGICAL_SEQUENCE_PYQS,
    ...syl.ALL_SYLLOGISM_PRACTICE_QUESTIONS,
    ...syl.ALL_SYLLOGISM_PYQS,
    ...ineq.ALL_INEQUALITY_PRACTICE_QUESTIONS,
    ...ineq.ALL_INEQUALITY_PYQS,
    ...vd.ALL_VENN_DIAGRAM_PRACTICE_QUESTIONS,
    ...vd.ALL_VENN_DIAGRAM_PYQS,
    ...sc.ALL_STATEMENT_CONCLUSION_PRACTICE_QUESTIONS,
    ...sc.ALL_STATEMENT_CONCLUSION_PYQS,
    ...sa.ALL_STATEMENT_ASSUMPTION_PRACTICE_QUESTIONS,
    ...sa.ALL_STATEMENT_ASSUMPTION_PYQS,
    ...sarg.ALL_STATEMENT_ARGUMENT_PRACTICE_QUESTIONS,
    ...sarg.ALL_STATEMENT_ARGUMENT_PYQS,
  ];

  assert.equal(allQuestions.length, 1540);

  for (const q of allQuestions) {
    assert.ok(!seenIds.has(q.id), `Duplicate question ID detected: ${q.id}`);
    seenIds.add(q.id);
    assert.ok(q.options.length >= 4, `Expected >= 4 options on ${q.id}`);
    const optTexts = q.options.map((o) => o.option_text.trim().toLowerCase());
    assert.equal(new Set(optTexts).size, optTexts.length, `Duplicate options on ${q.id}`);
    assert.ok(
      q.options.some((o) => o.id === q.correct_option_id),
      `Invalid correct_option_id on ${q.id}`
    );
    const fullText = `${q.question_text} ${q.explanation || ''} ${optTexts.join(' ')}`;
    assert.ok(!scratchRe.test(fullText), `Scratch wording detected on ${q.id}: ${fullText}`);
  }
});

test('Syllogism - All 5 Subtopics, Interactive Lessons & 80 Questions Verified', async () => {
  const {
    SYLLOGISM_SUBTOPIC_BUNDLES,
    ALL_SYLLOGISM_PRACTICE_QUESTIONS,
    ALL_SYLLOGISM_PYQS,
    resolveSyllogismSubtopicKey,
    getSyllogismQuestionEvaluation,
  } = await import('../src/lib/lms/syllogism-data');
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const { resolveTagsForCourseNode } = await import('../src/lib/question-bank/tags');

  assert.equal(Object.keys(SYLLOGISM_SUBTOPIC_BUNDLES).length, 5);
  assert.equal(ALL_SYLLOGISM_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_SYLLOGISM_PYQS.length, 20);
  assert.equal(
    resolveSyllogismSubtopicKey('01_Reasoning_Ability/02_Logical_Reasoning/Syllogism/only_and_only_a_few_syllogism'),
    'only_and_only_a_few_syllogism'
  );
  assert.deepEqual(
    resolveTagsForCourseNode('01_Reasoning_Ability/02_Logical_Reasoning/Syllogism/either_or_complementary_pairs'),
    ['syllogism', 'syllogism-either-or-pairs', 'syllogism-format']
  );

  const chapterSequences = compileVisualSequences('Syllogism', {
    id: '2f1fca6b-d132-57c3-9b4a-ce94316ad4d4',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.02.01',
    slug: 'Syllogism',
    title: 'Syllogism',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Syllogism',
    description: '',
    difficulty: 'medium' as const,
    display_order: 20,
    is_published: true,
  });
  assert.equal(chapterSequences.length, 8);
  assert.ok(chapterSequences.some((s) => s.content.caseExplorer?.cases?.length === 5));

  for (const [key, bundle] of Object.entries(SYLLOGISM_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: '2f1fca6b-d132-57c3-9b4a-ce94316ad4d4',
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);

    assert.equal(sequences.length, 8, `${key} should compile 8 slides`);
    assert.equal(tasks.length, 4, `${key} should compile 4 interactive tasks`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(getSyllogismQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getSyllogismQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }
});

test('Inequality - All 5 Subtopics, Interactive Lessons & 80 Questions Verified', async () => {
  const {
    INEQUALITY_SUBTOPIC_BUNDLES,
    ALL_INEQUALITY_PRACTICE_QUESTIONS,
    ALL_INEQUALITY_PYQS,
    resolveInequalitySubtopicKey,
    getInequalityQuestionEvaluation,
  } = await import('../src/lib/lms/inequality-data');
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const { resolveTagsForCourseNode } = await import('../src/lib/question-bank/tags');

  assert.equal(Object.keys(INEQUALITY_SUBTOPIC_BUNDLES).length, 5);
  assert.equal(ALL_INEQUALITY_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_INEQUALITY_PYQS.length, 20);
  assert.equal(
    resolveInequalitySubtopicKey('01_Reasoning_Ability/02_Logical_Reasoning/Inequality/coded_inequality_magic_box'),
    'coded_inequality_magic_box'
  );
  assert.equal(
    resolveInequalitySubtopicKey('04_General_Studies/08_Indian_Society/Poverty_and_Inequality'),
    null
  );
  assert.deepEqual(
    resolveTagsForCourseNode('01_Reasoning_Ability/02_Logical_Reasoning/Inequality/either_or_complementary_inequality'),
    ['inequality', 'ineq-either-or', 'inequality-format']
  );

  const chapterSequences = compileVisualSequences('Inequality', {
    id: '4a0c8a6b-dfb3-5ae1-93e0-603661cfac9d',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.02.02',
    slug: 'Inequality',
    title: 'Inequality',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Inequality',
    description: '',
    difficulty: 'medium' as const,
    display_order: 21,
    is_published: true,
  });
  assert.equal(chapterSequences.length, 8);
  assert.ok(chapterSequences.some((s) => s.content.caseExplorer?.cases?.length === 4));

  for (const [key, bundle] of Object.entries(INEQUALITY_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: '4a0c8a6b-dfb3-5ae1-93e0-603661cfac9d',
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);

    assert.equal(sequences.length, 8, `${key} should compile 8 slides`);
    assert.equal(tasks.length, 4, `${key} should compile 4 interactive tasks`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(getInequalityQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getInequalityQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }
});

test('Venn Diagram - All 5 Subtopics, Interactive Lessons & 80 Questions Verified', async () => {
  const {
    VENN_DIAGRAM_SUBTOPIC_BUNDLES,
    ALL_VENN_DIAGRAM_PRACTICE_QUESTIONS,
    ALL_VENN_DIAGRAM_PYQS,
    resolveVennDiagramSubtopicKey,
    getVennDiagramQuestionEvaluation,
  } = await import('../src/lib/lms/venn-diagram-data');
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const { resolveTagsForCourseNode } = await import('../src/lib/question-bank/tags');

  assert.equal(Object.keys(VENN_DIAGRAM_SUBTOPIC_BUNDLES).length, 5);
  assert.equal(ALL_VENN_DIAGRAM_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_VENN_DIAGRAM_PYQS.length, 20);
  assert.equal(
    resolveVennDiagramSubtopicKey('01_Reasoning_Ability/02_Logical_Reasoning/Venn_Diagram/geometric_region_counting_analysis'),
    'geometric_region_counting_analysis'
  );
  assert.equal(
    resolveVennDiagramSubtopicKey('01_Reasoning_Ability/02_Logical_Reasoning/Syllogism/Basic_Categorical_and_Venn'),
    null
  );
  assert.deepEqual(
    resolveTagsForCourseNode('01_Reasoning_Ability/02_Logical_Reasoning/Venn_Diagram/set_cardinality_inclusion_exclusion'),
    ['venn-diagram', 'venn-set-cardinality', 'venn-diagram-format']
  );

  const chapterSequences = compileVisualSequences('Venn Diagram', {
    id: '1eb9d210-1ce5-54be-b4cf-e4175f5f857e',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.02.03',
    slug: 'Venn_Diagram',
    title: 'Venn Diagram',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Venn_Diagram',
    description: '',
    difficulty: 'medium' as const,
    display_order: 22,
    is_published: true,
  });
  assert.equal(chapterSequences.length, 8);
  assert.ok(chapterSequences.some((s) => s.content.caseExplorer?.cases?.length === 4));

  for (const [key, bundle] of Object.entries(VENN_DIAGRAM_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: '1eb9d210-1ce5-54be-b4cf-e4175f5f857e',
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);

    assert.equal(sequences.length, 8, `${key} should compile 8 slides`);
    assert.equal(tasks.length, 4, `${key} should compile 4 interactive tasks`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(getVennDiagramQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect, true);
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(getVennDiagramQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect, true);
    }
  }
});

test('Statement Conclusion - All 5 Subtopics, Interactive Lessons & 80 Questions Verified', async () => {
  const {
    STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES,
    ALL_STATEMENT_CONCLUSION_PRACTICE_QUESTIONS,
    ALL_STATEMENT_CONCLUSION_PYQS,
    resolveStatementConclusionSubtopicKey,
    getStatementConclusionQuestionEvaluation,
  } = await import('../src/lib/lms/statement-conclusion-data');
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const { resolveTagsForCourseNode } = await import('../src/lib/question-bank/tags');

  assert.equal(Object.keys(STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES).length, 5);
  assert.equal(ALL_STATEMENT_CONCLUSION_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_STATEMENT_CONCLUSION_PYQS.length, 20);
  assert.equal(
    resolveStatementConclusionSubtopicKey(
      '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Conclusion/direct_implication_and_restatement'
    ),
    'direct_implication_and_restatement'
  );
  assert.equal(
    resolveStatementConclusionSubtopicKey('01_Reasoning_Ability/04_Critical_Reasoning/Conclusion'),
    null
  );
  assert.deepEqual(
    resolveTagsForCourseNode(
      '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Conclusion/either_or_and_dual_negation_conclusions'
    ),
    ['statement-conclusion', 'sc-either-or', 'statement-conclusion-format']
  );

  const chapterSequences = compileVisualSequences('Statement Conclusion', {
    id: '8cc15e2e-b493-5220-87b4-4bb3b1beb17f',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.02.04',
    slug: 'Statement_Conclusion',
    title: 'Statement Conclusion',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Conclusion',
    description: '',
    difficulty: 'medium' as const,
    display_order: 23,
    is_published: true,
  });
  assert.equal(chapterSequences.length, 8);
  assert.ok(chapterSequences.some((s) => s.content.caseExplorer?.cases?.length === 4));

  for (const [key, bundle] of Object.entries(STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: '8cc15e2e-b493-5220-87b4-4bb3b1beb17f',
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);

    assert.equal(sequences.length, 8, `${key} should compile 8 slides`);
    assert.equal(tasks.length, 4, `${key} should compile 4 interactive tasks`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(
        getStatementConclusionQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect,
        true
      );
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(
        getStatementConclusionQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect,
        true
      );
    }
  }
});

test('Statement Assumption - All 5 Subtopics, Interactive Lessons & 80 Questions Verified', async () => {
  const {
    STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES,
    ALL_STATEMENT_ASSUMPTION_PRACTICE_QUESTIONS,
    ALL_STATEMENT_ASSUMPTION_PYQS,
    resolveStatementAssumptionSubtopicKey,
    getStatementAssumptionQuestionEvaluation,
  } = await import('../src/lib/lms/statement-assumption-data');
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const { resolveTagsForCourseNode } = await import('../src/lib/question-bank/tags');

  assert.equal(Object.keys(STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES).length, 5);
  assert.equal(ALL_STATEMENT_ASSUMPTION_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_STATEMENT_ASSUMPTION_PYQS.length, 20);
  assert.equal(
    resolveStatementAssumptionSubtopicKey(
      '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Assumption/negation_test_and_implicit_presuppositions'
    ),
    'negation_test_and_implicit_presuppositions'
  );
  assert.equal(
    resolveStatementAssumptionSubtopicKey('01_Reasoning_Ability/04_Critical_Reasoning/Assumption_Identification'),
    null
  );
  assert.deepEqual(
    resolveTagsForCourseNode(
      '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Assumption/advertisements_appeals_and_warnings'
    ),
    ['statement-assumption', 'sa-ads-notices', 'statement-assumption-format']
  );

  const chapterSequences = compileVisualSequences('Statement Assumption', {
    id: '48541e87-390d-53b6-accf-77ed3439e356',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.02.05',
    slug: 'Statement_Assumption',
    title: 'Statement Assumption',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Assumption',
    description: '',
    difficulty: 'medium' as const,
    display_order: 24,
    is_published: true,
  });
  assert.equal(chapterSequences.length, 8);
  assert.ok(chapterSequences.some((s) => s.content.caseExplorer?.cases?.length === 4));

  for (const [key, bundle] of Object.entries(STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: '48541e87-390d-53b6-accf-77ed3439e356',
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);

    assert.equal(sequences.length, 8, `${key} should compile 8 slides`);
    assert.equal(tasks.length, 4, `${key} should compile 4 interactive tasks`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(
        getStatementAssumptionQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect,
        true
      );
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(
        getStatementAssumptionQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect,
        true
      );
    }
  }
});

test('Statement Argument - All 5 Subtopics, Interactive Lessons & 80 Questions Verified', async () => {
  const {
    STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES,
    ALL_STATEMENT_ARGUMENT_PRACTICE_QUESTIONS,
    ALL_STATEMENT_ARGUMENT_PYQS,
    resolveStatementArgumentSubtopicKey,
    getStatementArgumentQuestionEvaluation,
  } = await import('../src/lib/lms/statement-argument-data');
  const { compileVisualSequences, compileInteractiveTasks } = await import(
    '../src/components/lms/session/session-data'
  );
  const { resolveTagsForCourseNode } = await import('../src/lib/question-bank/tags');

  assert.equal(Object.keys(STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES).length, 5);
  assert.equal(ALL_STATEMENT_ARGUMENT_PRACTICE_QUESTIONS.length, 60);
  assert.equal(ALL_STATEMENT_ARGUMENT_PYQS.length, 20);
  assert.equal(
    resolveStatementArgumentSubtopicKey(
      '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Argument/strong_vs_weak_argument_fundamentals'
    ),
    'strong_vs_weak_argument_fundamentals'
  );
  assert.equal(
    resolveStatementArgumentSubtopicKey('01_Reasoning_Ability/04_Critical_Reasoning/Argument_Evaluation'),
    null
  );
  assert.deepEqual(
    resolveTagsForCourseNode(
      '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Argument/ambiguous_superlative_and_bandwagon_fallacies'
    ),
    ['statement-argument', 'sarg-fallacies', 'statement-argument-format']
  );

  const chapterSequences = compileVisualSequences('Statement Argument', {
    id: 'bc790a8b-2504-5981-97c2-1d41b3f0dd7c',
    course_id: null,
    parent_id: null,
    course_branch: '01_Reasoning_Ability',
    serial_number: '01.02.06',
    slug: 'Statement_Argument',
    title: 'Statement Argument',
    node_type: 'chapter' as const,
    depth: 3,
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Argument',
    description: '',
    difficulty: 'medium' as const,
    display_order: 25,
    is_published: true,
  });
  assert.equal(chapterSequences.length, 8);
  assert.ok(chapterSequences.some((s) => s.content.caseExplorer?.cases?.length === 4));

  for (const [key, bundle] of Object.entries(STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES)) {
    const node = {
      id: bundle.nodeId,
      course_id: null,
      parent_id: 'bc790a8b-2504-5981-97c2-1d41b3f0dd7c',
      course_branch: '01_Reasoning_Ability',
      serial_number: bundle.serialNumber,
      slug: bundle.slug,
      title: bundle.title,
      node_type: 'topic' as const,
      depth: 4,
      path: bundle.path,
      description: bundle.summary,
      difficulty: 'medium' as const,
      display_order: 1,
      is_published: true,
    };
    const sequences = compileVisualSequences(bundle.title, node);
    const tasks = compileInteractiveTasks(bundle.title, node);

    assert.equal(sequences.length, 8, `${key} should compile 8 slides`);
    assert.equal(tasks.length, 4, `${key} should compile 4 interactive tasks`);
    assert.ok(sequences.some((s) => s.type === 'exam_trap'), `${key} needs exam_trap`);
    assert.ok(sequences.some((s) => s.type === 'active_recall'), `${key} needs active_recall`);
    assert.equal(bundle.practiceQuestions.length, 12);
    assert.equal(bundle.pyqs.length, 4);

    for (const q of bundle.practiceQuestions) {
      assert.equal(
        getStatementArgumentQuestionEvaluation(q.id, q.correct_option_id)?.isCorrect,
        true
      );
    }
    for (const p of bundle.pyqs) {
      assert.ok(p.correct_option_id);
      assert.equal(
        getStatementArgumentQuestionEvaluation(p.id, p.correct_option_id)?.isCorrect,
        true
      );
    }
  }
});
