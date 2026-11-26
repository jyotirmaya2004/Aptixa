# APTIXA EDUCATIONAL CONTENT SCHEMA & SUPABASE ARCHITECTURE
## Document Authority: CONTENT_SCHEMA.md
**Governing Standard for Database Entities, Polymorphic Payloads, Data Security, Provenance & Retrieval Performance**
*Cross-References: [STUDY.md](STUDY.md) · [ACTIVITIES.md](ACTIVITIES.md)*

---

## 1. PURPOSE & ARCHITECTURAL FOUNDATION

`CONTENT_SCHEMA.md` is the permanent data architecture authority for Aptixa. It defines the relational schemas, polymorphic JSONB payloads, serialization contracts, access control security policies, and performance indexing strategies governing all educational content stored within and retrieved from Supabase PostgreSQL.

### 1.1 Coherence with Existing Supabase Schema
Aptixa does not reinvent or duplicate database structures. This document rigorously builds upon the existing database migrations:
1. `001_mcq_system_schema.sql`: Authoritative question repository (`subjects`, `topics`, `questions`, `question_options`, `question_answers`, `question_explanations`, `tags`, `quizzes`, `quiz_attempts`, `quiz_responses`, `question_reviews`).
2. `003_auth_user_management_schema.sql`: Candidate security, RLS, profile records, and audit telemetry.
3. `004_course_taxonomy_schema.sql` & `006_concept_lms_schema.sql`: Curricular hierarchy (`courses`, `course_nodes`, `course_prerequisites`, `lessons`, `lesson_blocks`, `worked_examples`, `memory_tricks`).
4. `010_learn_system_extensions.sql`: Interactive extensions (`memory_maps`, `scenario_examples`, `flashcard_decks`, `flashcard_items`, `study_plans`, `exam_topic_weightage`).

---

## 2. LOGICAL CONTENT HIERARCHY

```
[ Examination Pathway ] (e.g. UPSC CSE, SSC CGL, IBPS PO)
         │
         ▼
[ Curricular Branch / Discipline ] (e.g. Reasoning Ability, Quantitative Aptitude)
         │
         ▼
[ Subject ] (e.g. Verbal Reasoning, Arithmetic)
         │
         ▼
[ Chapter ] (e.g. Analogy, Percentages, Syllogisms)
         │
         ▼
[ Concept Node ] (e.g. Word Analogy: Worker-Tool, Invariant Ratios)
         │
         ├───► [ Lesson Sequences ] (Visual Storytelling Layouts A–G)
         │
         ├───► [ Interactive Activities ] (15 Families via 12 Polymorphic Engines)
         │
         ├───► [ Concept Mind Map ] (Radial Graph: Nodes, Edges, Descriptors)
         │
         ├───► [ Original Practice Pool ] (>= 50 Questions per Concept)
         │
         └───► [ Authentic PYQ Archive ] (20–100 Verified Commission Records)
```

---

## 3. THE 28 CORE DATA ENTITIES SPECIFICATION

The educational content repository is composed of 28 synchronized relational and polymorphic entities:

### 3.1 Taxonomy & Curricular Entities (1–6)

#### Entity 1: `courses` (Curricular Branch / Discipline)
- **Table**: `public.courses`
- **Fields**: `id (UUID PK)`, `title (TEXT)`, `slug (TEXT UNIQUE)`, `serial_number (TEXT)`, `description (TEXT)`, `category (TEXT)`, `icon_name (TEXT)`, `display_order (INT)`, `is_published (BOOLEAN)`.
- **Validation**: `slug` must match regex `^[a-z0-9_-]+$`; `serial_number` formatted as `01`, `02`, etc.

#### Entity 2: `course_nodes` (Recursive Taxonomy Node)
- **Table**: `public.course_nodes`
- **Fields**: `id (UUID PK)`, `course_id (UUID FK)`, `parent_id (UUID FK nullable)`, `course_branch (TEXT)`, `serial_number (TEXT)`, `slug (TEXT)`, `title (TEXT)`, `node_type (TEXT)`, `depth (INT)`, `path (TEXT UNIQUE)`, `description (TEXT)`, `difficulty (TEXT)`, `display_order (INT)`, `is_published (BOOLEAN)`, `metadata (JSONB)`.
- **Constraints**: `node_type IN ('course', 'subject', 'chapter', 'subchapter', 'topic', 'concept', 'lesson', 'unit')`; `difficulty IN ('easy', 'medium', 'hard')`.

