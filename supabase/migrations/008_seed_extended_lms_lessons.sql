-- ============================================================================
-- Aptixa Concept-Based LMS Extended Benchmark Seed
-- Migration: 008_seed_extended_lms_lessons.sql
-- Covers: Mathematics, English Language, Computer Awareness, and Odisha GK
-- ============================================================================

-- 1. SEED COURSE NODES FOR THE 4 EXTENDED TRACKS

-- Track D: Mathematics -> Algebra -> Linear Algebra
INSERT INTO public.course_nodes (id, course_id, parent_id, course_branch, serial_number, slug, title, node_type, depth, path, description, difficulty, display_order)
VALUES
('c0bba010-154a-5736-babf-dde967de0a04', 'c0000000-0000-0000-0000-000000000003', NULL, '03_Mathematics', '03.02', '02_Algebra', 'Algebra', 'subject', 2, '03_Mathematics/02_Algebra', 'Classical and abstract algebraic structures, matrices, vectors and polynomials.', 'hard', 2),
('92641492-dbbd-57f2-b5dd-ef56fb3fe1eb', 'c0000000-0000-0000-0000-000000000003', 'c0bba010-154a-5736-babf-dde967de0a04', '03_Mathematics', '03.02.01', 'Linear_Algebra', 'Linear Algebra', 'chapter', 3, '03_Mathematics/02_Algebra/Linear_Algebra', 'Matrix theory, determinants, system of linear equations, eigenvalues and eigenvectors.', 'hard', 1)
ON CONFLICT (path) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

-- Track E: English Language -> Grammar -> Subject Verb Agreement
INSERT INTO public.course_nodes (id, course_id, parent_id, course_branch, serial_number, slug, title, node_type, depth, path, description, difficulty, display_order)
VALUES
('312b1df1-3519-5863-a283-a25f3d61cee2', 'c0000000-0000-0000-0000-000000000006', NULL, '06_English_Language', '06.01', '01_Grammar', 'Grammar', 'subject', 2, '06_English_Language/01_Grammar', 'Syntax, morphology, grammatical concord and structural error spotting.', 'medium', 1),
('18400f0b-64b5-5821-b794-f045adafd805', 'c0000000-0000-0000-0000-000000000006', '312b1df1-3519-5863-a283-a25f3d61cee2', '06_English_Language', '06.01.12', 'Subject_Verb_Agreement', 'Subject Verb Agreement', 'chapter', 3, '06_English_Language/01_Grammar/Subject_Verb_Agreement', 'Grammatical concord, proximity rules, compound subjects and collective nouns.', 'medium', 12)
ON CONFLICT (path) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

-- Track F: Computer Awareness -> Computer Hardware -> CPU
INSERT INTO public.course_nodes (id, course_id, parent_id, course_branch, serial_number, slug, title, node_type, depth, path, description, difficulty, display_order)
VALUES
('aaafe300-2c74-5e96-8112-2d4716da5e60', 'c0000000-0000-0000-0000-000000000007', NULL, '07_Computer_Awareness', '07.02', '02_Computer_Hardware', 'Computer Hardware', 'subject', 2, '07_Computer_Awareness/02_Computer_Hardware', 'Physical computing devices, CPU microarchitecture, memories and input-output interfaces.', 'medium', 2),
('87371d2e-a621-57a0-b786-e7b164f8ad0f', 'c0000000-0000-0000-0000-000000000007', 'aaafe300-2c74-5e96-8112-2d4716da5e60', '07_Computer_Awareness', '07.02.01', 'CPU', 'CPU Architecture & Execution', 'chapter', 3, '07_Computer_Awareness/02_Computer_Hardware/CPU', 'Instruction cycles, control units, ALU, registers, cache hierarchies and pipelining.', 'medium', 1)
ON CONFLICT (path) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

