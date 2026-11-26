-- Supabase Migration: 004_course_taxonomy_schema.sql
-- Complete Competitive Examination Learning System Taxonomy Schema

CREATE TABLE IF NOT EXISTS public.course_nodes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_id UUID REFERENCES public.course_nodes(id) ON DELETE CASCADE,
    course_branch TEXT NOT NULL,          -- e.g. '01_Reasoning_Ability', '04_General_Studies'
    serial_number TEXT NOT NULL,          -- e.g. '04.01.01.02.03'
    slug TEXT NOT NULL,                   -- e.g. 'town_planning'
    title TEXT NOT NULL,                  -- e.g. 'Town Planning'
    node_type TEXT NOT NULL CHECK (node_type IN ('branch', 'subject', 'domain', 'chapter', 'topic', 'subtopic', 'unit')),
    depth INT NOT NULL DEFAULT 1,
    path TEXT NOT NULL UNIQUE,            -- Materialized path
    description TEXT,
    display_order INT NOT NULL DEFAULT 0,
    metadata JSONB DEFAULT '{}'::jsonb,   -- Exam tags, learning unit type, PYQ mappings
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Foreign key linking master questions table to course nodes
ALTER TABLE public.questions 
ADD COLUMN IF NOT EXISTS course_node_id UUID REFERENCES public.course_nodes(id) ON DELETE SET NULL;

-- High-performance indexes
CREATE INDEX IF NOT EXISTS idx_course_nodes_parent ON public.course_nodes(parent_id);
CREATE INDEX IF NOT EXISTS idx_course_nodes_branch ON public.course_nodes(course_branch);
CREATE INDEX IF NOT EXISTS idx_course_nodes_serial ON public.course_nodes(serial_number);
CREATE INDEX IF NOT EXISTS idx_course_nodes_depth ON public.course_nodes(depth);
CREATE INDEX IF NOT EXISTS idx_course_nodes_slug ON public.course_nodes(slug);

-- Enable Row Level Security (RLS) - Public Read Access
ALTER TABLE public.course_nodes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for course nodes"
ON public.course_nodes
FOR SELECT
TO public
USING (true);
