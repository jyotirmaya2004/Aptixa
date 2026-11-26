# APTIXA ACADEMIC KNOWLEDGE & STUDY SPECIFICATION
## Document Authority: STUDY.md
**Governing Standard for Pedagogical Research, Concept Formulation, Question Generation & Syllabus Mapping**
*Cross-References: [ACTIVITIES.md](ACTIVITIES.md) · [CONTENT_SCHEMA.md](CONTENT_SCHEMA.md)*

---

## 1. PURPOSE & ARCHITECTURAL ROLE

`STUDY.md` is the permanent educational and academic authority of Aptixa. It establishes the mandatory research protocols, instructional design standards, syllabus hierarchies, concept decomposition frameworks, and verification checklists governing all human authors, AI content-generation engines, and automated syllabus ingestion pipelines.

Every educational asset published on Aptixa must satisfy the specifications in this document:
1. **Academic Invariance**: Explanations must be factually unassailable, mathematically sound, and aligned with standard authoritative sources.
2. **Pedagogical Efficiency**: Content must communicate ideas through large typography, minimal text density per screen, visual diagrams, and active interaction rather than static long-form articles.
3. **Curricular Mapping**: Every concept must map cleanly to target competitive examination syllabi (e.g., UPSC, SSC, Banking, State PSCs, Defence, Railways, and Campus Placements).
4. **Volume & Rigor Targets**: Every curricular concept mandates a minimum generation of **50 distinct original practice questions** and **20–100 verified Previous Year Questions (PYQs)** with complete provenance records.

---

## 2. ACADEMIC RESEARCH STANDARDS & SOURCE HIERARCHY

Aptixa enforces a strict 7-tier hierarchy of academic authority. When reconciling conflicting definitions, data points, or nomenclatures, content creators must defer to the higher-ranking tier.

```
┌─────────────────────────────────────────────────────────────┐
│ Tier 1: Official Examination Authorities & Gazettes (Highest) │
├─────────────────────────────────────────────────────────────┤
│ Tier 2: NCERT Textbooks & National Curricular Resources     │
├─────────────────────────────────────────────────────────────┤
│ Tier 3: Government Primary Documents & Statistical Surveys  │
├─────────────────────────────────────────────────────────────┤
│ Tier 4: Canonical Standard Academic Reference Textbooks    │
├─────────────────────────────────────────────────────────────┤
│ Tier 5: University Curricula & Standard Departmental Syllabi│
├─────────────────────────────────────────────────────────────┤
│ Tier 6: Peer-Reviewed Scientific & Pedagogical Research     │
├─────────────────────────────────────────────────────────────┤
│ Tier 7: Reputable Educational Publishing Houses (Lowest)    │
└─────────────────────────────────────────────────────────────┘
```

### 2.1 The Seven Authority Tiers

1. **Tier 1 — Official Examination Authorities & Commission Gazettes**:
   - Primary bodies: Union Public Service Commission (UPSC), Staff Selection Commission (SSC), National Testing Agency (NTA), Institute of Banking Personnel Selection (IBPS), Railway Recruitment Boards (RRB), and State Public Service Commissions (e.g., OPSC, BPSC, UPPSC).
   - Authoritative publications: Official notifications, syllabus gazettes, official answer keys, and commission clarification notices.
   - Usage: Final determinant of question validity, answer keys, syllabus boundaries, and scoring schemes.

2. **Tier 2 — NCERT & National Educational Framework Textbooks**:
   - Primary bodies: National Council of Educational Research and Training (NCERT), National Institute of Open Schooling (NIOS), and Central Board of Secondary Education (CBSE).
   - Usage: Authoritative foundation for definitions, scientific terminology, historical chronologies, Indian Polity, and school-level mathematics/science fundamentals.

3. **Tier 3 — Government Publications & Primary Documents**:
   - Primary sources: The Constitution of India (Ministry of Law and Justice), Economic Survey of India (Ministry of Finance), Union Budget documents, Reserve Bank of India (RBI) Annual Reports & Bulletins, Census of India reports, and India Year Book (Publications Division).
   - Usage: Sole authority for macroeconomic statistics, constitutional articles, statutory amendments, administrative divisions, and official policy objectives.

