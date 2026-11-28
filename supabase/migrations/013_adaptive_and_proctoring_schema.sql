-- ==============================================================================
-- Migration: 013_adaptive_and_proctoring_schema.sql
-- Description: IRT Item Parameters, Bayesian Knowledge Tracing (BKT), 
--              Proctoring Sessions, Violations & PYQ Source Provenance.
-- ==============================================================================

-- 1. IRT (Item Response Theory) Parameters (2PL / 3PL)
CREATE TABLE IF NOT EXISTS public.irt_parameters (
    question_id UUID PRIMARY KEY REFERENCES public.questions(id) ON DELETE CASCADE,
    a_j FLOAT NOT NULL DEFAULT 1.0, -- Item Discrimination parameter
    b_j FLOAT NOT NULL DEFAULT 0.0, -- Item Difficulty parameter (-3.0 to +3.0)
    c_j FLOAT DEFAULT 0.25,        -- Pseudo-guessing parameter (optional)
    calibrated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_irt_params_b_j ON public.irt_parameters(b_j);

-- 2. Student Knowledge State Vector (Bayesian Knowledge Tracing - BKT)
CREATE TABLE IF NOT EXISTS public.knowledge_states (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    subtopic_id UUID NOT NULL REFERENCES public.subtopics(id) ON DELETE CASCADE,
    p_learn FLOAT NOT NULL DEFAULT 0.1,    -- P(Ln): Probability concept is currently mastered
    p_transit FLOAT NOT NULL DEFAULT 0.15, -- P(T): Transition probability per practice opportunity
    p_slip FLOAT NOT NULL DEFAULT 0.1,     -- P(S): Probability of slipping given concept known
    p_guess FLOAT NOT NULL DEFAULT 0.25,   -- P(G): Probability of guessing given concept unknown
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    UNIQUE(user_id, subtopic_id)
);

CREATE INDEX IF NOT EXISTS idx_knowledge_states_user ON public.knowledge_states(user_id);
CREATE INDEX IF NOT EXISTS idx_knowledge_states_subtopic ON public.knowledge_states(subtopic_id);

-- RLS: Students only manage their own knowledge state
ALTER TABLE public.knowledge_states ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own knowledge state"
    ON public.knowledge_states FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can update own knowledge state"
    ON public.knowledge_states FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own knowledge state"
    ON public.knowledge_states FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- 3. Edge AI Proctoring Sessions
CREATE TABLE IF NOT EXISTS public.proctoring_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_attempt_id UUID NOT NULL REFERENCES public.quiz_attempts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    started_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    ended_at TIMESTAMPTZ,
    final_integrity_score INT NOT NULL DEFAULT 100, -- 0 to 100
    event_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_proctoring_sessions_attempt ON public.proctoring_sessions(quiz_attempt_id);
CREATE INDEX IF NOT EXISTS idx_proctoring_sessions_user ON public.proctoring_sessions(user_id);

ALTER TABLE public.proctoring_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own proctoring sessions"
    ON public.proctoring_sessions FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can create own proctoring sessions"
    ON public.proctoring_sessions FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own proctoring sessions"
    ON public.proctoring_sessions FOR UPDATE
    USING (auth.uid() = user_id);

-- 4. Proctoring Event Log
CREATE TABLE IF NOT EXISTS public.proctoring_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID NOT NULL REFERENCES public.proctoring_sessions(id) ON DELETE CASCADE,
    event_type TEXT NOT NULL,
    severity INT NOT NULL DEFAULT 1 CHECK (severity IN (1, 2, 3)),
    payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    occurred_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_proctoring_events_session ON public.proctoring_events(session_id);

ALTER TABLE public.proctoring_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert events to their sessions"
    ON public.proctoring_events FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.proctoring_sessions s
            WHERE s.id = session_id AND s.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can read events for their sessions"
    ON public.proctoring_events FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.proctoring_sessions s
            WHERE s.id = session_id AND s.user_id = auth.uid()
        )
    );

-- 5. Commission PYQ Sources & Paper Provenance
CREATE TABLE IF NOT EXISTS public.pyq_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    exam_name TEXT NOT NULL,
    exam_year INT NOT NULL,
    paper_name TEXT,
    source_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_pyq_sources_exam ON public.pyq_sources(exam_name, exam_year);
CREATE INDEX IF NOT EXISTS idx_pyq_sources_question ON public.pyq_sources(question_id);
