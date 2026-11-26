export type QuestionType =
  | 'single_choice'
  | 'multiple_choice'
  | 'true_false'
  | 'assertion_reason'
  | 'passage';

export type QuestionDifficulty = 'easy' | 'medium' | 'hard';

export type QuestionStatus =
  | 'draft'
  | 'pending_review'
  | 'approved'
  | 'published'
  | 'archived';

export type SourceType =
  | 'manual'
  | 'bulk_import'
  | 'ai_generated'
  | 'textbook'
  | 'past_paper';

export interface Subject {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}

export interface Topic {
  id: string;
  subject_id: string;
  parent_topic_id: string | null;
  name: string;
  description: string | null;
  created_at: string;
}

export interface QuestionOption {
  id: string;
  question_id: string;
  option_text: string;
  option_order: number;
}

export interface QuestionAnswer {
  id: string;
  question_id: string;
  correct_option_id: string;
}

export interface QuestionExplanation {
  id: string;
  question_id: string;
  explanation: string;
  solution: string | null;
}

export type TagType =
  | 'subject'
  | 'topic'
  | 'format'
  | 'concept'
  | 'exam'
  | 'pyq'
  | 'difficulty'
  | 'custom';

export interface QuestionTag {
  id: string;
  name: string;
  slug: string;
  tag_type?: TagType;
  description?: string | null;
  question_count?: number;
}

export interface QuestionSource {
  id: string;
  question_id: string;
  source_type: SourceType;
  source_reference: string | null;
  created_by: string | null;
  created_at: string;
}

export interface QuestionReview {
  id: string;
  question_id: string;
  reviewer_id: string;
  decision: 'approved' | 'rejected' | 'revision_requested';
  comments: string | null;
  reviewed_at: string;
}

export interface Question {
  id: string;
  topic_id: string;
  course_node_id?: string | null;
  lesson_id?: string | null;
  question_text: string;
  question_type: QuestionType;
  difficulty: QuestionDifficulty;
  marks: number;
  negative_marks: number;
  language: string;
  status: QuestionStatus;
  is_pyq?: boolean;
  pyq_year?: number | null;
  pyq_exam_id?: string | null;
  image_url: string | null;
  passage_context?: string | null;
  created_at: string;
  updated_at: string;
  // Associated relations when loaded in admin views
  options?: QuestionOption[];
  correct_answers?: string[]; // IDs of correct options
  explanation?: QuestionExplanation | null;
  tags?: QuestionTag[];
  source?: QuestionSource | null;
  topic?: Topic | null;
  subject?: Subject | null;
  reviews?: QuestionReview[];
}

export interface QuestionFilterParams {
  subject_id?: string;
  topic_id?: string;
  course_node_id?: string;
  tag?: string;
  tags?: string[];
  is_pyq?: boolean;
  difficulty?: QuestionDifficulty;
  question_type?: QuestionType;
  status?: QuestionStatus;
  search?: string;
  page?: number;
  limit?: number;
}