4. **Tier 4 — Standard Canonical Textbooks**:
   - Definitive works in Indian competitive examination preparation:
     - *Indian Polity*: M. Laxmikanth.
     - *Modern Indian History*: Bipan Chandra, Spectrum (Rajiv Ahir).
     - *Quantitative Aptitude*: R.S. Aggarwal, Arun Sharma, Sarvesh K. Verma.
     - *Verbal & Non-Verbal Reasoning*: R.S. Aggarwal, Arun Sharma, B.S. Sijwali.
     - *General Science*: NCERT Class 6–10, Lucent Science, Standard University Physics/Chemistry series.
     - *Computer Science & IT*: Tanenbaum (Computer Networks), Silberschatz (Operating Systems), Cormen (Algorithms), Korth (DBMS).
   - Usage: Operational methodologies, standard shortcuts, categorized problem templates, and step-by-step mathematical reasoning.

5. **Tier 5 — University References & Academic Syllabi**:
   - UGC standard university syllabi, IGNOU course material, and premier institution lecture notes (IITs, IIMs, Central Universities).
   - Usage: In-depth conceptual foundations, formal proofs, and technical derivations.

6. **Tier 6 — Peer-Reviewed Academic Research & Scientific Journals**:
   - Journals indexed in SCOPUS, Web of Science, or UGC-CARE.
   - Usage: Emerging scientific breakthroughs, environmental science data, and pedagogical effectiveness studies.

7. **Tier 7 — Reputable Educational Publications**:
   - Competitive exam compilations and current affairs digests (e.g., Yojana, Kurukshetra, Down To Earth).
   - Usage: Contextual scenario building, real-world application examples, and contemporary analytical perspectives.

### 2.2 Mandatory Citation Metadata Schema

Every generated concept, rule, worked example, and solution analysis must include complete citation metadata conforming to the schema below. **Fictitious, hallucinated, or unverified citations are strictly prohibited.**

```json
{
  "source_id": "src-ncert-polity-ch03",
  "source_tier": 2,
  "source_title": "Democratic Politics - II (Class X Political Science)",
  "author_or_institution": "National Council of Educational Research and Training (NCERT)",
  "publisher": "NCERT Publication Division, New Delhi",
  "edition_or_year": "Revised Edition 2024",
  "chapter_or_section": "Chapter 3: Democracy and Diversity",
  "page_or_locator": "Pages 31-34",
  "direct_url": "https://ncert.nic.in/textbook.php?jess4=3-8",
  "access_date": "2026-11-23",
  "verification_status": "verified_against_physical_or_official_pdf",
  "verifier_id": "auditor-academic-012"
}
```

---

## 3. EXAMINATION AND SYLLABUS MAPPING ARCHITECTURE

Aptixa connects theoretical academic knowledge to competitive examination syllabi through an invariant 6-level taxonomy:

$$\text{Examination} \longrightarrow \text{Subject} \longrightarrow \text{Syllabus Section} \longrightarrow \text{Chapter} \longrightarrow \text{Concept} \longrightarrow \text{Subconcept}$$

```
Level 1: Examination       (e.g., SSC CGL, UPSC CSAT, IBPS PO, RRB NTPC, Campus Placement)
   │
   └── Level 2: Subject           (e.g., Reasoning Ability, Quantitative Aptitude, General Studies)
          │
          └── Level 3: Section           (e.g., Verbal Reasoning, Arithmetic, Indian Economy)
                 │
                 └── Level 4: Chapter           (e.g., Analogy, Percentages, Monetary Policy)
                        │
                        └── Level 5: Concept           (e.g., Word Analogy: Worker & Tool)
                               │
                               └── Level 6: Subconcept        (e.g., Reverse-Order Elimination Rule)
```

### 3.1 Supported Examination Frameworks (Dynamic Schema)