#### Entity 3: `course_prerequisites` (Directed Concept Graph)
- **Table**: `public.course_prerequisites`
- **Fields**: `id (UUID PK)`, `node_id (UUID FK)`, `prerequisite_node_id (UUID FK)`, `is_mandatory (BOOLEAN)`.
- **Constraint**: `UNIQUE (node_id, prerequisite_node_id)`. Cycle detection enforced via trigger.

#### Entity 4: `exam_topic_weightage` (Examination Matrix)
- **Table**: `public.exam_topic_weightage`
- **Fields**: `id (UUID PK)`, `course_node_id (UUID FK)`, `exam_name (TEXT)`, `tier_or_stage (TEXT)`, `expected_questions_min (INT)`, `expected_questions_max (INT)`, `weightage_tier (TEXT CHECK IN ('high', 'medium', 'low'))`.

#### Entity 5: `study_plans` (Curricular Milestones)
- **Table**: `public.study_plans`
- **Fields**: `id (UUID PK)`, `user_id (UUID FK)`, `target_exam (TEXT)`, `target_exam_date (DATE)`, `daily_study_minutes (INT)`, `is_active (BOOLEAN)`.

#### Entity 6: `study_plan_sessions` (Scheduled Retrieval Sessions)
- **Table**: `public.study_plan_sessions`
- **Fields**: `id (UUID PK)`, `plan_id (UUID FK)`, `course_node_id (UUID FK)`, `scheduled_date (DATE)`, `status (TEXT CHECK IN ('pending', 'completed', 'skipped'))`.

---

### 3.2 Pedagogical Lesson & Sequence Entities (7–12)

#### Entity 7: `lessons` (Curricular Learning Module)
- **Table**: `public.lessons`
- **Fields**: `id (UUID PK)`, `course_node_id (UUID FK)`, `title (TEXT)`, `slug (TEXT)`, `subtitle (TEXT)`, `estimated_duration_minutes (INT)`, `difficulty (TEXT)`, `is_published (BOOLEAN)`, `display_order (INT)`.

#### Entity 8: `lesson_blocks` (Polymorphic Content Payload)
- **Table**: `public.lesson_blocks`
- **Fields**: `id (UUID PK)`, `lesson_id (UUID FK)`, `block_type (TEXT)`, `sequence_order (INT)`, `content (JSONB NOT NULL)`, `display_order (INT)`.
- **Constraints**: `block_type IN ('concept_intro', 'definition', 'diagram', 'comparison', 'worked_example', 'exam_trap', 'mnemonic', 'timeline', 'table')`.

#### Entity 9: `worked_examples` (Multi-Step Solutions)
- **Table**: `public.worked_examples`
- **Fields**: `id (UUID PK)`, `lesson_id (UUID FK)`, `question_text (TEXT)`, `difficulty (TEXT)`, `steps (JSONB NOT NULL)`, `standard_solution (TEXT)`, `alternative_shortcuts (JSONB)`, `display_order (INT)`.

#### Entity 10: `memory_tricks` (Cognitive Retrieval Pegs)
- **Table**: `public.memory_tricks`
- **Fields**: `id (UUID PK)`, `lesson_id (UUID FK)`, `title (TEXT)`, `trick_type (TEXT CHECK IN ('acronym', 'visual_analogy', 'peg_system', 'rhyme'))`, `description (TEXT)`, `expansion (TEXT)`, `example (TEXT)`, `trigger_keywords (TEXT[])`.

#### Entity 11: `scenario_examples` (Contextual Case Studies)
- **Table**: `public.scenario_examples`
- **Fields**: `id (UUID PK)`, `course_node_id (UUID FK)`, `lesson_id (UUID FK nullable)`, `title (TEXT)`, `domain (TEXT)`, `narrative (TEXT)`, `concept_applied (TEXT)`, `worked_solution (TEXT)`, `key_insight (TEXT)`.

