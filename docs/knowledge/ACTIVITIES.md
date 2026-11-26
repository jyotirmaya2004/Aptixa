# APTIXA INTERACTIVE LEARNING & PRACTICE ACTIVITIES CATALOGUE
## Document Authority: ACTIVITIES.md
**Governing Standard for Educational Activity Taxonomy, Mechanics, Scoring, Interaction Engines & Quality Assurance**
*Cross-References: [STUDY.md](STUDY.md) · [CONTENT_SCHEMA.md](CONTENT_SCHEMA.md)*

---

## 1. PURPOSE & DESIGN PHILOSOPHY

`ACTIVITIES.md` is the interaction authority for Aptixa. It defines every interactive exercise, problem-solving engine, simulation, and game mechanic supported across the platform.

Aptixa rejects the limitation of digital education to static multiple-choice questions, passive flashcards, and true/false toggles. Inspired by high-retention learning platforms, logic puzzles, interactive simulations, and competitive examination arena testing, Aptixa provides a rich catalogue of interactive exercises across 15 distinct families.

### 1.1 Core Interaction Principles
1. **Pedagogical Relevance First**: An activity exists only if its mechanics directly reinforce the cognitive operation being tested. Gamification must never disguise weak pedagogy.
2. **Minimal Cognitive Overhead**: Zero ornamental distractions, zero confetti loops, zero emojis. Interactions are clean, fast, keyboard-navigable, and accessible.
3. **Engine-Driven Reusability**: Dozens of activity formats are powered by 12 shared polymorphic interaction engines, preventing frontend bloat.
4. **Three Progressive Practice Modes**: Every activity supports **Explore Mode** (guided discovery), **Challenge Mode** (paced mastery), and **Exam Mode** (proctored simulation).

---

