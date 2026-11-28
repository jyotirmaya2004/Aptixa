export type {
  Question as SchemaQuestion,
  RawChapterQuestion,
  Category,
  Book,
  BookChapter,
  Article,
  CurrentAffairs,
  Attempt,
} from '@/lib/schema';
// Re-export Question from schema for backward compatibility where needed
export type { Question } from '@/lib/schema';

export * from './adaptive';
export * from './proctoring';
export * from './quiz';
export * from './import';
export * from './user';
export type {
  QuestionOption,
  QuestionExplanation,
  QuestionDifficulty,
  QuestionType,
  QuestionReview,
  QuestionFilterParams,
  Subject,
  Topic,
} from './question';

/**
 * Examination Mode
 * 'quiz' = Self-Paced Practice Assessment
 */
export type QuizMode = 'quiz' | 'test';

/**
 * Standard Status of a Question in the Examination Palette Matrix
 */
export type QuestionStatus =
  | 'unvisited'
  | 'unanswered'
  | 'answered'
  | 'marked'
  | 'marked-answered';

/**
 * In-memory active session state
 */
export interface ExamSessionState {
  sessionId: string;
  category: string;
  topic: string;
  mode: QuizMode;
  currentIndex: number;
  answers: Record<string, number | null>; // questionId -> selectedOptionIndex
  markedForReview: Record<string, boolean>; // questionId -> boolean
  visitedQuestions: Record<string, boolean>; // questionId -> boolean
  timeRemainingSeconds: number;
  totalTimeSeconds: number;
  isSubmitted: boolean;
  score?: number;
}