#### Entity 12: `memory_maps` (Dynamic Radial Graph Architecture)
- **Table**: `public.memory_maps`
- **Fields**: `id (UUID PK)`, `course_node_id (UUID FK)`, `lesson_id (UUID FK nullable)`, `title (TEXT)`, `description (TEXT)`, `graph_data (JSONB NOT NULL)`, `is_published (BOOLEAN)`.
- **`graph_data` JSON Schema**:
  ```json
  {
    "nodes": [
      {
        "id": "root",
        "label": "Analogy",
        "x": 350,
        "y": 200,
        "color": "#171B3A",
        "depth": 0,
        "description": "Governing relational doctrine A : B :: C : D."
      },
      {
        "id": "b1",
        "label": "Word Analogy",
        "x": 180,
        "y": 100,
        "color": "#1E3A8A",
        "depth": 1,
        "description": "Semantic relationships between instruments, workers, and causes."
      }
    ],
    "edges": [
      { "from": "root", "to": "b1", "label": "categorizes" }
    ]
  }
  ```

---

### 3.3 Activity & Interactive Practice Entities (13–18)

#### Entity 13: `activities` (Activity Master Envelope)
- **Table**: `public.activities` (or mapped polymorphic records in `public.lesson_blocks`)
- **Fields**: `id (UUID PK)`, `course_node_id (UUID FK)`, `concept_id (TEXT)`, `activity_name (TEXT)`, `activity_family (TEXT)`, `engine_type (TEXT)`, `difficulty (TEXT)`, `payload (JSONB NOT NULL)`, `is_published (BOOLEAN)`.
- **Payload Contract**: Conforms to the standard Activity Envelope defined in Section 5.

#### Entity 14: `flashcard_decks` (Spaced Retrieval Decks)
- **Table**: `public.flashcard_decks`
- **Fields**: `id (UUID PK)`, `course_node_id (UUID FK)`, `title (TEXT)`, `description (TEXT)`, `category (TEXT)`, `card_count (INT)`, `is_published (BOOLEAN)`.

#### Entity 15: `flashcard_items` (Bilateral Memory Cards)
- **Table**: `public.flashcard_items`
- **Fields**: `id (UUID PK)`, `deck_id (UUID FK)`, `front_text (TEXT)`, `back_text (TEXT)`, `hint (TEXT)`, `mnemonic_trigger (TEXT)`, `latex_formula (TEXT)`, `display_order (INT)`.

#### Entity 16: `user_flashcard_progress` (SM-2 Spaced Retrieval Telemetry)
- **Table**: `public.user_flashcard_progress`
- **Fields**: `id (UUID PK)`, `user_id (UUID FK)`, `card_id (UUID FK)`, `box_level (INT)`, `easiness_factor (NUMERIC(4,2) DEFAULT 2.50)`, `repetition_count (INT DEFAULT 0)`, `interval_days (INT DEFAULT 1)`, `next_review_due (TIMESTAMPTZ)`, `last_reviewed_at (TIMESTAMPTZ)`.

#### Entity 17: `user_topic_progress` (Curriculum Node Mastery)
- **Table**: `public.user_topic_progress`
- **Fields**: `id (UUID PK)`, `user_id (UUID FK)`, `topic_id (TEXT)`, `status (TEXT CHECK IN ('not_started', 'in_progress', 'completed', 'mastered'))`, `accuracy_rate (NUMERIC(5,2))`, `time_spent_seconds (INT)`, `last_studied_at (TIMESTAMPTZ)`.

#### Entity 18: `user_activity_log` (Interaction Audit Telemetry)
- **Table**: `public.user_activity_log`
- **Fields**: `id (UUID PK)`, `user_id (UUID FK)`, `activity_type (TEXT)`, `target_entity_id (TEXT)`, `action (TEXT)`, `metadata (JSONB)`, `created_at (TIMESTAMPTZ)`.

---

### 3.4 Question Bank & Examination Entities (19–28)

