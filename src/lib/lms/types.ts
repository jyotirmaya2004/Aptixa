export type CourseCategory =
  | 'Reasoning & Logic'
  | 'Aptitude & Calculation'
  | 'Advanced Mathematics'
  | 'Core General Studies'
  | 'General Knowledge'
  | 'Language & Verbal'
  | 'Information Technology'
  | 'Current Affairs'
  | 'Banking & Finance'
  | 'Exam Pathways';

export type NodeType =
  | 'course'
  | 'subject'
  | 'chapter'
  | 'subchapter'
  | 'topic'
  | 'concept'
  | 'lesson'
  | 'unit';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface Course {
  id: string;
  title: string;
  slug: string;
  serial_number: string;
  description: string | null;
  category: CourseCategory | string;
  icon_name: string | null;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface CourseNode {
  id: string;
  course_id: string | null;
  parent_id: string | null;
  course_branch: string;
  serial_number: string;
  slug: string;
  title: string;
  node_type: NodeType;
  depth: number;
  path: string;
  description: string | null;
  difficulty: DifficultyLevel;
  display_order: number;
  is_published: boolean;
  metadata?: Record<string, unknown>;
  created_at?: string;
  updated_at?: string;
  children?: CourseNode[];
}

export interface Lesson {
  id: string;
  course_node_id: string;
  title: string;
  slug: string;
  summary: string | null;
  duration_minutes: number;
  difficulty: DifficultyLevel;
  display_order: number;
  is_published: boolean;
  metadata?: Record<string, unknown>;
  created_at?: string;
  updated_at?: string;
  sections?: LessonSection[];
  methods?: LearningMethod[];
  tricks?: MemoryTrick[];
  examples?: SolvedExample[];
  resources?: LearningResource[];
}

export type SectionType =
  | 'introduction'
  | 'learning_objectives'
  | 'concept_explanation'
  | 'detailed_theory'
  | 'definitions_and_facts'
  | 'multiple_solving_methods'
  | 'formulas_and_rules'
  | 'shortcuts_and_tricks'
  | 'memory_techniques'
  | 'solved_examples'
  | 'concept_based_practice'
  | 'exam_level_practice'
  | 'previous_year_questions'
  | 'chapter_summary'
  | 'quick_revision'
  | 'references'
  | 'memory_map'
  | 'real_life_scenarios'
  | 'flashcard_set';

export interface LessonSection {
  id: string;
  lesson_id: string;
  section_type: SectionType;
  title: string;
  display_order: number;
  is_published: boolean;
  created_at?: string;
  blocks?: LessonBlock[];
}

export type BlockType =
  | 'concept'
  | 'theory'
  | 'definition'
  | 'formula'
  | 'method'
  | 'memory_trick'
  | 'example'
  | 'timeline'
  | 'comparison'
  | 'table'
  | 'case_study'
  | 'summary'
  | 'reference'
  | 'logic_pattern'
  | 'code_command'
  | 'practice_embed'
  | 'scenario'
  | 'memory_map'
  | 'pyq'
  | 'flashcard';

export interface LessonBlock {
  id: string;
  section_id: string;
  lesson_id: string;
  block_type: BlockType;
  title: string | null;
  payload: Record<string, unknown>;
  display_order: number;
  schema_version: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export type ApproachType = 'standard' | 'shortcut' | 'conceptual' | 'elimination' | 'visual';

export interface LearningMethod {
  id: string;
  lesson_id: string | null;
  course_node_id: string | null;
  name: string;
  approach_type: ApproachType;
  description: string | null;
  steps: { step: number; action: string }[];
  time_complexity_seconds: number | null;
  pros: string[] | null;
  cons: string[] | null;
  formula: string | null;
  display_order: number;
  is_published: boolean;
  created_at?: string;
}

export type TrickType = 'mnemonic' | 'visual_analogy' | 'acronym' | 'story' | 'peg_system';

export interface MemoryTrick {
  id: string;
  lesson_id: string | null;
  course_node_id: string | null;
  title: string;
  trick_type: TrickType;
  trigger_keywords: string[];
  description: string;
  example: string | null;
  display_order: number;
  is_published: boolean;
  created_at?: string;
}

export interface SolvedExample {
  id: string;
  lesson_id: string | null;
  course_node_id: string | null;
  question_text: string;
  question_latex: string | null;
  difficulty: DifficultyLevel;
  standard_solution: string;
  alternative_solution: string | null;
  key_takeaway: string | null;
  display_order: number;
  is_published: boolean;
  created_at?: string;
}

export interface LearningResource {
  id: string;
  lesson_id: string | null;
  course_node_id: string | null;
  resource_type: 'ncert' | 'standard_book' | 'official_gazette' | 'research_paper' | 'web_link';
  title: string;
  author: string | null;
  edition_or_chapter: string | null;
  url: string | null;
  display_order: number;
  created_at?: string;
}

export interface ExamCategory {
  id: string;
  code: string;
  name: string;
  conducting_body: string | null;
  description: string | null;
  display_order: number;
}

export interface ExamSyllabusMapping {
  id: string;
  exam_id: string;
  course_node_id: string;
  weightage_tier: 'low' | 'medium' | 'high' | 'critical';
  frequency_notes: string | null;
  exam?: ExamCategory;
}

export interface StudentLessonProgress {
  id: string;
  user_id: string;
  lesson_id: string;
  status: 'not_started' | 'in_progress' | 'completed';
  time_spent_seconds: number;
  last_accessed_at: string;
  completed_at: string | null;
}

export interface StudentTopicProgress {
  id: string;
  user_id: string;
  course_node_id: string;
  mastery_score: number;
  total_attempted: number;
  correct_count: number;
  incorrect_count: number;
  last_practiced_at: string | null;
}

export interface StudentRevisionSchedule {
  id: string;
  user_id: string;
  course_node_id: string | null;
  lesson_id: string | null;
  next_review_at: string;
  interval_days: number;
  ease_factor: number;
  repetition_number: number;
  last_reviewed_at: string | null;
}

export interface MemoryMapNode {
  id: string;
  label: string;
  x: number;
  y: number;
  color?: string;
  depth?: number;
  description?: string;
  link_path?: string;
}

export interface MemoryMapEdge {
  from: string;
  to: string;
  label?: string;
  color?: string;
}

export interface MemoryMapGraphData {
  nodes: MemoryMapNode[];
  edges: MemoryMapEdge[];
}

export interface MemoryMap {
  id: string;
  course_node_id: string | null;
  lesson_id: string | null;
  title: string;
  description: string | null;
  graph_data: MemoryMapGraphData;
  display_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ScenarioExample {
  id: string;
  course_node_id: string | null;
  lesson_id: string | null;
  title: string;
  domain: string;
  narrative: string;
  concept_applied: string;
  worked_solution: string;
  key_insight: string | null;
  display_order: number;
  is_published: boolean;
  created_at?: string;
}

export interface FlashcardDeck {
  id: string;
  course_node_id: string | null;
  lesson_id: string | null;
  title: string;
  description: string | null;
  category?: string;
  card_count: number;
  display_order: number;
  is_published: boolean;
  created_at?: string;
  cards?: FlashcardItem[];
}

export interface FlashcardItem {
  id: string;
  deck_id: string;
  front_text: string;
  front_latex: string | null;
  back_text: string;
  back_latex: string | null;
  hint: string | null;
  trick: string | null;
  display_order: number;
  created_at?: string;
}

export interface UserFlashcardProgress {
  id: string;
  user_id: string;
  flashcard_item_id: string;
  repetition_number: number;
  interval_days: number;
  ease_factor: number;
  next_review_at: string;
  last_reviewed_at: string | null;
  total_reviews: number;
}

export interface StudyPlan {
  id: string;
  user_id: string;
  plan_name: string;
  target_exam: string;
  start_date: string;
  end_date: string;
  daily_hours: number;
  is_active: boolean;
  created_at?: string;
  sessions?: StudyPlanSession[];
}

export type StudySessionType = 'learn_new' | 'practice' | 'revision' | 'flashcard' | 'pyq';

export interface StudyPlanSession {
  id: string;
  plan_id: string;
  scheduled_date: string;
  course_node_id: string | null;
  lesson_id: string | null;
  node_title?: string;
  node_path?: string;
  session_type: StudySessionType;
  duration_minutes: number;
  is_completed: boolean;
  completed_at: string | null;
}

export interface ExamTopicWeightage {
  id: string;
  exam_id: string;
  course_node_id: string;
  weightage_tier: 'critical' | 'high' | 'medium' | 'low';
  avg_questions_per_exam: number | null;
  last_appeared_year: number | null;
  frequency_note: string | null;
}

export interface ScenarioBlockPayload {
  domain: string;
  narrative: string;
  concept_applied: string;
  worked_solution: string;
  key_insight?: string;
}

export interface MemoryMapBlockPayload {
  nodes: MemoryMapNode[];
  edges: MemoryMapEdge[];
  title?: string;
  description?: string;
}

export interface PYQBlockPayload {
  year: number;
  exam_name: string;
  question_text: string;
  question_latex?: string;
  options: string[];
  correct_option: string;
  explanation: string;
  shift_or_session?: string;
}

export interface FlashcardBlockPayload {
  deck_id?: string;
  deck_title: string;
  cards: {
    front: string;
    back: string;
    hint?: string;
    trick?: string;
  }[];
}
