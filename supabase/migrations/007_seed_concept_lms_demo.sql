-- ============================================================================
-- Aptixa Concept-Based LMS Demonstration & Master Data Seed
-- Migration: 007_seed_concept_lms_demo.sql
-- ============================================================================

-- 1. SEED MASTER COURSES (10 Master Branches)
INSERT INTO public.courses (id, title, slug, serial_number, description, category, display_order, is_published)
VALUES
('c0000000-0000-0000-0000-000000000001', 'Reasoning Ability', '01_Reasoning_Ability', '01', 'Verbal, logical, analytical, critical, deductive, inductive and quantitative reasoning.', 'Reasoning & Logic', 1, true),
('c0000000-0000-0000-0000-000000000002', 'Quantitative Aptitude', '02_Quantitative_Aptitude', '02', 'Arithmetic, speed calculation, algebra, geometry, mensuration and data interpretation.', 'Aptitude & Calculation', 2, true),
('c0000000-0000-0000-0000-000000000003', 'Mathematics', '03_Mathematics', '03', 'Foundations, linear algebra, calculus, coordinate geometry, discrete math and analysis.', 'Advanced Mathematics', 3, true),
('c0000000-0000-0000-0000-000000000004', 'General Studies', '04_General_Studies', '04', 'UPSC-oriented foundation: Indian history, polity, geography, economy, science & technology.', 'Core General Studies', 4, true),
('c0000000-0000-0000-0000-000000000005', 'General Knowledge', '05_General_Knowledge', '05', 'Indian GK, Odisha State GK (history, polity, geography, literature), world GK and awards.', 'General Knowledge', 5, true),
('c0000000-0000-0000-0000-000000000006', 'English Language', '06_English_Language', '06', 'Grammar, vocabulary, reading comprehension, sentence correction and verbal ability.', 'Language & Verbal', 6, true),
('c0000000-0000-0000-0000-000000000007', 'Computer Awareness', '07_Computer_Awareness', '07', 'Hardware, operating systems, networking, DBMS, cybersecurity, digital literacy and AI basics.', 'Information Technology', 7, true),
('c0000000-0000-0000-0000-000000000008', 'Current Affairs', '08_Current_Affairs', '08', 'Daily dispatches, monthly digests, national schemes, summits, economic surveys and state updates.', 'Current Affairs', 8, true),
('c0000000-0000-0000-0000-000000000009', 'Banking and Financial Awareness', '09_Banking_and_Financial_Awareness', '09', 'RBI guidelines, monetary policy, financial markets, digital banking, Basel norms and insurance.', 'Banking & Finance', 9, true),
('c0000000-0000-0000-0000-000000000010', 'Exam-Specific Preparation', '10_Exam_Specific_Preparation', '10', 'Targeted pathways for UPSC CSE, OPSC, SSC, Banking, Railway, Odisha State and Campus Placements.', 'Exam Pathways', 10, true)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  is_published = EXCLUDED.is_published;

-- 2. SEED EXAM CATEGORIES
INSERT INTO public.exam_categories (id, code, name, conducting_body, description, display_order)
VALUES
('e0000000-0000-0000-0000-000000000001', 'upsc_cse', 'UPSC Civil Services Examination', 'Union Public Service Commission', 'Premier administrative service examination with deep conceptual depth and essay/analytical rigor.', 1),
('e0000000-0000-0000-0000-000000000002', 'opsc_oas', 'OPSC Odisha Civil Services', 'Odisha Public Service Commission', 'State civil services assessing GS, Odisha history, culture, geography, and language.', 2),
('e0000000-0000-0000-0000-000000000003', 'ssc_cgl', 'SSC Combined Graduate Level', 'Staff Selection Commission', 'High-speed speed test covering Quantitative Aptitude, English, Reasoning, and General Awareness.', 3),
('e0000000-0000-0000-0000-000000000004', 'ibps_po', 'Banking (IBPS / SBI PO)', 'IBPS & State Bank of India', 'High-difficulty speed-and-accuracy assessment with intricate puzzles, DI, and financial awareness.', 4),
('e0000000-0000-0000-0000-000000000005', 'rrb_ntpc', 'Railway Recruitment Board NTPC', 'Ministry of Railways', 'National technical and non-technical popular categories examination.', 5)
ON CONFLICT (code) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description;