Examination categories must never be hardcoded into frontend components. All examination taxonomies are driven dynamically from the database (`course_nodes` and `exam_topic_weightage` tables in `CONTENT_SCHEMA.md`):

| Examination Category | Target Commissions | Primary Subjects | Key Focus |
|---|---|---|---|
| **Civil Services & State PSC** | UPSC CSE, OPSC OAS, BPSC, UPPSC | GS (History, Polity, Economy, Geo), CSAT (Reasoning, Math, Reading Comprehension) | Deep conceptual synthesis, assertion-reasoning, multi-statement evaluation |
| **Central Recruitment & SSC** | SSC CGL, SSC CHSL, SSC CPO, SSC MTS | General Intelligence & Reasoning, Quantitative Aptitude, English, General Awareness | High-speed pattern recognition, formula shortcuts, algebraic tricks |
| **Banking & Insurance** | IBPS PO/Clerk, SBI PO/Clerk, RBI Grade B | Reasoning (Puzzles, Seating, Syllogisms), Quantitative Aptitude (DI, Series), English, Banking Awareness | High-complexity logical constraints, multi-variable data interpretation |
| **Railway Recruitment** | RRB NTPC, RRB Group D, RRB ALP | General Science, Mathematics, General Intelligence & Reasoning | Fundamental NCERT science, direct numerical calculation, standard analogy |
| **Defence Services** | NDA, CDS, AFCAT, CAPF | Mathematics, General Ability Test, English | Applied physics, coordinate geometry, mental arithmetic, military awareness |
| **Campus Aptitude & Tech** | TCS NQT, Infosys, Cognizant, Wipro, GATE CS | Numerical Ability, Logical Ability, Verbal Ability, Core CS (DSA, OS, DBMS, Networks) | Logic puzzles, algorithmic time complexity, modular arithmetic, data structures |

---

## 4. COMPLETE CONCEPT DECOMPOSITION FRAMEWORK

A concept is defined as the smallest indivisible pedagogical unit required to solve a standardized examination problem. A concept is never considered complete until its **18-Point Coverage Matrix** is fully articulated and validated.

### 4.1 The 18-Point Coverage Matrix

Every generated concept must supply:
1. **Core Governing Definition**: A single, precise statement defining the concept without jargon circularity.
2. **Canonical Terminology**: Domain-specific glossary defining all symbols, variables, and technical terms.
3. **Foundational Axiom**: The underlying mathematical, logical, or physical law establishing validity.
4. **Governing Principles**: Rules establishing how the concept functions across different contexts.
5. **Operational Rules**: Step-by-step computational or deductive procedures.
6. **Necessary & Sufficient Conditions**: Boundary criteria required for the rule to apply.
7. **Known Exceptions & Edge Cases**: Scenarios where standard assumptions fail or break down.
8. **Taxonomic Classification**: How the concept fits within sub-domains (e.g., Word Analogy vs Number Analogy).
9. **Inherent Properties**: Invariant behaviors under transformation, scaling, or substitution.
10. **Mathematical Formulas**: Exact KaTeX-renderable algebraic expressions with parameter definitions.
11. **Step-by-Step Derivations**: Rigorous proof deriving the formula from foundational axioms.
12. **Algorithmic Solving Methods**: The standard 3-to-4 step procedure to execute under timed exam constraints.
13. **Real-World Applications**: Concrete, tangible operational scenarios illustrating practical utility.
14. **Worked Illustrative Examples**: Graded difficulty walkthroughs (Basic, Intermediate, Advanced).
15. **Counterexamples**: Examples demonstrating why seductive intuitive deductions are fallacious.
16. **Common Misconceptions**: Systematic cognitive errors documented in student attempt histories.
17. **Commission Traps & Distractor Analysis**: Specific trick options constructed by examiners.
18. **5-Second Speed Rule / Shortcut**: Mental-math or analytical elimination trigger.

---

## 5. CONCEPT PRESENTATION & VISUAL STORYTELLING

Aptixa replaces long scrolling articles and slide bullet points with **Visual Storytelling Sequences**. Each learning sequence communicates one idea at a time using large typography, minimal text density, high visual contrast, and interactive exploration.

