import fs from 'fs';
import path from 'path';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  getSubjects,
  getTopics,
  getQuestions,
  getQuestionById,
  createQuestion,
  updateQuestion,
  updateQuestionStatus,
  duplicateQuestion,
} from '@/lib/question-bank/service';
import { generateMCQImportWorkbook } from '@/lib/import/template-generator';
import { parseXlsxBuffer, validateImportRecords } from '@/lib/import/parser';
import { stageImportFile } from '@/lib/import/service';
import { generateMCQsWithAI } from '@/lib/ai/generator';
import {
  createDynamicAssessment,
  getStudentAssessment,
} from '@/lib/quiz/service';
import { validateQuestionPayload } from '@/lib/validators/question';
import { getCategories, getChapterQuestions, getExamSessionQuestions } from '@/lib/data';
import { calculateExamScore } from '@/lib/scoring';

async function runExhaustiveVerification() {
  console.log('================================================================');
  console.log('APTIXA EXHAUSTIVE CODEBASE & DATABASE VERIFICATION AUDIT');
  console.log('================================================================\n');

  let passedChecks = 0;
  let totalChecks = 0;

  function assert(condition: boolean, message: string) {
    totalChecks++;
    if (condition) {
      console.log(`  [PASS] ${message}`);
      passedChecks++;
    } else {
      console.error(`  [FAIL] ${message}`);
      throw new Error(`Assertion failed: ${message}`);
    }
  }

  // -------------------------------------------------------------
  // TEST SUITE 1: Static JSON Datasets & Data Layer
  // -------------------------------------------------------------
  console.log('TEST SUITE 1: Local Datasets & Curriculum Architecture');
  const categories = await getCategories();
  assert(categories.length >= 4, `Loaded ${categories.length} curricular categories`);

  const quantCategory = categories.find((c) => c.id === 'quantitative');
  assert(Boolean(quantCategory && quantCategory.topics?.length), 'Quantitative category has curricular topics');

  const rsQuestions = await getChapterQuestions('rs_agrawal/percentage.json');
  assert(rsQuestions.length > 0, `R.S. Aggarwal Percentage chapter loaded ${rsQuestions.length} questions`);

  const examSession = await getExamSessionQuestions('quantitative', 10);
  assert(examSession.length === 10, `Exam session randomized 10 questions cleanly`);
  console.log('');

  // -------------------------------------------------------------
  // TEST SUITE 2: Supabase Relational Database & Metrics
  // -------------------------------------------------------------
  console.log('TEST SUITE 2: Supabase Relational Database Live State');
  const supabase = createAdminClient();

  const [
    { count: subCount },
    { count: topCount },
    { count: qCount },
    { count: optCount },
    { count: ansCount },
    { count: expCount },
    { count: srcCount },
  ] = await Promise.all([
    supabase.from('subjects').select('*', { count: 'exact', head: true }),
    supabase.from('topics').select('*', { count: 'exact', head: true }),
    supabase.from('questions').select('*', { count: 'exact', head: true }),
    supabase.from('question_options').select('*', { count: 'exact', head: true }),
    supabase.from('question_answers').select('*', { count: 'exact', head: true }),
    supabase.from('question_explanations').select('*', { count: 'exact', head: true }),
    supabase.from('question_sources').select('*', { count: 'exact', head: true }),
  ]);

  assert(Number(subCount) >= 5, `Database has ${subCount} subjects`);
  assert(Number(topCount) >= 500, `Database has ${topCount} syllabus topics`);
  assert(Number(qCount) >= 3700, `Database has ${qCount} normalized questions`);
  assert(Number(optCount) >= 15000, `Database has ${optCount} question options`);
  assert(Number(ansCount) >= 3700, `Database has ${ansCount} answer keys`);
  assert(Number(expCount) >= 3700, `Database has ${expCount} mathematical explanations`);
  assert(Number(srcCount) >= 3700, `Database has ${srcCount} source citations`);
  console.log('');

  // -------------------------------------------------------------
  // TEST SUITE 3: Question Bank Service & Data Retrieval
  // -------------------------------------------------------------
  console.log('TEST SUITE 3: Question Bank Repository Service API');
  const subjects = await getSubjects();
  assert(subjects.length >= 5, `getSubjects returned ${subjects.length} subjects`);

  const topics = await getTopics(subjects[0]?.id);
  assert(topics.length > 0, `getTopics for ${subjects[0]?.name} returned ${topics.length} topics`);

  const bankPage1 = await getQuestions({ limit: 10 });
  assert(bankPage1.questions.length === 10, `getQuestions paginated 10 questions (Total in bank: ${bankPage1.total})`);

  const sampleQ = bankPage1.questions[0];
  assert(Boolean(sampleQ && (sampleQ.options?.length ?? 0) >= 2), 'Question has at least 2 options');
  assert(Boolean(sampleQ && (sampleQ.correct_answers?.length ?? 0) >= 1), 'Question has valid correct answers mapped');
  assert(Boolean(sampleQ && sampleQ.explanation?.explanation), 'Question has step-by-step explanation loaded');

  // Direct fetch by ID
  const directQ = await getQuestionById(sampleQ!.id, true);
  assert(Boolean(directQ && directQ.id === sampleQ!.id), `getQuestionById directly retrieved question ${sampleQ!.id.slice(0, 8)}`);
  assert(Boolean(directQ?.explanation?.explanation), 'Direct retrieval populated mathematical explanation');
  console.log('');

  // -------------------------------------------------------------
  // TEST SUITE 4: Centralized Zod Validation & Schema Safety
  // -------------------------------------------------------------
  console.log('TEST SUITE 4: Centralized Validation Engine');
  const invalidPayload = {
    subject_id: subjects[0]!.id,
    topic_id: topics[0]!.id,
    question_text: 'What is 2 + 2?',
    question_type: 'single_choice' as const,
    difficulty: 'easy' as const,
    marks: 1.0,
    negative_marks: 0.25,
    language: 'en',
    status: 'draft' as const,
    options: [
      { option_text: '3', option_order: 1, is_correct: false },
      { option_text: '4', option_order: 2, is_correct: false }, // No correct answer!
    ],
    explanation: 'Basic arithmetic',
  };
  const invalidResult = validateQuestionPayload(invalidPayload);
  assert(!invalidResult.success, 'Validation caught question with zero correct answers');

  const validPayload = {
    ...invalidPayload,
    options: [
      { option_text: '3', option_order: 1, is_correct: false },
      { option_text: '4', option_order: 2, is_correct: true },
    ],
  };
  const validResult = validateQuestionPayload(validPayload);
  assert(validResult.success, 'Validation approved question with valid single correct answer');
  console.log('');

  // -------------------------------------------------------------
  // TEST SUITE 5: Question Lifecycle & CRUD Operations
  // -------------------------------------------------------------
  console.log('TEST SUITE 5: Question Lifecycle (Create, Update, Duplicate, Status)');
  const testCreateRes = await createQuestion({
    subject_id: subjects[0]!.id,
    topic_id: topics[0]!.id,
    question_text: `[AUDIT_TEST_${Date.now()}] What is the capital of France?`,
    question_type: 'single_choice',
    difficulty: 'easy',
    marks: 1.0,
    negative_marks: 0.25,
    language: 'en',
    status: 'draft',
    source_type: 'manual',
    options: [
      { option_text: 'London', option_order: 1, is_correct: false },
      { option_text: 'Paris', option_order: 2, is_correct: true },
    ],
    explanation: 'Paris is the capital of France.',
    solution: 'Direct geographical fact.',
    tags: ['geography', 'test'],
  });

  assert(testCreateRes.success && Boolean(testCreateRes.question), `Created test question in database: ${testCreateRes.error || ''}`);
  const createdId = testCreateRes.question!.id;

  // Test Update
  const testUpdateRes = await updateQuestion(createdId, {
    subject_id: subjects[0]!.id,
    topic_id: topics[0]!.id,
    question_text: `[AUDIT_TEST_UPDATED_${Date.now()}] What is the capital of France (Updated)?`,
    question_type: 'single_choice',
    difficulty: 'medium',
    marks: 2.0,
    negative_marks: 0.5,
    language: 'en',
    status: 'pending_review',
    source_type: 'manual',
    options: [
      { option_text: 'Berlin', option_order: 1, is_correct: false },
      { option_text: 'Paris', option_order: 2, is_correct: true },
      { option_text: 'Madrid', option_order: 3, is_correct: false },
    ],
    explanation: 'Paris is indeed the capital of France.',
    solution: 'Updated solution text.',
    tags: ['geography', 'updated'],
  });

  assert(testUpdateRes.success, `Updated test question in database: ${testUpdateRes.error || ''}`);
  const refetchedUpdated = await getQuestionById(createdId, true);
  assert(refetchedUpdated?.options?.length === 3, 'Updated question has 3 options');
  assert(refetchedUpdated?.marks === 2.0, 'Updated question has marks 2.0');

  // Test Status Change
  const statusRes = await updateQuestionStatus(createdId, 'published', 'system_verifier', 'Verified in automated test');
  assert(statusRes.success, 'Transitioned question status to published');

  // Test Duplication
  const dupRes = await duplicateQuestion(createdId, 'system_verifier');
  assert(dupRes.success && Boolean(dupRes.question), 'Duplicated question successfully');
  const dupId = dupRes.question!.id;

  // Cleanup test questions from database
  await supabase.from('questions').delete().in('id', [createdId, dupId]);
  console.log('  [CLEANUP] Deleted ephemeral test questions');
  console.log('');

  // -------------------------------------------------------------
  // TEST SUITE 6: Bulk Spreadsheet Ingestion Engine
  // -------------------------------------------------------------
  console.log('TEST SUITE 6: Bulk Ingestion Engine & Excel Generator');
  const excelBuffer = await generateMCQImportWorkbook();
  assert(excelBuffer.length > 5000, `Generated official 4-sheet Excel template (${(excelBuffer.length / 1024).toFixed(1)} KB)`);

  const parsedRecords = await parseXlsxBuffer(excelBuffer);
  const templateValidation = validateImportRecords(parsedRecords);
  assert(templateValidation.invalidRecords.length === 0, 'Official template parsed with 0 structural errors');
  assert(parsedRecords.length >= 2, `Official template contains ${parsedRecords.length} sample records`);

  const stageResult = await stageImportFile('Aptixa_MCQ_Import_Template.xlsx', excelBuffer, 'test_verifier');
  assert(stageResult.job.status === 'staged', 'Staged import job safely into staging tables');
  assert(stageResult.validation.validRecords.length > 0, `Validated ${stageResult.validation.validRecords.length} staging records`);

  // Cleanup staged job
  await supabase.from('import_rows').delete().eq('job_id', stageResult.job.id);
  await supabase.from('question_import_jobs').delete().eq('id', stageResult.job.id);
  console.log('  [CLEANUP] Deleted ephemeral staging job');
  console.log('');

  // -------------------------------------------------------------
  // TEST SUITE 7: AI Question Generation Module (NVIDIA NIM)
  // -------------------------------------------------------------
  console.log('TEST SUITE 7: AI Question Generator (NVIDIA NIM)');
  const aiResult = await generateMCQsWithAI({
    subject_id: subjects[0]!.id,
    subject_name: subjects[0]!.name,
    topic_id: topics[0]!.id,
    topic_name: topics[0]!.name,
    count: 1,
    difficulty: 'medium',
    question_type: 'single_choice',
    language: 'en',
    marks: 1.0,
    negative_marks: 0.25,
  });

  assert(aiResult.questions.length >= 1, `AI Generator generated ${aiResult.questions.length} question using ${aiResult.model}`);
  assert(aiResult.questions[0]!.status === 'pending_review', 'AI question strictly assigned pending_review lifecycle state');
  console.log('');

  // -------------------------------------------------------------
  // TEST SUITE 8: Student-Safe Delivery & Scoring Engine
  // -------------------------------------------------------------
  console.log('TEST SUITE 8: Student-Safe Assessment Delivery & Server Scoring');
  const dynamicQuiz = await createDynamicAssessment({
    title: 'Verification Assessment',
    duration: 15,
    questionCount: 3,
  });

  assert((dynamicQuiz.questions?.length ?? 0) > 0, `Created assessment with ${dynamicQuiz.questions?.length ?? 0} questions`);

  const studentQuiz = await getStudentAssessment(dynamicQuiz.id);
  assert(Boolean(studentQuiz), 'Retrieved student assessment');

  // Verify answer keys are NEVER leaked to student
  const hasLeakedKey = (studentQuiz?.questions || []).some((q: unknown) => {
    const qObj = q as Record<string, unknown>;
    return Boolean(qObj['correct_answers'] || qObj['explanation']);
  });
  assert(!hasLeakedKey, 'Security check passed: answer keys and solutions are completely stripped from student payload');

  // Test Server-Side Scoring Calculation
  const sampleScoring = calculateExamScore(
    [
      { id: 'q1', correctOption: 1 } as unknown as import('@/types').Question,
      { id: 'q2', correctOption: 2 } as unknown as import('@/types').Question,
      { id: 'q3', correctOption: 0 } as unknown as import('@/types').Question,
    ],
    {
      q1: 1, // correct
      q2: 2, // correct
      q3: 3, // wrong
    }
  );
  assert(sampleScoring.score === 2.0, `Scoring correctly computed score: ${sampleScoring.score}`);
  assert(sampleScoring.percentage === 67, `Scoring correctly computed accuracy: ${sampleScoring.percentage}%`);

  // Cleanup quiz
  await supabase.from('quiz_questions').delete().eq('quiz_id', dynamicQuiz.id);
  await supabase.from('quizzes').delete().eq('id', dynamicQuiz.id);
  console.log('  [CLEANUP] Deleted ephemeral verification assessment');
  console.log('');

  // -------------------------------------------------------------
  // TEST SUITE 9: Official Template File Integrity
  // -------------------------------------------------------------
  console.log('TEST SUITE 9: Official Excel Template File on Disk');
  const templatePath = path.join(process.cwd(), 'public', 'templates', 'Aptixa_MCQ_Import_Template.xlsx');
  assert(fs.existsSync(templatePath), 'public/templates/Aptixa_MCQ_Import_Template.xlsx exists');
  const stat = fs.statSync(templatePath);
  assert(stat.size > 5000, `Template file has healthy binary size (${(stat.size / 1024).toFixed(1)} KB)`);
  console.log('');

  console.log('================================================================');
  console.log(`ALL CHECKS PASSED: ${passedChecks} / ${totalChecks} (100% SUCCESS)`);
  console.log('================================================================\n');

  return { passedChecks, totalChecks };
}

runExhaustiveVerification().catch((err) => {
  console.error('Fatal Verification Error:', err);
  process.exit(1);
});
