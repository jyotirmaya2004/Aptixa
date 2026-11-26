-- ============================================================================
-- Aptixa MCQ Question Bank Management System Schema
-- Migration: 001_mcq_system_schema.sql
-- Covers all 18 core, import, review, quiz, and audit tables with RLS and indexes.
-- ============================================================================

-- Enable pgcrypto extension for UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. CORE QUESTION MANAGEMENT TABLES
-- ============================================================================

-- 1. Subjects
CREATE TABLE IF NOT EXISTS public.subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Topics (supports hierarchical subtopics via parent_topic_id)
CREATE TABLE IF NOT EXISTS public.topics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
    parent_topic_id UUID REFERENCES public.topics(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Questions
CREATE TABLE IF NOT EXISTS public.questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_type TEXT NOT NULL CHECK (question_type IN ('single_choice', 'multiple_choice', 'true_false', 'assertion_reason', 'passage')),
    difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
    marks NUMERIC(5,2) NOT NULL DEFAULT 1.0,
    negative_marks NUMERIC(5,2) NOT NULL DEFAULT 0.0,
    language TEXT NOT NULL DEFAULT 'en',
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'pending_review', 'approved', 'published', 'archived')),
    image_url TEXT,
    passage_context TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Question Options
CREATE TABLE IF NOT EXISTS public.question_options (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    option_text TEXT NOT NULL,
    option_order INTEGER NOT NULL DEFAULT 1
);

-- 5. Question Answers (Supports single & multiple correct options)
CREATE TABLE IF NOT EXISTS public.question_answers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    correct_option_id UUID NOT NULL REFERENCES public.question_options(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_question_correct_option UNIQUE (question_id, correct_option_id)
);

-- 6. Question Explanations
CREATE TABLE IF NOT EXISTS public.question_explanations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL UNIQUE REFERENCES public.questions(id) ON DELETE CASCADE,
    explanation TEXT NOT NULL,
    solution TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Question Tags
CREATE TABLE IF NOT EXISTS public.question_tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE
);

-- 8. Question Tag Mapping
CREATE TABLE IF NOT EXISTS public.question_tag_mapping (
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    tag_id UUID NOT NULL REFERENCES public.question_tags(id) ON DELETE CASCADE,
    PRIMARY KEY (question_id, tag_id)
);

-- 9. Question Sources
CREATE TABLE IF NOT EXISTS public.question_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    source_type TEXT NOT NULL CHECK (source_type IN ('manual', 'bulk_import', 'ai_generated', 'textbook', 'past_paper')),
    source_reference TEXT,
    created_by TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 2. IMPORT AND AI MANAGEMENT TABLES
-- ============================================================================

-- 10. Question Import Jobs
CREATE TABLE IF NOT EXISTS public.question_import_jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_name TEXT NOT NULL,
    file_type TEXT NOT NULL CHECK (file_type IN ('xlsx', 'csv', 'json')),
    total_rows INTEGER NOT NULL DEFAULT 0,
    successful_rows INTEGER NOT NULL DEFAULT 0,
    failed_rows INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'staged' CHECK (status IN ('staged', 'processing', 'completed', 'failed')),
    created_by TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Import Rows (Staging table for bulk parsing & validation)
CREATE TABLE IF NOT EXISTS public.import_rows (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID NOT NULL REFERENCES public.question_import_jobs(id) ON DELETE CASCADE,
    row_number INTEGER NOT NULL,
    payload JSONB NOT NULL,
    validation_status TEXT NOT NULL DEFAULT 'pending' CHECK (validation_status IN ('pending', 'valid', 'invalid', 'imported')),
    error_message TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. AI Generation Jobs
CREATE TABLE IF NOT EXISTS public.ai_generation_jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT,
    prompt TEXT NOT NULL,
    model TEXT NOT NULL,
    parameters JSONB NOT NULL DEFAULT '{}'::jsonb,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'generating', 'completed', 'failed')),
    generated_count INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. Question Reviews
CREATE TABLE IF NOT EXISTS public.question_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    reviewer_id TEXT NOT NULL,
    decision TEXT NOT NULL CHECK (decision IN ('approved', 'rejected', 'revision_requested')),
    comments TEXT,
    reviewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 3. QUIZ MANAGEMENT TABLES
-- ============================================================================

-- 14. Quizzes
CREATE TABLE IF NOT EXISTS public.quizzes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    duration INTEGER NOT NULL DEFAULT 30, -- Duration in minutes
    total_marks NUMERIC(6,2) NOT NULL DEFAULT 0.0,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. Quiz Questions
CREATE TABLE IF NOT EXISTS public.quiz_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    marks NUMERIC(5,2) NOT NULL DEFAULT 1.0,
    question_order INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT uq_quiz_question UNIQUE (quiz_id, question_id)
);

-- 16. Quiz Attempts
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
    score NUMERIC(6,2) DEFAULT 0.0,
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    submitted_at TIMESTAMPTZ
);

