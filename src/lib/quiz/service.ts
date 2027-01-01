import type {
  Quiz,
  QuizAttempt,
  StudentQuizDeliveryQuestion,
  QuizEvaluationResult,
} from '@/types/quiz';
import type { QuestionDifficulty } from '@/types/question';
import { getQuestions, logAudit } from '@/lib/question-bank/service';
import { readJsonStore, writeJsonStore } from '@/lib/json-store';

interface QuizStore {
  quizzes: Quiz[];
  attempts: QuizAttempt[];
}

const QUIZZES_STORE_FILE = 'quizzes.json';

function createInitialQuizStore(): QuizStore {
  return {
    quizzes: [
      {
        id: 'quiz-001',
        title: 'Diagnostic Quantitative Assessment 2026',
        description: 'Standardized assessment covering arithmetic, percentages, and time & work.',
        duration: 20,
        total_marks: 3.0,
        status: 'published',
        created_at: new Date().toISOString(),
        questions: [
          {
            id: 'qq-1',
            quiz_id: 'quiz-001',
            question_id: 'd0000000-0000-0000-0000-000000000001',
            marks: 1.0,
            question_order: 1,
          },
          {
            id: 'qq-2',
            quiz_id: 'quiz-001',
            question_id: 'd0000000-0000-0000-0000-000000000002',
            marks: 2.0,
            question_order: 2,
          },
        ],
      },
    ],
    attempts: [],
  };
}

async function getQuizStore(): Promise<QuizStore> {
  return readJsonStore<QuizStore>(QUIZZES_STORE_FILE, createInitialQuizStore);
}

async function saveQuizStore(store: QuizStore): Promise<void> {
  await writeJsonStore(QUIZZES_STORE_FILE, store);
}

export async function getPublishedQuizzes(): Promise<Quiz[]> {
  const store = await getQuizStore();
  return store.quizzes.filter((q) => q.status === 'published');
}

export async function getQuizById(id: string): Promise<Quiz | null> {
  const store = await getQuizStore();
  return store.quizzes.find((q) => q.id === id) || null;
}

/**
 * Student-Safe Question Delivery:
 * Strips correct_answers, explanations, and internal metadata.
 */
export async function getQuizDeliveryForStudent(
  quizId: string
): Promise<{ quiz: Quiz; questions: StudentQuizDeliveryQuestion[] } | null> {
  const quiz = await getQuizById(quizId);
  if (!quiz || quiz.status !== 'published') return null;

  const { questions: allQuestions } = await getQuestions();
  const deliveryQuestions: StudentQuizDeliveryQuestion[] = [];

  for (const qq of quiz.questions || []) {
    const fullQuestion = allQuestions.find((q) => q.id === qq.question_id);
    if (fullQuestion && fullQuestion.status === 'published') {
      deliveryQuestions.push({
        id: fullQuestion.id,
        question_text: fullQuestion.question_text,
        question_type: fullQuestion.question_type,
        difficulty: fullQuestion.difficulty,
        marks: qq.marks || fullQuestion.marks,
        negative_marks: fullQuestion.negative_marks,
        language: fullQuestion.language,
        image_url: fullQuestion.image_url,
        passage_context: fullQuestion.passage_context,
        options: (fullQuestion.options || []).map((o) => ({
          id: o.id,
          option_text: o.option_text,
          option_order: o.option_order,
        })),
      });
    }
  }

  return { quiz, questions: deliveryQuestions };
}

/**
 * Generates a targeted assessment based on Subject, Topic, or Difficulty
 */
export async function createDynamicAssessment(params: {
  title: string;
  description?: string;
  topicId?: string;
  difficulty?: QuestionDifficulty;
  questionCount?: number;
  duration?: number;
}): Promise<Quiz> {
  const { questions: allQuestions } = await getQuestions({
    topic_id: params.topicId,
    difficulty: params.difficulty,
    status: 'published',
  });

  const count = params.questionCount || Math.min(5, allQuestions.length);
  const selected = allQuestions.slice(0, count);

  const quizId = crypto.randomUUID();
  const totalMarks = selected.reduce((sum, q) => sum + (q.marks || 1), 0);

  const quiz: Quiz = {
    id: quizId,
    title: params.title,
    description: params.description || `Assessment with ${selected.length} questions.`,
    duration: params.duration || 15,
    total_marks: totalMarks,
    status: 'published',
    created_at: new Date().toISOString(),
    questions: selected.map((q, idx) => ({
      id: crypto.randomUUID(),
      quiz_id: quizId,
      question_id: q.id,
      marks: q.marks,
      question_order: idx + 1,
    })),
  };

  const store = await getQuizStore();
  store.quizzes.unshift(quiz);
  await saveQuizStore(store);
  return quiz;
}