-- 3. SEED COURSE NODES FOR THE 3 BENCHMARK TRACKS
-- Track A: Reasoning Ability -> Logical Reasoning -> Syllogism
INSERT INTO public.course_nodes (id, course_id, parent_id, course_branch, serial_number, slug, title, node_type, depth, path, description, difficulty, display_order)
VALUES
('a0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001', NULL, '01_Reasoning_Ability', '01.02', '02_Logical_Reasoning', 'Logical Reasoning', 'subject', 2, '01_Reasoning_Ability/02_Logical_Reasoning', 'Deductive logic, syllogisms, inequalities, assumptions and formal arguments.', 'medium', 2),
('a0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', '01_Reasoning_Ability', '01.02.01', 'Syllogism', 'Syllogism', 'topic', 3, '01_Reasoning_Ability/02_Logical_Reasoning/Syllogism', 'Classical categorical syllogisms, Venn diagrams, and analytical rules.', 'medium', 1)
ON CONFLICT (path) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

-- Track B: Quantitative Aptitude -> Time, Speed & Distance -> Relative Speed & Trains
INSERT INTO public.course_nodes (id, course_id, parent_id, course_branch, serial_number, slug, title, node_type, depth, path, description, difficulty, display_order)
VALUES
('b0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000002', NULL, '02_Quantitative_Aptitude', '02.04', '04_Time_Speed_Distance', 'Time, Speed and Distance', 'subject', 2, '02_Quantitative_Aptitude/04_Time_Speed_Distance', 'Motion kinetics, relative speed, trains, boats and races.', 'medium', 4),
('b0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000001', '02_Quantitative_Aptitude', '02.04.04', 'Trains', 'Problems on Trains', 'topic', 3, '02_Quantitative_Aptitude/04_Time_Speed_Distance/Trains', 'Relative velocity, train crossing poles, platforms and moving objects.', 'hard', 4)
ON CONFLICT (path) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

-- Track C: General Studies -> Indian History -> Ancient Indian History -> Indus Valley Civilization -> Town Planning
INSERT INTO public.course_nodes (id, course_id, parent_id, course_branch, serial_number, slug, title, node_type, depth, path, description, difficulty, display_order)
VALUES
('d0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000004', NULL, '04_General_Studies', '04.01', '01_Indian_History', 'Indian History', 'subject', 2, '04_General_Studies/01_Indian_History', 'Comprehensive chronicle: Ancient, Medieval, Modern and Post-Independence.', 'medium', 1),
('d0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000004', 'd0000000-0000-0000-0000-000000000001', '04_General_Studies', '04.01.01', '01_Ancient_Indian_History', 'Ancient Indian History', 'chapter', 3, '04_General_Studies/01_Indian_History/01_Ancient_Indian_History', 'Prehistoric dawn to the post-Gupta era and classical regional kingdoms.', 'medium', 1),
('d0000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000004', 'd0000000-0000-0000-0000-000000000002', '04_General_Studies', '04.01.01.02', 'Indus_Valley_Civilization', 'Indus Valley Civilization', 'topic', 4, '04_General_Studies/01_Indian_History/01_Ancient_Indian_History/Indus_Valley_Civilization', 'Bronze Age urban civilization, major archaeological sites and material culture.', 'medium', 2),
('d0000000-0000-0000-0000-000000000004', 'c0000000-0000-0000-0000-000000000004', 'd0000000-0000-0000-0000-000000000003', '04_General_Studies', '04.01.01.02.03', 'Town_Planning', 'Town Planning and Architecture', 'concept', 5, '04_General_Studies/01_Indian_History/01_Ancient_Indian_History/Indus_Valley_Civilization/Town_Planning', 'The grid iron layout, citadel fortifications, burnt brick masonry, and subterranean drainage systems.', 'medium', 3)
ON CONFLICT (path) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

-- 4. SEED DETAILED LESSONS

