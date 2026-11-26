import type { QuestionDifficulty, QuestionType, SourceType, QuestionStatus } from './question';

export interface QuestionImportJob {
  id: string;
  file_name: string;
  file_type: 'xlsx' | 'csv' | 'json';
  total_rows: number;
  successful_rows: number;
  failed_rows: number;
  status: 'staged' | 'processing' | 'completed' | 'failed';
  created_by: string | null;
  created_at: string;
}

export interface ImportRow {
  id: string;
  job_id: string;
  row_number: number;
  payload: ParsedQuestionRecord;
  validation_status: 'pending' | 'valid' | 'invalid' | 'imported';
  error_message: string | null;
  created_at: string;
}

export interface ParsedQuestionRow {
  question_key: string;
  subject: string;
  topic: string;
  subtopic?: string;
  question_text: string;
  question_type: QuestionType;
  difficulty: QuestionDifficulty;
  marks: number;
  negative_marks: number;
  explanation: string;
  language: string;
  status: QuestionStatus;
  source_type: SourceType;
  source_reference?: string;
  image_reference?: string;
  tags?: string[];
}

export interface ParsedOptionRow {
  question_key: string;
  option_key: string;
  option_text: string;
  option_order: number;
}

export interface ParsedAnswerRow {
  question_key: string;
  correct_option_key: string;
  answer_explanation?: string;
  reviewed?: boolean;
}

export interface ParsedQuestionRecord {
  question: ParsedQuestionRow;
  options: ParsedOptionRow[];
  answers: ParsedAnswerRow[];
  errors?: string[];
}

export interface ImportValidationResult {
  isValid: boolean;
  totalRecords: number;
  validRecords: ParsedQuestionRecord[];
  invalidRecords: ParsedQuestionRecord[];
  summary: {
    totalQuestions: number;
    validQuestions: number;
    invalidQuestions: number;
    errorCount: number;
  };
}
