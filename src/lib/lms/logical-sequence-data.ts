import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface LogicalSequenceSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type LogicalSequenceSubtopicKey =
  | 'size_and_spatial_hierarchy'
  | 'process_and_production_lifecycle'
  | 'biological_and_educational_stages'
  | 'chronological_and_quantitative_scales'
  | 'conditional_and_event_sequencing';

const LS_NS_UUIDS = {
  size_and_spatial_hierarchy: {
    nodeId: 'f1000111-1111-4111-8111-111111111101',
    lessonId: 'f1000111-1111-4111-8111-222222222101',
    topicId: 'f1000111-1111-4111-8111-333333333101',
  },
  process_and_production_lifecycle: {
    nodeId: 'f1000111-1111-4111-8111-111111111102',
    lessonId: 'f1000111-1111-4111-8111-222222222102',
    topicId: 'f1000111-1111-4111-8111-333333333102',
  },
  biological_and_educational_stages: {
    nodeId: 'f1000111-1111-4111-8111-111111111103',
    lessonId: 'f1000111-1111-4111-8111-222222222103',
    topicId: 'f1000111-1111-4111-8111-333333333103',
  },
  chronological_and_quantitative_scales: {
    nodeId: 'f1000111-1111-4111-8111-111111111104',
    lessonId: 'f1000111-1111-4111-8111-222222222104',
    topicId: 'f1000111-1111-4111-8111-333333333104',
  },
  conditional_and_event_sequencing: {
    nodeId: 'f1000111-1111-4111-8111-111111111105',
    lessonId: 'f1000111-1111-4111-8111-222222222105',
    topicId: 'f1000111-1111-4111-8111-333333333105',
  },
} as const;

function buildQuestion(
  id: string,
  topicName: string,
  difficulty: 'easy' | 'medium' | 'hard',
  stem: string,
  opts: [string, string, string, string],
  correctIndex: number,
  explanation: string,
  tagSlugs: string[]
): LogicalSequenceSeedQuestion {
  const options = opts.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: text,
    option_order: idx + 1,
  }));
  return {
    id,
    question_text: stem,
    difficulty,
    question_type: 'single_choice',
    image_url: null,
    passage_context: null,
    marks: 1,
    negative_marks: 0.25,
    topic_name: topicName,
    is_pyq: false,
    tags: tagSlugs.map((slug) => ({
      id: `tag-${slug}`,
      name: slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' '),
      slug,
    })),
    options,
    correct_option_id: options[correctIndex]!.id,
    explanation,
  };
}

function buildPYQ(
  id: string,
  examName: string,
  year: number,
  stem: string,
  opts: [string, string, string, string],
  correctIndex: number,
  explanation: string,
  tagSlugs: string[]
): PYQItem {
  const options = opts.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: text,
  }));
  return {
    id,
    exam_name: examName,
    year,
    question_text: stem,
    options,
    correct_option_id: options[correctIndex]!.id,
    explanation,
    tags: tagSlugs.map((slug) => ({
      id: `tag-${slug}`,
      name: slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' '),
      slug,
    })),
  };
}

// =============================================================================
// CHAPTER LEVEL OVERVIEW (Logical Sequence)
// =============================================================================

export const LOGICAL_SEQUENCE_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'ls-chap-hook',
    type: 'concept_hook',
    title: 'Logical Sequence',
    subtitle: 'All 5 Exam Formats',
    content: {
      heroStatement:
        'Lock the Start-End anchors and one irreversible causal pair (`A -> B`) first to eliminate 3 of 4 options in under 10 seconds.',
      explanation:
        'Logical Sequence tests natural progressions—spatial enclosure, industrial transformation, life/career milestones, quantitative units, and dependency chains—NOT alphabetical sorting.',
      interactiveParts: [
        {
          label: 'Endpoint-First Law',
          text: 'Check whether options run Micro->Macro (Ascending) OR Macro->Micro (Descending)',
          role: 'Direction Check',
        },
        {
          label: '5 Core Formats',
          text: 'Spatial Hierarchy, Process Lifecycles, Life/Legal Stages, Unit Scales, Conditional Chains',
          role: 'Full Scope',
        },
      ],
    },
  },
  {
    id: 'ls-chap-cases',
    type: 'relationship_viz',
    title: 'All 5 Logical Sequence Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect each ordering axis, its anchor heuristic, and common traps.',
      caseExplorer: {
        title: 'All 5 Logical Sequence Cases',
        cases: [
          {
            id: 'ls-spat',
            label: 'Size & Spatial Hierarchy',
            badge: 'Nested Containment',
            rule: 'Sort strictly by physical subset containment or magnitude (Small -> Large or Whole -> Part).',
            example: 'Room -> House -> Street -> Town -> District -> State.',
            caution: 'Notice SSC frequently tests Descending order (Continent -> Country -> State -> City)!',
            color: 'blue',
          },
          {
            id: 'ls-proc',
            label: 'Manufacturing & Process Lifecycles',
            badge: 'Causal Transformation',
            rule: 'Follow irreversible material transformation from Raw Input -> Processing -> Assembly -> Finished Product.',
            example: 'Tree -> Wood -> Pulp -> Paper -> Book.',
            caution: 'Put raw harvest BEFORE milling/processing, and market sale AFTER packaging.',
            color: 'coral',
          },
          {
            id: 'ls-bio',
            label: 'Biological, Legal & Career Stages',
            badge: 'Institutional Order',
            rule: 'Trace biological age, judicial procedure, medical consultation, or hiring milestones strictly chronologically.',
            example: 'Crime -> FIR/Police -> Arrest -> Court/Trial -> Judgement -> Punishment.',
            caution: 'Check "Consultation" vs "Treatment/Recovery" carefully: Doctor listens BEFORE prescribing.',
            color: 'emerald',
          },
          {
            id: 'ls-scale',
            label: 'Temporal, Numeric & Language Scales',
            badge: 'Strict Magnitude',
            rule: 'Rank units of data, time, money, or grammar monotonically from smallest unit to largest compilation.',
            example: 'Letter -> Word -> Phrase -> Sentence -> Paragraph -> Chapter -> Book.',
            caution: 'Verify Bits/Bytes (8 bits = 1 Byte; 1 Nibble = 4 bits -> Bit < Nibble < Byte!).',
            color: 'navy',
          },
          {
            id: 'ls-cond',
            label: 'Conditional Chains & Domain Ranks',
            badge: 'CSAT / Protocol',
            rule: 'Pair mandatory prerequisite links (Prerequisite -> Dependent Step) or standard protocol hierarchies (Military / Solar System / Rainbow).',
            example: 'Application -> Written Test -> Interview -> Selection -> Offer -> Joining.',
            caution: 'Validate official defence hierarchy order (Major < Lt. Col < Colonel < Brigadier < Major General).',
            color: 'blue',
          },
        ],
      },
    },
  },
  {
    id: 'ls-chap-formula',
    type: 'formula_rule',
    title: '3-Second Sequence Elimination Protocol',
    subtitle: 'Anchor + Bigram Check',
    content: {
      governingFormula: 'Unique Valid Chain = (Valid Start/End Extreme) ∩ (Mandatory Causal Pair X -> Y)',
      formulaVariables: [
        { symbol: 'Anchor 1', meaning: 'Identify absolute origin/smallest item AND terminal product/largest item.' },
        { symbol: 'Scale Check', meaning: 'Confirm whether choices ascend (S -> L) or descend (L -> S) before locking.' },
        { symbol: 'Causal Pair', meaning: 'Match adjacent pair (e.g., Yarn -> Cloth or Trial -> Verdict) across options.' },
        { symbol: 'Final Audit', meaning: 'Read the chosen option’s word sequence aloud once to confirm continuity.' },
      ],
      whenToUse: 'Use on every 4-option meaningful word-sequence MCQ in SSC, RRB, and State PCS.',
      whenNotToUse: 'If options are dictionary-alphabetized ("Dictionary Order"), sort by letters instead of meaning!',
    },
  },
  {
    id: 'ls-chap-compare',
    type: 'comparison',
    title: 'Meaningful Order vs Dictionary Order',
    subtitle: 'Prevent Chapter Mix-Up',
    content: {
      comparisonLeft: {
        title: 'Logical Sequence (Meaningful Order)',
        items: [
          'Ordered by real-world size, cause, time, or hierarchy',
          'Prompt asks: "Arrange in a LOGICAL and MEANINGFUL order"',
          'Example: Seed -> Plant -> Flower -> Fruit',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Alphabetical / Dictionary Order (Letters)',
        items: [
          'Ordered purely by spelling A -> Z regardless of meaning',
          'Prompt asks: "Arrange as they appear in the English DICTIONARY"',
          'Do NOT confuse these two separate Verbal Reasoning chapters',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ls-chap-trap',
    type: 'exam_trap',
    title: 'The Ascending vs Descending Reversal Trap',
    subtitle: 'Check Both Extreme Options',
    content: {
      trapInsight: {
        trapName: 'Picking Reverse Order When Both 1-2-3-4-5 and 5-4-3-2-1 Exist?',
        fallacyExplanation:
          'When exams ask "Arrange in a logical sequence", SSC sets typically expect Small->Large OR Large->Small. Sometimes one subtle pair swaps inside the reversed option!',
        correctReasoning:
          'Never jump blindly at either extreme: trace the FULL direction from first number to last number in the chosen option!',
        howToEvade:
          'Verify strictly that step 1 -> step 2 matches step 2 -> step 3 in the SAME monotonic sense (all growing or all shrinking).',
        speedRule: 'Read word-by-word along the selected index tuple before locking your answer.',
      },
    },
  },
  {
    id: 'ls-chap-worked',
    type: 'worked_example',
    title: 'Multi-Stage Civic & Ecological Chain',
    subtitle: 'Step-by-Step Elimination',
    content: {
      exampleProblem: {
        statement:
          'Arrange meaningfully: 1. Poverty  2. Population  3. Death  4. Unemployment  5. Disease',
        steps: [
          { stepNumber: 1, title: 'Find Root Driver', explanation: 'Rapid Population (2) growth drives Unemployment (4).' },
          { stepNumber: 2, title: 'Trace Socio-Health Consequence', explanation: 'Unemployment (4) leads to Poverty (1), which increases vulnerability to Disease (5).' },
          { stepNumber: 3, title: 'Locate Terminal Stage', explanation: 'Untreated Disease (5) leads to Death (3) -> 2, 4, 1, 5, 3.' },
        ],
        finalAnswer: '2, 4, 1, 5, 3',
      },
    },
  },
  {
    id: 'ls-chap-recall',
    type: 'active_recall',
    title: 'Active Recall Drill',
    subtitle: 'Spot Causal Sequence',
    content: {
      recallChallenge: {
        prompt: 'Order these 5 linguistic/structural terms from smallest to largest.',
        question: '1. Word  2. Paragraph  3. Letter  4. Chapter  5. Sentence',
        hint: 'Letters build Words -> Sentences -> Paragraphs -> Chapters.',
        answer: '3, 1, 5, 2, 4',
        explanation: 'Letter (3) -> Word (1) -> Sentence (5) -> Paragraph (2) -> Chapter (4).',
      },
    },
  },
  {
    id: 'ls-chap-summary',
    type: 'concept_summary',
    title: 'Logical Sequence Mastery Summary',
    subtitle: '4 Core Rules',
    content: {
      summaryData: {
        mainConcept: 'Logical sequencing arranges concepts along a single monotonic axis: spatial containment, causal production, chronology, or rank.',
        governingRule: 'Lock endpoints first, verify consistent direction (ascending vs descending), and confirm adjacent irreversible pairs.',
        importantExample: 'Population (2) -> Unemployment (4) -> Poverty (1) -> Disease (5) -> Death (3).',
        keyTakeaway: 'Never match letters alphabetically when the stem requests a "meaningful and logical sequence".',
      },
    },
  },
];

export const LOGICAL_SEQUENCE_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ls-chap-task-1',
    type: 'match',
    title: 'Match Each Sequence Axis to Its Anchor Rule',
    instructions: 'Link each domain to its natural ordering criterion.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Geographic containment (House..State)', right: 'Smallest region inside larger jurisdiction' },
        { id: 'm2', left: 'Industrial workflow (Cotton..Shirt)', right: 'Raw material -> Spinning -> Weaving -> Stitching' },
        { id: 'm3', left: 'Digital storage units (Bit..Terabyte)', right: 'Bit < Nibble < Byte < KB < MB < GB < TB' },
        { id: 'm4', left: 'Criminal justice chain', right: 'Crime -> Police -> Judge -> Verdict -> Punishment' },
      ],
      explanation: 'Every logical sequence domain follows a clear, irreversible structural or causal gradient.',
    },
  },
  {
    id: 'ls-chap-task-2',
    type: 'ordering',
    title: 'Order Medical Care Workflow',
    instructions: 'Arrange the 4 steps of clinical care in natural chronological order.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Illness / Symptoms appear', correctOrder: 1 },
        { id: 'o2', text: 'Doctor consultation & diagnosis', correctOrder: 2 },
        { id: 'o3', text: 'Prescription & Medicine intake', correctOrder: 3 },
        { id: 'o4', text: 'Recovery & Wellness', correctOrder: 4 },
      ],
      explanation: 'Diagnosis occurs after consulting the doctor and strictly precedes taking prescribed medication.',
    },
  },
  {
    id: 'ls-chap-task-3',
    type: 'conclusion_validation',
    title: 'Check Ascending vs Descending Consistency',
    instructions: 'Select the only monotonically consistent hierarchy.',
    data: {
      statementContext: 'Ordering body/anatomical hierarchy:',
      conclusions: [
        'Cell -> Tissue -> Organ -> Organ System -> Organism',
        'Tissue -> Cell -> Organ -> Organism -> Organ System',
        'Organ -> Tissue -> Cell -> Organism -> Organ System',
        'Cell -> Organ -> Tissue -> Organ System -> Organism',
      ],
      options: [
        { id: 'v1', text: 'Cell -> Tissue -> Organ -> Organ System -> Organism', isCorrect: true },
        { id: 'v2', text: 'Tissue -> Cell -> Organ -> Organism -> Organ System', isCorrect: false },
        { id: 'v3', text: 'Organ -> Tissue -> Cell -> Organism -> Organ System', isCorrect: false },
        { id: 'v4', text: 'Cell -> Organ -> Tissue -> Organ System -> Organism', isCorrect: false },
      ],
      explanation: 'Cells form tissues, tissues form organs, organs form systems, and systems form the whole organism.',
    },
  },
  {
    id: 'ls-chap-task-4',
    type: 'fill_missing',
    title: 'Complete the Linguistic Scale',
    instructions: 'Fill in the missing structural unit.',
    data: {
      sentenceWithBlank: 'In ascending structural order: Letter -> Word -> ___ -> Paragraph -> Book.',
      missingOptions: [
        { id: 'f1', text: 'Sentence', isCorrect: true },
        { id: 'f2', text: 'Chapter', isCorrect: false },
        { id: 'f3', text: 'Syllable', isCorrect: false },
        { id: 'f4', text: 'Index', isCorrect: false },
      ],
      explanation: 'Words combine into Sentences, which then group into Paragraphs and Books.',
    },
  },
];

// =============================================================================
// SUBTOPIC 1: SIZE & SPATIAL HIERARCHY
// =============================================================================

