'use server';

import { revalidatePath } from 'next/cache';
import {
  createQuestion,
  updateQuestion,
  updateQuestionStatus,
  duplicateQuestion,
} from '@/lib/question-bank/service';
import { stageImportFile, commitImportJob } from '@/lib/import/service';
import { generateMCQsWithAI, type AIGenerationParams } from '@/lib/ai/generator';
import { createDynamicAssessment } from '@/lib/quiz/service';
import {
  verifyAdminPassword,
  setAdminSession,
  clearAdminSession,
  assertAdminAuthenticated,
} from '@/lib/auth/admin';
import type { ManualQuestionInput } from '@/lib/validators/question';
import type { QuestionStatus } from '@/types/question';

/**
 * Verifies admin password and issues an authenticated session cookie.
 */
export async function loginAdminAction(password: string): Promise<{ success: boolean; error?: string }> {
  try {
    const isValid = verifyAdminPassword(password);
    if (!isValid) {
      return { success: false, error: 'Incorrect administrative credential. Access denied.' };
    }
    await setAdminSession();
    revalidatePath('/admin');
    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Authentication failed';
    return { success: false, error: message };
  }
}

/**
 * Invalidates the administrative session cookie.
 */
export async function logoutAdminAction(): Promise<{ success: boolean }> {
  try {
    await clearAdminSession();
    revalidatePath('/admin');
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function updateQuestionAction(questionId: string, input: ManualQuestionInput) {
  try {
    await assertAdminAuthenticated();
    const result = await updateQuestion(questionId, input, 'system_admin');
    if (result.success) {
      revalidatePath('/admin');
      revalidatePath('/admin/questions');
      revalidatePath('/admin/reviews');
      return { success: true, question: result.question };
    }
    return { success: false, error: result.error };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error during question update';
    return { success: false, error: message };
  }
}

export async function createQuestionAction(input: ManualQuestionInput) {
  try {
    await assertAdminAuthenticated();
    const result = await createQuestion(input, 'system_admin');
    if (result.success) {
      revalidatePath('/admin/questions');
      revalidatePath('/admin/reviews');
      return { success: true, question: result.question };
    }
    return { success: false, error: result.error };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error during question creation';
    return { success: false, error: message };
  }
}

export async function updateQuestionStatusAction(
  questionId: string,
  newStatus: QuestionStatus,
  comments?: string
) {
  try {
    await assertAdminAuthenticated();
    const result = await updateQuestionStatus(questionId, newStatus, 'system_reviewer', comments);
    revalidatePath('/admin/questions');
    revalidatePath('/admin/reviews');
    return result;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error updating status';
    return { success: false, error: message };
  }
}

export async function duplicateQuestionAction(questionId: string) {
  try {
    await assertAdminAuthenticated();
    const result = await duplicateQuestion(questionId, 'system_admin');
    revalidatePath('/admin/questions');
    return result;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error duplicating question';
    return { success: false, error: message };
  }
}

export async function stageImportAction(formData: FormData) {
  try {
    await assertAdminAuthenticated();
    const file = formData.get('file') as File;
    if (!file) {
      return { success: false, error: 'No file uploaded.' };
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await stageImportFile(file.name, buffer, 'system_admin');

    return {
      success: true,
      job: result.job,
      validation: result.validation,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to stage import file';
    return { success: false, error: message };
  }
}

export async function commitImportAction(jobId: string) {
  try {
    await assertAdminAuthenticated();
    const result = await commitImportJob(jobId, 'system_admin');
    revalidatePath('/admin/questions');
    revalidatePath('/admin/imports');
    return result;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to commit import job';
    return {
      success: false,
      importedCount: 0,
      failedCount: 0,
      errors: [message],
    };
  }
}

export async function generateAIQuestionsAction(params: AIGenerationParams) {
  try {
    await assertAdminAuthenticated();
    const result = await generateMCQsWithAI(params, 'system_admin');

    // Automatically stage each generated question as a pending_review question in the bank
    for (const q of result.questions) {
      await createQuestion(q, 'ai_generator');
    }

    revalidatePath('/admin/questions');
    revalidatePath('/admin/reviews');
    revalidatePath('/admin/ai-generator');

    return { success: true, result };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'AI Question Generation failed';
    return { success: false, error: message };
  }
}

export async function createQuizAction(params: {
  title: string;
  description?: string;
  topicId?: string;
  questionCount?: number;
  duration?: number;
}) {
  try {
    await assertAdminAuthenticated();
    const quiz = await createDynamicAssessment(params);
    revalidatePath('/admin/quizzes');
    return { success: true, quiz };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create assessment';
    return { success: false, error: message };
  }
}

/**
 * LMS Content Management Server Actions
 */
export async function createCourseNodeAction(params: {
  courseId?: string;
  parentId?: string | null;
  courseBranch: string;
  serialNumber: string;
  slug: string;
  title: string;
  nodeType: string;
  depth: number;
  path: string;
  description?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}) {
  try {
    await assertAdminAuthenticated();
    const { createAdminClient } = await import('@/lib/supabase/admin');
    const admin = createAdminClient();

    const { data, error } = await admin.from('course_nodes').insert({
      course_id: params.courseId || null,
      parent_id: params.parentId || null,
      course_branch: params.courseBranch,
      serial_number: params.serialNumber,
      slug: params.slug,
      title: params.title,
      node_type: params.nodeType,
      depth: params.depth,
      path: params.path,
      description: params.description || null,
      difficulty: params.difficulty || 'medium',
      is_published: true,
    }).select().single();

    if (error) throw error;

    revalidatePath('/admin/lms');
    revalidatePath('/learn');
    return { success: true, node: data };
  } catch (err) {
    return { success: false, error: (err as Error).message };
  }
}

export async function createLessonAction(params: {
  courseNodeId: string;
  title: string;
  slug: string;
  summary?: string;
  durationMinutes?: number;
  difficulty?: 'easy' | 'medium' | 'hard';
}) {
  try {
    await assertAdminAuthenticated();
    const { createAdminClient } = await import('@/lib/supabase/admin');
    const admin = createAdminClient();

    const { data, error } = await admin.from('lessons').insert({
      course_node_id: params.courseNodeId,
      title: params.title,
      slug: params.slug,
      summary: params.summary || null,
      duration_minutes: params.durationMinutes || 15,
      difficulty: params.difficulty || 'medium',
      is_published: true,
    }).select().single();

    if (error) throw error;

    revalidatePath('/admin/lms');
    revalidatePath('/learn');
    return { success: true, lesson: data };
  } catch (err) {
    return { success: false, error: (err as Error).message };
  }
}

export async function toggleLessonPublishStatusAction(lessonId: string, isPublished: boolean) {
  try {
    await assertAdminAuthenticated();
    const { createAdminClient } = await import('@/lib/supabase/admin');
    const admin = createAdminClient();

    const { error } = await admin
      .from('lessons')
      .update({ is_published: isPublished, updated_at: new Date().toISOString() })
      .eq('id', lessonId);

    if (error) throw error;

    revalidatePath('/admin/lms');
    revalidatePath('/learn');
    return { success: true };
  } catch (err) {
    return { success: false, error: (err as Error).message };
  }
}

export async function createLearningMethodAction(params: {
  lessonId: string;
  name: string;
  approachType: 'standard' | 'shortcut' | 'conceptual' | 'elimination' | 'visual';
  description?: string;
  steps: { step: number; action: string }[];
  timeComplexitySeconds?: number;
  pros?: string[];
  cons?: string[];
  formula?: string;
}) {
  try {
    await assertAdminAuthenticated();
    const { createAdminClient } = await import('@/lib/supabase/admin');
    const admin = createAdminClient();

    const { data, error } = await admin.from('learning_methods').insert({
      lesson_id: params.lessonId,
      name: params.name,
      approach_type: params.approachType,
      description: params.description || null,
      steps: params.steps || [],
      time_complexity_seconds: params.timeComplexitySeconds || null,
      pros: params.pros || [],
      cons: params.cons || [],
      formula: params.formula || null,
      is_published: true,
    }).select().single();

    if (error) throw error;

    revalidatePath('/admin/lms');
    revalidatePath('/learn');
    return { success: true, method: data };
  } catch (err) {
    return { success: false, error: (err as Error).message };
  }
}

export async function createMemoryTrickAction(params: {
  lessonId: string;
  title: string;
  trickType: 'mnemonic' | 'visual_analogy' | 'acronym' | 'story' | 'peg_system';
  triggerKeywords: string[];
  description: string;
  example?: string;
}) {
  try {
    await assertAdminAuthenticated();
    const { createAdminClient } = await import('@/lib/supabase/admin');
    const admin = createAdminClient();

    const { data, error } = await admin.from('memory_tricks').insert({
      lesson_id: params.lessonId,
      title: params.title,
      trick_type: params.trickType,
      trigger_keywords: params.triggerKeywords || [],
      description: params.description,
      example: params.example || null,
      is_published: true,
    }).select().single();

    if (error) throw error;

    revalidatePath('/admin/lms');
    revalidatePath('/learn');
    return { success: true, trick: data };
  } catch (err) {
    return { success: false, error: (err as Error).message };
  }
}

export async function assignQuestionToLessonAction(
  questionId: string,
  lessonId: string | null,
  courseNodeId?: string | null
) {
  try {
    await assertAdminAuthenticated();
    const { createAdminClient } = await import('@/lib/supabase/admin');
    const admin = createAdminClient();

    const { error } = await admin
      .from('questions')
      .update({
        lesson_id: lessonId,
        course_node_id: courseNodeId || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', questionId);

    if (error) throw error;

    revalidatePath('/admin/lms');
    revalidatePath('/admin/questions');
    revalidatePath('/learn');
    return { success: true };
  } catch (err) {
    return { success: false, error: (err as Error).message };
  }
}