-- Track G: General Knowledge -> Odisha GK -> Odisha History -> Ancient Kalinga
INSERT INTO public.course_nodes (id, course_id, parent_id, course_branch, serial_number, slug, title, node_type, depth, path, description, difficulty, display_order)
VALUES
('3db499c7-eddd-5749-ac7c-e696279e69d7', 'c0000000-0000-0000-0000-000000000005', NULL, '05_General_Knowledge', '05.02', '02_Odisha_GK', 'Odisha GK', 'subject', 2, '05_General_Knowledge/02_Odisha_GK', 'Comprehensive Odisha state dossier: History, geography, polity, literature and heritage.', 'medium', 2),
('45fc10c2-4397-58e9-a491-bf0cdb4af12c', 'c0000000-0000-0000-0000-000000000005', '3db499c7-eddd-5749-ac7c-e696279e69d7', '05_General_Knowledge', '05.02.01', '01_Odisha_History', 'Odisha History', 'chapter', 3, '05_General_Knowledge/02_Odisha_GK/01_Odisha_History', 'Ancient Kalinga, Utkala, Odra, Mahameghavahana dynasty, Ganga and Gajapati dynasties.', 'medium', 1),
('930bc17c-f996-5c97-b57f-9b84d34a831e', 'c0000000-0000-0000-0000-000000000005', '45fc10c2-4397-58e9-a491-bf0cdb4af12c', '05_General_Knowledge', '05.02.01.01', 'Ancient_Kalinga', 'Ancient Kalinga & Maritime Heritage', 'topic', 4, '05_General_Knowledge/02_Odisha_GK/01_Odisha_History/Ancient_Kalinga', 'Maritime trade of the Sadhavas, Kalinga War, Emperor Kharavela and Hathigumpha edicts.', 'medium', 1)
ON CONFLICT (path) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

-- 2. SEED LESSONS