### 5.1 Presentation Layout Archetypes

```
Layout A: Concept Intro & Dilemma    Layout B: Definition & Terms        Layout C: Relational Canvas
┌─────────────────────────────────┐  ┌─────────────────────────────────┐  ┌─────────────────────────────────┐
│ Large Provocative Question      │  │ Concise Governing Definition    │  │ Interactive Diagram / Graph     │
│ [Space to reveal bridge axiom]  │  │ [Interactive clickable keywords]│  │ [Term A] -> [R] -> [Term B]     │
│ Invariant rule vs Distractor    │  │ Deep role explanation drawer    │  │ Live parameter manipulation     │
└─────────────────────────────────┘  └─────────────────────────────────┘  └─────────────────────────────────┘

Layout D: Comparison Split           Layout E: Worked Walkthrough        Layout F: Commission Trap
┌─────────────────────────────────┐  ┌─────────────────────────────────┐  ┌─────────────────────────────────┐
│ Valid Rule vs Seductive Trap    │  │ Phase 1 -> Phase 2 -> Phase 3   │  │ Warning Badge: Reverse Trap     │
│ Deterministic Certainty         │  │ Reveal steps one-by-one         │  │ Why 42% choose Option A         │
│ vs Fallacious Possibility       │  │ Final verified deduction        │  │ 5-Second Speed Elimination Rule │
└─────────────────────────────────┘  └─────────────────────────────────┘  └─────────────────────────────────┘
```

1. **Layout A — Concept Introduction & Dilemma**:
   - Headline font size: `text-3xl sm:text-5xl md:text-6xl` (EB Garamond).
   - Content: A provocative conceptual question or paradox exposing intuitive cognitive limitations.
   - Interaction: Spacebar or click triggers the revelation of the governing mathematical/logical principle.

2. **Layout B — Governing Definition & Interactive Keyword Breakdown**:
   - Clean, high-impact definition in 1–2 sentences.
   - Constituent terms rendered as interactive pill buttons. Clicking a term reveals its operational role without page jumping or layout shift.

3. **Layout C — Visual & Relational Canvas**:
   - Reusable interactive SVG diagrams (Euler-Venn sets, Relational Bridges $A : B :: C : D$, coordinate vectors, or algorithmic state transitions).
   - Mode switcher allowing learners to test inputs, inspect node connections, and view real-time transformations.

4. **Layout D — The Critical Comparison**:
   - Side-by-side comparison isolating valid deterministic entailment from seductive intuitive fallacies.
   - Visual badges highlighting green checkmarks for structural proofs and red crosses for commission traps.

5. **Layout E — Step-by-Step Worked Walkthrough**:
   - Deconstructed solution broken into 3–4 numbered phases.
   - Progressive disclosure: Each step requires active student progression (clicking "Reveal Phase" or pressing Space).

6. **Layout F — The Commission Trap & Speed Rule**:
   - Explicit examination trap breakdown illustrating how test designers construct attractive wrong options (e.g., Order Reversal, False Equivalences, Dimensional Misalignments).
   - Closes with a memorable **5-Second Speed Rule**.

7. **Layout G — Memory Technique & Mnemonic Anchor**:
   - High-yield acronym, peg system, or landmark memory trick (e.g., the 13 Alphabet Opposite Pairs summing to 27).

---

## 6. MIND MAP ARCHITECTURE & TOPOLOGY

Aptixa generates genuinely interactive SVG mind maps (`InteractiveMindMapCanvas.tsx`) reflecting authentic curriculum dependencies.

```
                         [ Central Concept: Analogy ]
                                      │
          ┌───────────────────────────┼───────────────────────────┐
          │                           │                           │
  [ Word Analogy ]            [ Number Analogy ]          [ Alphabet Analogy ]
    ├── Worker & Tool           ├── Power Shifts (n³+n)     ├── Opposite Pairs (Sum 27)
    ├── Instrument & Measure    ├── Prime Series            └── Positional Shift Vectors
    └── Quantity & Unit         └── Digit Products
```

