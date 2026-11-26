-- ============================================================================
-- Aptixa Interactive Learn System Extensions
-- Migration: 010_learn_system_extensions.sql
-- Covers: memory_maps, scenario_examples, flashcard_decks, flashcard_items,
--         user_flashcard_progress, study_plans, study_plan_sessions,
--         exam_topic_weightage, and PYQ question attributes.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. MEMORY MAPS & GRAPH ASSOCIATIONS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.memory_maps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_node_id UUID REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    graph_data JSONB NOT NULL DEFAULT '{"nodes": [], "edges": []}'::jsonb,
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 2. REAL-LIFE SCENARIOS & NARRATIVE EXAMPLES
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.scenario_examples (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_node_id UUID REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    domain TEXT NOT NULL,
    narrative TEXT NOT NULL,
    concept_applied TEXT NOT NULL,
    worked_solution TEXT NOT NULL,
    key_insight TEXT,
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 3. FLASHCARD DECKS & RECALL ITEMS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.flashcard_decks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_node_id UUID REFERENCES public.course_nodes(id) ON DELETE SET NULL,
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    description TEXT,
    category TEXT,
    card_count INT NOT NULL DEFAULT 0,
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.flashcard_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    deck_id UUID NOT NULL REFERENCES public.flashcard_decks(id) ON DELETE CASCADE,
    front_text TEXT NOT NULL,
    front_latex TEXT,
    back_text TEXT NOT NULL,
    back_latex TEXT,
    hint TEXT,
    trick TEXT,
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- User flashcard SM-2 learning progress
CREATE TABLE IF NOT EXISTS public.user_flashcard_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    flashcard_item_id UUID NOT NULL REFERENCES public.flashcard_items(id) ON DELETE CASCADE,
    repetition_number INT NOT NULL DEFAULT 0,
    interval_days INT NOT NULL DEFAULT 1,
    ease_factor NUMERIC(4,2) NOT NULL DEFAULT 2.50,
    next_review_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_reviewed_at TIMESTAMPTZ,
    total_reviews INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_user_flashcard UNIQUE (user_id, flashcard_item_id)
);

-- ============================================================================
-- 4. STRATEGIC STUDY PLANS & SESSIONS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.study_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    plan_name TEXT NOT NULL,
    target_exam TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    daily_hours NUMERIC(3,1) NOT NULL DEFAULT 2.0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.study_plan_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plan_id UUID NOT NULL REFERENCES public.study_plans(id) ON DELETE CASCADE,
    scheduled_date DATE NOT NULL,
    course_node_id UUID REFERENCES public.course_nodes(id) ON DELETE SET NULL,
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE SET NULL,
    node_title TEXT,
    node_path TEXT,
    session_type TEXT NOT NULL CHECK (session_type IN ('learn_new', 'practice', 'revision', 'flashcard', 'pyq')),
    duration_minutes INT NOT NULL DEFAULT 30,
    is_completed BOOLEAN NOT NULL DEFAULT false,
    completed_at TIMESTAMPTZ
);

-- ============================================================================
-- 5. EXAM TOPIC WEIGHTAGE & PYQ ATTRIBUTES
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.exam_topic_weightage (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    exam_id UUID NOT NULL REFERENCES public.exam_categories(id) ON DELETE CASCADE,
    course_node_id UUID NOT NULL REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    weightage_tier TEXT NOT NULL CHECK (weightage_tier IN ('critical', 'high', 'medium', 'low')),
    avg_questions_per_exam NUMERIC(5,2),
    last_appeared_year INT,
    frequency_note TEXT,
    CONSTRAINT unique_exam_topic_weightage UNIQUE (exam_id, course_node_id)
);

-- Extend questions table for Previous Year Question intelligence
ALTER TABLE public.questions
    ADD COLUMN IF NOT EXISTS is_pyq BOOLEAN DEFAULT false,
    ADD COLUMN IF NOT EXISTS pyq_year INT,
    ADD COLUMN IF NOT EXISTS pyq_exam_id UUID REFERENCES public.exam_categories(id) ON DELETE SET NULL;

