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
  assert.ok(compileVisualSequences('Alphabet Test', alphabetChapter).length >= 6);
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
    assert.ok(sequences.length >= 6, `Expected sequences for ${bundle.title}`);
    assert.equal(tasks.length, 4, `Expected 4 interactive tasks for ${bundle.title}`);
    assert.ok(sequences.some((s) => Boolean(s.content.caseExplorer?.cases.length)), `${key} needs caseExplorer`);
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
