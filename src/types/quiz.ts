import type { Question, QuestionOption, QuestionDifficulty } from './question';

export type ScoringScheme = 'standard' | 'negative' | 'custom';

export interface NegativeMarkConfig {
  penaltyRate: number; // e.g. 0.25 (1/4th) or 0.33 (1/3rd)
  deductUnattempted: boolean;
}

export interface Quiz {
  id: string;
  title: string;
  description: string | null;
  duration: number; // in minutes
  total_marks: number;
  scoring_scheme?: ScoringScheme;
  negative_mark_config?: NegativeMarkConfig;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  questions?: QuizQuestionItem[];
}

export interface QuizQuestionItem {
  id: string;
  quiz_id: string;
  question_id: string;
  marks: number;
  question_order: number;
  question?: Question;
}

export interface QuizAttempt {
  id: string;
  user_id: string;
  quiz_id: string;
  score: number;
  started_at: string;
  submitted_at: string | null;
  quiz?: Quiz;
  responses?: UserResponse[];
}

export interface UserResponse {
  id: string;
  attempt_id: string;
  question_id: string;
  selected_option_id: string | null;
  is_correct: boolean;
  created_at: string;
}

export interface StudentQuizDeliveryQuestion {
  id: string;
  question_text: string;
  question_type: string;
  difficulty: QuestionDifficulty;
  marks: number;
  negative_marks: number;
  language: string;
  image_url: string | null;
  passage_context?: string | null;
  options: Array<Pick<QuestionOption, 'id' | 'option_text' | 'option_order'>>;
}

export interface QuizEvaluationResult {
  attemptId: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  totalScore: number;
  maxScore: number;
  percentage: number;
  topicBreakdown: Record<string, { total: number; correct: number }>;
  difficultyBreakdown: Record<string, { total: number; correct: number }>;
}
