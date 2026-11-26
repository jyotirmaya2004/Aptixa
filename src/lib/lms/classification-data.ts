import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';
import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import { inferTagType, formatTagName } from '@/lib/question-bank/tags';

export type ClassificationSubtopicKey =
  | 'word_classification'
  | 'number_classification'
  | 'alphabet_classification'
  | 'semantic_classification'
  | 'pair_and_triplet_classification';

export interface ClassificationSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

function makeTags(slugs: string[]) {
  return slugs.map((slug) => ({
    id: `tag-${slug}`,
    name: formatTagName(slug),
    slug,
    tag_type: inferTagType(slug),
  }));
}

function buildQuestion(
  id: string,
  topicName: string,
  difficulty: 'easy' | 'medium' | 'hard',
  questionText: string,
  options: [string, string, string, string],
  correctIdx: 0 | 1 | 2 | 3,
  explanation: string,
  tagSlugs: string[]
): ClassificationSeedQuestion {
  const mapped = options.map((opt, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: opt,
    option_order: idx + 1,
  }));
  return {
    id,
    question_text: questionText,
    difficulty,
    question_type: 'single_choice',
    topic_name: topicName,
    tags: makeTags(tagSlugs),
    options: mapped,
    correct_option_id: mapped[correctIdx]!.id,
    explanation,
  };
}

function buildPYQ(
  id: string,
  examName: string,
  year: number,
  questionText: string,
  options: [string, string, string, string],
  correctIdx: 0 | 1 | 2 | 3,
  explanation: string,
  tagSlugs: string[]
): PYQItem {
  const mapped = options.map((opt, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: opt,
  }));
  return {
    id,
    exam_name: examName,
    year,
    question_text: questionText,
    options: mapped,
    correct_option_id: mapped[correctIdx]!.id,
    explanation,
    tags: makeTags([...tagSlugs, 'pyq']),
  };
}

// =============================================================================
// CHAPTER OVERVIEW FALLBACK SEQUENCES (when opening /Classification directly)
// =============================================================================