/**
 * Server-Side Answer Evaluation & Result Calculation
 * Evaluates candidate responses against the secure server-side answer key.
 */
export async function evaluateQuizSubmission(
  quizId: string,
  responses: Record<string, string | string[]>,
  startedAt: string
): Promise<QuizEvaluationResult> {
  const store = await getQuizStore();
  const quiz = store.quizzes.find((q) => q.id === quizId);
  if (!quiz) throw new Error('Quiz not found.');

  const { questions: allQuestions } = await getQuestions();
  let totalScore = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unattemptedCount = 0;
  let evaluatedMaxScore = 0;

  const topicBreakdown: Record<string, { total: number; correct: number }> = {};
  const difficultyBreakdown: Record<string, { total: number; correct: number }> = {};

  const userResponsesList: Array<{
    id: string;
    attempt_id: string;
    question_id: string;
    selected_option_id: string | null;
    is_correct: boolean;
    created_at: string;
  }> = [];

  const attemptId = `att-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

  for (const qq of quiz.questions || []) {
    const q = allQuestions.find((item) => item.id === qq.question_id);
    if (!q) continue;

    evaluatedMaxScore += qq.marks;

    const topicName = q.topic?.name || 'General';
    const diff = q.difficulty || 'medium';

    if (!topicBreakdown[topicName]) topicBreakdown[topicName] = { total: 0, correct: 0 };
    if (!difficultyBreakdown[diff]) difficultyBreakdown[diff] = { total: 0, correct: 0 };

    topicBreakdown[topicName]!.total++;
    difficultyBreakdown[diff]!.total++;

    const userSelected = responses[q.id];
    const correctAnswers = q.correct_answers || [];

    if (!userSelected || (Array.isArray(userSelected) && userSelected.length === 0)) {
      unattemptedCount++;
      userResponsesList.push({
        id: `resp-${Date.now()}-${q.id}`,
        attempt_id: attemptId,
        question_id: q.id,
        selected_option_id: null,
        is_correct: false,
        created_at: new Date().toISOString(),
      });
      continue;
    }

    let isCorrect = false;
    if (q.question_type === 'multiple_choice') {
      const selectedArr = Array.isArray(userSelected) ? userSelected : [userSelected];
      isCorrect =
        selectedArr.length === correctAnswers.length &&
        selectedArr.every((sel) => correctAnswers.includes(sel));
    } else {
      const selectedSingle = Array.isArray(userSelected) ? userSelected[0] : userSelected;
      isCorrect = correctAnswers.includes(selectedSingle || '');
    }

    if (isCorrect) {
      correctCount++;
      totalScore += qq.marks;
      topicBreakdown[topicName]!.correct++;
      difficultyBreakdown[diff]!.correct++;
    } else {
      incorrectCount++;
      totalScore -= q.negative_marks;
    }

    const singleSelection = Array.isArray(userSelected) ? userSelected[0] : userSelected;
    userResponsesList.push({
      id: `resp-${Date.now()}-${q.id}`,
      attempt_id: attemptId,
      question_id: q.id,
      selected_option_id: singleSelection || null,
      is_correct: isCorrect,
      created_at: new Date().toISOString(),
    });
  }

  totalScore = Math.max(0, totalScore);

  const attempt: QuizAttempt = {
    id: attemptId,
    quiz_id: quizId,
    score: Number(totalScore.toFixed(2)),
    started_at: startedAt,
    submitted_at: new Date().toISOString(),
    quiz,
    responses: userResponsesList,
  };

  store.attempts.unshift(attempt);
  await saveQuizStore(store);
  await logAudit('SUBMIT_QUIZ_ATTEMPT', attemptId, { quiz_id: quizId, score: totalScore });

  const totalQuestions = (quiz.questions || []).length;
  const maxScore = evaluatedMaxScore > 0 ? evaluatedMaxScore : quiz.total_marks || totalQuestions;
  const percentage = maxScore > 0 ? Number(((totalScore / maxScore) * 100).toFixed(1)) : 0;

  return {
    attemptId,
    totalQuestions,
    attempted: correctCount + incorrectCount,
    correct: correctCount,
    incorrect: incorrectCount,
    unattempted: unattemptedCount,
    totalScore: Number(totalScore.toFixed(2)),
    maxScore,
    percentage,
    topicBreakdown,
    difficultyBreakdown,
  };
}

export async function getAttemptHistory(): Promise<QuizAttempt[]> {
  const store = await getQuizStore();
  return store.attempts;
}

export const getStudentAssessment = getQuizDeliveryForStudent;