-- ============================================================================
-- 6. INDEXES
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_memory_maps_node ON public.memory_maps(course_node_id);
CREATE INDEX IF NOT EXISTS idx_memory_maps_lesson ON public.memory_maps(lesson_id);
CREATE INDEX IF NOT EXISTS idx_scenario_examples_node ON public.scenario_examples(course_node_id);
CREATE INDEX IF NOT EXISTS idx_scenario_examples_lesson ON public.scenario_examples(lesson_id);
CREATE INDEX IF NOT EXISTS idx_flashcard_items_deck ON public.flashcard_items(deck_id);
CREATE INDEX IF NOT EXISTS idx_user_flashcard_user ON public.user_flashcard_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_flashcard_review ON public.user_flashcard_progress(user_id, next_review_at);
CREATE INDEX IF NOT EXISTS idx_study_plans_user ON public.study_plans(user_id);
CREATE INDEX IF NOT EXISTS idx_study_sessions_plan ON public.study_plan_sessions(plan_id);
CREATE INDEX IF NOT EXISTS idx_study_sessions_date ON public.study_plan_sessions(scheduled_date);
CREATE INDEX IF NOT EXISTS idx_exam_weightage_node ON public.exam_topic_weightage(course_node_id);
CREATE INDEX IF NOT EXISTS idx_questions_pyq ON public.questions(is_pyq) WHERE is_pyq = true;

-- ============================================================================
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE public.memory_maps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scenario_examples ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcard_decks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcard_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_flashcard_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_plan_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_topic_weightage ENABLE ROW LEVEL SECURITY;

-- Public content read access
CREATE POLICY "Public read memory maps" ON public.memory_maps FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public read scenario examples" ON public.scenario_examples FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public read flashcard decks" ON public.flashcard_decks FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public read flashcard items" ON public.flashcard_items FOR SELECT TO public USING (true);
CREATE POLICY "Public read exam weightage" ON public.exam_topic_weightage FOR SELECT TO public USING (true);

-- User-scoped access policies
CREATE POLICY "Users manage own flashcard progress" ON public.user_flashcard_progress
    FOR ALL TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own study plans" ON public.study_plans
    FOR ALL TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own study plan sessions" ON public.study_plan_sessions
    FOR ALL TO authenticated
    USING (plan_id IN (SELECT id FROM public.study_plans WHERE user_id = auth.uid()))
    WITH CHECK (plan_id IN (SELECT id FROM public.study_plans WHERE user_id = auth.uid()));

-- ============================================================================
-- 8. INITIAL SEED DATA FOR EXTENSIONS
-- ============================================================================

-- Seed Flashcard Deck for Train Kinematics
INSERT INTO public.flashcard_decks (id, title, description, category, card_count, display_order, is_published)
VALUES
('dddd0000-0000-0000-0000-000000000001', 'Train Relative Velocity & Kinematics', 'Formulas for relative velocity, stationary object crossing, and platform crossing times.', 'Quantitative Aptitude', 2, 1, true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.flashcard_items (id, deck_id, front_text, front_latex, back_text, back_latex, hint, trick, display_order)
VALUES
('eeee0000-0000-0000-0000-000000000001', 'dddd0000-0000-0000-0000-000000000001', 'What is the time required for a train of length L moving at speed S to cross a pole?', 't = \\frac{L}{S}', 'Time = L / S (Speed must be in m/s)', 't = \\frac{L}{S}', 'A pole has zero effective length.', 'Multiply km/h by 5/18 to obtain m/s.', 1),
('eeee0000-0000-0000-0000-000000000002', 'dddd0000-0000-0000-0000-000000000001', 'How do you calculate effective distance when a train crosses a platform of length P?', 'D = L + P', 'Total Distance = Length of Train + Length of Platform', 'D = L_{train} + L_{platform}', 'The front of the train enters and the rear exits.', 'Never forget to add the train own length.', 2)
ON CONFLICT (id) DO NOTHING;

-- Seed Scenario Example for Compound Interest
INSERT INTO public.scenario_examples (id, title, domain, narrative, concept_applied, worked_solution, key_insight, display_order, is_published)
VALUES
('ffff0000-0000-0000-0000-000000000001', 'Agricultural Cooperative Loan Disbursal', 'Banking & Commercial Credit (SBI/IBPS)', 'A district cooperative bank in Cuttack disbursed an agricultural equipment loan of Rs 50,000 at 10% per annum. The loan agreement specifies quarterly compounding for 2 years. Officer Sharma must evaluate whether the total interest payout exceeds Rs 10,000.', 'Compound Interest with Quarterly Frequency (n = 4)', 'Step 1: P = Rs 50,000, r = 10% = 0.10, n = 4, t = 2 years.\nStep 2: Quarterly rate i = 0.10 / 4 = 0.025 (2.5%). Total periods N = 4 * 2 = 8.\nStep 3: A = 50000 * (1.025)^8 = 50000 * 1.2184 = Rs 60,920.\nStep 4: CI = A - P = Rs 60,920 - Rs 50,000 = Rs 10,920.', 'Because the interest compounds quarterly, the accumulated interest (Rs 10,920) exceeds the simple interest benchmark (Rs 10,000) by Rs 920. Always check the compounding frequency first.', 1, true)
ON CONFLICT (id) DO NOTHING;
