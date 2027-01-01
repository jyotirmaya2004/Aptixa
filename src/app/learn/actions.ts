'use server';

import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { getQuestionById } from '@/lib/question-bank/service';
import {
  getUserProgressStore,
  saveUserProgressStore,
} from '@/lib/lms/user-progress';
import { getWordAnalogyQuestionEvaluation } from '@/lib/lms/word-analogy-data';
import { getAnalogySubtopicQuestionEvaluation } from '@/lib/lms/analogy-subtopics-data';
import { getClassificationQuestionEvaluation } from '@/lib/lms/classification-data';
import { getSeriesQuestionEvaluation } from '@/lib/lms/series-completion-data';
import { getCodingQuestionEvaluation } from '@/lib/lms/coding-decoding-data';
import { getAlphabetQuestionEvaluation } from '@/lib/lms/alphabet-test-data';
import { getWordFormationQuestionEvaluation } from '@/lib/lms/word-formation-data';
import { getDictionaryOrderQuestionEvaluation } from '@/lib/lms/dictionary-order-data';
import { getMathOpsQuestionEvaluation } from '@/lib/lms/mathematical-operations-data';
import { getBloodRelationsQuestionEvaluation } from '@/lib/lms/blood-relations-data';
import { getDirectionDistanceQuestionEvaluation } from '@/lib/lms/direction-distance-data';
import { getRankingOrderQuestionEvaluation } from '@/lib/lms/ranking-order-data';
import { getLogicalSequenceQuestionEvaluation } from '@/lib/lms/logical-sequence-data';
import { getSyllogismQuestionEvaluation } from '@/lib/lms/syllogism-data';
import { getInequalityQuestionEvaluation } from '@/lib/lms/inequality-data';
import { getVennDiagramQuestionEvaluation } from '@/lib/lms/venn-diagram-data';
import { getStatementConclusionQuestionEvaluation } from '@/lib/lms/statement-conclusion-data';
import { getStatementAssumptionQuestionEvaluation } from '@/lib/lms/statement-assumption-data';
import { getStatementArgumentQuestionEvaluation } from '@/lib/lms/statement-argument-data';
import { getStatementInferenceQuestionEvaluation } from '@/lib/lms/statement-inference-data';
import { getCauseEffectQuestionEvaluation } from '@/lib/lms/cause-effect-data';
import { getAssertionReasonQuestionEvaluation } from '@/lib/lms/assertion-reason-data';
import { getCourseOfActionQuestionEvaluation } from '@/lib/lms/course-of-action-data';
import { getLogicalConsistencyQuestionEvaluation } from '@/lib/lms/logical-consistency-data';
import { calculateSM2 } from '@/lib/lms/spaced-repetition';

export interface ActionResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PracticeEvaluationPayload {
  isCorrect: boolean;
  explanation: string | null;
  solution: string | null;
  correctOptionId: string;
  correctOptionIds?: string[];
}

function evaluateLocalLmsQuestion(questionId: string, selectedOptionId: string) {
  return (
    getWordAnalogyQuestionEvaluation(questionId, selectedOptionId) ||
    getAnalogySubtopicQuestionEvaluation(questionId, selectedOptionId) ||
    getClassificationQuestionEvaluation(questionId, selectedOptionId) ||
    getSeriesQuestionEvaluation(questionId, selectedOptionId) ||
    getCodingQuestionEvaluation(questionId, selectedOptionId) ||
    getAlphabetQuestionEvaluation(questionId, selectedOptionId) ||
    getWordFormationQuestionEvaluation(questionId, selectedOptionId) ||
    getDictionaryOrderQuestionEvaluation(questionId, selectedOptionId) ||
    getMathOpsQuestionEvaluation(questionId, selectedOptionId) ||
    getBloodRelationsQuestionEvaluation(questionId, selectedOptionId) ||
    getDirectionDistanceQuestionEvaluation(questionId, selectedOptionId) ||
    getRankingOrderQuestionEvaluation(questionId, selectedOptionId) ||
    getLogicalSequenceQuestionEvaluation(questionId, selectedOptionId) ||
    getSyllogismQuestionEvaluation(questionId, selectedOptionId) ||
    getInequalityQuestionEvaluation(questionId, selectedOptionId) ||
    getVennDiagramQuestionEvaluation(questionId, selectedOptionId) ||
    getStatementConclusionQuestionEvaluation(questionId, selectedOptionId) ||
    getStatementAssumptionQuestionEvaluation(questionId, selectedOptionId) ||
    getStatementArgumentQuestionEvaluation(questionId, selectedOptionId) ||
    getStatementInferenceQuestionEvaluation(questionId, selectedOptionId) ||
    getCauseEffectQuestionEvaluation(questionId, selectedOptionId) ||
    getAssertionReasonQuestionEvaluation(questionId, selectedOptionId) ||
    getCourseOfActionQuestionEvaluation(questionId, selectedOptionId) ||
    getLogicalConsistencyQuestionEvaluation(questionId, selectedOptionId)
  );
}

