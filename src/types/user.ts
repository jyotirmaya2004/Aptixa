export type AccountStatus = 'active' | 'suspended' | 'pending_verification';

export interface UserProfile {
  id: string;
  full_name: string;
  username: string | null;
  avatar_url: string | null;
  email_display: string | null;
  account_status: AccountStatus;
  created_at: string;
  updated_at: string;
  last_active_at: string;
}

export interface NotificationPreferences {
  email: boolean;
  quiz_reminders: boolean;
  product_updates: boolean;
}

export interface AccessibilityPreferences {
  reduce_motion: boolean;
  high_contrast: boolean;
  large_text: boolean;
}

export interface UserPreferences {
  id: string;
  user_id: string;
  theme: 'light' | 'dark' | 'system';
  notification_preferences: NotificationPreferences;
  language: string;
  accessibility_preferences: AccessibilityPreferences;
  created_at: string;
  updated_at: string;
}

export interface UserActivity {
  id: string;
  user_id: string;
  activity_type: string;
  resource_type: string | null;
  resource_id: string | null;
  created_at: string;
}

export interface UserLearningProgress {
  id: string;
  user_id: string;
  subject_id: string | null;
  topic_id: string | null;
  questions_attempted: number;
  correct_answers: number;
  incorrect_answers: number;
  completion_percentage: number;
  updated_at: string;
  topic?: {
    name: string;
    description: string | null;
  };
  subject?: {
    name: string;
    slug: string;
  };
}

export interface UserQuizAttempt {
  id: string;
  user_id: string;
  quiz_id: string;
  quiz_title: string | null;
  score: number;
  total_questions: number;
  correct_answers: number;
  incorrect_answers: number;
  started_at: string;
  completed_at: string | null;
  time_taken: number; // in seconds
}

export type SecurityEventStatus = 'success' | 'failure' | 'warning';

export interface SecurityAuditLog {
  id: string;
  actor_user_id: string | null;
  event_type: string;
  target_user_id: string | null;
  event_status: SecurityEventStatus;
  ip_hash: string | null;
  user_agent: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface UserRevisionItem {
  id: string;
  course_node_id: string;
  lesson_id: string;
  repetition_number: number;
  interval_days: number;
  ease_factor: number;
  next_review_at: string;
  last_reviewed_at: string | null;
  status: string;
  lesson?: {
    title: string;
    slug: string;
  };
  course_node?: {
    title: string;
    serial_number: string;
    path: string;
  };
}
