export type ProctoringEventType =
  | 'tab_switch'
  | 'window_blur'
  | 'face_lost'
  | 'multiple_faces'
  | 'looking_away'
  | 'head_deviation'
  | 'cell_phone_detected'
  | 'prohibited_object'
  | 'fullscreen_exit';

export interface GazePose {
  yaw: number;
  pitch: number;
  roll: number;
  isDeviated: boolean;
}

export interface GazeRatio {
  h: number;
  v: number;
  isLookingAway: boolean;
}

export interface ObjectDetection {
  label: string;
  confidence: number;
  box: [number, number, number, number]; // [ymin, xmin, ymax, xmax]
}

export interface ProctoringEvent {
  id?: string;
  session_id: string;
  event_type: ProctoringEventType;
  severity: 1 | 2 | 3; // 1 = low / warning, 2 = medium, 3 = severe / flagged
  payload: Record<string, unknown>;
  occurred_at: string;
}

export interface ProctoringSession {
  id: string;
  quiz_attempt_id: string;
  user_id: string;
  started_at: string;
  ended_at: string | null;
  final_integrity_score: number; // 0 - 100
  event_count: number;
}

export interface IntegrityScore {
  score: number;
  totalViolations: number;
  isFlagged: boolean;
  deductions: Array<{ reason: string; points: number }>;
}
