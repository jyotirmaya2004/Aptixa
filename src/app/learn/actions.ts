'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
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

/**
 * Record student progress on a lesson.
 */
export async function recordLessonProgressAction(
  lessonId: string,
  timeSpentSeconds: number,
  isCompleted: boolean = false
): Promise<ActionResponse> {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      // Guest users: graceful pass
      return { success: true };
    }

    const admin = createAdminClient();
    const status = isCompleted ? 'completed' : 'in_progress';
    const completedAt = isCompleted ? new Date().toISOString() : null;

    const { error } = await admin.from('student_lesson_progress').upsert(
      {
        user_id: user.id,
        lesson_id: lessonId,
        status,
        time_spent_seconds: timeSpentSeconds,
        last_accessed_at: new Date().toISOString(),
        completed_at: completedAt,
      },
      { onConflict: 'user_id,lesson_id' }
    );

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message };
  }
}

export interface PracticeEvaluationPayload {
  isCorrect: boolean;
  explanation: string | null;
  solution: string | null;
  correctOptionId: string;
  correctOptionIds?: string[];
}

/**
 * Submit an answer to a practice question, evaluating correctness on the server.
 */
export async function evaluatePracticeAnswerAction(
  questionId: string,
  selectedOptionId: string,
  timeTakenSeconds: number,
  lessonId?: string
): Promise<ActionResponse<PracticeEvaluationPayload>> {
  try {
    const admin = createAdminClient();

    // Query correct answer(s) from server-side database
    const { data: answers, error: ansError } = await admin
      .from('question_answers')
      .select('correct_option_id')
      .eq('question_id', questionId);

    if (ansError || !answers || answers.length === 0) {
      const localEval =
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
        getLogicalConsistencyQuestionEvaluation(questionId, selectedOptionId);
      if (localEval) {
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

    const correctOptionIds = answers.map((a) => a.correct_option_id);
    const primaryCorrectId = correctOptionIds[0] || '';
    // Support comma-separated multi-select answers if passed
    const selectedIds = selectedOptionId.includes(',')
      ? selectedOptionId.split(',').map((s) => s.trim()).filter(Boolean)
      : [selectedOptionId];
    const isCorrect =
      selectedIds.length === correctOptionIds.length &&
      correctOptionIds.every((id) => selectedIds.includes(id));

    // Fetch explanation & solution
    const { data: expl } = await admin
      .from('question_explanations')
      .select('explanation, solution')
      .eq('question_id', questionId)
      .maybeSingle();

    // If authenticated, record student attempt
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user && selectedIds[0]) {
      await admin.from('student_question_attempts').insert({
        user_id: user.id,
        question_id: questionId,
        lesson_id: lessonId || null,
        selected_option_id: selectedIds[0],
        is_correct: isCorrect,
        time_taken_seconds: timeTakenSeconds,
      });

      // If incorrect, log to mistakes table
      if (!isCorrect) {
        await admin.from('student_mistakes').upsert(
          {
            user_id: user.id,
            question_id: questionId,
            wrong_option_id: selectedIds[0],
            mistake_category: 'conceptual',
            last_reviewed_at: new Date().toISOString(),
          },
          { onConflict: 'user_id,question_id' }
        );
      }
    }

    return {
      success: true,
      data: {
        isCorrect,
        explanation: expl?.explanation || null,
        solution: expl?.solution || null,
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
  submissions: Array<{ questionId: string; selectedOptionId: string | null }>,
  lessonId?: string
): Promise<ActionResponse<Record<string, PracticeEvaluationPayload>>> {
  try {
    const admin = createAdminClient();
    const questionIds = submissions.map((s) => s.questionId).filter(Boolean);
    if (questionIds.length === 0) {
      return { success: true, data: {} };
    }

    const [ansRes, expRes] = await Promise.all([
      admin
        .from('question_answers')
        .select('question_id, correct_option_id')
        .in('question_id', questionIds),
      admin
        .from('question_explanations')
        .select('question_id, explanation, solution')
        .in('question_id', questionIds),
    ]);

    const answerMap = new Map<string, string[]>();
    for (const row of ansRes.data || []) {
      const list = answerMap.get(row.question_id) || [];
      list.push(row.correct_option_id);
      answerMap.set(row.question_id, list);
    }

    const explMap = new Map<string, { explanation: string | null; solution: string | null }>();
    for (const row of expRes.data || []) {
      explMap.set(row.question_id, {
        explanation: row.explanation || null,
        solution: row.solution || null,
      });
    }

    const results: Record<string, PracticeEvaluationPayload> = {};
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const attemptRows: Array<Record<string, unknown>> = [];

    for (const sub of submissions) {
      const dbCorrectIds = answerMap.get(sub.questionId);
      const expl = explMap.get(sub.questionId);

      if (dbCorrectIds && dbCorrectIds.length > 0) {
        const selectedIds = sub.selectedOptionId
          ? sub.selectedOptionId.split(',').map((s) => s.trim()).filter(Boolean)
          : [];
        const isCorrect =
          selectedIds.length === dbCorrectIds.length &&
          dbCorrectIds.every((id) => selectedIds.includes(id));

        results[sub.questionId] = {
          isCorrect,
          explanation: expl?.explanation || null,
          solution: expl?.solution || null,
          correctOptionId: dbCorrectIds[0] || '',
          correctOptionIds: dbCorrectIds,
        };

        if (user && selectedIds[0]) {
          attemptRows.push({
            user_id: user.id,
            question_id: sub.questionId,
            lesson_id: lessonId || null,
            selected_option_id: selectedIds[0],
            is_correct: isCorrect,
            time_taken_seconds: 0,
          });
        }
      } else {
        const localEval =
          getWordAnalogyQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getAnalogySubtopicQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getClassificationQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getSeriesQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getCodingQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getAlphabetQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getWordFormationQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getDictionaryOrderQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getMathOpsQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getBloodRelationsQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getDirectionDistanceQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getRankingOrderQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getLogicalSequenceQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getSyllogismQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getInequalityQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getVennDiagramQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getStatementConclusionQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getStatementAssumptionQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getStatementArgumentQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getStatementInferenceQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getCauseEffectQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getAssertionReasonQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getCourseOfActionQuestionEvaluation(sub.questionId, sub.selectedOptionId || '') ||
          getLogicalConsistencyQuestionEvaluation(sub.questionId, sub.selectedOptionId || '');
        if (localEval) {
          results[sub.questionId] = {
            ...localEval,
            isCorrect: Boolean(sub.selectedOptionId && localEval.isCorrect),
            solution: null,
            correctOptionIds: [localEval.correctOptionId],
          };
        }
      }
    }

    if (user && attemptRows.length > 0) {
      await admin.from('student_question_attempts').insert(attemptRows);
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
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { success: false, error: 'Authentication required to bookmark' };
    }

    const admin = createAdminClient();
    const { data: existing } = await admin
      .from('student_bookmarks')
      .select('id')
      .eq('user_id', user.id)
      .eq('entity_type', entityType)
      .eq('entity_id', entityId)
      .maybeSingle();

    if (existing) {
      await admin.from('student_bookmarks').delete().eq('id', existing.id);
      return { success: true, data: { isBookmarked: false } };
    } else {
      await admin.from('student_bookmarks').insert({
        user_id: user.id,
        entity_type: entityType,
        entity_id: entityId,
        note: note || null,
      });
      return { success: true, data: { isBookmarked: true } };
    }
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
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { success: true };
    }

    const admin = createAdminClient();
    const { data: current } = await admin
      .from('student_revision_schedule')
      .select('*')
      .eq('user_id', user.id)
      .eq('lesson_id', lessonId)
      .maybeSingle();

    const currentRep = current?.repetition_number ?? 0;
    const currentInt = current?.interval_days ?? 1;
    const currentEase = current?.ease_factor ? Number(current.ease_factor) : 2.5;

    const sm2 = calculateSM2({
      quality,
      repetitionNumber: currentRep,
      intervalDays: currentInt,
      easeFactor: currentEase,
    });

    await admin.from('student_revision_schedule').upsert({
      user_id: user.id,
      course_node_id: courseNodeId,
      lesson_id: lessonId,
      next_review_at: sm2.nextReviewAt.toISOString(),
      interval_days: sm2.intervalDays,
      ease_factor: sm2.easeFactor,
      repetition_number: sm2.repetitionNumber,
      last_reviewed_at: new Date().toISOString(),
    });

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

export async function fetchChildNodesAction(
  parentId?: string | null,
  branchSlug?: string
): Promise<ActionResponse<TreeNodeItem[]>> {
  try {
    const { loadTaxonomy, getMasterBranches } = await import('@/lib/courses/taxonomy');
    const taxData = loadTaxonomy();

    if (!parentId && !branchSlug) {
      const branches = getMasterBranches();
      return {
        success: true,
        data: branches.map((b) => ({
          id: b.id,
          serialNumber: b.serial_number,
          slug: b.slug,
          title: b.title,
          path: b.path,
          nodeType: b.node_type,
          depth: b.depth,
          hasChildren: true,
          parentId: null,
        })),
      };
    }

    let foundChildren: import('@/lib/courses/taxonomy').CourseNode[] = [];
    if (parentId) {
      // 1. Try finding children by parent_id (excluding units first if chapters/topics exist)
      foundChildren = taxData.flat_nodes.filter(
        (c) => c.parent_id === parentId && c.node_type !== 'unit'
      );
      // 2. If no non-unit children, include delivery units so all modules/subfolders are visible
      if (foundChildren.length === 0) {
        foundChildren = taxData.flat_nodes.filter((c) => c.parent_id === parentId);
      }
      // 3. If parentId was a branch ID or slug, check branches
      if (foundChildren.length === 0) {
        const branch = taxData.branches.find(
          (b) => b.id === parentId || b.slug === parentId || b.path === parentId
        );
        if (branch) {
          foundChildren = taxData.flat_nodes.filter((c) => c.parent_id === branch.id);
        }
      }
    } else if (branchSlug) {
      const branch = taxData.branches.find(
        (b) => b.slug === branchSlug || b.path === branchSlug
      );
      if (branch) {
        foundChildren = taxData.flat_nodes.filter((c) => c.parent_id === branch.id);
      }
    }

    // Determine if child has further subfolders/topics
    const childHasKidsMap = new Map<string, boolean>();
    for (const c of foundChildren) {
      const hasKids =
        taxData.flat_nodes.some((sub) => sub.parent_id === c.id) ||
        Boolean(c.children && c.children.length > 0) ||
        Boolean(c.children_count && c.children_count > 0) ||
        Boolean(c.delivery_units && c.delivery_units.length > 0) ||
        c.node_type === 'branch' ||
        c.node_type === 'subject' ||
        c.node_type === 'chapter';
      childHasKidsMap.set(c.id, hasKids);
    }

    return {
      success: true,
      data: foundChildren.map((c) => ({
        id: c.id,
        serialNumber: c.serial_number,
        slug: c.slug,
        title: c.title,
        path: c.path,
        nodeType: c.node_type,
        depth: c.depth,
        hasChildren: childHasKidsMap.get(c.id) ?? false,
        parentId: c.parent_id,
      })),
    };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message };
  }
}

/**
 * Update user flashcard progress using SuperMemo-2 (SM-2) algorithm.
 */
export async function updateFlashcardSM2Action(
  flashcardItemId: string,
  quality: number
): Promise<ActionResponse<{ nextReviewAt: string }>> {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { success: true, data: { nextReviewAt: new Date().toISOString() } };
    }

    const admin = createAdminClient();
    const { data: existing } = await admin
      .from('user_flashcard_progress')
      .select('*')
      .eq('user_id', user.id)
      .eq('flashcard_item_id', flashcardItemId)
      .maybeSingle();

    const sm2Result = calculateSM2({
      quality,
      repetitionNumber: existing?.repetition_number || 0,
      intervalDays: existing?.interval_days || 1,
      easeFactor: existing?.ease_factor || 2.5,
    });

    const { error } = await admin.from('user_flashcard_progress').upsert(
      {
        user_id: user.id,
        flashcard_item_id: flashcardItemId,
        repetition_number: sm2Result.repetitionNumber,
        interval_days: sm2Result.intervalDays,
        ease_factor: sm2Result.easeFactor,
        next_review_at: sm2Result.nextReviewAt.toISOString(),
        last_reviewed_at: new Date().toISOString(),
        total_reviews: (existing?.total_reviews || 0) + 1,
      },
      { onConflict: 'user_id,flashcard_item_id' }
    );

    if (error) {
      return { success: false, error: error.message };
    }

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
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { success: true };
    }

    const admin = createAdminClient();
    const { error } = await admin
      .from('study_plan_sessions')
      .update({
        is_completed: isCompleted,
        completed_at: isCompleted ? new Date().toISOString() : null,
      })
      .eq('id', sessionId);

    if (error) {
      return { success: false, error: error.message };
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
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { success: false, error: 'Authentication required to persist study plans.' };
    }

    const admin = createAdminClient();
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + 30);

    const { data: plan, error: planError } = await admin
      .from('study_plans')
      .insert({
        user_id: user.id,
        plan_name: `${targetExam} Mastery Plan`,
        target_exam: targetExam,
        start_date: startDate.toISOString().split('T')[0],
        end_date: endDate.toISOString().split('T')[0],
        daily_hours: dailyHours,
        is_active: true,
      })
      .select('id')
      .single();

    if (planError || !plan) {
      return { success: false, error: planError?.message || 'Failed to create plan' };
    }

    const { buildInterleavedStudySchedule } = await import('@/lib/lms/study-plan');
    const sessions = buildInterleavedStudySchedule(plan.id, {
      targetExam,
      dailyHours,
      startDate: startDate.toISOString().split('T')[0] || '',
      endDate: endDate.toISOString().split('T')[0] || '',
      focusBranchSlugs: focusBranches,
    });

    const sessionInserts = sessions.map((s) => ({
      plan_id: plan.id,
      scheduled_date: s.scheduled_date,
      node_title: s.node_title,
      node_path: s.node_path,
      session_type: s.session_type,
      duration_minutes: s.duration_minutes,
      is_completed: false,
    }));

    await admin.from('study_plan_sessions').insert(sessionInserts);

    return { success: true, data: { planId: plan.id } };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message };
  }
}
