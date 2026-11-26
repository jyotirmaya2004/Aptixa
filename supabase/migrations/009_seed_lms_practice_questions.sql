-- ============================================================================
-- Aptixa Concept-Based LMS Practice Questions Seed
-- Migration: 009_seed_lms_practice_questions.sql
-- Links practice questions directly to benchmark lessons and course nodes
-- ============================================================================

-- Q1: Syllogism (Reasoning)
INSERT INTO public.questions (id, topic_id, question_text, question_type, difficulty, marks, negative_marks, language, status, lesson_id, course_node_id)
VALUES
('77770000-0000-0000-0000-000000000001', 'b3693d14-dec9-4fc9-89ad-51d0d8721484', 
'Statements:
1. All birds are eagles.
2. Some eagles are falcons.

Conclusions:
I. Some falcons are birds.
II. Some eagles are birds.', 
'single_choice', 'medium', 1.0, 0.25, 'en', 'published', 
'11110000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000002')
ON CONFLICT (id) DO UPDATE SET question_text = EXCLUDED.question_text;

INSERT INTO public.question_options (id, question_id, option_text, option_order)
VALUES
('88880000-0000-0000-0000-000000000001', '77770000-0000-0000-0000-000000000001', 'Only conclusion I follows', 1),
('88880000-0000-0000-0000-000000000002', '77770000-0000-0000-0000-000000000001', 'Only conclusion II follows', 2),
('88880000-0000-0000-0000-000000000003', '77770000-0000-0000-0000-000000000001', 'Either conclusion I or II follows', 3),
('88880000-0000-0000-0000-000000000004', '77770000-0000-0000-0000-000000000001', 'Neither conclusion I nor II follows', 4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_answers (id, question_id, correct_option_id)
VALUES
('99990000-0000-0000-0000-000000000001', '77770000-0000-0000-0000-000000000001', '88880000-0000-0000-0000-000000000002')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_explanations (id, question_id, explanation, solution)
VALUES
('aaaa0000-0000-0000-0000-000000000001', '77770000-0000-0000-0000-000000000001', 
'Premise 1 is "All birds are eagles" (Type A). Its valid immediate conversion is "Some eagles are birds" (Type I), so Conclusion II definitely follows.\nPremise 2 only asserts "Some eagles are falcons"; the circle of falcons does not necessarily intersect with the circle of birds. Hence, only Conclusion II follows.',
'Use Venn diagram conversion: All S are P implies Some P are S.')
ON CONFLICT (id) DO NOTHING;

-- Q2: Syllogism Negative Rule (Reasoning)
INSERT INTO public.questions (id, topic_id, question_text, question_type, difficulty, marks, negative_marks, language, status, lesson_id, course_node_id)
VALUES
('77770000-0000-0000-0000-000000000002', 'b3693d14-dec9-4fc9-89ad-51d0d8721484', 
'Statements:
1. No apple is a mango.
2. All mangoes are oranges.

Conclusions:
I. Some oranges are not apples.
II. Some apples are oranges.', 
'single_choice', 'hard', 1.0, 0.25, 'en', 'published', 
'11110000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000002')
ON CONFLICT (id) DO UPDATE SET question_text = EXCLUDED.question_text;

INSERT INTO public.question_options (id, question_id, option_text, option_order)
VALUES
('88880000-0000-0000-0000-000000000005', '77770000-0000-0000-0000-000000000002', 'Only conclusion I follows', 1),
('88880000-0000-0000-0000-000000000006', '77770000-0000-0000-0000-000000000002', 'Only conclusion II follows', 2),
('88880000-0000-0000-0000-000000000007', '77770000-0000-0000-0000-000000000002', 'Either I or II follows', 3),
('88880000-0000-0000-0000-000000000008', '77770000-0000-0000-0000-000000000002', 'Neither I nor II follows', 4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_answers (id, question_id, correct_option_id)
VALUES
('99990000-0000-0000-0000-000000000002', '77770000-0000-0000-0000-000000000002', '88880000-0000-0000-0000-000000000005')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_explanations (id, question_id, explanation, solution)
VALUES
('aaaa0000-0000-0000-0000-000000000002', '77770000-0000-0000-0000-000000000002', 
'Since all mangoes are inside oranges, and no mango can be an apple, the portion of oranges that contains mangoes can NEVER touch apples. Therefore, some oranges are definitely not apples. Conclusion I follows.',
'E + A proposition chaining: No A is M (E), All M are O (A) -> Some O are not A (O*).')
ON CONFLICT (id) DO NOTHING;

-- Q3: Problems on Trains (Quant)
INSERT INTO public.questions (id, topic_id, question_text, question_type, difficulty, marks, negative_marks, language, status, lesson_id, course_node_id)
VALUES
('77770000-0000-0000-0000-000000000003', 'a0c82fa6-35f6-46f5-8ccb-5c44a2082370', 
'A 240-meter-long train crosses a 360-meter-long railway platform in 30 seconds. What is the speed of the train in km/h?', 
'single_choice', 'easy', 1.0, 0.25, 'en', 'published', 
'11110000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000002')
ON CONFLICT (id) DO UPDATE SET question_text = EXCLUDED.question_text;

INSERT INTO public.question_options (id, question_id, option_text, option_order)
VALUES
('88880000-0000-0000-0000-000000000009', '77770000-0000-0000-0000-000000000003', '60 km/h', 1),
('88880000-0000-0000-0000-000000000010', '77770000-0000-0000-0000-000000000003', '72 km/h', 2),
('88880000-0000-0000-0000-000000000011', '77770000-0000-0000-0000-000000000003', '84 km/h', 3),
('88880000-0000-0000-0000-000000000012', '77770000-0000-0000-0000-000000000003', '90 km/h', 4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_answers (id, question_id, correct_option_id)
VALUES
('99990000-0000-0000-0000-000000000003', '77770000-0000-0000-0000-000000000003', '88880000-0000-0000-0000-000000000010')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_explanations (id, question_id, explanation, solution)
VALUES
('aaaa0000-0000-0000-0000-000000000003', '77770000-0000-0000-0000-000000000003', 
'Step 1: Total distance covered = Length of train + Length of platform = 240 + 360 = 600 meters.\nStep 2: Speed in m/s = Distance / Time = 600 / 30 = 20 m/s.\nStep 3: Convert m/s to km/h by multiplying by 18/5: 20 * (18/5) = 72 km/h.',
'D = L1 + L2 = 600 m. S = 600/30 = 20 m/s = 72 km/h.')
ON CONFLICT (id) DO NOTHING;

-- Q4: Harappan Town Planning (GS)
INSERT INTO public.questions (id, topic_id, question_text, question_type, difficulty, marks, negative_marks, language, status, lesson_id, course_node_id)
VALUES
('77770000-0000-0000-0000-000000000004', 'b3693d14-dec9-4fc9-89ad-51d0d8721484', 
'Consider the following statements regarding Harappan town planning:
1. The thoroughfare roads intersected at right angles creating a gridiron pattern.
2. The Great Bath at Mohenjo-daro was lined with burnt bricks sealed with natural bitumen mortar.
3. Dholavira in Gujarat was divided into three distinct fortified divisions instead of the typical two.

Which of the statements given above are correct?', 
'single_choice', 'medium', 1.0, 0.33, 'en', 'published', 
'11110000-0000-0000-0000-000000000003', 'd0000000-0000-0000-0000-000000000004')
ON CONFLICT (id) DO UPDATE SET question_text = EXCLUDED.question_text;

INSERT INTO public.question_options (id, question_id, option_text, option_order)
VALUES
('88880000-0000-0000-0000-000000000013', '77770000-0000-0000-0000-000000000004', '1 and 2 only', 1),
('88880000-0000-0000-0000-000000000014', '77770000-0000-0000-0000-000000000004', '2 and 3 only', 2),
('88880000-0000-0000-0000-000000000015', '77770000-0000-0000-0000-000000000004', '1 and 3 only', 3),
('88880000-0000-0000-0000-000000000016', '77770000-0000-0000-0000-000000000004', '1, 2 and 3 (All correct)', 4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_answers (id, question_id, correct_option_id)
VALUES
('99990000-0000-0000-0000-000000000004', '77770000-0000-0000-0000-000000000004', '88880000-0000-0000-0000-000000000016')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_explanations (id, question_id, explanation, solution)
VALUES
('aaaa0000-0000-0000-0000-000000000004', '77770000-0000-0000-0000-000000000004', 
'All three statements are historically valid: Harappan cities were laid out in an orthogonal grid plan. The Great Bath at Mohenjo-daro utilized finely fitted baked bricks sealed with bitumen. Uniquely, Dholavira was divided into Citadel, Middle Town, and Lower Town with stone masonry and large water reservoirs.',
'UPSC Civil Services Prelims 2021 Question Reference.')
ON CONFLICT (id) DO NOTHING;

-- Q5: Subject-Verb Agreement (English)
INSERT INTO public.questions (id, topic_id, question_text, question_type, difficulty, marks, negative_marks, language, status, lesson_id, course_node_id)
VALUES
('77770000-0000-0000-0000-000000000005', 'b3693d14-dec9-4fc9-89ad-51d0d8721484', 
'Select the grammatically correct sentence from the options below:', 
'single_choice', 'medium', 1.0, 0.25, 'en', 'published', 
'11110000-0000-0000-0000-000000000005', '18400f0b-64b5-5821-b794-f045adafd805')
ON CONFLICT (id) DO UPDATE SET question_text = EXCLUDED.question_text;

INSERT INTO public.question_options (id, question_id, option_text, option_order)
VALUES
('88880000-0000-0000-0000-000000000017', '77770000-0000-0000-0000-000000000005', 'Neither the professor nor his research students was present at the symposium.', 1),
('88880000-0000-0000-0000-000000000018', '77770000-0000-0000-0000-000000000005', 'Neither the professor nor his research students were present at the symposium.', 2),
('88880000-0000-0000-0000-000000000019', '77770000-0000-0000-0000-000000000005', 'Neither the professor nor his research students has been present at the symposium.', 3),
('88880000-0000-0000-0000-000000000020', '77770000-0000-0000-0000-000000000005', 'Neither the professor nor his research students is present at the symposium.', 4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_answers (id, question_id, correct_option_id)
VALUES
('99990000-0000-0000-0000-000000000005', '77770000-0000-0000-0000-000000000005', '88880000-0000-0000-0000-000000000018')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_explanations (id, question_id, explanation, solution)
VALUES
('aaaa0000-0000-0000-0000-000000000005', '77770000-0000-0000-0000-000000000005', 
'Under the Rule of Proximity for correlative conjunctions (neither...nor / either...or), the verb agrees with the subject closest to it. Here, "his research students" is plural and immediately precedes the verb, requiring the plural verb "were present".',
'Correlative conjunction proximity concord rule.')
ON CONFLICT (id) DO NOTHING;