/**
 * Record student progress on a lesson into local JSON storage.
 */
function upsertMistake(
  store: Awaited<ReturnType<typeof getUserProgressStore>>,
  questionId: string,
  wrongOptionId: string,
  now: string
): void {
  const mIdx = store.mistakes.findIndex((m) => m.question_id === questionId);
  const mistakeRecord = {
    question_id: questionId,
    wrong_option_id: wrongOptionId,
    mistake_category: 'conceptual',
    last_reviewed_at: now,
  };
  if (mIdx >= 0) {
    store.mistakes[mIdx] = mistakeRecord;
  } else {
    store.mistakes.push(mistakeRecord);
  }
}

function upsertTopicProgress(
  store: Awaited<ReturnType<typeof getUserProgressStore>>,
  lessonId: string | undefined,
  isCorrectAttempt: boolean | null
): void {
  if (!lessonId) return;
  const idx = store.topicProgress.findIndex(
    (t) => t.course_node_id === lessonId || t.id === lessonId
  );
  const lower = lessonId.toLowerCase();
  const discipline =
    lower.includes('quant') || lower.includes('02_quantitative')
      ? 'Quantitative Aptitude'
      : lower.includes('reason') || lower.includes('01_reasoning')
        ? 'Reasoning Ability'
        : 'Curriculum';
  const cleanTitle = lessonId
    .split('/')
    .pop()!
    .replace(/^lesson-/i, '')
    .replace(/^\d+_/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  if (idx >= 0) {
    const existing = store.topicProgress[idx]!;
    const totalAttempted =
      existing.total_attempted + (isCorrectAttempt === null ? 0 : 1);
    const correctCount =
      existing.correct_count + (isCorrectAttempt === true ? 1 : 0);
    const masteryScore =
      totalAttempted > 0
        ? Math.round((correctCount / totalAttempted) * 100)
        : Math.max(existing.mastery_score, 25);

    store.topicProgress[idx] = {
      ...existing,
      total_attempted: totalAttempted,
      correct_count: correctCount,
      mastery_score: masteryScore,
    };
  } else {
    const totalAttempted = isCorrectAttempt === null ? 0 : 1;
    const correctCount = isCorrectAttempt === true ? 1 : 0;
    store.topicProgress.push({
      id: lessonId,
      course_node_id: lessonId,
      title: cleanTitle || lessonId,
      path: lessonId,
      discipline,
      mastery_score: totalAttempted > 0 ? Math.round((correctCount / totalAttempted) * 100) : 25,
      total_attempted: totalAttempted,
      correct_count: correctCount,
    });
  }
}

const NonEmptyIdSchema = z.string().trim().min(1);
const NonNegativeNumberSchema = z.number().finite().min(0).default(0);
const SaveStudyPlanInputSchema = z.object({
  targetExam: z.string().trim().min(1, 'Target exam is required.'),
  dailyHours: z.number().finite().positive('Daily hours must be greater than 0.').max(24),
  focusBranches: z.array(z.string().trim().min(1)).default([]),
});

export async function recordLessonProgressAction(
  lessonId: string,
  timeSpentSeconds: number,
  isCompleted: boolean = false
): Promise<ActionResponse> {
  try {
    if (!NonEmptyIdSchema.safeParse(lessonId).success) {
      return { success: false, error: 'Invalid lesson identifier.' };
    }
    const parsedTime = NonNegativeNumberSchema.safeParse(timeSpentSeconds);
    const validTimeSeconds = parsedTime.success ? parsedTime.data : 0;
    const store = await getUserProgressStore();
    const now = new Date().toISOString();
    const safeSeconds = Math.floor(validTimeSeconds);
    const status = isCompleted ? 'completed' : 'in_progress';
    const existingIdx = store.lessonProgress.findIndex(
      (p) => p.lesson_id === lessonId
    );

    if (existingIdx >= 0) {
      const existing = store.lessonProgress[existingIdx]!;
      store.lessonProgress[existingIdx] = {
        ...existing,
        status: existing.status === 'completed' ? 'completed' : status,
        time_spent_seconds: (existing.time_spent_seconds || 0) + safeSeconds,
        last_accessed_at: now,
        completed_at: isCompleted ? now : existing.completed_at,
      };
    } else {
      store.lessonProgress.push({
        id: randomUUID(),
        lesson_id: lessonId,
        status,
        time_spent_seconds: safeSeconds,
        last_accessed_at: now,
        completed_at: isCompleted ? now : null,
      });
    }

    upsertTopicProgress(store, lessonId, null);
    await saveUserProgressStore(store);
    return { success: true };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message };
  }
}