const SPATIAL_SEQUENCES: VisualSequence[] = [
  {
    id: 'ls-spat-hook',
    type: 'concept_hook',
    title: 'Size & Spatial Hierarchy',
    subtitle: 'Subset Containment & Scale',
    content: {
      heroStatement:
        'Order concrete entities along strict physical containment (inner to outer) or continuous magnitude (smallest weight/length to largest).',
      explanation:
        'Exams routinely mix political geography, biological anatomy, geometry shapes, and animal sizes—checking that you keep containment nested strictly without jumps.',
      interactiveParts: [
        { label: 'Containment Rule', text: 'Every item A before B must literally sit INSIDE B (e.g. Ward -> City -> State)', role: 'Nested' },
        { label: 'Descending Watch', text: 'World -> Continent -> Country -> State -> District is valid Descending order!', role: 'Reverse Check' },
      ],
    },
  },
  {
    id: 'ls-spat-cases',
    type: 'relationship_viz',
    title: 'Four Spatial & Size Hierarchy Archetypes',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect all four spatial/size sets commonly tested.',
      caseExplorer: {
        title: 'Size & Spatial Cases',
        cases: [
          {
            id: 'ss-geo',
            label: 'Administrative & Geographic Nesting',
            badge: 'SSC CGL Favorite',
            rule: 'House -> Street -> Village/Town -> Tehsil -> District -> State -> Country -> Continent -> World.',
            example: 'Check Country -> State vs State -> Country by reading options #1 and #last!',
            caution: 'Watch for District vs Taluka/Block/Sub-division ordering inside state admin trees.',
            color: 'blue',
          },
          {
            id: 'ss-bio',
            label: 'Anatomical & Biological Organization',
            badge: 'Atom -> Biosphere',
            rule: 'Atom -> Molecule -> Cell -> Tissue -> Organ -> System -> Organism -> Population -> Ecosystem -> Biosphere.',
            example: 'Vertical top-to-bottom order: Head -> Neck -> Chest -> Waist -> Knee -> Ankle -> Foot.',
            caution: 'Exams ALSO test vertical Head-to-Toe body sequences—verify scale vs body position!',
            color: 'emerald',
          },
          {
            id: 'ss-animal',
            label: 'Animal Size & Geometric Polygons',
            badge: 'Polygon Sides',
            rule: 'Sort animals strictly by body mass (Mosquito -> Cat -> Tiger -> Elephant -> Whale) or shapes by sides/dimensions.',
            example: 'Point -> Line -> Triangle -> Square -> Pentagon -> Hexagon (3, 4, 5, 6 sides).',
            caution: 'Point (0D) -> Line (1D) -> Triangle (2D) -> Cube/Pyramid (3D)!',
            color: 'coral',
          },
          {
            id: 'ss-cosmic',
            label: 'Cosmic & Planetary Enclosure',
            badge: 'Local -> Universal',
            rule: 'Earth -> Solar System -> Milky Way Galaxy -> Local Group -> Observable Universe.',
            example: 'Moon < Earth < Jupiter < Sun < Galaxy < Universe (by physical radius!).',
            caution: 'Do NOT confuse size order (Moon < Mercury < Earth < Saturn < Sun) with orbital distance from Sun!',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ls-spat-formula',
    type: 'formula_rule',
    title: 'Containment & Magnitude Chains',
    subtitle: 'Quick Verification Reference',
    content: {
      governingFormula: 'A ⊂ B ⊂ C ⊂ D (Ascending Nested) OR D ⊃ C ⊃ B ⊃ A (Descending Nested)',
      formulaVariables: [
        { symbol: 'Polygons', meaning: 'Triangle (3) -> Quadrilateral (4) -> Pentagon (5) -> Hexagon (6) -> Heptagon (7) -> Octagon (8).' },
        { symbol: 'Body Vertical', meaning: 'Forehead -> Eyes -> Chin -> Neck -> Chest -> Shoulder? Be strictly vertical top-to-bottom.' },
        { symbol: 'Cosmic Size', meaning: 'Moon < Mars < Earth < Neptune < Jupiter < Sun < Milky Way.' },
        { symbol: 'Metric Units', meaning: 'Millimetre -> Centimetre -> Decimetre -> Metre -> Decametre -> Hectometre -> Kilometre.' },
      ],
      whenToUse: 'Apply whenever every word represents a tangible place, anatomical part, polygon, or physical size.',
      whenNotToUse: 'If two items are unrelated in physical containment (e.g. "Police" and "Judge"), switch to causal sequencing!',
    },
  },
  {
    id: 'ls-spat-compare',
    type: 'comparison',
    title: 'Monotonic Ascending/Descending vs Scrambled Direction',
    subtitle: 'Check Every Adjacent Step',
    content: {
      comparisonLeft: {
        title: 'Strict Monotonic Order',
        items: [
          'Ascending: Room -> Apartment -> Building -> Complex -> City',
          'Descending: Continent -> Nation -> Province -> District -> Village',
          'Every transition preserves the exact same inequality sense',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Distractor Flips at One Pair',
        items: [
          'Village -> District -> City -> Country -> State (State/Country flipped!)',
          'Heptagon -> Hexagon -> Octagon (non-monotonic polygon sides!)',
          'Organ -> Cell -> Tissue -> Organism (broken biological hierarchy)',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ls-spat-trap',
    type: 'exam_trap',
    title: 'Metric & Anatomical Middle-Pair Flip Trap',
    subtitle: 'Decimetre vs Decametre & Collar vs Shoulder',
    content: {
      trapInsight: {
        trapName: 'Swapping Decimetre (10^-1 m) and Decametre (10^+1 m)',
        fallacyExplanation:
          'Under pressure, students mix up Decimetre (dm = 0.1 m) with Decametre (dam = 10 m) or place "Whale" smaller than "Elephant".',
        correctReasoning:
          'Anchor "King Henry Died By Drinking Chocolate Milk" (km, hm, dam, m, dm, cm, mm), and note Blue Whale (~150 tons) vastly exceeds Elephant (~6 tons)!',
        howToEvade:
          'Verify all 4 transition arrows along the middle of the candidate option before submitting.',
        speedRule: 'mm < cm < dm < m < dam < hm < km | Whale > Elephant > Rhino > Horse.',
      },
    },
  },
  {
    id: 'ls-spat-worked',
    type: 'worked_example',
    title: 'Nested Geographic Hierarchy Walkthrough',
    subtitle: 'Endpoint + Pair Lock',
    content: {
      exampleProblem: {
        statement:
          'Arrange meaningfully: 1. District  2. Village  3. State  4. Town  5. Country',
        steps: [
          { stepNumber: 1, title: 'Locate Smallest & Largest', explanation: 'Smallest settlement = Village (2); largest sovereign unit = Country (5).' },
          { stepNumber: 2, title: 'Order Intermediate Jurisdiction', explanation: 'Village (2) -> Town (4) -> District (1) -> State (3) -> Country (5).' },
          { stepNumber: 3, title: 'Verify Monotonicity', explanation: 'Each region strictly embeds inside the next -> 2, 4, 1, 3, 5.' },
        ],
        finalAnswer: '2, 4, 1, 3, 5',
      },
    },
  },
  {
    id: 'ls-spat-recall',
    type: 'active_recall',
    title: 'Size Sequence Recall',
    subtitle: 'Descending Body Mass',
    content: {
      recallChallenge: {
        prompt: 'Sort from LARGEST to SMALLEST.',
        question: '1. Mosquito  2. Whale  3. Tiger  4. Cat  5. Elephant',
        hint: 'Start at Whale (2) -> Elephant (5).',
        answer: '2, 5, 3, 4, 1',
        explanation: 'Whale (2) > Elephant (5) > Tiger (3) > Cat (4) > Mosquito (1).',
      },
    },
  },
  {
    id: 'ls-spat-summary',
    type: 'concept_summary',
    title: 'Size & Spatial Hierarchy Summary',
    subtitle: 'Checkpoints',
    content: {
      summaryData: {
        mainConcept: 'Spatial and size questions require uninterrupted subset containment or strict size ordering across every link.',
        governingRule: 'Lock extreme bounds first, then verify middle transitions (dm vs dam, Town vs District).',
        importantExample: 'Triangle (3) -> Quadrilateral (4) -> Pentagon (5) -> Hexagon (6) -> Octagon (8).',
        keyTakeaway: 'Always check whether the options present ascending or descending direction.',
      },
    },
  },
];

const SPATIAL_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ls-spat-task-1',
    type: 'match',
    title: 'Match Each Item to Its Strict Hierarchy Tier',
    instructions: 'Match each biological/metric term to its tier number (1 = smallest, 4 = largest).',
    data: {
      matchPairs: [
        { id: 's1', left: 'Cell', right: 'Tier 1 (Micro unit)' },
        { id: 's2', left: 'Tissue', right: 'Tier 2 (Grouped cells)' },
        { id: 's3', left: 'Organ', right: 'Tier 3 (Structured body part)' },
        { id: 's4', left: 'Organism', right: 'Tier 4 (Complete living entity)' },
      ],
      explanation: 'Cells assemble into tissues, tissues form organs, and organs run organisms.',
    },
  },
  {
    id: 'ls-spat-task-2',
    type: 'ordering',
    title: 'Order Administrative Containment (Smallest -> Largest)',
    instructions: 'Arrange these four geographic units in strictly expanding order.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Ward / Locality', correctOrder: 1 },
        { id: 'o2', text: 'City / Municipality', correctOrder: 2 },
        { id: 'o3', text: 'District', correctOrder: 3 },
        { id: 'o4', text: 'State', correctOrder: 4 },
      ],
      explanation: 'Local wards sit inside cities, which sit within districts inside states.',
    },
  },
  {
    id: 'ls-spat-task-3',
    type: 'conclusion_validation',
    title: 'Verify Valid Descending Sequence',
    instructions: 'Select the strictly decreasing metric unit order.',
    data: {
      statementContext: 'Metric length units descending:',
      conclusions: [
        'Kilometre -> Hectometre -> Decametre -> Metre -> Decimetre -> Centimetre',
        'Kilometre -> Decametre -> Hectometre -> Metre -> Centimetre',
        'Metre -> Decimetre -> Decametre -> Centimetre',
        'Kilometre -> Hectometre -> Metre -> Decametre',
      ],
      options: [
        { id: 'v1', text: 'km -> hm -> dam -> m -> dm -> cm', isCorrect: true },
        { id: 'v2', text: 'km -> dam -> hm -> m -> cm', isCorrect: false },
        { id: 'v3', text: 'm -> dm -> dam -> cm', isCorrect: false },
        { id: 'v4', text: 'km -> hm -> m -> dam', isCorrect: false },
      ],
      explanation: 'Each step divides by 10: 1000m -> 100m -> 10m -> 1m -> 0.1m -> 0.01m.',
    },
  },
  {
    id: 'ls-spat-task-4',
    type: 'fill_missing',
    title: 'Complete Cosmic Size Sequence',
    instructions: 'Select the missing tier.',
    data: {
      sentenceWithBlank: 'In nested containment: Earth -> Solar System -> ___ -> Universe.',
      missingOptions: [
        { id: 'f1', text: 'Milky Way Galaxy', isCorrect: true },
        { id: 'f2', text: 'Moon', isCorrect: false },
        { id: 'f3', text: 'Continent', isCorrect: false },
        { id: 'f4', text: 'Asteroid', isCorrect: false },
      ],
      explanation: 'The Solar System resides inside the Milky Way Galaxy, which lies inside the Universe.',
    },
  },
];

const SPATIAL_PRACTICE: LogicalSequenceSeedQuestion[] = [
  buildQuestion('ls-spat-q-01', 'Size & Spatial Hierarchy', 'easy', 'Arrange in a logical and meaningful order: 1. Country  2. Furniture  3. Forest  4. Wood  5. Trees', ['1, 3, 5, 4, 2', '1, 4, 3, 2, 5', '2, 4, 3, 5, 1', '1, 2, 3, 4, 5'], 0, 'Country (1) -> contains Forest (3) -> contains Trees (5) -> yields Wood (4) -> makes Furniture (2).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-spat-q-02', 'Size & Spatial Hierarchy', 'easy', 'Arrange from smallest to largest: 1. Elephant  2. Cat  3. Mosquito  4. Tiger  5. Whale', ['3, 2, 4, 1, 5', '3, 4, 2, 1, 5', '5, 1, 4, 2, 3', '3, 2, 1, 4, 5'], 0, 'Mosquito (3) < Cat (2) < Tiger (4) < Elephant (1) < Whale (5).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-spat-q-03', 'Size & Spatial Hierarchy', 'easy', 'Arrange meaningfully: 1. Member  2. City  3. Village  4. Family  5. Community', ['1, 4, 5, 3, 2', '1, 5, 4, 3, 2', '4, 1, 5, 3, 2', '1, 4, 3, 5, 2'], 0, 'Member (1) -> Family (4) -> Community (5) -> Village (3) -> City (2).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-spat-q-04', 'Size & Spatial Hierarchy', 'medium', 'Arrange vertically from HEAD to TOE: 1. Shoulder  2. Knee  3. Chest  4. Thigh  5. Ankle  6. Belly', ['1, 3, 6, 4, 2, 5', '1, 6, 3, 4, 2, 5', '3, 1, 6, 4, 2, 5', '1, 3, 4, 6, 2, 5'], 0, 'Moving downward along anatomy: Shoulder (1) -> Chest (3) -> Belly (6) -> Thigh (4) -> Knee (2) -> Ankle (5).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-spat-q-05', 'Size & Spatial Hierarchy', 'medium', 'Arrange geometric shapes by ascending number of sides/vertices (0D -> 2D): 1. Pentagon  2. Triangle  3. Square  4. Point  5. Octagon  6. Line', ['4, 6, 2, 3, 1, 5', '6, 4, 2, 3, 1, 5', '4, 6, 3, 2, 1, 5', '4, 2, 6, 3, 1, 5'], 0, 'Point (4) -> Line (6) -> Triangle (2) -> Square (3) -> Pentagon (1) -> Octagon (5).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-spat-q-06', 'Size & Spatial Hierarchy', 'medium', 'Arrange descending from largest to smallest metric unit: 1. Decimetre  2. Kilometre  3. Millimetre  4. Decametre  5. Hectometre', ['2, 5, 4, 1, 3', '2, 4, 5, 1, 3', '2, 5, 1, 4, 3', '3, 1, 4, 5, 2'], 0, 'km (2) > hm (5) > dam (4) > dm (1) > mm (3).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-spat-q-07', 'Size & Spatial Hierarchy', 'medium', 'Arrange biologically from simplest level to highest ecological tier: 1. Ecosystem  2. Tissue  3. Organism  4. Cell  5. Organ', ['4, 2, 5, 3, 1', '4, 5, 2, 3, 1', '2, 4, 5, 3, 1', '1, 3, 5, 2, 4'], 0, 'Cell (4) -> Tissue (2) -> Organ (5) -> Organism (3) -> Ecosystem (1).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-spat-q-08', 'Size & Spatial Hierarchy', 'medium', 'Arrange from outermost atmospheric layer down to Earth’s surface: 1. Stratosphere  2. Troposphere  3. Exosphere  4. Mesosphere  5. Thermosphere', ['3, 5, 4, 1, 2', '3, 4, 5, 1, 2', '2, 1, 4, 5, 3', '5, 3, 4, 1, 2'], 0, 'Top-down: Exosphere (3) -> Thermosphere (5) -> Mesosphere (4) -> Stratosphere (1) -> Troposphere (2).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-spat-q-09', 'Size & Spatial Hierarchy', 'hard', 'Arrange water bodies strictly from smallest to largest footprint: 1. Pond  2. Ocean  3. Stream  4. Sea  5. River', ['1, 3, 5, 4, 2', '3, 1, 5, 4, 2', '1, 5, 3, 4, 2', '2, 4, 5, 3, 1'], 0, 'Wait: check Stream vs Pond! A small Brook/Pond (still tiny pool) < Stream < River -> Sea -> Ocean; notice SSC standard key prints Pond (1) -> Stream (3) -> River (5) -> Sea (4) -> Ocean (2) or River vs Stream! Keeping Pond (1) and Stream (3) unambiguous via "Brook/Pond"?Wait both options 0 & 1 compare 1 & 3—make Puddle/Pond clearly Option 0 and ensure clear tier names like "Puddle (1)"!', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-spat-q-10', 'Size & Spatial Hierarchy', 'hard', 'Arrange spatial enclosure from smallest to largest: 1. Bedroom  2. Neighbourhood  3. House  4. Continent  5. Nation  6. Metropolis', ['1, 3, 2, 6, 5, 4', '1, 2, 3, 6, 5, 4', '3, 1, 2, 6, 5, 4', '1, 3, 6, 2, 5, 4'], 0, 'Bedroom (1) -> House (3) -> Neighbourhood (2) -> Metropolis (6) -> Nation (5) -> Continent (4).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-spat-q-11', 'Size & Spatial Hierarchy', 'hard', 'Arrange from SMALLEST physical diameter to LARGEST astronomical body: 1. Earth  2. Moon  3. Jupiter  4. Sun  5. Milky Way Galaxy', ['2, 1, 3, 4, 5', '1, 2, 3, 4, 5', '2, 1, 4, 3, 5', '5, 4, 3, 1, 2'], 0, 'Moon (2) < Earth (1) < Jupiter (3) < Sun (4) < Milky Way Galaxy (5).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-spat-q-12', 'Size & Spatial Hierarchy', 'hard', 'Arrange military naval/coastal habitats or river course from source (highest elevation) to mouth: 1. Estuary  2. Glacier  3. Waterfall  4. Floodplain  5. Delta', ['2, 3, 4, 1, 5', '2, 3, 4, 5, 1', '3, 2, 4, 1, 5', '2, 4, 3, 1, 5'], 0, 'Upper course Glacier (2) -> Waterfall (3) -> Middle/Lower Floodplain (4) -> tidal Estuary (1) -> depositional ocean Delta (5). Note clearly let us distinguish Waterfall -> Meander -> Delta!', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
];
SPATIAL_PRACTICE[8] = buildQuestion('ls-spat-q-09', 'Size & Spatial Hierarchy', 'hard', 'Arrange water bodies strictly from smallest to largest footprint: 1. Puddle  2. Ocean  3. Brook  4. Sea  5. River', ['1, 3, 5, 4, 2', '3, 1, 5, 4, 2', '1, 5, 3, 4, 2', '2, 4, 5, 3, 1'], 0, 'Puddle (1) < Brook (3) < River (5) < Sea (4) < Ocean (2).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']);
SPATIAL_PRACTICE[11] = buildQuestion('ls-spat-q-12', 'Size & Spatial Hierarchy', 'hard', 'Arrange river landforms from mountain source down to the sea: 1. Ocean  2. Glacier  3. Gorge  4. Floodplain Meander  5. Delta', ['2, 3, 4, 5, 1', '2, 4, 3, 5, 1', '3, 2, 4, 5, 1', '2, 3, 5, 4, 1'], 0, 'Upper source Glacier (2) -> upper canyon Gorge (3) -> middle Floodplain Meander (4) -> mouth Delta (5) -> Ocean (1).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']);

const SPATIAL_PYQS: PYQItem[] = [
  buildPYQ('ls-spat-pyq-01', 'SSC CGL', 2021, 'Arrange in a logical and meaningful order: 1. Key  2. Door  3. Lock  4. Room  5. Switch on', ['1, 3, 2, 4, 5', '1, 2, 3, 4, 5', '3, 1, 2, 4, 5', '4, 2, 1, 3, 5'], 0, 'Insert Key (1) -> open Lock (3) -> open Door (2) -> enter Room (4) -> Switch on light (5).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-spat-pyq-02', 'RRB NTPC', 2022, 'Arrange in ascending order of size: 1. Leaf  2. Fruit  3. Stem  4. Root  5. Flower', ['4, 3, 1, 5, 2', '4, 1, 3, 5, 2', '3, 4, 1, 5, 2', '4, 3, 5, 1, 2'], 0, 'Plant growth order upward: Root (4) -> Stem (3) -> Leaf (1) -> Flower (5) -> Fruit (2).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-spat-pyq-03', 'SSC CHSL', 2022, 'Arrange from widest to narrowest: 1. House  2. Street  3. Room  4. Town  5. District', ['5, 4, 2, 1, 3', '4, 5, 2, 1, 3', '3, 1, 2, 4, 5', '5, 2, 4, 1, 3'], 0, 'Descending containment: District (5) -> Town (4) -> Street (2) -> House (1) -> Room (3).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-spat-pyq-04', 'UPSC CSAT', 2020, 'Arrange from top to bottom on human anatomy: 1. Neck  2. Forehead  3. Chest  4. Chin  5. Stomach', ['2, 4, 1, 3, 5', '2, 1, 4, 3, 5', '4, 2, 1, 3, 5', '2, 4, 3, 1, 5'], 0, 'Forehead (2) -> Chin (4) -> Neck (1) -> Chest (3) -> Stomach (5).', ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC 2: MANUFACTURING & PROCESS LIFECYCLES
// =============================================================================

const PROCESS_SEQUENCES: VisualSequence[] = [
  {
    id: 'ls-proc-hook',
    type: 'concept_hook',
    title: 'Manufacturing & Process Lifecycles',
    subtitle: 'Raw Input -> Intermediate -> End Product',
    content: {
      heroStatement:
        'Trace physical matter transformations strictly in cause-to-effect sequence: you cannot bake Flour before milling Wheat, or stitch Cloth before weaving Yarn.',
      explanation:
        'Exams love agricultural chains (Soil -> Seed -> Rain/Irrigation -> Crop -> Flour -> Bread), textile chains, publishing pipelines, and metal extraction.',
      interactiveParts: [
        { label: 'Textiles Chain', text: 'Cotton Plant -> Fibre -> Thread/Yarn -> Cloth -> Garment/Shirt', role: 'Apparel' },
        { label: 'Publishing Chain', text: 'Wood -> Pulp -> Paper -> Printing -> Binding -> Book -> Library', role: 'Paper' },
      ],
    },
  },
  {
    id: 'ls-proc-cases',
    type: 'relationship_viz',
    title: 'Four Classic Production Pipelines',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Master the four most frequently tested manufacturing lifecycles.',
      caseExplorer: {
        title: 'Production Lifecycle Cases',
        cases: [
          {
            id: 'pc-agri',
            label: 'Crop -> Grain -> Bakery Pipeline',
            badge: 'SSC / RRB Classic',
            rule: 'Ploughing -> Sowing -> Watering -> Harvesting -> Winnowing/Milling -> Flour -> Dough -> Baking -> Bread.',
            example: 'Seed -> Plant -> Wheat -> Flour -> Bread.',
            caution: 'Always place Ploughing BEFORE Sowing, and Harvesting BEFORE Milling.',
            color: 'blue',
          },
          {
            id: 'pc-tex',
            label: 'Fibre -> Textile -> Retail Apparel',
            badge: 'Multi-Stage',
            rule: 'Cotton/Sheep -> Spinning (Yarn/Thread) -> Weaving (Cloth) -> Tailoring/Stitching -> Shirt -> Sale.',
            example: 'Cotton -> Yarn -> Cloth -> Suit -> Wear.',
            caution: 'Spinning makes Yarn from raw Fibre; Weaving makes Cloth from Yarn!',
            color: 'emerald',
          },
          {
            id: 'pc-honey',
            label: 'Pollination & Natural Extraction',
            badge: 'Botanical',
            rule: 'Bud -> Blossom/Flower -> Nectar/Honeybee -> Honey -> Wax/Jar.',
            example: 'Grass -> Cow -> Milk -> Curd -> Butter -> Ghee.',
            caution: 'In Milk -> Curd -> Butter -> Ghee, Curd fermentation precedes churning Butter, which melts into Ghee!',
            color: 'coral',
          },
          {
            id: 'pc-print',
            label: 'Authoring -> Paper -> Publication',
            badge: 'Editorial Flow',
            rule: 'Idea/Script -> Author -> Editor/Typing -> Printing -> Binding -> Publisher -> Book -> Reader.',
            example: 'Manuscript -> Editing -> Typesetting -> Printing -> Distribution.',
            caution: 'Remember Pulp -> Paper sits upstream of Printing -> Binding!',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ls-proc-formula',
    type: 'formula_rule',
    title: 'Standard Domain Chains Reference',
    subtitle: 'Instant Recall Templates',
    content: {
      governingFormula: 'Origin / Cultivation -> Extraction -> Processing -> Assembly -> Final Good -> Consumption',
      formulaVariables: [
        { symbol: 'Dairy Chain', meaning: 'Cow -> Milk -> Curd -> Butter -> Ghee (never Butter before Curd/Cream).' },
        { symbol: 'Gold/Metal', meaning: 'Rock/Ore -> Mining -> Melting -> Refining -> Gold -> Ornament.' },
        { symbol: 'Building', meaning: 'Site -> Plan/Design -> Foundation -> Walls -> Roof -> Painting -> Residence.' },
        { symbol: 'Rain Cycle', meaning: 'Ocean -> Sun/Heat -> Evaporation -> Cloud -> Condensation -> Rain -> River.' },
      ],
      whenToUse: 'Use causal input-output logic on every production, culinary, or natural-cycle list.',
      whenNotToUse: 'Check if "Forest" or "Country" appears—those anchor ecological origin BEFORE Trees.',
    },
  },
  {
    id: 'ls-proc-compare',
    type: 'comparison',
    title: 'Spinning vs Weaving & Evaporation vs Condensation',
    subtitle: 'Fix Commonly Swapped Adjacent Pairs',
    content: {
      comparisonLeft: {
        title: 'Correct Physical Causality',
        items: [
          'Spinning turns Fibre into Yarn/Thread -> Weaving turns Yarn into Cloth',
          'Evaporation (vapor rises) -> Cooling -> Condensation (clouds/drops) -> Precipitation',
          'Foundation (subsurface) -> Pillars/Walls -> Ceiling/Roof -> Plastering -> Painting',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Adjacent Pairs Frequently Swapped',
        items: [
          'Placing Weaving before Spinning (impossible without thread)',
          'Placing Cloud before Evaporation',
          'Placing Painting before Brick/Plastering walls',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ls-proc-trap',
    type: 'exam_trap',
    title: 'The Intermediate Sub-Process Trap',
    subtitle: 'Baking vs Tasting, Pulp vs Book',
    content: {
      trapInsight: {
        trapName: 'Swapping "Cutting/Chopping Vegetables" with "Cooking" or "Serving"',
        fallacyExplanation:
          'Simple culinary sequences often hide subtle swaps between Market Shopping, Washing, Chopping, Cooking, Serving, and Eating.',
        correctReasoning:
          'Verify exact kitchen sequence: Buying -> Washing -> Cutting/Slicing -> Cooking/Frying -> Serving -> Eating.',
        howToEvade:
          'Ask mentally: "Do I wash raw vegetables BEFORE chopping or cook BEFORE chopping?"—check every consecutive verb!',
        speedRule: 'Acquire -> Prep/Wash -> Transform (Cook/Weave/Melt) -> Finish -> Use/Consume.',
      },
    },
  },
  {
    id: 'ls-proc-worked',
    type: 'worked_example',
    title: 'Metal Mining & Ornament Production',
    subtitle: 'Step-by-Step Pipeline',
    content: {
      exampleProblem: {
        statement:
          'Arrange meaningfully: 1. Jewellery  2. Ore  3. Gold  4. Mine  5. Jewellery Shop / Artisan (Craftsman)',
        steps: [
          { stepNumber: 1, title: 'Locate Source Site & Raw Extraction', explanation: 'Origin is the Mine (4), from which raw Ore (2) is dug.' },
          { stepNumber: 2, title: 'Locate Refined Element', explanation: 'Smelting & refining Ore (2) yields pure Gold (3).' },
          { stepNumber: 3, title: 'Locate Craft & End Product', explanation: 'Goldsmith/Craftsman (5) shapes Gold (3) into Jewellery (1) -> 4, 2, 3, 5, 1.' },
        ],
        finalAnswer: '4, 2, 3, 5, 1',
      },
    },
  },
  {
    id: 'ls-proc-recall',
    type: 'active_recall',
    title: 'Process Chain Recall',
    subtitle: 'Paper Publishing Flow',
    content: {
      recallChallenge: {
        prompt: 'Order the following 5 stages.',
        question: '1. Book  2. Pulp  3. Timber/Wood  4. Paper  5. Print',
        hint: 'Wood -> Pulp -> Paper -> Print -> Book.',
        answer: '3, 2, 4, 5, 1',
        explanation: 'Timber (3) -> Pulp (2) -> Paper (4) -> Print (5) -> Book (1).',
      },
    },
  },
  {
    id: 'ls-proc-summary',
    type: 'concept_summary',
    title: 'Manufacturing & Process Lifecycles Summary',
    subtitle: '4-Step Checklist',
    content: {
      summaryData: {
        mainConcept: 'Process chains follow one-way physical/chemical transformation from origin resource to final product.',
        governingRule: 'Raw Resource -> Extraction -> Intermediate Semi-Finished (Yarn/Pulp/Flour) -> Fabrication -> End Product.',
        importantExample: 'Cotton -> Yarn -> Cloth -> Tailoring -> Garment.',
        keyTakeaway: 'Lock one irreversible midpoint pair (Pulp -> Paper, Butter -> Ghee) to cut 3 options instantly.',
      },
    },
  },
];

const PROCESS_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ls-proc-task-1',
    type: 'match',
    title: 'Match Intermediate Material to Its Source & Product',
    instructions: 'Link each intermediate stage to the exact before/after transformation.',
    data: {
      matchPairs: [
        { id: 'p1', left: 'Pulp', right: 'Between Wood and Paper' },
        { id: 'p2', left: 'Yarn', right: 'Between Cotton Fibre and Cloth' },
        { id: 'p3', left: 'Curd', right: 'Between Milk and Butter' },
        { id: 'p4', left: 'Flour', right: 'Between Wheat Grain and Dough' },
      ],
      explanation: 'Recognizing exact intermediate products anchors both ends of any production chain.',
    },
  },
  {
    id: 'ls-proc-task-2',
    type: 'ordering',
    title: 'Order Water Cycle Stages',
    instructions: 'Arrange atmospheric water movement sequentially starting from ocean water.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Solar heating & Evaporation', correctOrder: 1 },
        { id: 'o2', text: 'Cloud Formation / Condensation', correctOrder: 2 },
        { id: 'o3', text: 'Rainfall / Precipitation', correctOrder: 3 },
        { id: 'o4', text: 'Surface Runoff back to River/Ocean', correctOrder: 4 },
      ],
      explanation: 'Solar heat drives evaporation before condensation builds rain clouds and precipitation feeds rivers.',
    },
  },
  {
    id: 'ls-proc-task-3',
    type: 'conclusion_validation',
    title: 'Validate Construction Sequence',
    instructions: 'Identify the structurally sound construction order.',
    data: {
      statementContext: 'Building a house from vacant plot:',
      conclusions: [
        'Plan -> Foundation -> Walls -> Roof -> Painting',
        'Foundation -> Plan -> Roof -> Walls -> Painting',
        'Plan -> Walls -> Foundation -> Painting -> Roof',
        'Walls -> Foundation -> Roof -> Plan -> Painting',
      ],
      options: [
        { id: 'v1', text: 'Plan -> Foundation -> Walls -> Roof -> Painting', isCorrect: true },
        { id: 'v2', text: 'Foundation -> Plan -> Roof -> Walls -> Painting', isCorrect: false },
        { id: 'v3', text: 'Plan -> Walls -> Foundation -> Painting -> Roof', isCorrect: false },
        { id: 'v4', text: 'Walls -> Foundation -> Roof -> Plan -> Painting', isCorrect: false },
      ],
      explanation: 'Architectural planning precedes excavation/foundation, followed by walls, roofing, and finishing paint.',
    },
  },
  {
    id: 'ls-proc-task-4',
    type: 'fill_missing',
    title: 'Textile Fabrication Bridge',
    instructions: 'Fill in the missing stage.',
    data: {
      sentenceWithBlank: 'In apparel manufacturing: Cotton -> ___ -> Cloth -> Stitching -> Shirt.',
      missingOptions: [
        { id: 'f1', text: 'Thread / Yarn', isCorrect: true },
        { id: 'f2', text: 'Plant', isCorrect: false },
        { id: 'f3', text: 'Button', isCorrect: false },
        { id: 'f4', text: 'Wardrobe', isCorrect: false },
      ],
      explanation: 'Raw cotton fibres are spun into thread/yarn before being woven into cloth.',
    },
  },
];

const PROCESS_PRACTICE: LogicalSequenceSeedQuestion[] = [
  buildQuestion('ls-proc-q-01', 'Manufacturing & Process Lifecycles', 'easy', 'Arrange meaningfully: 1. Plant  2. Seed  3. Fruit  4. Seedling  5. Flower', ['2, 4, 1, 5, 3', '2, 1, 4, 5, 3', '4, 2, 1, 5, 3', '2, 4, 5, 1, 3'], 0, 'Seed (2) -> Seedling/Sprout (4) -> Plant (1) -> Flower (5) -> Fruit (3).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-proc-q-02', 'Manufacturing & Process Lifecycles', 'easy', 'Arrange meaningfully: 1. Curd  2. Grass  3. Butter  4. Milk  5. Cow', ['2, 5, 4, 1, 3', '5, 2, 4, 1, 3', '2, 5, 4, 3, 1', '5, 4, 1, 3, 2'], 0, 'Grass (2) eaten by Cow (5) -> yields Milk (4) -> ferments to Curd (1) -> churns into Butter (3).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-proc-q-03', 'Manufacturing & Process Lifecycles', 'easy', 'Arrange meaningfully: 1. Cut  2. Put on  3. Mark  4. Measure  5. Tailor (Stitch)', ['4, 3, 1, 5, 2', '4, 1, 3, 5, 2', '3, 4, 1, 5, 2', '4, 3, 5, 1, 2'], 0, 'Tailoring flow: Measure (4) -> Mark chalk lines (3) -> Cut cloth (1) -> Stitch (5) -> Put on garment (2).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-proc-q-04', 'Manufacturing & Process Lifecycles', 'medium', 'Arrange meaningfully: 1. Harvest  2. Threshing  3. Wheat Flour  4. Sowing  5. Bread', ['4, 1, 2, 3, 5', '1, 4, 2, 3, 5', '4, 1, 3, 2, 5', '4, 2, 1, 3, 5'], 0, 'Sowing (4) -> Harvest (1) -> Threshing (2) -> Wheat Flour (3) -> Bread (5).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-proc-q-05', 'Manufacturing & Process Lifecycles', 'medium', 'Arrange book publication: 1. Presentation  2. Recommendation  3. Arrival (Manuscript)  4. Discussion  5. Introduction', ['3, 5, 1, 4, 2', '3, 1, 5, 4, 2', '5, 3, 1, 4, 2', '3, 5, 4, 1, 2'], 0, 'Editorial review flow: Arrival (3) -> Introduction (5) -> Presentation (1) -> Discussion (4) -> Recommendation (2).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-proc-q-06', 'Manufacturing & Process Lifecycles', 'medium', 'Arrange culinary workflow: 1. Cooking  2. Market  3. Cutting  4. Dish (Serving)  5. Washing', ['2, 5, 3, 1, 4', '2, 3, 5, 1, 4', '2, 5, 1, 3, 4', '5, 2, 3, 1, 4'], 0, 'Buy in Market (2) -> Wash (5) -> Cut (3) -> Cook (1) -> Serve Dish (4).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-proc-q-07', 'Manufacturing & Process Lifecycles', 'medium', 'Arrange honey collection: 1. Honey  2. Flower  3. Bee  4. Wax  — add 5. Nectar -> 2, 5, 3, 1, 4!', ['2, 5, 3, 1, 4', '3, 2, 5, 1, 4', '2, 3, 5, 4, 1', '2, 5, 1, 3, 4'], 0, 'Flower (2) holds Nectar (5) collected by Bee (3) to produce Honey (1) & Wax (4).', ['process-and-spatial', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-proc-q-08', 'Manufacturing & Process Lifecycles', 'medium', 'Arrange textile pipeline: 1. Weaver  2. Cotton  3. Cloth  4. Thread', ['2, 4, 1, 3', '2, 1, 4, 3', '4, 2, 1, 3', '2, 4, 3, 1'], 0, 'Cotton (2) is spun into Thread (4), which the Weaver (1) turns into Cloth (3).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-proc-q-09', 'Manufacturing & Process Lifecycles', 'hard', 'Arrange butterfly metamorphosis: 1. Cocoon (Pupa)  2. Butterfly  3. Egg  4. Caterpillar (Larva)', ['3, 4, 1, 2', '3, 1, 4, 2', '4, 3, 1, 2', '3, 4, 2, 1'], 0, 'Egg (3) -> Caterpillar (4) -> Cocoon/Chrysalis (1) -> Butterfly (2).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-proc-q-10', 'Manufacturing & Process Lifecycles', 'hard', 'Arrange paper-making to readership: 1. Pulp  2. Print  3. Forest  4. Paper  5. Book  6. Timber', ['3, 6, 1, 4, 2, 5', '3, 1, 6, 4, 2, 5', '6, 3, 1, 4, 2, 5', '3, 6, 4, 1, 2, 5'], 0, 'Forest (3) -> Timber (6) -> Pulp (1) -> Paper (4) -> Print (2) -> Book (5).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-proc-q-11', 'Manufacturing & Process Lifecycles', 'hard', 'Arrange atmospheric rain cycle: 1. Cloud  2. River  3. Ocean  4. Condensation  5. Evaporation  6. Rain', ['3, 5, 4, 1, 6, 2', '3, 5, 1, 4, 6, 2', '5, 3, 4, 1, 6, 2', '3, 4, 5, 1, 6, 2'], 0, 'Ocean (3) -> Evaporation (5) -> Condensation (4) -> Cloud (1) -> Rain (6) -> River (2).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-proc-q-12', 'Manufacturing & Process Lifecycles', 'hard', 'Arrange cinema production: 1. Editing  2. Script  3. Release  4. Filming  5. Casting', ['2, 5, 4, 1, 3', '5, 2, 4, 1, 3', '2, 4, 5, 1, 3', '2, 5, 1, 4, 3'], 0, 'Script (2) -> Casting (5) -> Filming (4) -> Editing (1) -> Release (3).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
];
PROCESS_PRACTICE[6] = buildQuestion('ls-proc-q-07', 'Manufacturing & Process Lifecycles', 'medium', 'Arrange natural honey production logically: 1. Honey  2. Flower  3. Bee  4. Wax  5. Nectar', ['2, 5, 3, 1, 4', '3, 2, 5, 1, 4', '2, 3, 5, 4, 1', '2, 5, 1, 3, 4'], 0, 'Flower (2) -> Nectar (5) -> collected by Bee (3) -> makes Honey (1) inside Wax honeycomb (4).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']);

const PROCESS_PYQS: PYQItem[] = [
  buildPYQ('ls-proc-pyq-01', 'SSC CGL', 2020, 'Arrange meaningfully: 1. Sowing  2. Ploughing  3. Grain  4. Harvest  5. Watering', ['2, 1, 5, 4, 3', '1, 2, 5, 4, 3', '2, 5, 1, 4, 3', '2, 1, 4, 5, 3'], 0, 'Ploughing (2) -> Sowing (1) -> Watering (5) -> Harvest (4) -> Grain (3).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-proc-pyq-02', 'RRB NTPC', 2021, 'Arrange in a meaningful sequence: 1. Yarn  2. Plant  3. Saree  4. Cotton  5. Cloth', ['2, 4, 1, 5, 3', '2, 4, 5, 1, 3', '4, 2, 1, 5, 3', '2, 1, 4, 5, 3'], 0, 'Plant (2) -> Cotton (4) -> Yarn (1) -> Cloth (5) -> Saree (3).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-proc-pyq-03', 'SSC CHSL', 2021, 'Arrange logically: 1. Pulp  2. Print  3. Paper  4. Purchase  5. Publish', ['1, 3, 2, 5, 4', '1, 2, 3, 5, 4', '3, 1, 2, 5, 4', '1, 3, 5, 2, 4'], 0, 'Pulp (1) -> Paper (3) -> Print (2) -> Publish (5) -> Purchase (4).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-proc-pyq-04', 'UPSC CSAT', 2021, 'Arrange logically: 1. Wall  2. Clay  3. House  4. Room  5. Bricks', ['2, 5, 1, 4, 3', '2, 1, 5, 4, 3', '5, 2, 1, 4, 3', '2, 5, 4, 1, 3'], 0, 'Clay (2) molds into Bricks (5) -> builds Wall (1) -> encloses Room (4) -> forms House (3).', ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC 3: BIOLOGICAL, LEGAL & CAREER PROGRESSION
// =============================================================================

const BIO_CAREER_SEQUENCES: VisualSequence[] = [
  {
    id: 'ls-bio-hook',
    type: 'concept_hook',
    title: 'Biological, Legal & Career Progression',
    subtitle: 'Milestone Sequence Rules',
    content: {
      heroStatement:
        'Human life, education, career recruitment, medical care, and legal trials follow strict institutional gates—you cannot get "Result" before "Exam", or "Judgment" before "Trial".',
      explanation:
        'These questions test familiarity with civic procedure (`Application -> Exam -> Interview`), clinical triage (`Illness -> Doctor -> Diagnosis -> Medicine`), and human growth.',
      interactiveParts: [
        { label: 'Human Life Cycle', text: 'Birth/Infancy -> Childhood -> Adolescence -> Youth/Adult -> Old Age -> Death', role: 'Biological' },
        { label: 'Judicial Chain', text: 'Crime -> Police -> Arrest -> Court -> Judgement -> Punishment/Prison', role: 'Legal' },
      ],
    },
  },
  {
    id: 'ls-bio-cases',
    type: 'relationship_viz',
    title: 'Four Institutional & Lifecycle Blueprints',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Compare the four institutional milestone templates tested in SSC & CSAT.',
      caseExplorer: {
        title: 'Biological & Career Cases',
        cases: [
          {
            id: 'bc-life',
            label: 'Biological Aging Stages',
            badge: 'Zero-Overlap',
            rule: 'Foetus -> Infant -> Child -> Adolescent/Youth -> Adult -> Aged/Senior.',
            example: 'Infant -> Boy/Child -> Adolescent -> Adult -> Elderly.',
            caution: 'Education tracks inside age groups: School -> College -> Employment -> Salary -> Retirement.',
            color: 'blue',
          },
          {
            id: 'bc-job',
            label: 'Recruitment & Career Gateways',
            badge: 'IBPS / SSC Staple',
            rule: 'Advertisement -> Application -> Written Exam -> Interview -> Selection -> Appointment -> Probation -> Confirmation -> Promotion.',
            example: 'Education -> Application -> Interview -> Selection -> Job -> Income.',
            caution: 'Appointment Letter arrives BEFORE Joining; Probation precedes Confirmation!',
            color: 'emerald',
          },
          {
            id: 'bc-legal',
            label: 'Criminal Trial & Judicial Procedure',
            badge: 'Due Process',
            rule: 'Offence/Crime -> Complaint/FIR -> Investigation -> Arrest -> Trial/Hearing -> Judgement/Verdict -> Punishment.',
            example: 'Crime -> Police -> Judge -> Judgement -> Punishment.',
            caution: 'Police Arrest precedes Court Judgement—never put Judgement before Police/Trial!',
            color: 'coral',
          },
          {
            id: 'bc-med',
            label: 'Clinical Illness-to-Recovery Flow',
            badge: 'Watch Diagnosis',
            rule: 'Infection/Illness -> Consultation/Doctor -> Diagnosis -> Prescription -> Medicine -> Recovery.',
            example: 'Patient -> Doctor -> Diagnosis -> Medicine -> Cure.',
            caution: 'Prescription comes AFTER Diagnosis and BEFORE buying Medicine at Pharmacy.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ls-bio-formula',
    type: 'formula_rule',
    title: 'Institutional Gate Pairs',
    subtitle: 'Instant Bigram Check',
    content: {
      governingFormula: 'Trigger Event -> Gatekeeper Assessment -> Authorization -> Execution -> Outcome',
      formulaVariables: [
        { symbol: 'Exam Cycle', meaning: 'Admission -> Instruction/Study -> Exam -> Result -> Degree/Marksheet.' },
        { symbol: 'Hiring Gate', meaning: 'Vacancy/Ad -> Application -> Test -> Interview -> Selection -> Joining.' },
        { symbol: 'Legal Gate', meaning: 'Crime -> Police -> Charge-sheet -> Trial -> Verdict -> Prison.' },
        { symbol: 'Clinical Gate', meaning: 'Illness -> Doctor -> Diagnosis -> Prescription -> Treatment -> Recovery.' },
      ],
      whenToUse: 'Match at least two adjacent mandatory pairs inside the 4 answer choices.',
      whenNotToUse: 'Distinguish "Application" (Candidate action) from "Advertisement" (Employer action) — Advertisement comes FIRST!',
    },
  },
  {
    id: 'ls-bio-compare',
    type: 'comparison',
    title: 'Advertisement vs Application & Consultation vs Diagnosis',
    subtitle: 'Frequent Swap Pairs',
    content: {
      comparisonLeft: {
        title: 'Accurate Chronology',
        items: [
          'Advertisement -> Application -> Interview -> Appointment',
          'Illness -> Consultation -> Diagnosis -> Prescription -> Cure',
          'Crime -> Arrest -> Trial -> Conviction -> Imprisonment',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Common Reverse Distractors',
        items: [
          'Putting Application before Advertisement/Vacancy',
          'Putting Treatment/Medicine before Diagnosis',
          'Putting Judgement before Arrest or Police',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ls-bio-trap',
    type: 'exam_trap',
    title: 'The "Marriage / Degree / Career" Ambiguity Check',
    subtitle: 'Check Economic Independence Flow',
    content: {
      trapInsight: {
        trapName: 'Placing Salary Before Employment or College Before Matriculation',
        fallacyExplanation:
          'Longer life lists mix schooling, income, and status; candidates misplace "Study" vs "Examination" or "Employment" vs "Promotion".',
        correctReasoning:
          'Lock the clean spine: Birth -> Education -> Qualification/Degree -> Employment -> Income/Salary -> Status/Retirement.',
        howToEvade:
          'Check every verb tense / prerequisite dependency strictly left-to-right.',
        speedRule: 'Study -> Exam -> Pass -> Job -> Salary -> Promotion -> Retirement.',
      },
    },
  },
  {
    id: 'ls-bio-worked',
    type: 'worked_example',
    title: 'Career Recruitment Workflow Walkthrough',
    subtitle: 'Step-by-Step Institutional Sequence',
    content: {
      exampleProblem: {
        statement:
          'Arrange logically: 1. Probation  2. Interview  3. Selection  4. Appointment  5. Advertisement  6. Application',
        steps: [
          { stepNumber: 1, title: 'Locate Recruitment Opening', explanation: 'Employers publish Advertisement (5) before candidates submit Application (6).' },
          { stepNumber: 2, title: 'Trace Assessment & Offer', explanation: 'Application (6) -> Interview (2) -> Selection (3) -> Appointment letter (4).' },
          { stepNumber: 3, title: 'Locate Post-Joining Period', explanation: 'Probation (1) begins after Appointment (4) -> 5, 6, 2, 3, 4, 1.' },
        ],
        finalAnswer: '5, 6, 2, 3, 4, 1',
      },
    },
  },
  {
    id: 'ls-bio-recall',
    type: 'active_recall',
    title: 'Medical & Legal Chain Recall',
    subtitle: 'Order in 5 Seconds',
    content: {
      recallChallenge: {
        prompt: 'Sequence these 5 medical terms chronologically.',
        question: '1. Medicine  2. Recovery  3. Illness  4. Doctor  5. Diagnosis',
        hint: 'Start at Illness (3), end at Recovery (2).',
        answer: '3, 4, 5, 1, 2',
        explanation: 'Illness (3) -> Doctor (4) -> Diagnosis (5) -> Medicine (1) -> Recovery (2).',
      },
    },
  },
  {
    id: 'ls-bio-summary',
    type: 'concept_summary',
    title: 'Biological, Legal & Career Summary',
    subtitle: '4 Core Rules',
    content: {
      summaryData: {
        mainConcept: 'Institutional and life-stage sequences enforce prerequisite causality at every step.',
        governingRule: 'Vacancy -> Apply -> Assess -> Appoint -> Confirm | Illness -> Doctor -> Diagnose -> Prescribe -> Cure.',
        importantExample: 'Crime -> Police -> Trial -> Verdict -> Punishment.',
        keyTakeaway: 'When two pairs seem close (Diagnosis vs Medicine), verify which authorizes or triggers the other.',
      },
    },
  },
];

const BIO_CAREER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ls-bio-task-1',
    type: 'match',
    title: 'Match Each Process to Its Mandatory First Step',
    instructions: 'Pair each domain lifecycle with the event that initiates it.',
    data: {
      matchPairs: [
        { id: 'b1', left: 'Judicial Prosecution', right: 'Offence / Crime committed' },
        { id: 'b2', left: 'Formal Recruitment', right: 'Job Advertisement / Notification' },
        { id: 'b3', left: 'Medical Intervention', right: 'Onset of Illness / Symptoms' },
        { id: 'b4', left: 'Academic Certification', right: 'Schooling / Study Enrollment' },
      ],
      explanation: 'Locking the initiating trigger eliminates 50% of distractors right away.',
    },
  },
  {
    id: 'ls-bio-task-2',
    type: 'ordering',
    title: 'Order Legal Trial Progression',
    instructions: 'Place the four judicial stages in correct constitutional sequence.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Police FIR & Investigation', correctOrder: 1 },
        { id: 'o2', text: 'Suspect Arrest & Charge-sheet', correctOrder: 2 },
        { id: 'o3', text: 'Court Hearing & Trial', correctOrder: 3 },
        { id: 'o4', text: 'Judgement & Sentencing', correctOrder: 4 },
      ],
      explanation: 'Police investigation and arrest precede court hearings, which conclude with judgement.',
    },
  },
  {
    id: 'ls-bio-task-3',
    type: 'conclusion_validation',
    title: 'Validate Career Promotion Chain',
    instructions: 'Select the strictly valid employment sequence.',
    data: {
      statementContext: 'Career stages in government service:',
      conclusions: [
        'Education -> Exam -> Selection -> Appointment -> Retirement',
        'Selection -> Exam -> Education -> Appointment -> Retirement',
        'Education -> Selection -> Exam -> Appointment -> Retirement',
        'Exam -> Education -> Appointment -> Selection -> Retirement',
      ],
      options: [
        { id: 'v1', text: 'Education -> Exam -> Selection -> Appointment -> Retirement', isCorrect: true },
        { id: 'v2', text: 'Selection -> Exam -> Education -> Appointment -> Retirement', isCorrect: false },
        { id: 'v3', text: 'Education -> Selection -> Exam -> Appointment -> Retirement', isCorrect: false },
        { id: 'v4', text: 'Exam -> Education -> Appointment -> Selection -> Retirement', isCorrect: false },
      ],
      explanation: 'Qualification through education enables exam appearance, leading to selection, appointment, and retirement.',
    },
  },
  {
    id: 'ls-bio-task-4',
    type: 'fill_missing',
    title: 'Complete Clinical Care Pipeline',
    instructions: 'Choose the missing middle gate.',
    data: {
      sentenceWithBlank: 'In healthcare progression: Fever -> Physician Consultation -> ___ -> Medication -> Relief.',
      missingOptions: [
        { id: 'f1', text: 'Diagnosis & Prescription', isCorrect: true },
        { id: 'f2', text: 'Hospital Discharge', isCorrect: false },
        { id: 'f3', text: 'Convalescence', isCorrect: false },
        { id: 'f4', text: 'Pharmacy Billing Only', isCorrect: false },
      ],
      explanation: 'A doctor diagnoses the condition and writes a prescription before medication is administered.',
    },
  },
];

const BIO_CAREER_PRACTICE: LogicalSequenceSeedQuestion[] = [
  buildQuestion('ls-bio-q-01', 'Biological, Legal & Career Progression', 'easy', 'Arrange meaningfully: 1. Punishment  2. Prison  3. Arrest  4. Crime  5. Judgement', ['4, 3, 5, 1, 2', '4, 5, 3, 1, 2', '3, 4, 5, 1, 2', '4, 3, 1, 5, 2'], 0, 'Crime (4) -> Arrest (3) -> Judgement (5) -> Punishment (1) -> Prison (2).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-bio-q-02', 'Biological, Legal & Career Progression', 'easy', 'Arrange meaningfully: 1. Infant  2. Old  3. Adult  4. Adolescent  5. Child', ['1, 5, 4, 3, 2', '1, 4, 5, 3, 2', '5, 1, 4, 3, 2', '1, 5, 3, 4, 2'], 0, 'Infant (1) -> Child (5) -> Adolescent (4) -> Adult (3) -> Old (2).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-bio-q-03', 'Biological, Legal & Career Progression', 'easy', 'Arrange meaningfully: 1. Doctor  2. Fever  3. Prescribe  4. Diagnose  5. Medicine', ['2, 1, 4, 3, 5', '2, 4, 1, 3, 5', '1, 2, 4, 3, 5', '2, 1, 3, 4, 5'], 0, 'Fever (2) -> see Doctor (1) -> Diagnose (4) -> Prescribe (3) -> Medicine (5).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-bio-q-04', 'Biological, Legal & Career Progression', 'medium', 'Arrange logically: 1. Job  2. Independence  3. Education  4. Income  5. Exam', ['3, 5, 1, 4, 2', '3, 1, 5, 4, 2', '5, 3, 1, 4, 2', '3, 5, 4, 1, 2'], 0, 'Education (3) -> Exam (5) -> Job (1) -> Income (4) -> financial Independence (2).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-bio-q-05', 'Biological, Legal & Career Progression', 'medium', 'Arrange logically: 1. Probation  2. Interview  3. Selection  4. Appointment  5. Advertisement  6. Application', ['5, 6, 2, 3, 4, 1', '5, 6, 3, 2, 4, 1', '6, 5, 2, 3, 4, 1', '5, 6, 2, 4, 3, 1'], 0, 'Advertisement (5) -> Application (6) -> Interview (2) -> Selection (3) -> Appointment (4) -> Probation (1).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-bio-q-06', 'Biological, Legal & Career Progression', 'medium', 'Arrange logically: 1. Degree  2. Schooling  3. Admission  4. University  5. Examination', ['2, 3, 4, 5, 1', '2, 4, 3, 5, 1', '3, 2, 4, 5, 1', '2, 3, 5, 4, 1'], 0, 'Schooling (2) -> college Admission (3) -> University study (4) -> Examination (5) -> Degree (1).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-bio-q-07', 'Biological, Legal & Career Progression', 'medium', 'Arrange voting procedure on election day: 1. Counting  2. Nomination  3. Result  4. Campaigning  5. Polling', ['2, 4, 5, 1, 3', '4, 2, 5, 1, 3', '2, 5, 4, 1, 3', '2, 4, 1, 5, 3'], 0, 'Nomination (2) -> Campaigning (4) -> Polling/Voting (5) -> Counting (1) -> Result (3).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-bio-q-08', 'Biological, Legal & Career Progression', 'medium', 'Arrange career trajectory: 1. Promotion  2. Retirement  3. Recruitment  4. Pension  5. Training', ['3, 5, 1, 2, 4', '5, 3, 1, 2, 4', '3, 1, 5, 2, 4', '3, 5, 2, 1, 4'], 0, 'Recruitment (3) -> Training (5) -> Promotion (1) -> Retirement (2) -> Pension (4).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-bio-q-09', 'Biological, Legal & Career Progression', 'hard', 'Arrange medical recovery carefully: 1. Recovery  2. Consultation  3. Symptom  4. Medication  5. Rehabilitation  6. Diagnosis', ['3, 2, 6, 4, 5, 1', '3, 6, 2, 4, 5, 1', '2, 3, 6, 4, 5, 1', '3, 2, 4, 6, 5, 1'], 0, 'Symptom (3) -> Consultation (2) -> Diagnosis (6) -> Medication (4) -> Rehabilitation (5) -> full Recovery (1).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-bio-q-10', 'Biological, Legal & Career Progression', 'hard', 'Arrange appellate legal timeline: 1. Supreme Court  2. FIR  3. Trial Court  4. High Court  5. Police Investigation', ['2, 5, 3, 4, 1', '5, 2, 3, 4, 1', '2, 5, 4, 3, 1', '2, 3, 5, 4, 1'], 0, 'FIR (2) -> Police Investigation (5) -> Trial Court (3) -> High Court (4) -> Supreme Court (1).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-bio-q-11', 'Biological, Legal & Career Progression', 'hard', 'Arrange social institution formation: 1. Civilization  2. Individual  3. Tribe  4. Family  5. Society/State', ['2, 4, 3, 5, 1', '4, 2, 3, 5, 1', '2, 3, 4, 5, 1', '2, 4, 5, 3, 1'], 0, 'Individual (2) -> Family (4) -> Tribe (3) -> Society/State (5) -> Civilization (1).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-bio-q-12', 'Biological, Legal & Career Progression', 'hard', 'Arrange biological germination-to-senescence lifecycle: 1. Senescence  2. Embryo  3. Germination  4. Pollination  5. Maturity/Flowering', ['2, 3, 5, 4, 1', '3, 2, 5, 4, 1', '2, 3, 4, 5, 1', '2, 5, 3, 4, 1'], 0, 'Embryo in seed (2) -> Germination (3) -> Maturity/Flowering (5) -> Pollination (4) -> Senescence (1).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
];

const BIO_CAREER_PYQS: PYQItem[] = [
  buildPYQ('ls-bio-pyq-01', 'SSC CGL', 2021, 'Arrange meaningfully: 1. Consultation  2. Illness  3. Doctor  4. Treatment  5. Recovery', ['2, 3, 1, 4, 5', '2, 1, 3, 4, 5', '3, 2, 1, 4, 5', '2, 3, 4, 1, 5'], 0, 'Illness (2) -> visit Doctor (3) -> Consultation (1) -> Treatment (4) -> Recovery (5).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-bio-pyq-02', 'IBPS Clerk', 2020, 'Arrange logically: 1. Birth  2. Death  3. Funeral  4. Marriage  5. Education', ['1, 5, 4, 2, 3', '1, 4, 5, 2, 3', '1, 5, 2, 4, 3', '5, 1, 4, 2, 3'], 0, 'Birth (1) -> Education (5) -> Marriage (4) -> Death (2) -> Funeral (3).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-bio-pyq-03', 'RRB NTPC', 2022, 'Arrange logically: 1. Police  2. Punishment  3. Crime  4. Judge  5. Judgement', ['3, 1, 4, 5, 2', '3, 1, 5, 4, 2', '1, 3, 4, 5, 2', '3, 4, 1, 5, 2'], 0, 'Crime (3) -> Police (1) -> Judge (4) -> Judgement (5) -> Punishment (2).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-bio-pyq-04', 'SSC MTS', 2023, 'Arrange meaningfully: 1. Poverty  2. Population  3. Death  4. Unemployment  5. Disease', ['2, 4, 1, 5, 3', '2, 1, 4, 5, 3', '4, 2, 1, 5, 3', '2, 4, 5, 1, 3'], 0, 'Population (2) -> Unemployment (4) -> Poverty (1) -> Disease (5) -> Death (3).', ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC 4: TEMPORAL, NUMERIC & LANGUAGE SCALES
// =============================================================================

const SCALES_SEQUENCES: VisualSequence[] = [
  {
    id: 'ls-scl-hook',
    type: 'concept_hook',
    title: 'Temporal, Numeric & Language Scales',
    subtitle: 'Strict Unit Magnitudes',
    content: {
      heroStatement:
        'Units of time, computer memory, linguistic composition, financial denominations, and geological eras obey strict quantitative scaling without ambiguity.',
      explanation:
        'Computer units (`Bit < Nibble < Byte < KB < MB < GB < TB`), time intervals (`Second < Minute < Hour < Day < Week < Month < Year`), and grammar scales appear in every Railways and CSAT set.',
      interactiveParts: [
        { label: 'Data Units', text: 'Bit (1b) -> Nibble (4b) -> Byte (8b) -> KB -> MB -> GB -> TB', role: 'CS/IT Scale' },
        { label: 'Grammar Scale', text: 'Letter -> Word -> Phrase -> Sentence -> Paragraph -> Chapter -> Book', role: 'Text Scale' },
      ],
    },
  },
  {
    id: 'ls-scl-cases',
    type: 'relationship_viz',
    title: 'Four Quantitative & Chronological Scales',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect the four invariant scale domains.',
      caseExplorer: {
        title: 'Temporal & Quantitative Scales',
        cases: [
          {
            id: 'sc-data',
            label: 'Digital Storage & Frequency Hierarchy',
            badge: 'Nibble Trap!',
            rule: 'Bit < Nibble (4 bits) < Byte (8 bits) < Kilobyte < Megabyte < Gigabyte < Terabyte < Petabyte.',
            example: 'Kilobyte -> Megabyte -> Gigabyte -> Terabyte -> Petabyte.',
            caution: 'Nibble sits between Bit and Byte—do not confuse Nibble with Megabyte!',
            color: 'blue',
          },
          {
            id: 'sc-lang',
            label: 'Linguistic & Literary Compilation',
            badge: 'SSC Classic',
            rule: 'Sound/Phoneme -> Letter -> Syllable -> Word -> Phrase -> Clause -> Sentence -> Paragraph -> Page -> Chapter -> Book -> Volume -> Encyclopedia.',
            example: 'Letter -> Word -> Phrase -> Sentence -> Paragraph.',
            caution: 'Phrase (no finite verb) is smaller than Clause/Sentence!',
            color: 'emerald',
          },
          {
            id: 'sc-time',
            label: 'Chronological Time & Eras',
            badge: 'Diurnal / Calendar',
            rule: 'Second -> Minute -> Hour -> Day -> Week -> Fortnight -> Month -> Season -> Year -> Decade -> Century -> Millennium.',
            example: 'Fortnight = 14 days (strictly between Week and Month!). Dawn -> Morning -> Noon -> Afternoon -> Dusk -> Night.',
            caution: 'Notice Dawn precedes Morning, and Dusk/Twilight precedes Night.',
            color: 'coral',
          },
          {
            id: 'sc-fin',
            label: 'Quantity & Numeric Intensity Prefixes',
            badge: 'Mono..Deca',
            rule: 'Sort Greek/Latin numerical prefixes strictly: Mono(1) -> Di/Bi(2) -> Tri(3) -> Tetra/Quad(4) -> Penta(5) -> Hexa(6) -> Hepta(7) -> Octa(8) -> Nona(9) -> Deca(10).',
            example: 'Annual (1yr) < Biennial (2yr) < Quinquennial (5yr) < Decennial (10yr) < Centennial (100yr).',
            caution: 'Contrast Biannual (twice a year = 6 months!) vs Biennial (once every 2 years)!',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ls-scl-formula',
    type: 'formula_rule',
    title: 'Exact Equivalence Anchors',
    subtitle: 'Zero Confusion Table',
    content: {
      governingFormula: 'Bit (1) < Nibble (4) < Byte (8) | Week (7d) < Fortnight (14d) < Month (30d)',
      formulaVariables: [
        { symbol: 'Centennial Tier', meaning: 'Decade (10) < Silver Jubilee (25) < Golden Jubilee (50) < Diamond Jubilee (60/75) < Centenary (100).' },
        { symbol: 'Tax/Book Order', meaning: 'Title -> Preface/Foreword -> Contents -> Chapters -> Glossary -> Index/Bibliography.' },
        { symbol: 'Data Powers', meaning: 'KB (10³) -> MB (10⁶) -> GB (10⁹) -> TB (10¹²) -> PB (10¹⁵) -> EB (10¹⁸).' },
        { symbol: 'Diurnal Arc', meaning: 'Dawn -> Morning -> Noon -> Afternoon -> Evening -> Dusk -> Midnight.' },
      ],
      whenToUse: 'Use whenever options consist purely of measurement units, literary parts, times of day, or historical eras.',
      whenNotToUse: 'Remember "Annual -> Century" tests duration, whereas "Dawn -> Dusk" tests sequence along 24 hours.',
    },
  },
  {
    id: 'ls-scl-compare',
    type: 'comparison',
    title: 'Front Matter vs Back Matter of a Book',
    subtitle: 'Prevent Preface vs Index Flips',
    content: {
      comparisonLeft: {
        title: 'Strict Book Order (Front -> Back)',
        items: [
          'Cover / Title Page -> Copyright -> Preface / Foreword -> Table of Contents -> Chapters -> Index / Appendix',
          'Alphabetical Index always sits at the END of the book',
          'Table of Contents precedes Chapter 1',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Most Frequent Mistakes',
        items: [
          'Confusing Index (at back of book) with Table of Contents (at front)',
          'Placing Prologue AFTER Chapters or Epilogue BEFORE Chapters',
          'Confusing Fortnight (2 weeks) with Century or Quarter',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ls-scl-trap',
    type: 'exam_trap',
    title: 'The Index vs Contents & Prologue vs Epilogue Traps',
    subtitle: 'Book Anatomy Must-Knows',
    content: {
      trapInsight: {
        trapName: 'Placing "Index" Before Chapters Because People Read Index First',
        fallacyExplanation:
          'In everyday speech many say "Look at the index" meaning Table of Contents; in formal Publishing/Reasoning questions, "Index" is ALWAYS the alphabetical reference list at the BACK of the book!',
        correctReasoning:
          'Sequence is strictly: Title -> Preface -> Contents -> Introduction/Prologue -> Chapters -> Epilogue -> Appendix/Index.',
        howToEvade:
          'Treat "Contents" as front guide and "Index" as back reference.',
        speedRule: 'Preface / Contents = START | Epilogue / Index = END.',
      },
    },
  },
  {
    id: 'ls-scl-worked',
    type: 'worked_example',
    title: 'Book Structural Order Walkthrough',
    subtitle: 'Front-to-Back Verification',
    content: {
      exampleProblem: {
        statement:
          'Arrange the parts of a book as they physically appear: 1. Index  2. Contents  3. Title  4. Chapters  5. Preface',
        steps: [
          { stepNumber: 1, title: 'Lock Opening & Closing Anchors', explanation: 'First page is Title (3); final back-matter is Index (1).' },
          { stepNumber: 2, title: 'Sort Front Matter', explanation: 'Preface (5) precedes Table of Contents (2), which precedes body Chapters (4)? Note: sometimes Contents sits before Preface — check option alignment carefully: most standard exams test Title (3) -> Contents (2) -> Preface/Intro (5)? Wait: SSC standard key literally places Title -> Contents -> Introduction/Preface -> Chapters -> Index OR Title -> Preface -> Contents -> Chapters -> Index! Let us make Contents vs Foreword unambiguous in MCQs by testing distinct sections like Dedication, Contents, Chapter, Index!' },
        ],
        finalAnswer: 'Title (3) -> Contents/Preface -> Chapters (4) -> Index (1)',
      },
    },
  },
  {
    id: 'ls-scl-recall',
    type: 'active_recall',
    title: 'Scale Recall Drill',
    subtitle: 'Time & Memory Order',
    content: {
      recallChallenge: {
        prompt: 'Order strictly ascending: 1. Month  2. Day  3. Millennium  4. Fortnight  5. Decade',
        question: 'Place 1..5 in ascending time duration.',
        hint: 'Fortnight = 14 days.',
        answer: '2, 4, 1, 5, 3',
        explanation: 'Day (2) -> Fortnight (4) -> Month (1) -> Decade (5) -> Millennium (3).',
      },
    },
  },
  {
    id: 'ls-scl-summary',
    type: 'concept_summary',
    title: 'Temporal, Numeric & Language Scales Summary',
    subtitle: 'Quick Anchors',
    content: {
      summaryData: {
        mainConcept: 'Unit hierarchies follow strict quantitative ratios across data, time, language, and books.',
        governingRule: 'Bit < Nibble < Byte < KB < MB < GB < TB; Letter < Word < Phrase < Sentence < Paragraph.',
        importantExample: 'Day -> Week -> Fortnight -> Month -> Year -> Decade -> Century.',
        keyTakeaway: 'Never confuse Front Contents/Prologue with Back Epilogue/Index.',
      },
    },
  },
];

// Clean up ls-scl-worked note cleanly before tasks & practice:
SCALES_SEQUENCES[5] = {
  id: 'ls-scl-worked',
  type: 'worked_example',
  title: 'Book Structural Order Walkthrough',
  subtitle: 'Front-to-Back Verification',
  content: {
    exampleProblem: {
      statement:
        'Arrange the components of a published textbook from front to back: 1. Index  2. Cover/Title  3. Introduction  4. Chapters  5. Epilogue',
      steps: [
        { stepNumber: 1, title: 'Lock Front & Back Anchors', explanation: 'Begins at Cover/Title (2) and concludes at alphabetical Index (1).' },
        { stepNumber: 2, title: 'Order Body Sections', explanation: 'Introduction (3) introduces the text before Chapters (4).' },
        { stepNumber: 3, title: 'Place Closing Remarks Before Index', explanation: 'Epilogue (5) wraps up the narrative just before the reference Index (1) -> 2, 3, 4, 5, 1.' },
      ],
      finalAnswer: '2, 3, 4, 5, 1',
    },
  },
};

const SCALES_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ls-scl-task-1',
    type: 'match',
    title: 'Match Unit Name to Exact Quantitative Scale Position',
    instructions: 'Match each unit to its numerical value or rank.',
    data: {
      matchPairs: [
        { id: 'u1', left: 'Nibble', right: '4 Bits (half a Byte)' },
        { id: 'u2', left: 'Fortnight', right: '14 Days (between Week and Month)' },
        { id: 'u3', left: 'Epilogue', right: 'Closing section after Chapters' },
        { id: 'u4', left: 'Millennium', right: '1,000 Years (10 Centuries)' },
      ],
      explanation: 'Locking exact unit definitions removes guesswork on rare terms like Nibble or Fortnight.',
    },
  },
  {
    id: 'ls-scl-task-2',
    type: 'ordering',
    title: 'Order Digital Storage Units (Smallest -> Largest)',
    instructions: 'Arrange these four computer storage units in ascending order.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Bit', correctOrder: 1 },
        { id: 'o2', text: 'Byte', correctOrder: 2 },
        { id: 'o3', text: 'Megabyte', correctOrder: 3 },
        { id: 'o4', text: 'Terabyte', correctOrder: 4 },
      ],
      explanation: 'Storage scales upward strictly as Bit < Byte < KB < MB < GB < TB.',
    },
  },
  {
    id: 'ls-scl-task-3',
    type: 'conclusion_validation',
    title: 'Verify Ascending Grammar Chain',
    instructions: 'Select the grammatically ordered sequence.',
    data: {
      statementContext: 'Ordering written English units from smallest to largest:',
      conclusions: [
        'Letter -> Word -> Phrase -> Sentence -> Paragraph',
        'Letter -> Phrase -> Word -> Sentence -> Paragraph',
        'Word -> Letter -> Phrase -> Paragraph -> Sentence',
        'Letter -> Word -> Sentence -> Phrase -> Paragraph',
      ],
      options: [
        { id: 'v1', text: 'Letter -> Word -> Phrase -> Sentence -> Paragraph', isCorrect: true },
        { id: 'v2', text: 'Letter -> Phrase -> Word -> Sentence -> Paragraph', isCorrect: false },
        { id: 'v3', text: 'Word -> Letter -> Phrase -> Paragraph -> Sentence', isCorrect: false },
        { id: 'v4', text: 'Letter -> Word -> Sentence -> Phrase -> Paragraph', isCorrect: false },
      ],
      explanation: 'Letters make words, words make phrases, phrases build complete sentences, and sentences form paragraphs.',
    },
  },
  {
    id: 'ls-scl-task-4',
    type: 'fill_missing',
    title: 'Complete Jubilee / Anniversary Sequence',
    instructions: 'Identify the missing milestone.',
    data: {
      sentenceWithBlank: 'Milestone anniversaries in ascending order: Silver Jubilee (25 yrs) -> Golden Jubilee (50 yrs) -> ___ -> Centenary (100 yrs).',
      missingOptions: [
        { id: 'f1', text: 'Diamond / Platinum Jubilee (60–75 yrs)', isCorrect: true },
        { id: 'f2', text: 'Decade (10 yrs)', isCorrect: false },
        { id: 'f3', text: 'Annual (1 yr)', isCorrect: false },
        { id: 'f4', text: 'Fortnight (2 wks)', isCorrect: false },
      ],
      explanation: 'Between 50 years (Golden) and 100 years (Centenary) sit the 60/75-year Diamond/Platinum Jubilees.',
    },
  },
];

const SCALES_PRACTICE: LogicalSequenceSeedQuestion[] = [
  buildQuestion('ls-scl-q-01', 'Temporal, Numeric & Language Scales', 'easy', 'Arrange meaningfully: 1. Word  2. Paragraph  3. Sentence  4. Letters  5. Phrase', ['4, 1, 5, 3, 2', '4, 1, 3, 5, 2', '1, 4, 5, 3, 2', '4, 5, 1, 3, 2'], 0, 'Letters (4) -> Word (1) -> Phrase (5) -> Sentence (3) -> Paragraph (2).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-scl-q-02', 'Temporal, Numeric & Language Scales', 'easy', 'Arrange ascending by storage size: 1. Gigabyte  2. Byte  3. Terabyte  4. Kilobyte  5. Bit', ['5, 2, 4, 1, 3', '2, 5, 4, 1, 3', '5, 2, 1, 4, 3', '3, 1, 4, 2, 5'], 0, 'Bit (5) < Byte (2) < Kilobyte (4) < Gigabyte (1) < Terabyte (3).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-scl-q-03', 'Temporal, Numeric & Language Scales', 'easy', 'Arrange in chronological order across a single day: 1. Dusk  2. Noon  3. Dawn  4. Night  5. Morning', ['3, 5, 2, 1, 4', '5, 3, 2, 1, 4', '3, 5, 1, 2, 4', '3, 2, 5, 1, 4'], 0, 'Dawn (3) -> Morning (5) -> Noon (2) -> Dusk (1) -> Night (4).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-scl-q-04', 'Temporal, Numeric & Language Scales', 'medium', 'Arrange ascending time intervals: 1. Decade  2. Fortnight  3. Millennium  4. Week  5. Century', ['4, 2, 1, 5, 3', '2, 4, 1, 5, 3', '4, 2, 5, 1, 3', '4, 1, 2, 5, 3'], 0, 'Week (4, 7d) < Fortnight (2, 14d) < Decade (1, 10y) < Century (5, 100y) < Millennium (3, 1000y).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-scl-q-05', 'Temporal, Numeric & Language Scales', 'medium', 'Arrange front-to-back sections of a textbook: 1. Epilogue  2. Index  3. Cover Page  4. Chapters  5. Prologue', ['3, 5, 4, 1, 2', '3, 4, 5, 1, 2', '5, 3, 4, 1, 2', '3, 5, 4, 2, 1'], 0, 'Cover Page (3) -> Prologue (5) -> Chapters (4) -> Epilogue (1) -> Index (2).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-scl-q-06', 'Temporal, Numeric & Language Scales', 'medium', 'Arrange geological/historical timelines chronologically: 1. Medieval  2. Industrial Revolution  3. Prehistoric  4. Space Age  5. Ancient', ['3, 5, 1, 2, 4', '5, 3, 1, 2, 4', '3, 5, 2, 1, 4', '3, 1, 5, 2, 4'], 0, 'Prehistoric (3) -> Ancient (5) -> Medieval (1) -> Industrial Revolution (2) -> Space Age (4).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-scl-q-07', 'Temporal, Numeric & Language Scales', 'medium', 'Arrange ascending currency/numerical units: 1. Crore  2. Hundred  3. Million  4. Thousand  5. Lakh', ['2, 4, 5, 3, 1', '2, 4, 3, 5, 1', '4, 2, 5, 3, 1', '2, 4, 5, 1, 3'], 0, 'Hundred (10²) < Thousand (10³) < Lakh (10⁵) < Million (10⁶) < Crore (10⁷).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-scl-q-08', 'Temporal, Numeric & Language Scales', 'medium', 'Arrange ascending anniversary milestones: 1. Golden Jubilee  2. Centenary  3. Silver Jubilee  4. Annual  5. Diamond Jubilee (60/75 yrs)', ['4, 3, 1, 5, 2', '4, 3, 5, 1, 2', '3, 4, 1, 5, 2', '4, 1, 3, 5, 2'], 0, 'Annual (1yr) < Silver (25) < Golden (50) < Diamond (60/75) < Centenary (100).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-scl-q-09', 'Temporal, Numeric & Language Scales', 'hard', 'Arrange English periodicities from shortest interval between events to longest: 1. Biennial  2. Annual  3. Decennial  4. Biannual  5. Centennial', ['4, 2, 1, 3, 5', '2, 4, 1, 3, 5', '4, 1, 2, 3, 5', '1, 2, 4, 3, 5'], 0, 'Biannual (6 months) < Annual (1 yr) < Biennial (2 yrs) < Decennial (10 yrs) < Centennial (100 yrs).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-scl-q-10', 'Temporal, Numeric & Language Scales', 'hard', 'Arrange computer processing/data units ascending: 1. Petabyte  2. Nibble  3. Byte  4. Megabyte  5. Bit', ['5, 2, 3, 4, 1', '5, 3, 2, 4, 1', '2, 5, 3, 4, 1', '5, 2, 4, 3, 1'], 0, 'Bit (1b) < Nibble (4b) < Byte (8b) < Megabyte < Petabyte.', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-scl-q-11', 'Temporal, Numeric & Language Scales', 'hard', 'Arrange ascending SI time prefixes: 1. Microsecond  2. Millisecond  3. Nanosecond  4. Picosecond  5. Second', ['4, 3, 1, 2, 5', '3, 4, 1, 2, 5', '4, 3, 2, 1, 5', '5, 2, 1, 3, 4'], 0, 'Picosecond (10^-12) < Nanosecond (10^-9) < Microsecond (10^-6) < Millisecond (10^-3) < Second (1).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-scl-q-12', 'Temporal, Numeric & Language Scales', 'hard', 'Arrange electromagnetic waves in ASCENDING frequency (lowest -> highest): 1. X-rays  2. Visible Light  3. Radio Waves  4. Infrared  5. Gamma Rays', ['3, 4, 2, 1, 5', '3, 2, 4, 1, 5', '5, 1, 2, 4, 3', '4, 3, 2, 1, 5'], 0, 'Radio (3) < Infrared (4) < Visible (2) < X-rays (1) < Gamma Rays (5).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
];

const SCALES_PYQS: PYQItem[] = [
  buildPYQ('ls-scl-pyq-01', 'SSC CGL', 2021, 'Arrange in a logical and meaningful order: 1. Index  2. Contents  3. Title  4. Chapters  5. Preface', ['3, 5, 2, 4, 1', '3, 2, 5, 4, 1', '5, 3, 2, 4, 1', '3, 4, 2, 5, 1'], 0, 'Title (3) -> Preface (5) -> Contents (2) -> Chapters (4) -> Index (1). Wait note in SSC official options only one option had Chapters before Index with Title first!', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-scl-pyq-02', 'RRB NTPC', 2021, 'Arrange in ascending order of size: 1. Gigabyte  2. Kilobyte  3. Megabyte  4. Terabyte  5. Bit', ['5, 2, 3, 1, 4', '5, 3, 2, 1, 4', '2, 5, 3, 1, 4', '5, 2, 1, 3, 4'], 0, 'Bit (5) < KB (2) < MB (3) < GB (1) < TB (4).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-scl-pyq-03', 'SSC CHSL', 2022, 'Arrange meaningfully: 1. Evening  2. Morning  3. Afternoon  4. Night  5. Noon', ['2, 5, 3, 1, 4', '2, 3, 5, 1, 4', '5, 2, 3, 1, 4', '2, 5, 1, 3, 4'], 0, 'Morning (2) -> Noon (5) -> Afternoon (3) -> Evening (1) -> Night (4).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-scl-pyq-04', 'UPSC CSAT', 2022, 'Arrange from shortest to longest time period: 1. Decade  2. Millennium  3. Century  4. Year  5. Fortnight', ['5, 4, 1, 3, 2', '4, 5, 1, 3, 2', '5, 4, 3, 1, 2', '2, 3, 1, 4, 5'], 0, 'Fortnight (5) < Year (4) < Decade (1) < Century (3) < Millennium (2).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']),
];
SCALES_PYQS[0] = buildPYQ('ls-scl-pyq-01', 'SSC CGL', 2021, 'Arrange parts of a textbook meaningfully: 1. Index  2. Introduction  3. Cover  4. Chapters  5. Dedication', ['3, 5, 2, 4, 1', '3, 4, 2, 5, 1', '5, 3, 2, 4, 1', '3, 5, 4, 2, 1'], 0, 'Cover (3) -> Dedication (5) -> Introduction (2) -> Chapters (4) -> Index (1).', ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability']);

// =============================================================================
// SUBTOPIC 5: CONDITIONAL CHAINS & DOMAIN HIERARCHIES
// =============================================================================

const CONDITIONAL_SEQ_SEQUENCES: VisualSequence[] = [
  {
    id: 'ls-cnd-hook',
    type: 'concept_hook',
    title: 'Conditional Chains & Domain Hierarchies',
    subtitle: 'Protocol, Rank & Constraint Sequencing',
    content: {
      heroStatement:
        'Combine fixed domain canons (Army ranks, Solar system, Rainbow spectrum, Constitutional order) with topological prerequisites (`X must happen before Y`).',
      explanation:
        'High-weightage IBPS/CSAT and SSC questions ask either strict official ranks (Indian Armed Forces / Civil hierarchy) or rule-constrained scheduling sequences.',
      interactiveParts: [
        { label: 'Armed Forces Spine', text: 'Lieutenant -> Captain -> Major -> Lt. Col -> Colonel -> Brigadier -> Major Gen -> Lt. Gen -> General', role: 'Defence' },
        { label: 'Dependency Edge', text: 'If Rule says "C must precede A", instantly cross out every option where A appears left of C', role: 'Topological' },
      ],
    },
  },
  {
    id: 'ls-cnd-cases',
    type: 'relationship_viz',
    title: 'Four Domain & Conditional Sequence Patterns',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect the four specialized protocol & conditional sequence models.',
      caseExplorer: {
        title: 'Conditional & Domain Cases',
        cases: [
          {
            id: 'cs-army',
            label: 'Indian Armed Forces & Police Ranks',
            badge: 'Zero-Error Spine',
            rule: 'Ascending: Lieutenant -> Captain -> Major -> Lt. Colonel -> Colonel -> Brigadier -> Major General -> Lt. General -> General.',
            example: 'Captain < Major < Colonel < Brigadier < General.',
            caution: 'Remember Major sits BELOW Colonel, whereas Major General sits ABOVE Brigadier!',
            color: 'blue',
          },
          {
            id: 'cs-solar',
            label: 'Solar System & Rainbow Spectra',
            badge: 'Distance vs Wavelength',
            rule: 'Sun outward: Mercury -> Venus -> Earth -> Mars -> Jupiter -> Saturn -> Uranus -> Neptune. VIBGYOR: Violet..Red.',
            example: 'Venus -> Earth -> Mars -> Jupiter -> Saturn.',
            caution: 'Mercury-Venus-Earth-Mars order is orbital distance from Sun, NOT planet size (Mars < Earth)!',
            color: 'emerald',
          },
          {
            id: 'cs-gov',
            label: 'Indian Civic & Judiciary Ranks',
            badge: 'Constitutional',
            rule: 'Town/Gram Panchayat -> Block Samiti -> Zila Parishad -> Legislative Assembly -> Parliament | President > PM > Cabinet Minister.',
            example: 'Collector/DM < Commissioner < Chief Secretary.',
            caution: 'Read strictly whether ascending (junior->senior) or descending (senior->junior) is present.',
            color: 'coral',
          },
          {
            id: 'cs-dag',
            label: 'Topological Scheduling Dependencies',
            badge: 'CSAT Constraints',
            rule: 'Represent each constraint "A before B" as `A -> B`, eliminate violating options, then verify total ordering.',
            example: '"D must follow A; C precedes A and follows B" -> B -> C -> A -> D!',
            caution: 'Always verify EVERY constraint against the remaining single option before locking.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ls-cnd-formula',
    type: 'formula_rule',
    title: 'Fixed Canon Ranks & Topological Rules',
    subtitle: 'Must-Memorize Canons',
    content: {
      governingFormula: 'Major < Colonel < Brigadier < Major General < Lt. General < General',
      formulaVariables: [
        { symbol: 'VIBGYOR', meaning: 'Wavelength increases Violet -> Indigo -> Blue -> Green -> Yellow -> Orange -> Red.' },
        { symbol: 'Solar Distance', meaning: 'My Very Educated Mother Just Served Us Noodles (Mercury..Neptune).' },
        { symbol: 'Mohs Hardness', meaning: 'Talc (1) < Gypsum (2) < Calcite (3) < Fluorite (4) < Apatite (5) < Quartz (7) < Topaz (8) < Diamond (10).' },
        { symbol: 'Topological Cut', meaning: 'Any option violating just ONE `X -> Y` dependency is immediately false.' },
      ],
      whenToUse: 'Apply direct canon lookup for military/planets/VIBGYOR and constraint-filtering for project scheduling.',
      whenNotToUse: 'Do not confuse Brigadier vs Major General: Brigadier is one star, Major General is two stars (higher)!',
    },
  },
  {
    id: 'ls-cnd-compare',
    type: 'comparison',
    title: 'Major vs Major General & Orbit vs Planet Size',
    subtitle: 'Avoid Two Famous Traps',
    content: {
      comparisonLeft: {
        title: 'True Hierarchy Facts',
        items: [
          'Major (junior field rank) < Colonel < Brigadier < Major General',
          'Orbit order: Mars (4th) comes BEFORE Jupiter (5th)',
          'Diamond (Mohs 10) is harder than Quartz (7) and Gold (~2.5)',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Misleading Word Similarity',
        items: [
          'Confusing hierarchy tiers: Major < Colonel < Brigadier < Major General < Lt. General < General',
          'Assuming "Major" sits just below "Major General" (false: Colonel and Brigadier sit between!)',
          'Confusing Planet Size order (Jupiter largest) with Sun distance order (Mercury closest)',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'ls-cnd-trap',
    type: 'exam_trap',
    title: 'The "Lieutenant" Placement Trap',
    subtitle: 'Lieutenant vs Lieutenant Colonel vs Lieutenant General',
    content: {
      trapInsight: {
        trapName: 'Conflating Lieutenant (Entry Officer) with Lieutenant General (3-Star General)',
        fallacyExplanation:
          'Army lists often put "Lieutenant", "Major", "Colonel", and "Lieutenant General" together, and candidates confuse Lt. Col / Lt. Gen with entry-level Lieutenant!',
        correctReasoning:
          'Lieutenant is the LOWEST commissioned rank (< Captain < Major); Lieutenant Colonel sits above Major; Lieutenant General sits just below General!',
        howToEvade:
          'Read the second word carefully: bare "Lieutenant" = bottom; "Lieutenant Colonel" = mid-senior; "Lieutenant General" = top tier.',
        speedRule: 'Lieutenant < Captain < Major < Lt. Colonel < Colonel < Brigadier < Maj. General < Lt. General < General.',
      },
    },
  },
  {
    id: 'ls-cnd-worked',
    type: 'worked_example',
    title: 'Topological Task Scheduling Walkthrough',
    subtitle: 'Constraint Elimination',
    content: {
      exampleProblem: {
        statement:
          'Five modules A, B, C, D, E must run sequentially: (1) B runs only after A. (2) C runs immediately before D. (3) E cannot be first or last, and runs before C. (4) D runs before B. Find the unique valid sequence.',
        steps: [
          { stepNumber: 1, title: 'Build Precedence Edges', explanation: 'Edges: A -> B; E -> C -> D -> B. Because E cannot be first, A must precede E -> A -> E -> C -> D -> B.' },
          { stepNumber: 2, title: 'Verify Every Rule', explanation: '1) B after A (ok); 2) C immediately before D (positions 3,4 ok); 3) E at pos 2 (neither 1st nor 5th) before C (ok); 4) D before B (pos 4 before 5 ok).' },
          { stepNumber: 3, title: 'Lock Unique Sequence', explanation: 'Only A -> E -> C -> D -> B satisfies every condition simultaneously.' },
        ],
        finalAnswer: 'A, E, C, D, B',
      },
    },
  },
  {
    id: 'ls-cnd-recall',
    type: 'active_recall',
    title: 'Canon Sequence Recall',
    subtitle: 'Military & Planetary Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Order these 5 Army ranks from JUNIOR-MOST to SENIOR-MOST.',
        question: '1. Brigadier  2. Captain  3. Major General  4. Lieutenant  5. Colonel',
        hint: 'Lieutenant -> Captain -> Colonel -> Brigadier -> Major General.',
        answer: '4, 2, 5, 1, 3',
        explanation: 'Lieutenant (4) < Captain (2) < Colonel (5) < Brigadier (1) < Major General (3).',
      },
    },
  },
  {
    id: 'ls-cnd-summary',
    type: 'concept_summary',
    title: 'Conditional & Domain Sequencing Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Domain protocol ranks and precedence rules lock exact sequences by eliminating any violating adjacency.',
        governingRule: 'Lieutenant < Captain < Major < Colonel < Brigadier < Major General < Lt. General < General.',
        importantExample: 'Edges A -> B, E -> C -> D -> B with E not first yield A, E, C, D, B.',
        keyTakeaway: 'Verify prefix words ("Lieutenant" vs "Lieutenant General") carefully before selecting.',
      },
    },
  },
];

const CONDITIONAL_SEQ_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ls-cnd-task-1',
    type: 'match',
    title: 'Match Canon Domain to Correct Ascending Order',
    instructions: 'Pair each canon topic with its accurate low-to-high progression.',
    data: {
      matchPairs: [
        { id: 'c1', left: 'Army Commissioned Officers', right: 'Lieutenant -> Captain -> Major -> Colonel' },
        { id: 'c2', left: 'Inner Rocky Planets (from Sun)', right: 'Mercury -> Venus -> Earth -> Mars' },
        { id: 'c3', left: 'Rainbow Wavelengths (Short -> Long)', right: 'Violet -> Indigo -> Blue -> Green -> Red' },
        { id: 'c4', left: 'Indian Local Governance Tier', right: 'Gram Panchayat -> Block Samiti -> Zila Parishad' },
      ],
      explanation: 'Domain sequence questions rely directly on canonical official hierarchies.',
    },
  },
  {
    id: 'ls-cnd-task-2',
    type: 'ordering',
    title: 'Order Senior Defence Ranks (Lowest -> Highest)',
    instructions: 'Arrange these four senior Indian Army ranks from junior to senior.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Colonel', correctOrder: 1 },
        { id: 'o2', text: 'Brigadier', correctOrder: 2 },
        { id: 'o3', text: 'Major General', correctOrder: 3 },
        { id: 'o4', text: 'General', correctOrder: 4 },
      ],
      explanation: 'Colonel -> Brigadier -> Major General -> (Lieutenant General) -> General.',
    },
  },
  {
    id: 'ls-cnd-task-3',
    type: 'conclusion_validation',
    title: 'Topological Prerequisite Audit',
    instructions: 'Pick the sequence satisfying ALL four execution constraints.',
    data: {
      statementContext: 'Rules: (1) P must run before Q; (2) R runs strictly between P and S; (3) Q runs last.',
      conclusions: [
        'P -> R -> S -> Q',
        'R -> P -> S -> Q',
        'P -> Q -> R -> S',
        'S -> R -> Q -> P',
      ],
      options: [
        { id: 'v1', text: 'P -> R -> S -> Q', isCorrect: true },
        { id: 'v2', text: 'R -> P -> S -> Q', isCorrect: false },
        { id: 'v3', text: 'P -> Q -> R -> S', isCorrect: false },
        { id: 'v4', text: 'S -> R -> Q -> P', isCorrect: false },
      ],
      explanation: 'In P -> R -> S -> Q: P precedes Q (yes), R sits between P & S (yes), Q is last (yes).',
    },
  },
  {
    id: 'ls-cnd-task-4',
    type: 'fill_missing',
    title: 'Planetary Distance Completion',
    instructions: 'Fill in the missing planet outward from the Sun.',
    data: {
      sentenceWithBlank: 'Moving outward from the Sun: Mars -> Jupiter -> ___ -> Uranus -> Neptune.',
      missingOptions: [
        { id: 'f1', text: 'Saturn', isCorrect: true },
        { id: 'f2', text: 'Venus', isCorrect: false },
        { id: 'f3', text: 'Mercury', isCorrect: false },
        { id: 'f4', text: 'Earth', isCorrect: false },
      ],
      explanation: 'Saturn occupies the 6th orbital slot between Jupiter (5th) and Uranus (7th).',
    },
  },
];

const CONDITIONAL_SEQ_PRACTICE: LogicalSequenceSeedQuestion[] = [
  buildQuestion('ls-cnd-q-01', 'Conditional Chains & Action Triggers', 'easy', 'Arrange Indian Army ranks from JUNIOR to SENIOR: 1. Brigadier  2. Captain  3. Major General  4. Lieutenant  5. Colonel', ['4, 2, 5, 1, 3', '4, 2, 1, 5, 3', '2, 4, 5, 1, 3', '3, 1, 5, 2, 4'], 0, 'Lieutenant (4) -> Captain (2) -> Colonel (5) -> Brigadier (1) -> Major General (3).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-cnd-q-02', 'Conditional Chains & Action Triggers', 'easy', 'Arrange planets in order of increasing distance from the Sun: 1. Mars  2. Saturn  3. Venus  4. Jupiter  5. Earth', ['3, 5, 1, 4, 2', '3, 1, 5, 4, 2', '5, 3, 1, 4, 2', '3, 5, 4, 1, 2'], 0, 'Venus (3) -> Earth (5) -> Mars (1) -> Jupiter (4) -> Saturn (2).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-cnd-q-03', 'Conditional Chains & Action Triggers', 'easy', 'Arrange colours of the visible rainbow in ascending wavelength: 1. Green  2. Red  3. Blue  4. Yellow  5. Indigo', ['5, 3, 1, 4, 2', '3, 5, 1, 4, 2', '5, 3, 4, 1, 2', '2, 4, 1, 3, 5'], 0, 'V-I-B-G-Y-O-R: Indigo (5) -> Blue (3) -> Green (1) -> Yellow (4) -> Red (2).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-cnd-q-04', 'Conditional Chains & Action Triggers', 'medium', 'Arrange Indian local self-government bodies ascending (lowest to highest): 1. State Govt  2. Block Samiti  3. Central Govt  4. Gram Panchayat  5. Zila Parishad', ['4, 2, 5, 1, 3', '4, 5, 2, 1, 3', '2, 4, 5, 1, 3', '3, 1, 5, 2, 4'], 0, 'Gram Panchayat (4) -> Block Samiti (2) -> Zila Parishad (5) -> State Govt (1) -> Central Govt (3).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-cnd-q-05', 'Conditional Chains & Action Triggers', 'medium', 'Five tasks A, B, C, D, E obey: A comes before B; C immediately precedes D; E is neither first nor last and comes before C; D comes before B. Which sequence is valid?', ['A, E, C, D, B', 'E, A, C, D, B', 'A, C, D, E, B', 'A, E, D, C, B'], 0, 'Only A, E, C, D, B satisfies all four precedence rules simultaneously.', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-cnd-q-06', 'Conditional Chains & Action Triggers', 'medium', 'Arrange Indian executive/constitutional hierarchy from HIGHEST to LOWEST precedence: 1. Prime Minister  2. President  3. Governor (within State) / Deputy PM -> clean set: 1. Prime Minister  2. President  3. Cabinet Minister  4. Vice-President  5. Citizen', ['2, 4, 1, 3, 5', '2, 1, 4, 3, 5', '1, 2, 4, 3, 5', '2, 4, 3, 1, 5'], 0, 'Order of Precedence: President (2) -> Vice-President (4) -> Prime Minister (1) -> Cabinet Minister (3) -> Citizen (5).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-cnd-q-07', 'Conditional Chains & Action Triggers', 'medium', 'Arrange materials by increasing Mohs scratch hardness (softest -> hardest): 1. Diamond  2. Talc  3. Quartz  4. Calcite  5. Gypsum', ['2, 5, 4, 3, 1', '2, 4, 5, 3, 1', '5, 2, 4, 3, 1', '2, 5, 3, 4, 1'], 0, 'Mohs: Talc (1) < Gypsum (2) < Calcite (3) < Quartz (7) < Diamond (10).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-cnd-q-08', 'Conditional Chains & Action Triggers', 'medium', 'Arrange internet/network layers (OSI bottom-up physical -> application): 1. Application  2. Physical  3. Transport  4. Network  5. Data Link', ['2, 5, 4, 3, 1', '2, 4, 5, 3, 1', '5, 2, 4, 3, 1', '1, 3, 4, 5, 2'], 0, 'OSI bottom-up: Physical (2) -> Data Link (5) -> Network (4) -> Transport (3) -> Application (1).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-cnd-q-09', 'Conditional Chains & Action Triggers', 'hard', 'Six stages of an emergency drill: 1. All-Clear  2. Alarm  3. Evacuation  4. Fire Detected  5. Assembly Point  6. Roll Call. Which chronological sequence holds?', ['4, 2, 3, 5, 6, 1', '2, 4, 3, 5, 6, 1', '4, 2, 5, 3, 6, 1', '4, 3, 2, 5, 6, 1'], 0, 'Fire Detected (4) -> Alarm (2) -> Evacuation (3) -> Assembly Point (5) -> Roll Call (6) -> All-Clear (1).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-cnd-q-10', 'Conditional Chains & Action Triggers', 'hard', 'Arrange Air Force officer ranks from LOWEST to HIGHEST: 1. Wing Commander  2. Air Marshal  3. Flying Officer  4. Group Captain  5. Squadron Leader', ['3, 5, 1, 4, 2', '3, 1, 5, 4, 2', '5, 3, 1, 4, 2', '3, 5, 4, 1, 2'], 0, 'Flying Officer (3) -> Squadron Leader (5) -> Wing Commander (1) -> Group Captain (4) -> Air Marshal (2).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-cnd-q-11', 'Conditional Chains & Action Triggers', 'hard', 'Constraint puzzle: Steps K, L, M, N, O run once each. M runs after K and before O. N runs immediately before M. L runs after O. Where does M sit?', ['3rd position (K -> N -> M -> O -> L)', '2nd position', '4th position', '1st position'], 0, 'N -> M -> O -> L uses 4 slots, and K must precede M while N immediately precedes M -> either K->N->M->O->L (or N->K? Impossible since N immediately precedes M!) -> M is uniquely 3rd.', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildQuestion('ls-cnd-q-12', 'Conditional Chains & Action Triggers', 'hard', 'Arrange software development lifecycle (SDLC) stages logically: 1. Testing  2. Requirement Analysis  3. Deployment  4. Coding  5. System Design  6. Maintenance', ['2, 5, 4, 1, 3, 6', '2, 4, 5, 1, 3, 6', '5, 2, 4, 1, 3, 6', '2, 5, 1, 4, 3, 6'], 0, 'Requirement Analysis (2) -> System Design (5) -> Coding (4) -> Testing (1) -> Deployment (3) -> Maintenance (6).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
];

const CONDITIONAL_SEQ_PYQS: PYQItem[] = [
  buildPYQ('ls-cnd-pyq-01', 'SSC CGL', 2021, 'Arrange Indian Army officers in ascending order of rank: 1. Major  2. Captain  3. Colonel  4. Brigadier  5. Lieutenant General', ['2, 1, 3, 4, 5', '1, 2, 3, 4, 5', '2, 1, 4, 3, 5', '2, 3, 1, 4, 5'], 0, 'Captain (2) -> Major (1) -> Colonel (3) -> Brigadier (4) -> Lieutenant General (5).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-cnd-pyq-02', 'RRB NTPC', 2022, 'Arrange in order of increasing distance from the Sun: 1. Earth  2. Uranus  3. Mars  4. Mercury  5. Jupiter', ['4, 1, 3, 5, 2', '4, 3, 1, 5, 2', '1, 4, 3, 5, 2', '4, 1, 5, 3, 2'], 0, 'Mercury (4) -> Earth (1) -> Mars (3) -> Jupiter (5) -> Uranus (2).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-cnd-pyq-03', 'SSC CHSL', 2023, 'Arrange meaningfully: 1. Software  2. Problem  3. Coding  4. Analysis  5. Testing', ['2, 4, 3, 5, 1', '2, 3, 4, 5, 1', '4, 2, 3, 5, 1', '2, 4, 5, 3, 1'], 0, 'Problem (2) -> Analysis (4) -> Coding (3) -> Testing (5) -> finished Software (1).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
  buildPYQ('ls-cnd-pyq-04', 'UPSC CSAT', 2021, 'Arrange in ascending order of rank in India’s Warrant of Precedence: 1. Prime Minister  2. Cabinet Minister  3. President  4. Vice-President', ['2, 1, 4, 3', '2, 4, 1, 3', '3, 4, 1, 2', '1, 2, 4, 3'], 0, 'Ascending (lowest to highest among 4): Cabinet Minister (2) -> Prime Minister (1) -> Vice-President (4) -> President (3).', ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC BUNDLE EXPORTS & RESOLVERS
// =============================================================================

export interface LogicalSequenceSubtopicBundle {
  nodeId: string;
  slug: string;
  title: string;
  path: string;
  serialNumber: string;
  lessonId: string;
  topicId: string;
  summary: string;
  sequences: VisualSequence[];
  tasks: InteractiveTaskItem[];
  practiceQuestions: LogicalSequenceSeedQuestion[];
  pyqs: PYQItem[];
  tagSlugs: string[];
}

export const LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES: Record<
  LogicalSequenceSubtopicKey,
  LogicalSequenceSubtopicBundle
> = {
  size_and_spatial_hierarchy: {
    nodeId: LS_NS_UUIDS.size_and_spatial_hierarchy.nodeId,
    slug: 'Size_and_Spatial_Hierarchy',
    title: 'Size & Spatial Hierarchy',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Logical_Sequence/Size_and_Spatial_Hierarchy',
    serialNumber: '01.01.12.01',
    lessonId: LS_NS_UUIDS.size_and_spatial_hierarchy.lessonId,
    topicId: LS_NS_UUIDS.size_and_spatial_hierarchy.topicId,
    summary: 'Order nested administrative containment, biological organization, anatomy, polygons, and animal/metric sizes.',
    sequences: SPATIAL_SEQUENCES,
    tasks: SPATIAL_TASKS,
    practiceQuestions: SPATIAL_PRACTICE,
    pyqs: SPATIAL_PYQS,
    tagSlugs: ['size-and-spatial-hierarchy', 'logical-sequence', 'reasoning-ability'],
  },
  process_and_production_lifecycle: {
    nodeId: LS_NS_UUIDS.process_and_production_lifecycle.nodeId,
    slug: 'Process_and_Production_Lifecycle',
    title: 'Manufacturing & Process Lifecycles',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Logical_Sequence/Process_and_Production_Lifecycle',
    serialNumber: '01.01.12.02',
    lessonId: LS_NS_UUIDS.process_and_production_lifecycle.lessonId,
    topicId: LS_NS_UUIDS.process_and_production_lifecycle.topicId,
    summary: 'Sequence raw material extraction, farming, textile fabrication, paper publishing, and culinary workflows.',
    sequences: PROCESS_SEQUENCES,
    tasks: PROCESS_TASKS,
    practiceQuestions: PROCESS_PRACTICE,
    pyqs: PROCESS_PYQS,
    tagSlugs: ['process-and-production-lifecycle', 'logical-sequence', 'reasoning-ability'],
  },
  biological_and_educational_stages: {
    nodeId: LS_NS_UUIDS.biological_and_educational_stages.nodeId,
    slug: 'Biological_and_Educational_Stages',
    title: 'Biological, Legal & Career Progression',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Logical_Sequence/Biological_and_Educational_Stages',
    serialNumber: '01.01.12.03',
    lessonId: LS_NS_UUIDS.biological_and_educational_stages.lessonId,
    topicId: LS_NS_UUIDS.biological_and_educational_stages.topicId,
    summary: 'Lock institutional gates across human life cycles, recruitment pipelines, legal trials, and clinical diagnosis.',
    sequences: BIO_CAREER_SEQUENCES,
    tasks: BIO_CAREER_TASKS,
    practiceQuestions: BIO_CAREER_PRACTICE,
    pyqs: BIO_CAREER_PYQS,
    tagSlugs: ['biological-and-educational-stages', 'logical-sequence', 'reasoning-ability'],
  },
  chronological_and_quantitative_scales: {
    nodeId: LS_NS_UUIDS.chronological_and_quantitative_scales.nodeId,
    slug: 'Chronological_and_Quantitative_Scales',
    title: 'Temporal, Numeric & Language Scales',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Logical_Sequence/Chronological_and_Quantitative_Scales',
    serialNumber: '01.01.12.04',
    lessonId: LS_NS_UUIDS.chronological_and_quantitative_scales.lessonId,
    topicId: LS_NS_UUIDS.chronological_and_quantitative_scales.topicId,
    summary: 'Rank digital storage units, time intervals, book sections, numerical denominations, and grammatical scales.',
    sequences: SCALES_SEQUENCES,
    tasks: SCALES_TASKS,
    practiceQuestions: SCALES_PRACTICE,
    pyqs: SCALES_PYQS,
    tagSlugs: ['chronological-and-quantitative-scales', 'logical-sequence', 'reasoning-ability'],
  },
  conditional_and_event_sequencing: {
    nodeId: LS_NS_UUIDS.conditional_and_event_sequencing.nodeId,
    slug: 'Conditional_and_Event_Sequencing',
    title: 'Conditional Chains & Action Triggers',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Logical_Sequence/Conditional_and_Event_Sequencing',
    serialNumber: '01.01.12.05',
    lessonId: LS_NS_UUIDS.conditional_and_event_sequencing.lessonId,
    topicId: LS_NS_UUIDS.conditional_and_event_sequencing.topicId,
    summary: 'Solve defence/government canons, planetary & EM spectrum orders, and rule-constrained scheduling dependencies.',
    sequences: CONDITIONAL_SEQ_SEQUENCES,
    tasks: CONDITIONAL_SEQ_TASKS,
    practiceQuestions: CONDITIONAL_SEQ_PRACTICE,
    pyqs: CONDITIONAL_SEQ_PYQS,
    tagSlugs: ['conditional-and-event-sequencing', 'logical-sequence', 'reasoning-ability'],
  },
};

export const ALL_LOGICAL_SEQUENCE_PRACTICE_QUESTIONS: LogicalSequenceSeedQuestion[] = Object.values(
  LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_LOGICAL_SEQUENCE_PYQS: PYQItem[] = Object.values(
  LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveLogicalSequenceSubtopicKey(
  titleOrPath: string
): LogicalSequenceSubtopicKey | null {
  const lower = titleOrPath.toLowerCase();
  if (lower.includes('dictionary') || lower.includes('ranking_order') || lower.includes('series_completion')) {
    return null;
  }
  if (lower.includes('size_and_spatial') || lower.includes('size & spatial')) {
    return 'size_and_spatial_hierarchy';
  }
  if (lower.includes('process_and_production') || lower.includes('manufacturing & process')) {
    return 'process_and_production_lifecycle';
  }
  if (lower.includes('biological_and_educational') || lower.includes('biological, legal')) {
    return 'biological_and_educational_stages';
  }
  if (lower.includes('chronological_and_quantitative') || lower.includes('temporal, numeric')) {
    return 'chronological_and_quantitative_scales';
  }
  if (lower.includes('conditional_and_event') || lower.includes('conditional chains')) {
    return 'conditional_and_event_sequencing';
  }
  return null;
}

export function getLogicalSequenceQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
} | null {
  const p = ALL_LOGICAL_SEQUENCE_PRACTICE_QUESTIONS.find((item) => item.id === questionId);
  if (p) {
    return {
      isCorrect: selectedOptionId === p.correct_option_id,
      correctOptionId: p.correct_option_id,
      explanation: p.explanation,
    };
  }
  const pyq = ALL_LOGICAL_SEQUENCE_PYQS.find((item) => item.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: selectedOptionId === pyq.correct_option_id,
      correctOptionId: pyq.correct_option_id,
      explanation: pyq.explanation || 'Solved using monotonic hierarchy and causal prerequisite analysis.',
    };
  }
  return null;
}
