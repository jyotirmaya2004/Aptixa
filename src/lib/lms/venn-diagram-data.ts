import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface VennDiagramSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type VennDiagramSubtopicKey =
  | 'three_set_entity_classification'
  | 'diagram_to_entity_reverse_mapping'
  | 'geometric_region_counting_analysis'
  | 'set_cardinality_inclusion_exclusion'
  | 'survey_data_syllogistic_venn_puzzles';

const VD_NS_UUIDS = {
  three_set_entity_classification: {
    nodeId: 'a2000333-1111-4111-8111-111111111101',
    lessonId: 'a2000333-1111-4111-8111-222222222101',
    topicId: 'a2000333-1111-4111-8111-333333333101',
  },
  diagram_to_entity_reverse_mapping: {
    nodeId: 'a2000333-1111-4111-8111-111111111102',
    lessonId: 'a2000333-1111-4111-8111-222222222102',
    topicId: 'a2000333-1111-4111-8111-333333333102',
  },
  geometric_region_counting_analysis: {
    nodeId: 'a2000333-1111-4111-8111-111111111103',
    lessonId: 'a2000333-1111-4111-8111-222222222103',
    topicId: 'a2000333-1111-4111-8111-333333333103',
  },
  set_cardinality_inclusion_exclusion: {
    nodeId: 'a2000333-1111-4111-8111-111111111104',
    lessonId: 'a2000333-1111-4111-8111-222222222104',
    topicId: 'a2000333-1111-4111-8111-333333333104',
  },
  survey_data_syllogistic_venn_puzzles: {
    nodeId: 'a2000333-1111-4111-8111-111111111105',
    lessonId: 'a2000333-1111-4111-8111-222222222105',
    topicId: 'a2000333-1111-4111-8111-333333333105',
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
): VennDiagramSeedQuestion {
  const options = opts.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: text,
    option_order: idx + 1,
  }));
  const chosenOption = options[correctIndex] ?? options[0]!;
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
    correct_option_id: chosenOption.id,
    explanation,
  };
}

function buildPYQ(
  id: string,
  examName: string,
  year: number,
  questionText: string,
  opts: [string, string, string, string],
  correctIndex: number,
  explanation: string,
  tagSlugs: string[]
): PYQItem {
  const options = opts.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: text,
  }));
  const chosenOption = options[correctIndex] ?? options[0]!;
  return {
    id,
    question_text: questionText,
    exam_name: examName,
    year,
    options,
    correct_option_id: chosenOption.id,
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

// ─── Chapter Overview Slides & Tasks (Venn Diagram) ───────────────────────────

export const VENN_DIAGRAM_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'vd-ch-1',
    type: 'concept_hook',
    title: 'Visual Set Logic & Overlap Precision',
    subtitle: 'Mapping Class Inclusion, Exclusion & Data Regions',
    content: {
      heroStatement:
        'Venn Diagrams turn verbal category relationships and multi-attribute survey numbers into exact visual boundaries with zero overlap guesswork.',
      explanation:
        'Exams test two distinct skills under Venn Diagrams: (1) classifying 3 real-world classes by All/Some/No logic, and (2) extracting exact cardinalities from overlapping geometric or numerical regions.',
    },
  },
  {
    id: 'vd-ch-2',
    type: 'relationship_viz',
    title: 'The Four Venn Diagram Foundations',
    subtitle: 'Core Topological & Numerical Archetypes',
    content: {
      heroStatement:
        'Explore the four structural templates covering every SSC, Banking, and CSAT Venn problem.',
      diagramType: 'euler_venn',
      caseExplorer: {
        title: 'All Venn Diagram Archetypes',
        cases: [
          {
            id: 'vd-arch-subset',
            label: '1. Nested Universal (All-in-All)',
            badge: 'Concentric Rings',
            rule: 'Every member of the inner class belongs completely to the outer class, without reverse universal equality.',
            example: 'Seconds inside Minutes inside Hours forms three concentric rings.',
            color: 'navy',
          },
          {
            id: 'vd-arch-mixed',
            label: '2. Biological vs Role Overlaps',
            badge: 'High-Trap SSC Zone',
            rule: 'Check pair-by-pair: (A vs B), (B vs C), (A vs C). Natural roles (Mothers, Sisters inside Women) intersect inside a common superset!',
            example: 'Fathers, Brothers, Males -> two intersecting rings enclosed inside Males.',
            color: 'blue',
          },
          {
            id: 'vd-arch-regions',
            label: '3. Geometric Region Counting',
            badge: '"Only" vs "Total"',
            rule: 'Treat each numbered piece inside a shape union independently: "A and B" includes triple cores unless "only" restricts it.',
            example: '"Graduates who are Athletes" = (Grad & Ath only) + (Grad & Ath & Rural).',
            color: 'emerald',
          },
          {
            id: 'vd-arch-cardinality',
            label: '4. Inclusion-Exclusion Algebra',
            badge: 'CSAT & Mains Core',
            rule: 'Subtract pairwise intersections once when adding total sets so the 2-way regions are not double-counted, then add back the triple core.',
            example: 'n(A ∪ B ∪ C) = n(A)+n(B)+n(C) - n(A∩B)-n(B∩C)-n(C∩A) + n(A∩B∩C).',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'vd-ch-3',
    type: 'formula_rule',
    title: 'Exact Inclusion-Exclusion & Region Formulas',
    subtitle: '3-Set Cardinality & Exact Counts',
    content: {
      heroStatement: 'Separate Total Intersection From "Exactly Two" Count',
      governingFormula: 'n(A ∪ B) = n(A) + n(B) - n(A ∩ B)',
      formulaVariables: [
        { symbol: 'Exactly 2', meaning: 'n(A∩B) + n(B∩C) + n(C∩A) - 3 · n(A∩B∩C)' },
        { symbol: 'At least 2', meaning: 'Exactly 2 + n(A∩B∩C) = Σn(pair intersections) - 2 · n(A∩B∩C)' },
        { symbol: 'Union (3 sets)', meaning: 'Σn(Single) - Σn(Pair Total) + n(All 3)' },
      ],
      whenToUse: 'Apply whenever raw totals n(A), n(B), n(A∩B) are provided instead of pre-partitioned "only" numbers.',
      whenNotToUse: 'Do not subtract intersections if the table already gives "A and B only" disjoint region counts!',
    },
  },
  {
    id: 'vd-ch-4',
    type: 'comparison',
    title: 'Logical Classification vs Geometric Region Reading',
    subtitle: 'Avoid Mixing Two Different Modes',
    content: {
      heroStatement: 'Pairwise Logic Rules Shapes; Sub-Region Boundaries Govern Totals',
      comparisonLeft: {
        title: '"Only A and B" (Exclusive Sub-Region)',
        items: [
          'Must lie INSIDE shape A and shape B simultaneously',
          'Must lie STRICTLY OUTSIDE every other shape (C, D)',
          'Counts only the pure 2-way crescent',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: '"Both A and B" (Inclusive Intersection)',
        items: [
          'Includes the pure 2-way crescent (Only A and B)',
          'ALSO includes the 3-way core (A, B, and C)',
          'Drops the 3-way core ONLY when the word "only" or "but not C" appears',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'vd-ch-5',
    type: 'exam_trap',
    title: 'Most Frequent Venn Diagram Traps',
    subtitle: 'Prevent 1-Mark Heartbreaks',
    content: {
      trapInsight: {
        trapName: 'Concluding Disjoint Roles Within One Gender or Subtracting Wrong Region Counts',
        fallacyExplanation:
          'Students draw Fathers and Brothers as two separate circles inside Males, forgetting that a Father can simultaneously be someone’s Brother! Likewise in numerical sets, subtracting 1x instead of 3x core when computing "Exactly Two" yields inflated totals.',
        correctReasoning:
          'Always test whether ONE person can legitimately carry BOTH labels simultaneously (e.g., Mother + Teacher, Doctor + Singer, Brother + Father) before separating circles.',
        howToEvade:
          'Check every pair {AB, BC, AC} systematically as All / Some / No; never guess based on stereotyping.',
        speedRule: '"Professions can overlap anything living; opposite biological sexes never overlap."',
      },
    },
  },
  {
    id: 'vd-ch-6',
    type: 'worked_example',
    title: 'Walkthrough: 2-Set & 3-Set Hybrid Check',
    subtitle: 'SSC + CSAT Benchmark',
    content: {
      exampleProblem: {
        statement: 'In a survey of 120 students: 70 study Math, 55 study Physics, 20 study Neither. How many study ONLY Math?',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Union n(M ∪ P)',
            explanation: 'Total - Neither = 120 - 20 = 100 study at least one subject.',
          },
          {
            stepNumber: 2,
            title: 'Find Intersection n(M ∩ P)',
            explanation: '70 + 55 - 100 = 25 students study both Math and Physics.',
          },
          {
            stepNumber: 3,
            title: 'Extract Only Math',
            explanation: 'n(Math) - n(M ∩ P) = 70 - 25 = 45 students.',
          },
        ],
        finalAnswer: '45 students study only Math.',
      },
    },
  },
  {
    id: 'vd-ch-7',
    type: 'active_recall',
    title: 'Active Recall: Role vs Gender Check',
    subtitle: 'Instant Logical Topology Drill',
    content: {
      recallChallenge: {
        prompt: 'Determine the exact relationship among these three groups:',
        question: 'Triad: Mothers, Doctors, Women. Which Venn diagram represents this accurately?',
        hint: 'All Mothers are Women; can some Women Doctors be Mothers, and can men also be Doctors?',
        answer: 'Two inner regions (Mothers enclosed in Women, Doctors overlapping both Mothers and the rest of Women plus outside Women).',
        explanation:
          'All Mothers lie strictly inside Women. Doctors partially overlap Women (including some Mothers inside Women) while extending outside Women to represent male Doctors.',
      },
    },
  },
  {
    id: 'vd-ch-8',
    type: 'concept_summary',
    title: 'Venn Diagram Mastery Summary',
    subtitle: 'Complete Structural Checklist',
    content: {
      summaryData: {
        mainConcept: 'Logical Class Relations & Quantitative Set Partitioning',
        governingRule:
          'Test pairwise All/Some/No relationships for classification; isolate "only" vs "total" intersections in numerical sets.',
        importantExample:
          'Mothers and Sisters intersect partially inside Women (a mother may or may not have a sibling).',
        keyTakeaway:
          'Read "only", "at least", and "neither" flags carefully before summing any diagram counts.',
      },
    },
  },
];

export const VENN_DIAGRAM_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'vd-ch-task-1',
    type: 'match',
    title: 'Match Real-World Triad to Diagram Geometry',
    instructions: 'Pair each 3-term set with its exact geometric Venn structure.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Seconds, Minutes, Hours', right: 'Three concentric nested circles' },
        { id: 'm2', left: 'Apples, Bananas, Fruits', right: 'Two disjoint circles inside one outer circle' },
        { id: 'm3', left: 'Fathers, Brothers, Males', right: 'Two intersecting circles inside one outer circle' },
        { id: 'm4', left: 'Iron, Lead, Nitrogen', right: 'Three mutually disjoint circles' },
      ],
      explanation: 'Evaluating pairwise universal, partial, or disjoint links identifies every SSC diagram rapidly.',
    },
  },
  {
    id: 'vd-ch-task-2',
    type: 'ordering',
    title: 'Order 3-Set Cardinality Solving Steps',
    instructions: 'Arrange the optimal 4-step procedure to extract "Only A" from raw set totals.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Subtract "Neither" from Grand Total to find total Union n(A ∪ B ∪ C)', correctOrder: 1 },
        { id: 'o2', text: 'Use Inclusion-Exclusion to solve for triple intersection n(A ∩ B ∩ C)', correctOrder: 2 },
        { id: 'o3', text: 'Subtract triple intersection from each pairwise total to find "Only 2-way" counts', correctOrder: 3 },
        { id: 'o4', text: 'Subtract Only(AB), Only(AC), and All-3 from n(A) to isolate Only A', correctOrder: 4 },
      ],
      explanation: 'Working strictly inside-out (triple core -> pure pairs -> pure singles) prevents double-subtraction.',
    },
  },
  {
    id: 'vd-ch-task-3',
    type: 'conclusion_validation',
    title: 'Distinguish Inclusive vs Exclusive Region',
    instructions: 'Select the accurate sum given partitioned disjoint region counts.',
    data: {
      statementContext:
        'Disjoint counts: Only Math = 15, Only Physics = 12, Only Chemistry = 10, Only(Math & Phys) = 8, Only(Phys & Chem) = 6, Only(Math & Chem) = 4, All 3 = 5.',
      conclusions: [
        'Total studying BOTH Math and Physics = 13',
        'Total studying BOTH Math and Physics = 8',
        'Total studying Math = 27',
        'Total studying Exactly Two subjects = 23',
      ],
      options: [
        { id: 'v1', text: 'Total studying BOTH Math and Physics = 13', isCorrect: true },
        { id: 'v2', text: 'Total studying BOTH Math and Physics = 8', isCorrect: false },
        { id: 'v3', text: 'Total studying Math = 27', isCorrect: false },
        { id: 'v4', text: 'Total studying Exactly Two subjects = 23', isCorrect: false },
      ],
      explanation: '"Both Math and Physics" (without "only") adds Only(M&P) + All 3 = 8 + 5 = 13.',
    },
  },
  {
    id: 'vd-ch-task-4',
    type: 'fill_missing',
    title: 'Calculate Missing Pairwise Pass Rate',
    instructions: 'Compute the percentage passing BOTH subjects via 2-set union.',
    data: {
      sentenceWithBlank: 'If 68% pass English, 72% pass Math, and 10% fail BOTH, then ___ pass BOTH subjects.',
      missingOptions: [
        { id: 'f1', text: '50%', isCorrect: true },
        { id: 'f2', text: '40%', isCorrect: false },
        { id: 'f3', text: '60%', isCorrect: false },
        { id: 'f4', text: '30%', isCorrect: false },
      ],
      explanation: 'At least one subject passed = 100% - 10% = 90%. Thus Both Pass = 68% + 72% - 90% = 50%.',
    },
  },
];

// ─── Subtopic 1: Logical Venn Topology (All, Some, No Relations) ───────────────