/**
 * Submit an answer to a practice question, evaluating correctness on the server via JSON store.
 */
export async function evaluatePracticeAnswerAction(
  questionId: string,
  selectedOptionId: string,
  timeTakenSeconds: number,
  lessonId?: string
): Promise<ActionResponse<PracticeEvaluationPayload>> {
  try {
    if (!NonEmptyIdSchema.safeParse(questionId).success) {
      return { success: false, error: 'Invalid question identifier.' };
    }
    const bankQuestion = await getQuestionById(questionId, true);
    const correctOptionIds = bankQuestion?.correct_answers || [];

    if (correctOptionIds.length === 0) {
      const localEval = evaluateLocalLmsQuestion(questionId, selectedOptionId);
      if (localEval) {
        if (selectedOptionId) {
          const store = await getUserProgressStore();
          const now = new Date().toISOString();
          store.questionAttempts.push({
            id: randomUUID(),
            question_id: questionId,
            lesson_id: lessonId || null,
            selected_option_id: selectedOptionId,
            is_correct: localEval.isCorrect,
            time_taken_seconds: timeTakenSeconds,
            created_at: now,
          });
          if (!localEval.isCorrect) {
            upsertMistake(store, questionId, selectedOptionId, now);
          }
          upsertTopicProgress(store, lessonId, localEval.isCorrect);
          await saveUserProgressStore(store);
        }
        return {
          success: true,
          data: {
            ...localEval,
            solution: null,
            correctOptionIds: [localEval.correctOptionId],
          },
        };
      }
      return { success: false, error: 'Question answer key not found' };
    }

    const primaryCorrectId = correctOptionIds[0] || '';
    const selectedIds = selectedOptionId.includes(',')
      ? selectedOptionId.split(',').map((s) => s.trim()).filter(Boolean)
      : [selectedOptionId];
    const isCorrect =
      selectedIds.length === correctOptionIds.length &&
      correctOptionIds.every((id) => selectedIds.includes(id));

    if (selectedIds[0]) {
      const selectedSerialized = selectedIds.join(',');
      const store = await getUserProgressStore();
      const now = new Date().toISOString();
      store.questionAttempts.push({
        id: randomUUID(),
        question_id: questionId,
        lesson_id: lessonId || null,
        selected_option_id: selectedSerialized,
        is_correct: isCorrect,
        time_taken_seconds: Math.max(0, Math.floor(timeTakenSeconds || 0)),
        created_at: now,
      });

      if (!isCorrect) {
        upsertMistake(store, questionId, selectedSerialized, now);
      }
      upsertTopicProgress(store, lessonId, isCorrect);
      await saveUserProgressStore(store);
    }

    return {
      success: true,
      data: {
        isCorrect,
        explanation: bankQuestion?.explanation?.explanation || null,
        solution: bankQuestion?.explanation?.solution || null,
        correctOptionId: primaryCorrectId,
        correctOptionIds,
      },
    };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message };
  }
}

/**
 * Evaluate a full Test Mode submission on the server without exposing answer keys prematurely.
 */