## 2. THE 15 ACTIVITY FAMILIES TAXONOMY

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            APTIXA ACTIVITY TAXONOMY                         │
├───────────────────────────────┬───────────────────────────────┬─────────────┤
│ 1. Recognition Activities     │ 6. Logical Reasoning          │ 11. Scenario│
│ 2. Matching Activities        │ 7. Mathematical Activities    │ 12. Memory  │
│ 3. Ordering & Sequencing      │ 8. Visual & Spatial           │ 13. Exam    │
│ 4. Fill & Completion          │ 9. Coding & Computer Science  │ 14. Gamified│
│ 5. Drag-and-Drop Activities   │ 10. Simulation & Lab          │ 15. Adaptive│
└───────────────────────────────┴───────────────────────────────┴─────────────┘
```

### Family 1: Recognition Activities
- **1.1 Single-Choice MCQ**: Classical single-stem question with four mutually exclusive options.
- **1.2 Multiple-Select MCQ (MSQ)**: Multi-stem question where one or more options are correct; partial credit configurable.
- **1.3 True or False**: Binary propositional truth evaluation with mandatory justification requirement.
- **1.4 Concept Identifier**: Identify the governing physical law, theorem, or grammatical rule from an uncaptioned scenario.
- **1.5 Formula Identifier**: Select the exact algebraic invariant corresponding to a verbal problem prompt.
- **1.6 Diagram Identifier**: Identify the correct schematic or topological diagram matching experimental conditions.
- **1.7 Spot the Error**: Pinpoint the precise mathematical step, grammatical clause, or logic bridge containing a fallacy.
- **1.8 Odd One Out**: Identify the single element in a set that violates the governing relational rule.
- **1.9 Correct Statement Finder**: Multi-statement evaluation where students identify the single true assertion.
- **1.10 Incorrect Statement Finder**: Common commission format: isolate the single false claim among true statements.
- **1.11 Image-Based Recognition**: High-resolution historical artifact, anatomical structure, or map feature identification.
- **1.12 Audio-Based Identification**: Pronunciation discrimination, phonetic stress pattern detection, or Morse code decoding.

### Family 2: Matching Activities
- **2.1 Pair Matcher**: Connect items between two columns using clickable nodes or tactile drag.
- **2.2 Column Matrix Matcher**: Match entries across 3 columns (e.g., *Scientist $\leftrightarrow$ Discovery $\leftrightarrow$ Year*).
- **2.3 Term-to-Definition Match**: Match technical vocabulary with authoritative NCERT/standard textbook definitions.
- **2.4 Formula-to-Application Match**: Match algebraic expressions to their specific physical/geometric contexts.
- **2.5 Cause-and-Effect Match**: Link historical, biological, or macroeconomic causes to their necessary effects.
- **2.6 Question-to-Method Match**: Match quantitative word problems with their fastest algebraic or mental-math shortcut.
- **2.7 Diagram-to-Label Match**: Attach anatomical, mechanical, or geographic pins to interactive SVG hotspots.
- **2.8 Event-to-Date Match**: Chronological alignment of historical treaties, acts, or scientific discoveries.
- **2.9 Concept-to-Example Match**: Match abstract theoretical axioms to concrete real-world manifestations.
- **2.10 Relationship Matcher**: Pair analogy pairs by invariant type (e.g., *Worker-Tool $\leftrightarrow$ Chisel:Sculptor*).
- **2.11 Multi-Pair Matrix Match**: Standard UPSC/SSC matching table mapping 4 items on the left to 5 options on the right.

### Family 3: Ordering & Sequencing Activities
- **3.1 Chronological Arranger**: Place historical events, legislative acts, or dynastic reigns in chronological order.
- **3.2 Solution Step Arranger**: Order mathematical solution steps into a logically rigorous proof chain.
- **3.3 Algorithm Step Sequencer**: Arrange algorithmic stages (e.g., Dijkstra's algorithm, Binary Search, Merge Sort).
- **3.4 Value Ranker**: Order numerical quantities, physical constants, or economic metrics in ascending/descending order.
- **3.5 Number Sequence Completer**: Deduce the nth term of arithmetic, geometric, or polynomial series.
- **3.6 Process Pipeline Arranger**: Order industrial, chemical, or biological cycles (e.g., Krebs Cycle, Nitrogen Cycle).
- **3.7 Logical Syllogism Sequencer**: Order major premise, minor premise, and conclusion into standard syllogistic mood.
- **3.8 Code Block Sequencer (Parsons Problems)**: Reorder scrambled code snippets into valid executable algorithms.
- **3.9 Constitutional Amendment Sequencer**: Arrange key Supreme Court judgments or constitutional amendments by era.

### Family 4: Fill & Completion Activities
- **4.1 Sentence Blank Filler**: Fill missing terms from inline dropdowns or text inputs.
- **4.2 Missing Word Bank**: Drag words from an unboxed word bank into contextual sentence slots.
- **4.3 Missing Number Deductions**: Complete number matrix grids, magic squares, or Pascal triangle cells.
- **4.4 Formula Completer**: Fill in exponents, constants, or operators in mathematical formulas.
- **4.5 Chemical Equation Balancer**: Input integer stoichiometric coefficients to balance chemical reactions.
- **4.6 Diagrammatic Completer**: Select the missing segment that completes an SVG geometric pattern or flow diagram.
- **4.7 Code Snippet Completer**: Provide the missing loop condition, pointer dereference, or return statement.
- **4.8 Table Cell Completer**: Fill missing data rows in economic, demographic, or financial accounting matrices.
- **4.9 Symbol Inserter**: Insert mathematical operators ($+, -, \times, \div, =, <, >$) to make statements valid.

### Family 5: Drag-and-Drop Activities
- **5.1 Category Bin Sorting**: Drag entities into labeled categorical containers (e.g., *Direct Taxes vs Indirect Taxes*).
- **5.2 SVG Diagram Labeler**: Drag tactile callout labels onto target hotspot anchors of an SVG illustration.
- **5.3 Equation Builder**: Drag variables, fractions, and operators onto an equation canvas to model word problems.
- **5.4 Logical Tree Constructor**: Drag premise nodes into a deductive reasoning tree to prove a theorem.
- **5.5 Flowchart Assembler**: Assemble decision diamonds, process rectangles, and I/O parallelograms into valid logic.
- **5.6 Mind Map Branch Builder**: Drag subtopics and formula anchors onto radial mind map branches.
- **5.7 Venn Set Population**: Drag elements into correct set intersections ($A \cap B, A \cup B, A \setminus B$).

### Family 6: Logical Reasoning Activities
- **6.1 Syllogistic Deductor**: Evaluate categorical syllogisms using distributed term rules and complementary pairs.
- **6.2 Statement & Assumption Analyzer**: Determine whether unstated assumptions are implicitly entailed.
- **6.3 Statement & Argument Evaluator**: Assess whether arguments are "Strong" (logically cogent) or "Weak" (superficial).
- **6.4 Linear & Circular Seating Arranger**: Place named entities onto interactive chairs according to positional constraints.
- **6.5 Blood Relation Tree Solver**: Construct family genealogical trees from descriptive generational clues.
- **6.6 Direction Sense Navigator**: Plot displacement vectors on an interactive coordinate plane to determine final distance.
- **6.7 Coding-Decoding Cipher**: Decode alphanumeric substitution ciphers via forward/reverse rank arithmetic.
- **6.8 Data Sufficiency Analyzer**: Determine whether Statement 1, Statement 2, or both are required to solve a problem.
- **6.9 Critical Reasoning Inference**: Distinguish deterministic conclusions from probable hypotheses in editorial passages.

### Family 7: Mathematical Activities
- **7.1 Mental Arithmetic Sprint**: Rapid-fire mental math drills with strict 5-second per-step constraints.
- **7.2 KaTeX Equation Solver**: Step-by-step algebraic manipulation with automatic syntax checking.
- **7.3 Graph & Slope Interpreter**: Click and drag points on cartesian curves to calculate derivatives and areas.
- **7.4 Calculation Error Hunter**: Pinpoint exact lines where division by zero, sign errors, or rounding errors occurred.
- **7.5 Unit Dimension Inspector**: Dimensional analysis verifying physical formulas via $[M^a L^b T^c]$.
- **7.6 Numerical Answer Input**: Open-ended numeric entry with configurable absolute and relative error tolerances ($\pm 0.01$).

### Family 8: Visual & Spatial Activities
- **8.1 Interactive Venn Diagram**: Manipulate circular Euler sets to visualize universal, particular, and empty regions.
- **8.2 Shape Rotation & Folding**: Mentally fold 2D net cross-sections into 3D cubes to identify opposite faces.
- **8.3 Figure Matrix Completer**: Solve $3 \times 3$ non-verbal spatial matrices by isolating transformation rules.
- **8.4 Embedded Figure Isolator**: Highlight hidden geometric shapes embedded inside complex multi-line figures.
- **8.5 Mirror & Water Image Visualizer**: Reflect figures across vertical and horizontal optical axes.
- **8.6 Historical & Geographic Map Hotspot**: Explore boundary demarcations, mountain passes, and river basins.

### Family 9: Coding & Computer Science Activities
- **9.1 Parsons Code Puzzle**: Order scrambled lines of code to implement fundamental data structures.
- **9.2 Bug Hunter Challenge**: Identify syntactic and logical bugs in C, Python, Java, or JavaScript algorithms.
- **9.3 Execution Trace Visualizer**: Step through loops and recursive call stacks, observing variable mutation in real time.
- **9.4 Logic Gate Simulator**: Toggle binary inputs ($0, 1$) on AND, OR, XOR, NAND gates to verify truth tables.
- **9.5 SQL Query Builder**: Write and test SELECT queries against in-memory SQLite tables with instant result sets.
- **9.6 Network Packet Router**: Direct packets through subnets, switches, and routers adhering to CIDR subnet masks.

### Family 10: Simulation & Experimentation
- **10.1 Interactive Parameter Slider**: Manipulate independent variables (e.g., velocity, interest rates) and observe curves.
- **10.2 Virtual Optics Bench**: Move lenses and mirrors on an optical bench to verify focal lengths and image inversions.
- **10.3 Microeconomic Market Sandbox**: Adjust supply and demand curves to witness equilibrium price and deadweight loss.
- **10.4 Circuit Sandbox**: Connect resistors in series/parallel to verify Ohm's and Kirchhoff's laws interactively.

### Family 11: Scenario & Case-Based Activities
- **11.1 Administrative Decision Simulation**: Roleplay a District Magistrate allocating disaster relief under resource scarcity.
- **11.2 Multi-Stage Audit Investigation**: Analyze company balance sheets to identify discrepancies and statutory violations.
- **11.3 Branching Case Study**: Make sequential policy choices where each decision branches into unique downstream scenarios.

### Family 12: Memory & Retention Activities
- **12.1 Interactive Flip Flashcard**: Two-sided cards rating recall confidence via SuperMemo-2 (SM-2) quality scales (1–5).
- **12.2 Mnemonic Keyword Trigger**: Recall acronym expansions and memory pegs under timed active recall.
- **12.3 Rapid Retrieval Sprint**: 60-second burst testing formula recall without multiple-choice options.

### Family 13: Competitive Examination Activities
- **13.1 Timed Sectional Examination**: Strictly timed assessment simulating real-world sectional cutoffs.
- **13.2 Negative Marking Arena**: Real-time simulation of +2.0 correct / -0.66 penalty scoring with risk-reward analytics.
- **13.3 Question Selection Simulator**: Train candidates to identify and skip time-sink questions in the first 5 minutes.
- **13.4 Mark-for-Review Queue**: Full exam navigation pallet with Answered, Unanswered, and Marked statuses.

### Family 14: Gamified & Motivation Activities
- **14.1 Daily Mastery Streak**: Daily curricular problem maintaining learner engagement without toxic notifications.
- **14.2 Chapter Quest Map**: Visual progression map through curricular branches and prerequisites.
- **14.3 Accuracy Benchmark Arena**: Head-to-head or cohort-based percentiles comparing accuracy against national medians.

### Family 15: Advanced & Adaptive Activities
- **15.1 Item Response Theory (IRT) Adaptive Practice**: Question difficulty dynamically adapts using 2-Parameter Logistic (2PL) models.
- **15.2 Weak-Concept Targeted Drill**: Automated drill generated specifically from questions missed in previous sessions.
- **15.3 Interleaved Revision Drills**: Alternating problems across diverse subjects (e.g., Math $\to$ Reasoning $\to$ Polity) to prevent compartmentalized thinking.

---

## 3. THE 22-POINT ACTIVITY SPECIFICATION TEMPLATE

Every activity in Aptixa must be fully documented using this invariant 22-point engineering specification:

```
 1. Activity Name               12. Scoring Rules
 2. Activity Category & Family  13. Feedback Behavior (Immediate / Deferred)
 3. Educational Objective       14. Hint Behavior & Penalty
 4. Suitable Subjects           15. Retry Rules & Progression
 5. Target Concepts             16. Difficulty Tier Configuration
 6. Student Interaction Model   17. Timer & Pace Support
 7. UI Layout & Typography      18. Keyboard & Accessibility (WCAG AA)
 8. User Actions (Click/Drag)   19. Touch & Mobile Responsiveness
 9. Input & Data Format         20. Supabase Storage Requirements
