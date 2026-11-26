-- ============================================================================
-- Aptixa Concept-Based Learning Management System (LMS) Schema
-- Migration: 006_concept_lms_schema.sql
-- Covers: courses, course_nodes, prerequisites, exam mappings, lessons,
--         lesson_sections, lesson_blocks, learning_methods, memory_tricks,
--         solved_examples, learning_resources, practice_sets, and student progress/revision.
-- ============================================================================

-- Enable pgcrypto extension for UUID generation if not already active
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. COURSES & HIERARCHY
-- ============================================================================

-- Courses: Master top-level learning tracks (e.g. Reasoning, Quant, General Studies)
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    serial_number TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    icon_name TEXT,
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Course Nodes: Unlimited hierarchical nesting (Course -> Subject -> Chapter -> Subchapter -> Topic -> Concept -> Lesson)
CREATE TABLE IF NOT EXISTS public.course_nodes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    parent_id UUID REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    course_branch TEXT NOT NULL,
    serial_number TEXT NOT NULL,
    slug TEXT NOT NULL,
    title TEXT NOT NULL,
    node_type TEXT NOT NULL CHECK (node_type IN ('course', 'subject', 'chapter', 'subchapter', 'topic', 'concept', 'lesson', 'unit')),
    depth INT NOT NULL DEFAULT 1,
    path TEXT NOT NULL UNIQUE,
    description TEXT,
    difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT true,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Course Prerequisites: Directed graph representing concept dependencies
CREATE TABLE IF NOT EXISTS public.course_prerequisites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    node_id UUID NOT NULL REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    prerequisite_node_id UUID NOT NULL REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    is_mandatory BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_node_prerequisite UNIQUE (node_id, prerequisite_node_id)
);

-- ============================================================================
-- 2. EXAM TAXONOMY & SYLLABUS MAPPING
-- ============================================================================

-- Exam Categories: Standardized competitive exams (UPSC CSE, OPSC, SSC CGL, Banking, Railway, etc.)
CREATE TABLE IF NOT EXISTS public.exam_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    conducting_body TEXT,
    description TEXT,
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Exam Syllabus Mappings: Maps concepts/topics to examination weightage without content duplication
CREATE TABLE IF NOT EXISTS public.exam_syllabus_mappings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    exam_id UUID NOT NULL REFERENCES public.exam_categories(id) ON DELETE CASCADE,
    course_node_id UUID NOT NULL REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    weightage_tier TEXT NOT NULL DEFAULT 'medium' CHECK (weightage_tier IN ('low', 'medium', 'high', 'critical')),
    frequency_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_exam_node_mapping UNIQUE (exam_id, course_node_id)
);

-- ============================================================================
-- 3. LESSONS, SECTIONS & POLYMORPHIC BLOCKS
-- ============================================================================

-- Lessons: Concrete study unit attached to a topic/concept node
CREATE TABLE IF NOT EXISTS public.lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_node_id UUID NOT NULL REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    slug TEXT NOT NULL,
    summary TEXT,
    duration_minutes INT NOT NULL DEFAULT 15,
    difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT true,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_node_lesson_slug UNIQUE (course_node_id, slug)
);

-- Lesson Sections: The 16 standardized modular components within each lesson
CREATE TABLE IF NOT EXISTS public.lesson_sections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    section_type TEXT NOT NULL CHECK (section_type IN (
        'introduction', 'learning_objectives', 'concept_explanation', 'detailed_theory',
        'definitions_and_facts', 'multiple_solving_methods', 'formulas_and_rules',
        'shortcuts_and_tricks', 'memory_techniques', 'solved_examples',
        'concept_based_practice', 'exam_level_practice', 'previous_year_questions',
        'chapter_summary', 'quick_revision', 'references'
    )),
    title TEXT NOT NULL,
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_lesson_section UNIQUE (lesson_id, section_type)
);

-- Lesson Blocks: Polymorphic extensible content payloads validated via Zod
CREATE TABLE IF NOT EXISTS public.lesson_blocks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    section_id UUID NOT NULL REFERENCES public.lesson_sections(id) ON DELETE CASCADE,
    lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    block_type TEXT NOT NULL CHECK (block_type IN (
        'concept', 'theory', 'definition', 'formula', 'method', 'memory_trick',
        'example', 'timeline', 'comparison', 'table', 'case_study', 'summary',
        'reference', 'logic_pattern', 'code_command', 'practice_embed'
    )),
    title TEXT,
    payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    display_order INT NOT NULL DEFAULT 0,
    schema_version INT NOT NULL DEFAULT 1,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 4. FIRST-CLASS METHODS, MEMORY TRICKS & EXAMPLES
-- ============================================================================