-- Lesson 1: Categorical Syllogisms & Rules of Deduction
INSERT INTO public.lessons (id, course_node_id, title, slug, summary, duration_minutes, difficulty, display_order)
VALUES
('11110000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000002', 'Categorical Syllogisms: Venn & Analytical Methods', 'categorical-syllogisms-mastery', 'Mastering categorical propositions, standard Venn representations, conversion rules, and the 100/50 distribution method.', 25, 'medium', 1)
ON CONFLICT (course_node_id, slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary;

-- Lesson 2: Problems on Trains & Relative Velocity
INSERT INTO public.lessons (id, course_node_id, title, slug, summary, duration_minutes, difficulty, display_order)
VALUES
('11110000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000002', 'Train Kinematics: Relative Velocity & Stationary Objects', 'train-kinematics-relative-velocity', 'Fundamental motion equations, crossing poles and platforms, opposite and same-direction relative speeds, and unit conversions.', 20, 'hard', 1)
ON CONFLICT (course_node_id, slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary;

-- Lesson 3: Harappan Town Planning & Sanitation
INSERT INTO public.lessons (id, course_node_id, title, slug, summary, duration_minutes, difficulty, display_order)
VALUES
('11110000-0000-0000-0000-000000000003', 'd0000000-0000-0000-0000-000000000004', 'Harappan Town Planning, Citadel Architecture & Drainage Systems', 'harappan-town-planning-architecture', 'Comprehensive study of Harappan urbanism: orthogonal grid planning, citadel vs lower town dichotomy, Great Bath, granaries, and municipal drainage.', 30, 'medium', 1)
ON CONFLICT (course_node_id, slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary;

-- 5. SEED FIRST-CLASS LEARNING METHODS
INSERT INTO public.learning_methods (id, lesson_id, course_node_id, name, approach_type, description, steps, time_complexity_seconds, pros, cons, formula, display_order)
VALUES
('22220000-0000-0000-0000-000000000001', '11110000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000002', 'Euler-Venn Circle Overlap Method', 'standard', 'Draw minimal-condition circles representing premises. Test if the conclusion holds true across all possible overlapping configurations.', '[{"step": 1, "action": "Draw basic Venn diagram representing only what is asserted without assuming extra overlap."}, {"step": 2, "action": "Attempt to draw an alternative valid Venn diagram that disproves the conclusion."}, {"step": 3, "action": "If any valid diagram invalidates the conclusion, the conclusion does not follow."}]'::jsonb, 45, ARRAY['Highly visual', 'Great for 2-statement premises', 'Intuitive for beginners'], ARRAY['Slow for 4+ statements', 'Prone to diagram drawing errors under exam pressure'], NULL, 1),
('22220000-0000-0000-0000-000000000002', '11110000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000002', '100-50 Income-Expenditure Distribution Method', 'shortcut', 'Assign distribution values: Universal statements distribute subject (100), Negative statements distribute predicate (100). Particular statements distribute 50.', '[{"step": 1, "action": "Assign values: All S(100) are P(50), No S(100) are P(100), Some S(50) are P(50), Some S(50) are not P(100)."}, {"step": 2, "action": "Ensure middle term is 100 in at least one premise."}, {"step": 3, "action": "Term cannot have greater value in conclusion (expenditure) than in premise (income)."}]'::jsonb, 15, ARRAY['Zero scratch paper needed', 'Resolves in under 15 seconds', 'Fail-proof for complex banking syllogisms'], ARRAY['Requires memorization of the 4 proposition values'], 'Income >= Expenditure', 2),
('22220000-0000-0000-0000-000000000003', '11110000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000002', 'Relative Velocity Equation Method', 'standard', 'Set up linear algebraic equations equating total displacement to relative velocity multiplied by time.', '[{"step": 1, "action": "Convert all speeds to uniform SI units (m/s) via factor 5/18."}, {"step": 2, "action": "Calculate net relative speed (S1 + S2 for opposite, |S1 - S2| for same direction)."}, {"step": 3, "action": "Apply D = (L1 + L2) / S_relative."}]'::jsonb, 50, ARRAY['Rigorous and mathematically universal', 'Works with all variable types'], ARRAY['Takes 45-60 seconds to execute algebra'], 'T = \frac{L_1 + L_2}{S_1 \pm S_2}', 1),
('22220000-0000-0000-0000-000000000004', '11110000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000002', 'Speed-Time Inverse Ratio Technique', 'shortcut', 'When distance is constant, speed and time are inversely proportional (S1/S2 = T2/T1). Bypass algebraic fractions using ratio scaling.', '[{"step": 1, "action": "Identify constant distance segment."}, {"step": 2, "action": "Invert speed ratio to obtain time ratio: S_ratio a:b -> T_ratio b:a."}, {"step": 3, "action": "Scale the unit difference in time directly to real-world minutes/seconds."}]'::jsonb, 20, ARRAY['Eliminates equations completely', 'Solves two-train meeting problems in under 20s'], ARRAY['Requires conceptual clarity on proportional invariance'], 'S_1 \cdot T_1 = S_2 \cdot T_2', 2)
ON CONFLICT (id) DO NOTHING;

-- 6. SEED FIRST-CLASS MEMORY TRICKS
INSERT INTO public.memory_tricks (id, lesson_id, course_node_id, title, trick_type, trigger_keywords, description, example, display_order)
VALUES
('33330000-0000-0000-0000-000000000001', '11110000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000002', 'The "A-E-I-O" Classical Proposition Vowels', 'mnemonic', ARRAY['syllogism', 'propositions', 'vowels', 'premises'], 'Remember: AffIrmo gives positive vowels A (Universal Affirmative) and I (Particular Affirmative). nEgO gives negative vowels E (Universal Negative) and O (Particular Negative).', 'A = All X are Y | E = No X is Y | I = Some X are Y | O = Some X are not Y', 1),
('33330000-0000-0000-0000-000000000002', '11110000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000002', 'Either-Or Complementary Pair Rule', 'acronym', ARRAY['either or', 'complementary pair', 'contradictory'], 'A valid "Either-Or" condition requires THREE strict rules: 1. Both conclusions individually false/doubtful. 2. Common subject and predicate. 3. Complementary pair: (Some + No) OR (All + Some Not). Note: (All + No) NEVER forms Either-Or!', 'Premise: Some A are B. No B is C. Conclusions: (I) Some A are C. (II) No A is C. -> Either I or II follows!', 2),
('33330000-0000-0000-0000-000000000003', '11110000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000002', 'Speed Conversion "Big-to-Small, Small-on-Top" Rule', 'mnemonic', ARRAY['kmph', 'mps', 'conversion', '5/18'], 'To convert Big (km/h) to Small (m/s), put the smaller number on top: multiply by 5/18. To convert Small (m/s) to Big (km/h), put the bigger number on top: multiply by 18/5.', '72 km/h -> 72 * (5/18) = 20 m/s. 25 m/s -> 25 * (18/5) = 90 km/h.', 1),
('33330000-0000-0000-0000-000000000004', '11110000-0000-0000-0000-000000000003', 'd0000000-0000-0000-0000-000000000004', 'Harappan Brick Ratio 4:2:1 (Thickness : Breadth : Length)', 'peg_system', ARRAY['brick ratio', 'harappa', 'architecture', 'burnt brick'], 'Remember the dimension doubling rule: 1 unit height/thickness, 2 units width (1x2), 4 units length (2x2). Ratio is always 1 : 2 : 4. This exact standard held from Lothal in Gujarat to Mohenjo-daro in Sindh.', 'Standard Harappan brick: 7 cm x 14 cm x 28 cm.', 1)
ON CONFLICT (id) DO NOTHING;

-- 7. SEED FIRST-CLASS SOLVED EXAMPLES
INSERT INTO public.solved_examples (id, lesson_id, course_node_id, question_text, question_latex, difficulty, standard_solution, alternative_solution, key_takeaway, display_order)
VALUES
('44440000-0000-0000-0000-000000000001', '11110000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000002', 'Statements:\n1. All poets are dreamers.\n2. All dreamers are artists.\n\nConclusions:\nI. All poets are artists.\nII. Some artists are dreamers.', NULL, 'easy', 'Step 1: Draw circle for "Poets" completely inside "Dreamers".\nStep 2: Draw circle for "Dreamers" completely inside "Artists".\nStep 3: The circle for "Poets" is entirely enclosed by "Artists", so Conclusion I definitely holds.\nStep 4: The circle for "Artists" overlaps with "Dreamers", so Some artists are dreamers (Conclusion II) definitely holds.\nAnswer: Both Conclusion I and II follow.', '100-50 Rule:\nAll Poets(100) are Dreamers(50).\nAll Dreamers(100) are Artists(50).\nMiddle term "Dreamers" is 100 in premise 2, establishing valid deduction.\nConclusion I: All Poets(100) are Artists(50) -> Valid (Poets was 100 in premise).\nConclusion II: Some Artists(50) are Dreamers(50) -> Valid.\nBoth follow in 5 seconds.', 'Universal affirmative propositions chain transitively when the middle term is distributed.', 1),
('44440000-0000-0000-0000-000000000002', '11110000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000002', 'A train 180 meters long is travelling at 54 km/h. How much time will it take to completely pass an electric pole standing beside the track?', 'T = \frac{L_{train}}{S_{train}}', 'easy', 'Step 1: An electric pole has negligible length, so total distance D = 180 m.\nStep 2: Convert speed to m/s: 54 * (5/18) = 15 m/s.\nStep 3: Time = Distance / Speed = 180 / 15 = 12 seconds.\nAnswer: 12 seconds.', 'Mental Math:\n54 is 3 * 18 km/h. Since 18 km/h = 5 m/s, 54 km/h = 3 * 5 = 15 m/s.\n180 / 15 = (180 / 30) * 2 = 6 * 2 = 12 seconds.', 'Poles, standing men, and signal posts require calculating distance equal strictly to the length of the train alone.', 1),
('44440000-0000-0000-0000-000000000003', '11110000-0000-0000-0000-000000000003', 'd0000000-0000-0000-0000-000000000004', 'Which of the following architectural features distinguishes Harappan cities from contemporary Bronze Age civilizations in Egypt and Mesopotamia?', NULL, 'medium', 'While Mesopotamian and Egyptian cities expanded organically with winding narrow alleys and prioritized monumental religious temples (Ziggurats, Pyramids), Harappan civilization was uniquely characterized by standardized rectangular gridiron town planning, absence of conspicuous palaces or military temples, and an extensive municipal underground drainage network using precision-fitted burnt bricks.', 'Key Historical Comparison:\nEgypt/Mesopotamia: Sun-dried mud bricks, grand religious structures, haphazard roads.\nHarappa: Kiln-burnt bricks, sophisticated domestic bathrooms with soak pits connected to covered street drains, democratic utilitarian urban design.', 'Urban hygiene, underground wastewater drainage, and standardized burnt bricks made Harappan municipal planning 2,000 years ahead of its contemporary peers.', 1)
ON CONFLICT (id) DO NOTHING;

-- 8. SEED COMPLETE LESSON SECTIONS & BLOCKS FOR DEMO LESSONS
-- Lesson 1 (Syllogisms) Sections
INSERT INTO public.lesson_sections (id, lesson_id, section_type, title, display_order)
VALUES
('55550000-0000-0000-0000-000000000001', '11110000-0000-0000-0000-000000000001', 'introduction', 'Introduction & Theoretical Framework', 1),
('55550000-0000-0000-0000-000000000002', '11110000-0000-0000-0000-000000000001', 'learning_objectives', 'Core Learning Objectives', 2),
('55550000-0000-0000-0000-000000000003', '11110000-0000-0000-0000-000000000001', 'concept_explanation', 'The Four Categorical Propositions', 3),
('55550000-0000-0000-0000-000000000004', '11110000-0000-0000-0000-000000000001', 'multiple_solving_methods', 'Alternative Solving Approaches', 4),
('55550000-0000-0000-0000-000000000005', '11110000-0000-0000-0000-000000000001', 'shortcuts_and_tricks', 'Exam Elimination Techniques & Memory Tricks', 5),
('55550000-0000-0000-0000-000000000006', '11110000-0000-0000-0000-000000000001', 'solved_examples', 'Worked Examination Examples', 6),
('55550000-0000-0000-0000-000000000007', '11110000-0000-0000-0000-000000000001', 'chapter_summary', 'Chapter Summary & Quick Revision', 7)
ON CONFLICT (lesson_id, section_type) DO NOTHING;

-- Polymorphic Blocks for Lesson 1
INSERT INTO public.lesson_blocks (id, section_id, lesson_id, block_type, title, payload, display_order)
VALUES
('66660000-0000-0000-0000-000000000001', '55550000-0000-0000-0000-000000000001', '11110000-0000-0000-0000-000000000001', 'concept', 'Formal Deductive Logic', '{"definition": "A syllogism is a form of deductive reasoning where a conclusion is drawn from two or more given premises that are assumed to be 100% true, regardless of real-world facts.", "key_principle": "Truth value in real life is completely irrelevant. Only formal structural validity matters."}'::jsonb, 1),
('66660000-0000-0000-0000-000000000002', '55550000-0000-0000-0000-000000000002', '11110000-0000-0000-0000-000000000001', 'theory', 'Competency Checklist', '{"points": ["Distinguish between Universal (All, No) and Particular (Some, Some-not) propositions.", "Identify distributed terms without diagram drawing.", "Detect valid Either-Or complementary pairs in banking and SSC tests.", "Solve questions under 30 seconds with 100% accuracy."]}'::jsonb, 1),
('66660000-0000-0000-0000-000000000003', '55550000-0000-0000-0000-000000000003', '11110000-0000-0000-0000-000000000001', 'table', 'Aristotelian Square of Opposition Matrix', '{"columns": ["Code", "Type", "Standard Form", "Subject Distribution", "Predicate Distribution"], "rows": [["A", "Universal Affirmative", "All S are P", "Distributed (100)", "Undistributed (50)"], ["E", "Universal Negative", "No S is P", "Distributed (100)", "Distributed (100)"], ["I", "Particular Affirmative", "Some S are P", "Undistributed (50)", "Undistributed (50)"], ["O", "Particular Negative", "Some S are not P", "Undistributed (50)", "Distributed (100)"]]}'::jsonb, 1),
('66660000-0000-0000-0000-000000000004', '55550000-0000-0000-0000-000000000005', '11110000-0000-0000-0000-000000000001', 'memory_trick', 'Golden Elimination Rules', '{"rules": ["Two negative premises yield NO valid conclusion.", "Two particular premises (Some + Some) yield NO universal conclusion.", "If one premise is negative, the conclusion MUST be negative.", "If both premises are affirmative, conclusion MUST be affirmative."]}'::jsonb, 1)
ON CONFLICT (id) DO NOTHING;

-- Lesson 3 (Harappan Town Planning) Sections
INSERT INTO public.lesson_sections (id, lesson_id, section_type, title, display_order)
VALUES
('55550000-0000-0000-0000-000000000011', '11110000-0000-0000-0000-000000000003', 'introduction', 'Urban Revolution of the Bronze Age', 1),
('55550000-0000-0000-0000-000000000012', '11110000-0000-0000-0000-000000000003', 'detailed_theory', 'Grid Iron System & Municipal Drainage', 2),
('55550000-0000-0000-0000-000000000013', '11110000-0000-0000-0000-000000000003', 'definitions_and_facts', 'Chronological Evolution of Harappan Urbanism', 3),
('55550000-0000-0000-0000-000000000014', '11110000-0000-0000-0000-000000000003', 'chapter_summary', 'Comparative Study: Citadel vs Lower Town', 4),
('55550000-0000-0000-0000-000000000015', '11110000-0000-0000-0000-000000000003', 'previous_year_questions', 'Official Previous Year Questions (UPSC & OPSC)', 5)
ON CONFLICT (lesson_id, section_type) DO NOTHING;

-- Polymorphic Blocks for Lesson 3
INSERT INTO public.lesson_blocks (id, section_id, lesson_id, block_type, title, payload, display_order)
VALUES
('66660000-0000-0000-0000-000000000011', '55550000-0000-0000-0000-000000000012', '11110000-0000-0000-0000-000000000003', 'theory', 'Sanitation and Underground Waste Disposal', '{"subsections": [{"subtitle": "The Orthogonal Grid Layout", "content": "Streets were aligned strictly North-South and East-West, intersecting at precise 90-degree right angles, dividing the residential sectors into rectangular blocks."}, {"subtitle": "Covered Subterranean Drainage", "content": "Every domestic courtyard had a bathing platform sloped towards the street wall. Waste water exited through terracotta pipes into covered roadside drains built of burnt brick, with inspection manholes fitted at regular intervals for municipal cleaning."}]}'::jsonb, 1),
('66660000-0000-0000-0000-000000000012', '55550000-0000-0000-0000-000000000013', '11110000-0000-0000-0000-000000000003', 'timeline', 'Chronology of the Indus Saraswati Tradition', '{"events": [{"period": "c. 7000 BCE - 5500 BCE", "title": "Early Farming at Mehrgarh", "detail": "Settled agriculture, mud-brick houses, and domestication of barley, wheat, cattle."}, {"period": "c. 3300 BCE - 2600 BCE", "title": "Early Harappan Phase", "detail": "Kot Diji, Amri and Sothi-Siswal cultures; emergence of town fortifications and early seals."}, {"period": "c. 2600 BCE - 1900 BCE", "title": "Mature Harappan Phase", "detail": "Peak urbanism, standard brick ratios, international trade with Meluhha (Mesopotamia), great baths."}, {"period": "c. 1900 BCE - 1300 BCE", "title": "Late Harappan Phase", "detail": "De-urbanization, shifting river courses, decline of long-distance trade, localized post-urban cultures."}]}'::jsonb, 1),
('66660000-0000-0000-0000-000000000013', '55550000-0000-0000-0000-000000000014', '11110000-0000-0000-0000-000000000003', 'comparison', 'Citadel vs Lower Town Dichotomy', '{"aspects": ["Location & Elevation", "Primary Function", "Structures Found", "Access Restrictions"], "entities": [{"name": "Western Citadel (Acropolis)", "values": ["Built on a massive elevated mud-brick platform to the West.", "Administrative, religious, and civic assembly.", "Great Bath (Mohenjo-daro), Granaries, Assembly Halls, Fire Altars (Kalibangan).", "Fortified with defensive bastions and controlled entrance gates."]}, {"name": "Eastern Lower Town", "values": ["Located on lower ground towards the East.", "Residential quarters for merchants, craftsmen, and citizens.", "Multi-roomed houses, internal courtyards, workshops, bead-making factories.", "Unfortified or separately walled with broad thoroughfare access."]}]}'::jsonb, 1)
ON CONFLICT (id) DO NOTHING;

-- 9. SYLLABUS EXAM MAPPINGS
INSERT INTO public.exam_syllabus_mappings (exam_id, course_node_id, weightage_tier, frequency_notes)
VALUES
('e0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000004', 'critical', 'UPSC Prelims tests Harappan sites, material culture, and drainage features almost every year.'),
('e0000000-0000-0000-0000-000000000002', 'd0000000-0000-0000-0000-000000000004', 'high', 'OPSC OAS Prelims & Mains General Studies Paper I consistently includes ancient Indian urbanization.'),
('e0000000-0000-0000-0000-000000000003', 'a0000000-0000-0000-0000-000000000002', 'critical', 'SSC CGL Tier 1 includes 2 to 3 Syllogism questions in every single shift.'),
('e0000000-0000-0000-0000-000000000004', 'a0000000-0000-0000-0000-000000000002', 'critical', 'IBPS / SBI PO features advanced "Only a few" and reverse syllogisms carrying 5 full marks in Prelims.'),
('e0000000-0000-0000-0000-000000000003', 'b0000000-0000-0000-0000-000000000002', 'high', 'Problems on trains and relative speed appear in SSC CGL Tier 1 & Tier 2 regularly.')
ON CONFLICT (exam_id, course_node_id) DO NOTHING;
