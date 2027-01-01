import { readJsonStore, writeJsonStore } from '@/lib/json-store';
import type {
  StudentLessonProgress,
  StudyPlan,
  StudyPlanSession,
  UserFlashcardProgress,
} from './types';

export const DEFAULT_LOCAL_USER_ID = 'local-user';

export interface StudentQuestionAttemptRecord {
  id: string;
  user_id: string;
  question_id: string;
  lesson_id: string | null;
  selected_option_id: string;
  is_correct: boolean;
  time_taken_seconds: number;
  created_at: string;
}

export interface StudentMistakeRecord {
  user_id: string;
  question_id: string;
  wrong_option_id: string;
  mistake_category: string;
  last_reviewed_at: string;
}

export interface StudentBookmarkRecord {
  id: string;
  user_id: string;
  entity_type: 'lesson' | 'block' | 'method' | 'trick' | 'question';
  entity_id: string;
  note: string | null;
  created_at: string;
}

export interface StudentRevisionScheduleRecord {
  user_id: string;
  course_node_id: string;
  lesson_id: string;
  next_review_at: string;
  interval_days: number;
  ease_factor: number;
  repetition_number: number;
  last_reviewed_at: string;
}

export interface StudentTopicProgressRecord {
  id: string;
  user_id: string;
  course_node_id: string;
  title: string;
  path: string;
  discipline: string;
  mastery_score: number;
  total_attempted: number;
  correct_count: number;
}

export interface UserProgressStore {
  lessonProgress: StudentLessonProgress[];
  questionAttempts: StudentQuestionAttemptRecord[];
  mistakes: StudentMistakeRecord[];
  bookmarks: StudentBookmarkRecord[];
  revisionSchedules: StudentRevisionScheduleRecord[];
  flashcardProgress: UserFlashcardProgress[];
  studyPlans: StudyPlan[];
  studyPlanSessions: StudyPlanSession[];
  topicProgress: StudentTopicProgressRecord[];
}

const USER_PROGRESS_FILE = 'user_progress.json';

function createInitialUserProgressStore(): UserProgressStore {
  return {
    lessonProgress: [],
    questionAttempts: [],
    mistakes: [],
    bookmarks: [],
    revisionSchedules: [],
    flashcardProgress: [],
    studyPlans: [],
    studyPlanSessions: [],
    topicProgress: [],
  };
}

export async function getUserProgressStore(): Promise<UserProgressStore> {
  return readJsonStore<UserProgressStore>(USER_PROGRESS_FILE, createInitialUserProgressStore);
}

export async function saveUserProgressStore(store: UserProgressStore): Promise<void> {
  await writeJsonStore(USER_PROGRESS_FILE, store);
}
