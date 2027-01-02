import { StudyPlanSession, StudySessionType } from './types';

export interface PlanGenerationInput {
  targetExam: string;
  dailyHours: number;
  startDate: string;
  endDate: string;
  focusBranchSlugs: string[];
}

/**
 * Generates an interleaved study schedule distributing core concepts,
 * practice drills, spaced repetition reviews, and previous year assessments.
 */
export function buildInterleavedStudySchedule(
  planId: string,
  input: PlanGenerationInput
): StudyPlanSession[] {
  const sessions: StudyPlanSession[] = [];
  const start = new Date(input.startDate);
  const end = new Date(input.endDate);
  const totalDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));

  const sessionSequence: StudySessionType[] = [
    'learn_new',
    'practice',
    'revision',
    'learn_new',
    'flashcard',
    'pyq',
    'revision',
  ];

  for (let d = 0; d < Math.min(totalDays, 60); d++) {
    const baseStart = Number.isNaN(start.getTime()) ? new Date() : start;
    const sessionDate = new Date(baseStart);
    sessionDate.setDate(baseStart.getDate() + d);
    const dateStr = sessionDate.toISOString().split('T')[0] || '';

    const sessionType = sessionSequence[d % sessionSequence.length] ?? 'learn_new';
    const branch = input.focusBranchSlugs[d % Math.max(1, input.focusBranchSlugs.length)] || 'Quantitative Aptitude';

    sessions.push({
      id: `session-${d + 1}`,
      plan_id: planId,
      scheduled_date: dateStr,
      course_node_id: null,
      lesson_id: null,
      node_title: `${branch} · Milestone ${d + 1}`,
      node_path: '02_Quantitative_Aptitude/04_Time_Speed_Distance/Trains',
      session_type: sessionType,
      duration_minutes: Math.round(input.dailyHours * 45),
      is_completed: d === 0, // Mark first day completed as orientation
      completed_at: d === 0 ? new Date().toISOString() : null,
    });
  }

  return sessions;
}