const ENTITY_TOPOLOGY_SEQUENCES: VisualSequence[] = [
  {
    id: 'vd-et-1',
    type: 'concept_hook',
    title: 'Pairwise Relational Decomposition',
    subtitle: 'Breaking Any Triad Into 3 Binary Links',
    content: {
      heroStatement:
        'Every 3-word Venn Diagram question reduces to just three pairwise tests: (A vs B), (B vs C), and (A vs C). Answer All, Some, or No for each pair!',
      explanation:
        'Instead of guessing diagrams visually, classifying the three edges as All / Some / No makes the correct topology 100% deterministic.',
    },
  },
  {
    id: 'vd-et-2',
    type: 'relationship_viz',
    title: 'The Four Primary 3-Circle Topologies',
    subtitle: 'High-Frequency SSC Templates',
    content: {
      heroStatement: 'Inspect how the pairwise links {All, Some, No} dictate exact circle geometry.',
      diagramType: 'euler_venn',
      caseExplorer: {
        title: 'Classic 3-Entity Configurations',
        cases: [
          {
            id: 'et-nested',
            label: '1. Concentric (All + All)',
            badge: 'Hierarchy Chain',
            rule: 'All A are B and All B are C -> A inside B inside C.',
            example: 'Parrots inside Birds inside Living Creatures; Jaipur inside Rajasthan inside India.',
            color: 'navy',
          },
          {
            id: 'et-disjoint-in',
            label: '2. Dual Disjoint in Superset',
            badge: 'All + All + No',
            rule: 'All A are C, All B are C, and No A is B -> two separate circles nested inside C.',
            example: 'Potatoes, Tomatoes, Vegetables -> Potato & Tomato sit disjoint inside Vegetables.',
            color: 'blue',
          },
          {
            id: 'et-overlap-in',
            label: '3. Partial Pair in Superset',
            badge: 'All + All + Some',
            rule: 'All A are C, All B are C, and Some A are B -> two intersecting rings enclosed inside C.',
            example: 'Sisters, Mothers, Females -> Mothers & Sisters overlap partially inside Females.',
            color: 'emerald',
          },
          {
            id: 'et-bridge',
            label: '4. Bridge Overlap (No + Some + Some)',
            badge: 'Spanning Role',
            rule: 'No A is B, Some A are C, Some B are C -> center circle C cuts across two separate circles A and B.',
            example: 'Cats, Dogs, Pets -> Cats & Dogs never overlap, while Pets intersects both.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'vd-et-3',
    type: 'formula_rule',
    title: '3-Edge Signature Method',
    subtitle: 'Guaranteed Accuracy Protocol',
    content: {
      heroStatement: 'All / Some / No Signature -> Unique Geometry',
      governingFormula: 'Count Exact Relations Across Pairs {(1,2), (2,3), (1,3)}',
      formulaVariables: [
        { symbol: 'All (Subset)', meaning: 'One circle MUST be drawn wholly inside the other.' },
        { symbol: 'Some (Overlap)', meaning: 'Circumferences MUST cross leaving non-empty shared core AND non-empty outer parts.' },
        { symbol: 'No (Disjoint)', meaning: 'Circles MUST have zero shared interior point.' },
      ],
      whenToUse: 'Apply whenever matching 3 everyday nouns (kinship, geography, biology, professions) to a diagram.',
      whenNotToUse: 'Never stretch "Some" into "All": if even ONE counterexample exists outside, reject subset containment.',
    },
  },
  {
    id: 'vd-et-4',
    type: 'comparison',
    title: 'Disjoint Biological Sets vs Overlapping Social Roles',
    subtitle: 'Classic SSC CGL Confusion Point',
    content: {
      heroStatement: 'Check Whether One Individual Can Hold Both Roles',
      comparisonLeft: {
        title: 'Mothers, Mothers-in-Law -> Intersection',
        items: [
          'Some Mothers are Mothers-in-Law (older mothers with married children)',
          'Some Mothers are not yet Mothers-in-Law',
          'Both circles intersect partially inside Females',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Uncles, Aunts, Relatives -> Disjoint Inside',
        items: [
          'Gender-exclusive biological roles cannot overlap (No Uncle is Aunt)',
          'All Uncles and All Aunts belong inside Relatives',
          'Two separated circles inside Relatives (with space left for Cousins, Nephews)',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'vd-et-5',
    type: 'exam_trap',
    title: 'Biological Universal & Scientific Classification Traps',
    subtitle: 'Facts SSC Regularly Tests',
    content: {
      trapInsight: {
        trapName: 'Assuming Whales = Fish or Bats = Birds or Tomato = Fruit vs Vegetable',
        fallacyExplanation:
          'Candidates group Dolphins/Whales inside Fish, or Tomatoes inside Fruits-Disjoint-From-Food, or assume All Sisters are Wives. Biological taxonomy places Whales inside Mammals, Bats inside Mammals (not Birds!), and Penguins inside Birds!',
        correctReasoning:
          'Use textbook taxonomic classification: Mammals (Whales, Bats, Humans), Reptiles (Snakes, Crocodiles, Turtles), Amphibians (Frogs, Salamanders), Birds (Penguins, Ostriches).',
        howToEvade:
          'Verify scientific kingdom/class facts carefully before drawing subset circles.',
        speedRule: 'Whale = Mammal (not Fish); Bat = Mammal (not Bird); Mushroom = Fungus (not Plant).',
      },
    },
  },
  {
    id: 'vd-et-6',
    type: 'worked_example',
    title: 'Walkthrough: "Authors, Teachers, Men"',
    subtitle: 'Three-Way Intersection Analysis',
    content: {
      exampleProblem: {
        statement: 'Classify the exact Venn topology of: Authors, Teachers, Men.',
        steps: [
          {
            stepNumber: 1,
            title: 'Test Authors vs Teachers',
            explanation: 'Many Teachers write textbooks/articles (Some Authors are Teachers, and vice versa).',
          },
          {
            stepNumber: 2,
            title: 'Test both professions against Men',
            explanation: 'Some Authors are Men (others are Women); some Teachers are Men (others are Women).',
          },
          {
            stepNumber: 3,
            title: 'Verify simultaneous 3-way core',
            explanation: 'Male Teacher-Authors exist -> all three circles intersect mutually, forming 7 regions.',
          },
        ],
        finalAnswer: 'Three mutually intersecting circles.',
      },
    },
  },
  {
    id: 'vd-et-7',
    type: 'active_recall',
    title: 'Active Recall: Kinship Subset Check',
    subtitle: 'Universal vs Partial Quantifier Drill',
    content: {
      recallChallenge: {
        prompt: 'Determine the exact diagram for these three groups:',
        question: 'Triad: Mothers, Wives, Females.',
        hint: 'Are All Mothers Wives in classical SSC kinship, or Some Mothers Wives while ALL lie inside Females?',
        answer: 'Two intersecting circles (Mothers and Wives) nested wholly inside Females.',
        explanation:
          'All Mothers are Females and all Wives are Females. Single mothers exist (not wives) and childless wives exist (not mothers), while many women are both Mothers and Wives -> partial intersection inside Females.',
      },
    },
  },
  {
    id: 'vd-et-8',
    type: 'concept_summary',
    title: 'Summary: Entity Classification Rules',
    subtitle: 'Zero Ambiguity Checklist',
    content: {
      summaryData: {
        mainConcept: 'Three-Entity Pairwise Topology',
        governingRule:
          'Check (1,2), (2,3), and (1,3) for All / Some / No; never create a disjoint boundary unless simultaneous membership is strictly impossible.',
        importantExample:
          'Whales, Dogs, Mammals -> two disjoint circles (Whales, Dogs) inside outer circle (Mammals).',
        keyTakeaway:
          'Roles/hobbies usually intersect (Some); opposite sexes/distinct species stay disjoint (No); geographic containment stays nested (All).',
      },
    },
  },
];

const ENTITY_TOPOLOGY_TASKS: InteractiveTaskItem[] = [
  {
    id: 'vd-et-task-1',
    type: 'conclusion_validation',
    title: 'Classify Kinship Overlap',
    instructions: 'Select the exact topological relationship for "Brothers, Husbands, Men".',
    data: {
      statementContext: 'Triad: Brothers, Husbands, Men.',
      conclusions: [
        'Two intersecting circles (Brothers, Husbands) wholly inside Men',
        'Two disjoint circles (Brothers, Husbands) inside Men',
        'Three concentric circles (Brothers inside Husbands inside Men)',
        'Three mutually intersecting circles extending outside one another',
      ],
      options: [
        { id: 'o1', text: 'Two intersecting circles (Brothers, Husbands) wholly inside Men', isCorrect: true },
        { id: 'o2', text: 'Two disjoint circles (Brothers, Husbands) inside Men', isCorrect: false },
        { id: 'o3', text: 'Three concentric circles (Brothers inside Husbands inside Men)', isCorrect: false },
        { id: 'o4', text: 'Three mutually intersecting circles extending outside one another', isCorrect: false },
      ],
      explanation: 'All Brothers and all Husbands are Men, and a married man with siblings can be both a Brother and a Husband.',
    },
  },
  {
    id: 'vd-et-task-2',
    type: 'conclusion_validation',
    title: 'Identify Taxonomic Inclusion',
    instructions: 'Determine the relationship among "Bats, Owls, Nocturnal Animals".',
    data: {
      statementContext: 'Note: Every Owl and every Bat is a Nocturnal creature, or some bats? Classify: "Whales, Elephants, Mammals".',
      conclusions: [
        'Two disjoint circles (Whales, Elephants) wholly inside Mammals',
        'Whales outside Mammals, Elephants inside Mammals',
        'Two intersecting circles inside Mammals',
        'Three mutually disjoint circles',
      ],
      options: [
        { id: 'o1', text: 'Two disjoint circles (Whales, Elephants) wholly inside Mammals', isCorrect: true },
        { id: 'o2', text: 'Whales outside Mammals, Elephants inside Mammals', isCorrect: false },
        { id: 'o3', text: 'Two intersecting circles inside Mammals', isCorrect: false },
        { id: 'o4', text: 'Three mutually disjoint circles', isCorrect: false },
      ],
      explanation: 'Both Whales and Elephants are distinct species of Mammals.',
    },
  },
  {
    id: 'vd-et-task-3',
    type: 'fill_missing',
    title: 'Spot Partial Containment + Disjoint Third',
    instructions: 'Classify "Tables, Chairs, Furniture".',
    data: {
      sentenceWithBlank: 'Tables and Chairs form ___ inside the outer circle of Furniture.',
      missingOptions: [
        { id: 'f1', text: 'two completely disjoint circles', isCorrect: true },
        { id: 'f2', text: 'two partially overlapping circles', isCorrect: false },
        { id: 'f3', text: 'two concentric nested circles', isCorrect: false },
        { id: 'f4', text: 'one partial and one external circle', isCorrect: false },
      ],
      explanation: 'Both Tables and Chairs are items of Furniture, and no Table is a Chair.',
    },
  },
  {
    id: 'vd-et-task-4',
    type: 'match',
    title: 'Match Triad to Edge Signature',
    instructions: 'Pair each 3-entity group with its exact pairwise edge relations.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Minutes, Hours, Days', right: 'All + All + All (Concentric)' },
        { id: 'm2', left: 'Roses, Flowers, Red Objects', right: 'All(R->F), Some(R-Red), Some(F-Red)' },
        { id: 'm3', left: 'Husbands, Wives, People', right: 'No(H-W), All(H->P), All(W->P)' },
        { id: 'm4', left: 'Mercury, Gold, Oxygen', right: 'No + No + No (All Disjoint)' },
      ],
      explanation: 'Reading the 3 pairwise edges avoids all visual ambiguity.',
    },
  },
];

const ENTITY_TOPOLOGY_PRACTICE: VennDiagramSeedQuestion[] = [
  buildQuestion(
    've-q-01',
    'Logical Venn Topology',
    'easy',
    'Which Venn geometry accurately represents the relationship among: Seconds, Minutes, Hours?',
    [
      'Three concentric nested circles (Seconds inside Minutes inside Hours)',
      'Two separate circles (Seconds, Minutes) enclosed in Hours',
      'Three mutually intersecting circles',
      'Three completely separate circles',
    ],
    0,
    'Every Second is part of a Minute, and every Minute is part of an Hour -> 3 nested concentric rings.',
    ['venn-diagram', 'venn-entity-topology']
  ),
  buildQuestion(
    've-q-02',
    'Logical Venn Topology',
    'easy',
    'Which diagram represents: Carrots, Food, Furniture?',
    [
      'Carrots wholly inside Food, with Furniture completely separate',
      'Carrots partially intersecting Food, Furniture separate',
      'Carrots, Food, Furniture three mutually disjoint circles',
      'Furniture and Carrots disjoint inside Food',
    ],
    0,
    'All Carrots belong to Food, while Furniture shares zero intersection with Carrots or Food.',
    ['venn-diagram', 'venn-entity-topology']
  ),
  buildQuestion(
    've-q-03',
    'Logical Venn Topology',
    'easy',
    'Which diagram represents: Brinjals, Potatoes, Vegetables?',
    [
      'Two separate circles (Brinjals, Potatoes) wholly inside Vegetables',
      'Two intersecting circles inside Vegetables',
      'Three concentric circles',
      'Vegetables intersecting two separate circles',
    ],
    0,
    'Both Brinjals and Potatoes are distinct Vegetables with zero botanical overlap.',
    ['venn-diagram', 'venn-entity-topology']
  ),
  buildQuestion(
    've-q-04',
    'Logical Venn Topology',
    'easy',
    'Which diagram represents: Tigers, Lions, Carnivores?',
    [
      'Two separate circles (Tigers, Lions) wholly inside Carnivores',
      'Tigers inside Lions, Lions inside Carnivores',
      'Carnivores overlapping Lions, Tigers separate',
      'Three mutually disjoint circles',
    ],
    0,
    'All Tigers and all Lions are Carnivores, and no Tiger is a Lion.',
    ['venn-diagram', 'venn-entity-topology']
  ),
  buildQuestion(
    've-q-05',
    'Logical Venn Topology',
    'medium',
    'Which diagram best represents: Mothers, Sisters, Females?',
    [
      'Two partially intersecting circles (Mothers, Sisters) wholly inside Females',
      'Two completely separate circles inside Females',
      'Mothers wholly inside Sisters, both inside Females',
      'Three mutually intersecting circles extending beyond Females',
    ],
    0,
    'All Mothers and all Sisters are Females, and some women are both Mothers and Sisters -> intersecting inner rings inside Females.',
    ['venn-diagram', 'venn-entity-topology']
  ),
  buildQuestion(
    've-q-06',
    'Logical Venn Topology',
    'medium',
    'Which diagram best represents: Cows, Wild Animals, Carnivores?',
    [
      'Cows wholly separate, while Wild Animals and Carnivores intersect partially',
      'All three circles mutually intersect',
      'Wild Animals wholly inside Carnivores, Cows separate',
      'Cows and Carnivores disjoint inside Wild Animals',
    ],
    0,
    'Domestic Cows are neither Wild Animals nor Carnivores; some Wild Animals are Carnivores (lions) while others are herbivores (deer).',
    ['venn-diagram', 'venn-entity-topology']
  ),
  buildQuestion(
    've-q-07',
    'Logical Venn Topology',
    'medium',
    'Which diagram best represents: Singers, Dancers, Actors?',
    [
      'Three mutually intersecting circles',
      'Two intersecting circles with third separate',
      'Three concentric nested circles',
      'Two disjoint circles inside a third superset',
    ],
    0,
    'Some Singers are Dancers, some Dancers are Actors, some Actors are Singers, and multi-talented performers belong to all three.',
    ['venn-diagram', 'venn-entity-topology']
  ),
  buildQuestion(
    've-q-08',
    'Logical Venn Topology',
    'medium',
    'Which diagram best represents: Roses, Flowers, Red Objects?',
    [
      'Roses wholly inside Flowers; Red Objects intersects BOTH Flowers and Roses',
      'Red Objects wholly inside Roses inside Flowers',
      'Flowers inside Red Objects, Roses separate',
      'Three mutually disjoint circles',
    ],
    0,
    'All Roses are Flowers. Some Roses are Red (while white/yellow roses are not), and other Flowers/non-flowers (apples) are Red.',
    ['venn-diagram', 'venn-entity-topology']
  ),
  buildQuestion(
    've-q-09',
    'Logical Venn Topology',
    'hard',
    'Which diagram accurately captures: Fathers, Brothers, Males?',
    [
      'Two partially intersecting circles (Fathers, Brothers) wholly enclosed inside Males',
      'Two separate disjoint circles inside Males',
      'Fathers inside Brothers inside Males',
      'Brothers wholly outside Males, Fathers inside Males',
    ],
    0,
    'All Fathers and all Brothers are Males. Some Brothers are Fathers (married brothers with children), while some Fathers are only children (not brothers).',
    ['venn-diagram', 'venn-entity-topology']
  ),
  buildQuestion(
    've-q-10',
    'Logical Venn Topology',
    'hard',
    'Which diagram represents: Crocodiles, Turtles, Reptiles?',
    [
      'Two disjoint circles (Crocodiles, Turtles) wholly inside Reptiles',
      'Crocodiles inside Reptiles, Turtles outside Reptiles',
      'Two overlapping circles inside Reptiles',
      'Three separate circles',
    ],
    0,
    'Both Crocodiles and Turtles are distinct species wholly belonging to the class Reptiles.',
    ['venn-diagram', 'venn-entity-topology']
  ),
  buildQuestion(
    've-q-11',
    'Logical Venn Topology',
    'hard',
    'Which diagram accurately captures: Fathers, Sons, Physicians?',
    [
      'Sons wholly encloses Fathers (all Fathers are someone’s Sons), and Physicians partially intersects BOTH',
      'Fathers and Sons intersect partially, Physicians disjoint',
      'Fathers wholly encloses Sons, Physicians intersecting both',
      'Three completely separate circles',
    ],
    0,
    'Every Father is necessarily a male child (Son) of his parents, so Fathers lies inside Sons; Physicians includes some Fathers, some non-father Sons, and female Doctors outside Sons!',
    ['venn-diagram', 'venn-entity-topology']
  ),
  buildQuestion(
    've-q-12',
    'Logical Venn Topology',
    'hard',
    'Which diagram represents: Mercury (Liquid Metal), Metals, Non-Metals?',
    [
      'Mercury wholly inside Metals, while Non-Metals sits completely separate',
      'Mercury partially intersects Metals and Non-Metals',
      'Metals and Non-Metals intersect at Mercury',
      'Three concentric circles',
    ],
    0,
    'Mercury is strictly a Metal, while Metals and Non-Metals are mutually exclusive classes.',
    ['venn-diagram', 'venn-entity-topology']
  ),
];

const ENTITY_TOPOLOGY_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-ve-01',
    'SSC CGL Tier-I',
    2023,
    'Select the Venn relationship best representing: Women, Mothers, Engineers.',
    [
      'Mothers wholly inside Women; Engineers partially overlaps both Women and Mothers (and extends outside Women)',
      'Three mutually disjoint circles',
      'Mothers and Women disjoint inside Engineers',
      'Three concentric circles',
    ],
    0,
    'All Mothers are Women; some Women (and some Mothers) are Engineers, while male Engineers lie outside Women.',
    ['venn-diagram', 'venn-entity-topology', 'pyq']
  ),
  buildPYQ(
    'pyq-ve-02',
    'SSC CHSL Tier-I',
    2022,
    'Select the Venn relationship best representing: Penguins, Birds, Seals.',
    [
      'Penguins wholly inside Birds; Seals completely separate',
      'Penguins and Seals disjoint inside Birds',
      'Three concentric circles',
      'Penguins wholly outside Birds, intersecting Seals',
    ],
    0,
    'Penguins are flightless Birds; Seals are marine mammals completely outside Birds.',
    ['venn-diagram', 'venn-entity-topology', 'pyq']
  ),
  buildPYQ(
    'pyq-ve-03',
    'RRB NTPC CBT-1',
    2021,
    'Select the Venn relationship best representing: Bats, Eagles, Birds.',
    [
      'Eagles wholly inside Birds; Bats completely separate (since Bats are Mammals)',
      'Both Bats and Eagles inside Birds',
      'Bats and Eagles intersect inside Birds',
      'Three concentric circles',
    ],
    0,
    'Eagles are Birds, whereas Bats are flying Mammals disjoint from Birds.',
    ['venn-diagram', 'venn-entity-topology', 'pyq']
  ),
  buildPYQ(
    'pyq-ve-04',
    'SSC CGL Tier-I',
    2024,
    'Select the Venn relationship best representing: Squares, Rectangles, Polygons.',
    [
      'Three concentric circles: Squares inside Rectangles inside Polygons',
      'Squares and Rectangles disjoint inside Polygons',
      'Rectangles inside Squares inside Polygons',
      'Squares and Polygons intersecting inside Rectangles',
    ],
    0,
    'Every Square is a Rectangle (with equal sides), and every Rectangle is a 4-sided Polygon.',
    ['venn-diagram', 'venn-entity-topology', 'pyq']
  ),
];

// ─── Subtopic 2: Reverse Venn Selection (Diagram-to-Triad Matching) ───────────

const REVERSE_MAPPING_SEQUENCES: VisualSequence[] = [
  {
    id: 'vd-rm-1',
    type: 'concept_hook',
    title: 'Diagram-to-Word Reverse Matching',
    subtitle: 'Decoding Structural Clues Backwards',
    content: {
      heroStatement:
        'When an exam draws the Venn topology first and gives four word triads in the options, check every structural feature (nested circles, bridges, overlaps) to eliminate 3 decoys in seconds.',
      explanation:
        'Each geometric feature directly rules out impossible triads: nested circles require a true "All A are B" edge, whereas a bridge requires two "No" endpoints sharing one "Some" connector.',
    },
  },
  {
    id: 'vd-rm-2',
    type: 'relationship_viz',
    title: 'Four Reverse Geometry Signatures',
    subtitle: 'Reading Shapes Into Triads',
    content: {
      heroStatement: 'Identify which real-world structure corresponds uniquely to each visual silhouette.',
      diagramType: 'euler_venn',
      caseExplorer: {
        title: 'Reverse Venn Diagram Clues',
        cases: [
          {
            id: 'rm-chain-bridge',
            label: '1. Dumbbell Bridge (O—O—O)',
            badge: 'Zero Subsets!',
            rule: 'Circle B overlaps Circle A on the left and Circle C on the right, with ZERO overlap between A and C and ZERO subsets.',
            example: 'Cats, Pets, Dogs (Pets links disjoint Cats and Dogs without containing all of either).',
            color: 'navy',
          },
          {
            id: 'rm-subset-tail',
            label: '2. Nested + Overlapping',
            badge: '1 All + 2 Some',
            rule: 'Circle A sits fully inside B, and Circle C slices through BOTH B and A.',
            example: 'Mothers inside Women, Teachers cutting through Mothers and non-mother Women plus Male Teachers.',
            color: 'blue',
          },
          {
            id: 'rm-subset-one',
            label: '3. Nested + Partial Outer',
            badge: '1 All + 1 Some + 1 No',
            rule: 'Circle A sits wholly inside B, while Circle C overlaps B WITHOUT touching inner circle A.',
            example: 'Sparrows wholly inside Birds, with Flightless Creatures overlapping other Birds (Penguins/Ostriches) plus insects.',
            color: 'emerald',
          },
          {
            id: 'rm-outer-pair',
            label: '4. Disjoint Pair + External',
            badge: '1 All? No — 3-Way Separate or 1+2 Split',
            rule: 'One circle encloses one subset wholly, while the third circle remains isolated outside both.',
            example: 'India inside Asia, with France completely separate outside Asia.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'vd-rm-3',
    type: 'formula_rule',
    title: 'Fast Decoy Elimination Checklist',
    subtitle: 'Reverse Matching Filter',
    content: {
      heroStatement: 'Match Edges In Descending Order of Strictness: ALL -> NO -> SOME',
      governingFormula: 'Zero Nested Rings? Eliminate any Triad Containing "All A are B"',
      formulaVariables: [
        { symbol: 'Rule 1 (Subset Count)', meaning: 'Count how many circles lie strictly inside another circle.' },
        { symbol: 'Rule 2 (Disjoint Pairs)', meaning: 'Count pairs with zero shared interior.' },
        { symbol: 'Rule 3 (Triple Overlap)', meaning: 'Check whether an actual region belongs to all 3 circles simultaneously.' },
      ],
      whenToUse: 'Use whenever the prompt provides a diagram description and asks which triad of classes matches it.',
      whenNotToUse: 'Never stop at 1 matching pair — confirm all 3 pairwise links hold cleanly.',
    },
  },
  {
    id: 'vd-rm-4',
    type: 'comparison',
    title: 'Three-In-A-Row vs Triangle Overlap',
    subtitle: 'Subtle Visual Distinction',
    content: {
      heroStatement: 'Check Whether A and C Touch Directly',
      comparisonLeft: {
        title: 'Linear Chain Overlap (A-B-C)',
        items: [
          'A overlaps B, B overlaps C, but A and C do NOT touch',
          'Means No A is C is mandatory',
          'Example: Males (A), Doctors (B), Females (C)',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Triangular Trio Overlap',
        items: [
          'Every pair (AB, BC, AC) shares an interior intersection',
          'Contains a central triple core A ∩ B ∩ C',
          'Example: Lawyers, Teachers, Graduates (or Singers, Writers, Women)',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'vd-rm-5',
    type: 'exam_trap',
    title: 'Mistaking Partial Containment for Complete Subset',
    subtitle: 'Reverse Screening Error',
    content: {
      trapInsight: {
        trapName: 'Confusing "Pets - Cats - Dogs" (Partial vs Subset)',
        fallacyExplanation:
          'Students imagine "All Cats are Pets", overlooking wild/feral cats! In fact only SOME Cats are Pets and only SOME Dogs are Pets, forming the iconic dumbbell bridge rather than two nested circles inside Pets.',
        correctReasoning:
          'Ask: Does ANY wild/stray exception exist outside the proposed superset? If yes, draw an overlap rather than full containment.',
        howToEvade:
          'Test "Are ALL X Y?" literally with wild/outlier counterexamples (e.g., stray dogs vs pets, green apples vs red things).',
        speedRule: 'Biological species are subsets of Kingdoms/Classes ("All Tigers are Animals"), NEVER of human utilities ("Some Dogs are Pets").',
      },
    },
  },
  {
    id: 'vd-rm-6',
    type: 'worked_example',
    title: 'Walkthrough: Choosing Triad for Linear Bridge',
    subtitle: 'Pruning 4 Options Rapidly',
    content: {
      exampleProblem: {
        statement:
          'Target Geometry: Two separate circles X and Z are each partially intersected by middle circle Y (zero subsets). Pick matching triad: (A) Fathers, Brothers, Sisters (B) Boys, Students, Girls (C) Tigers, Lions, Animals (D) Doctors, Engineers, Lawyers.',
        steps: [
          {
            stepNumber: 1,
            title: 'Eliminate options with "All" subsets or zero overlaps',
            explanation: '(C) has Tigers/Lions wholly inside Animals -> rejected.',
          },
          {
            stepNumber: 2,
            title: 'Check pairwise overlaps on (A) and (D)',
            explanation: '(D) assumes Doctors/Engineers/Lawyers either separate or triple-overlap, not symmetric bridge. (A) has Brothers wholly disjoint from Sisters, while Fathers overlaps Brothers ONLY (not Sisters!) -> fails double overlap.',
          },
          {
            stepNumber: 3,
            title: 'Verify (B) Boys, Students, Girls',
            explanation: 'Boys (X) and Girls (Z) are mutually disjoint; Students (Y) intersects Boys (schoolboys) and Girls (schoolgirls) without containing all of either (pre-schoolers exist).',
          },
        ],
        finalAnswer: '(B) Boys, Students, Girls.',
      },
    },
  },
  {
    id: 'vd-rm-7',
    type: 'active_recall',
    title: 'Active Recall: Subset + Exclusive Overlap',
    subtitle: 'Verify Zero Triple Core',
    content: {
      recallChallenge: {
        prompt: 'Which triad matches: Circle A wholly inside B, while Circle C overlaps B ONLY (zero overlap with A)?',
        question: 'Compare "Sparrows, Birds, Flightless Creatures" vs "Mothers, Women, Doctors".',
        answer: 'Sparrows, Birds, Flightless Creatures.',
        explanation:
          'All Sparrows sit inside Birds, and Sparrows can fly (zero overlap with Flightless Creatures), while some non-sparrow Birds (Ostriches, Penguins) ARE Flightless Creatures along with non-birds (ants, worms)!',
      },
    },
  },
  {
    id: 'vd-rm-8',
    type: 'concept_summary',
    title: 'Summary: Reverse Diagram Mapping',
    subtitle: '4-Option Pruning Speed',
    content: {
      summaryData: {
        mainConcept: 'Silhouette-to-Concept Reverse Elimination',
        governingRule: 'Use nested counts, disjoint locks, and wild/stray counterexamples to separate "All" from "Some".',
        importantExample: 'Boys–Students–Girls matches the linear X–Y–Z dumbbell bridge cleanly.',
        keyTakeaway: 'One counterexample turns a supposed subset into a partial overlap.',
      },
    },
  },
];

const REVERSE_MAPPING_TASKS: InteractiveTaskItem[] = [
  {
    id: 'vd-rm-task-1',
    type: 'conclusion_validation',
    title: 'Match Linear Bridge (A-B-C)',
    instructions: 'Find the triad where A & C are disjoint while B overlaps both without containing either wholly.',
    data: {
      statementContext: 'Geometry: Left (A) and Right (C) never touch; Middle (B) intersects both A and C partially.',
      conclusions: [
        'Men, Married Persons, Women',
        'Wheat, Crops, Maize',
        'Fathers, Doctors, Surgeons',
        'Hours, Minutes, Kilograms',
      ],
      options: [
        { id: 'o1', text: 'Men, Married Persons, Women', isCorrect: true },
        { id: 'o2', text: 'Wheat, Crops, Maize', isCorrect: false },
        { id: 'o3', text: 'Fathers, Doctors, Surgeons', isCorrect: false },
        { id: 'o4', text: 'Hours, Minutes, Kilograms', isCorrect: false },
      ],
      explanation: 'Men and Women are disjoint; Married Persons intersects some Men and some Women.',
    },
  },
  {
    id: 'vd-rm-task-2',
    type: 'conclusion_validation',
    title: 'Match Concentric + External Intersector',
    instructions: 'Select the triad for: Circle A inside Circle B, and Circle C cuts BOTH A and B.',
    data: {
      statementContext: 'Geometry: A ⊂ B, while C intersects both A and (B \\ A) and extends outside B.',
      conclusions: [
        'Politicians, Citizens, Graduates (Assuming all Politicians are Citizens)',
        'Cats, Dogs, Mammals',
        'Squares, Triangles, Shapes',
        'Asia, Europe, Oceans',
      ],
      options: [
        { id: 'o1', text: 'Politicians, Citizens, Graduates (Assuming all Politicians are Citizens)', isCorrect: true },
        { id: 'o2', text: 'Cats, Dogs, Mammals', isCorrect: false },
        { id: 'o3', text: 'Squares, Triangles, Shapes', isCorrect: false },
        { id: 'o4', text: 'Asia, Europe, Oceans', isCorrect: false },
      ],
      explanation: 'Or more universally: Mothers inside Females, Graduates intersecting Mothers, non-mother Females, and Males.',
    },
  },
  {
    id: 'vd-rm-task-3',
    type: 'fill_missing',
    title: 'Check Subset Counterexample',
    instructions: 'Determine why "Dogs, Pets, Cats" forms a bridge rather than nested circles inside Pets.',
    data: {
      sentenceWithBlank: '"Dogs, Pets, Cats" does NOT nest wholly inside Pets because ___ exist.',
      missingOptions: [
        { id: 'f1', text: 'stray/feral dogs and cats that are not pets', isCorrect: true },
        { id: 'f2', text: 'dogs that belong to the cat family', isCorrect: false },
        { id: 'f3', text: 'pets that are plants rather than animals', isCorrect: false },
        { id: 'f4', text: 'animals with identical lifespans', isCorrect: false },
      ],
      explanation: 'Stray/feral dogs and cats sit outside Pets, while non-dog/cat pets (parrots, rabbits) sit outside both species.',
    },
  },
  {
    id: 'vd-rm-task-4',
    type: 'match',
    title: 'Match Visual Description to Example Triad',
    instructions: 'Pair each diagram silhouette with its exact real-world triad.',
    data: {
      matchPairs: [
        { id: 'm1', left: '1 ring inside 1 outer + 1 outside ring', right: 'Jaipur, India, France' },
        { id: 'm2', left: '2 overlapping rings inside 1 outer ring', right: 'Nephews, Brothers, Males' },
        { id: 'm3', left: '3 concentric rings', right: 'Patna, Bihar, India' },
        { id: 'm4', left: '3 separate non-touching rings', right: 'Bus, Train, Bicycle' },
      ],
      explanation: 'Inspecting subset depth and overlap directly isolates the unique triad.',
    },
  },
];

const REVERSE_MAPPING_PRACTICE: VennDiagramSeedQuestion[] = [
  buildQuestion(
    'vr-q-01',
    'Reverse Diagram Mapping',
    'easy',
    'Diagram features THREE nested concentric circles. Which set of classes matches?',
    [
      'Lucknow, Uttar Pradesh, India',
      'Delhi, Mumbai, India',
      'Apples, Fruits, Vegetables',
      'Fathers, Teachers, Men',
    ],
    0,
    'Lucknow is inside Uttar Pradesh, which is inside India -> three concentric circles.',
    ['venn-diagram', 'venn-reverse-mapping']
  ),
  buildQuestion(
    'vr-q-02',
    'Reverse Diagram Mapping',
    'easy',
    'Diagram features TWO separate disjoint circles inside ONE larger enclosing circle. Which triad matches?',
    [
      'Tables, Chairs, Furniture',
      'Fathers, Brothers, Men',
      'Cats, Dogs, Pets',
      'Graduates, Athletes, Singers',
    ],
    0,
    'All Tables and all Chairs belong inside Furniture while having zero mutual overlap.',
    ['venn-diagram', 'venn-reverse-mapping']
  ),
  buildQuestion(
    'vr-q-03',
    'Reverse Diagram Mapping',
    'easy',
    'Diagram shows ONE circle wholly inside a second circle, and a THIRD circle completely disconnected outside both. Which triad fits?',
    [
      'Oxygen, Gases, Solids',
      'Mothers, Women, Doctors',
      'Cats, Pets, Dogs',
      'Kilometers, Meters, Time',
    ],
    0,
    'Oxygen (at standard conditions) is wholly inside Gases, while Solids sits disjoint outside Gases.',
    ['venn-diagram', 'venn-reverse-mapping']
  ),
  buildQuestion(
    'vr-q-04',
    'Reverse Diagram Mapping',
    'easy',
    'Diagram shows THREE mutually separated disjoint circles with zero shared points. Which triad matches?',
    [
      'Gold, Oxygen, Mercury',
      'Potatoes, Vegetables, Edible Roots',
      'Dogs, Pets, Cats',
      'Doctors, Human Beings, Fathers',
    ],
    0,
    'Gold (solid non-liquid non-gas element), Oxygen (gas), and Mercury (liquid metal) — or Gold, Silver, Diamond — are mutually disjoint.',
    ['venn-diagram', 'venn-reverse-mapping']
  ),
  buildQuestion(
    'vr-q-05',
    'Reverse Diagram Mapping',
    'medium',
    'Diagram has two disjoint circles A and C connected by a middle circle B intersecting BOTH partially. Which matches?',
    [
      'Males, Graduates, Females',
      'Squares, Rhombuses, Quadrilaterals',
      'Lions, Tigers, Carnivores',
      'Mothers, Wives, Sisters',
    ],
    0,
    'Males and Females are disjoint; Graduates intersects some Males and some Females without containing all of either.',
    ['venn-diagram', 'venn-reverse-mapping']
  ),
  buildQuestion(
    'vr-q-06',
    'Reverse Diagram Mapping',
    'medium',
    'Diagram has Circle A inside Circle B, and Circle C cutting across BOTH A and B (also extending outside B). Pick the matching triad:',
    [
      'Sisters, Females, Musicians',
      'Pigeons, Birds, Dogs',
      'Wheat, Grains, Rice',
      'Fathers, Mothers, Teachers',
    ],
    0,
    'All Sisters are inside Females; Musicians overlaps Sisters (female musician siblings), other Females, and Male musicians outside Females.',
    ['venn-diagram', 'venn-reverse-mapping']
  ),
  buildQuestion(
    'vr-q-07',
    'Reverse Diagram Mapping',
    'medium',
    'Diagram features THREE pairwise intersecting circles with a non-empty 3-way center. Which matches?',
    [
      'Swimmers, Cyclists, Students',
      'Mothers, Fathers, Children',
      'Tables, Wood, Plastics',
      'Frogs, Amphibians, Snakes',
    ],
    0,
    'Students can both Swim and Cycle simultaneously, and adults outside school can too -> all 7 regions exist.',
    ['venn-diagram', 'venn-reverse-mapping']
  ),
  buildQuestion(
    'vr-q-08',
    'Reverse Diagram Mapping',
    'medium',
    'Diagram shows two intersecting circles enclosed completely inside a third outer ring. Pick the triad:',
    [
      'Nephews, Uncles, Males',
      'Cats, Dogs, Animals',
      'Professors, Researchers, Authors',
      'Brinjals, Apples, Fruits',
    ],
    0,
    'Every Nephew and every Uncle is Male, and many men are simultaneously someone’s Nephew and someone’s Uncle -> intersecting inner rings inside Males.',
    ['venn-diagram', 'venn-reverse-mapping']
  ),
  buildQuestion(
    'vr-q-09',
    'Reverse Diagram Mapping',
    'hard',
    'Diagram shows Circle A strictly inside Circle B, while Circle C partially overlaps B WITHOUT ever entering A. Pick the matching triad:',
    [
      'Sparrows, Birds, Flightless Animals',
      'Mothers, Females, Musicians',
      'Lions, Tigers, Animals',
      'Lawyers, Humans, Graduates',
    ],
    0,
    'All Sparrows are inside Birds and can fly (zero overlap with Flightless Animals), while Flightless Animals overlaps other Birds (Penguins, Ostriches) plus non-bird animals.',
    ['venn-diagram', 'venn-reverse-mapping']
  ),
  buildQuestion(
    'vr-q-10',
    'Reverse Diagram Mapping',
    'hard',
    'Diagram has Circle A inside B inside C? No — Circle A sits inside Circle B, and B partially overlaps Circle C (with A and C disjoint). Pick an example:',
    [
      'Earthworms, Invertebrates, Aquatic Animals',
      'Mothers, Women, Doctors',
      'Pencils, Pens, Stationery',
      'Months, Years, Decades',
    ],
    0,
    'Earthworms are strictly terrestrial Invertebrates (not Aquatic), whereas Aquatic Animals includes non-earthworm Invertebrates (octopus, jellyfish) plus vertebrates (fish).',
    ['venn-diagram', 'venn-reverse-mapping']
  ),
  buildQuestion(
    'vr-q-11',
    'Reverse Diagram Mapping',
    'hard',
    'Diagram shows TWO concentric circles (A inside B), while Circle C is wholly inside B and disjoint from A. Which triad matches?',
    [
      'Fathers, Humans, Mothers',
      'Mothers, Sisters, Women',
      'Teachers, Men, Authors',
      'Days, Weeks, Hours',
    ],
    0,
    'Both Fathers and Mothers sit completely inside Humans while having zero overlap with each other.',
    ['venn-diagram', 'venn-reverse-mapping']
  ),
  buildQuestion(
    'vr-q-12',
    'Reverse Diagram Mapping',
    'hard',
    'Diagram has a single inner circle A enclosed in B, and C intersecting B ONLY? Wait — Circle A intersects Circle B, while C lies wholly outside A and overlaps B partially! Check carefully:',
    [
      'Vegetarians, Students, Non-Vegetarians',
      'Whales, Fish, Mammals',
      'Men, Women, Mothers',
      'Seconds, Hours, Days',
    ],
    0,
    'Vegetarians (A) and Non-Vegetarians (C) never intersect, while Students (B) intersects both Vegetarians and Non-Vegetarians.',
    ['venn-diagram', 'venn-reverse-mapping']
  ),
];

// Clean up prompt text of vr-q-12 to remove scratch note!
REVERSE_MAPPING_PRACTICE[11] = buildQuestion(
  'vr-q-12',
  'Reverse Diagram Mapping',
  'hard',
  'Diagram shows two disjoint outer circles A and C bridged by a central intersecting circle B (A ∩ C = empty). Which triad matches?',
  [
    'Vegetarians, Students, Non-Vegetarians',
    'Whales, Fish, Mammals',
    'Men, Women, Mothers',
    'Seconds, Hours, Days',
  ],
  0,
  'Vegetarians and Non-Vegetarians are disjoint classes, both partially intersected by Students.',
  ['venn-diagram', 'venn-reverse-mapping']
);

const REVERSE_MAPPING_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-vr-01',
    'SSC CGL Tier-I',
    2022,
    'Identify the triad represented by TWO intersecting circles wholly enclosed within ONE outer circle:',
    [
      'Husbands, Fathers, Males',
      'Cats, Dogs, Pets',
      'Sisters, Mothers, Men',
      'Tables, Chairs, Furniture',
    ],
    0,
    'All Husbands and all Fathers are Males, and most Fathers are Husbands (while bachelors/childless husbands leave non-overlapping wings).',
    ['venn-diagram', 'venn-reverse-mapping', 'pyq']
  ),
  buildPYQ(
    'pyq-vr-02',
    'SSC MTS',
    2023,
    'Identify the triad represented by TWO separate disjoint circles bridged across the middle by a THIRD circle (zero subsets):',
    [
      'Men, Voters, Women',
      'Kilograms, Grams, Weight',
      'Apples, Oranges, Fruits',
      'Authors, Singers, Painters',
    ],
    0,
    'Men and Women are disjoint circles; Voters partially intersects both (since minors sit outside Voters).',
    ['venn-diagram', 'venn-reverse-mapping', 'pyq']
  ),
  buildPYQ(
    'pyq-vr-03',
    'RRB Group-D',
    2022,
    'Identify the triad matching ONE small circle inside a medium circle, which sits inside a large outer circle:',
    [
      'Crows, Birds, Animals',
      'Cows, Goats, Herbivores',
      'Apples, Mangoes, Fruits',
      'Actors, Dancers, Singers',
    ],
    0,
    'Every Crow is a Bird, and every Bird is an Animal -> three concentric circles.',
    ['venn-diagram', 'venn-reverse-mapping', 'pyq']
  ),
  buildPYQ(
    'pyq-vr-04',
    'SSC CHSL Tier-I',
    2023,
    'Identify the triad matching: Inner circle A wholly inside B, with C intersecting both A and B while extending outside B:',
    [
      'Widows, Women, Government Employees',
      'Cows, Herbivores, Tigers',
      'Hours, Minutes, Seconds',
      'Tables, Doors, Wood',
    ],
    0,
    'All Widows are Women, and Government Employees includes some Widows, other non-widow Women, plus Men outside Women.',
    ['venn-diagram', 'venn-reverse-mapping', 'pyq']
  ),
];

// ─── Subtopic 3: Geometric Region Counting (Triangles, Squares, Circles) ──────

const GEOMETRIC_REGION_SEQUENCES: VisualSequence[] = [
  {
    id: 'vd-gr-1',
    type: 'concept_hook',
    title: 'Multi-Shape Data Matrix Extraction',
    subtitle: 'Reading Exact Regions Without Slip-Ups',
    content: {
      heroStatement:
        'In SSC CGL geometric Venn diagrams (Triangles, Squares, Rectangles, Circles), every number sits inside a unique combination of shapes. The single deciding word in the question is "ONLY".',
      explanation:
        'Adding an unwanted triple-core or dropping it wrongly causes 90% of arithmetic slips in region counting. Learn to list the shape-filter mask first.',
    },
  },
  {
    id: 'vd-gr-2',
    type: 'relationship_viz',
    title: 'Four Region-Mask Query Types',
    subtitle: 'Shape Inclusion & Exclusion Rules',
    content: {
      heroStatement: 'Inspect how wording maps straight to shape inclusion and exclusion filters.',
      diagramType: 'euler_venn',
      caseExplorer: {
        title: 'Geometric Query Masks',
        cases: [
          {
            id: 'gr-only-two',
            label: '1. "A and B ONLY"',
            badge: 'Strict Exclusion Mask',
            rule: 'Sum ONLY regions belonging to shapes A and B while lying STRICTLY OUTSIDE every other shape (C, D).',
            example: '"Employed Graduates ONLY" = (Employed ∩ Graduates) \\ Rural.',
            color: 'navy',
          },
          {
            id: 'gr-both-total',
            label: '2. "Both A and B" / "Who are A & B"',
            badge: 'Inclusive Sum',
            rule: 'When "only" / "not C" is absent, include EVERY region inside BOTH A and B (including the 3-way core!).',
            example: '"Employed Graduates" = (Emp ∩ Grad only) + (Emp ∩ Grad ∩ Rural).',
            color: 'blue',
          },
          {
            id: 'gr-but-not',
            label: '3. "A, but NOT C"',
            badge: 'Single Negation Mask',
            rule: 'Stay inside shape A, stay completely outside shape C, and INCLUDE regions inside neutral shape B!',
            example: '"Graduates who are NOT Urban" = Graduates_only + (Graduates ∩ Athletes only).',
            color: 'emerald',
          },
          {
            id: 'gr-exactly-one',
            label: '4. "Only ONE Attribute"',
            badge: 'Pure Wings Sum',
            rule: 'Add the pure non-overlapping outer sections of each shape where membership count equals exactly 1.',
            example: 'Pure A only + Pure B only + Pure C only.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'vd-gr-3',
    type: 'formula_rule',
    title: 'The Shape Bitmask Verification Method',
    subtitle: 'Zero-Error Filtering Across 4 Shapes',
    content: {
      heroStatement: 'Assign Each Required Attribute (+), Forbidden Attribute (-), Neutral (?)',
      governingFormula: 'Valid Regions = All Pieces Matching Every (+) and Zero (-)',
      formulaVariables: [
        { symbol: 'Word "ONLY"', meaning: 'Marks ALL unmentioned shapes as forbidden (-).' },
        { symbol: '"X and Y"', meaning: 'Marks X (+) and Y (+); leaves unmentioned Z as neutral (?).' },
        { symbol: '"Not Z"', meaning: 'Explicitly marks Z as forbidden (-).' },
      ],
      whenToUse: 'Use across 3-shape and 4-shape geometric diagrams containing 7 to 14 distinct numbered cells.',
      whenNotToUse: 'Never guess whether an unmentioned shape is included — use the Presence of "ONLY" rule strictly.',
    },
  },
  {
    id: 'vd-gr-4',
    type: 'comparison',
    title: 'How One Word Changes the Answer',
    subtitle: 'Classic SSC Comparison',
    content: {
      heroStatement: 'Circle = Doctors (D), Triangle = Players (P), Square = Rural (R)',
      comparisonLeft: {
        title: '"How many Doctors are Players ONLY?"',
        items: [
          'Must be in D (+), inside P (+), OUTSIDE R (-)',
          'Takes ONLY the pure D ∩ P region',
          'Excludes Rural Doctor-Players',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: '"How many Doctors are also Players?"',
        items: [
          'Must be in D (+), inside P (+); R is neutral (?)',
          'Adds (D ∩ P only) PLUS (D ∩ P ∩ R)',
          'Both urban and rural Doctor-Players count',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'vd-gr-5',
    type: 'exam_trap',
    title: 'Overlooking Secondary Neutral Intersections',
    subtitle: 'Hidden Sub-Regions in 4-Shape Diagrams',
    content: {
      trapInsight: {
        trapName: 'Forgetting Neutral Cross-Overlaps on "A but not C" Questions',
        fallacyExplanation:
          'When asked "How many Graduates (Circle) are NOT Employed (Square)?", students grab ONLY the pure Graduates slice and forget the slice inside Graduates ∩ Urban (Triangle) that lies outside Employed!',
        correctReasoning:
          'Any shape NOT forbidden by "only" or "not" contributes every overlapping sub-region that satisfies the required constraints.',
        howToEvade:
          'Scan every numbered region inside the target circle one-by-one and cross out only the pieces sitting inside the forbidden shape.',
        speedRule: 'Cross out the forbidden shape completely first, then sum ALL remaining numbers inside the target shape!',
      },
    },
  },
  {
    id: 'vd-gr-6',
    type: 'worked_example',
    title: 'Walkthrough: Region Table Extraction',
    subtitle: '3-Shape Disjoint Regions',
    content: {
      exampleProblem: {
        statement:
          'Circle (C)=Urban, Triangle (T)=Graduates, Square (S)=Bankers. Disjoint counts: C_only=14, T_only=18, S_only=9, C∩T only=7, T∩S only=6, C∩S only=5, C∩T∩S=4. Find Urban Bankers who are NOT Graduates, and Total Graduates who are Bankers.',
        steps: [
          {
            stepNumber: 1,
            title: 'Urban (C) Bankers (S) NOT Graduates (T)',
            explanation: 'C (+) and S (+), T (-). Unique matching piece is C∩S only = 5.',
          },
          {
            stepNumber: 2,
            title: 'Total Graduates (T) who are Bankers (S)',
            explanation: 'T (+) and S (+), C (?). Sums T∩S only (6) + C∩T∩S (4) = 10.',
          },
        ],
        finalAnswer: '5 (not Graduates) and 10 (all Graduate Bankers).',
      },
    },
  },
  {
    id: 'vd-gr-7',
    type: 'active_recall',
    title: 'Active Recall: Double Exclusion Check',
    subtitle: 'Neutral vs Forbidden Attribute',
    content: {
      recallChallenge: {
        prompt: 'From the same dataset (C=Urban, T=Graduates, S=Bankers: C_only=14, C∩T_only=7, C∩S_only=5, C∩T∩S=4):',
        question: 'How many Urban residents are NOT Bankers?',
        answer: '21.',
        explanation:
          'Must sit inside Urban (C) and OUTSIDE Bankers (S). Both C_only (14) and C∩T_only (7) satisfy this -> 14 + 7 = 21.',
      },
    },
  },
  {
    id: 'vd-gr-8',
    type: 'concept_summary',
    title: 'Summary: Geometric Region Reading',
    subtitle: 'Mask Before Adding',
    content: {
      summaryData: {
        mainConcept: 'Attribute Bitmask Filtering Over Disjoint Regions',
        governingRule:
          'Mark required shapes (+), excluded shapes (-), and unmentioned non-"only" shapes as neutral (?).',
        importantExample:
          '"Graduates who are Rural" adds (G∩R only) + (G∩R∩Employed); adding "ONLY" drops the triple overlap.',
        keyTakeaway:
          'Never skip neutral adjacent intersections unless excluded explicitly.',
      },
    },
  },
];

const GEOMETRIC_REGION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'vd-gr-task-1',
    type: 'conclusion_validation',
    title: 'Apply "ONLY" Filter',
    instructions: 'Find the count matching "Triangle and Circle ONLY" (outside Square).',
    data: {
      statementContext:
        'Regions: Tri_only=10, Tri∩Cir only=8, Tri∩Sq only=5, Tri∩Cir∩Sq=3, Cir_only=12.',
      conclusions: ['8', '11', '13', '18'],
      options: [
        { id: 'o1', text: '8', isCorrect: true },
        { id: 'o2', text: '11', isCorrect: false },
        { id: 'o3', text: '13', isCorrect: false },
        { id: 'o4', text: '18', isCorrect: false },
      ],
      explanation: 'Word "ONLY" excludes Square (3), leaving Tri∩Cir only = 8.',
    },
  },
  {
    id: 'vd-gr-task-2',
    type: 'conclusion_validation',
    title: 'Apply Inclusive "Both X and Y" Rule',
    instructions: 'Find how many belong to BOTH Triangle and Circle (Square neutral).',
    data: {
      statementContext:
        'Regions: Tri_only=10, Tri∩Cir only=8, Tri∩Sq only=5, Tri∩Cir∩Sq=3, Cir_only=12.',
      conclusions: ['11', '8', '16', '26'],
      options: [
        { id: 'o1', text: '11', isCorrect: true },
        { id: 'o2', text: '8', isCorrect: false },
        { id: 'o3', text: '16', isCorrect: false },
        { id: 'o4', text: '26', isCorrect: false },
      ],
      explanation: 'Includes Tri∩Cir only (8) + Tri∩Cir∩Sq (3) = 11.',
    },
  },
  {
    id: 'vd-gr-task-3',
    type: 'fill_missing',
    title: 'Neutral Wing Summation',
    instructions: 'Calculate items in Circle that are NOT inside Triangle.',
    data: {
      sentenceWithBlank:
        'Given Cir_only=12, Cir∩Sq_only=7, Tri∩Cir_only=8, and Tri∩Cir∩Sq=3, items in Circle NOT in Triangle total ___ .',
      missingOptions: [
        { id: 'f1', text: '19', isCorrect: true },
        { id: 'f2', text: '12', isCorrect: false },
        { id: 'f3', text: '27', isCorrect: false },
        { id: 'f4', text: '22', isCorrect: false },
      ],
      explanation: 'Circle outside Triangle sums Cir_only (12) + Cir∩Sq_only (7) = 19.',
    },
  },
  {
    id: 'vd-gr-task-4',
    type: 'match',
    title: 'Match Prompt Phrase to Bitmask',
    instructions: 'Pair each geometric query with the exact sub-regions it includes.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Doctors who are Musicians', right: 'D∩M only + D∩M∩Urban' },
        { id: 'm2', left: 'Doctors who are ONLY Musicians', right: 'D∩M only' },
        { id: 'm3', left: 'Doctors who are NOT Urban', right: 'D only + D∩M only' },
        { id: 'm4', left: 'At least two attributes', right: 'All 2-way pairs + All 3-way core' },
      ],
      explanation: 'Separating exclusive vs inclusive phrasing ensures zero off-by-core mistakes.',
    },
  },
];

const REGION_DATASET_1 =
  'In a survey diagram: Circle (C) = Musicians, Triangle (T) = Teachers, Rectangle (R) = Urban Residents.\nExact disjoint region counts: C_only = 16, T_only = 12, R_only = 20, C∩T_only = 9, T∩R_only = 7, C∩R_only = 5, C∩T∩R = 4.';

const REGION_DATASET_2 =
  'In a 4-shape school diagram: Circle (A) = Swimmers, Square (B) = Runners, Triangle (C) = Cyclists, Rectangle (D) = Chess Players.\nDisjoint region counts: A_only = 10, B_only = 8, C_only = 11, D_only = 9, A∩B_only = 6, B∩C_only = 5, C∩D_only = 4, A∩C_only = 3, A∩B∩C_only = 2, B∩C∩D_only = 7, A∩B∩C∩D = 1.';

const GEOMETRIC_REGION_PRACTICE: VennDiagramSeedQuestion[] = [
  buildQuestion(
    'vg-q-01',
    'Geometric Region Counting',
    'easy',
    `${REGION_DATASET_1}\nHow many Teachers are Musicians ONLY?`,
    ['9', '13', '16', '20'],
    0,
    'Teachers (T) and Musicians (C) ONLY excludes Urban (R), yielding C∩T_only = 9.',
    ['venn-diagram', 'venn-region-counting']
  ),
  buildQuestion(
    'vg-q-02',
    'Geometric Region Counting',
    'easy',
    `${REGION_DATASET_1}\nHow many Musicians are also Teachers?`,
    ['13', '9', '16', '25'],
    0,
    'Without "only", include both C∩T_only (9) and C∩T∩R (4) -> 9 + 4 = 13.',
    ['venn-diagram', 'venn-region-counting']
  ),
  buildQuestion(
    'vg-q-03',
    'Geometric Region Counting',
    'easy',
    `${REGION_DATASET_1}\nHow many Urban Residents are Teachers, NOT Musicians?`,
    ['7', '11', '12', '27'],
    0,
    'Inside T and R, outside C -> T∩R_only = 7.',
    ['venn-diagram', 'venn-region-counting']
  ),
  buildQuestion(
    'vg-q-04',
    'Geometric Region Counting',
    'easy',
    `${REGION_DATASET_1}\nWhat is the total number of people having ONLY ONE attribute?`,
    ['48', '36', '28', '52'],
    0,
    'Single-attribute wings = C_only (16) + T_only (12) + R_only (20) = 48.',
    ['venn-diagram', 'venn-region-counting']
  ),
  buildQuestion(
    'vg-q-05',
    'Geometric Region Counting',
    'medium',
    `${REGION_DATASET_1}\nHow many Teachers are NOT Urban Residents?`,
    ['21', '12', '25', '19'],
    0,
    'Teachers (T) outside Urban (R) = T_only (12) + C∩T_only (9) = 21.',
    ['venn-diagram', 'venn-region-counting']
  ),
  buildQuestion(
    'vg-q-06',
    'Geometric Region Counting',
    'medium',
    `${REGION_DATASET_1}\nHow many people belong to AT LEAST TWO categories?`,
    ['25', '21', '19', '29'],
    0,
    'At least two = C∩T_only (9) + T∩R_only (7) + C∩R_only (5) + C∩T∩R (4) = 25.',
    ['venn-diagram', 'venn-region-counting']
  ),
  buildQuestion(
    'vg-q-07',
    'Geometric Region Counting',
    'medium',
    `${REGION_DATASET_1}\nWhat is the total number of Musicians in the diagram?`,
    ['34', '25', '30', '29'],
    0,
    'Total Circle (C) = 16 + 9 + 5 + 4 = 34.',
    ['venn-diagram', 'venn-region-counting']
  ),
  buildQuestion(
    'vg-q-08',
    'Geometric Region Counting',
    'medium',
    `${REGION_DATASET_1}\nFind the ratio of (Urban Musicians who are NOT Teachers) to (Musicians who possess ALL three traits):`,
    ['5 : 4', '9 : 4', '4 : 5', '5 : 9'],
    0,
    'C∩R_only = 5 and C∩T∩R = 4, giving ratio 5 : 4.',
    ['venn-diagram', 'venn-region-counting']
  ),
  buildQuestion(
    'vg-q-09',
    'Geometric Region Counting',
    'hard',
    `${REGION_DATASET_2}\nHow many Students are Swimmers (A) and Cyclists (C) simultaneously?`,
    ['6', '3', '5', '13'],
    0,
    'All regions inside both A and C: A∩C_only (3) + A∩B∩C_only (2) + A∩B∩C∩D (1) = 6.',
    ['venn-diagram', 'venn-region-counting']
  ),
  buildQuestion(
    'vg-q-10',
    'Geometric Region Counting',
    'hard',
    `${REGION_DATASET_2}\nHow many Runners (B) are ALSO Cyclists (C) but NOT Chess Players (D)?`,
    ['7', '5', '12', '8'],
    0,
    'Inside B and C, outside D -> B∩C_only (5) + A∩B∩C_only (2) = 7.',
    ['venn-diagram', 'venn-region-counting']
  ),
  buildQuestion(
    'vg-q-11',
    'Geometric Region Counting',
    'hard',
    `${REGION_DATASET_2}\nHow many students play EXACTLY THREE of the four activities?`,
    ['9', '10', '8', '7'],
    0,
    'Pure 3-way regions = A∩B∩C_only (2) + B∩C∩D_only (7) = 9 (excludes 4-way core 1).',
    ['venn-diagram', 'venn-region-counting']
  ),
  buildQuestion(
    'vg-q-12',
    'Geometric Region Counting',
    'hard',
    `${REGION_DATASET_2}\nHow many students are NOT Chess Players (D) and play AT LEAST TWO other sports?`,
    ['16', '23', '14', '17'],
    0,
    'Exclude all D regions; sum multi-sport among A, B, C: A∩B_only (6) + B∩C_only (5) + A∩C_only (3) + A∩B∩C_only (2) = 16.',
    ['venn-diagram', 'venn-region-counting']
  ),
];

const GEOMETRIC_REGION_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-vg-01',
    'SSC CGL Tier-I',
    2023,
    'Triangle = Artists (A), Circle = Doctors (D), Square = Mothers (M).\nDisjoint counts: A_only = 11, D_only = 15, M_only = 9, A∩D_only = 8, D∩M_only = 6, A∩M_only = 4, A∩D∩M = 3.\nHow many Doctors are BOTH Artists and Mothers?',
    ['3', '17', '11', '6'],
    0,
    'Being Doctor, Artist, and Mother simultaneously selects the central triple intersection A∩D∩M = 3.',
    ['venn-diagram', 'venn-region-counting', 'pyq']
  ),
  buildPYQ(
    'pyq-vg-02',
    'SSC CHSL Tier-I',
    2022,
    'Rectangle = Indians (I), Triangle = Cricketers (C), Circle = Singers (S).\nDisjoint counts: I_only = 25, C_only = 10, S_only = 14, I∩C_only = 12, C∩S_only = 5, I∩S_only = 9, I∩C∩S = 6.\nHow many Indians are Singers?',
    ['15', '9', '21', '31'],
    0,
    'Indians (I) who are Singers (S) includes I∩S_only (9) + I∩C∩S (6) = 15.',
    ['venn-diagram', 'venn-region-counting', 'pyq']
  ),
  buildPYQ(
    'pyq-vg-03',
    'RRB NTPC CBT-2',
    2022,
    'Circle = Players, Triangle = Students, Rectangle = Tall.\nDisjoint counts: P_only = 8, T_only = 14, R_only = 11, P∩T_only = 7, T∩R_only = 9, P∩R_only = 4, P∩T∩R = 2.\nHow many Students are NOT Tall?',
    ['21', '14', '23', '16'],
    0,
    'Inside Triangle (T), outside Rectangle (R) -> T_only (14) + P∩T_only (7) = 21.',
    ['venn-diagram', 'venn-region-counting', 'pyq']
  ),
  buildPYQ(
    'pyq-vg-04',
    'UPSC CSAT',
    2021,
    'Square = Officers, Circle = Graduates, Triangle = Men.\nDisjoint counts: O_only = 12, G_only = 22, M_only = 18, O∩G_only = 10, G∩M_only = 15, O∩M_only = 7, O∩G∩M = 5.\nHow many Officers are NOT Graduates?',
    ['19', '12', '27', '17'],
    0,
    'Inside Square (O), outside Circle (G) -> O_only (12) + O∩M_only (7) = 19.',
    ['venn-diagram', 'venn-region-counting', 'pyq']
  ),
];

// ─── Subtopic 4: Quantitative Set Theory & Inclusion-Exclusion ─────────────────

const CARDINALITY_SEQUENCES: VisualSequence[] = [
  {
    id: 'vd-sc-1',
    type: 'concept_hook',
    title: 'Quantitative Sets & Double-Count Correction',
    subtitle: '2-Set and 3-Set Cardinality Identities',
    content: {
      heroStatement:
        'Unlike geometric region tables, CSAT and Banking word problems supply overlapping set totals n(A), n(B), and n(C) — never sum raw set totals without subtracting the double-counted intersections.',
      explanation:
        'A handful of compact inclusion-exclusion equations solve percentage pass/fail questions, min-max bounds, and 3-set survey counts cleanly.',
    },
  },
  {
    id: 'vd-sc-2',
    type: 'relationship_viz',
    title: 'Four Cardinality Formulas & Bounds',
    subtitle: 'Complete Formula Toolkit',
    content: {
      heroStatement: 'Inspect each cardinality equation and its exact geometric derivation.',
      diagramType: 'euler_venn',
      caseExplorer: {
        title: 'Set Theory & Min/Max Bounds',
        cases: [
          {
            id: 'sc-2set',
            label: '1. Two-Set Union & Only-A',
            badge: 'High-Frequency',
            rule: 'n(A ∪ B) = n(A) + n(B) - n(A ∩ B); Only A = n(A) - n(A ∩ B); Total = n(A ∪ B) + Neither.',
            example: '60% Math, 50% English, 10% None -> Union = 90% -> Both = 60+50-90 = 20%.',
            color: 'navy',
          },
          {
            id: 'sc-3set',
            label: '2. Three-Set Union Formula',
            badge: 'Triple Overlaps',
            rule: 'n(A∪B∪C) = n(A)+n(B)+n(C) - n(A∩B)-n(B∩C)-n(C∩A) + n(A∩B∩C).',
            example: 'Add back +n(A∩B∩C) because it was added 3 times and subtracted 3 times.',
            color: 'blue',
          },
          {
            id: 'sc-exact-two',
            label: '3. "Exactly Two" Formula',
            badge: '3-Times Core Fix',
            rule: 'Each pair total n(A∩B) ALREADY contains n(A∩B∩C) once! Thus sum of pairs counts the core 3 times -> Exactly 2 = Σn(A∩B) - 3·n(A∩B∩C).',
            example: 'Pairs sum = 40, All-3 = 6 -> Exactly 2 = 40 - 3(6) = 22.',
            color: 'emerald',
          },
          {
            id: 'sc-min-max',
            label: '4. Min / Max Overlap Bounds',
            badge: 'CSAT Logic',
            rule: 'Max n(A∩B) = min(n(A), n(B)). Min n(A∩B) = max(0, n(A) + n(B) - Total).',
            example: 'Out of 100 people, 75 tea + 65 coffee -> Min Both = 75 + 65 - 100 = 40.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'vd-sc-3',
    type: 'formula_rule',
    title: 'Pass / Fail Symmetry Rule',
    subtitle: 'Convert Before Computing',
    content: {
      heroStatement: 'Unify All Percentages to Either Pass or Fail First',
      governingFormula: '% Passed Both = 100% - (% Failed A + % Failed B - % Failed Both)',
      formulaVariables: [
        { symbol: 'All Pass', meaning: 'Total% - At-least-one-Fail% (complement of Failing Union).' },
        { symbol: 'Exactly One', meaning: 'n(A∪B) - n(A∩B) = n(A) + n(B) - 2·n(A∩B).' },
        { symbol: 'Exactly 1 (3-Set)', meaning: 'Σn(A) - 2·Σn(A∩B) + 3·n(A∩B∩C).' },
      ],
      whenToUse: 'Use whenever exam problems mix "70% passed in Hindi" with "25% failed in Math" and "10% failed in both".',
      whenNotToUse: 'Never mix Pass% and Fail% inside the same addition equation without converting one side to `100% - x`.',
    },
  },
  {
    id: 'vd-sc-4',
    type: 'comparison',
    title: 'Subtracting 1x vs 3x Triple Intersection',
    subtitle: 'No. 1 Algebraic Slip in 3-Set CSAT',
    content: {
      heroStatement: 'Coefficient of n(A∩B∩C) Shifts From +1 to -2 to -3',
      comparisonLeft: {
        title: '"At Least Two" Sum Coefficient',
        items: [
          'Includes all three pure pairs PLUS 1 copy of the triple core',
          'Formula: Σn(A∩B) - 2 · n(A∩B∩C)',
          'Leaves 3 - 2 = 1 copy of triple core alive',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: '"Exactly Two" Sum Coefficient',
        items: [
          'Must COMPLETELY remove all 3 copies of triple core from Σn(A∩B)',
          'Formula: Σn(A∩B) - 3 · n(A∩B∩C)',
          'Leaves 3 - 3 = 0 copies of triple core',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'vd-sc-5',
    type: 'exam_trap',
    title: 'Reading "A and B only" as Raw n(A∩B)',
    subtitle: 'Check Pre-Subtraction Word Clues',
    content: {
      trapInsight: {
        trapName: 'Blindly Subtracting 3*x From Disjoint Pair Values',
        fallacyExplanation:
          'If a question states "12 people like Tea and Coffee ONLY" (disjoint crescent) rather than "12 people like Tea and Coffee", that 12 already EXCLUDES the triple core! Subtracting x again produces negative or wrong totals.',
        correctReasoning:
          'Check every pairwise clue carefully for the word "only": use Σ(Pairs) - 3x ONLY on total intersections n(A∩B).',
        howToEvade:
          'Label total intersections with `∩` and disjoint crescents with `∩_only` right beside each given number.',
        speedRule: '"Pairs ONLY" sum directly; "Total Pairs" subtract 3x for Exactly-2 and 2x for At-Least-2.',
      },
    },
  },
  {
    id: 'vd-sc-6',
    type: 'worked_example',
    title: 'Walkthrough: Full 3-Set Pass/Fail CSAT Problem',
    subtitle: 'Computing Only One, Exactly Two & All Three',
    content: {
      exampleProblem: {
        statement:
          '100 candidates: 50 like Tea (T), 45 like Coffee (C), 40 like Juice (J). 20 like T&C, 15 like C&J, 12 like T&J, and 8 like Neither. Find how many like All Three (x), and how many like Exactly Two.',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Union n(T ∪ C ∪ J)',
            explanation: 'Total - Neither = 100 - 8 = 92.',
          },
          {
            stepNumber: 2,
            title: 'Solve Inclusion-Exclusion for x',
            explanation: '92 = (50 + 45 + 40) - (20 + 15 + 12) + x = 135 - 47 + x = 88 + x -> x = 4.',
          },
          {
            stepNumber: 3,
            title: 'Compute Exactly Two',
            explanation: 'Σn(pairs) - 3x = 47 - 3(4) = 35.',
          },
        ],
        finalAnswer: 'All Three = 4; Exactly Two = 35.',
      },
    },
  },
  {
    id: 'vd-sc-7',
    type: 'active_recall',
    title: 'Active Recall: Guaranteed Minimum Overlap',
    subtitle: 'Bound Checking Without Diagrams',
    content: {
      recallChallenge: {
        prompt: 'Calculate the strict minimum possible intersection:',
        question: 'Among 150 delegates, 110 speak French and 95 speak German. At least how many speak BOTH?',
        hint: 'Minimum overlap pushes the two groups as far apart as 150 seats allow.',
        answer: '55 delegates.',
        explanation: 'Min n(F ∩ G) = n(F) + n(G) - Total = 110 + 95 - 150 = 55.',
      },
    },
  },
  {
    id: 'vd-sc-8',
    type: 'concept_summary',
    title: 'Summary: Set Cardinality Mastery',
    subtitle: 'CSAT & Aptitude Precision',
    content: {
      summaryData: {
        mainConcept: 'Inclusion-Exclusion, Multiplicity Fixes & Overlap Bounds',
        governingRule:
          'Union = Singles - Pairs + Triple; Exactly-2 = Pairs - 3(Triple); Min overlap = A + B - Total.',
        importantExample:
          'Converting mixed Pass/Fail numbers into one uniform metric before applying union avoids 100% of sign errors.',
        keyTakeaway:
          'Check whether given pairwise counts represent total intersections or "only" crescents.',
      },
    },
  },
];

const CARDINALITY_TASKS: InteractiveTaskItem[] = [
  {
    id: 'vd-sc-task-1',
    type: 'fill_missing',
    title: 'Solve 2-Set Intersection',
    instructions: 'Find students playing BOTH sports using total union.',
    data: {
      sentenceWithBlank: 'Out of 80 students, 48 play Cricket, 36 play Football, and 8 play Neither -> ___ play BOTH.',
      missingOptions: [
        { id: 'f1', text: '12', isCorrect: true },
        { id: 'f2', text: '16', isCorrect: false },
        { id: 'f3', text: '8', isCorrect: false },
        { id: 'f4', text: '4', isCorrect: false },
      ],
      explanation: 'Union = 80 - 8 = 72; Both = 48 + 36 - 72 = 12.',
    },
  },
  {
    id: 'vd-sc-task-2',
    type: 'conclusion_validation',
    title: 'Compute Exactly-2 From Total Pairs',
    instructions: 'Use Pairs = n(A∩B)+n(B∩C)+n(C∩A) = 38 and Triple Core = 5.',
    data: {
      statementContext: 'Sum of 2-way total intersections = 38; All 3 = 5.',
      conclusions: ['Exactly 2 = 23', 'Exactly 2 = 33', 'Exactly 2 = 28', 'Exactly 2 = 18'],
      options: [
        { id: 'o1', text: 'Exactly 2 = 23', isCorrect: true },
        { id: 'o2', text: 'Exactly 2 = 33', isCorrect: false },
        { id: 'o3', text: 'Exactly 2 = 28', isCorrect: false },
        { id: 'o4', text: 'Exactly 2 = 18', isCorrect: false },
      ],
      explanation: 'Exactly 2 = 38 - 3(5) = 38 - 15 = 23.',
    },
  },
  {
    id: 'vd-sc-task-3',
    type: 'fill_missing',
    title: 'Calculate Maximum & Minimum Overlap',
    instructions: 'Find Minimum overlap among 200 surveyed buyers (140 brand X, 125 brand Y).',
    data: {
      sentenceWithBlank: 'The MINIMUM possible number of buyers purchasing BOTH X and Y is ___ .',
      missingOptions: [
        { id: 'f1', text: '65', isCorrect: true },
        { id: 'f2', text: '125', isCorrect: false },
        { id: 'f3', text: '75', isCorrect: false },
        { id: 'f4', text: '15', isCorrect: false },
      ],
      explanation: 'Minimum overlap = 140 + 125 - 200 = 65 (with 0 buying Neither).',
    },
  },
  {
    id: 'vd-sc-task-4',
    type: 'match',
    title: 'Match Query to Inclusion-Exclusion Coeffs',
    instructions: 'Pair each 3-set target count with its formula from ΣS, ΣP, and T = n(A∩B∩C).',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Total Union n(A ∪ B ∪ C)', right: 'ΣS - ΣP + T' },
        { id: 'm2', left: 'Exactly Two Attributes', right: 'ΣP - 3T' },
        { id: 'm3', left: 'At Least Two Attributes', right: 'ΣP - 2T' },
        { id: 'm4', left: 'Exactly One Attribute', right: 'ΣS - 2ΣP + 3T' },
      ],
      explanation: 'Mastering these four identities makes every 3-set numerical question instantaneous.',
    },
  },
];

const CARDINALITY_PRACTICE: VennDiagramSeedQuestion[] = [
  buildQuestion(
    'vc-q-01',
    'Set Cardinality & Inclusion-Exclusion',
    'easy',
    'In a class of 90 students, 55 like Music, 45 like Art, and 10 like Neither. How many like BOTH Music and Art?',
    ['20', '10', '25', '15'],
    0,
    'Union = 90 - 10 = 80. Both = 55 + 45 - 80 = 20.',
    ['venn-diagram', 'venn-set-cardinality']
  ),
  buildQuestion(
    'vc-q-02',
    'Set Cardinality & Inclusion-Exclusion',
    'easy',
    'In an exam, 72% passed in Science, 68% passed in Math, and 15% failed in BOTH subjects. What percentage passed in BOTH?',
    ['55%', '45%', '60%', '40%'],
    0,
    'At least one subject passed = 100% - 15% = 85%. Both Passed = 72% + 68% - 85% = 55%.',
    ['venn-diagram', 'venn-set-cardinality']
  ),
  buildQuestion(
    'vc-q-03',
    'Set Cardinality & Inclusion-Exclusion',
    'easy',
    'Out of 120 club members, 80 swim and 60 cycle. If every member does at least one of these, how many do ONLY swimming?',
    ['60', '20', '40', '80'],
    0,
    'Both = 80 + 60 - 120 = 20. Only Swimming = 80 - 20 = 60.',
    ['venn-diagram', 'venn-set-cardinality']
  ),
  buildQuestion(
    'vc-q-04',
    'Set Cardinality & Inclusion-Exclusion',
    'easy',
    'In an office of 200 people, 110 drink Tea, 90 drink Coffee, and 30 drink both. How many drink NEITHER Tea nor Coffee?',
    ['30', '20', '40', '10'],
    0,
    'Union = 110 + 90 - 30 = 170. Neither = 200 - 170 = 30.',
    ['venn-diagram', 'venn-set-cardinality']
  ),
  buildQuestion(
    'vc-q-05',
    'Set Cardinality & Inclusion-Exclusion',
    'medium',
    'In an exam, 35% failed in English, 42% failed in Hindi, and 18% passed in BOTH? Careful: 18% failed in BOTH! Solve: 35% failed in English, 42% failed in Hindi, and 18% failed in BOTH. How many percent passed in BOTH?',
    ['41%', '59%', '23%', '39%'],
    0,
    'Failed in at least one = 35% + 42% - 18% = 59%. Passed in BOTH = 100% - 59% = 41%.',
    ['venn-diagram', 'venn-set-cardinality']
  ),
  buildQuestion(
    'vc-q-06',
    'Set Cardinality & Inclusion-Exclusion',
    'medium',
    'In a test, 65% passed in Physics and 25% failed in Chemistry, while 12% failed in BOTH. Find the percentage passing BOTH subjects:',
    ['52%', '48%', '60%', '40%'],
    0,
    'Unify to Failure %: Failed Physics = 100 - 65 = 35%; Failed Chem = 25%; Failed Both = 12%. At-least-one-Fail = 35 + 25 - 12 = 48%. Passed Both = 100 - 48 = 52%.',
    ['venn-diagram', 'venn-set-cardinality']
  ),
  buildQuestion(
    'vc-q-07',
    'Set Cardinality & Inclusion-Exclusion',
    'medium',
    'Of 150 readers: 75 read Daily A, 65 read Daily B, 50 read Daily C. Also 25 read A&B, 20 read B&C, 15 read A&C, and 10 read None. How many read ALL THREE?',
    ['10', '8', '12', '15'],
    0,
    'Union = 150 - 10 = 140. 140 = (75 + 65 + 50) - (25 + 20 + 15) + x = 190 - 60 + x = 130 + x -> x = 10.',
    ['venn-diagram', 'venn-set-cardinality']
  ),
  buildQuestion(
    'vc-q-08',
    'Set Cardinality & Inclusion-Exclusion',
    'medium',
    'In a group of 180 students, 100 play Tennis and 115 play Badminton. Find the MINIMUM and MAXIMUM possible students playing BOTH:',
    ['35 and 100', '35 and 115', '15 and 100', '0 and 100'],
    0,
    'Min = 100 + 115 - 180 = 35; Max = min(100, 115) = 100.',
    ['venn-diagram', 'venn-set-cardinality']
  ),
  buildQuestion(
    'vc-q-09',
    'Set Cardinality & Inclusion-Exclusion',
    'hard',
    'In a survey of 200 people (every person chose at least one of A, B, C): n(A)=110, n(B)=95, n(C)=85; n(A∩B)=40, n(B∩C)=35, n(A∩C)=30. How many chose EXACTLY TWO?',
    ['60', '75', '90', '45'],
    0,
    'First find x = n(A∩B∩C): 200 = (110+95+85) - (40+35+30) + x = 290 - 105 + x = 185 + x -> x = 15. Exactly Two = 105 - 3(15) = 60.',
    ['venn-diagram', 'venn-set-cardinality']
  ),
  buildQuestion(
    'vc-q-10',
    'Set Cardinality & Inclusion-Exclusion',
    'hard',
    'Using the 200-person survey above (Union=200, ΣS=290, ΣP=105, All-3=15), how many people chose ONLY ONE option?',
    ['125', '110', '140', '95'],
    0,
    'Exactly One = Total Union - Exactly Two - All Three = 200 - 60 - 15 = 125 (Also ΣS - 2ΣP + 3T = 290 - 210 + 45 = 125).',
    ['venn-diagram', 'venn-set-cardinality']
  ),
  buildQuestion(
    'vc-q-11',
    'Set Cardinality & Inclusion-Exclusion',
    'hard',
    'In a batch, 55% passed Math, 60% passed English, and 50% passed Science. Exactly 25% passed Math & English, 25% passed English & Science, and 25% passed Math & Science. If every student passed at least one subject, what percentage passed ALL THREE?',
    ['10%', '15%', '5%', '20%'],
    0,
    'Using 3-set union: 100 = (55 + 60 + 50) - (25 + 25 + 25) + x = 165 - 75 + x = 90 + x, so x = 10%.',
    ['venn-diagram', 'venn-set-cardinality']
  ),
  buildQuestion(
    'vc-q-12',
    'Set Cardinality & Inclusion-Exclusion',
    'hard',
    'Out of 160 athletes, 90 won Track medals and 75 won Field medals. If the number winning NEITHER is half the number winning BOTH, how many won ONLY Track medals?',
    ['80', '70', '65', '75'],
    0,
    'Let Neither = k and Both = 2k. Then Total = 90 + 75 - 2k + k = 165 - k. Solving 160 = 165 - k gives k = 5, so Both = 10 and Only Track = 90 - 10 = 80.',
    ['venn-diagram', 'venn-set-cardinality']
  ),
];

const CARDINALITY_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-vc-01',
    'UPSC CSAT',
    2019,
    'In a group of 120 persons, 80 are Indians and the rest are foreigners. Further, 70 persons in the group can speak English. The number of Indians who can speak English is:',
    ['30 or more', 'Exactly 20', 'Less than 30', '40 only'],
    0,
    'Foreigners = 120 - 80 = 40. Even if all 40 foreigners speak English, at least 70 - 40 = 30 Indians must speak English.',
    ['venn-diagram', 'venn-set-cardinality', 'pyq']
  ),
  buildPYQ(
    'pyq-vc-02',
    'SSC CGL Tier-II',
    2022,
    'In an examination, 52% candidates failed in English and 42% failed in Mathematics. If 17% failed in both subjects, what percentage passed in BOTH?',
    ['23%', '21%', '25%', '27%'],
    0,
    'At least one fail = 52 + 42 - 17 = 77%. Passed BOTH = 100% - 77% = 23%.',
    ['venn-diagram', 'venn-set-cardinality', 'pyq']
  ),
  buildPYQ(
    'pyq-vc-03',
    'IBPS PO Prelims',
    2021,
    'In a class of 60 students, 30 like Cricket, 25 like Football, and 10 like Neither. How many students like ONLY Football?',
    ['20', '15', '10', '25'],
    0,
    'Union = 60 - 10 = 50. Both = 30 + 25 - 50 = 5. Only Football = 25 - 5 = 20.',
    ['venn-diagram', 'venn-set-cardinality', 'pyq']
  ),
  buildPYQ(
    'pyq-vc-04',
    'OPSC CSAT',
    2022,
    'Out of 100 students, 45 read Magazine A, 55 read Magazine B, 40 read Magazine C. Suppose 15 read A&B, 20 read B&C, 15 read A&C, and 10 read All Three. How many read NONE of the three?',
    ['0', '10', '5', '15'],
    0,
    'Union = (45 + 55 + 40) - (15 + 20 + 15) + 10 = 140 - 50 + 10 = 100. None = 100 - 100 = 0.',
    ['venn-diagram', 'venn-set-cardinality', 'pyq']
  ),
];

// ─── Subtopic 5: Survey Data Caselets & Syllogistic Venn Puzzles ──────────────

const SURVEY_PUZZLE_SEQUENCES: VisualSequence[] = [
  {
    id: 'vd-sp-1',
    type: 'concept_hook',
    title: 'Solving Caselet & Mixed-Clue Venn Surveys',
    subtitle: 'From Multi-Sentence Data to Every Region',
    content: {
      heroStatement:
        'Banking Mains Data Interpretation and CSAT puzzles replace neat intersection formulas with proportional clues ("Only A is twice Only B", "None = half of All-3"). Drawing and labeling the 7 internal cells resolves the entire puzzle in one shot.',
      explanation:
        'Once all 7 interior compartments (a, b, c for pure singles; d, e, f for pure pairs; g for triple core) are labeled, every linear clue turns into a tiny simultaneous equation.',
    },
  },
  {
    id: 'vd-sp-2',
    type: 'relationship_viz',
    title: 'Four Mains Caselet Patterns',
    subtitle: 'Disjoint Variables Method',
    content: {
      heroStatement: 'Inspect how labeling the 7 internal regions decomposes complex survey caselets.',
      diagramType: 'euler_venn',
      caseExplorer: {
        title: 'Caselet Decoding Strategies',
        cases: [
          {
            id: 'sp-7vars',
            label: '1. The 7-Region Anchor',
            badge: 'Zero Double-Counting',
            rule: 'Label Only-A=a, Only-B=b, Only-C=c; Only-(AB)=d, Only-(BC)=e, Only-(AC)=f; All-3=g; None=h.',
            example: 'Every clue mentioning "only" assigns a single letter directly!',
            color: 'navy',
          },
          {
            id: 'sp-pair-sum',
            label: '2. Total-Pair Decomposition',
            badge: 'Split Into Core',
            rule: 'Whenever total A∩B is stated alongside All-3=g, write d = n(A∩B) - g immediately inside the diagram.',
            example: 'If A∩B=25 and All-3=10, mark Pure(AB)=15 right away.',
            color: 'blue',
          },
          {
            id: 'sp-ratio-single',
            label: '3. Proportional Single Wings',
            badge: 'Mains Ratio Clues',
            rule: 'Once d, e, f, g fill the core, express a, b, c from n(A) = a + d + f + g or direct percentage ratios.',
            example: '"Only-Tea is 20% more than Only-Coffee" sets a = 1.2b cleanly.',
            color: 'emerald',
          },
          {
            id: 'sp-at-most',
            label: '4. "At Most One" & "At Least One"',
            badge: 'Boundary Sums',
            rule: '"At most one" = Only-One + Neither (excludes 2-way and 3-way regions); "At least two" = d + e + f + g.',
            example: 'Total = h + (a+b+c) + (d+e+f) + g.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'vd-sp-3',
    type: 'formula_rule',
    title: 'The 7-Cell Sum Identity',
    subtitle: 'Complete Partition of Total Sample',
    content: {
      heroStatement: 'Total = None + (Singles Only) + (Pairs Only) + (All Three)',
      governingFormula: 'Σ All Sets = (Singles) + 2·(Pairs Only) + 3·(All Three)',
      formulaVariables: [
        { symbol: 'S_1', meaning: 'Only A + Only B + Only C (each counted once in Σn(A)).' },
        { symbol: 'S_2', meaning: 'Pairs Only sum (each counted TWICE in Σn(A)).' },
        { symbol: 'S_3', meaning: 'All Three (counted THREE times in Σn(A)).' },
      ],
      whenToUse: 'Essential shortcut when Σn(A) and Total Union are given without knowing individual pairs d, e, f!',
      whenNotToUse: 'Verify whether Neither = 0 before plugging Total straight into Total Union.',
    },
  },
  {
    id: 'vd-sp-4',
    type: 'comparison',
    title: '"At Most One" vs "Exactly One"',
    subtitle: 'Deadly Quantifier Wording in CSAT',
    content: {
      heroStatement: 'Check Whether the Zero (None) Set Is Included',
      comparisonLeft: {
        title: '"At Most One" (0 or 1)',
        items: [
          'Includes Only-A, Only-B, Only-C',
          'ALSO includes Neither (0 selections)!',
          'Equals Total - At-least-two',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: '"Exactly One" / "Only One"',
        items: [
          'Includes ONLY Only-A + Only-B + Only-C',
          'Excludes Neither (0) and Excludes 2-or-3 overlaps',
          'Strictly smaller than At-Most-One whenever Neither > 0',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'vd-sp-5',
    type: 'exam_trap',
    title: 'Double-Addition Using Σn(A) Formula',
    subtitle: 'Coefficient Multiplier Error',
    content: {
      trapInsight: {
        trapName: 'Forgetting Multipliers 2 and 3 in Σn(A) = S_1 + 2·S_2 + 3·S_3',
        fallacyExplanation:
          'Students write n(A)+n(B)+n(C) = Union and wonder why the sum exceeds the total population! A single student in "All Three" appears once in A, once in B, and once in C.',
        correctReasoning:
          'Subtract Union = S_1 + S_2 + S_3 from Σn(A) = S_1 + 2·S_2 + 3·S_3 to directly eliminate S_1: Σn(A) - Union = S_2 + 2·S_3!',
        howToEvade:
          'Memorize Σn(A) - Union = (Pairs Only) + 2·(All Three) as a one-line Mains shortcut.',
        speedRule: 'Σn(A) - Union directly cancels ALL single-only terms S_1 cleanly!',
      },
    },
  },
  {
    id: 'vd-sp-6',
    type: 'worked_example',
    title: 'Walkthrough: IBPS PO Mains Survey Caselet',
    subtitle: 'Deriving All 7 Cells From Proportional Clues',
    content: {
      exampleProblem: {
        statement:
          'Out of 155 employees, 20 use NONE of Car (C), Bike (B), Metro (M). Pairs only: C∩B_only=15, B∩M_only=12, C∩M_only=10. All 3 = 8. If Only-Car : Only-Bike : Only-Metro = 4 : 3 : 2, find Only-Bike count.',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Union and Core Sum',
            explanation: 'Union = 155 - 20 = 135. Pairs Only + All 3 = (15 + 12 + 10) + 8 = 45.',
          },
          {
            stepNumber: 2,
            title: 'Isolate Total Pure Singles (S_1)',
            explanation: 'S_1 = 135 - 45 = 90 across the three pure-only wings.',
          },
          {
            stepNumber: 3,
            title: 'Split S_1 by Given Ratio 4 : 3 : 2',
            explanation: '9 parts = 90 -> 1 part = 10. Only-Bike = 3 * 10 = 30.',
          },
        ],
        finalAnswer: '30 employees use Only Bike.',
      },
    },
  },
  {
    id: 'vd-sp-7',
    type: 'active_recall',
    title: 'Active Recall: Fast Cancellation Identity',
    subtitle: 'Zero-Algebra CSAT Trick',
    content: {
      recallChallenge: {
        prompt: 'Solve without knowing individual pairwise counts:',
        question:
          'Every one of 100 delegates speaks at least one of Hindi (65), English (55), Telugu (40). If 10 speak all three, how many speak EXACTLY TWO languages?',
        hint: 'Use Σn(A) - Union = S_2 + 2·S_3.',
        answer: '40 delegates.',
        explanation:
          'Σn(A) = 65 + 55 + 40 = 160; Union = 100. Therefore S_2 + 2·S_3 = 160 - 100 = 60. With S_3 = 10, S_2 = 60 - 2(10) = 40.',
      },
    },
  },
  {
    id: 'vd-sp-8',
    type: 'concept_summary',
    title: 'Summary: Survey Caselet Mastery',
    subtitle: 'Full 7-Cell Disjoint Decomposition',
    content: {
      summaryData: {
        mainConcept: 'Disjoint 7-Region Caselets & Multiplicity Cancellation',
        governingRule:
          'Σn(A) - Union = (Pairs Only) + 2·(All Three); Total = None + S_1 + S_2 + S_3.',
        importantExample:
          'When total single counts aren’t asked separately, Σn(A) - Union unlocks S_2 in 5 seconds.',
        keyTakeaway:
          'Include Neither inside "At Most One" and exclude it from "Exactly One".',
      },
    },
  },
];

const SURVEY_PUZZLE_TASKS: InteractiveTaskItem[] = [
  {
    id: 'vd-sp-task-1',
    type: 'fill_missing',
    title: 'Fast Σn(A) - Union Cancellation',
    instructions: 'Find Exactly Two (S_2) without knowing individual pair overlaps.',
    data: {
      sentenceWithBlank:
        'Given Union = 120, n(A)+n(B)+n(C) = 185, and All Three = 15 -> Exactly Two equals ___ .',
      missingOptions: [
        { id: 'f1', text: '35', isCorrect: true },
        { id: 'f2', text: '50', isCorrect: false },
        { id: 'f3', text: '20', isCorrect: false },
        { id: 'f4', text: '65', isCorrect: false },
      ],
      explanation: 'S_2 + 2·(15) = 185 - 120 = 65 -> S_2 = 65 - 30 = 35.',
    },
  },
  {
    id: 'vd-sp-task-2',
    type: 'conclusion_validation',
    title: 'Distinguish "At Most One" vs "Exactly One"',
    instructions: 'Evaluate Total = 100, Neither = 12, Exactly One = 54, Exactly Two = 24, All Three = 10.',
    data: {
      statementContext: 'Partition sums to 12 + 54 + 24 + 10 = 100.',
      conclusions: [
        'At Most One = 66',
        'At Most One = 54',
        'At Least One = 78',
        'More Than Two = 34',
      ],
      options: [
        { id: 'o1', text: 'At Most One = 66', isCorrect: true },
        { id: 'o2', text: 'At Most One = 54', isCorrect: false },
        { id: 'o3', text: 'At Least One = 78', isCorrect: false },
        { id: 'o4', text: 'More Than Two = 34', isCorrect: false },
      ],
      explanation: '"At Most One" (0 or 1) = Neither (12) + Exactly One (54) = 66.',
    },
  },
  {
    id: 'vd-sp-task-3',
    type: 'ordering',
    title: 'Order Caselet Region Filling Steps',
    instructions: 'Sequence the clean workflow for filling a 3-set survey diagram.',
    data: {
      stepsToOrder: [
        { id: 's1', text: 'Compute Union = Grand Total - Neither', correctOrder: 1 },
        { id: 's2', text: 'Anchor the central triple intersection g = n(A ∩ B ∩ C)', correctOrder: 2 },
        { id: 's3', text: 'Fill pure 2-way crescents d, e, f using Pair_Only = Pair_Total - g', correctOrder: 3 },
        { id: 's4', text: 'Solve pure single wings a, b, c from n(A) totals or ratios', correctOrder: 4 },
      ],
      explanation: 'Center-outward construction keeps every compartment disjoint and additive.',
    },
  },
  {
    id: 'vd-sp-task-4',
    type: 'match',
    title: 'Match Survey Quantifier to Exact Sum',
    instructions: 'Pair each English phrase with its exact sum over None (h), Singles (S1), Pairs-only (S2), All-3 (g).',
    data: {
      matchPairs: [
        { id: 'm1', left: 'At least two', right: 'S2 + g' },
        { id: 'm2', left: 'At most one', right: 'h + S1' },
        { id: 'm3', left: 'Only one', right: 'S1' },
        { id: 'm4', left: 'Less than three', right: 'h + S1 + S2' },
      ],
      explanation: 'Mapping English quantifiers onto {0, 1, 2, 3} levels guarantees zero miscounts.',
    },
  },
];

const SURVEY_PUZZLE_PRACTICE: VennDiagramSeedQuestion[] = [
  buildQuestion(
    'vs-q-01',
    'Survey Caselets & Mixed Puzzles',
    'easy',
    'Out of 100 tourists, everyone visits at least one of Paris, Rome, or Vienna. n(P)=55, n(R)=45, n(V)=35. If 10 visit ALL THREE cities, how many visit EXACTLY TWO cities?',
    ['15', '25', '20', '30'],
    0,
    'Σn - Union = (55 + 45 + 35) - 100 = 35 = S2 + 2·(10) -> S2 = 35 - 20 = 15.',
    ['venn-diagram', 'venn-survey-puzzles']
  ),
  buildQuestion(
    'vs-q-02',
    'Survey Caselets & Mixed Puzzles',
    'easy',
    'In a survey of 120 viewers: 15 watch None, 50 watch Only-1 channel, 40 watch Only-2 channels. How many watch ALL THREE channels?',
    ['15', '25', '10', '20'],
    0,
    'Total = None + Only-1 + Only-2 + All-3 -> 120 = 15 + 50 + 40 + x -> x = 15.',
    ['venn-diagram', 'venn-survey-puzzles']
  ),
  buildQuestion(
    'vs-q-03',
    'Survey Caselets & Mixed Puzzles',
    'easy',
    'In a club of 90 members: Only-1 = 42, Only-2 = 28, All-3 = 8. How many members participate in AT MOST ONE activity?',
    ['54', '42', '48', '36'],
    0,
    'Neither = 90 - (42 + 28 + 8) = 12. At Most One = Neither + Only-1 = 12 + 42 = 54.',
    ['venn-diagram', 'venn-survey-puzzles']
  ),
  buildQuestion(
    'vs-q-04',
    'Survey Caselets & Mixed Puzzles',
    'easy',
    'Among 140 students, 20 failed all 3 tests, 15 passed all 3, and 45 passed Only-2 tests. How many passed ONLY ONE test?',
    ['60', '55', '65', '70'],
    0,
    '140 = 20 (None) + Only-1 + 45 (Only-2) + 15 (All-3) -> Only-1 = 140 - 80 = 60.',
    ['venn-diagram', 'venn-survey-puzzles']
  ),
  buildQuestion(
    'vs-q-05',
    'Survey Caselets & Mixed Puzzles',
    'medium',
    'Out of 200 shoppers: 30 bought None. Sum of individual sets n(A)+n(B)+n(C) = 260, and 25 bought All Three. How many shoppers bought EXACTLY ONE item?',
    ['105', '115', '95', '125'],
    0,
    'Union = 200 - 30 = 170. S2 + 2(25) = 260 - 170 = 90 -> S2 = 40. Thus Exactly One = Union - S2 - All-3 = 170 - 40 - 25 = 105.',
    ['venn-diagram', 'venn-survey-puzzles']
  ),
  buildQuestion(
    'vs-q-06',
    'Survey Caselets & Mixed Puzzles',
    'medium',
    'Of 150 café visitors: Only-Tea = 35, Only-Coffee = 25, Only-Juice = 20. Suppose Pure(T&C) = 18, Pure(C&J) = 14, Pure(T&J) = 12, and All Three = 10. How many visitors drank NEITHER of the three?',
    ['16', '18', '12', '20'],
    0,
    'Union = (35+25+20) + (18+14+12) + 10 = 80 + 44 + 10 = 134. Neither = 150 - 134 = 16.',
    ['venn-diagram', 'venn-survey-puzzles']
  ),
  buildQuestion(
    'vs-q-07',
    'Survey Caselets & Mixed Puzzles',
    'medium',
    'From the 150 café visitors above (Only-T=35, Only-C=25, Only-J=20, Pure-TC=18, Pure-CJ=14, Pure-TJ=12, All-3=10, None=16), what is the ratio of (Total Tea Drinkers) to (Total Juice Drinkers)?',
    ['75 : 56', '75 : 46', '65 : 56', '53 : 56'],
    0,
    'Total Tea = 35 + 18 + 12 + 10 = 75. Total Juice = 20 + 14 + 12 + 10 = 56 -> Ratio 75 : 56.',
    ['venn-diagram', 'venn-survey-puzzles']
  ),
  buildQuestion(
    'vs-q-08',
    'Survey Caselets & Mixed Puzzles',
    'medium',
    'In a survey of 180 software engineers (all knowing at least one of Python, Java, Rust): those knowing Python = 100, Java = 90, Rust = 80. If 18 know ALL THREE, find how many know AT LEAST TWO languages:',
    ['72', '54', '90', '64'],
    0,
    'Σn - Union = 270 - 180 = 90 = S2 + 2(18) -> S2 = 54. At least two = S2 + All-3 = 54 + 18 = 72.',
    ['venn-diagram', 'venn-survey-puzzles']
  ),
  buildQuestion(
    'vs-q-09',
    'Survey Caselets & Mixed Puzzles',
    'hard',
    'Out of 240 readers (everybody reads at least one of X, Y, Z): Pure(X&Y) = 20, Pure(Y&Z) = 18, Pure(X&Z) = 22, All Three = 20. If Only-X is 20% more than Only-Y, and Only-Z = Only-Y, find Only-X:',
    ['60', '50', '72', '55'],
    0,
    'Pairs Only + All Three = 20 + 18 + 22 + 20 = 80. Remaining Singles = 240 - 80 = 160. Let Only-Y = y -> y + y + 1.2y = 3.2y = 160 -> y = 50 -> Only-X = 1.2(50) = 60.',
    ['venn-diagram', 'venn-survey-puzzles']
  ),
  buildQuestion(
    'vs-q-10',
    'Survey Caselets & Mixed Puzzles',
    'hard',
    'In a town of 500 families: 220 read Hindi papers, 240 read English, 180 read Regional. Suppose 30 read All Three, Pure(H&E) = 0, Pure(E&R) = 40, and Pure(H&R) = 50. How many families read NONE?',
    ['10', '20', '30', '40'],
    0,
    'Total pairs: H∩E = 0+30 = 30, E∩R = 40+30 = 70, H∩R = 50+30 = 80 (sum = 180). Union = (220+240+180) - 180 + 30 = 490. None = 500 - 490 = 10.',
    ['venn-diagram', 'venn-survey-puzzles']
  ),
  buildQuestion(
    'vs-q-11',
    'Survey Caselets & Mixed Puzzles',
    'hard',
    'Out of 180 students, 30 play None. Among the rest, the number playing Exactly One sport equals twice the number playing Exactly Two, and All Three = 15. How many play AT LEAST TWO sports?',
    ['60', '45', '55', '50'],
    0,
    'Union = 180 - 30 = 150. S1 + S2 + 15 = 150 -> S1 + S2 = 135. Since S1 = 2·S2, 3·S2 = 135 -> S2 = 45. At least two = S2 + 15 = 60.',
    ['venn-diagram', 'venn-survey-puzzles']
  ),
  buildQuestion(
    'vs-q-12',
    'Survey Caselets & Mixed Puzzles',
    'hard',
    'In a survey of 250 employees over Apps A, B, C: 25 use NONE. Given n(A) = 105, n(B) = 95, n(A∩B) = 45, n(B∩C) = 35, n(A∩C) = 40, and All Three = 15, how many employees use ONLY App C?',
    ['70', '80', '65', '75'],
    0,
    'Union = 250 - 25 = 225. Note that n(A ∪ B) = 105 + 95 - 45 = 155 covers every region touching A or B. Hence Only App C = Union - n(A ∪ B) = 225 - 155 = 70.',
    ['venn-diagram', 'venn-survey-puzzles']
  ),
];

const SURVEY_PUZZLE_PYQS: PYQItem[] = [
  buildPYQ(
    'pyq-vs-01',
    'IBPS PO Mains',
    2022,
    'Out of 160 students attending sports camp: 20 play None. Only-Cricket = 40, Only-Football = 30, Only-Hockey = 25. Pure(C&F)=15, Pure(F&H)=10, Pure(C&H)=12. Find All Three (x):',
    ['8', '10', '12', '6'],
    0,
    'Union = 160 - 20 = 140. Singles = 40+30+25 = 95. Pure Pairs = 15+10+12 = 37. Therefore x = 140 - (95 + 37) = 8.',
    ['venn-diagram', 'venn-survey-puzzles', 'pyq']
  ),
  buildPYQ(
    'pyq-vs-02',
    'UPSC CSAT',
    2022,
    'In a class of 60 boys, every boy plays at least one of Chess, Carrom, or Ludo. 28 play Chess, 32 Carrom, 30 Ludo. If 6 play ALL THREE, how many play EXACTLY TWO games?',
    ['18', '24', '12', '15'],
    0,
    'Σn - Union = (28 + 32 + 30) - 60 = 30 = S2 + 2(6) -> S2 = 30 - 12 = 18.',
    ['venn-diagram', 'venn-survey-puzzles', 'pyq']
  ),
  buildPYQ(
    'pyq-vs-03',
    'SBI PO Mains',
    2021,
    'Out of 200 readers: 40 read Neither, 80 read Only One paper, 55 read Only Two papers. How many readers read AT MOST ONE newspaper?',
    ['120', '80', '105', '135'],
    0,
    'At Most One (0 or 1) = Neither (40) + Only One (80) = 120.',
    ['venn-diagram', 'venn-survey-puzzles', 'pyq']
  ),
  buildPYQ(
    'pyq-vs-04',
    'OPSC CSAT',
    2023,
    'Among 100 faculty members, 10 know None of German, French, Spanish. Pure singles sum = 55; All Three = 7. How many faculty know EXACTLY TWO of these languages?',
    ['28', '35', '21', '24'],
    0,
    'Union = 100 - 10 = 90. S2 = 90 - 55 - 7 = 28.',
    ['venn-diagram', 'venn-survey-puzzles', 'pyq']
  ),
];

// ─── Subtopic Bundle Registry ─────────────────────────────────────────────────

export interface VennDiagramSubtopicBundle {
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
  practiceQuestions: VennDiagramSeedQuestion[];
  pyqs: PYQItem[];
  tagSlugs: string[];
}

export const VENN_DIAGRAM_SUBTOPIC_BUNDLES: Record<
  VennDiagramSubtopicKey,
  VennDiagramSubtopicBundle
> = {
  three_set_entity_classification: {
    nodeId: VD_NS_UUIDS.three_set_entity_classification.nodeId,
    slug: 'three_set_entity_classification',
    title: 'Logical Venn Topology (All, Some, No Relations)',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Venn_Diagram/three_set_entity_classification',
    serialNumber: '01.02.03.01',
    lessonId: VD_NS_UUIDS.three_set_entity_classification.lessonId,
    topicId: VD_NS_UUIDS.three_set_entity_classification.topicId,
    summary:
      'Pairwise All/Some/No decomposition, biological taxonomy vs overlapping roles, and 3-circle placement.',
    sequences: ENTITY_TOPOLOGY_SEQUENCES,
    tasks: ENTITY_TOPOLOGY_TASKS,
    practiceQuestions: ENTITY_TOPOLOGY_PRACTICE,
    pyqs: ENTITY_TOPOLOGY_PYQS,
    tagSlugs: ['venn-diagram', 'venn-entity-topology', 'venn-diagram-format'],
  },
  diagram_to_entity_reverse_mapping: {
    nodeId: VD_NS_UUIDS.diagram_to_entity_reverse_mapping.nodeId,
    slug: 'diagram_to_entity_reverse_mapping',
    title: 'Reverse Venn Selection (Diagram-to-Triad Matching)',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Venn_Diagram/diagram_to_entity_reverse_mapping',
    serialNumber: '01.02.03.02',
    lessonId: VD_NS_UUIDS.diagram_to_entity_reverse_mapping.lessonId,
    topicId: VD_NS_UUIDS.diagram_to_entity_reverse_mapping.topicId,
    summary:
      'Translating visual Venn silhouettes into valid word triads via subset depth and outlier pruning.',
    sequences: REVERSE_MAPPING_SEQUENCES,
    tasks: REVERSE_MAPPING_TASKS,
    practiceQuestions: REVERSE_MAPPING_PRACTICE,
    pyqs: REVERSE_MAPPING_PYQS,
    tagSlugs: ['venn-diagram', 'venn-reverse-mapping', 'venn-diagram-format'],
  },
  geometric_region_counting_analysis: {
    nodeId: VD_NS_UUIDS.geometric_region_counting_analysis.nodeId,
    slug: 'geometric_region_counting_analysis',
    title: 'Geometric Region Counting (Triangles, Squares, Circles)',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Venn_Diagram/geometric_region_counting_analysis',
    serialNumber: '01.02.03.03',
    lessonId: VD_NS_UUIDS.geometric_region_counting_analysis.lessonId,
    topicId: VD_NS_UUIDS.geometric_region_counting_analysis.topicId,
    summary:
      'Bitmask reading over overlapping polygons: isolating "only" vs inclusive multi-shape totals.',
    sequences: GEOMETRIC_REGION_SEQUENCES,
    tasks: GEOMETRIC_REGION_TASKS,
    practiceQuestions: GEOMETRIC_REGION_PRACTICE,
    pyqs: GEOMETRIC_REGION_PYQS,
    tagSlugs: ['venn-diagram', 'venn-region-counting', 'venn-diagram-format'],
  },
  set_cardinality_inclusion_exclusion: {
    nodeId: VD_NS_UUIDS.set_cardinality_inclusion_exclusion.nodeId,
    slug: 'set_cardinality_inclusion_exclusion',
    title: 'Quantitative Set Theory & Cardinality Venn Diagrams',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Venn_Diagram/set_cardinality_inclusion_exclusion',
    serialNumber: '01.02.03.04',
    lessonId: VD_NS_UUIDS.set_cardinality_inclusion_exclusion.lessonId,
    topicId: VD_NS_UUIDS.set_cardinality_inclusion_exclusion.topicId,
    summary:
      '2-set & 3-set inclusion-exclusion, Pass/Fail normalization, Exactly-2 (3x fix), and min/max overlap bounds.',
    sequences: CARDINALITY_SEQUENCES,
    tasks: CARDINALITY_TASKS,
    practiceQuestions: CARDINALITY_PRACTICE,
    pyqs: CARDINALITY_PYQS,
    tagSlugs: ['venn-diagram', 'venn-set-cardinality', 'venn-diagram-format'],
  },
  survey_data_syllogistic_venn_puzzles: {
    nodeId: VD_NS_UUIDS.survey_data_syllogistic_venn_puzzles.nodeId,
    slug: 'survey_data_syllogistic_venn_puzzles',
    title: 'Survey Data Caselets & Mixed Multi-Set Deduction',
    path: '01_Reasoning_Ability/02_Logical_Reasoning/Venn_Diagram/survey_data_syllogistic_venn_puzzles',
    serialNumber: '01.02.03.05',
    lessonId: VD_NS_UUIDS.survey_data_syllogistic_venn_puzzles.lessonId,
    topicId: VD_NS_UUIDS.survey_data_syllogistic_venn_puzzles.topicId,
    summary:
      '7-region caselet partitioning, Σn(A) - Union multiplicity shortcuts, and At-Most-One vs Only-One boundaries.',
    sequences: SURVEY_PUZZLE_SEQUENCES,
    tasks: SURVEY_PUZZLE_TASKS,
    practiceQuestions: SURVEY_PUZZLE_PRACTICE,
    pyqs: SURVEY_PUZZLE_PYQS,
    tagSlugs: ['venn-diagram', 'venn-survey-puzzles', 'venn-diagram-format'],
  },
};

export const ALL_VENN_DIAGRAM_PRACTICE_QUESTIONS: VennDiagramSeedQuestion[] = Object.values(
  VENN_DIAGRAM_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_VENN_DIAGRAM_PYQS: PYQItem[] = Object.values(
  VENN_DIAGRAM_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveVennDiagramSubtopicKey(titleOrPath: string): VennDiagramSubtopicKey | null {
  const s = titleOrPath.toLowerCase();
  if (s.includes('syllogism') || s.includes('basic_categorical_and_venn')) {
    return null;
  }
  if (
    s.includes('three_set_entity_classification') ||
    s.includes('logical venn topology')
  ) {
    return 'three_set_entity_classification';
  }
  if (
    s.includes('diagram_to_entity_reverse_mapping') ||
    s.includes('diagram-to-triad matching') ||
    s.includes('reverse venn selection')
  ) {
    return 'diagram_to_entity_reverse_mapping';
  }
  if (
    s.includes('geometric_region_counting_analysis') ||
    s.includes('geometric region counting')
  ) {
    return 'geometric_region_counting_analysis';
  }
  if (
    s.includes('set_cardinality_inclusion_exclusion') ||
    s.includes('quantitative set theory') ||
    s.includes('cardinality venn diagrams')
  ) {
    return 'set_cardinality_inclusion_exclusion';
  }
  if (
    s.includes('survey_data_syllogistic_venn_puzzles') ||
    s.includes('survey data caselets')
  ) {
    return 'survey_data_syllogistic_venn_puzzles';
  }
  return null;
}

export function getVennDiagramQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  explanation: string | null;
  correctOptionId: string;
} | null {
  const practice = ALL_VENN_DIAGRAM_PRACTICE_QUESTIONS.find((q) => q.id === questionId);
  if (practice) {
    return {
      isCorrect: practice.correct_option_id === selectedOptionId,
      explanation: practice.explanation,
      correctOptionId: practice.correct_option_id,
    };
  }
  const pyq = ALL_VENN_DIAGRAM_PYQS.find((q) => q.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: pyq.correct_option_id === selectedOptionId,
      explanation: pyq.explanation ?? null,
      correctOptionId: pyq.correct_option_id,
    };
  }
  return null;
}