10. Evaluation Engine Logic     21. Complete Schema-Consistent Example JSON
11. Correctness Validation      22. Failure States & Boundary Edge Cases
```

### 3.1 Concrete Implementation Example: Relational Bridge Matching (Family 2.10)

```json
{
  "activity_id": "act-analogy-relational-match-01",
  "activity_name": "Relational Category Matching",
  "activity_family": "matching",
  "educational_objective": "Master isolating invariant structural relationships in word analogies, distinguishing instrument-measurement from worker-tool relations.",
  "suitable_subjects": ["Verbal Reasoning", "General Intelligence"],
  "suitable_concepts": ["Analogy: Word Analogy", "Analogy: Structural Invariance"],
  "student_interaction_pattern": "Click a card in the left column, then click its corresponding relational classification in the right column to draw an interactive connecting vector.",
  "ui_representation": "Two unboxed vertical columns with generous line spacing, high contrast, zero card borders, and animated SVG connecting vectors.",
  "user_actions": ["click_left_item", "click_right_item", "reset_pair", "submit_match"],
  "input_format": "pair_selection_ids",
  "evaluation_engine": "MatchingEngine",
  "correctness_validation": "100% of left IDs must match the pre-configured target right IDs.",
  "scoring_rules": {
    "max_score": 4,
    "points_per_match": 1,
    "partial_credit": true,
    "penalty_per_mistake": 0
  },
  "feedback_behavior": "immediate_per_pair",
  "hint_behavior": {
    "available_hints": 1,
    "hint_text": "State the relationship as a bridging sentence: 'A is an instrument designed to measure B'.",
    "score_penalty": 0.5
  },
  "retry_rules": {
    "allow_retry": true,
    "max_attempts": 3,
    "shuffle_on_retry": true
  },
  "difficulty_configuration": "medium",
  "timer_support": {
    "has_timer": true,
    "recommended_seconds": 30
  },
  "accessibility_requirements": "Full keyboard navigation via Tab and Enter keys; ARIA labels declaring selected state and matched announcements.",
  "mobile_interaction_requirements": "Touch target minimum 48px height; tap-to-select rather than small-handle drag.",
  "supabase_table": "activities",
  "example_activity_data": {
    "pairs": [
      { "id": "p1", "left": "Seismograph : Earthquake Intensity", "right": "Instrument & Measurement" },
      { "id": "p2", "left": "Carpenter : Saw", "right": "Craftsman & Primary Tool" },
      { "id": "p3", "left": "Virus : Influenza", "right": "Pathogen & Resulting Disease" },
      { "id": "p4", "left": "Ohm : Electrical Resistance", "right": "Physical Unit & Derived Quantity" }
    ],
    "explanation": "A Seismograph measures earthquake magnitude; a Saw is the carpenter's primary hand tool; a Virus causes Influenza; and the Ohm is the SI unit of electrical resistance."
  },
  "edge_cases_and_failure_states": "Handling partial selections when clicking away; clearing active connecting line on unmount."
}
```

---

## 4. REUSABLE INTERACTION ENGINES ARCHITECTURE

To prevent frontend code bloat across 15 families, Aptixa implements **12 Core Polymorphic Interaction Engines**:

```
                                  [ Activity Envelope ]
                                            │
         ┌──────────────────────────────────┼──────────────────────────────────┐
         │                                  │                                  │