export async function evaluateTestBatchAction(
  submissions: Array<{ questionId: string; selectedOptionId: string | null; timeTakenSeconds?: number }>,
  lessonId?: string
): Promise<ActionResponse<Record<string, PracticeEvaluationPayload>>> {
  try {
    const questionIds = submissions.map((s) => s.questionId).filter(Boolean);
    if (questionIds.length === 0) {
      return { success: true, data: {} };
    }

    const results: Record<string, PracticeEvaluationPayload> = {};
    const store = await getUserProgressStore();
    const now = new Date().toISOString();
    let hasNewAttempts = false;

    for (const sub of submissions) {
      const bankQuestion = await getQuestionById(sub.questionId, true);
      const dbCorrectIds = bankQuestion?.correct_answers || [];
      const timeTaken = Math.max(0, Math.floor(sub.timeTakenSeconds || 0));

      if (dbCorrectIds.length > 0) {
        const selectedIds = sub.selectedOptionId
          ? sub.selectedOptionId.split(',').map((s) => s.trim()).filter(Boolean)
          : [];
        const isCorrect =
          selectedIds.length === dbCorrectIds.length &&
          dbCorrectIds.every((id) => selectedIds.includes(id));

        results[sub.questionId] = {
          isCorrect,
          explanation: bankQuestion?.explanation?.explanation || null,
          solution: bankQuestion?.explanation?.solution || null,
          correctOptionId: dbCorrectIds[0] || '',
          correctOptionIds: dbCorrectIds,
        };

        if (selectedIds.length > 0) {
          const selectedSerialized = selectedIds.join(',');
          store.questionAttempts.push({
            id: randomUUID(),
            question_id: sub.questionId,
            lesson_id: lessonId || null,
            selected_option_id: selectedSerialized,
            is_correct: isCorrect,
            time_taken_seconds: timeTaken,
            created_at: now,
          });
          if (!isCorrect) {
            upsertMistake(store, sub.questionId, selectedSerialized, now);
          }
          upsertTopicProgress(store, lessonId, isCorrect);
          hasNewAttempts = true;
        }
      } else {
        const localEval = evaluateLocalLmsQuestion(
          sub.questionId,
          sub.selectedOptionId || ''
        );
        if (localEval) {
          const isCorrect = Boolean(sub.selectedOptionId && localEval.isCorrect);
          results[sub.questionId] = {
            ...localEval,
            isCorrect,
            solution: null,
            correctOptionIds: [localEval.correctOptionId],
          };
          if (sub.selectedOptionId) {
            store.questionAttempts.push({
              id: randomUUID(),
              question_id: sub.questionId,
              lesson_id: lessonId || null,
              selected_option_id: sub.selectedOptionId,
              is_correct: isCorrect,
              time_taken_seconds: timeTaken,
              created_at: now,
            });
            if (!isCorrect) {
              upsertMistake(store, sub.questionId, sub.selectedOptionId, now);
            }
            upsertTopicProgress(store, lessonId, isCorrect);
            hasNewAttempts = true;
          }
        }
      }
    }

    if (hasNewAttempts) {
      await saveUserProgressStore(store);
    }

    return { success: true, data: results };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message };
  }
}

/**
 * Toggle bookmark for a lesson, block, method, trick, or question.
 */
export async function toggleBookmarkAction(
  entityType: 'lesson' | 'block' | 'method' | 'trick' | 'question',
  entityId: string,
  note?: string
): Promise<ActionResponse<{ isBookmarked: boolean }>> {
  try {
    const store = await getUserProgressStore();
    const existingIdx = store.bookmarks.findIndex(
      (b) => b.entity_type === entityType && b.entity_id === entityId
    );

    if (existingIdx >= 0) {
      store.bookmarks.splice(existingIdx, 1);
      await saveUserProgressStore(store);
      return { success: true, data: { isBookmarked: false } };
    }

    store.bookmarks.push({
      id: randomUUID(),
      entity_type: entityType,
      entity_id: entityId,
      note: note || null,
      created_at: new Date().toISOString(),
    });
    await saveUserProgressStore(store);
    return { success: true, data: { isBookmarked: true } };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message };
  }
}

/**
 * Update SuperMemo-2 Spaced Repetition Schedule for a concept/lesson.
 */
export async function updateRevisionScheduleAction(
  courseNodeId: string,
  lessonId: string,
  quality: number
): Promise<ActionResponse> {
  try {
    const store = await getUserProgressStore();
    const existingIdx = store.revisionSchedules.findIndex(
      (r) => r.lesson_id === lessonId
    );
    const current = existingIdx >= 0 ? store.revisionSchedules[existingIdx] : undefined;

    const sm2 = calculateSM2({
      quality,
      repetitionNumber: current?.repetition_number ?? 0,
      intervalDays: current?.interval_days ?? 1,
      easeFactor: current?.ease_factor ? Number(current.ease_factor) : 2.5,
    });

    const record = {
      course_node_id: courseNodeId,
      lesson_id: lessonId,
      next_review_at: sm2.nextReviewAt.toISOString(),
      interval_days: sm2.intervalDays,
      ease_factor: sm2.easeFactor,
      repetition_number: sm2.repetitionNumber,
      last_reviewed_at: new Date().toISOString(),
    };

    if (existingIdx >= 0) {
      store.revisionSchedules[existingIdx] = record;
    } else {
      store.revisionSchedules.push(record);
    }

    await saveUserProgressStore(store);
    return { success: true };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message };
  }
}

