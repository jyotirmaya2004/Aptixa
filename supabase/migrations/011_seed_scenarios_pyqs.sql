-- ============================================================================
-- Aptixa Seed Data: Realistic Scenarios & PYQ Questions
-- Migration: 011_seed_scenarios_pyqs.sql
-- Covers: Banking (SBI/IBPS), Railways (RRB NTPC), Civil Services (UPSC),
--         and SSC CGL benchmark scenarios and previous year questions.
-- ============================================================================

-- ============================================================================
-- 1. BENCHMARK SCENARIO EXAMPLES
-- ============================================================================

-- Scenario 1: Syllogisms & Logic Audit (Reasoning)
INSERT INTO public.scenario_examples (id, title, domain, narrative, concept_applied, worked_solution, key_insight, display_order, is_published)
VALUES
('ffff0000-0000-0000-0000-000000000002', 'Statutory Financial Audit Discrepancy', 'Banking & Commercial Credit (SBI/IBPS)',
'During an internal statutory audit of an SBI zonal branch, the lead auditor establishes two preliminary statements: "All approved vendors are tax-compliant entities" and "Some tax-compliant entities are high-risk accounts". Risk analyst Ananya must determine whether it definitively follows that "Some approved vendors are high-risk accounts".',
'Categorical Syllogism Fallacy of Undistributed Middle (A + I propositions)',
'Step 1: Premise 1 is Universal Affirmative (A): All V are T.\nStep 2: Premise 2 is Particular Affirmative (I): Some T are H.\nStep 3: The middle term "tax-compliant entities" (T) is predicate in an A proposition (undistributed) and subject in an I proposition (undistributed).\nStep 4: Under classical Aristotelian & Venn analytical rules, no definite conclusion can be drawn between subject and predicate when the middle term is undistributed in both premises. Conclusion does NOT follow.',
'Never conclude an affirmative relation when the connecting middle term is undistributed across both premises.',
1, true)
ON CONFLICT (id) DO NOTHING;

-- Scenario 2: Relative Velocity on Mainline (Quant)
INSERT INTO public.scenario_examples (id, title, domain, narrative, concept_applied, worked_solution, key_insight, display_order, is_published)
VALUES
('ffff0000-0000-0000-0000-000000000003', 'Rajdhani Express Signal & Platform Clearance', 'Railway Transport Logistics (RRB NTPC)',
'A 240-meter long Rajdhani Express is traveling at 72 km/h on the Howrah-Puri mainline. Section controller Rajesh must calculate the exact time in seconds the train takes to clear a 360-meter platform at Bhubaneswar junction, and verify whether a track maintenance window of 35 seconds is safe.',
'Platform Clearance Time & Unit Conversion (km/h to m/s)',
'Step 1: Convert speed: 72 km/h * (5/18) = 20 m/s.\nStep 2: Total clearance distance = Length of train + Length of platform = 240m + 360m = 600m.\nStep 3: Time taken = Total distance / Speed = 600m / 20 m/s = 30 seconds.\nStep 4: Window margin = 35s - 30s = 5 seconds buffer.',
'Effective clearance distance always requires adding the length of the train to the length of the stationary platform.',
2, true)
ON CONFLICT (id) DO NOTHING;

-- Scenario 3: Harappan Municipal Drainage (General Studies)
INSERT INTO public.scenario_examples (id, title, domain, narrative, concept_applied, worked_solution, key_insight, display_order, is_published)
VALUES
('ffff0000-0000-0000-0000-000000000004', 'Municipal Drainage & Urban Water Resource Management', 'Civil Administration & Public Policy (UPSC/OPSC)',
'Archaeological survey officers examining Lothal dockyards and Mohenjo-daro citadel infrastructure are assessing the public engineering standards of the Bronze Age. The research panel needs to correlate the baked brick sewage gradients with modern urban flood mitigation standards.',
'Harappan Orthogonal Grid Architecture & Hydraulic Engineering',
'Step 1: Residential drains sloped towards street conduits, covered with inspection trapdoors made of dressed limestone or gypsum-bonded bricks.\nStep 2: Citadels were built on elevated mud-brick platforms to prevent inundation during Indus seasonal monsoon swells.\nStep 3: Lothal dockyard integrated sluice gates and tidal locks, proving empirical knowledge of oceanic hydrodynamics in 2400 BCE.',
'Harappan urbanization is characterized by civic uniformity, strict sanitation codes, and functional masonry over monumental vanity.',
3, true)
ON CONFLICT (id) DO NOTHING;