#### Entity 19: `questions` (Master Question Repository)
- **Table**: `public.questions`
- **Fields**: `id (UUID PK)`, `topic_id (UUID FK)`, `question_text (TEXT NOT NULL)`, `question_type (TEXT NOT NULL)`, `difficulty (TEXT NOT NULL)`, `marks (NUMERIC(5,2) DEFAULT 1.0)`, `negative_marks (NUMERIC(5,2) DEFAULT 0.0)`, `language (TEXT DEFAULT 'en')`, `status (TEXT NOT NULL DEFAULT 'draft')`, `image_url (TEXT)`, `passage_context (TEXT)`, `created_at (TIMESTAMPTZ)`, `updated_at (TIMESTAMPTZ)`.
- **Constraints**: `question_type IN ('single_choice', 'multiple_choice', 'true_false', 'assertion_reason', 'passage', 'matching', 'numerical')`; `status IN ('draft', 'pending_review', 'approved', 'published', 'archived')`.

#### Entity 20: `question_options` (Response Options)
- **Table**: `public.question_options`
- **Fields**: `id (UUID PK)`, `question_id (UUID FK)`, `option_text (TEXT NOT NULL)`, `option_order (INT NOT NULL)`.

#### Entity 21: `question_answers` (Protected Answer Key — Server Privileged)
- **Table**: `public.question_answers`
- **Fields**: `id (UUID PK)`, `question_id (UUID FK)`, `correct_option_id (UUID FK REFERENCES public.question_options(id))`.
- **Security Policy**: Protected by Row Level Security (RLS). Never readable by public anonymous candidates.

#### Entity 22: `question_explanations` (Detailed Solution Analysis)
- **Table**: `public.question_explanations`
- **Fields**: `id (UUID PK)`, `question_id (UUID FK)`, `explanation_text (TEXT NOT NULL)`, `shortcut_trick (TEXT)`, `elimination_rationale (JSONB)`.

#### Entity 23: `tags` & `question_tags` (Cross-Curricular Taxonomy)
- **Tables**: `public.tags` and `public.question_tags`
- **Fields**: `tag_id (UUID PK)`, `name (TEXT UNIQUE)`, `category (TEXT)`; `question_id (UUID FK)`, `tag_id (UUID FK)`.

#### Entity 24: `pyq_records` (Official Previous Year Question Provenance)
- **Table**: `public.questions` (via metadata columns or joined `public.pyq_metadata`)
- **Fields**: `exam_name (TEXT)`, `conducting_body (TEXT)`, `exam_year (INT)`, `paper (TEXT)`, `shift_or_set (TEXT)`, `question_number (INT)`, `source_document (TEXT)`, `verification_status (TEXT CHECK IN ('verified_official_pdf', 'pending_audit', 'unofficial_key'))`.

#### Entity 25: `quizzes` (Assessment Assembly)
- **Table**: `public.quizzes`
- **Fields**: `id (UUID PK)`, `title (TEXT)`, `slug (TEXT UNIQUE)`, `description (TEXT)`, `duration_minutes (INT)`, `total_marks (NUMERIC(6,2))`, `pass_marks (NUMERIC(6,2))`, `negative_marking (NUMERIC(4,2))`, `is_published (BOOLEAN)`.

#### Entity 26: `quiz_questions` (Assessment Question Mapping)
- **Table**: `public.quiz_questions`
- **Fields**: `id (UUID PK)`, `quiz_id (UUID FK)`, `question_id (UUID FK)`, `question_order (INT NOT NULL)`.

#### Entity 27: `quiz_attempts` (Candidate Assessment Sessions)
- **Table**: `public.quiz_attempts`
- **Fields**: `id (UUID PK)`, `quiz_id (UUID FK)`, `user_id (UUID FK)`, `started_at (TIMESTAMPTZ)`, `submitted_at (TIMESTAMPTZ)`, `score (NUMERIC(6,2))`, `accuracy_rate (NUMERIC(5,2))`, `status (TEXT CHECK IN ('in_progress', 'completed', 'abandoned'))`.

#### Entity 28: `quiz_responses` (Item-Level Attempt Responses)
- **Table**: `public.quiz_responses`
- **Fields**: `id (UUID PK)`, `attempt_id (UUID FK)`, `question_id (UUID FK)`, `selected_option_id (UUID FK nullable)`, `is_correct (BOOLEAN)`, `time_spent_seconds (INT)`, `marks_awarded (NUMERIC(4,2))`.

---

## 4. LESSON CONTENT SERIALIZATION CONTRACT