-- Learning Methods: Alternative approaches to the same concept (standard, shortcut, elimination)
CREATE TABLE IF NOT EXISTS public.learning_methods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    course_node_id UUID REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    approach_type TEXT NOT NULL CHECK (approach_type IN ('standard', 'shortcut', 'conceptual', 'elimination', 'visual')),
    description TEXT,
    steps JSONB NOT NULL DEFAULT '[]'::jsonb,
    time_complexity_seconds INT,
    pros TEXT[],
    cons TEXT[],
    formula TEXT,
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Memory Tricks: Mnemonics, memory pegs, visual analogies, and acronyms
CREATE TABLE IF NOT EXISTS public.memory_tricks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    course_node_id UUID REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    trick_type TEXT NOT NULL CHECK (trick_type IN ('mnemonic', 'visual_analogy', 'acronym', 'story', 'peg_system')),
    trigger_keywords TEXT[] NOT NULL DEFAULT '{}',
    description TEXT NOT NULL,
    example TEXT,
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Solved Examples: Worked problems with step-by-step logic and alternative solutions
CREATE TABLE IF NOT EXISTS public.solved_examples (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    course_node_id UUID REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_latex TEXT,
    difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    standard_solution TEXT NOT NULL,
    alternative_solution TEXT,
    key_takeaway TEXT,
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Learning Resources: Primary citations, standard textbooks, gazettes, NCERT references
CREATE TABLE IF NOT EXISTS public.learning_resources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    course_node_id UUID REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    resource_type TEXT NOT NULL CHECK (resource_type IN ('ncert', 'standard_book', 'official_gazette', 'research_paper', 'web_link')),
    title TEXT NOT NULL,
    author TEXT,
    edition_or_chapter TEXT,
    url TEXT,
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 5. PRACTICE SETS & QUESTION BANK LINKAGE
-- ============================================================================

-- Link existing questions table to course nodes & lessons
ALTER TABLE public.questions 
ADD COLUMN IF NOT EXISTS course_node_id UUID REFERENCES public.course_nodes(id) ON DELETE SET NULL,
ADD COLUMN IF NOT EXISTS lesson_id UUID REFERENCES public.lessons(id) ON DELETE SET NULL;

-- Practice Sets: Curated sets for concept practice, topic practice, or timed drills
CREATE TABLE IF NOT EXISTS public.practice_sets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE SET NULL,
    course_node_id UUID REFERENCES public.course_nodes(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    slug TEXT NOT NULL,
    practice_type TEXT NOT NULL CHECK (practice_type IN ('concept', 'topic', 'difficulty', 'mixed', 'pyq', 'timed_test')),
    difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    total_questions INT NOT NULL DEFAULT 10,
    time_limit_minutes INT,
    pass_percentage NUMERIC(5,2) NOT NULL DEFAULT 60.00,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Practice Set Questions
CREATE TABLE IF NOT EXISTS public.practice_set_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    practice_set_id UUID NOT NULL REFERENCES public.practice_sets(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    display_order INT NOT NULL DEFAULT 0,
    CONSTRAINT unique_practice_set_question UNIQUE (practice_set_id, question_id)
);

-- Question Methods: Maps a question to an applicable learning method
CREATE TABLE IF NOT EXISTS public.question_methods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    learning_method_id UUID NOT NULL REFERENCES public.learning_methods(id) ON DELETE CASCADE,
    notes TEXT,
    CONSTRAINT unique_question_method UNIQUE (question_id, learning_method_id)
);

-- ============================================================================
-- 6. STUDENT PROGRESS, SPACED REPETITION & MISTAKES
-- ============================================================================

-- Student Lesson Progress
CREATE TABLE IF NOT EXISTS public.student_lesson_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed')),
    time_spent_seconds INT NOT NULL DEFAULT 0,
    last_accessed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    CONSTRAINT unique_student_lesson UNIQUE (user_id, lesson_id)
);

-- Student Topic / Concept Progress
CREATE TABLE IF NOT EXISTS public.student_topic_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    course_node_id UUID NOT NULL REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    mastery_score NUMERIC(5,2) NOT NULL DEFAULT 0.00 CHECK (mastery_score >= 0 AND mastery_score <= 100),
    total_attempted INT NOT NULL DEFAULT 0,
    correct_count INT NOT NULL DEFAULT 0,
    incorrect_count INT NOT NULL DEFAULT 0,
    last_practiced_at TIMESTAMPTZ,
    CONSTRAINT unique_student_topic UNIQUE (user_id, course_node_id)
);

-- Student Question Attempts
CREATE TABLE IF NOT EXISTS public.student_question_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE SET NULL,
    selected_option_id UUID REFERENCES public.question_options(id) ON DELETE SET NULL,
    is_correct BOOLEAN NOT NULL,
    time_taken_seconds INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Student Bookmarks: For saving key formulas, tricks, or tricky questions
CREATE TABLE IF NOT EXISTS public.student_bookmarks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    entity_type TEXT NOT NULL CHECK (entity_type IN ('lesson', 'block', 'method', 'trick', 'question')),
    entity_id UUID NOT NULL,
    note TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_student_bookmark UNIQUE (user_id, entity_type, entity_id)
);