export const CLASSIFICATION_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'cls-chap-hook',
    type: 'concept_hook',
    title: 'Classification (Odd One Out)',
    subtitle: '3-Match vs 1-Out Rule',
    content: {
      heroStatement: 'Classification is not finding what is wrong—it is proving a shared law for 3 items.',
      explanation: 'Three options obey one strict common property; the fourth breaks that exact property.',
      interactiveParts: [
        { label: 'Rule of 3', text: 'Never mark an item odd until 3 others share a clear link.', role: 'Golden Principle' },
        { label: '5 Exam Formats', text: 'Word, Number, Alphabet, Semantic, and Pair Classification.', role: 'Full Scope' },
      ],
    },
  },
  {
    id: 'cls-chap-all-cases',
    type: 'relationship_viz',
    title: 'All Classification Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any Classification format to inspect its rule and common trap.',
      caseExplorer: {
        title: 'All 5 Classification Variations',
        cases: [
          {
            id: 'cc-word',
            label: 'Word / Domain Group',
            badge: 'Verbal',
            rule: 'Three words share a natural class, organ, unit, capital, or physical property.',
            example: 'Bat, Sparrow, Eagle, Pigeon -> Bat is a Mammal; the other three are Birds.',
            caution: 'Verify strict scientific class over habitat alone.',
            color: 'coral',
          },
          {
            id: 'cc-num',
            label: 'Number Classification',
            badge: 'Quantitative',
            rule: 'Test Prime, Cube/Square, Factor/Multiple, and Digit Sum priority.',
            example: '27, 64, 125, 144 -> 144 is a Square (12²); others are Cubes (3³, 4³, 5³).',
            caution: 'Check squares/cubes before odd/even parity.',
            color: 'blue',
          },
          {
            id: 'cc-alpha',
            label: 'Alphabet Cluster',
            badge: 'EJOTY',
            rule: 'Three letter clusters follow identical positional gap or Sum-27 opposite links.',
            example: 'ACEG (+2), MOQS (+2), TVXZ (+2), BDFG (+2,+2,+1) -> BDFG is odd.',
            caution: 'Always measure every letter step, not just the first gap.',
            color: 'emerald',
          },
          {
            id: 'cc-sem',
            label: 'Semantic & GK',
            badge: 'Lexical / GK',
            rule: 'Three terms match synonym polarity, intensity tier, or scientific field.',
            example: 'Cardiology, Nephrology, Neurology, Entomology -> Entomology (insects, not human organs).',
            caution: 'Separate medical branches from general zoology.',
            color: 'navy',
          },
          {
            id: 'cc-pair',
            label: 'Pair & Triplet Set',
            badge: 'Relational',
            rule: 'Three pairs follow the same directional rule or formula; one breaks or reverses it.',
            example: 'Sculptor:Chisel, Tailor:Needle, Mason:Trowel, Pen:Author -> Pen:Author (reversed order).',
            caution: 'Watch for reversed (Tool : Worker) distractors.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'cls-chap-formula',
    type: 'formula_rule',
    title: '3-Match Elimination Formula',
    subtitle: 'Decision Protocol',
    content: {
      heroStatement: 'Prove the group of 3 before eliminating the 1 outlier',
      governingFormula: '\\{A, B, C\\} \\in \\text{Property } P \\quad\\land\\quad D \\notin P',
      formulaVariables: [
        { symbol: 'P', meaning: 'Single unifying rule (taxonomic class, square/cube, rank shift, or direction)' },
        { symbol: 'D', meaning: 'The lone option that fails property P while {A, B, C} all satisfy it' },
      ],
      whenToUse: 'Every Odd-One-Out MCQ across Verbal, Numerical, and Alphabet sets.',
      whenNotToUse: 'Never pick an outlier using a negative property ("I do not know this word").',
      simpleExample: '{64, 125, 216} = Cubes (4³, 5³, 6³); 100 = 10² -> Odd One Out = 100',
    },
  },
  {
    id: 'cls-chap-comparison',
    type: 'comparison',
    title: 'Priority Hierarchy',
    subtitle: 'Strong vs Weak Links',
    content: {
      heroStatement: 'Always test Prime, Square/Cube, and Taxonomy before Parity or Habitat.',
      comparisonLeft: {
        title: 'High Priority Rule',
        status: 'positive',
        items: [
          'Primes, Squares & Cubes',
          'Scientific Taxonomy (Mammal/Bird)',
          'Uniform Letter Rank Steps (+3, +3)',
          'Sum-to-27 Opposite Letter Pairs',
        ],
      },
      comparisonRight: {
        title: 'Weak / Last-Resort Check',
        status: 'negative',
        items: [
          'Odd / Even Parity alone',
          'Shared Habitat (Water / Sky)',
          'First-letter gap only',
          'Vowel count without rank check',
        ],
      },
    },
  },
  {
    id: 'cls-chap-example',
    type: 'worked_example',
    title: 'Solved Chapter Problem',
    subtitle: 'Step-by-Step',
    content: {
      exampleProblem: {
        statement: 'Find the odd number out: 121, 144, 169, 216',
        steps: [
          {
            stepNumber: 1,
            title: 'Check Squares',
            explanation: '121 = 11², 144 = 12², 169 = 13² (three perfect squares).',
          },
          {
            stepNumber: 2,
            title: 'Check 4th Term',
            explanation: '216 = 6³ is a perfect cube, breaking the square pattern.',
            takeaway: 'Spot 3 numbers sharing the stronger exponent family first.',
          },
        ],
        finalAnswer: '216 (only cube among three perfect squares)',
      },
    },
  },
  {
    id: 'cls-chap-summary',
    type: 'concept_summary',
    title: 'Classification Summary',
    subtitle: 'Key Takeaway',
    content: {
      summaryData: {
        mainConcept: 'Find the Triad of 3',
        governingRule: 'Group the 3 matching items under one strict rule; the 4th becomes the answer automatically.',
        importantExample: 'Mercury, Mars, Venus, Moon -> Moon is a natural satellite; others are planets.',
        keyTakeaway: 'Focus on why 3 match together, never why 1 feels unfamiliar.',
      },
    },
  },
];

// =============================================================================
// 1. WORD CLASSIFICATION
// =============================================================================

export const WORD_CLASSIFICATION_SEQUENCES: VisualSequence[] = [
  {
    id: 'wc-hook',
    type: 'concept_hook',
    title: 'Word Classification',
    subtitle: 'Taxonomic Odd One Out',
    content: {
      heroStatement: 'Three words share an objective factual class; one belongs to a different tier.',
      explanation: 'Verify biological class, physical state, measurement category, or political status.',
      interactiveParts: [
        { label: 'Natural Science', text: 'Mammal vs Bird vs Amphibian vs Reptile', role: 'Taxonomy' },
        { label: 'GK Domains', text: 'Capital vs Commercial Hub, Metal vs Non-Metal', role: 'Fact Class' },
      ],
    },
  },
  {
    id: 'wc-all-cases',
    type: 'relationship_viz',
    title: 'Word Classification Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Explore the 5 major Word Classification domains.',
      caseExplorer: {
        title: 'Word Classification Cases',
        cases: [
          {
            id: 'wc-bio',
            label: 'Biological Class',
            badge: 'Biology',
            rule: 'Distinguish Mammals (Whale, Dolphin, Bat) from Fish, Birds, or Reptiles.',
            example: 'Sparrow, Eagle, Crow, Bat -> Bat (flying mammal; others are birds).',
            caution: 'Habitat similarity (water/sky) is a common trap.',
            color: 'emerald',
          },
          {
            id: 'wc-geo',
            label: 'Geography & Capitals',
            badge: 'World GK',
            rule: 'Three cities are constitutional capitals; one is a commercial/port city.',
            example: 'Paris, Tokyo, Ottawa, Sydney -> Sydney (capital is Canberra).',
            caution: 'New York, Sydney, Zurich, and Toronto are frequent distractors.',
            color: 'blue',
          },
          {
            id: 'wc-phy',
            label: 'Metals, Units & Devices',
            badge: 'Physics',
            rule: 'Separate conductors, liquids at STP, SI units, or measuring gauges.',
            example: 'Ohm, Volt, Ampere, Thermometer -> Thermometer (instrument; others are electrical units).',
            caution: 'Mercury is a liquid metal; Graphite conducts electricity.',
            color: 'coral',
          },
          {
            id: 'wc-food',
            label: 'Botanical Part (Root vs Stem)',
            badge: 'Botany Trap',
            rule: 'Distinguish roots (Carrot, Radish, Turnip) from modified stems (Potato, Ginger, Onion).',
            example: 'Carrot, Radish, Turnip, Potato -> Potato (underground stem tuber).',
            caution: 'Growing underground does NOT make Potato a root.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'wc-gallery',
    type: 'relationship_viz',
    title: 'Classic Verbal Outliers',
    subtitle: 'Visual Reference',
    content: {
      heroStatement: 'Tap any group to inspect the 3-vs-1 proof.',
      relationPairs: [
        { termA: 'Whale', termB: 'Shark / Trout / Rohu', relation: 'mammal vs fish', note: 'Whale breathes air; others are true fish' },
        { termA: 'Potato', termB: 'Carrot / Radish / Beet', relation: 'stem vs root', note: 'Potato is a stem tuber' },
        { termA: 'Mercury', termB: 'Iron / Copper / Zinc', relation: 'liquid vs solid', note: 'Liquid metal at room temperature' },
        { termA: 'Pluto', termB: 'Mars / Venus / Earth', relation: 'dwarf vs planet', note: 'Reclassified as dwarf planet' },
        { termA: 'Sydney', termB: 'Ottawa / Bern / Tokyo', relation: 'city vs capital', note: 'Canberra is Australia capital' },
        { termA: 'Diamond', termB: 'Ruby / Sapphire / Emerald', relation: 'carbon vs corundum/beryl', note: 'Pure carbon allotrope vs mineral oxides' },
      ],
    },
  },
  {
    id: 'wc-formula',
    type: 'formula_rule',
    title: 'Domain Grouping Protocol',
    subtitle: 'Triad Verification Law',
    content: {
      heroStatement: 'Anchor three words inside one scientific or constitutional category before rejecting the fourth',
      governingFormula: '\\{W_1, W_2, W_3\\} \\in \\text{Domain } D \\quad\\land\\quad W_4 \\notin D',
      formulaVariables: [
        { symbol: 'Biological Class', meaning: 'Mammals (Whale, Bat) vs Fish/Birds — always trump shared habitat' },
        { symbol: 'Botanical Organ', meaning: 'Root (Carrot, Radish, Turnip) vs Modified Stem (Potato, Ginger)' },
      ],
      whenToUse: 'Every Verbal or GK Odd-One-Out MCQ.',
      whenNotToUse: 'Never group by habitat (swims/flies/underground) before checking biological class.',
      simpleExample: '{Carrot, Radish, Beet} = True Roots; Potato = Stem Tuber',
    },
  },
  {
    id: 'wc-compare',
    type: 'comparison',
    title: 'Scientific Class vs Superficial Trait',
    subtitle: 'Distinction',
    content: {
      heroStatement: 'Classify by internal biology or chemistry, not appearance',
      comparisonLeft: {
        title: 'True Scientific Grouping',
        items: ['Bat = Mammal (fur, mammary glands)', 'Potato = Stem tuber (eyes/nodes)', 'Mercury = Metal (liquid at 25°C)'],
        status: 'positive',
      },
      comparisonRight: {
        title: 'Superficial Appearance Trap',
        items: ['Grouping Bat with Birds because it flies', 'Grouping Whale with Fish because it swims', 'Grouping Potato with Carrot because underground'],
        status: 'negative',
      },
    },
  },
  {
    id: 'wc-example',
    type: 'worked_example',
    title: 'Worked Example',
    subtitle: 'Botany Outlier',
    content: {
      heroStatement: 'Solve an evergreen SSC CGL Verbal Classification',
      exampleProblem: {
        statement: 'Odd one out: (A) Ginger  (B) Potato  (C) Turmeric  (D) Radish',
        steps: [
          { stepNumber: 1, title: 'Inspect Underground Organs', explanation: 'Ginger (rhizome), Potato (tuber), and Turmeric (rhizome) are modified stems.' },
          { stepNumber: 2, title: 'Identify True Root', explanation: 'Radish is a true conical taproot.' },
        ],
        finalAnswer: '(D) Radish',
      },
    },
  },
  {
    id: 'wc-summary',
    type: 'concept_summary',
    title: 'Word Classification Summary',
    subtitle: 'Key Takeaway',
    content: {
      summaryData: {
        mainConcept: 'Scientific Over Visual',
        governingRule: 'Prove the exact domain property (Taxonomy, Anatomy, Chemistry, Polity) shared by 3 words.',
        importantExample: 'Carrot, Radish, Turnip (Roots) vs Potato (Stem)',
        keyTakeaway: 'Watch for Bat, Whale, Tomato, Potato, Mercury, and commercial capitals.',
      },
    },
  },
];

export const WORD_CLASSIFICATION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'wc-task-1',
    type: 'match',
    title: 'Outlier Proof Matcher',
    instructions: 'Match each classic outlier word with the reason it stands apart.',
    data: {
      matchPairs: [
        { id: 'wc-m1', left: 'Potato', right: 'Modified stem among roots' },
        { id: 'wc-m2', left: 'Whale', right: 'Mammal among gill-breathing fish' },
        { id: 'wc-m3', left: 'Sydney', right: 'Commercial hub among capitals' },
        { id: 'wc-m4', left: 'Mercury', right: 'Liquid metal at room temperature' },
      ],
      explanation: 'Potato is a stem; Whale is a mammal; Sydney is not Canberra; Mercury is liquid at 25°C.',
    },
  },
  {
    id: 'wc-task-2',
    type: 'conclusion_validation',
    title: 'Choose the Odd One Out',
    instructions: 'Select the odd city among these options.',
    data: {
      statementContext: 'Cities: Tokyo · Ottawa · Canberra · New York',
      options: [
        { id: 'wc-o2', text: 'Tokyo', isCorrect: false },
        { id: 'wc-o1', text: 'New York (Financial city; others are capitals)', isCorrect: true },
        { id: 'wc-o3', text: 'Ottawa', isCorrect: false },
        { id: 'wc-o4', text: 'Canberra', isCorrect: false },
      ],
      explanation: 'Tokyo (Japan), Ottawa (Canada), and Canberra (Australia) are capitals; Washington, D.C. is the US capital.',
    },
  },
  {
    id: 'wc-task-3',
    type: 'ordering',
    title: 'Verbal Elimination Steps',
    instructions: 'Order the steps to solve Word Classification without traps.',
    data: {
      stepsToOrder: [
        { id: 'wc-s1', text: 'Read all 4 words together as a set.', correctOrder: 1 },
        { id: 'wc-s2', text: 'Identify strict scientific/factual class for 3 words.', correctOrder: 2 },
        { id: 'wc-s3', text: 'Verify the 4th word violates that exact class.', correctOrder: 3 },
        { id: 'wc-s4', text: 'Ignore superficial habitat or size illusions.', correctOrder: 4 },
      ],
      explanation: 'Scan all 4 -> Prove Triad of 3 -> Confirm outlier -> Verify scientific rule.',
    },
  },
  {
    id: 'wc-task-4',
    type: 'fill_missing',
    title: 'Complete the Biological Triad',
    instructions: 'Pick the word that breaks the reptile triad (Lizard, Snake, Crocodile, _______).',
    data: {
      sentenceWithBlank: 'Lizard, Snake, Crocodile form a reptile triad; _______ is the mammal outlier.',
      missingOptions: [
        { id: 'wc-f2', text: 'Tortoise', isCorrect: false },
        { id: 'wc-f3', text: 'Chameleon', isCorrect: false },
        { id: 'wc-f1', text: 'Platypus', isCorrect: true },
        { id: 'wc-f4', text: 'Alligator', isCorrect: false },
      ],
      explanation: 'Platypus is an egg-laying mammal, whereas Lizard, Snake, Crocodile, Tortoise, and Chameleon are reptiles.',
    },
  },
];

export const WORD_CLASSIFICATION_PRACTICE: ClassificationSeedQuestion[] = [
  buildQuestion('wc-q-01', 'Word Classification', 'easy', 'Find the odd one out:', ['Carrot', 'Radish', 'Turnip', 'Potato'], 3, 'Carrot, Radish, and Turnip are edible taproots; Potato is a modified underground stem (tuber).', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'general-science']),
  buildQuestion('wc-q-02', 'Word Classification', 'easy', 'Find the odd one out:', ['Sparrow', 'Eagle', 'Bat', 'Pigeon'], 2, 'Sparrow, Eagle, and Pigeon are birds (aves); Bat is a flying mammal.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'general-science']),
  buildQuestion('wc-q-03', 'Word Classification', 'easy', 'Find the odd one out:', ['Ottawa', 'Canberra', 'Paris', 'Sydney'], 3, 'Ottawa (Canada), Canberra (Australia), and Paris (France) are national capitals; Sydney is a commercial city.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'countries-and-capitals', 'geography']),
  buildQuestion('wc-q-04', 'Word Classification', 'medium', 'Find the odd one out:', ['Mercury', 'Iron', 'Copper', 'Aluminium'], 0, 'Mercury is the only metal that stays liquid at room temperature; Iron, Copper, and Aluminium are solid metals.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'general-science']),
  buildQuestion('wc-q-05', 'Word Classification', 'medium', 'Find the odd one out:', ['Whale', 'Shark', 'Trout', 'Salmon'], 0, 'Whale is a warm-blooded marine mammal breathing via lungs; Shark, Trout, and Salmon are gill-breathing fish.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'general-science']),
  buildQuestion('wc-q-06', 'Word Classification', 'medium', 'Find the odd one out:', ['Volt', 'Ampere', 'Watt', 'Barometer'], 3, 'Volt, Ampere, and Watt are electrical SI units; Barometer is a measuring instrument.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'si-units', 'instruments-and-measurements', 'general-science']),
  buildQuestion('wc-q-07', 'Word Classification', 'medium', 'Find the odd one out:', ['Eye', 'Ear', 'Nose', 'Heart'], 3, 'Eye, Ear, and Nose are external sensory organs; Heart is an internal circulatory organ.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'general-science']),
  buildQuestion('wc-q-08', 'Word Classification', 'hard', 'Find the odd one out:', ['Mars', 'Venus', 'Moon', 'Saturn'], 2, 'Mars, Venus, and Saturn are planets orbiting the Sun; Moon is a natural satellite orbiting Earth.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'geography', 'general-science']),
  buildQuestion('wc-q-09', 'Word Classification', 'hard', 'Find the odd one out:', ['Square', 'Rectangle', 'Triangle', 'Cube'], 3, 'Square, Rectangle, and Triangle are 2-dimensional plane figures; Cube is a 3-dimensional solid.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('wc-q-10', 'Word Classification', 'hard', 'Find the odd one out:', ['Cataract', 'Glaucoma', 'Myopia', 'Jaundice'], 3, 'Cataract, Glaucoma, and Myopia are eye disorders; Jaundice affects the liver.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'diseases-and-vectors', 'general-science']),
];

export const WORD_CLASSIFICATION_PYQS: PYQItem[] = [
  buildPYQ('wc-pyq-01', 'SSC CGL Tier-1', 2023, 'Four words have been given, out of which three are alike in some manner and one is different. Select the odd one:', ['Ginger', 'Potato', 'Turmeric', 'Radish'], 3, 'Ginger, Potato, and Turmeric are modified underground stems; Radish is a root.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'general-science', 'ssc-cgl']),
  buildPYQ('wc-pyq-02', 'SSC CHSL', 2022, 'Select the odd word from the given alternatives:', ['Zurich', 'Bern', 'Tokyo', 'Berlin'], 0, 'Bern (Switzerland), Tokyo (Japan), and Berlin (Germany) are national capitals; Zurich is a commercial hub.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'countries-and-capitals', 'geography', 'ssc-chsl']),
  buildPYQ('wc-pyq-03', 'RRB NTPC', 2021, 'Choose the word which is least like the other words in the group:', ['Brass', 'Bronze', 'Steel', 'Copper'], 3, 'Brass (Cu+Zn), Bronze (Cu+Sn), and Steel (Fe+C) are alloys; Copper is a pure metallic element.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'general-science', 'rrb-ntpc']),
  buildPYQ('wc-pyq-04', 'UPSC CSAT', 2020, 'Select the odd one out among the following instruments:', ['Ammeter', 'Voltmeter', 'Ohmmeter', 'Thermostat'], 3, 'Ammeter, Voltmeter, and Ohmmeter measure electrical quantities; Thermostat regulates temperature mechanically/thermally.', ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'instruments-and-measurements', 'upsc-csat']),
];

// =============================================================================
// 2. NUMBER CLASSIFICATION
// =============================================================================

export const NUMBER_CLASSIFICATION_SEQUENCES: VisualSequence[] = [
  {
    id: 'nc-hook',
    type: 'concept_hook',
    title: 'Number Classification',
    subtitle: 'Numerical Odd One Out',
    content: {
      heroStatement: 'Three numbers follow a single algebraic or prime rule; one violates it.',
      explanation: 'Follow the strict priority ladder: Prime -> Cube -> Square -> Divisibility -> Digit Rule.',
      interactiveParts: [
        { label: 'Prime vs Composite', text: '31, 41, 61, 91 -> 91 = 7 × 13 (Composite!)', role: 'Classic Trap' },
        { label: 'Powers & Offsets', text: '64, 125, 216, 144 -> 144 = 12² among cubes', role: 'Power Class' },
      ],
    },
  },
  {
    id: 'nc-all-cases',
    type: 'relationship_viz',
    title: 'All Number Classification Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect all numerical outlier archetypes tested in SSC & Banking.',
      caseExplorer: {
        title: 'All Number Classification Cases',
        cases: [
          {
            id: 'ncc-prime',
            label: 'Prime vs Semi-Prime',
            badge: 'Priority 1',
            rule: 'Three numbers are prime; the fourth looks odd but has hidden factors (7×13=91, 17×3=51).',
            example: '17, 29, 37, 91 -> 91 is divisible by 7 and 13.',
            caution: 'Always test 51, 57, 87, 91, 119, 133 for divisibility by 3, 7, 11.',
            color: 'coral',
          },
          {
            id: 'ncc-pow',
            label: 'Cube vs Square / n³±1',
            badge: 'Priority 2',
            rule: 'Three terms are exact cubes (or squares / n³-1); one sits in a different power family.',
            example: '27, 64, 125, 169 -> 169 = 13² (Square), others are Cubes.',
            caution: 'Remember 64 = 8² AND 4³ — check context from the other 3 terms!',
            color: 'blue',
          },
          {
            id: 'ncc-div',
            label: 'Divisibility / Coprime Factor',
            badge: 'Priority 3',
            rule: 'Three numbers share a common divisor (like 11, 13, or 17); one leaves a remainder.',
            example: '121, 143, 165, 189 -> First three divide by 11; 189 does not.',
            caution: 'Check divisibility by 3, 7, 9, 11, 13.',
            color: 'emerald',
          },
          {
            id: 'ncc-digit',
            label: 'Digit Sum / Product / Outer Digits',
            badge: 'Priority 4',
            rule: 'Middle digit = sum/product of outer digits, OR sum of digits equals a fixed constant.',
            example: '385, 297, 473, 562 -> Middle = First + Last in first 3 (3+5=8, 2+7=9, 4+3=7); 5+2≠6.',
            caution: 'Use digit rules on 3- and 4-digit numbers lacking obvious prime/power links.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'nc-formula',
    type: 'formula_rule',
    title: 'Divisibility & Prime Trap List',
    subtitle: 'High-Speed Filter',
    content: {
      heroStatement: 'Instant composite traps disguised as primes',
      governingFormula: '51=3\\times 17 \\;|\\; 57=3\\times 19 \\;|\\; 87=3\\times 29 \\;|\\; 91=7\\times 13 \\;|\\; 119=7\\times 17',
      formulaVariables: [
        { symbol: '91', meaning: '7 × 13 — #1 most missed pseudo-prime in SSC' },
        { symbol: '119', meaning: '7 × 17 — often paired with 101, 103, 109' },
        { symbol: '133', meaning: '7 × 19 — divisible by 7' },
      ],
      whenToUse: 'Whenever all 4 options are odd numbers ending in 1, 3, 7, or 9.',
      whenNotToUse: 'Skip prime tests if numbers clearly end in 0, 2, 4, 5, 6, 8.',
      simpleExample: '53, 61, 73, 91 -> 91 = 7 × 13 is the lone composite.',
    },
  },
  {
    id: 'nc-compare',
    type: 'comparison',
    title: 'Priority Exponent vs Digit Sum',
    subtitle: 'Rule Ordering',
    content: {
      heroStatement: 'Check Primes & Powers first; drop to Digit Sum only when numbers lack clear roots.',
      comparisonLeft: {
        title: 'High Priority Rules (Test 1st)',
        status: 'positive',
        items: ['Primes vs Semi-Primes (91, 119)', 'Perfect Squares & Cubes (144 vs 125)', 'Exact Common Factor (×11, ×13)'],
      },
      comparisonRight: {
        title: 'Secondary Rules (Test Later)',
        status: 'negative',
        items: ['Sum of digits = constant', 'Middle digit = outer sum', 'Odd / Even parity alone'],
      },
    },
  },
  {
    id: 'nc-example',
    type: 'worked_example',
    title: 'Worked Example',
    subtitle: '3-Digit Rule',
    content: {
      heroStatement: 'Decode a 3-digit digit-position outlier',
      exampleProblem: {
        statement: 'Find the odd number: (A) 385  (B) 297  (C) 473  (D) 562',
        steps: [
          { stepNumber: 1, title: 'Compare Outer + Middle Digits', explanation: '3 + 5 = 8 (385), 2 + 7 = 9 (297), 4 + 3 = 7 (473).' },
          { stepNumber: 2, title: 'Verify 4th Option', explanation: 'In 562, outer sum = 5 + 2 = 7 ≠ 6 (Also 385, 297, 473 divide by 11!).' },
        ],
        finalAnswer: '(D) 562',
      },
    },
  },
  {
    id: 'nc-summary',
    type: 'concept_summary',
    title: 'Number Classification Summary',
    subtitle: 'Key Takeaway',
    content: {
      summaryData: {
        mainConcept: 'Prime -> Power -> Divisor -> Digit',
        governingRule: 'Check 91, 51, 87, 119 for hidden factors first, then squares/cubes and outer-digit rules.',
        importantExample: '121, 143, 165 (÷ 11) vs 189',
        keyTakeaway: 'Never trust odd/even parity until powers, primes, and divisors are checked.',
      },
    },
  },
];

export const NUMBER_CLASSIFICATION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'nc-task-1',
    type: 'match',
    title: 'Pseudo-Prime Factor Matcher',
    instructions: 'Match each tricky number with its hidden prime factorization.',
    data: {
      matchPairs: [
        { id: 'nc-m1', left: '91', right: '7 × 13' },
        { id: 'nc-m2', left: '119', right: '7 × 17' },
        { id: 'nc-m3', left: '87', right: '3 × 29' },
        { id: 'nc-m4', left: '133', right: '7 × 19' },
      ],
      explanation: 'All four are composite numbers commonly planted alongside primes.',
    },
  },
  {
    id: 'nc-task-2',
    type: 'fill_missing',
    title: 'Spot the Cube Outlier',
    instructions: 'Identify which number breaks the cube triad (27, 64, 125, _______).',
    data: {
      sentenceWithBlank: '27, 64, 125 are perfect cubes; _______ is a square outlier.',
      missingOptions: [
        { id: 'nc-f2', text: '216', isCorrect: false },
        { id: 'nc-f1', text: '196', isCorrect: true },
        { id: 'nc-f3', text: '343', isCorrect: false },
        { id: 'nc-f4', text: '512', isCorrect: false },
      ],
      explanation: '196 = 14² (perfect square), whereas 27, 64, 125, 216, 343, 512 are cubes.',
    },
  },
  {
    id: 'nc-task-3',
    type: 'ordering',
    title: 'Numerical Priority Ladder',
    instructions: 'Order Number Classification tests from highest to lowest exam priority.',
    data: {
      stepsToOrder: [
        { id: 'nc-s1', text: 'Check Prime vs Composite factors.', correctOrder: 1 },
        { id: 'nc-s2', text: 'Check Perfect Squares and Cubes (n²±k, n³±k).', correctOrder: 2 },
        { id: 'nc-s3', text: 'Check Common Divisibility (3, 7, 11, 13).', correctOrder: 3 },
        { id: 'nc-s4', text: 'Check Digit Sum or Odd/Even parity.', correctOrder: 4 },
      ],
      explanation: 'Prime -> Powers -> Divisibility -> Digits/Parity prevents weak distractors.',
    },
  },
  {
    id: 'nc-task-4',
    type: 'conclusion_validation',
    title: 'Identify the Outlier Proof',
    instructions: 'Why is 562 the odd number in {385, 297, 473, 562}?',
    data: {
      statementContext: 'Set: 385, 297, 473, 562',
      options: [
        { id: 'nc-o2', text: 'Only 562 is below 600', isCorrect: false },
        { id: 'nc-o3', text: 'Only 562 contains digit 6', isCorrect: false },
        { id: 'nc-o1', text: '385, 297, 473 are divisible by 11; 562 is not', isCorrect: true },
        { id: 'nc-o4', text: 'Others are prime numbers', isCorrect: false },
      ],
      explanation: 'In 385, 297, and 473, first + last digit = middle digit (divisible by 11); 5+2 ≠ 6.',
    },
  },
];

export const NUMBER_CLASSIFICATION_PRACTICE: ClassificationSeedQuestion[] = [
  buildQuestion('nc-q-01', 'Number Classification', 'easy', 'Find the odd number out:', ['27', '64', '125', '144'], 3, '27 (3³), 64 (4³), and 125 (5³) are perfect cubes; 144 (12²) is a square.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('nc-q-02', 'Number Classification', 'easy', 'Find the odd number out:', ['17', '29', '53', '91'], 3, '17, 29, and 53 are prime numbers; 91 = 7 × 13 is composite.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('nc-q-03', 'Number Classification', 'easy', 'Find the odd number out:', ['121', '143', '165', '189'], 3, '121, 143, and 165 are exact multiples of 11; 189 is not divisible by 11.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('nc-q-04', 'Number Classification', 'medium', 'Find the odd number out:', ['385', '297', '473', '562'], 3, 'First + Last digit = Middle digit in 385, 297, 473 (divisible by 11); 562 breaks this rule.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('nc-q-05', 'Number Classification', 'medium', 'Find the odd number out:', ['28', '65', '126', '215'], 3, '28 = 3³+1, 65 = 4³+1, 126 = 5³+1 (n³ + 1 pattern); 215 = 6³ - 1 breaks it.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('nc-q-06', 'Number Classification', 'medium', 'Find the odd number out:', ['125', '216', '343', '729'], 1, '125 (5³), 343 (7³), and 729 (9³) are cubes of odd numbers; 216 (6³) is the cube of an even number.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('nc-q-07', 'Number Classification', 'medium', 'Find the odd number out:', ['101', '103', '109', '119'], 3, '101, 103, and 109 are prime; 119 = 7 × 17 is composite.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('nc-q-08', 'Number Classification', 'hard', 'Find the odd number out:', ['246', '358', '134', '457'], 3, 'First + Second digit = Third digit: 2+4=6 (246), 3+5=8 (358), 1+3=4 (134). In 457, 4+5 = 9 ≠ 7.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('nc-q-09', 'Number Classification', 'hard', 'Find the odd number out:', ['16', '36', '64', '80'], 3, '16 (4²), 36 (6²), and 64 (8²) are even perfect squares; 80 is not a square.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('nc-q-10', 'Number Classification', 'hard', 'Find the odd number out:', ['2412', '3618', '4824', '5224'], 3, 'First two digits ÷ 2 = Last two digits: 24/2=12, 36/2=18, 48/2=24; 52/2 = 26 ≠ 24.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
];

export const NUMBER_CLASSIFICATION_PYQS: PYQItem[] = [
  buildPYQ('nc-pyq-01', 'SSC CGL Tier-1', 2023, 'Four numbers have been given, out of which three are alike and one is different. Select the different number:', ['132', '156', '210', '196'], 3, '132 = 11²+11, 156 = 12²+12, 210 = 14²+14 (n² + n form); 196 = 14² breaks it.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('nc-pyq-02', 'SSC CHSL', 2022, 'Select the odd number from the given alternatives:', ['169', '225', '289', '343'], 3, '169 (13²), 225 (15²), and 289 (17²) are squares of odd numbers; 343 (7³) is a cube.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('nc-pyq-03', 'RRB NTPC', 2021, 'Find the odd number out:', ['51', '57', '87', '59'], 3, '51 (3×17), 57 (3×19), and 87 (3×29) are composite multiples of 3; 59 is prime.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('nc-pyq-04', 'IBPS PO Prelims', 2022, 'Choose the odd number out:', ['729', '512', '343', '256'], 3, '729 (9³), 512 (8³), and 343 (7³) are perfect cubes; 256 (16²) is not a cube.', ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'ibps-po']),
];

// =============================================================================
// 3. ALPHABET CLASSIFICATION
// =============================================================================

export const ALPHABET_CLASSIFICATION_SEQUENCES: VisualSequence[] = [
  {
    id: 'ac-hook',
    type: 'concept_hook',
    title: 'Alphabet Classification',
    subtitle: 'Letter Cluster Odd One Out',
    content: {
      heroStatement: 'Three letter groups share an identical numeric rank difference or opposite law.',
      explanation: 'Write A(1) to Z(26) ranks immediately via EJOTY to expose the lone broken interval.',
      interactiveParts: [
        { label: 'Rank Differences', text: '+2, +2, +2 vs +2, +2, +1', role: 'Interval Rule' },
        { label: 'Vowels & Opposites', text: 'Vowel presence or Sum = 27 pairs', role: 'Structure Rule' },
      ],
    },
  },
  {
    id: 'ac-all-cases',
    type: 'relationship_viz',
    title: 'All Alphabet Classification Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Master every letter-cluster outlier pattern.',
      caseExplorer: {
        title: 'All Alphabet Classification Cases',
        cases: [
          {
            id: 'acc-gap',
            label: 'Uniform Rank Step (+k)',
            badge: '90% SSC',
            rule: 'Compute step differences between consecutive letters across all 4 options.',
            example: 'DFH (+2,+2), MOQ (+2,+2), TVX (+2,+2), CEF (+2,+1) -> CEF is odd.',
            caution: 'Always check the FINAL interval too.',
            color: 'blue',
          },
          {
            id: 'acc-opp',
            label: 'Sum-27 Opposite Pair + Shift',
            badge: 'Complement',
            rule: 'First two letters sum to 27 and shift +k; one group breaks Sum = 27.',
            example: 'AZC, BYE, CXG, DWH -> Check ranks: D(4)+W(23)=27, but gap C+2=E vs H!',
            caution: 'Check both Opposite Sum and third-letter offset.',
            color: 'coral',
          },
          {
            id: 'acc-vowel',
            label: 'Vowel Count Rule',
            badge: 'Fallback',
            rule: 'Three clusters contain exactly 1 vowel (or all consonants); one differs.',
            example: 'BDF, KLM, PQR, AEF -> AEF contains 2 vowels; others have 0.',
            caution: 'Test numeric gaps before falling back to vowels.',
            color: 'emerald',
          },
        ],
      },
    },
  },
  {
    id: 'ac-formula',
    type: 'formula_rule',
    title: 'Rank Vector & Sum-27 Formula',
    subtitle: 'Full-Cluster Check',
    content: {
      heroStatement: 'Compare all adjacent transitions inside every cluster; never stop after Gap 1',
      governingFormula: '\\Delta_1 = L_2 - L_1,\\;\\; \\Delta_2 = L_3 - L_2,\\;\\; L_i + L_j = 27',
      formulaVariables: [
        { symbol: 'EJOTY', meaning: 'Anchor letter ranks E(5), J(10), O(15), T(20), Y(25)' },
        { symbol: 'Sum 27', meaning: 'Verify opposite mirror pairs across every letter slot' },
      ],
      whenToUse: 'All 2-, 3-, and 4-letter Alphabet Classification clusters.',
      whenNotToUse: 'When gaps appear equal across all 4 options -> check Vowel count.',
      simpleExample: 'PRTV (+2,+2,+2) vs FHJK (+2,+2,+1) -> FHJK is the outlier.',
    },
  },
  {
    id: 'ac-compare',
    type: 'comparison',
    title: 'All-Step Scan vs First-Gap Trap',
    subtitle: 'Avoid Early Stop Errors',
    content: {
      heroStatement: 'Traps put the outlier at the LAST transition (Δ₃), mimicking Δ₁ and Δ₂ cleanly.',
      comparisonLeft: {
        title: 'Complete Cluster Check',
        status: 'positive',
        items: ['Verify Δ₁, Δ₂, AND Δ₃ for every cluster', 'Catches (+2, +2, +1) vs (+2, +2, +2)', 'Guarantees zero false positives'],
      },
      comparisonRight: {
        title: 'First-Gap Shortcut Trap',
        status: 'negative',
        items: ['Inspects only the 1st-to-2nd gap', 'Assumes uniform spacing after Δ₁', 'Misses tail deviations like FHJK'],
      },
    },
  },
  {
    id: 'ac-example',
    type: 'worked_example',
    title: 'Worked Example',
    subtitle: 'EJOTY Comparison',
    content: {
      heroStatement: 'Spot the broken step interval across 4 letter clusters',
      exampleProblem: {
        statement: 'Find the odd cluster: (A) PRTV  (B) CEGI  (C) MOQS  (D) FHJK',
        steps: [
          { stepNumber: 1, title: 'Convert First 3 Options', explanation: 'PRTV (16-18-20-22 = +2,+2,+2), CEGI (3-5-7-9 = +2,+2,+2), MOQS (13-15-17-19 = +2,+2,+2).' },
          { stepNumber: 2, title: 'Check FHJK', explanation: 'F(6)-H(8)-J(10)-K(11) gives +2, +2, +1!' },
        ],
        finalAnswer: '(D) FHJK',
      },
    },
  },
  {
    id: 'ac-summary',
    type: 'concept_summary',
    title: 'Alphabet Classification Summary',
    subtitle: 'Key Takeaway',
    content: {
      summaryData: {
        mainConcept: 'Compute All Gaps',
        governingRule: 'Use EJOTY to write all rank gaps; test Opposites (Sum 27) and Vowel counts second.',
        importantExample: 'PRTV (+2,+2,+2) vs FHJK (+2,+2,+1)',
        keyTakeaway: 'Exam setters hide the broken step on the 3rd or 4th letter!',
      },
    },
  },
];

export const ALPHABET_CLASSIFICATION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ac-task-1',
    type: 'match',
    title: 'Interval Signature Matcher',
    instructions: 'Match each letter cluster with its exact numeric rank signature.',
    data: {
      matchPairs: [
        { id: 'ac-m1', left: 'ACEG', right: '+2, +2, +2' },
        { id: 'ac-m2', left: 'DGJM', right: '+3, +3, +3' },
        { id: 'ac-m3', left: 'ZYXW', right: '-1, -1, -1' },
        { id: 'ac-m4', left: 'AZBY', right: 'Opposite pairs (27)' },
      ],
      explanation: 'ACEG shifts +2; DGJM shifts +3; ZYXW reverses -1; AZBY pairs opposites.',
    },
  },
  {
    id: 'ac-task-2',
    type: 'conclusion_validation',
    title: 'Spot the Broken Cluster',
    instructions: 'Identify the odd cluster among BDFH, IKMO, RTVX, and LNPR.',
    data: {
      statementContext: 'BDFH (+2,+2,+2) | IKMO (+2,+2,+2) | RTVX (+2,+2,+2) | Check DFGI (+2,+1,+2)',
      options: [
        { id: 'ac-o2', text: 'BDFH', isCorrect: false },
        { id: 'ac-o3', text: 'RTVX', isCorrect: false },
        { id: 'ac-o1', text: 'DFGI (breaks the +2 interval)', isCorrect: true },
        { id: 'ac-o4', text: 'IKMO', isCorrect: false },
      ],
      explanation: 'F(6) to G(7) is only +1, whereas every other adjacent gap is +2.',
    },
  },
  {
    id: 'ac-task-3',
    type: 'ordering',
    title: 'Cluster Elimination Order',
    instructions: 'Order the steps for Alphabet Classification.',
    data: {
      stepsToOrder: [
        { id: 'ac-s1', text: 'Convert letters to numeric positions (A=1..Z=26).', correctOrder: 1 },
        { id: 'ac-s2', text: 'Write consecutive + / - rank differences.', correctOrder: 2 },
        { id: 'ac-s3', text: 'Test Opposite Pairs (Sum = 27) if differences vary.', correctOrder: 3 },
        { id: 'ac-s4', text: 'Check vowel/consonant counts only as a last resort.', correctOrder: 4 },
      ],
      explanation: 'Ranks -> Step gaps -> 27-Opposites -> Vowel count.',
    },
  },
  {
    id: 'ac-task-4',
    type: 'fill_missing',
    title: 'Find the Non-Opposite Cluster',
    instructions: 'Select the cluster whose first two letters do NOT sum to 27.',
    data: {
      sentenceWithBlank: 'AZ, BY, CX all sum to 27; _______ does not sum to 27.',
      missingOptions: [
        { id: 'ac-f2', text: 'DW', isCorrect: false },
        { id: 'ac-f1', text: 'CV', isCorrect: true },
        { id: 'ac-f3', text: 'EV', isCorrect: false },
        { id: 'ac-f4', text: 'GT', isCorrect: false },
      ],
      explanation: 'C(3) + V(22) = 25 ≠ 27 (True opposite of C is X(24)).',
    },
  },
];

export const ALPHABET_CLASSIFICATION_PRACTICE: ClassificationSeedQuestion[] = [
  buildQuestion('ac-q-01', 'Alphabet Classification', 'easy', 'Find the odd letter cluster out:', ['PRTV', 'CEGI', 'MOQS', 'FHJK'], 3, 'PRTV, CEGI, MOQS follow +2, +2, +2; FHJK is F(6)-H(8)-J(10)-K(11) (+2, +2, +1).', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('ac-q-02', 'Alphabet Classification', 'easy', 'Find the odd letter cluster out:', ['AZB', 'BYC', 'CXD', 'EVG'], 3, 'First + second letters sum to 27 and third = first + 1 (A->B, B->C, C->D); EVG uses E(5)+2 = G(7) instead of F.', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('ac-q-03', 'Alphabet Classification', 'easy', 'Find the odd letter cluster out:', ['ADG', 'JMQ', 'PSV', 'KNQ'], 1, 'ADG (+3,+3), PSV (+3,+3), and KNQ (+3,+3) increase by +3; J(10)-M(13)-Q(17) jumps +3, +4.', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('ac-q-04', 'Alphabet Classification', 'medium', 'Find the odd letter cluster out:', ['AEIO', 'UAEI', 'OEIA', 'ABCD'], 3, 'AEIO, UAEI, and OEIA consist solely of vowels; ABCD includes consonants.', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('ac-q-05', 'Alphabet Classification', 'medium', 'Find the odd letter cluster out:', ['ZXVT', 'SQOM', 'PNLJ', 'KIHE'], 3, 'Steps backward by -2: Z(26)X(24)V(22)T(20), S(19)Q(17)O(15)M(13), P(16)N(14)L(12)J(10); KIHE = 11-9-8-5 (breaks -2).', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('ac-q-06', 'Alphabet Classification', 'medium', 'Find the odd letter cluster out:', ['DHL', 'PTX', 'AEI', 'CGJ'], 3, 'D(4)-H(8)-L(12), P(16)-T(20)-X(24), and A(1)-E(5)-I(9) follow +4, +4; C(3)-G(7)-J(10) is +4, +3.', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('ac-q-07', 'Alphabet Classification', 'medium', 'Find the odd letter cluster out:', ['MNOP', 'RSTU', 'EFGH', 'WXZA'], 3, 'MNOP, RSTU, and EFGH are four consecutive letters (+1,+1,+1); WXZA skips Y.', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('ac-q-08', 'Alphabet Classification', 'hard', 'Find the odd letter cluster out:', ['GTHS', 'KPLO', 'UFVE', 'MNOP'], 3, 'G-T, H-S; K-P, L-O; U-F, V-E are pairs of 27-complement opposites; MNOP breaks opposite pairing on N-O.', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('ac-q-09', 'Alphabet Classification', 'hard', 'Find the odd letter cluster out:', ['ACFJ', 'BDGK', 'CEHL', 'DFIN'], 3, 'Progressive steps (+2, +3, +4): A+2=C+3=F+4=J; B+2=D+3=G+4=K; C+2=E+3=H+4=L. DFIN jumps +2,+3,+5.', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('ac-q-10', 'Alphabet Classification', 'hard', 'Find the odd letter cluster out:', ['BDF', 'TVX', 'KMO', 'HJN'], 3, 'BDF, TVX, and KMO follow +2, +2; H(8)-J(10)-N(14) jumps +2, +4.', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
];

export const ALPHABET_CLASSIFICATION_PYQS: PYQItem[] = [
  buildPYQ('ac-pyq-01', 'SSC CGL Tier-1', 2023, 'Select the letter-cluster that is different from the other three:', ['GIKM', 'DFHJ', 'PRTV', 'ACEH'], 3, 'GIKM, DFHJ, and PRTV have uniform +2 steps; A(1)-C(3)-E(5)-H(8) ends with +3.', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('ac-pyq-02', 'SSC CHSL', 2023, 'Select the odd letter-cluster from the given alternatives:', ['BFJ', 'CGK', 'DHL', 'EIO'], 3, 'BFJ (+4,+4), CGK (+4,+4), and DHL (+4,+4) step by +4; E(5)-I(9)-O(15) steps by +4, +6.', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('ac-pyq-03', 'RRB NTPC', 2022, 'Find the odd letter cluster out:', ['ZUP', 'TPL', 'NJF', 'RNJ'], 0, 'TPL, NJF, and RNJ step backward by -4, -4; Z(26)-U(21)-P(16) steps backward by -5, -5.', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('ac-pyq-04', 'SSC MTS', 2022, 'Choose the odd letter cluster:', ['AZ', 'BY', 'CX', 'DY'], 3, 'AZ (1+26), BY (2+25), and CX (3+24) are 27-complement opposite pairs; D(4) + Y(25) = 29 ≠ 27.', ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
];

// =============================================================================
// 4. SEMANTIC CLASSIFICATION
// =============================================================================

export const SEMANTIC_CLASSIFICATION_SEQUENCES: VisualSequence[] = [
  {
    id: 'sc-hook',
    type: 'concept_hook',
    title: 'Semantic Classification',
    subtitle: 'Meaning, Polarity & Disciplines',
    content: {
      heroStatement: 'Three words share a synonym tone, intensity degree, or academic discipline; one breaks it.',
      explanation: 'Test positive vs negative connotation, emotion scale, or -ology subject domain.',
      interactiveParts: [
        { label: 'Synonym Triad', text: '3 synonyms + 1 antonym -> Pick the opposite tone', role: 'Lexical' },
        { label: 'Scientific -Ology', text: '3 Earth sciences vs 1 Space science', role: 'Academic' },
      ],
    },
  },
  {
    id: 'sc-all-cases',
    type: 'relationship_viz',
    title: 'Semantic Classification Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect all meaning and discipline classification checks.',
      caseExplorer: {
        title: 'Semantic Classification Cases',
        cases: [
          {
            id: 'scc-tone',
            label: '3 Synonyms + 1 Antonym',
            badge: 'Vocabulary',
            rule: 'Three words carry identical positive/negative meaning; the outlier is the exact opposite.',
            example: 'Courageous, Valiant, Brave, Timid -> Timid (opposite trait).',
            caution: 'Keep track of positive vs negative connotation cleanly.',
            color: 'blue',
          },
          {
            id: 'scc-deg',
            label: 'Intensity vs Neutral Outlier',
            badge: 'Degree',
            rule: 'Three terms describe extremes (Furious, Livid, Enraged); one describes calm/neutrality.',
            example: 'Ecstatic, Thrilled, Elated, Melancholy -> Melancholy (sadness among joy).',
            caution: 'Distinguish mild vs extreme if all 4 have the same sign.',
            color: 'coral',
          },
          {
            id: 'scc-sci',
            label: 'Science & Study Domain',
            badge: '-Ology',
            rule: 'Three disciplines study living organisms (or rocks/earth); one studies a separate domain.',
            example: 'Botany, Zoology, Ecology, Astronomy -> Astronomy (celestial bodies; others study terrestrial life).',
            caution: 'Watch for medical specialties vs pure biology.',
            color: 'emerald',
          },
        ],
      },
    },
  },
  {
    id: 'sc-formula',
    type: 'formula_rule',
    title: 'Connotation Polarity & Intensity Rule',
    subtitle: 'Lexical Classification',
    content: {
      heroStatement: 'Audit Synonym Polarity (+ / -) first, then Degree of Intensity',
      governingFormula: '\\{W_1, W_2, W_3\\} \\in \\text{Polarity } (+ / -) \\quad\\land\\quad W_4 \\in \\text{Opposite Polarity}',
      formulaVariables: [
        { symbol: 'Synonym / Antonym', meaning: '3 words praise/increase vs 1 criticizes/decreases' },
        { symbol: '-ology Root', meaning: 'Distinguish organ medicine from zoology/celestial study' },
      ],
      whenToUse: 'Abstract adjectives, verbs, emotions, and academic disciplines.',
      whenNotToUse: 'Check word part-of-speech (Noun vs Verb) if meanings seem closely linked.',
      simpleExample: 'Ecstatic, Thrilled, Elated (+) vs Melancholy (-) -> Melancholy',
    },
  },
  {
    id: 'sc-compare',
    type: 'comparison',
    title: 'Positive Triad vs Lone Antonym',
    subtitle: 'Semantic Speed Check',
    content: {
      heroStatement: 'Look for sign flip first before comparing subtle intensity differences.',
      comparisonLeft: {
        title: 'Direct Connotation Polarity',
        status: 'positive',
        items: ['3 generous/honest words + 1 deceitful word', '3 constructive verbs + 1 destructive verb', 'Clear semantic opposite stands out'],
      },
      comparisonRight: {
        title: 'Intensity Mismatch Check',
        status: 'negative',
        items: ['Applied when all 4 words share the same sign', 'Example: Whisper, Murmur, Mutter vs Shout', '3 mild intensities vs 1 extreme degree'],
      },
    },
  },
  {
    id: 'sc-example',
    type: 'worked_example',
    title: 'Worked Example',
    subtitle: 'Academic Discipline',
    content: {
      heroStatement: 'Separate human clinical medicine from earth science',
      exampleProblem: {
        statement: 'Find the odd one out: (A) Cardiology  (B) Neurology  (C) Nephrology  (D) Geology',
        steps: [
          { stepNumber: 1, title: 'Inspect Root Disciplines', explanation: 'Cardiology (heart), Neurology (nerves), and Nephrology (kidney) study human organs.' },
          { stepNumber: 2, title: 'Identify Domain Break', explanation: 'Geology studies Earth crust & rocks.' },
        ],
        finalAnswer: '(D) Geology',
      },
    },
  },
  {
    id: 'sc-summary',
    type: 'concept_summary',
    title: 'Semantic Classification Summary',
    subtitle: 'Key Takeaway',
    content: {
      summaryData: {
        mainConcept: 'Polarity & Domain Match',
        governingRule: 'Check Connotation (+ / -), Intensity Tier, and Discipline Root (-ology).',
        importantExample: 'Joyful, Elated, Jubilant vs Gloomy',
        keyTakeaway: 'When 3 words are synonyms, the lone antonym is always the answer.',
      },
    },
  },
];

export const SEMANTIC_CLASSIFICATION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sc-task-1',
    type: 'match',
    title: 'Semantic Polarity Matcher',
    instructions: 'Match each semantic outlier with why it breaks the other 3 words.',
    data: {
      matchPairs: [
        { id: 'sc-m1', left: 'Timid', right: 'Lone antonym among Brave triad' },
        { id: 'sc-m2', left: 'Astronomy', right: 'Space science among Life sciences' },
        { id: 'sc-m3', left: 'Benevolent', right: 'Positive trait among Cruel triad' },
        { id: 'sc-m4', left: 'Tranquil', right: 'Calm state among Chaos triad' },
      ],
      explanation: 'Spotting opposite tone (+ vs -) resolves vocabulary outliers rapidly.',
    },
  },
  {
    id: 'sc-task-2',
    type: 'fill_missing',
    title: 'Complete the Synonym Outlier Check',
    instructions: 'Pick the antonym outlier for {Frugal, Thrifty, Economical, _______}.',
    data: {
      sentenceWithBlank: 'Frugal, Thrifty, Economical mean careful spending; _______ means wasteful.',
      missingOptions: [
        { id: 'sc-f2', text: 'Prudent', isCorrect: false },
        { id: 'sc-f3', text: 'Sparing', isCorrect: false },
        { id: 'sc-f1', text: 'Extravagant', isCorrect: true },
        { id: 'sc-f4', text: 'Cautious', isCorrect: false },
      ],
      explanation: 'Extravagant means spending recklessly, opposite to Frugal, Thrifty, and Economical.',
    },
  },
  {
    id: 'sc-task-3',
    type: 'ordering',
    title: 'Vocabulary Grouping Sequence',
    instructions: 'Order the steps for semantic odd-one-out problems.',
    data: {
      stepsToOrder: [
        { id: 'sc-s1', text: 'Tag each word positive (+) or negative (-).', correctOrder: 1 },
        { id: 'sc-s2', text: 'Check if a 3-to-1 polarity split exists.', correctOrder: 2 },
        { id: 'sc-s3', text: 'If all match tone, compare intensity scale.', correctOrder: 3 },
        { id: 'sc-s4', text: 'Otherwise test academic/subject root.', correctOrder: 4 },
      ],
      explanation: 'Polarity (+ / -) -> Degree scale -> Discipline root.',
    },
  },
  {
    id: 'sc-task-4',
    type: 'conclusion_validation',
    title: '-Ology Domain Outlier',
    instructions: 'Pick the outlier in {Cardiology, Nephrology, Neurology, Entomology}.',
    data: {
      statementContext: 'Cardiology · Nephrology · Neurology · Entomology',
      options: [
        { id: 'sc-o2', text: 'Cardiology', isCorrect: false },
        { id: 'sc-o1', text: 'Entomology (studies insects; others are human organ medicine)', isCorrect: true },
        { id: 'sc-o3', text: 'Nephrology', isCorrect: false },
        { id: 'sc-o4', text: 'Neurology', isCorrect: false },
      ],
      explanation: 'Cardiology (heart), Nephrology (kidney), and Neurology (nerves) are human medical branches; Entomology studies insects.',
    },
  },
];

export const SEMANTIC_CLASSIFICATION_PRACTICE: ClassificationSeedQuestion[] = [
  buildQuestion('sc-q-01', 'Semantic Classification', 'easy', 'Find the odd word out:', ['Brave', 'Courageous', 'Valiant', 'Timid'], 3, 'Brave, Courageous, and Valiant are synonyms; Timid is an antonym.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('sc-q-02', 'Semantic Classification', 'easy', 'Find the odd word out:', ['Botany', 'Zoology', 'Microbiology', 'Geology'], 3, 'Botany, Zoology, and Microbiology study living organisms; Geology studies Earth rocks and crust.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'sciences-and-studies', 'general-science']),
  buildQuestion('sc-q-03', 'Semantic Classification', 'easy', 'Find the odd word out:', ['Happy', 'Joyful', 'Elated', 'Melancholy'], 3, 'Happy, Joyful, and Elated denote joy; Melancholy denotes deep sadness.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('sc-q-04', 'Semantic Classification', 'medium', 'Find the odd word out:', ['Frugal', 'Thrifty', 'Economical', 'Extravagant'], 3, 'Frugal, Thrifty, and Economical mean careful with money; Extravagant is the opposite.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('sc-q-05', 'Semantic Classification', 'medium', 'Find the odd word out:', ['Whisper', 'Murmur', 'Mutter', 'Bellow'], 3, 'Whisper, Murmur, and Mutter are soft low vocalizations; Bellow is a loud roar.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('sc-q-06', 'Semantic Classification', 'medium', 'Find the odd word out:', ['Cardiology', 'Nephrology', 'Neurology', 'Entomology'], 3, 'Cardiology, Nephrology, and Neurology are human medical specialties; Entomology studies insects.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'sciences-and-studies', 'general-science']),
  buildQuestion('sc-q-07', 'Semantic Classification', 'medium', 'Find the odd word out:', ['Calm', 'Serene', 'Tranquil', 'Turbulent'], 3, 'Calm, Serene, and Tranquil mean peaceful; Turbulent is the opposite.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('sc-q-08', 'Semantic Classification', 'hard', 'Find the odd word out:', ['Transparent', 'Lucid', 'Clear', 'Opaque'], 3, 'Transparent, Lucid, and Clear allow light/understanding through; Opaque is the antonym.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('sc-q-09', 'Semantic Classification', 'hard', 'Find the odd word out:', ['Ephemeral', 'Transient', 'Fleeting', 'Perpetual'], 3, 'Ephemeral, Transient, and Fleeting mean short-lived; Perpetual means everlasting.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('sc-q-10', 'Semantic Classification', 'hard', 'Find the odd word out:', ['Benevolent', 'Altruistic', 'Charitable', 'Malevolent'], 3, 'Benevolent, Altruistic, and Charitable denote kindness; Malevolent denotes ill will.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
];

export const SEMANTIC_CLASSIFICATION_PYQS: PYQItem[] = [
  buildPYQ('sc-pyq-01', 'SSC CGL Tier-1', 2023, 'Select the odd word out:', ['Honesty', 'Integrity', 'Truthfulness', 'Hypocrisy'], 3, 'Honesty, Integrity, and Truthfulness denote moral uprightness; Hypocrisy is its opposite.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('sc-pyq-02', 'SSC CHSL', 2022, 'Find the odd word out:', ['Ecology', 'Dermatology', 'Ophthalmology', 'Orthopedics'], 0, 'Dermatology (skin), Ophthalmology (eye), and Orthopedics (bones) are clinical medical specialties; Ecology studies ecosystems.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'sciences-and-studies', 'ssc-chsl']),
  buildPYQ('sc-pyq-03', 'RRB NTPC', 2021, 'Select the odd one:', ['Pride', 'Pack', 'Flock', 'Cow'], 3, 'Pride (lions), Pack (wolves), and Flock (birds/sheep) are collective nouns; Cow is a singular animal noun.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('sc-pyq-04', 'OPSC CSAT', 2022, 'Select the odd term out:', ['Abundant', 'Plentiful', 'Copious', 'Meager'], 3, 'Abundant, Plentiful, and Copious mean large quantity; Meager means scarce.', ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'opsc']),
];

// =============================================================================
// 5. PAIR & TRIPLET CLASSIFICATION
// =============================================================================

export const PAIR_CLASSIFICATION_SEQUENCES: VisualSequence[] = [
  {
    id: 'pc-hook',
    type: 'concept_hook',
    title: 'Pair & Triplet Classification',
    subtitle: 'Relational & Set Odd One Out',
    content: {
      heroStatement: 'Three pairs obey the same directional formula or relation; one pair breaks or reverses it.',
      explanation: 'Verify both the connecting law AND strict Left -> Right arrow order.',
      interactiveParts: [
        { label: 'Word Pairs', text: '3 (Worker : Tool) vs 1 reversed (Tool : Worker)', role: 'Direction Check' },
        { label: 'Number Pairs', text: '3 follow (n, n²+n) vs 1 breaks offset', role: 'Formula Check' },
      ],
    },
  },
  {
    id: 'pc-all-cases',
    type: 'relationship_viz',
    title: 'Pair & Triplet Classification Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect all pair and triplet odd-one-out structures.',
      caseExplorer: {
        title: 'Pair & Triplet Classification Cases',
        cases: [
          {
            id: 'pcc-dir',
            label: 'Directional Reversal Pair',
            badge: 'Word Pair',
            rule: 'Three pairs follow A -> B (Worker -> Tool / Country -> Capital); one flips to B -> A.',
            example: '(India:Delhi), (Japan:Tokyo), (France:Paris), (Canberra:Australia) -> Reversed!',
            caution: 'Do not accept a reversed valid fact as matching.',
            color: 'coral',
          },
          {
            id: 'pcc-numpair',
            label: 'Algebraic Pair (n : f(n))',
            badge: 'Math Pair',
            rule: 'Three pairs obey y = n²±k, n³±k, or m×n+c; the odd pair deviates.',
            example: '(4:68), (5:130), (6:222), (7:343) -> 4³+4=68, 5³+5=130, 6³+6=222; 7³=343 (missing +7).',
            caution: 'Verify the exact constant (+n vs +0) on every pair.',
            color: 'blue',
          },
          {
            id: 'pcc-triplet',
            label: '3-Number Set (A, B, C)',
            badge: 'SSC CGL',
            rule: 'Three triplets satisfy B = (A+C)/2, B = A×C, or outer difference squared.',
            example: '(3, 18, 6), (4, 24, 6), (5, 30, 6), (7, 40, 6) -> Middle = A×C; 7×6=42 ≠ 40.',
            caution: 'Always test the exact middle-term equation across all 4 sets.',
            color: 'emerald',
          },
        ],
      },
    },
  },
  {
    id: 'pc-formula',
    type: 'formula_rule',
    title: 'Relation Direction & Triplet Equation Law',
    subtitle: 'Pair Classification',
    content: {
      heroStatement: 'Verify BOTH the mathematical/conceptual rule AND left->right direction (A -> B)',
      governingFormula: 'A : B \\implies B = f(A) \\quad\\land\\quad (A \\to B \\neq B \\to A)',
      formulaVariables: [
        { symbol: 'Direction', meaning: 'Worker : Tool vs Tool : Worker — reversed order makes an otherwise true pair odd' },
        { symbol: 'Triplet (A,B,C)', meaning: 'Test B = A×C, B = (A+C)/2, or A² + C² = B across all 4 triplets' },
      ],
      whenToUse: 'Word pairs, Number pairs (n : n²±k), and Number triplets (A, B, C).',
      whenNotToUse: 'Ensure left-to-right arrow direction is preserved strictly across options 1-4.',
      simpleExample: 'India:New Delhi, Japan:Tokyo, Canberra:Australia -> Canberra:Australia reverses Country:Capital',
    },
  },
  {
    id: 'pc-compare',
    type: 'comparison',
    title: 'Consistent Arrow vs Reversed Trap',
    subtitle: 'Directional Vigilance',
    content: {
      heroStatement: 'Even a factually accurate pair is ODD if its left-to-right direction flips.',
      comparisonLeft: {
        title: 'Consistent Pair Order (Valid)',
        status: 'positive',
        items: ['Country : Capital across 3 pairs', 'Worker : Tool across 3 pairs', 'Base n : Formula f(n) on left->right'],
      },
      comparisonRight: {
        title: 'Flipped Pair Order (Odd Outlier)',
        status: 'negative',
        items: ['Capital : Country on 1 pair', 'Tool : Worker (Scalpel : Surgeon)', 'Reversed n² : n among n : n² pairs'],
      },
    },
  },
  {
    id: 'pc-example',
    type: 'worked_example',
    title: 'Worked Example',
    subtitle: 'Number Pair Check',
    content: {
      heroStatement: 'Find the odd number-pair among cubic transforms',
      exampleProblem: {
        statement: 'Select the odd pair: (A) 4 : 68  (B) 5 : 130  (C) 6 : 222  (D) 7 : 343',
        steps: [
          { stepNumber: 1, title: 'Evaluate Cubic Law', explanation: '4³+4 = 68; 5³+5 = 130; 6³+6 = 222 (Law = n³ + n).' },
          { stepNumber: 2, title: 'Test Option D', explanation: '7³ + 7 = 350 ≠ 343.' },
        ],
        finalAnswer: '(D) 7 : 343',
      },
    },
  },
  {
    id: 'pc-summary',
    type: 'concept_summary',
    title: 'Pair Classification Summary',
    subtitle: 'Key Takeaway',
    content: {
      summaryData: {
        mainConcept: 'Formula + Arrow Parity',
        governingRule: 'Check both the relationship rule and Left -> Right order on all 4 pairs/triplets.',
        importantExample: '(4:68), (5:130), (6:222) vs (7:343)',
        keyTakeaway: 'A true fact in reversed order is still the Odd One Out!',
      },
    },
  },
];

export const PAIR_CLASSIFICATION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'pc-task-1',
    type: 'match',
    title: 'Pair Law Matcher',
    instructions: 'Match each pair set with why it breaks the rule.',
    data: {
      matchPairs: [
        { id: 'pc-m1', left: '7 : 343 (among n³+n)', right: 'Missing +n offset' },
        { id: 'pc-m2', left: 'Scalpel : Surgeon', right: 'Reversed Tool : Worker' },
        { id: 'pc-m3', left: '(7, 40, 6)', right: 'Middle ≠ A × C (7×6=42)' },
        { id: 'pc-m4', left: 'Delhi : India', right: 'Reversed Capital : Country' },
      ],
      explanation: 'Pairs fail either by mathematical formula mismatch or inverted direction.',
    },
  },
  {
    id: 'pc-task-2',
    type: 'conclusion_validation',
    title: 'Spot the Odd Triplet',
    instructions: 'Find the odd number set in (3, 15, 5), (4, 24, 6), (5, 35, 7), (6, 40, 7).',
    data: {
      statementContext: 'Rule across triad: Middle = First × Third',
      options: [
        { id: 'pc-o2', text: '(3, 15, 5)', isCorrect: false },
        { id: 'pc-o3', text: '(4, 24, 6)', isCorrect: false },
        { id: 'pc-o1', text: '(6, 40, 7) — 6×7 = 42 ≠ 40', isCorrect: true },
        { id: 'pc-o4', text: '(5, 35, 7)', isCorrect: false },
      ],
      explanation: '3×5=15, 4×6=24, 5×7=35, whereas 6×7 = 42 ≠ 40.',
    },
  },
  {
    id: 'pc-task-3',
    type: 'ordering',
    title: 'Pair Verification Steps',
    instructions: 'Order the steps to evaluate Pair Classification problems.',
    data: {
      stepsToOrder: [
        { id: 'pc-s1', text: 'Determine exact rule linking A to B in Pair 1.', correctOrder: 1 },
        { id: 'pc-s2', text: 'Verify direction (A -> B vs B -> A) in all 4 pairs.', correctOrder: 2 },
        { id: 'pc-s3', text: 'Confirm 3 pairs satisfy the exact equation or slot.', correctOrder: 3 },
        { id: 'pc-s4', text: 'Select the sole breaking pair or triplet.', correctOrder: 4 },
      ],
      explanation: 'Formula -> Direction parity -> Confirm triad of 3 -> Select outlier.',
    },
  },
  {
    id: 'pc-task-4',
    type: 'fill_missing',
    title: 'Identify Reversed Capital Pair',
    instructions: 'Pick the pair that reverses Country : Capital.',
    data: {
      sentenceWithBlank: 'India:Delhi, Japan:Tokyo, France:Paris follow Country:Capital; _______ reverses it.',
      missingOptions: [
        { id: 'pc-f2', text: 'UK : London', isCorrect: false },
        { id: 'pc-f1', text: 'Canberra : Australia', isCorrect: true },
        { id: 'pc-f3', text: 'China : Beijing', isCorrect: false },
        { id: 'pc-f4', text: 'Bangladesh : Dhaka', isCorrect: false },
      ],
      explanation: 'Canberra : Australia flips to Capital : Country instead of Country : Capital.',
    },
  },
];

export const PAIR_CLASSIFICATION_PRACTICE: ClassificationSeedQuestion[] = [
  buildQuestion('pc-q-01', 'Pair & Triplet Classification', 'easy', 'Find the odd pair out:', ['India : New Delhi', 'Japan : Tokyo', 'France : Paris', 'Canberra : Australia'], 3, 'First 3 pairs follow Country : Capital; Canberra : Australia reverses order to Capital : Country.', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'countries-and-capitals', 'geography', 'reasoning-ability']),
  buildQuestion('pc-q-02', 'Pair & Triplet Classification', 'easy', 'Find the odd number-pair out:', ['4 : 68', '5 : 130', '6 : 222', '7 : 343'], 3, '4³+4=68, 5³+5=130, 6³+6=222 follow n³+n; 7³=343 omits +7.', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('pc-q-03', 'Pair & Triplet Classification', 'easy', 'Find the odd pair out:', ['Sculptor : Chisel', 'Tailor : Needle', 'Mason : Trowel', 'Scalpel : Surgeon'], 3, 'First 3 pairs follow Worker : Tool; Scalpel : Surgeon reverses to Tool : Worker.', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'tools-and-workers', 'reasoning-ability']),
  buildQuestion('pc-q-04', 'Pair & Triplet Classification', 'medium', 'Find the odd number-pair out:', ['12 : 144', '15 : 225', '17 : 289', '19 : 380'], 3, '12²=144, 15²=225, 17²=289 follow n : n²; 19² = 361 ≠ 380.', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('pc-q-05', 'Pair & Triplet Classification', 'medium', 'Find the odd pair out:', ['Thermometer : Temperature', 'Barometer : Pressure', 'Ammeter : Current', 'Hygrometer : Wind'], 3, 'Hygrometer measures Humidity (Anemometer measures Wind).', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'instruments-and-measurements', 'general-science', 'reasoning-ability']),
  buildQuestion('pc-q-06', 'Pair & Triplet Classification', 'medium', 'Find the odd number triplet out:', ['(3, 15, 5)', '(4, 24, 6)', '(5, 35, 7)', '(6, 40, 7)'], 3, 'Middle = First × Third in (3,15,5), (4,24,6), (5,35,7); 6×7 = 42 ≠ 40.', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('pc-q-07', 'Pair & Triplet Classification', 'medium', 'Find the odd pair out:', ['Force : Newton', 'Pressure : Pascal', 'Power : Joule', 'Resistance : Ohm'], 2, 'Force->Newton, Pressure->Pascal, Resistance->Ohm are exact SI units; SI unit of Power is Watt (Joule is Work/Energy).', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'si-units', 'general-science', 'reasoning-ability']),
  buildQuestion('pc-q-08', 'Pair & Triplet Classification', 'hard', 'Find the odd number-pair out:', ['8 : 56', '9 : 72', '11 : 110', '12 : 144'], 3, '8×(8-1)=56, 9×8=72, 11×10=110 follow n : n(n-1); 12×11 = 132 ≠ 144.', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
  buildQuestion('pc-q-09', 'Pair & Triplet Classification', 'hard', 'Find the odd pair out:', ['Lion : Den', 'Horse : Stable', 'Bee : Apiary', 'Bird : Sky'], 3, 'Lion:Den, Horse:Stable, and Bee:Apiary pair Animal : Shelter; Bird:Sky pairs Animal : Flight Space (Nest is shelter).', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'animals-and-habitats', 'reasoning-ability']),
  buildQuestion('pc-q-10', 'Pair & Triplet Classification', 'hard', 'Find the odd number-pair out:', ['24 : 8', '45 : 20', '36 : 18', '52 : 12'], 3, 'Right number = Product of digits of Left: 2×4=8, 4×5=20, 3×6=18; 5×2 = 10 ≠ 12.', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'reasoning-ability']),
];

export const PAIR_CLASSIFICATION_PYQS: PYQItem[] = [
  buildPYQ('pc-pyq-01', 'SSC CGL Tier-1', 2023, 'Select the odd number-pair from the given alternatives:', ['11 : 120', '13 : 168', '15 : 224', '17 : 290'], 3, '11²-1=120, 13²-1=168, 15²-1=224 follow n : n² - 1; 17² + 1 = 290 breaks it.', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('pc-pyq-02', 'SSC CHSL', 2022, 'Select the odd word-pair out:', ['Pen : Write', 'Knife : Cut', 'Axe : Chop', 'Gun : Bullet'], 3, 'First 3 pairs follow Tool : Action; Gun : Bullet pairs Weapon : Ammunition (Fire/Shoot is action).', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'tools-and-workers', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('pc-pyq-03', 'RRB NTPC', 2022, 'Find the odd number-pair out:', ['7 : 49', '9 : 81', '12 : 144', '14 : 198'], 3, '7²=49, 9²=81, 12²=144; 14² = 196 ≠ 198.', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('pc-pyq-04', 'IBPS PO Prelims', 2021, 'Select the odd word-pair out:', ['Bangladesh : Taka', 'Japan : Yen', 'UK : Pound', 'France : Peso'], 3, 'First 3 pairs match Country : Currency correctly; France uses Euro (not Peso).', ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'country-currency', 'geography', 'reasoning-ability', 'ibps-po']),
];

export const CLASSIFICATION_SUBTOPIC_BUNDLES: Record<
  ClassificationSubtopicKey,
  {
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
    practiceQuestions: ClassificationSeedQuestion[];
    pyqs: PYQItem[];
    tagSlugs: string[];
  }
> = {
  word_classification: {
    nodeId: 'cd010000-0000-4000-8000-000000000001',
    slug: 'Word_Classification',
    title: 'Word Classification',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Classification/Word_Classification',
    serialNumber: '01.01.02.01',
    lessonId: 'cd010000-0000-4000-9000-000000000001',
    topicId: 'cd010000-0000-4000-7000-000000000001',
    summary: 'Taxonomic classes, roots vs stems, capitals, elements, and anatomical domains.',
    sequences: WORD_CLASSIFICATION_SEQUENCES,
    tasks: WORD_CLASSIFICATION_TASKS,
    practiceQuestions: WORD_CLASSIFICATION_PRACTICE,
    pyqs: WORD_CLASSIFICATION_PYQS,
    tagSlugs: ['word-classification', 'classification', 'odd-one-out', 'reasoning-ability'],
  },
  number_classification: {
    nodeId: 'cd010000-0000-4000-8000-000000000002',
    slug: 'Number_Classification',
    title: 'Number Classification',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Classification/Number_Classification',
    serialNumber: '01.01.02.02',
    lessonId: 'cd010000-0000-4000-9000-000000000002',
    topicId: 'cd010000-0000-4000-7000-000000000002',
    summary: 'Primes, pseudo-primes, squares, cubes, divisibility, and outer-digit patterns.',
    sequences: NUMBER_CLASSIFICATION_SEQUENCES,
    tasks: NUMBER_CLASSIFICATION_TASKS,
    practiceQuestions: NUMBER_CLASSIFICATION_PRACTICE,
    pyqs: NUMBER_CLASSIFICATION_PYQS,
    tagSlugs: ['number-classification', 'classification', 'odd-one-out', 'reasoning-ability'],
  },
  alphabet_classification: {
    nodeId: 'cd010000-0000-4000-8000-000000000003',
    slug: 'Alphabet_Classification',
    title: 'Alphabet Classification',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Classification/Alphabet_Classification',
    serialNumber: '01.01.02.03',
    lessonId: 'cd010000-0000-4000-9000-000000000003',
    topicId: 'cd010000-0000-4000-7000-000000000003',
    summary: 'EJOTY rank intervals, sum-27 opposites, progressive gaps, and vowel parity.',
    sequences: ALPHABET_CLASSIFICATION_SEQUENCES,
    tasks: ALPHABET_CLASSIFICATION_TASKS,
    practiceQuestions: ALPHABET_CLASSIFICATION_PRACTICE,
    pyqs: ALPHABET_CLASSIFICATION_PYQS,
    tagSlugs: ['alphabet-classification', 'classification', 'odd-one-out', 'reasoning-ability'],
  },
  semantic_classification: {
    nodeId: 'cd010000-0000-4000-8000-000000000004',
    slug: 'Semantic_Classification',
    title: 'Semantic Classification',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Classification/Semantic_Classification',
    serialNumber: '01.01.02.04',
    lessonId: 'cd010000-0000-4000-9000-000000000004',
    topicId: 'cd010000-0000-4000-7000-000000000004',
    summary: 'Synonym triads, antonym outliers, intensity levels, and -ology domains.',
    sequences: SEMANTIC_CLASSIFICATION_SEQUENCES,
    tasks: SEMANTIC_CLASSIFICATION_TASKS,
    practiceQuestions: SEMANTIC_CLASSIFICATION_PRACTICE,
    pyqs: SEMANTIC_CLASSIFICATION_PYQS,
    tagSlugs: ['semantic-classification', 'classification', 'odd-one-out', 'reasoning-ability'],
  },
  pair_and_triplet_classification: {
    nodeId: 'cd010000-0000-4000-8000-000000000005',
    slug: 'Pair_and_Triplet_Classification',
    title: 'Pair and Triplet Classification',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Classification/Pair_and_Triplet_Classification',
    serialNumber: '01.01.02.05',
    lessonId: 'cd010000-0000-4000-9000-000000000005',
    topicId: 'cd010000-0000-4000-7000-000000000005',
    summary: 'Reversed pair detection, algebraic pair equations, and 3-number triplet outliers.',
    sequences: PAIR_CLASSIFICATION_SEQUENCES,
    tasks: PAIR_CLASSIFICATION_TASKS,
    practiceQuestions: PAIR_CLASSIFICATION_PRACTICE,
    pyqs: PAIR_CLASSIFICATION_PYQS,
    tagSlugs: ['pair-and-triplet-classification', 'classification', 'odd-one-out', 'reasoning-ability'],
  },
};

export const CLASSIFICATION_CHAPTER_TASKS: InteractiveTaskItem[] = [
  WORD_CLASSIFICATION_TASKS[0]!,
  NUMBER_CLASSIFICATION_TASKS[1]!,
  ALPHABET_CLASSIFICATION_TASKS[0]!,
  PAIR_CLASSIFICATION_TASKS[1]!,
];

export const ALL_CLASSIFICATION_PRACTICE_QUESTIONS: ClassificationSeedQuestion[] = Object.values(
  CLASSIFICATION_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_CLASSIFICATION_PYQS: PYQItem[] = Object.values(
  CLASSIFICATION_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveClassificationSubtopicKey(
  titleOrPath: string
): ClassificationSubtopicKey | null {
  const lower = titleOrPath.toLowerCase();
  if (lower.includes('word_classification') || lower.includes('word classification')) {
    return 'word_classification';
  }
  if (lower.includes('number_classification') || lower.includes('number classification')) {
    return 'number_classification';
  }
  if (lower.includes('alphabet_classification') || lower.includes('alphabet classification')) {
    return 'alphabet_classification';
  }
  if (lower.includes('semantic_classification') || lower.includes('semantic classification')) {
    return 'semantic_classification';
  }
  if (
    lower.includes('pair_and_triplet_classification') ||
    lower.includes('pair and triplet classification') ||
    lower.includes('pair classification')
  ) {
    return 'pair_and_triplet_classification';
  }
  return null;
}

export function getClassificationQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): { isCorrect: boolean; explanation: string | null; correctOptionId: string } | null {
  for (const bundle of Object.values(CLASSIFICATION_SUBTOPIC_BUNDLES)) {
    const pq = bundle.practiceQuestions.find((q) => q.id === questionId);
    if (pq) {
      return {
        isCorrect: pq.correct_option_id === selectedOptionId,
        explanation: pq.explanation,
        correctOptionId: pq.correct_option_id,
      };
    }
    const pyq = bundle.pyqs.find((q) => q.id === questionId);
    if (pyq && pyq.correct_option_id) {
      return {
        isCorrect: pyq.correct_option_id === selectedOptionId,
        explanation: pyq.explanation || null,
        correctOptionId: pyq.correct_option_id,
      };
    }
  }
  return null;
}