-- Scenario 4: Executive Board Resolution Concord (English)
INSERT INTO public.scenario_examples (id, title, domain, narrative, concept_applied, worked_solution, key_insight, display_order, is_published)
VALUES
('ffff0000-0000-0000-0000-000000000005', 'Executive Board Resolution Drafting', 'Corporate Governance & Regulatory Compliance',
'A corporate legal secretary is drafting an urgent board resolution: "Neither the Chief Executive Officer nor the independent board members (has/have) authorized the unhedged forex transaction." The legal team must ensure absolute syntactic concord before official gazette filing.',
'Rule of Proximity for Correlative Conjunctions (Neither...Nor)',
'Step 1: Correlative conjunction pair: Neither A nor B.\nStep 2: Subject A = "the Chief Executive Officer" (singular).\nStep 3: Subject B = "the independent board members" (plural).\nStep 4: Under the Rule of Proximity, the finite verb agrees with the subject adjacent to it. "Members" is plural, requiring "have authorized".',
'When subjects differ in number or person and are joined by "or" / "nor", the verb agrees strictly with the nearer subject.',
4, true)
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- 2. BENCHMARK PREVIOUS YEAR QUESTIONS (PYQ)
-- ============================================================================

-- RRB NTPC PYQ (Trains)
INSERT INTO public.questions (id, topic_id, question_text, question_type, difficulty, marks, negative_marks, language, status, is_pyq, pyq_year)
VALUES
('77770000-0000-0000-0000-000000000006', 'c71f92ba-e4d0-4497-a64e-0be6016a5a97',
'A train running at 54 km/h crosses a 250m long platform in 30 seconds. What is the length of the train in meters?',
'single_choice', 'medium', 1.0, 0.33, 'en', 'published', true, 2022)
ON CONFLICT (id) DO UPDATE SET is_pyq = true, pyq_year = 2022;

INSERT INTO public.question_options (id, question_id, option_text, option_order)
VALUES
('88880000-0000-0000-0000-000000000021', '77770000-0000-0000-0000-000000000006', '150 meters', 1),
('88880000-0000-0000-0000-000000000022', '77770000-0000-0000-0000-000000000006', '200 meters', 2),
('88880000-0000-0000-0000-000000000023', '77770000-0000-0000-0000-000000000006', '250 meters', 3),
('88880000-0000-0000-0000-000000000024', '77770000-0000-0000-0000-000000000006', '180 meters', 4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_answers (id, question_id, correct_option_id)
VALUES
('99990000-0000-0000-0000-000000000006', '77770000-0000-0000-0000-000000000006', '88880000-0000-0000-0000-000000000022')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_explanations (id, question_id, explanation, solution)
VALUES
('aaaa0000-0000-0000-0000-000000000006', '77770000-0000-0000-0000-000000000006',
'Speed = 54 * (5/18) = 15 m/s. Total distance = Speed * Time = 15 * 30 = 450 meters. Total distance = Length of train + Length of platform -> Length of train = 450 - 250 = 200 meters.',
'RRB NTPC CBT-2 Official Key.')
ON CONFLICT (id) DO NOTHING;

-- UPSC Prelims PYQ (Indus Valley)
INSERT INTO public.questions (id, topic_id, question_text, question_type, difficulty, marks, negative_marks, language, status, is_pyq, pyq_year)
VALUES
('77770000-0000-0000-0000-000000000007', 'e4a2c510-18e3-4f93-b673-8991a03977dc',
'Which one of the following ancient towns is well-known for its elaborate system of water harvesting and management by building a series of dams and channelizing water into connected reservoirs?',
'single_choice', 'medium', 2.0, 0.66, 'en', 'published', true, 2021)
ON CONFLICT (id) DO UPDATE SET is_pyq = true, pyq_year = 2021;

INSERT INTO public.question_options (id, question_id, option_text, option_order)
VALUES
('88880000-0000-0000-0000-000000000025', '77770000-0000-0000-0000-000000000007', 'Dholavira', 1),
('88880000-0000-0000-0000-000000000026', '77770000-0000-0000-0000-000000000007', 'Kalibangan', 2),
('88880000-0000-0000-0000-000000000027', '77770000-0000-0000-0000-000000000007', 'Rakhigarhi', 3),
('88880000-0000-0000-0000-000000000028', '77770000-0000-0000-0000-000000000007', 'Ropar', 4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_answers (id, question_id, correct_option_id)
VALUES
('99990000-0000-0000-0000-000000000007', '77770000-0000-0000-0000-000000000007', '88880000-0000-0000-0000-000000000025')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_explanations (id, question_id, explanation, solution)
VALUES
('aaaa0000-0000-0000-0000-000000000007', '77770000-0000-0000-0000-000000000007',
'Dholavira in the Rann of Kutch (Gujarat) is celebrated for its sophisticated water management system comprising giant stone-cut reservoirs and dams channelizing seasonal storm water.',
'UPSC Civil Services Prelims 2021 Official Key.')
ON CONFLICT (id) DO NOTHING;
