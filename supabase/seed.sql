-- ============================================================================
-- Aptixa MCQ Question Bank Management System - Seed Data
-- ============================================================================

-- 1. Insert Initial Subjects
INSERT INTO public.subjects (id, name, slug, description) VALUES
    ('a0000000-0000-0000-0000-000000000001', 'Quantitative Aptitude', 'quantitative-aptitude', 'Mathematical foundations, arithmetic, algebra, and numerical reasoning'),
    ('a0000000-0000-0000-0000-000000000002', 'Logical Reasoning', 'logical-reasoning', 'Analytical reasoning, pattern recognition, and deductions'),
    ('a0000000-0000-0000-0000-000000000003', 'Verbal Ability', 'verbal-ability', 'Grammar, reading comprehension, and vocabulary')
ON CONFLICT (slug) DO NOTHING;

-- 2. Insert Topics & Subtopics
INSERT INTO public.topics (id, subject_id, parent_topic_id, name, description) VALUES
    ('b0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', NULL, 'Arithmetic', 'Basic numerical calculations and applications'),
    ('b0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Time and Work', 'Work rate, team efficiency, and pipe cistern problems'),
    ('b0000000-0000-0000-0000-000000000003', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Percentages', 'Profit, loss, discounts, and compound interest'),
    ('b0000000-0000-0000-0000-000000000004', 'a0000000-0000-0000-0000-000000000002', NULL, 'Deductive Logic', 'Syllogisms and direct logic statements'),
    ('b0000000-0000-0000-0000-000000000005', 'a0000000-0000-0000-0000-000000000003', NULL, 'Reading Comprehension', 'Passage analysis and contextual deduction')
ON CONFLICT (id) DO NOTHING;

-- 3. Insert Question Tags
INSERT INTO public.question_tags (id, name, slug) VALUES
    ('c0000000-0000-0000-0000-000000000001', 'Core Aptitude', 'core-aptitude'),
    ('c0000000-0000-0000-0000-000000000002', 'Speed Math', 'speed-math'),
    ('c0000000-0000-0000-0000-000000000003', 'Campus Placement 2026', 'campus-placement-2026')
ON CONFLICT (slug) DO NOTHING;

-- 4. Sample Question 1: Single Choice (Time and Work)
INSERT INTO public.questions (id, topic_id, question_text, question_type, difficulty, marks, negative_marks, language, status) VALUES
    ('d0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000002', 'A can finish a work in 18 days and B can do the same work in 15 days. B worked for 10 days and left the job. In how many days, can A alone finish the remaining work?', 'single_choice', 'medium', 1.0, 0.25, 'en', 'published')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_options (id, question_id, option_text, option_order) VALUES
    ('e0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', '5 days', 1),
    ('e0000000-0000-0000-0000-000000000002', 'd0000000-0000-0000-0000-000000000001', '5.5 days', 2),
    ('e0000000-0000-0000-0000-000000000003', 'd0000000-0000-0000-0000-000000000001', '6 days', 3),
    ('e0000000-0000-0000-0000-000000000004', 'd0000000-0000-0000-0000-000000000001', '8 days', 4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_answers (question_id, correct_option_id) VALUES
    ('d0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000003')
ON CONFLICT DO NOTHING;

INSERT INTO public.question_explanations (question_id, explanation, solution) VALUES
    ('d0000000-0000-0000-0000-000000000001', 'B''s 10 days work = 10/15 = 2/3. Remaining work = 1 - 2/3 = 1/3. A completes 1 work in 18 days. Thus 1/3 work is completed in (1/3) * 18 = 6 days.', 'Step 1: Calculate B''s work in 10 days = 10/15 = 2/3.\nStep 2: Remaining work = 1 - 2/3 = 1/3.\nStep 3: Days needed by A = 1/3 * 18 = 6 days.')
ON CONFLICT DO NOTHING;

INSERT INTO public.question_sources (question_id, source_type, source_reference, created_by) VALUES
    ('d0000000-0000-0000-0000-000000000001', 'textbook', 'R.S. Aggarwal Quantitative Aptitude Chapter 24', 'system_admin')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_tag_mapping (question_id, tag_id) VALUES
    ('d0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001'),
    ('d0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000003')
ON CONFLICT DO NOTHING;

-- 5. Sample Question 2: Multiple Choice / Multiple Answers (Percentages)
INSERT INTO public.questions (id, topic_id, question_text, question_type, difficulty, marks, negative_marks, language, status) VALUES
    ('d0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000003', 'Which of the following statements about successive discounts of 20% and 10% are mathematically TRUE?', 'multiple_choice', 'hard', 2.0, 0.5, 'en', 'published')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_options (id, question_id, option_text, option_order) VALUES
    ('e0000000-0000-0000-0000-000000000011', 'd0000000-0000-0000-0000-000000000002', 'The effective single discount is 28%', 1),
    ('e0000000-0000-0000-0000-000000000012', 'd0000000-0000-0000-0000-000000000002', 'The effective single discount is less than the sum of individual discounts (30%)', 2),
    ('e0000000-0000-0000-0000-000000000013', 'd0000000-0000-0000-0000-000000000002', 'The order of applying the discounts affects the final selling price', 3),
    ('e0000000-0000-0000-0000-000000000014', 'd0000000-0000-0000-0000-000000000002', 'The effective multiplier on the marked price is 0.72', 4)
ON CONFLICT (id) DO NOTHING;

-- Multi-answer keys: options 1, 2, and 4 are correct
INSERT INTO public.question_answers (question_id, correct_option_id) VALUES
    ('d0000000-0000-0000-0000-000000000002', 'e0000000-0000-0000-0000-000000000011'),
    ('d0000000-0000-0000-0000-000000000002', 'e0000000-0000-0000-0000-000000000012'),
    ('d0000000-0000-0000-0000-000000000002', 'e0000000-0000-0000-0000-000000000014')
ON CONFLICT DO NOTHING;

INSERT INTO public.question_explanations (question_id, explanation, solution) VALUES
    ('d0000000-0000-0000-0000-000000000002', 'Successive discount formula: d1 + d2 - (d1*d2)/100 = 20 + 10 - 2 = 28%. Multiplier = (1 - 0.20) * (1 - 0.10) = 0.8 * 0.9 = 0.72. Order of multiplication does not matter (commutative property).', 'Effective discount = 28%. 28% < 30%. Multiplier is 0.72.')
ON CONFLICT DO NOTHING;

-- 6. Sample Quiz
INSERT INTO public.quizzes (id, title, description, duration, total_marks, status) VALUES
    ('f0000000-0000-0000-0000-000000000001', 'Diagnostic Quantitative Assessment', 'Standardized benchmark evaluation for campus placement preparation', 20, 3.0, 'published')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.quiz_questions (quiz_id, question_id, marks, question_order) VALUES
    ('f0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 1.0, 1),
    ('f0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000002', 2.0, 2)
ON CONFLICT DO NOTHING;