-- Lesson 4: Linear Algebra
INSERT INTO public.lessons (id, course_node_id, title, slug, summary, duration_minutes, difficulty, display_order)
VALUES
('11110000-0000-0000-0000-000000000004', '92641492-dbbd-57f2-b5dd-ef56fb3fe1eb', 'Matrix Algebra: Determinants, Inverses & Eigenvalue Decomposition', 'matrix-algebra-eigenvalues', 'Mastering square matrices, determinant properties, Gaussian elimination, characteristic polynomials, and spectral theory.', 30, 'hard', 1)
ON CONFLICT (course_node_id, slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary;

-- Lesson 5: Subject-Verb Agreement
INSERT INTO public.lessons (id, course_node_id, title, slug, summary, duration_minutes, difficulty, display_order)
VALUES
('11110000-0000-0000-0000-000000000005', '18400f0b-64b5-5821-b794-f045adafd805', 'Subject-Verb Concord: Proximity, Compound & Inversion Rules', 'subject-verb-agreement-concord', 'Exhaustive rules of grammatical agreement: correlative conjunctions, intervening prepositional phrases, collective nouns, and inverted syntax.', 20, 'medium', 1)
ON CONFLICT (course_node_id, slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary;

-- Lesson 6: CPU Architecture
INSERT INTO public.lessons (id, course_node_id, title, slug, summary, duration_minutes, difficulty, display_order)
VALUES
('11110000-0000-0000-0000-000000000006', '87371d2e-a621-57a0-b786-e7b164f8ad0f', 'CPU Microarchitecture: Von Neumann vs Harvard & Pipelining', 'cpu-microarchitecture-pipelining', 'Instruction execution cycles, Von Neumann bottleneck, Harvard architecture, 5-stage RISC pipeline, hazards, and speedup calculations.', 25, 'medium', 1)
ON CONFLICT (course_node_id, slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary;

-- Lesson 7: Ancient Kalinga
INSERT INTO public.lessons (id, course_node_id, title, slug, summary, duration_minutes, difficulty, display_order)
VALUES
('11110000-0000-0000-0000-000000000007', '930bc17c-f996-5c97-b57f-9b84d34a831e', 'Ancient Kalinga: Maritime Trade, Kalinga War & Architectural Legacy', 'ancient-kalinga-heritage', 'Deep dive into Kalinga antiquity: Sadhavas sea trade to Southeast Asia, Ashoka Kalinga War (261 BCE), Kharavela Hathigumpha inscription, and Kalinga style temple deulas.', 25, 'medium', 1)
ON CONFLICT (course_node_id, slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary;

-- 3. SEED METHODS

INSERT INTO public.learning_methods (id, lesson_id, course_node_id, name, approach_type, description, steps, time_complexity_seconds, pros, cons, formula, display_order)
VALUES
('22220000-0000-0000-0000-000000000005', '11110000-0000-0000-0000-000000000004', '92641492-dbbd-57f2-b5dd-ef56fb3fe1eb', 'Sarrus Rule for 3x3 Determinants', 'shortcut', 'Fast determinant computation for 3x3 matrices by repeating the first two columns and computing diagonal products.', '[{"step": 1, "action": "Write the 3x3 matrix and copy columns 1 and 2 to the right side."}, {"step": 2, "action": "Add the products of the 3 top-left to bottom-right diagonals."}, {"step": 3, "action": "Subtract the products of the 3 bottom-left to top-right diagonals."}]'::jsonb, 25, ARRAY['No minor expansion needed', 'Very fast for 3x3 matrices in competitive tests'], ARRAY['Strictly restricted to 3x3; fails for 4x4 or higher'], '\det(A) = (a_{11}a_{22}a_{33} + \dots) - (a_{31}a_{22}a_{13} + \dots)', 1),
('22220000-0000-0000-0000-000000000006', '11110000-0000-0000-0000-000000000004', '92641492-dbbd-57f2-b5dd-ef56fb3fe1eb', 'Trace & Determinant Spectral Invariants', 'shortcut', 'Find eigenvalues without fully solving higher-degree polynomials by using sum of eigenvalues = Trace(A) and product of eigenvalues = Det(A).', '[{"step": 1, "action": "Compute Trace(A) by summing the main diagonal elements."}, {"step": 2, "action": "Compute Det(A)."}, {"step": 3, "action": "Filter multiple choice options where sum = Trace and product = Det."}]'::jsonb, 15, ARRAY['Resolves MCQs in 15 seconds without root-finding', 'Mathematically guaranteed for all square matrices'], ARRAY['Only gives constraints; requires direct check if multiple options match sum and product'], '\sum \lambda_i = \mathrm{tr}(A), \quad \prod \lambda_i = \det(A)', 2),
('22220000-0000-0000-0000-000000000007', '11110000-0000-0000-0000-000000000005', '18400f0b-64b5-5821-b794-f045adafd805', 'Parenthetical Phrase Stripping Technique', 'shortcut', 'Strip out intervening prepositional phrases (along with, as well as, accompanied by, in addition to) to reveal the true grammatical subject.', '[{"step": 1, "action": "Identify parenthetical connectors: as well as, with, together with, including."}, {"step": 2, "action": "Mentally place brackets around the entire phrase between commas."}, {"step": 3, "action": "Match the verb directly with the head noun preceding the first comma."}]'::jsonb, 10, ARRAY['Eliminates common distractor errors immediately', 'Works 100% reliably in SSC and Banking error-spotting'], ARRAY['Must not confuse with correlative conjunctions (Either...or)'], 'Noun_1 + [\text{intervening phrase}] + Verb(\text{matches } Noun_1)', 1),
('22220000-0000-0000-0000-000000000008', '11110000-0000-0000-0000-000000000006', '87371d2e-a621-57a0-b786-e7b164f8ad0f', 'Ideal Pipeline Speedup Ratio Method', 'standard', 'Calculate maximum theoretical speedup in an instruction pipeline with k stages and n instructions.', '[{"step": 1, "action": "Non-pipelined execution time = n * k cycles."}, {"step": 2, "action": "Pipelined execution time = (k + n - 1) cycles."}, {"step": 3, "action": "Speedup S = (n * k) / (k + n - 1). As n -> infinity, Speedup -> k."}]'::jsonb, 20, ARRAY['Universal formula for computer science competitive exams', 'Explains why pipeline depth increases throughput'], ARRAY['Assumes ideal execution without pipeline stalls or branch mispredictions'], 'S = \frac{n \cdot k}{k + n - 1} \xrightarrow{n \to \infty} k', 1)
ON CONFLICT (id) DO NOTHING;

-- 4. SEED MEMORY TRICKS

INSERT INTO public.memory_tricks (id, lesson_id, course_node_id, title, trick_type, trigger_keywords, description, example, display_order)
VALUES
('33330000-0000-0000-0000-000000000005', '11110000-0000-0000-0000-000000000004', '92641492-dbbd-57f2-b5dd-ef56fb3fe1eb', 'Invertibility Non-Zero Determinant Rule', 'mnemonic', ARRAY['matrix inverse', 'singular matrix', 'determinant'], 'A matrix is INVERTIBLE (non-singular) if and only if its determinant is NOT ZERO. Zero determinant = Singular = Dead end (cannot divide by zero).', '\det(A) \neq 0 \iff A^{-1} \text{ exists}', 1),
('33330000-0000-0000-0000-000000000006', '11110000-0000-0000-0000-000000000005', '18400f0b-64b5-5821-b794-f045adafd805', 'The "SANAM" Indefinite Pronoun Concord Rule', 'acronym', ARRAY['sanam', 'indefinite pronouns', 'subject verb agreement'], 'SANAM stands for Some, Any, None, All, Most. These 5 pronouns are plural if the object of the preposition is countable plural; singular if uncountable mass.', 'All of the water IS pure (uncountable) vs All of the books ARE read (countable).', 1),
('33330000-0000-0000-0000-000000000007', '11110000-0000-0000-0000-000000000006', '87371d2e-a621-57a0-b786-e7b164f8ad0f', 'The "FDEMW" 5-Stage RISC Pipeline Mnemonic', 'mnemonic', ARRAY['pipeline stages', 'risc', 'cpu', 'instruction cycle'], 'Remember: "Fast Developers Execute Modern Work" -> Fetch (F), Decode (D), Execute (E), Memory access (M), Writeback (W).', 'F: IF (Instruction Fetch), D: ID (Instruction Decode), E: EX (Execution), M: MEM (Memory), W: WB (Writeback).', 1),
('33330000-0000-0000-0000-000000000008', '11110000-0000-0000-0000-000000000007', '930bc17c-f996-5c97-b57f-9b84d34a831e', 'Kalinga Temple Triad: "Rekha, Pidha, Khakhara"', 'peg_system', ARRAY['kalinga architecture', 'deula', 'temple', 'odisha'], 'Every classic Odishan temple complex pairs Rekha Deula (Tall curvilinear sanctum/tower) with Pidha Deula (Pyramidal stepped assembly hall / Jagamohana). Khakhara Deula (barrel-vaulted like a pumpkin) is exclusively dedicated to Shakti/goddess shrines.', 'Lingaraj & Jagannath: Rekha + Pidha. Vaital Deula & Varahi Temple: Khakhara.', 1)
ON CONFLICT (id) DO NOTHING;

-- 5. SEED SOLVED EXAMPLES

INSERT INTO public.solved_examples (id, lesson_id, course_node_id, question_text, question_latex, difficulty, standard_solution, alternative_solution, key_takeaway, display_order)
VALUES
('44440000-0000-0000-0000-000000000004', '11110000-0000-0000-0000-000000000004', '92641492-dbbd-57f2-b5dd-ef56fb3fe1eb', 'Find the eigenvalues of matrix A = [[2, 1], [1, 2]].', '\det(A - \lambda I) = 0', 'easy', 'Step 1: Set up characteristic equation: (2 - \lambda)^2 - 1 = 0.\nStep 2: \lambda^2 - 4\lambda + 3 = 0.\nStep 3: Factoring gives (\lambda - 3)(\lambda - 1) = 0, so eigenvalues are 1 and 3.', 'Trace & Det Method:\nTrace(A) = 2 + 2 = 4.\nDet(A) = 2*2 - 1*1 = 3.\nTwo numbers with sum 4 and product 3 are immediately 1 and 3.', 'Always check sum = Trace and product = Det before solving quadratic roots.', 1),
('44440000-0000-0000-0000-000000000005', '11110000-0000-0000-0000-000000000005', '18400f0b-64b5-5821-b794-f045adafd805', 'Choose the correct form:\n"The captain, along with the entire crew, [was / were] commended for exceptional bravery."', NULL, 'medium', 'Step 1: Identify subject: "The captain" is singular.\nStep 2: "along with the entire crew" is an intervening parenthetical prepositional phrase and does not compound the subject.\nStep 3: Verb must agree with "The captain" (singular).\nCorrect: "was commended".', 'Strip rule: Read sentence as "The captain was commended". Perfect grammatical sense.', 'Parenthetical connectors (along with, with, accompanied by) never make a subject plural.', 1),
('44440000-0000-0000-0000-000000000006', '11110000-0000-0000-0000-000000000006', '87371d2e-a621-57a0-b786-e7b164f8ad0f', 'A 5-stage CPU pipeline executes 1,000 instructions under ideal conditions. What is the clock cycle count, and what is the speedup over a non-pipelined processor?', 'S = \frac{n \cdot k}{k + n - 1}', 'medium', 'Non-pipelined: 1,000 * 5 = 5,000 cycles.\nPipelined: k + n - 1 = 5 + 1000 - 1 = 1,004 cycles.\nSpeedup: 5000 / 1004 = 4.98x (approaching the theoretical maximum of 5x).', 'Approximation Rule: For large n, cycles approx n + k, so speedup approx k (the number of stages).', 'Pipelining improves throughput rather than individual instruction latency.', 1),
('44440000-0000-0000-0000-000000000007', '11110000-0000-0000-0000-000000000007', '930bc17c-f996-5c97-b57f-9b84d34a831e', 'In which ancient rock edict did Emperor Ashoka express profound remorse and sorrow over the catastrophic slaughter and casualties of the Kalinga War?', NULL, 'easy', 'Major Rock Edict XIII (13) discovered at Shahbazgarhi, Girnar, and other sites explicitly records the destruction: 150,000 carried away captive, 100,000 slain, and many more perished. Ashoka subsequently embraced Buddhism and adopted the policy of Dhamma-Vijaya (conquest through righteousness) over Bheri-Ghosa (conquest through war).', 'Note for OPSC: In Odisha, Major Rock Edicts exist at Dhauli (near Bhubaneswar) and Jaugada (Ganjam). However, at Dhauli and Jaugada, Edicts XI, XII, and XIII are omitted and replaced by the Two Separate Kalinga Edicts.', 'Ashokan Major Rock Edict XIII marks the transition from military conquest to moral spiritual diplomacy.', 1)
ON CONFLICT (id) DO NOTHING;

-- 6. SEED SECTIONS & BLOCKS FOR EXTENDED LESSONS

-- Lesson 4 (Mathematics: Linear Algebra) Sections
INSERT INTO public.lesson_sections (id, lesson_id, section_type, title, display_order)
VALUES
('55550000-0000-0000-0000-000000000021', '11110000-0000-0000-0000-000000000004', 'introduction', 'Vector Spaces & Matrix Linear Transformations', 1),
('55550000-0000-0000-0000-000000000022', '11110000-0000-0000-0000-000000000004', 'formulas_and_rules', 'Key Formulas: Determinants, Inverses & Spectral Invariants', 2),
('55550000-0000-0000-0000-000000000023', '11110000-0000-0000-0000-000000000004', 'chapter_summary', 'Summary of Matrix Invertibility Conditions', 3)
ON CONFLICT (lesson_id, section_type) DO NOTHING;

-- Blocks for Lesson 4
INSERT INTO public.lesson_blocks (id, section_id, lesson_id, block_type, title, payload, display_order)
VALUES
('66660000-0000-0000-0000-000000000021', '55550000-0000-0000-0000-000000000021', '11110000-0000-0000-0000-000000000004', 'concept', 'Geometric Interpretation of Determinants', '{"definition": "The determinant of an n x n matrix represents the scaling factor of the transformation on n-dimensional volume. A 2x2 determinant gives the area of a parallelogram spanned by its column vectors.", "key_principle": "If determinant is 0, the matrix collapses volume into a lower dimension, making the transformation irreversible."}'::jsonb, 1),
('66660000-0000-0000-0000-000000000022', '55550000-0000-0000-0000-000000000022', '11110000-0000-0000-0000-000000000004', 'formula', 'Matrix Inversion & Characteristic Polynomial', '{"latex": "A^{-1} = \\frac{1}{\\det(A)} \\mathrm{adj}(A), \\quad \\det(A - \\lambda I) = 0", "description": "Formula for adjugate matrix inversion and characteristic polynomial roots."}'::jsonb, 1)
ON CONFLICT (id) DO NOTHING;

-- Lesson 5 (English: Subject-Verb Agreement) Sections
INSERT INTO public.lesson_sections (id, lesson_id, section_type, title, display_order)
VALUES
('55550000-0000-0000-0000-000000000024', '11110000-0000-0000-0000-000000000005', 'introduction', 'The Fundamental Concord Principle', 1),
('55550000-0000-0000-0000-000000000025', '11110000-0000-0000-0000-000000000005', 'chapter_summary', 'Correlative Conjunctions & Concord Rules Matrix', 2)
ON CONFLICT (lesson_id, section_type) DO NOTHING;

-- Blocks for Lesson 5
INSERT INTO public.lesson_blocks (id, section_id, lesson_id, block_type, title, payload, display_order)
VALUES
('66660000-0000-0000-0000-000000000024', '55550000-0000-0000-0000-000000000024', '11110000-0000-0000-0000-000000000005', 'theory', 'Singular vs Plural Concord', '{"points": ["A singular subject takes a singular verb; a plural subject takes a plural verb.", "Two subjects joined by AND usually take a plural verb unless they express one single idea (Bread and butter is my breakfast).", "Subjects joined by EITHER...OR / NEITHER...NOR agree with the closest subject."]}'::jsonb, 1),
('66660000-0000-0000-0000-000000000025', '55550000-0000-0000-0000-000000000025', '11110000-0000-0000-0000-000000000005', 'table', 'Grammatical Concord Decision Matrix', '{"columns": ["Connector", "Governing Subject", "Example Sentence"], "rows": [["and", "Plural (both subjects)", "Gold and silver are precious metals."], ["as well as / with", "First subject", "The teacher, as well as students, is attending."], ["either...or / neither...nor", "Nearest subject (proximity)", "Neither the manager nor the clerks were present."], ["each / every / either of", "Strictly Singular", "Each of the candidates has submitted."]]}'::jsonb, 1)
ON CONFLICT (id) DO NOTHING;

-- Lesson 6 (Computer: CPU Architecture) Sections
INSERT INTO public.lesson_sections (id, lesson_id, section_type, title, display_order)
VALUES
('55550000-0000-0000-0000-000000000026', '11110000-0000-0000-0000-000000000006', 'introduction', 'Von Neumann vs Harvard Architectural Models', 1),
('55550000-0000-0000-0000-000000000027', '11110000-0000-0000-0000-000000000006', 'chapter_summary', 'Architecture Comparison & Pipeline Hazards', 2)
ON CONFLICT (lesson_id, section_type) DO NOTHING;

-- Blocks for Lesson 6
INSERT INTO public.lesson_blocks (id, section_id, lesson_id, block_type, title, payload, display_order)
VALUES
('66660000-0000-0000-0000-000000000026', '55550000-0000-0000-0000-000000000026', '11110000-0000-0000-0000-000000000006', 'comparison', 'Von Neumann vs Harvard Comparison', '{"aspects": ["Memory Space", "Bus Architecture", "Throughput Bottleneck", "Hardware Cost"], "entities": [{"name": "Von Neumann Architecture", "values": ["Unified instruction and data memory.", "Single shared bus for data and instructions.", "Von Neumann bottleneck restricts throughput.", "Lower complexity and cost."]}, {"name": "Harvard Architecture", "values": ["Separated instruction and data memories.", "Independent simultaneous buses for data and code.", "Higher throughput; simultaneous fetch and data read.", "Higher hardware wiring complexity."]}]}'::jsonb, 1)
ON CONFLICT (id) DO NOTHING;

-- Lesson 7 (Odisha GK: Ancient Kalinga) Sections
INSERT INTO public.lesson_sections (id, lesson_id, section_type, title, display_order)
VALUES
('55550000-0000-0000-0000-000000000028', '11110000-0000-0000-0000-000000000007', 'introduction', 'Sadhavas Maritime Trade & Boita Bandana', 1),
('55550000-0000-0000-0000-000000000029', '11110000-0000-0000-0000-000000000007', 'definitions_and_facts', 'Chronology of Ancient Kalinga Dynasties', 2),
('55550000-0000-0000-0000-000000000030', '11110000-0000-0000-0000-000000000007', 'chapter_summary', 'Kalinga Style Temple Architecture Typology', 3)
ON CONFLICT (lesson_id, section_type) DO NOTHING;

-- Blocks for Lesson 7
INSERT INTO public.lesson_blocks (id, section_id, lesson_id, block_type, title, payload, display_order)
VALUES
('66660000-0000-0000-0000-000000000028', '55550000-0000-0000-0000-000000000029', '11110000-0000-0000-0000-000000000007', 'timeline', 'Dynastic Chronicle of Kalinga', '{"events": [{"period": "c. 261 BCE", "title": "The Kalinga War", "detail": "Ashoka invades Kalinga. Horrific carnage leads Ashoka to adopt Buddhism and replace military conquest with moral law."}, {"period": "c. 1st Century BCE", "title": "Emperor Kharavela & Mahameghavahana Dynasty", "detail": "Golden age of Kalinga. Hathigumpha inscription at Udayagiri chronicles 13 years of military expeditions, canal repair, and Jain patronage."}, {"period": "c. 8th - 10th Century CE", "title": "Bhauma-Kara Dynasty", "detail": "Female rulers (Tribhuvana Mahadevi), emergence of early Kalinga temple architecture, maritime prosperity."}, {"period": "c. 10th - 12th Century CE", "title": "Somavamshi Dynasty", "detail": "Unification of Utkala and Kosala. Construction of Mukteshvara (Gem of Odisha Architecture) and Lingaraj Temple."}]}'::jsonb, 1),
('66660000-0000-0000-0000-000000000029', '55550000-0000-0000-0000-000000000030', '11110000-0000-0000-0000-000000000007', 'comparison', 'Kalinga Temple Architecture Typology', '{"aspects": ["Tower Shape", "Primary Role", "Prominent Exemplars"], "entities": [{"name": "Rekha Deula", "values": ["Curvilinear shikhara tapering towards amalaka.", "Main sanctum (garbhagriha) housing the presiding deity.", "Lingaraj Temple (Bhubaneswar), Jagannath Temple (Puri) sanctum."]}, {"name": "Pidha Deula", "values": ["Pyramidal tiered roof with diminishing tiers (pidhas).", "Audience / assembly hall (Jagamohana) in front of sanctum.", "Sun Temple (Konark) Jagamohana, Mukteshvara Jagamohana."]}, {"name": "Khakhara Deula", "values": ["Barrel-vaulted semi-cylindrical roof resembling a gourd.", "Shakti / Goddess shrines exclusively.", "Vaital Deula (Bhubaneswar), Varahi Temple (Chaurasi)."]}]}'::jsonb, 1)
ON CONFLICT (id) DO NOTHING;

-- 7. SEED EXAM SYLLABUS MAPPINGS
INSERT INTO public.exam_syllabus_mappings (exam_id, course_node_id, weightage_tier, frequency_notes)
VALUES
('e0000000-0000-0000-0000-000000000002', '930bc17c-f996-5c97-b57f-9b84d34a831e', 'critical', 'OPSC OAS Prelims & Mains General Studies Paper I always includes Kharavela, Kalinga War, or Kalinga architecture.'),
('e0000000-0000-0000-0000-000000000003', '18400f0b-64b5-5821-b794-f045adafd805', 'critical', 'SSC CGL Tier 1 & Tier 2 features 3-5 Subject-Verb Agreement error spotting and sentence improvement questions.'),
('e0000000-0000-0000-0000-000000000004', '18400f0b-64b5-5821-b794-f045adafd805', 'critical', 'IBPS PO English Language Section regularly tests complex parenthetical subject verb inversions.'),
('e0000000-0000-0000-0000-000000000005', '87371d2e-a621-57a0-b786-e7b164f8ad0f', 'high', 'RRB NTPC & SSC CGL Computer Awareness modules test CPU instruction cycles and architecture basics.')
ON CONFLICT (exam_id, course_node_id) DO NOTHING;