-- 17. User Responses
CREATE TABLE IF NOT EXISTS public.user_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    attempt_id UUID NOT NULL REFERENCES public.quiz_attempts(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    selected_option_id UUID REFERENCES public.question_options(id) ON DELETE SET NULL,
    is_correct BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 18. Audit Logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT,
    action TEXT NOT NULL,
    entity_id TEXT,
    details JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 4. PERFORMANCE INDEXES
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_topics_subject_id ON public.topics(subject_id);
CREATE INDEX IF NOT EXISTS idx_topics_parent_topic_id ON public.topics(parent_topic_id);
CREATE INDEX IF NOT EXISTS idx_questions_topic_id ON public.questions(topic_id);
CREATE INDEX IF NOT EXISTS idx_questions_status ON public.questions(status);
CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON public.questions(difficulty);
CREATE INDEX IF NOT EXISTS idx_question_options_question_id ON public.question_options(question_id);
CREATE INDEX IF NOT EXISTS idx_question_answers_question_id ON public.question_answers(question_id);
CREATE INDEX IF NOT EXISTS idx_import_rows_job_id ON public.import_rows(job_id);
CREATE INDEX IF NOT EXISTS idx_question_reviews_question_id ON public.question_reviews(question_id);
CREATE INDEX IF NOT EXISTS idx_quiz_questions_quiz_id ON public.quiz_questions(quiz_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user_id ON public.quiz_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_quiz_id ON public.quiz_attempts(quiz_id);
CREATE INDEX IF NOT EXISTS idx_user_responses_attempt_id ON public.user_responses(attempt_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON public.audit_logs(action);

-- ============================================================================
-- 5. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS across all tables
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_explanations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_tag_mapping ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_import_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.import_rows ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_generation_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- 1. Subjects & Topics: Publicly readable by all users
CREATE POLICY "Allow public read access to subjects" ON public.subjects FOR SELECT USING (true);
CREATE POLICY "Allow public read access to topics" ON public.topics FOR SELECT USING (true);

-- 2. Questions & Options: Students see only published items; Admins/Reviewers see all
CREATE POLICY "Allow read published questions to students" ON public.questions FOR SELECT USING (
    status = 'published' OR (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'reviewer')
);

CREATE POLICY "Allow read options for visible questions" ON public.question_options FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM public.questions q
        WHERE q.id = question_options.question_id
        AND (q.status = 'published' OR (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'reviewer'))
    )
);

-- 3. Security Rule: Question Answers are STRICTLY RESTRICTED to Admin / Reviewers / Server functions.
-- Students must NEVER be able to query correct_option_id directly.
CREATE POLICY "Restrict answer key to admin and reviewer" ON public.question_answers FOR SELECT USING (
    (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'reviewer')
);

-- 4. Question Explanations: Restricted to admin/reviewer or after student test completion
CREATE POLICY "Allow explanations to admin or authorized flow" ON public.question_explanations FOR SELECT USING (
    (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'reviewer')
);

-- 5. Tags & Sources
CREATE POLICY "Allow public read tags" ON public.question_tags FOR SELECT USING (true);
CREATE POLICY "Allow public read tag mapping" ON public.question_tag_mapping FOR SELECT USING (true);
CREATE POLICY "Allow admin read sources" ON public.question_sources FOR SELECT USING (
    (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'reviewer')
);

-- 6. Quizzes: Published quizzes readable by public; all readable by admin
CREATE POLICY "Allow read published quizzes" ON public.quizzes FOR SELECT USING (
    status = 'published' OR (auth.jwt() ->> 'role') IN ('admin', 'super_admin')
);

CREATE POLICY "Allow read quiz questions" ON public.quiz_questions FOR SELECT USING (true);

-- 7. Quiz Attempts & User Responses: Users can view and manage their own attempts
CREATE POLICY "Users can manage their own attempts" ON public.quiz_attempts FOR ALL USING (
    auth.uid()::text = user_id OR (auth.jwt() ->> 'role') IN ('admin', 'super_admin')
);

CREATE POLICY "Users can manage their own responses" ON public.user_responses FOR ALL USING (
    EXISTS (
        SELECT 1 FROM public.quiz_attempts a
        WHERE a.id = user_responses.attempt_id
        AND (a.user_id = auth.uid()::text OR (auth.jwt() ->> 'role') IN ('admin', 'super_admin'))
    )
);

-- 8. Admin full write privileges (INSERT, UPDATE, DELETE) on all administrative tables
CREATE POLICY "Admins full access subjects" ON public.subjects FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin'));
CREATE POLICY "Admins full access topics" ON public.topics FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin'));
CREATE POLICY "Admins full access questions" ON public.questions FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin'));
CREATE POLICY "Admins full access options" ON public.question_options FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin'));
CREATE POLICY "Admins full access answers" ON public.question_answers FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin'));
CREATE POLICY "Admins full access explanations" ON public.question_explanations FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin'));
CREATE POLICY "Admins full access import jobs" ON public.question_import_jobs FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin'));
CREATE POLICY "Admins full access import rows" ON public.import_rows FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin'));
CREATE POLICY "Admins full access ai jobs" ON public.ai_generation_jobs FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin'));
CREATE POLICY "Admins full access reviews" ON public.question_reviews FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'reviewer'));
CREATE POLICY "Admins full access quizzes" ON public.quizzes FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin'));
CREATE POLICY "Admins full access quiz questions" ON public.quiz_questions FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin'));
CREATE POLICY "Admins full access audit logs" ON public.audit_logs FOR ALL USING ((auth.jwt() ->> 'role') IN ('admin', 'super_admin'));

-- ============================================================================
-- 5. ROLE PRIVILEGES & SCHEMA GRANTS
-- ============================================================================
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO postgres, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO postgres, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO postgres, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON ROUTINES TO postgres, anon, authenticated, service_role;