[ Selection Engine ]              [ Matching Engine ]               [ Ordering Engine ]
  ├── Single MCQ                    ├── Pair Matching                 ├── Chronological Steps
  ├── Multi-Select MCQ              ├── Column Matrix Match           ├── Solution Step Order
  ├── Spot the Error                └── Term-Definition Match         └── Parsons Code Problems
  └── Odd One Out                   
         │                                  │                                  │
[ Drag-and-Drop Engine ]          [ Completion Engine ]             [ Reasoning Engine ]
  ├── Category Bin Sorting          ├── Fill-in-Blanks                ├── Syllogistic Deductor
  ├── SVG Label Hotspots            ├── Number Matrix Completion      ├── Seating Arranger
  └── Equation Builder              └── Chemical Balancer             └── Blood Relation Tree
```

| Engine Name | Component Path | Supported Activity Types | Key Technical Responsibilities |
|---|---|---|---|
| **1. Selection Engine** | `src/components/lms/engines/SelectionEngine.tsx` | Single MCQ, Multi-Select, True/False, Spot Error, Odd One Out | Manages single/multi-selection state, keyboard navigation, option shuffle, and immediate/deferred evaluation. |
| **2. Matching Engine** | `src/components/lms/engines/MatchingEngine.tsx` | Pair Matching, Column Matching, Term-Definition, Analogies | Canvas/SVG bezier curve drawing between active click nodes, pair mapping, and partial credit scoring. |
| **3. Ordering Engine** | `src/components/lms/engines/OrderingEngine.tsx` | Chronological Ordering, Algorithm Steps, Parsons Code Puzzles | Accessible drag-and-drop or up/down button reordering, inversion count evaluation. |
| **4. Drag-and-Drop Engine** | `src/components/lms/engines/DragDropEngine.tsx` | Bin Sorting, SVG Map Labeling, Venn Set Population | Pointer capture, drop-zone bounding box collision detection, mobile touch fallback. |
| **5. Completion Engine** | `src/components/lms/engines/CompletionEngine.tsx` | Fill-in-Blanks, Number Matrices, Equation Balancer | Inline KaTeX text inputs, sanitized string normalization, mathematical equivalence parsing. |
| **6. Reasoning Engine** | `src/components/lms/engines/ReasoningEngine.tsx` | Syllogisms, Seating Puzzles, Blood Relations, Data Sufficiency | Constraint-satisfaction validator, logical graph solver, complementary pair detection. |
| **7. Math & Formula Engine** | `src/components/lms/engines/MathEngine.tsx` | Mental Math Sprints, KaTeX Solvers, Numerical Answers | KaTeX formula rendering, floating point tolerance ($\pm \epsilon$) checking, numeric input masks. |
| **8. Visual & Spatial Engine** | `src/components/lms/engines/VisualEngine.tsx` | Venn Diagrams, Shape Rotations, Figure Matrices | Interactive SVG transformations, pan/zoom viewports, path clipping, region shading. |
| **9. Coding Engine** | `src/components/lms/engines/CodingEngine.tsx` | Code Completion, Bug Hunter, Logic Gates, SQL Builders | Monospace syntax highlighter, AST evaluation, in-memory logic gate truth tables. |
| **10. Simulation Engine** | `src/components/lms/engines/SimulationEngine.tsx` | Parameter Sliders, Optics Benches, Economic Sandboxes | Physics/Math state update loops, requestAnimationFrame rendering, real-time curve plotting. |
| **11. Assessment Engine** | `src/components/lms/engines/AssessmentEngine.tsx` | Timed Sectionals, Negative Marking, PYQ Exam Mode | Session timer tick, student-safe payload delivery (no client answers), server evaluation. |
| **12. Adaptive Practice Engine**| `src/components/lms/engines/AdaptiveEngine.tsx` | IRT 2PL Practice, Weakness Drills, Spaced Retrieval | Item difficulty selection, historical performance telemetry logging, SM-2 scheduling. |

---

## 5. THREE PROGRESSIVE PRACTICE MODES

Every educational activity in Aptixa operates in one of three standardized pedagogical modes:

```
Mode 1: Explore Mode              Mode 2: Challenge Mode            Mode 3: Exam Mode
┌───────────────────────────────┐ ┌───────────────────────────────┐ ┌───────────────────────────────┐
│ • Zero time pressure          │ │ • Optional countdown timer    │ │ • Full-screen browser lock    │
│ • Hints available on demand   │ │ • Progressive difficulty      │ │ • Examination countdown timer │
│ • Immediate explanations      │ │ • Streaks & XP multipliers    │ │ • Configurable -0.66 penalty  │
│ • Unlimited retries           │ │ • Limited hints with penalty  │ │ • Zero answers before submit  │
│ • Goal: Deep Comprehension    │ │ • Goal: Fluency & Speed       │ │ • Goal: Examination Readiness │
└───────────────────────────────┘ └───────────────────────────────┘ └───────────────────────────────┘
```

1. **Explore Mode (Foundational Learning)**:
   - Default mode during initial chapter study.
   - Immediate feedback upon answer submission.
   - Comprehensive solution walkthrough revealed instantly.
   - Infinite retries permitted without score penalties.

2. **Challenge Mode (Fluency & Retention)**:
   - Configurable per-question countdown timer (e.g., 30s or 45s).
   - Progressive difficulty: Correct answers increase question difficulty tier.
   - Hint penalties: Using a hint reduces the potential score by 50%.
   - Real-time pace telemetry: Informs student whether their speed is above or below the national benchmark.

3. **Exam Mode (Proctored Simulation)**:
   - Fullscreen browser mode enforced (`document.documentElement.requestFullscreen`).
   - Standard website navigation completely suppressed.
   - Answers and explanations remain strictly on the server until final assessment submission.
   - Configurable negative marking applied (e.g., $+2.0$ for correct, $-0.66$ for incorrect, $0$ for unattempted).

---

## 6. SUBJECT-TO-ACTIVITY COMPATIBILITY MATRIX

Content architects and AI generators must consult this matrix before assigning an activity type to an academic subject:

| Academic Subject | Highly Recommended Activities | Optional / Contextual | Unsuitable / Prohibited |
|---|---|---|---|
| **Verbal Reasoning** | Analogy Bridge Matcher, Syllogism Deductor, Blood Relation Trees, Critical Inferences | Parsons Puzzles, Fill-in-Blanks | Physics Simulators, Stoichiometric Balancer |
| **Non-Verbal Reasoning** | Spatial Rotations, Figure Matrix, Mirror/Water Images, Embedded Figures | SVG Hotspots | SQL Builders, Audio Identification |
| **Quantitative Aptitude** | Mental Math Sprint, KaTeX Solver, Numerical Input, Unit Inspector | Value Ranker, Flowchart Assembler | Blood Relation Trees, Syllogisms |
| **Computer Science & IT** | Parsons Puzzles, Bug Hunter, Logic Gate Sim, SQL Query Builder | Diagram Matching | Biological Hotspots, Physical Balancer |
| **Indian Polity** | Constitutional Sequencer, Multi-Select MSQ, Category Bin Sorting | Flashcard Flip, Decision Scenarios | Circuit Simulator, Mental Math Sprint |
| **Indian History** | Chronological Arranger, Map Hotspot, Event-Date Matcher, Case Analysis | Multi-Select MSQ | Logic Gate Sim, Code Puzzles |
| **Geography** | Map Hotspot, Climate Variable Slider, Image Recognition | Venn Diagrams | SQL Builders, Code Puzzles |
| **Economics & Banking** | Market Sandbox, Data Interpretation, Formula Matcher, Fill-in-Blanks | Scenario Case Studies | Shape Rotation, Embedded Figures |
| **Physics** | Optics Bench, Circuit Sandbox, Vector Navigator, Numerical Input | KaTeX Formula Solver | Seating Puzzles, Syllogisms |
| **Chemistry** | Equation Balancer, Reaction Pathway Arranger, Concept Matcher | Category Bin Sorting | Seating Puzzles, Direction Sense |
| **English Language** | Sentence Blank Filler, Spot the Error, Word Bank Builder, Flashcard Flip | Odd One Out | Circuit Sandbox, Math Sprint |

---

## 7. ACTIVITY QUALITY ASSURANCE CHECKLIST

Every generated or authored interactive activity must pass this 10-point technical checklist before deployment:

- [ ] **1. Single Unarguable Solution**: In objective modes, exactly one answer key is valid under rigorous academic inspection.
- [ ] **2. Meaningful Distractors**: Every incorrect choice represents a diagnosed cognitive error or common calculation trap.
- [ ] **3. Mobile Touch Friendly**: All interactive targets possess a minimum bounding size of $48 \times 48\text{px}$ on touch screens.
- [ ] **4. Full Keyboard Navigability**: The activity can be completed, navigated, and submitted using only `Tab`, `Arrow` keys, and `Enter/Space`.
- [ ] **5. Contrast Compliance (WCAG AA)**: Color contrast exceeds 4.5:1 against the canvas background for all textual and vector elements.
- [ ] **6. Server-Side Evaluation**: Correct answer keys are never delivered to the client DOM prior to answer submission.
- [ ] **7. Error State Resilience**: Unfinished, partial, or malformed inputs fail gracefully with clear validation hints rather than crashes.
- [ ] **8. Zero Performance Jitter**: SVG and canvas interactions execute smoothly at 60 FPS without layout thrashing.
- [ ] **9. Clean Typography & Zero Emojis**: Conforms to Aptixa's luxury aesthetic: EB Garamond headlines, Plus Jakarta Sans body, zero emojis.
- [ ] **10. Provenance & Attribution**: If based on a past competitive exam paper, official year and conducting body are recorded.