Every visual storytelling sequence is stored in `public.lesson_blocks.content` conforming to this schema:

```json
{
  "sequence_id": "seq-analogy-intro-01",
  "sequence_type": "concept_intro",
  "title": "The Relational Invariance Principle",
  "subtitle": "Structural Rule A : B :: C : D",
  "hero_statement": "Analogy is not about word definitions. It is about the invariant relationship connecting two entities.",
  "explanation": "In every competitive examination analogy A : B :: C : D, your objective is to isolate the governing function R such that R(A) = B. The exact same function must hold for R(C) = D, strictly preserving both category and direction.",
  "interactive_parts": [
    {
      "label": "Bridge Function R(A, B)",
      "text": "The precise, unarguable sentence connecting Term A to Term B.",
      "role": "Governing Rule"
    },
    {
      "label": "Directional Invariance",
      "text": "Vector orientation must match: Tool to Worker cannot pair with Worker to Tool.",
      "role": "Vector Constraint"
    }
  ],
  "diagram_config": {
    "diagram_type": "analogy_bridge",
    "modalities": ["word", "number", "alphabet"]
  },
  "exam_trap": {
    "trap_name": "The Order Reversal Trap",
    "fallacy": "Selecting B : A when the prompt gave A : B.",
    "speed_rule": "Directionality Invariance: Verify grammatical arrow matches prompt."
  }
}
```

---

## 5. REUSABLE ACTIVITY ENVELOPE SCHEMA

Interactive activities store their execution configuration inside a standardized JSON envelope:

```json
{
  "activity_envelope": {
    "envelope_version": "2.0.0",
    "activity_id": "act-num-analogy-cube-01",
    "activity_type": "fill_missing",
    "engine": "CompletionEngine",
    "concept_id": "concept-number-analogy-powers",
    "metadata": {
      "difficulty": "medium",
      "recommended_time_seconds": 30,
      "calculator_allowed": false,
      "keyboard_shortcut": "Space"
    },
    "interaction": {
      "prompt": "Determine the governing algebraic invariant and complete the analogy:",
      "sentence_with_blank": "In the analogy 6 : 222 :: 7 : ?, the governing rule is n : (n³ + n). Applying this to 7 gives 7³ + 7 = _______.",
      "options": [
        { "id": "opt-1", "text": "350", "is_correct": true },
        { "id": "opt-2", "text": "343", "is_correct": false, "trap_note": "Cube without adding n" },
        { "id": "opt-3", "text": "357", "is_correct": false },
        { "id": "opt-4", "text": "336", "is_correct": false }
      ]
    },
    "evaluation": {
      "scoring": {
        "correct_points": 1.0,
        "penalty_points": 0.0,
        "partial_credit": false
      },
      "feedback": {
        "immediate": true,
        "explanation": "For 6: 6³ + 6 = 216 + 6 = 222. For 7: 7³ + 7 = 343 + 7 = 350. Option 343 is a cube trap without adding n."
      }
    }
  }
}
```

---

## 6. SERVER-SIDE ANSWER SECURITY & ACCESS CONTROL (RLS)

Aptixa enforces strict zero-knowledge student delivery payloads. Correct answers are never sent to client web browsers prior to test submission.

### 6.1 Row Level Security (RLS) Policies

```sql
-- 1. Candidate Delivery Policy: Questions and Options are readable by all authenticated users
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public questions are viewable by active users" 
ON public.questions FOR SELECT 
USING (status = 'published');

ALTER TABLE public.question_options ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Options are viewable for published questions" 
ON public.question_options FOR SELECT 
USING (EXISTS (
    SELECT 1 FROM public.questions 
    WHERE questions.id = question_options.question_id 
    AND questions.status = 'published'
));

-- 2. Answer Protection Policy: question_answers is strictly locked from public reads
ALTER TABLE public.question_answers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Answers are strictly locked from students" 
ON public.question_answers FOR SELECT 
USING (
    -- Only administrative service roles can inspect raw answer keys
    auth.jwt() ->> 'role' = 'service_role'
);

-- 3. Student Attempt Security: Candidates may only view their own submissions
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only read and insert their own attempts" 
ON public.quiz_attempts FOR ALL 
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);
```