### 6.1 Mind Map Generation Rules
- **Root Node**: The governing chapter or concept title (`depth: 0`, color `#171B3A`).
- **Primary Branches (`depth: 1`)**: Major taxonomies or procedural phases (3–5 primary branches max to preserve readability).
- **Secondary Nodes (`depth: 2`)**: Concrete sub-rules, formulas, or operational categories.
- **Node Data Enrichment**: Every node must store a concise operational description (`desc`), associated syllabus weightage, and a direct link to practice questions.
- **Radial Geometry**: Nodes are positioned radially with clear visual clearance, animated bezier connectors, and collapsible branch toggles.

---

## 7. WORKED EXAMPLES SPECIFICATION

Every concept must feature at least three graded worked walkthroughs:

### 7.1 Tier 1: Foundational Example (Basic)
- **Objective**: Direct validation of the governing definition or basic formula.
- **Complexity**: Single-step execution, clean integers, zero distractor traps.
- **Target Pace**: Under 15 seconds.

### 7.2 Tier 2: Standard Examination Example (Intermediate)
- **Objective**: Real-world competitive examination template requiring domain conversion or step chaining.
- **Complexity**: Multi-step deduction with at least one intermediate variable or unit transformation.
- **Target Pace**: 30–45 seconds.

### 7.3 Tier 3: Commission Trap Example (Advanced / High-Yield)
- **Objective**: Questions featuring seductive distractor options (e.g., Order Reversal, False Complementary Pairs, Boundary Edge Cases).
- **Complexity**: Multiple plausible options; requires strict application of the 5-Second Speed Rule to eliminate deceptive choices.
- **Target Pace**: 45–60 seconds.

---

## 8. ORIGINAL PRACTICE QUESTION GENERATION (TARGET: $\ge 50$ PER CONCEPT)

Every published curricular concept mandates a generation pool of **at least 50 distinct original practice questions**. Superficially reworded duplicates (e.g., changing only numbers or names without altering structure) do not count toward this total.

### 8.1 Required Question Diversity Distribution (Per Concept)

| Question Category | Minimum Count | Pedagogical Objective |
|---|---|---|
| **Conceptual Foundations** | 8 | Validates understanding of underlying definitions and boundary conditions |
| **Direct Procedural Rules** | 8 | Tests direct execution of primary formulas or deduction algorithms |
| **Applied Contextual Scenarios** | 8 | Real-world word problems and practical operational decisions |
| **Multi-Step Analytical Chains** | 8 | Chained deductions requiring intermediate variables or multi-premise synthesis |
| **Exception & Boundary Checks** | 6 | Edge cases where standard intuitive heuristics fail |
| **Diagrammatic & Visual Interpretation** | 4 | Questions requiring graph, Venn, matrix, or visual topology analysis |
| **Speed & Mental Elimination** | 4 | Questions solvable in under 10 seconds via parity, digit sum, or vector direction |
| **Commission-Pattern Drills** | 5 | Replicating actual SSC CGL, UPSC CSAT, and Banking question structures |
| **Total Mandatory Questions** | **$\ge 50$** | **Comprehensive concept mastery** |

### 8.2 Distractor Construction Rules
- Every incorrect option (distractor) must be constructed deliberately around a known cognitive error or partial calculation mistake:
  - *Distractor A*: Calculation error resulting from forgetting the final operation (e.g., calculating $7^3 = 343$ instead of $7^3 + 7 = 350$).
  - *Distractor B*: Order Reversal trap (e.g., selecting $B : A$ when the prompt established $A : B$).
  - *Distractor C*: Associative proximity trap (e.g., selecting "Hospital" for "Doctor" instead of a tool or action).
- Every question must provide an **Option Elimination Rationale** explaining explicitly why each distractor is invalid.

---

## 9. AUTHENTIC PREVIOUS YEAR QUESTION (PYQ) COLLECTION

Aptixa treats Previous Year Questions as certified academic benchmarks. Fabricating or hallucinating PYQ citations to meet quotas is an unforgivable violation of platform integrity.