-- Student Mistakes Log: Dedicated tracker for error analysis and correction
CREATE TABLE IF NOT EXISTS public.student_mistakes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    wrong_option_id UUID REFERENCES public.question_options(id) ON DELETE SET NULL,
    mistake_category TEXT NOT NULL DEFAULT 'conceptual' CHECK (mistake_category IN ('conceptual', 'calculation', 'misreading', 'formula', 'time_pressure')),
    review_count INT NOT NULL DEFAULT 1,
    is_resolved BOOLEAN NOT NULL DEFAULT false,
    last_reviewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_student_question_mistake UNIQUE (user_id, question_id)
);

-- Student Revision Schedule: SuperMemo-2 Spaced Repetition Algorithm
CREATE TABLE IF NOT EXISTS public.student_revision_schedule (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    course_node_id UUID REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    next_review_at TIMESTAMPTZ NOT NULL,
    interval_days INT NOT NULL DEFAULT 1,
    ease_factor NUMERIC(4,2) NOT NULL DEFAULT 2.50,
    repetition_number INT NOT NULL DEFAULT 0,
    last_reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 7. PERFORMANCE INDEXES
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_course_nodes_course_id ON public.course_nodes(course_id);
CREATE INDEX IF NOT EXISTS idx_course_nodes_parent_id ON public.course_nodes(parent_id);
CREATE INDEX IF NOT EXISTS idx_course_nodes_serial ON public.course_nodes(serial_number);
CREATE INDEX IF NOT EXISTS idx_course_nodes_path ON public.course_nodes(path);
CREATE INDEX IF NOT EXISTS idx_course_nodes_type ON public.course_nodes(node_type);

CREATE INDEX IF NOT EXISTS idx_lessons_course_node_id ON public.lessons(course_node_id);
CREATE INDEX IF NOT EXISTS idx_lessons_slug ON public.lessons(slug);
CREATE INDEX IF NOT EXISTS idx_lesson_sections_lesson_id ON public.lesson_sections(lesson_id);
CREATE INDEX IF NOT EXISTS idx_lesson_blocks_section_id ON public.lesson_blocks(section_id);
CREATE INDEX IF NOT EXISTS idx_lesson_blocks_lesson_id ON public.lesson_blocks(lesson_id);
CREATE INDEX IF NOT EXISTS idx_lesson_blocks_type ON public.lesson_blocks(block_type);

CREATE INDEX IF NOT EXISTS idx_learning_methods_lesson ON public.learning_methods(lesson_id);
CREATE INDEX IF NOT EXISTS idx_memory_tricks_lesson ON public.memory_tricks(lesson_id);
CREATE INDEX IF NOT EXISTS idx_solved_examples_lesson ON public.solved_examples(lesson_id);

CREATE INDEX IF NOT EXISTS idx_student_lesson_prog_user ON public.student_lesson_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_student_topic_prog_user ON public.student_topic_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_student_attempts_user ON public.student_question_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_student_mistakes_user ON public.student_mistakes(user_id);
CREATE INDEX IF NOT EXISTS idx_student_revision_next ON public.student_revision_schedule(user_id, next_review_at);

-- ============================================================================
-- 8. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_nodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_prerequisites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_syllabus_mappings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_methods ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memory_tricks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.solved_examples ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.practice_sets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.practice_set_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_methods ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.student_lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_topic_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_question_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_mistakes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_revision_schedule ENABLE ROW LEVEL SECURITY;

-- Public read access for published educational content
CREATE POLICY "Public read published courses" ON public.courses FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public read published nodes" ON public.course_nodes FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public read prerequisites" ON public.course_prerequisites FOR SELECT TO public USING (true);
CREATE POLICY "Public read exam categories" ON public.exam_categories FOR SELECT TO public USING (true);
CREATE POLICY "Public read syllabus mappings" ON public.exam_syllabus_mappings FOR SELECT TO public USING (true);
CREATE POLICY "Public read published lessons" ON public.lessons FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public read published sections" ON public.lesson_sections FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public read published blocks" ON public.lesson_blocks FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public read published methods" ON public.learning_methods FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public read published tricks" ON public.memory_tricks FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public read published examples" ON public.solved_examples FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public read resources" ON public.learning_resources FOR SELECT TO public USING (true);
CREATE POLICY "Public read practice sets" ON public.practice_sets FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public read practice questions" ON public.practice_set_questions FOR SELECT TO public USING (true);
CREATE POLICY "Public read question methods" ON public.question_methods FOR SELECT TO public USING (true);

-- Student private access policies (Users can strictly view and manage only their own data)
CREATE POLICY "Students manage own lesson progress" ON public.student_lesson_progress FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Students manage own topic progress" ON public.student_topic_progress FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Students manage own question attempts" ON public.student_question_attempts FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Students manage own bookmarks" ON public.student_bookmarks FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Students manage own mistakes" ON public.student_mistakes FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Students manage own revision schedule" ON public.student_revision_schedule FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