### 6.2 Atomic Server Evaluation Architecture
When a student submits an answer during Practice or Exam mode:
1. Client calls Next.js Server Action (`evaluatePracticeAnswerAction` in `actions.ts`).
2. Server evaluates the candidate's selected `option_id` against `public.question_answers` via an internal `createAdminClient()`.
3. Server records attempt telemetry in `public.quiz_responses` and returns:
   - `isCorrect: boolean`
   - `correctOptionId: string`
   - `explanation: string` (from `public.question_explanations`)
   - `optionEliminationRationale: JSONB`
4. Answer keys never leak into pre-rendered HTML or client state.

---

## 7. PUBLISHING & AUDIT LIFECYCLE

```
[ draft ] ──► [ pending_review ] ──► [ approved ] ──► [ published ] ──► [ archived ]
    ▲                 │
    └──── [ revise ] ◄┘
```

1. **`draft`**: Content generated by AI or entered by author. Incomplete coverage matrix.
2. **`pending_review`**: Submitted for QA inspection. Automated Zod validator checks syntax, formulas, and distractor presence.
3. **`approved`**: Senior Academic Auditor verified source provenance (Tier 1/2) and 18-point coverage.
4. **`published`**: Materialized into public caching layers and active student delivery routes.
5. **`archived`**: Superseded by updated commission syllabus guidelines. Historical student attempt records remain immutably linked.

---

## 8. DATABASE PERFORMANCE & QUERY PATTERNS

With over 21,457 course nodes and millions of potential questions, high-performance indexing is non-negotiable:

### 8.1 Critical Database Indexes
```sql
-- 1. Taxonomy Path Lookup (Sub-millisecond route resolution)
CREATE INDEX IF NOT EXISTS idx_course_nodes_path ON public.course_nodes(path);
CREATE INDEX IF NOT EXISTS idx_course_nodes_parent_id ON public.course_nodes(parent_id);

-- 2. Question Filter Composite Index (Difficulty, Topic, Status)
CREATE INDEX IF NOT EXISTS idx_questions_topic_status 
ON public.questions(topic_id, status, difficulty);

-- 3. Inverted Full-Text GIN Index (KaTeX & Question Search)
CREATE INDEX IF NOT EXISTS idx_questions_text_search 
ON public.questions USING gin(to_tsvector('english', question_text));

-- 4. Tag Association Index
CREATE INDEX IF NOT EXISTS idx_question_tags_composite 
ON public.question_tags(tag_id, question_id);

-- 5. Student Retrieval Schedule Index (SM-2 Queue)
CREATE INDEX IF NOT EXISTS idx_user_flashcard_due 
ON public.user_flashcard_progress(user_id, next_review_due);
```

### 8.2 In-Memory Taxonomy Caching Pattern
To avoid 7,000ms remote database roundtrips during file tree expansion, taxonomy nodes are cached in memory via `loadTaxonomy()` (`CourseDirectoryTree.tsx`). Direct child disclosure queries execute in $< 1\text{ms}$ locally, while dynamic mutations write back asynchronously.

---

## 9. DATA QUALITY & SANITY VALIDATION SUITE

Every automated import or AI generator script must run automated validation against this checklist:

```typescript
// Zod Verification Schema for Educational Questions
export const QuestionIngestionSchema = z.object({
  question_text: z.string().min(10, 'Question stem must be substantive'),
  question_type: z.enum(['single_choice', 'multiple_choice', 'true_false', 'assertion_reason', 'passage', 'matching', 'numerical']),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  marks: z.number().positive(),
  negative_marks: z.number().nonnegative(),
  options: z.array(z.object({
    option_text: z.string().min(1),
    option_order: z.number().int().positive()
  })).min(2, 'At least two options required'),
  correct_option_indices: z.array(z.number().int().nonnegative()).min(1),
  explanation: z.string().min(20, 'Explanations must detail solving logic'),
  elimination_rationale: z.record(z.string(), z.string()).optional(),
  source_tier: z.number().int().min(1).max(7),
  source_citation: z.string().min(10)
});
```

All content failing this validation is immediately quarantined in `public.question_import_rows` with descriptive error logs and rejected from production publication.