### 9.1 PYQ Quota & Provenance Standards
- **Target Pool**: **20 to 100 authentic PYQs per concept**, where available from official archives.
- **Truthful Reporting**: When a newly introduced concept has appeared in fewer than 20 past papers, content architects must record the exact verified count and never generate synthetic questions under a PYQ label.
- **Mandatory Provenance Metadata**:
  ```json
  {
    "pyq_id": "pyq-upsc-csat-2022-q48",
    "examination_name": "UPSC Civil Services Examination",
    "conducting_body": "Union Public Service Commission (UPSC)",
    "year": 2022,
    "paper": "Paper-II (CSAT)",
    "question_number": 48,
    "shift_or_set": "Set A",
    "official_key_answer": "Option (c)",
    "official_source_document": "UPSC CSAT 2022 Official Question Paper & Final Key",
    "official_key_status": "verified_against_official_commission_pdf",
    "concept_id": "concept-analogy-relational-invariance",
    "reproduction_permission": "fair_use_educational_examination_archive"
  }
  ```

---

## 10. REVISION, RETENTION & SPACED RETRIEVAL (SM-2)

Learning without retention retrieval is wasted effort. Aptixa incorporates the SuperMemo-2 (SM-2) algorithmic retrieval engine into every concept.

### 10.1 SM-2 Retention Variables
- **Repetition Number ($n$)**: Number of consecutive successful recalls.
- **Easiness Factor ($EF$)**: Dynamic multiplier initialized at $2.5$ ($1.3 \le EF \le 3.0$).
- **Interval ($I$)**: Days until next retrieval review:
  $$I(1) = 1, \quad I(2) = 6, \quad I(n) = I(n-1) \times EF \quad (n \ge 3)$$
- **Quality Score ($q \in [0, 5]$)**:
  $$EF' = EF + (0.1 - (5 - q) \times (0.08 + (5 - q) \times 0.02))$$

### 10.2 Concept Retention Deliverables
Every concept must compile:
1. **Quick Revision Bullets**: 5 single-line axioms for 60-second review.
2. **Formula & Identity Sheet**: Compact mathematical reference with variable units.
3. **Mnemonic Retrieval Card**: Acronym or landmark memory peg for rapid recall.
4. **Weak-Topic Recovery Hook**: Diagnostic question triggered when spaced repetition intervals lapse.

---

## 11. ACADEMIC QUALITY ASSURANCE CHECKLIST

Before any concept, lesson, question pool, or PYQ archive is transitioned from `draft` to `approved` or `published` status in Supabase, it must satisfy all 10 criteria below:

- [ ] **1. Source Authority Validated**: At least one Tier 1 or Tier 2 source cited with complete edition, chapter, and page locator. Zero hallucinated citations.
- [ ] **2. 18-Point Coverage Complete**: Definitions, principles, exceptions, formulas, derivations, counterexamples, and exam traps fully documented.
- [ ] **3. Editorial Typography Enforced**: Headings formatted in EB Garamond; body in Plus Jakarta Sans. Zero emojis in content, titles, or explanations.
- [ ] **4. Lineless & Unboxed Design**: Zero card boxes, zero gray background containers, zero horizontal divider lines (`border-b`, `divide-y`).
- [ ] **5. Dynamic Relational Topology**: Mind map nodes connect to actual database records with defined radial coordinates.
- [ ] **6. 50+ Original Practice Questions**: Verified pool of at least 50 distinct questions spanning all required pedagogical categories.
- [ ] **7. Verified PYQ Provenance**: All PYQs verified against physical or official commission PDF keys with exact year, shift, and question number.
- [ ] **8. Option Elimination Rationale**: Explanations explicitly debunk each distractor option alongside the correct answer.
- [ ] **9. Mobile & Fullscreen Responsive**: Validated on mobile (375px), tablet (768px), and full-screen desktop viewports.
- [ ] **10. Server-Side Answer Security**: Answer keys and explanations stripped from public student delivery payloads until submission.