export interface TreeNodeItem {
  id: string;
  serialNumber: string;
  slug: string;
  title: string;
  path: string;
  nodeType: string;
  depth: number;
  hasChildren: boolean;
  parentId: string | null;
}

/**
 * Update user flashcard progress using SuperMemo-2 (SM-2) algorithm.
 */
export async function updateFlashcardSM2Action(
  flashcardItemId: string,
  quality: number
): Promise<ActionResponse<{ nextReviewAt: string }>> {
  try {
    const store = await getUserProgressStore();
    const existingIdx = store.flashcardProgress.findIndex(
      (p) => p.flashcard_item_id === flashcardItemId
    );
    const existing = existingIdx >= 0 ? store.flashcardProgress[existingIdx] : undefined;

    const sm2Result = calculateSM2({
      quality,
      repetitionNumber: existing?.repetition_number || 0,
      intervalDays: existing?.interval_days || 1,
      easeFactor: existing?.ease_factor || 2.5,
    });

    const record = {
      id: existing?.id || randomUUID(),
      flashcard_item_id: flashcardItemId,
      repetition_number: sm2Result.repetitionNumber,
      interval_days: sm2Result.intervalDays,
      ease_factor: sm2Result.easeFactor,
      next_review_at: sm2Result.nextReviewAt.toISOString(),
      last_reviewed_at: new Date().toISOString(),
      total_reviews: (existing?.total_reviews || 0) + 1,
    };

    if (existingIdx >= 0) {
      store.flashcardProgress[existingIdx] = record;
    } else {
      store.flashcardProgress.push(record);
    }

    await saveUserProgressStore(store);
    return { success: true, data: { nextReviewAt: sm2Result.nextReviewAt.toISOString() } };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message };
  }
}

/**
 * Toggle completion status of a daily study plan session.
 */
export async function toggleStudySessionCompleteAction(
  sessionId: string,
  isCompleted: boolean
): Promise<ActionResponse> {
  try {
    const store = await getUserProgressStore();
    const session = store.studyPlanSessions.find((s) => s.id === sessionId);
    if (session) {
      session.is_completed = isCompleted;
      session.completed_at = isCompleted ? new Date().toISOString() : null;
      await saveUserProgressStore(store);
    }
    return { success: true };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message };
  }
}

/**
 * Create or save an interleaved strategic study plan for a target exam.
 */
export async function saveStudyPlanAction(
  targetExam: string,
  dailyHours: number,
  focusBranches: string[]
): Promise<ActionResponse<{ planId: string }>> {
  try {
    const validated = SaveStudyPlanInputSchema.safeParse({
      targetExam,
      dailyHours,
      focusBranches,
    });
    if (!validated.success) {
      return {
        success: false,
        error: validated.error.issues[0]?.message ?? 'Invalid study plan parameters.',
      };
    }
    const cleanTargetExam = validated.data.targetExam;
    const cleanDailyHours = validated.data.dailyHours;
    const cleanFocusBranches = validated.data.focusBranches;

    const store = await getUserProgressStore();
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + 30);

    const planId = randomUUID();
    const startStr = startDate.toISOString().split('T')[0] || '';
    const endStr = endDate.toISOString().split('T')[0] || '';

    for (const plan of store.studyPlans) {
      plan.is_active = false;
    }

    store.studyPlans.push({
      id: planId,
      plan_name: `${cleanTargetExam} Mastery Plan`,
      target_exam: cleanTargetExam,
      start_date: startStr,
      end_date: endStr,
      daily_hours: cleanDailyHours,
      is_active: true,
      created_at: new Date().toISOString(),
    });

    const { buildInterleavedStudySchedule } = await import('@/lib/lms/study-plan');
    const sessions = buildInterleavedStudySchedule(planId, {
      targetExam: cleanTargetExam,
      dailyHours: cleanDailyHours,
      startDate: startStr,
      endDate: endStr,
      focusBranchSlugs: cleanFocusBranches,
    });

    for (const s of sessions) {
      store.studyPlanSessions.push({
        id: randomUUID(),
        plan_id: planId,
        course_node_id: s.course_node_id ?? null,
        lesson_id: s.lesson_id ?? null,
        scheduled_date: s.scheduled_date,
        node_title: s.node_title,
        node_path: s.node_path,
        session_type: s.session_type,
        duration_minutes: s.duration_minutes,
        is_completed: false,
        completed_at: null,
      });
    }

    await saveUserProgressStore(store);
    return { success: true, data: { planId } };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message };
  }
}
