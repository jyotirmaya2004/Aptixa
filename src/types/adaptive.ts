export interface IRTParameters {
  question_id: string;
  a_j: number; // Discrimination parameter (slope)
  b_j: number; // Difficulty parameter (threshold)
  c_j?: number; // Guessing parameter (optional pseudo-guessing)
  calibrated_at: string;
}

export interface BKTParams {
  p_learn: number; // P(L0) or current P(Ln) - probability concept is known
  p_transit: number; // P(T) - probability of transitioning from unknown to known
  p_slip: number; // P(S) - probability of slipping despite knowing concept
  p_guess: number; // P(G) - probability of guessing correctly without knowing
}

export interface KnowledgeState extends BKTParams {
  id?: string;
  user_id: string;
  subtopic_id: string;
  updated_at: string;
}

export interface KnowledgeVector {
  userId: string;
  states: Record<string, KnowledgeState>;
  overallMastery: number;
}

export interface CATSession {
  id: string;
  userId: string;
  thetaEstimate: number; // Ability parameter θ (-3.0 to +3.0)
  standardError: number;
  itemsAdministered: string[];
  maxItems: number;
  minItems: number;
  targetStandardError: number;
  isComplete: boolean;
  startedAt: string;
  completedAt?: string;
}
