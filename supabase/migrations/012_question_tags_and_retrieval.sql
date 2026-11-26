-- ============================================================================
-- Aptixa Tag-Based Question Storage & Cross-Section Retrieval Schema
-- Migration: 012_question_tags_and_retrieval.sql
-- Enhances question_tags with tag_type/description and adds indexes for fast
-- equal-tag-basis retrieval across topics, formats, and PYQ sections.
-- ============================================================================

ALTER TABLE public.question_tags
  ADD COLUMN IF NOT EXISTS tag_type TEXT NOT NULL DEFAULT 'topic'
    CHECK (tag_type IN ('subject', 'topic', 'format', 'concept', 'exam', 'pyq', 'difficulty', 'custom')),
  ADD COLUMN IF NOT EXISTS description TEXT;

CREATE INDEX IF NOT EXISTS idx_question_tags_slug ON public.question_tags(slug);
CREATE INDEX IF NOT EXISTS idx_question_tags_type ON public.question_tags(tag_type);
CREATE INDEX IF NOT EXISTS idx_question_tag_mapping_tag_id ON public.question_tag_mapping(tag_id);
CREATE INDEX IF NOT EXISTS idx_question_tag_mapping_question_id ON public.question_tag_mapping(question_id);
CREATE INDEX IF NOT EXISTS idx_questions_course_node_id ON public.questions(course_node_id);
CREATE INDEX IF NOT EXISTS idx_questions_lesson_id ON public.questions(lesson_id);
CREATE INDEX IF NOT EXISTS idx_questions_is_pyq_status ON public.questions(is_pyq, status);

-- Seed core canonical tags across disciplines, topics, formats, and PYQ exams
INSERT INTO public.question_tags (name, slug, tag_type, description) VALUES
  ('Analogy', 'analogy', 'topic', 'Relational analogy problems across word, number, and semantic pairs'),
  ('Word Analogy', 'word-analogy', 'topic', 'Verbal and semantic word analogy questions'),
  ('Analogy Format', 'analogy-format', 'format', 'Questions presented in A : B :: C : ? analogy structure'),
  ('Geography', 'geography', 'subject', 'Physical, Indian, and World Geography concepts'),
  ('World Geography', 'world-geography', 'topic', 'Continents, countries, capitals, rivers, and global landmarks'),
  ('Indian Geography', 'indian-geography', 'topic', 'Indian physiography, drainage, climate, and states'),
  ('Countries & Capitals', 'countries-and-capitals', 'concept', 'Sovereign nations and their capital cities'),
  ('Country & Currency', 'country-currency', 'concept', 'Sovereign nations and their official currencies'),
  ('Instruments & Measurements', 'instruments-and-measurements', 'concept', 'Scientific instruments and physical quantities measured'),
  ('SI Units', 'si-units', 'concept', 'Physical quantities and standard SI units'),
  ('Sciences & Studies', 'sciences-and-studies', 'concept', 'Scientific branches and their subjects of study'),
  ('Tools & Workers', 'tools-and-workers', 'concept', 'Professions and their characteristic hand tools'),
  ('Animals & Habitats', 'animals-and-habitats', 'concept', 'Animals, offspring, and natural dwellings'),
  ('Diseases & Vectors', 'diseases-and-vectors', 'concept', 'Pathologies, target organs, and transmission vectors'),
  ('Synonyms & Antonyms', 'synonyms-and-antonyms', 'topic', 'Lexical equivalence and contrast relationships'),
  ('General Science', 'general-science', 'subject', 'Physics, chemistry, and biology concepts'),
  ('History', 'history', 'subject', 'Ancient, medieval, and modern history'),
  ('Reasoning Ability', 'reasoning-ability', 'subject', 'Verbal, logical, and analytical reasoning'),
  ('Quantitative Aptitude', 'quantitative-aptitude', 'subject', 'Arithmetic, algebra, and numerical problem solving'),
  ('Verbal Ability', 'verbal-ability', 'subject', 'English grammar, vocabulary, and comprehension'),
  ('Data Interpretation', 'data-interpretation', 'subject', 'Charts, tables, and graphical data analysis'),
  ('CS & Tech Aptitude', 'cs-tech-aptitude', 'subject', 'Computer science and technical aptitude'),
  ('PYQ', 'pyq', 'pyq', 'Authentic Previous Year Questions from competitive examinations'),
  ('UPSC', 'upsc', 'exam', 'Union Public Service Commission examinations'),
  ('SSC CGL', 'ssc-cgl', 'exam', 'Staff Selection Commission Combined Graduate Level'),
  ('RRB NTPC', 'rrb-ntpc', 'exam', 'Railway Recruitment Board Non-Technical Popular Categories'),
  ('IBPS PO', 'ibps-po', 'exam', 'Institute of Banking Personnel Selection Probationary Officer'),
  ('SBI PO', 'sbi-po', 'exam', 'State Bank of India Probationary Officer'),
  ('OPSC', 'opsc', 'exam', 'Odisha Public Service Commission')
ON CONFLICT (slug) DO UPDATE SET
  tag_type = EXCLUDED.tag_type,
  description = COALESCE(public.question_tags.description, EXCLUDED.description);
