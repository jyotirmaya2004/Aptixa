import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface AlphabetSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type AlphabetSubtopicKey =
  | 'alphabetical_order_and_dictionary'
  | 'letter_position_and_midway_test'
  | 'letter_pair_and_gap_counting'
  | 'reverse_and_half_flip_sequence'
  | 'word_formation_and_scrambling';

const ALPHABET_NS_UUIDS = {
  alphabetical_order_and_dictionary: {
    nodeId: 'd9a60111-1111-4111-8111-111111111101',
    lessonId: 'd9a60111-1111-4111-8111-222222222101',
    topicId: 'd9a60111-1111-4111-8111-333333333101',
  },
  letter_position_and_midway_test: {
    nodeId: 'd9a60111-1111-4111-8111-111111111102',
    lessonId: 'd9a60111-1111-4111-8111-222222222102',
    topicId: 'd9a60111-1111-4111-8111-333333333102',
  },
  letter_pair_and_gap_counting: {
    nodeId: 'd9a60111-1111-4111-8111-111111111103',
    lessonId: 'd9a60111-1111-4111-8111-222222222103',
    topicId: 'd9a60111-1111-4111-8111-333333333103',
  },
  reverse_and_half_flip_sequence: {
    nodeId: 'd9a60111-1111-4111-8111-111111111104',
    lessonId: 'd9a60111-1111-4111-8111-222222222104',
    topicId: 'd9a60111-1111-4111-8111-333333333104',
  },
  word_formation_and_scrambling: {
    nodeId: 'd9a60111-1111-4111-8111-111111111105',
    lessonId: 'd9a60111-1111-4111-8111-222222222105',
    topicId: 'd9a60111-1111-4111-8111-333333333105',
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
): AlphabetSeedQuestion {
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
// CHAPTER LEVEL OVERVIEW (Alphabet Test)
// =============================================================================

export const ALPHABET_TEST_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'at-chap-hook',
    type: 'concept_hook',
    title: 'Alphabet Test',
    subtitle: 'All 5 Core Exam Variations',
    content: {
      heroStatement: 'Convert every alphabet problem into 1..26 arithmetic instead of reciting A-to-Z mentally.',
      explanation: 'EJOTY (5-10-15-20-25), 27-complement flips, and rank-difference checks remove 100% of finger-counting errors.',
      interactiveParts: [
        { label: 'Positional Anchor', text: 'EJOTY gives instant 5-letter checkpoints across 1..26', role: 'Speed Rank' },
        { label: '5 Core Formats', text: 'Dictionary Sort, Midway/Ends, Pair Gaps, Reverse/Half-Flip, Word Formation', role: 'Full Scope' },
      ],
    },
  },
  {
    id: 'at-chap-cases',
    type: 'relationship_viz',
    title: 'All 5 Alphabet Test Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any Alphabet Test variation to inspect its formula and common trap.',
      caseExplorer: {
        title: 'All 5 Alphabet Test Cases',
        cases: [
          {
            id: 'at-dict',
            label: 'Alphabetical Order & Dictionary',
            badge: 'SSC / RRB',
            rule: 'Compare words letter-by-letter from index 1 until the earliest differing character breaks the tie.',
            example: 'Select, Selfish, Seller, Seldom -> Seldom (d) < Select (e) < Selfish (f) < Seller (l).',
            caution: 'Always check whether the prompt asks for NORMAL A-Z or REVERSE Z-A dictionary order.',
            color: 'blue',
          },
          {
            id: 'at-mid',
            label: 'Position & Midway Letter',
            badge: 'EJOTY + Average',
            rule: 'Same directions subtract; Opposite directions add. For Midway letter, convert both to Left-end and divide sum by 2.',
            example: 'Midway between 4th from Left (D=4) and 4th from Right (W=23): (4 + 23) ÷ 2 = 13.5 -> None (fractional)!',
            caution: 'Midway exists ONLY when the sum of Left positions is EVEN (unless two middle letters are requested).',
            color: 'emerald',
          },
          {
            id: 'at-pair',
            label: 'Letter Pair Gap Counting',
            badge: 'High Trap',
            rule: 'Pair (i, j) matches if |indexᵢ - indexⱼ| === |rankᵢ - rankⱼ| across forward AND backward scans.',
            example: 'In BRIGHT, G(7, idx3) and H(8, idx4) have gap 0 in both word and alphabet (1 pair).',
            caution: 'Unless the prompt states "forward direction only", ALWAYS count both forward AND backward pairs.',
            color: 'coral',
          },
          {
            id: 'at-rev',
            label: 'Reverse & Half-Flip',
            badge: 'Split Symmetry',
            rule: 'Full Reverse = 27 - P; First-Half (A-M) Reverse leaves N..Z untouched and flips 1..13 to (14 - P).',
            example: 'If N-Z reverses cleanly to Z-N, position 18 maps to 40 - 18 = 22 (V).',
            caution: 'Identify WHICH half holds the final target position BEFORE subtracting from 14 or 40.',
            color: 'navy',
          },
          {
            id: 'at-word',
            label: 'Word Formation & Scrambling',
            badge: 'Frequency Count',
            rule: 'Verify both letter existence AND duplicate multiplicity when testing formed words.',
            example: 'From TEACHER: "CHEAT" works; "RACKET" fails (no K); "TEETHER" fails (needs 2 Ts, TEACHER has 1 T).',
            caution: 'Counting duplicate letters (e.g., two E vs one E) catches 90% of distractor options.',
            color: 'blue',
          },
        ],
      },
    },
  },
  {
    id: 'at-chap-formula',
    type: 'formula_rule',
    title: 'Master Alphabet Position Laws',
    subtitle: 'Instant Conversion Formulas',
    content: {
      heroStatement: 'Replace counting A..Z with four invariant position equations',
      governingFormula: 'L = 27 - R \\quad|\\quad L_{\\text{mid}} = \\frac{L_1 + L_2}{2} \\quad|\\quad |i - j| = |R_i - R_j|',
      formulaVariables: [
        { symbol: 'L = 27 - R', meaning: 'Convert any distance from RIGHT end into Left-end 1..26 coordinate' },
        { symbol: '|i-j| = |Rᵢ-Rⱼ|', meaning: 'Universal numeric condition proving a Letter Pair match' },
      ],
      whenToUse: 'Every positional, midway, reverse-sequence, or pair-counting question.',
      whenNotToUse: 'In Dictionary sorting, compare prefixes lexicographically rather than summing ranks.',
      simpleExample: 'Midway between 5th left (5) and 6th right (27-6=21): (5+21)/2 = 13 -> M',
    },
  },
  {
    id: 'at-chap-comparison',
    type: 'comparison',
    title: 'Opposite Add vs Same Subtract',
    subtitle: 'Zero-Error Anchor Rule',
    content: {
      heroStatement: 'Combine directions mathematically, then count once from the END keyword.',
      comparisonLeft: {
        title: 'Opposite Keywords (Left + Right)',
        status: 'positive',
        items: [
          '7th to the LEFT of 11th from RIGHT',
          'Add cleanly: 11 + 7 = 18th from RIGHT',
          'Convert 18th from Right -> 27 - 18 = 9 (I)',
        ],
      },
      comparisonRight: {
        title: 'Same Keywords (Left-Left / Right-Right)',
        status: 'negative',
        items: [
          '7th to the LEFT of 15th from LEFT',
          'Subtract cleanly: 15 - 7 = 8th from LEFT (H)',
          'Anchor ALWAYS comes from the final phrase word',
        ],
      },
    },
  },
  {
    id: 'at-chap-trap',
    type: 'exam_trap',
    title: 'Three Classic Alphabet Test Traps',
    subtitle: 'Common Pitfalls',
    content: {
      heroStatement: 'Avoid off-by-one counts, direction swaps, and missed backward pairs.',
      trapInsight: {
        trapName: 'Right-End & Interior Off-By-One Errors',
        fallacyExplanation: 'Subtracting directly from 26 instead of 27 for Right-end positions, or forgetting -1 for interior letter counts.',
        correctReasoning: 'Convert Right rank R via (27 - R), subtract 1 for strictly between gaps, and scan both directions for pairs.',
        howToEvade: 'Write 1..26 ranks first, then compute arithmetic before touching options.',
        speedRule: 'Right -> 27 - R | Between -> |L2 - L1| - 1 | Pairs -> Both directions by default.',
      },
    },
  },
  {
    id: 'at-chap-example',
    type: 'worked_example',
    title: 'Solved Chapter Problem',
    subtitle: 'IBPS PO Pattern',
    content: {
      heroStatement: 'Solve a combined Right-to-Left + Midway prompt in two steps',
      exampleProblem: {
        statement: 'Which letter sits exactly midway between the 6th letter from Left and the 7th letter from Right?',
        steps: [
          { stepNumber: 1, title: 'Convert Right End to Left End', explanation: '7th from Right = 27 - 7 = 20th from Left.' },
          { stepNumber: 2, title: 'Take Exact Mean', explanation: 'Midway = (6 + 20) ÷ 2 = 26 ÷ 2 = 13 -> M.', takeaway: 'Convert Right -> (27 - R) first!' },
        ],
        finalAnswer: 'M (13th letter)',
      },
    },
  },
  {
    id: 'at-chap-recall',
    type: 'active_recall',
    title: 'EJOTY & Reverse Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Compute Left Rank Before Answering',
        question: 'Which letter is 5th to the left of the 12th letter from the Right end of A..Z?',
        answer: 'J (10)',
        explanation: 'Left of Right adds: 12 + 5 = 17th from Right -> 27 - 17 = 10 -> J.',
      },
    },
  },
  {
    id: 'at-chap-summary',
    type: 'concept_summary',
    title: 'Alphabet Test Summary',
    subtitle: 'Quick Revision',
    content: {
      summaryData: {
        mainConcept: 'Rank Arithmetic + Frequency Checks',
        governingRule: 'Use EJOTY + 27-complement flips for positions, numeric gap diffs for pairs, and letter counts for word formation.',
        importantExample: 'First half A-M reversed: new position of C(3) is 14 - 3 = 11.',
        keyTakeaway: 'Double-check duplicate letter multiplicity in Word Formation and backward scans in Pair Counting.',
      },
    },
  },
];

export const ALPHABET_TEST_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'at-chap-task-1',
    type: 'match',
    title: 'Match Alphabet Problem to Formula',
    instructions: 'Link each question stem to its exact solving equation.',
    data: {
      matchPairs: [
        { id: 'att1', left: 'Convert Right rank R to Left L', right: 'L = 27 - R' },
        { id: 'att2', left: 'Exact midway letter between L₁, L₂', right: '(L₁ + L₂) ÷ 2' },
        { id: 'att3', left: 'First half (A-M) reversed pos', right: '14 - Pos' },
        { id: 'att4', left: 'Valid letter pair gap check', right: '|posᵢ - posⱼ| = |rankᵢ - rankⱼ|' },
      ],
      explanation: 'Numeric invariants remove manual A..Z enumeration errors.',
    },
  },
  {
    id: 'at-chap-task-2',
    type: 'fill_missing',
    title: 'Midway Letter Formula',
    instructions: 'Compute the exact midway letter between 3rd from Left (C) and 4th from Right (W):',
    data: {
      sentenceWithBlank: 'Left ranks 3 and (27 - 4 = 23) average to [ ___ ]',
      missingOptions: [
        { id: 'att2-o1', text: 'L (12)', isCorrect: false },
        { id: 'att2-o2', text: 'M (13)', isCorrect: true },
        { id: 'att2-o3', text: 'N (14)', isCorrect: false },
        { id: 'att2-o4', text: 'O (15)', isCorrect: false },
      ],
      explanation: '(3 + 23) ÷ 2 = 26 ÷ 2 = 13 -> M.',
    },
  },
  {
    id: 'at-chap-task-3',
    type: 'ordering',
    title: 'Arrange Words in Dictionary Order',
    instructions: 'Sequence these 4 words from 1st to 4th in a standard English dictionary:',
    data: {
      stepsToOrder: [
        { id: 'ati1', text: 'Seldom', correctOrder: 1 },
        { id: 'ati2', text: 'Select', correctOrder: 2 },
        { id: 'ati3', text: 'Selfish', correctOrder: 3 },
        { id: 'ati4', text: 'Seller', correctOrder: 4 },
      ],
      explanation: 'Shared prefix S-E-L splits at index 4: d < e < f < l.',
    },
  },
  {
    id: 'at-chap-task-4',
    type: 'fill_missing',
    title: 'Multiplicity Check',
    instructions: 'Why can "TREAT" NOT be formed from "TEACHER"?',
    data: {
      sentenceWithBlank: 'TEACHER contains only [ ___ ] instead of the two Ts required by TREAT',
      missingOptions: [
        { id: 'att4-o1', text: 'Zero As', isCorrect: false },
        { id: 'att4-o2', text: 'One E', isCorrect: false },
        { id: 'att4-o3', text: 'One T', isCorrect: true },
        { id: 'att4-o4', text: 'No R', isCorrect: false },
      ],
      explanation: 'T-E-A-C-H-E-R contains only one T, whereas T-R-E-A-T requires two Ts.',
    },
  },
];

// =============================================================================
// 1. ALPHABETICAL ORDER & DICTIONARY
// =============================================================================

export const DICTIONARY_ORDER_SEQUENCES: VisualSequence[] = [
  {
    id: 'ad-hook',
    type: 'concept_hook',
    title: 'Alphabetical Order & Dictionary',
    subtitle: 'Lexicographical Tie-Breaking & Unchanged Slots',
    content: {
      heroStatement: 'Strip identical leading prefixes simultaneously across all options, then sort by the first differing column.',
      explanation: 'And for "letters unchanged in position when sorted alphabetically", write the sorted letters directly under the word.',
      interactiveParts: [
        { label: 'Dictionary Tie-Break', text: 'Ignore common prefix; sort strictly at column k', role: 'Fast Sort' },
        { label: 'Unchanged Count', text: 'Compare Original row vs Sorted A..Z row vertically', role: 'Slot Match' },
      ],
    },
  },
  {
    id: 'ad-all-cases',
    type: 'relationship_viz',
    title: 'All Dictionary & Alphabet Sort Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any sub-pattern to see its exact comparison rule.',
      caseExplorer: {
        title: '4 Dictionary & Word-Sort Patterns',
        cases: [
          {
            id: 'ad-std',
            label: 'Standard Dictionary Sort (A -> Z)',
            badge: 'SSC Tier-1',
            rule: 'Scan column 1, 2, 3... until letters differ; shorter prefix word precedes longer extension (CAR < CARD).',
            example: 'Car, Card, Care, Cart -> Car (1) < Card (2) < Care (3) < Cart (4).',
            caution: 'Always place a terminated shorter word BEFORE any longer extension.',
            color: 'blue',
          },
          {
            id: 'ad-rev',
            label: 'Reverse Dictionary Sort (Z -> A)',
            badge: 'CSAT / RRB Trap',
            rule: 'Sort normally A->Z first, then read from BACK to FRONT so 2nd-last becomes 2nd.',
            example: 'In {Cat, Camel, Car, Cave}, reverse order puts Cave 1st, Cat 2nd, Car 3rd, Camel 4th.',
            caution: 'Students often mark 2nd from start instead of 2nd in reverse order.',
            color: 'coral',
          },
          {
            id: 'ad-unchanged',
            label: 'Fixed-Position Alphabetized Word',
            badge: 'IBPS PO 1-Marker',
            rule: 'Sort the letters of a single word alphabetically (including duplicates!) and count matching vertical columns.',
            example: 'BANKING (B-A-N-K-I-N-G) vs sorted (A-B-G-I-K-N-N) -> Position 6 (N) matches (1 unchanged).',
            caution: 'Never drop duplicate letters when sorting alphabetically.',
            color: 'emerald',
          },
          {
            id: 'ad-swap',
            label: 'Vowel/Consonant Rule-Reordered Word',
            badge: 'IBPS Prelims',
            rule: 'Modify each vowel (-1) and consonant (+1) BEFORE sorting the resulting letters left-to-right.',
            example: 'Apply operation FIRST, then sort alphabetically; never sort before transforming.',
            caution: 'Follow instruction order strictly: step 1 transform -> step 2 sort.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ad-formula',
    type: 'formula_rule',
    title: 'Prefix Termination & Tie-Break Law',
    subtitle: 'Zero-Error Lexicographic Rule',
    content: {
      heroStatement: 'Compare prefixes cleanly—shorter exact prefix ALWAYS wins position before longer extensions',
      governingFormula: '\\text{Prefix}(W_1) = W_1 \\prec W_1 + \\text{suffix} \\quad\\Big|\\quad W_k \\;\\text{vs}\\; \\text{Sorted}(W_k)',
      formulaVariables: [
        { symbol: 'Rule 1', meaning: 'Blank / end-of-word beats every letter A..Z (so ACT precedes ACTOR)' },
        { symbol: 'Rule 2', meaning: 'In fixed-slot puzzles, retain ALL repeating letters while sorting' },
      ],
      whenToUse: 'All Dictionary order MCQs and single-word letter-rearrangement problems.',
      whenNotToUse: 'If question states "alphabetical order within a sentence", compare whole words.',
      simpleExample: 'Plan < Plane < Planet < Plant (n+blank < n+e < n+e+t vs n+t)',
    },
  },
  {
    id: 'ad-comparison',
    type: 'comparison',
    title: 'Prefix Word vs Suffix Extension',
    subtitle: 'Common Tie Trap',
    content: {
      heroStatement: 'Shorter word wins whenever it forms an exact prefix of another option.',
      comparisonLeft: {
        title: 'Correct Prefix Ordering',
        status: 'positive',
        items: [
          '1. Live   (ends at letter 4)',
          '2. Lively (continues with -ly)',
          '3. Liver  (r comes after l at letter 5)',
        ],
      },
      comparisonRight: {
        title: 'Incorrect Length Misread',
        status: 'negative',
        items: [
          'Putting Lively before Live',
          'Skipping Column 4 comparison',
          'Forgetting Reverse Z->A question phrasing',
        ],
      },
    },
  },
  {
    id: 'ad-trap',
    type: 'exam_trap',
    title: 'Reverse Order & Duplicate Drop Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Two tiny slips cause 80% of mistakes in dictionary and word-sorting MCQs.',
      trapInsight: {
        trapName: 'Reading A->Z Instead of Z->A & Dropping Repeats',
        fallacyExplanation: 'Sorting properly A->Z then marking 2nd from start when asked for 2nd in reverse order, or deduplicating letters like NN.',
        correctReasoning: 'Always preserve every repeated letter when sorting vertically, and read from the back on reverse dictionary prompts.',
        howToEvade: 'Circle "REVERSE" or "Z to A" in the stem before comparing prefixes.',
        speedRule: 'Keep all duplicates; sort A->Z first, then index from back if Reverse.',
      },
    },
  },
  {
    id: 'ad-worked',
    type: 'worked_example',
    title: 'Solved Unchanged-Position Word',
    subtitle: 'IBPS Speed Method',
    content: {
      exampleProblem: {
        statement: 'How many letters remain in the same position when letters of "BANKING" are arranged alphabetically?',
        steps: [
          { stepNumber: 1, title: 'Sort Letters A->Z (Keep Duplicates)', explanation: 'Letters: B, A, N, K, I, N, G -> Sorted: A, B, G, I, K, N, N.' },
          { stepNumber: 2, title: 'Compare Aligned Positions 1..7', explanation: 'Pos 1..7: B/A, A/B, N/G, K/I, I/K, N/N, G/N -> Pos 6 (N) matches!', takeaway: '1 letter (N) unchanged' },
        ],
        finalAnswer: 'One (N at position 6)',
      },
    },
  },
  {
    id: 'ad-recall',
    type: 'active_recall',
    title: 'Prefix Tie Recall',
    subtitle: 'Instant Check',
    content: {
      recallChallenge: {
        prompt: 'End-of-Word vs Letter Comparison',
        question: 'In reverse Z-to-A dictionary order of {Band, Bank, Banner, Banana}, which word appears FIRST?',
        answer: 'Banner',
        explanation: 'Alphabetical A->Z order is Banana, Band, Bank, Banner; reversed Z->A places Banner first.',
      },
    },
  },
  {
    id: 'ad-summary',
    type: 'concept_summary',
    title: 'Dictionary Order Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Prefix Scan & Vertical Sort Comparison',
        governingRule: 'Strip common prefixes, place shorter prefixes before suffixes, and preserve duplicates when sorting a word.',
        importantExample: '1. Form 2. Formal 3. Format 4. Former -> Form < Formal < Format < Former.',
        keyTakeaway: 'Verify Normal (A->Z) vs Reverse (Z->A) before picking index 2 or 3.',
      },
    },
  },
];

export const DICTIONARY_ORDER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ad-task-1',
    type: 'match',
    title: 'Match Rule to Case',
    instructions: 'Pair each dictionary challenge with its key precaution.',
    data: {
      matchPairs: [
        { id: 'adt1', left: 'CAR vs CARD', right: 'Shorter prefix CAR comes first' },
        { id: 'adt2', left: '"Second in Reverse Dictionary"', right: 'Pick 2nd from end of A-Z sort' },
        { id: 'adt3', left: 'Sort letters of BALLOON', right: 'Keep both Ls and both Os' },
        { id: 'adt4', left: 'Vowels -1, then Sort', right: 'Modify BEFORE sorting' },
      ],
      explanation: 'Prefix rules and duplicate retention eliminate 95% of alphabetical sort slips.',
    },
  },
  {
    id: 'ad-task-2',
    type: 'ordering',
    title: 'Arrange in Dictionary Sequence',
    instructions: 'Order these 5 words from 1st to 5th alphabetically:',
    data: {
      stepsToOrder: [
        { id: 'adi1', text: 'Praise', correctOrder: 1 },
        { id: 'adi2', text: 'Prank', correctOrder: 2 },
        { id: 'adi3', text: 'Prayer', correctOrder: 3 },
        { id: 'adi4', text: 'Preach', correctOrder: 4 },
        { id: 'adi5', text: 'Predict', correctOrder: 5 },
      ],
      explanation: 'P-R-A-I < P-R-A-N < P-R-A-Y < P-R-E-A < P-R-E-D.',
    },
  },
  {
    id: 'ad-task-3',
    type: 'conclusion_validation',
    title: 'Verify Reverse Dictionary Order',
    instructions: 'Test conclusions on {Noble, Nobility, Noise, Nomad}:',
    data: {
      statementContext: 'Words: Noble, Nobility, Noise, Nomad',
      conclusions: ['I. Standard A-Z 1st word is Nobility', 'II. Reverse Z-A 1st word is Nomad'],
      options: [
        { id: 'adt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'adt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'adt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'adt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'A-Z sequence: Nobility (No-b-i) < Noble (No-b-l) < Noise (No-i) < Nomad (No-m). Reversed starts with Nomad.',
    },
  },
  {
    id: 'ad-task-4',
    type: 'fill_missing',
    title: 'Count Unchanged Sorted Slots',
    instructions: 'Sort the letters of "ABSENT" alphabetically (A-B-E-N-S-T) and compare against A-B-S-E-N-T:',
    data: {
      sentenceWithBlank: 'Number of letters matching original slot = [ ___ ]',
      missingOptions: [
        { id: 'adt4-o1', text: 'One', isCorrect: false },
        { id: 'adt4-o2', text: 'Three', isCorrect: true },
        { id: 'adt4-o3', text: 'Two', isCorrect: false },
        { id: 'adt4-o4', text: 'Zero', isCorrect: false },
      ],
      explanation: 'Original: A-B-S-E-N-T; Sorted: A-B-E-N-S-T -> Positions 1(A), 2(B), and 6(T) remain unchanged (3).',
    },
  },
];

export const DICTIONARY_ORDER_PRACTICE: AlphabetSeedQuestion[] = [
  buildQuestion('ad-q-01', 'Alphabetical Order & Dictionary', 'easy', 'Arrange in dictionary order: (1) Wound, (2) Writer, (3) Whiter, (4) Worst, (5) Worked. Which comes LAST?', ['Worst', 'Wound', 'Writer', 'Worked'], 2, 'Order: Whiter (Wh) < Worked (Wor-k) < Worst (Wor-s) < Wound (Wou) < Writer (Wr). Last is Writer.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('ad-q-02', 'Alphabetical Order & Dictionary', 'easy', 'Which word appears SECOND in English dictionary order among: Invent, Involve, Invisible, Invade?', ['Invent', 'Invisible', 'Involve', 'Invade'], 0, 'Order: Invade (In-v-a) < Invent (In-v-e) < Invisible (In-v-i) < Involve (In-v-o). Second is Invent.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('ad-q-03', 'Alphabetical Order & Dictionary', 'easy', 'Which word comes THIRD when arranged alphabetically: Live, Lively, Liver, Living?', ['Live', 'Lively', 'Living', 'Liver'], 3, 'Order: Live < Lively < Liver (e) < Living (i). Third is Liver.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('ad-q-04', 'Alphabetical Order & Dictionary', 'medium', 'If arranged in REVERSE dictionary order (Z to A), which word comes SECOND among: Bound, Bonus, Bunch, Board?', ['Board', 'Bound', 'Bonus', 'Bunch'], 1, 'A->Z order: Board, Bonus, Bound, Bunch. Reversed Z->A starts: Bunch (1), Bound (2), Bonus (3), Board (4).', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('ad-q-05', 'Alphabetical Order & Dictionary', 'medium', 'How many letters remain in the same position when letters of "ADJUST" are arranged in alphabetical order?', ['None', 'One', 'Two', 'Three'], 3, 'Original: A-D-J-U-S-T; Sorted A-Z: A-D-J-S-T-U -> Positions 1(A), 2(D), and 3(J) match cleanly -> Three.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('ad-q-06', 'Alphabetical Order & Dictionary', 'medium', 'How many letters remain unchanged in position when the letters of "ENGLISH" are arranged alphabetically?', ['One', 'Two', 'Three', 'None'], 0, 'ENGLISH = E-N-G-L-I-S-H; Sorted = E-G-H-I-L-N-S -> Only Pos 1 (E) matches.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('ad-q-07', 'Alphabetical Order & Dictionary', 'medium', 'Arrange in dictionary order: (1) Frame, (2) Fragile, (3) Fraction, (4) Fracture, (5) Franchise. Which word sits strictly in the MIDDLE (3rd)?', ['Frame', 'Fragile', 'Fracture', 'Franchise'], 1, 'Order: Fraction (Fra-c-t-i) < Fracture (Fra-c-t-u) < Fragile (Fra-g) < Frame (Fra-m) < Franchise (Fra-n). Middle = Fragile.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('ad-q-08', 'Alphabetical Order & Dictionary', 'hard', 'In "SIGNATURE", if vowels are replaced by their next alphabet (+1) and all letters are then sorted A-Z, which letter sits 5th from left?', ['N', 'R', 'S', 'J'], 0, 'Vowels I->J, A->B, U->V, E->F -> letters become S, J, G, N, B, T, V, R, F -> Sorted A-Z: B, F, G, J, N, R, S, T, V -> 5th is N.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('ad-q-09', 'Alphabetical Order & Dictionary', 'hard', 'Which word appears FOURTH in dictionary order: Terminal, Terminate, Terminus, Termite, Terrace?', ['Terminate', 'Termite', 'Terminus', 'Terrace'], 1, 'Order: Terminal (l) < Terminate (t) < Terminus (i-n) < Termite (i-t) < Terrace (r). Fourth is Termite.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('ad-q-10', 'Alphabetical Order & Dictionary', 'hard', 'When the letters of "WONDERFUL" are arranged alphabetically (left to right), how many letters stay at their original positions?', ['None', 'One', 'Two', 'Three'], 1, 'WONDERFUL (W-O-N-D-E-R-F-U-L) vs Sorted (D-E-F-L-N-O-R-U-W): only Position 8 (U) matches identically -> One.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('ad-q-11', 'Alphabetical Order & Dictionary', 'easy', 'Which word comes FIRST in a dictionary: (A) Direct, (B) Dirty, (C) Direction, (D) Director?', ['Direction', 'Director', 'Direct', 'Dirty'], 2, 'Direct is the exact prefix of Direction & Director, so Direct comes first.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('ad-q-12', 'Alphabetical Order & Dictionary', 'hard', 'Sort "HISTORY" in reverse alphabetical order (Z to A). Which letter sits 3rd from the RIGHT end?', ['I', 'O', 'R', 'S'], 1, 'Reverse sorted Z->A: Y, T, S, R, O, I, H -> 3rd from right (H=1, I=2, O=3) is O.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability']),
];

export const DICTIONARY_ORDER_PYQS: PYQItem[] = [
  buildPYQ('ad-pyq-01', 'SSC CGL Tier-1', 2023, 'Which of the given words will appear THIRD in a standard English dictionary? Management, Mandate, Mango, Manager', ['Management', 'Manager', 'Mandate', 'Mango'], 2, 'Order: Management (Man-age-m) < Manager (Man-age-r) < Mandate (Man-d) < Mango (Man-g). Third = Mandate.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('ad-pyq-02', 'SSC CHSL', 2022, 'Select the word that appears LAST in dictionary order: (A) Prehistoric (B) Prejudice (C) Preliminary (D) Premium', ['Prehistoric', 'Prejudice', 'Preliminary', 'Premium'], 3, 'Order: Prehistoric (h) < Prejudice (j) < Preliminary (l) < Premium (m). Last is Premium.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('ad-pyq-03', 'IBPS Clerk Prelims', 2022, 'How many letters remain in their exact original position if letters of "BANKING" are arranged alphabetically?', ['None', 'One', 'Two', 'Three'], 1, 'B-A-N-K-I-N-G -> sorted A-B-G-I-K-N-N -> only position 6 (N) remains unchanged.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability', 'ibps-po']),
  buildPYQ('ad-pyq-04', 'RRB NTPC', 2021, 'If arranged in REVERSE dictionary order, which word comes FIRST: Century, Center, Central, Centimeter?', ['Central', 'Center', 'Century', 'Centimeter'], 2, 'A-Z order: Center < Centimeter < Central < Century -> Reversed Z-A starts with Century.', ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability', 'rrb-ntpc']),
];

// =============================================================================
// 2. LETTER POSITION & MIDWAY TEST
// =============================================================================

export const POSITION_MIDWAY_SEQUENCES: VisualSequence[] = [
  {
    id: 'pm-hook',
    type: 'concept_hook',
    title: 'Letter Position & Midway Test',
    subtitle: 'Directional Shifts & Exact Means',
    content: {
      heroStatement: 'Turn every "Xth to left/right of Yth from left/right" into a single number in 3 seconds.',
      explanation: 'Always convert Right-end values with (27 - R) so all arithmetic runs cleanly on the 1..26 Left scale.',
      interactiveParts: [
        { label: 'Opposite = Add', text: 'Left of Right (or Right of Left) adds ranks', role: 'Cross Sum' },
        { label: 'Same = Subtract', text: 'Left of Left (or Right of Right) subtracts ranks', role: 'Difference' },
      ],
    },
  },
  {
    id: 'pm-all-cases',
    type: 'relationship_viz',
    title: 'All Position & Midway Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect the 4 positional arithmetic patterns across SSC, RRB & Banking.',
      caseExplorer: {
        title: '4 Position & Midway Scenarios',
        cases: [
          {
            id: 'pm-opp',
            label: 'Left of Right / Right of Left',
            badge: 'Opposite Ends',
            rule: 'Add the two offsets and anchor to the end mentioned LAST in the prompt.',
            example: '5th to the left of 10th from Right -> 10 + 5 = 15th from Right = 27 - 15 = 12 (L).',
            caution: 'Never forget the final (27 - R) conversion when counting from the right end!',
            color: 'blue',
          },
          {
            id: 'pm-same',
            label: 'Left of Left / Right of Right',
            badge: 'Same End',
            rule: 'Subtract smaller from anchor distance, keeping the anchor end.',
            example: '6th to the left of 17th from Left -> 17 - 6 = 11th from Left (K).',
            caution: 'If Right-of-Right yields 10th from Right, convert 27 - 10 = 17 (Q).',
            color: 'emerald',
          },
          {
            id: 'pm-mid',
            label: 'Exact Midway Letter',
            badge: 'Even Sum Mean',
            rule: 'Put BOTH letters on Left scale (1..26); average (L₁ + L₂) ÷ 2 gives the exact center.',
            example: 'Midway between D(4) and 9th from Right (27-9=18): (4 + 18) ÷ 2 = 11 -> K.',
            caution: 'If (L₁ + L₂) is ODD, two letters sit evenly in the middle—no single midway letter exists.',
            color: 'coral',
          },
          {
            id: 'pm-bet',
            label: 'Count Letters Strictly Between',
            badge: 'R₂ - R₁ - 1',
            rule: 'Letters strictly BETWEEN position a and b = |L₂ - L₁| - 1 (always subtract 1!).',
            example: 'Letters strictly between 6th left (F=6) and 14th left (N=14): 14 - 6 - 1 = 7 letters.',
            caution: 'Do NOT forget to subtract 1 (otherwise you include one of the endpoint letters).',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'pm-formula',
    type: 'formula_rule',
    title: 'Unifying Rank Conversion Equations',
    subtitle: 'Complete Formula Sheet',
    content: {
      heroStatement: 'Three fast equations solve every directional and midpoint query cleanly',
      governingFormula: 'L = 27 - R \\quad|\\quad L_{\\text{mid}} = \\frac{L_1 + L_2}{2} \\quad|\\quad \\text{Between} = |L_2 - L_1| - 1',
      formulaVariables: [
        { symbol: 'Anchor End', meaning: 'Phrase "from RIGHT end" decides which side carries the summed/subtracted distance' },
        { symbol: 'Mod Boundary', meaning: 'If opposite sum goes below 1 or above 26, problem stays outside range (no letter)' },
      ],
      whenToUse: 'All English alphabet directional and midpoint questions.',
      whenNotToUse: 'When alphabet is half-reversed (A-M flipped), use (14 - P) or (40 - P) instead of 27 - R.',
      simpleExample: 'Between F(6) and 10th from Right (17): count = 17 - 6 - 1 = 10 letters',
    },
  },
  {
    id: 'pm-comparison',
    type: 'comparison',
    title: 'Midway Rank vs Letters Between',
    subtitle: 'Prevent Off-By-One Errors',
    content: {
      heroStatement: 'Average gives the exact center index; Difference minus 1 gives the interior gap count.',
      comparisonLeft: {
        title: 'Midway Index ((L₁ + L₂) ÷ 2)',
        status: 'positive',
        items: [
          'D(4) and J(10) -> (4 + 10) ÷ 2 = 7 (G)',
          'Divisible by 2 gives 1 unique center letter',
          'Returns a specific alphabet letter',
        ],
      },
      comparisonRight: {
        title: 'Gap Count (|L₂ - L₁| - 1)',
        status: 'negative',
        items: [
          'Between D(4) and J(10): 10 - 4 - 1 = 5 letters',
          'Interior letters strictly exclude endpoints D & J',
          'Returns an integer count, never a letter',
        ],
      },
    },
  },
  {
    id: 'pm-trap',
    type: 'exam_trap',
    title: '26 vs 27 & Odd-Sum Midway Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Check parity of (L1 + L2) and anchor to the LAST end keyword in the prompt.',
      trapInsight: {
        trapName: 'Subtracting from 26 & Assuming Midway Always Exists',
        fallacyExplanation: 'Using 26 - R gives an off-by-one letter, and averaging an odd sum like (10 + 15)/2 = 12.5 yields no single center letter.',
        correctReasoning: 'Convert Right rank via 27 - R, anchor to the final end phrase, and verify (L1 + L2) is even for a unique midpoint.',
        howToEvade: 'Normalize both endpoints to Left coordinates 1..26 before averaging.',
        speedRule: 'Right -> 27 - R; Odd sum -> No single middle letter.',
      },
    },
  },
  {
    id: 'pm-worked',
    type: 'worked_example',
    title: 'Solved Composite Direction + Midway',
    subtitle: 'Step-by-Step',
    content: {
      exampleProblem: {
        statement: 'Which letter is 4th to the left of the letter that is 9th from the Right end?',
        steps: [
          { stepNumber: 1, title: 'Combine Opposite Directions', explanation: 'Left + Right -> Add: 9 + 4 = 13th from the RIGHT end.' },
          { stepNumber: 2, title: 'Convert to Left EJOTY Rank', explanation: 'Left rank = 27 - 13 = 14 -> N.', takeaway: 'N (14th from Left)' },
        ],
        finalAnswer: 'N',
      },
    },
  },
  {
    id: 'pm-recall',
    type: 'active_recall',
    title: 'Off-By-One Check',
    subtitle: 'Interior Count',
    content: {
      recallChallenge: {
        prompt: 'Between Formula Recall',
        question: 'How many letters lie strictly between H(8) and 7th from the Right end (T=20)?',
        answer: '11 letters',
        explanation: '20 - 8 - 1 = 11 (I, J, K, L, M, N, O, P, Q, R, S).',
      },
    },
  },
  {
    id: 'pm-summary',
    type: 'concept_summary',
    title: 'Position & Midway Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Opposite=Add, Same=Subtract, Right=27-R',
        governingRule: 'Normalize everything to Left-end ranks (1..26) before averaging or counting gaps.',
        importantExample: '5th right of 12th right = 7th right = 27-7 = 20 (T).',
        keyTakeaway: 'Subtract 1 when counting letters strictly between two endpoints.',
      },
    },
  },
];

export const POSITION_MIDWAY_TASKS: InteractiveTaskItem[] = [
  {
    id: 'pm-task-1',
    type: 'match',
    title: 'Match Query to Numeric Formula',
    instructions: 'Pair each English phrasing with its mathematical operation.',
    data: {
      matchPairs: [
        { id: 'pmt1', left: '5th Left of 14th from Left', right: '14 - 5 = 9 (I)' },
        { id: 'pmt2', left: '5th Left of 14th from Right', right: '14 + 5 = 19th from Right (H)' },
        { id: 'pmt3', left: '5th Right of 14th from Right', right: '14 - 5 = 9th from Right (R)' },
        { id: 'pmt4', left: '5th Right of 14th from Left', right: '14 + 5 = 19 (S)' },
      ],
      explanation: 'Same direction subtracts; opposite adds, always relative to final end.',
    },
  },
  {
    id: 'pm-task-2',
    type: 'fill_missing',
    title: 'Midway Mean Calculation',
    instructions: 'Find the letter exactly midway between 7th from Left and 12th from Right:',
    data: {
      sentenceWithBlank: 'Left ranks 7 and (27 - 12 = 15) average to [ ___ ]',
      missingOptions: [
        { id: 'pmt2-o1', text: 'J (10)', isCorrect: false },
        { id: 'pmt2-o2', text: 'K (11)', isCorrect: true },
        { id: 'pmt2-o3', text: 'L (12)', isCorrect: false },
        { id: 'pmt2-o4', text: 'M (13)', isCorrect: false },
      ],
      explanation: '(7 + 15) ÷ 2 = 22 ÷ 2 = 11 -> K.',
    },
  },
  {
    id: 'pm-task-3',
    type: 'conclusion_validation',
    title: 'Check Odd-Sum Midway Trap',
    instructions: 'Evaluate conclusions for finding one single letter midway between E(5) and N(14):',
    data: {
      statementContext: 'Endpoints: E (pos 5) and N (pos 14)',
      conclusions: ['I. Sum 5 + 14 = 19 is odd, so 8 letters sit between them', 'II. No unique single middle letter exists'],
      options: [
        { id: 'pmt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'pmt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'pmt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'pmt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Between 5 and 14 sit 14 - 5 - 1 = 8 letters (even count), leaving no single center letter.',
    },
  },
  {
    id: 'pm-task-4',
    type: 'fill_missing',
    title: 'Right-from-Right Anchor',
    instructions: 'Compute: 8th to the right of 19th from the right end of A..Z:',
    data: {
      sentenceWithBlank: '19 - 8 = 11th from Right -> 27 - 11 = [ ___ ]',
      missingOptions: [
        { id: 'pmt4-o1', text: 'O (15)', isCorrect: false },
        { id: 'pmt4-o2', text: 'Q (17)', isCorrect: false },
        { id: 'pmt4-o3', text: 'P (16)', isCorrect: true },
        { id: 'pmt4-o4', text: 'K (11)', isCorrect: false },
      ],
      explanation: 'Same side (Right-Right) subtracts: 19 - 8 = 11th from Right -> 27 - 11 = 16 -> P.',
    },
  },
];

export const POSITION_MIDWAY_PRACTICE: AlphabetSeedQuestion[] = [
  buildQuestion('pm-q-01', 'Letter Position & Midway Test', 'easy', 'Which letter is 6th to the right of the 13th letter from the left end of the English alphabet?', ['S', 'R', 'T', 'Q'], 0, 'Left + Right -> Add: 13 + 6 = 19th from Left = S.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('pm-q-02', 'Letter Position & Midway Test', 'easy', 'Which letter is 7th to the left of the 16th letter from the left end?', ['I', 'H', 'J', 'G'], 0, 'Same side (Left + Left) -> Subtract: 16 - 7 = 9th from Left = I.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('pm-q-03', 'Letter Position & Midway Test', 'easy', 'Which letter is 5th to the left of the 11th letter from the right end?', ['K', 'J', 'L', 'I'], 0, 'Opposite ends (Left of Right) -> Add: 11 + 5 = 16th from Right -> 27 - 16 = 11 (K).', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('pm-q-04', 'Letter Position & Midway Test', 'medium', 'Which letter is 9th to the right of the 20th letter from the right end?', ['O', 'P', 'Q', 'N'], 1, 'Same side (Right of Right) -> Subtract: 20 - 9 = 11th from Right -> 27 - 11 = 16 (P).', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('pm-q-05', 'Letter Position & Midway Test', 'medium', 'Which letter sits exactly midway between H and R in the English alphabet?', ['L', 'M', 'N', 'K'], 1, 'H=8, R=18 -> Midway = (8 + 18) ÷ 2 = 13 -> M.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('pm-q-06', 'Letter Position & Midway Test', 'medium', 'Which letter sits exactly midway between the 4th letter from Left and the 5th letter from Right?', ['L', 'N', 'M', 'O'], 2, 'Left rank 4 (D) and Left rank 27 - 5 = 22 (V) -> (4 + 22) ÷ 2 = 13 -> M.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('pm-q-07', 'Letter Position & Midway Test', 'medium', 'How many letters lie strictly between the 5th letter from Left and the 8th letter from Right?', ['12', '13', '14', '11'], 1, '5th Left = 5; 8th Right = 27 - 8 = 19th Left -> Between = 19 - 5 - 1 = 13 letters.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('pm-q-08', 'Letter Position & Midway Test', 'hard', 'Which single letter lies exactly midway between the 10th from Left and 12th from Right?', ['M', 'L', 'None (no single letter)', 'N'], 2, '10th Left = 10; 12th Right = 27 - 12 = 15. Mean = (10 + 15) ÷ 2 = 12.5 (not an integer -> no unique center).', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('pm-q-09', 'Letter Position & Midway Test', 'hard', 'In A..Z, which letter is 4th to the left of the letter midway between G(7) and S(19)?', ['H', 'I', 'J', 'K'], 1, 'Midway G(7) & S(19) = (7 + 19)/2 = 13 (M). 4th left of 13 = 13 - 4 = 9 -> I.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('pm-q-10', 'Letter Position & Midway Test', 'hard', 'Which letter is 3rd to the right of the 8th letter to the left of U(21)?', ['P', 'Q', 'R', 'O'], 0, '8th left of U(21) = 21 - 8 = 13 (M); 3rd right of 13 = 13 + 3 = 16 -> P.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('pm-q-11', 'Letter Position & Midway Test', 'easy', 'What is the position of letter T counting from the RIGHT end of the alphabet?', ['6', '7', '8', '5'], 1, 'T = 20 from Left -> from Right = 27 - 20 = 7.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('pm-q-12', 'Letter Position & Midway Test', 'hard', 'If you start from 2nd from Left (B) and 2nd from Right (Y), what is the SUM of positions of the two middle-most letters between them?', ['26', '27', '28', '25'], 1, 'Midway between 2 and 25 = 13.5 -> the two middle letters are M(13) and N(14) -> Sum = 13 + 14 = 27.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability']),
];

export const POSITION_MIDWAY_PYQS: PYQItem[] = [
  buildPYQ('pm-pyq-01', 'SSC CGL Tier-1', 2022, 'Which letter will be 6th to the left of 11th letter from the right end of the English alphabet?', ['J', 'K', 'I', 'L'], 0, 'Opposite ends add: 11 + 6 = 17th from Right -> 27 - 17 = 10th from Left = J.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('pm-pyq-02', 'RRB NTPC', 2021, 'Which letter is midway between the 8th letter from Left and 7th letter from Right?', ['M', 'N', 'O', 'L'], 1, '8th Left = 8; 7th Right = 27 - 7 = 20 -> (8 + 20) ÷ 2 = 14 -> N.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('pm-pyq-03', 'SSC CHSL', 2023, 'Which letter is 5th to the right of 12th from the left end?', ['P', 'R', 'Q', 'S'], 2, '12 + 5 = 17th from Left -> Q.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('pm-pyq-04', 'IBPS PO Prelims', 2022, 'How many letters are strictly between the 9th letter from Left and 9th letter from Right?', ['8', '9', '7', '10'], 0, '9th Left = 9; 9th Right = 27 - 9 = 18 -> 18 - 9 - 1 = 8 letters.', ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability', 'ibps-po']),
];

// =============================================================================
// 3. LETTER PAIR & GAP COUNTING
// =============================================================================

export const LETTER_PAIR_SEQUENCES: VisualSequence[] = [
  {
    id: 'lp-hook',
    type: 'concept_hook',
    title: 'Letter Pair & Gap Counting',
    subtitle: 'Rank-Difference Algorithm',
    content: {
      heroStatement: 'Replace letters with their 1..26 EJOTY ranks so NO forward or backward pair is ever overlooked.',
      explanation: 'Reciting A-B-C aloud drops pairs like D..H or backwards R..N under exam clock pressure.',
      interactiveParts: [
        { label: 'Convert to Ranks', text: 'Write exact EJOTY numbers under every letter', role: 'Numeric Array' },
        { label: 'Dual Scan Rule', text: 'Scan Left->Right AND Right->Left unless "forward only" is specified', role: 'Complete Check' },
      ],
    },
  },
  {
    id: 'lp-all-cases',
    type: 'relationship_viz',
    title: 'All Letter Pair Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect all Letter Pair and Alphabet Gap phrasing traps.',
      caseExplorer: {
        title: '4 Letter Pair Variations',
        cases: [
          {
            id: 'lp-bi',
            label: 'Bidirectional (Forward + Backward)',
            badge: 'IBPS Standard',
            rule: 'Default phrasing ("...as in the English alphabet") ALWAYS checks both Left->Right and Right->Left.',
            example: 'In CHILDREN: H-I, H-N, I-N (forward) AND I-E (backward) make 4 valid pairs.',
            caution: 'Decreasing chains moving left-to-right (like P..M or T..R) count as backward pairs!',
            color: 'blue',
          },
          {
            id: 'lp-fwd',
            label: '"In Forward Direction Only"',
            badge: 'Strict Prompt Filter',
            rule: 'Count a pair (i < j) ONLY if Rankⱼ > Rankᵢ (ascending A -> Z only).',
            example: 'If word contains D..A at distance 3, it counts under bidirectional but is EXCLUDED under forward-only.',
            caution: 'Read the last 5 words of every question stem for "forward direction only".',
            color: 'coral',
          },
          {
            id: 'lp-series',
            label: 'Word-Order String Counting',
            badge: 'Fixed Anchor',
            rule: 'How many letters remain in their alphabetical rank spot inside the word itself (Pos k == EJOTY Rank k)?',
            example: 'In BACKWARD: Pos 1=B(2 != 1), Pos 2=A(1 != 2), Pos 3=C(3 == 3!) -> C matches!',
            caution: 'Do NOT confuse "matching English alphabet position 1..26" with "matching sorted letters of the word".',
            color: 'emerald',
          },
          {
            id: 'lp-triple',
            label: 'Duplicate-Letter Pair Multiplication',
            badge: 'IBPS PO Trap',
            rule: 'If a letter appears twice (like two A’s in PARADISE), test BOTH occurrences independently against every other letter!',
            example: 'In PARADISE: A(idx1)-D(idx4) AND second A(idx3)-E(idx7) are distinct index pairs -> both count.',
            caution: 'Track pairs by index positions (i, j), never by letter identity alone.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'lp-formula',
    type: 'formula_rule',
    title: 'Exact Numeric Letter-Pair Equation',
    subtitle: 'Zero-Miss Count Rule',
    content: {
      heroStatement: 'Pair (i, j) is valid whenever index distance equals alphabet rank distance',
      governingFormula: '|j - i| = |R_j - R_i| \\quad (i < j,\\; R \\in [1,26])',
      formulaVariables: [
        { symbol: 'Rⱼ - Rᵢ = j - i', meaning: 'Forward ascending alphabet pair (Left-to-Right)' },
        { symbol: 'Rᵢ - Rⱼ = j - i', meaning: 'Backward descending alphabet pair (Right-to-Left)' },
      ],
      whenToUse: 'Every "How many such pairs of letters..." question.',
      whenNotToUse: 'If "forward direction only" is stated, require Rⱼ - Rᵢ = j - i.',
      simpleExample: 'G(7, idx3) and H(8, idx4): |4-3|=1 and |8-7|=1 -> Valid pair!',
    },
  },
  {
    id: 'lp-comparison',
    type: 'comparison',
    title: 'Bidirectional vs Forward-Only Prompt',
    subtitle: 'Catch the Prompt Clause',
    content: {
      heroStatement: 'One three-word clause cuts or doubles your final integer count.',
      comparisonLeft: {
        title: 'Bidirectional (Default in IBPS/SSC)',
        status: 'positive',
        items: [
          'Checks ascending (C->E) AND descending (E->C) in word order',
          'Prompt simply asks "...as in the English alphabet"',
          'Counts |j - i| = |Rⱼ - Rᵢ| regardless of sign',
        ],
      },
      comparisonRight: {
        title: 'Forward Only (Restricted)',
        status: 'negative',
        items: [
          'Must strictly ascend A -> Z left-to-right',
          'Explicitly states "in forward direction" or "both forward and backward"',
          'Rejects descending pairs like R(18)..O(15) at gap 2',
        ],
      },
    },
  },
  {
    id: 'lp-trap',
    type: 'exam_trap',
    title: 'Missed Backward & Duplicate Pairs',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Never count only ascending pairs unless the prompt restricts you to forward-only.',
      trapInsight: {
        trapName: 'Skipping Backward Pairs or Repeated Letters',
        fallacyExplanation: 'Reciting A-Z mentally catches ascending pairs (G-H) while missing descending backward pairs (O-N, R-O) or duplicate index pairs.',
        correctReasoning: 'Write numeric ranks under every character and test every pair (i < j) for |j - i| = |Rj - Ri|.',
        howToEvade: 'Scan each index left-to-right against all subsequent indices using pure subtraction.',
        speedRule: 'Rank diff === Index diff; include descending pairs unless "forward only".',
      },
    },
  },
  {
    id: 'lp-worked',
    type: 'worked_example',
    title: 'Solved Rank-Difference Audit',
    subtitle: 'PARADISE (IBPS Classic)',
    content: {
      exampleProblem: {
        statement: 'How many pairs in "PARADISE" have as many letters between them as in the English alphabet?',
        steps: [
          { stepNumber: 1, title: 'Write Ranks & Indices', explanation: 'P(16,0) A(1,1) R(18,2) A(1,3) D(4,4) I(9,5) S(19,6) E(5,7).' },
          { stepNumber: 2, title: 'Check All Equal Gaps |j-i| = |Rⱼ-Rᵢ|', explanation: 'P(16,0)->R(18,2) diff 2; A(1,1)->D(4,4) diff 3; A(1,3)->E(5,7) diff 4.', takeaway: '3 valid pairs' },
        ],
        finalAnswer: 'Three (PR, AD, AE)',
      },
    },
  },
  {
    id: 'lp-recall',
    type: 'active_recall',
    title: 'Index Distance Check',
    subtitle: 'Zero-Miss Method',
    content: {
      recallChallenge: {
        prompt: 'Numeric Test Check',
        question: 'In "DISASTER", do D(4, index 0) and A(1, index 3) form a valid backward alphabet pair?',
        answer: 'Yes (index diff = 3, rank diff = 4 - 1 = 3)',
        explanation: 'Letters between D and A in alphabet = C,B (2 letters); between D and A in DISASTER = I,S (2 letters)!',
      },
    },
  },
  {
    id: 'lp-summary',
    type: 'concept_summary',
    title: 'Letter Pair Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Convert Letters to 1..26 -> Check |j-i| = |Rⱼ-Rᵢ|',
        governingRule: 'Write EJOTY numbers under every letter so forward and backward gap matches pop out visually.',
        importantExample: 'BRIGHT -> only G(7)-H(8) forms a valid adjacent pair (1).',
        keyTakeaway: 'Keep index pairs separate whenever a letter appears twice inside the word.',
      },
    },
  },
];

export const LETTER_PAIR_TASKS: InteractiveTaskItem[] = [
  {
    id: 'lp-task-1',
    type: 'match',
    title: 'Match Pair to Alphabet Gap',
    instructions: 'Link each letter pair inside a word to its interior gap count.',
    data: {
      matchPairs: [
        { id: 'lpt1', left: 'G - H (BRIGHT)', right: '0 letters between (diff 1)' },
        { id: 'lpt2', left: 'P - R in PARADISE', right: '1 letter between (diff 2)' },
        { id: 'lpt3', left: 'A - D in PARADISE', right: '2 letters between (diff 3)' },
        { id: 'lpt4', left: 'A - E in PARADISE', right: '3 letters between (diff 4)' },
      ],
      explanation: 'Gap count between letters always equals |rank difference| - 1.',
    },
  },
  {
    id: 'lp-task-2',
    type: 'fill_missing',
    title: 'Test a Candidate Backward Pair',
    instructions: 'Check the word "HORIZON" (H8, O15, R18, I9, Z26, O15, N14):',
    data: {
      sentenceWithBlank: 'Rightmost pair O(15, idx5) and N(14, idx6) forms a [ ___ ] pair',
      missingOptions: [
        { id: 'lpt2-o1', text: 'Invalid (wrong sign)', isCorrect: false },
        { id: 'lpt2-o2', text: 'Valid Backward (diff 1)', isCorrect: true },
        { id: 'lpt2-o3', text: 'Gap of 2', isCorrect: false },
        { id: 'lpt2-o4', text: 'Duplicate ignored', isCorrect: false },
      ],
      explanation: '|15 - 14| = 1 and index diff = 1 -> valid backward pair O-N (and R18..O15 diff 3 -> check indices: 2 to 5 = 3! R-O too!).',
    },
  },
  {
    id: 'lp-task-3',
    type: 'conclusion_validation',
    title: 'Verify Forward vs Bidirectional Scan',
    instructions: 'Audit the word "SMART" (S19, M13, A1, R18, T20):',
    data: {
      statementContext: 'Word: S(19,0) M(13,1) A(1,2) R(18,3) T(20,4)',
      conclusions: ['I. S(19,0) and T(20,4) differ by 1 in alphabet but 4 in position -> invalid', 'II. R(18,3) and T(20,4) differ by 2 vs 1 -> valid pairs = Zero'],
      options: [
        { id: 'lpt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'lpt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'lpt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'lpt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'None of the 10 index pairs satisfy |j - i| = |Rⱼ - Rᵢ| in SMART (0 pairs).',
    },
  },
  {
    id: 'lp-task-4',
    type: 'fill_missing',
    title: 'English Rank Anchor Spot',
    instructions: 'In the word "BACK", which letter sits at the SAME numerical position from left as its rank in A..Z?',
    data: {
      sentenceWithBlank: 'Pos 3 holds letter [ ___ ] matching Rank 3',
      missingOptions: [
        { id: 'lpt4-o1', text: 'B', isCorrect: false },
        { id: 'lpt4-o2', text: 'A', isCorrect: false },
        { id: 'lpt4-o3', text: 'C', isCorrect: true },
        { id: 'lpt4-o4', text: 'K', isCorrect: false },
      ],
      explanation: 'In B-A-C-K: 1=B(2), 2=A(1), 3=C(3), 4=K(11) -> C matches position 3!',
    },
  },
];

export const LETTER_PAIR_PRACTICE: AlphabetSeedQuestion[] = [
  buildQuestion('lp-q-01', 'Letter Pair & Gap Counting', 'easy', 'How many pairs of letters in "BRIGHT" have as many letters between them in the word as in the English alphabet?', ['None', 'One', 'Two', 'Three'], 1, 'Ranks: B(2), R(18), I(9), G(7), H(8), T(20). Only G(7)-H(8) matches index gap 1 -> One pair.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('lp-q-02', 'Letter Pair & Gap Counting', 'easy', 'How many pairs of letters in "SMART" have as many letters between them in the word as in the alphabet?', ['None', 'One', 'Two', 'Three'], 0, 'Ranks S(19), M(13), A(1), R(18), T(20): no index distance equals rank difference -> None.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('lp-q-03', 'Letter Pair & Gap Counting', 'medium', 'How many such pairs of letters are in "PARADISE" (both forward and backward)?', ['One', 'Two', 'Three', 'Four'], 2, 'Ranks P16, A1, R18, A1, D4, I9, S19, E5 -> P-R (diff 2), A-D (diff 3), A-E (diff 4) -> Three pairs.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('lp-q-04', 'Letter Pair & Gap Counting', 'medium', 'How many such pairs of letters are in "CHILDREN" (both forward and backward)?', ['Two', 'Three', 'Four', 'One'], 2, 'Ranks C3, H8, I9, L12, D4, R18, E5, N14 -> H-I (1,2), H-N (1,7), I-E (2,6 backward), I-N (2,7) -> Four pairs.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('lp-q-05', 'Letter Pair & Gap Counting', 'medium', 'How many pairs of letters in "APPLES" have as many letters between them as in the English alphabet?', ['One', 'Two', 'Three', 'Four'], 1, 'Ranks A(1,0) P(16,1) P(16,2) L(12,3) E(5,4) S(19,5) -> A-E (idx diff 4, rank diff 4) and P(idx2)-S(idx5) (idx diff 3, rank diff 3) -> Two pairs.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('lp-q-06', 'Letter Pair & Gap Counting', 'medium', 'How many pairs in "HORIZON" have as many letters between them as in the alphabet?', ['Two', 'Three', 'Four', 'Five'], 2, 'Ranks H(8,0) O(15,1) R(18,2) I(9,3) Z(26,4) O(15,5) N(14,6): H-N (diff 6), R-O (diff 3), R-N (diff 4), O-N (diff 1) -> Four pairs.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('lp-q-07', 'Letter Pair & Gap Counting', 'hard', 'How many pairs in "CREATIVE" have as many letters between them in the word as in the alphabet (both directions)?', ['Two', 'Three', 'Four', 'One'], 1, 'Ranks C3 R18 E5 A1 T20 I9 V22 E5: C-E (0,2 -> diff 2), A-E (3,7 -> diff 4), T-V (4,6 -> diff 2) -> Three pairs.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('lp-q-08', 'Letter Pair & Gap Counting', 'hard', 'Count pairs in "DISASTER" IN FORWARD DIRECTION ONLY (ascending A->Z left-to-right):', ['None', 'One', 'Two', 'Three'], 1, 'D(4,0) I(9,1) S(19,2) A(1,3) S(19,4) T(20,5) E(5,6) R(18,7): descending D-A and T-R are excluded; only ascending S(19,4)-T(20,5) qualifies -> One pair.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('lp-q-09', 'Letter Pair & Gap Counting', 'easy', 'In the word "PLACE", which letter sits at the same numbered position from left as in the English alphabet?', ['P', 'L', 'A', 'E'], 3, 'Positions: 1=P(16), 2=L(12), 3=A(1), 4=C(3), 5=E(5) -> Only E sits at position 5.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('lp-q-10', 'Letter Pair & Gap Counting', 'hard', 'How many pairs in "WONDER" match English alphabet gaps (both directions)?', ['Two', 'Three', 'Four', 'One'], 1, 'Ranks W(23) O(15) N(14) D(4) E(5) R(18): O-N (pos 2-3), D-E (pos 4-5), and W-R (pos 1-6, rank diff 23-18=5) -> Three pairs.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('lp-q-11', 'Letter Pair & Gap Counting', 'medium', 'How many letters in "PRISON" have as many letters between them as in the English alphabet?', ['Two', 'Three', 'Four', 'Five'], 2, 'P(16,0) R(18,1) I(9,2) S(19,3) O(15,4) N(14,5): P-S (3), R-O (3), R-N (4), O-N (1) -> Four pairs.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('lp-q-12', 'Letter Pair & Gap Counting', 'hard', 'How many pairs in "STREAM" match English alphabet gaps?', ['One', 'Two', 'Three', 'None'], 0, 'Ranks S(19,0) T(20,1) R(18,2) E(5,3) A(1,4) M(13,5): only S-T (0,1 -> diff 1) satisfies |j - i| = |Rⱼ - Rᵢ| -> One pair.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability']),
];

export const LETTER_PAIR_PYQS: PYQItem[] = [
  buildPYQ('lp-pyq-01', 'IBPS PO Prelims', 2022, 'How many pairs of letters in "CORPORATE" have as many letters between them as in the English alphabet?', ['Two', 'Three', 'Four', 'More than four'], 2, 'C3, O15, R18, P16, O15, R18, A1, T20, E5 -> P-O(3,4), P-R(3,5), P-T(3,7), R-T(5,7) -> Four pairs.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability', 'ibps-po']),
  buildPYQ('lp-pyq-02', 'SSC CGL Tier-1', 2022, 'How many pairs of letters in "CLIMATE" have as many letters between them as in the English alphabet?', ['None', 'One', 'Two', 'Three'], 1, 'C(3,0) L(12,1) I(9,2) M(13,3) A(1,4) T(20,5) E(5,6): only I(9,2)-E(5,6) satisfies |6-2| = |9-5| = 4 -> One pair.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('lp-pyq-03', 'RRB NTPC', 2021, 'How many pairs in "PRISON" have the same gap as in the English alphabet (both directions)?', ['Two', 'Three', 'Four', 'Five'], 2, 'Pairs P-S (3), R-O (3), R-N (4), O-N (1) -> Four pairs.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('lp-pyq-04', 'IBPS Clerk Prelims', 2023, 'How many pairs in "DISASTER" have as many letters between them in both forward & backward directions?', ['One', 'Two', 'Three', 'Four'], 2, 'D(4,0)-A(1,3) [bwd, 3], S(19,4)-T(20,5) [fwd, 1], and T(20,5)-R(18,7) [bwd, 2] -> Three pairs.', ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability', 'ibps-po']),
];

// =============================================================================
// 4. REVERSE & HALF-FLIP ALPHABET SEQUENCE
// =============================================================================

export const REVERSE_FLIP_SEQUENCES: VisualSequence[] = [
  {
    id: 'rf-hook',
    type: 'concept_hook',
    title: 'Reverse & Half-Flip Alphabet',
    subtitle: 'Full Flip vs A-M / N-Z Split',
    content: {
      heroStatement: 'Flipping the alphabet simply swaps coordinates with 27, 14, or 40—zero manual rewriting needed.',
      explanation: 'Notice which block holds your computed index BEFORE reading out the final character.',
      interactiveParts: [
        { label: 'Full Reverse Z..A', text: 'Pos P from Left = 27 - P in standard alphabet', role: 'Complete Flip' },
        { label: 'Half-Reverse Splits', text: '1st Half (<=13) -> 14 - P | 2nd Half (>=14) -> 40 - P', role: 'Split Symmetry' },
      ],
    },
  },
  {
    id: 'rf-all-cases',
    type: 'relationship_viz',
    title: 'All Reverse & Deletion Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Explore all 4 reversed and modified alphabet sequences.',
      caseExplorer: {
        title: '4 Modified Alphabet Sequences',
        cases: [
          {
            id: 'rf-full',
            label: 'Complete Reverse (Z -> A)',
            badge: 'Left <-> Right',
            rule: 'Reversing A..Z exchanges Left and Right directions cleanly: Left rank P becomes (27 - P).',
            example: '10th from Left in Z..A = 10th from Right in A..Z = 27 - 10 = 17 (Q).',
            caution: 'Left in Z..A = Right in A..Z; Right in Z..A = Left in A..Z.',
            color: 'blue',
          },
          {
            id: 'rf-h1',
            label: 'First Half Only Reversed (M..A, N..Z)',
            badge: 'Pos <= 13',
            rule: 'Positions 1..13 flip via (14 - P); Positions 14..26 stay completely unchanged.',
            example: '10th from Left -> 10 <= 13 -> 14 - 10 = 4 (D). 18th from Left -> 18 > 13 -> stays R(18).',
            caution: 'Always check whether computed Left position <= 13 or >= 14.',
            color: 'coral',
          },
          {
            id: 'rf-h2',
            label: 'Second Half Only Reversed (A..M, Z..N)',
            badge: 'Pos >= 14',
            rule: 'Positions 1..13 stay intact; Positions 14..26 flip via (40 - P).',
            example: '18th from Left in [A..M | Z..N]: 18 >= 14 -> 40 - 18 = 22 (V).',
            caution: 'Verify 14 maps to 40-14=26 (Z) and 26 maps to 40-26=14 (N).',
            color: 'emerald',
          },
          {
            id: 'rf-del',
            label: 'Alternate Letter Deletion (Even / Odd)',
            badge: '×2 Parity Map',
            rule: 'Deleting every alternate letter starting with A leaves Even ranks (B=2..Z=26 -> ×2); starting with B leaves Odd ranks (×2 - 1).',
            example: 'Keep Even letters {B, D, F...}: k-th letter from Left = 2 × k (e.g., 7th = 14 = N).',
            caution: 'Verify whether A or B gets deleted first before applying 2k or 2k-1.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'rf-formula',
    type: 'formula_rule',
    title: 'Exact Flip Coordinate Formulas',
    subtitle: '3-Line Cheat Sheet',
    content: {
      heroStatement: 'Compute any reversed half-alphabet or alternating-deletion letter in one subtraction',
      governingFormula: '\\text{1st Half Rev: } 14 - P \\quad|\\quad \\text{2nd Half Rev: } 40 - P \\quad|\\quad \\text{Full Rev: } 27 - P',
      formulaVariables: [
        { symbol: 'A removed (Evens left)', meaning: 'Remaining k-th letter from Left has standard rank 2k (13 letters total)' },
        { symbol: 'B removed (Odds left)', meaning: 'Remaining k-th letter from Left has standard rank 2k - 1' },
      ],
      whenToUse: 'Every reversed, half-reversed, or even/odd-filtered alphabet riddle.',
      whenNotToUse: 'Apply Opposite=Add / Same=Subtract FIRST to locate Position P, THEN apply the flip formula.',
      simpleExample: 'In A..M + Z..N: 8th right of 12th left = Pos 20 (>=14) -> 40 - 20 = 20 (T)',
    },
  },
  {
    id: 'rf-comparison',
    type: 'comparison',
    title: 'Combine Directions FIRST, Flip LAST',
    subtitle: 'Prevent Premature Flipping',
    content: {
      heroStatement: 'Compute final index P in 1..26 BEFORE mapping P through 14-P or 40-P.',
      comparisonLeft: {
        title: 'Correct 2-Step Order',
        status: 'positive',
        items: [
          '1. Compute final Left position P (1..26)',
          '2. Apply 27-P, 14-P (<=13), or 40-P (>=14)',
          'Single clean transformation at the end',
        ],
      },
      comparisonRight: {
        title: 'Flipping Early (Error Prone)',
        status: 'negative',
        items: [
          'Reversing twice across half boundaries',
          'Miscounting steps back across the A/Z or M/N seam',
          'Slow error-prone alphabet writing on rough paper',
        ],
      },
    },
  },
  {
    id: 'rf-trap',
    type: 'exam_trap',
    title: 'Seam Boundary & Premature Flip Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Flip at the very end using 14, 27, or 40 — never flip twice mid-calculation.',
      trapInsight: {
        trapName: 'Applying 14 - P to Positions >= 14 (or 40 - P to <= 13)',
        fallacyExplanation: 'Reversing directions mentally across the M/N seam causes off-by-one jumps between the intact and flipped halves.',
        correctReasoning: 'Compute final Left index P in [1..26] first, then check whether P <= 13 or P >= 14 before subtracting.',
        howToEvade: 'Write P = 1..26 from Opposite=Add / Same=Subtract, then apply one mirror constant.',
        speedRule: '1st half <= 13 uses 14 - P; 2nd half >= 14 uses 40 - P; full uses 27 - P.',
      },
    },
  },
  {
    id: 'rf-worked',
    type: 'worked_example',
    title: 'Solved Second-Half Reversal',
    subtitle: 'Step-by-Step',
    content: {
      exampleProblem: {
        statement: 'If only the second half (N to Z) is written in reverse order, which letter is 7th to the right of the 12th letter from Left?',
        steps: [
          { stepNumber: 1, title: 'Find Final Left Position P', explanation: '12 + 7 = 19th position from the Left end.' },
          { stepNumber: 2, title: 'Apply 2nd-Half Formula (P >= 14)', explanation: 'Since 19 >= 14 -> 40 - 19 = 21 -> U.', takeaway: 'Combine directions -> apply 40 - P' },
        ],
        finalAnswer: 'U (21st alphabet letter)',
      },
    },
  },
  {
    id: 'rf-recall',
    type: 'active_recall',
    title: 'Even-Deletion Formula Recall',
    subtitle: 'Speed Arithmetic',
    content: {
      recallChallenge: {
        prompt: 'Alternate Letter Removal',
        question: 'If every alternate letter starting with A is deleted (leaving B, D, F...), which letter is 5th from the Right end?',
        answer: 'R (18)',
        explanation: '13 even letters remain (B..Z). 5th from Right = 14 - 5 = 9th from Left -> 2 × 9 = 18 -> R.',
      },
    },
  },
  {
    id: 'rf-summary',
    type: 'concept_summary',
    title: 'Reverse & Half-Flip Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Compute P in [1..26] First -> Apply 27-P, 14-P, or 40-P',
        governingRule: 'First half flipped uses (14-P); Second half flipped uses (40-P); Full flip uses (27-P).',
        importantExample: 'Both halves flipped individually: 6th -> 14-6=8(H); 16th -> 40-16=24(X).',
        keyTakeaway: 'Never write out modified 26-letter strings on scratch paper when 14, 27, and 40 give exact hits.',
      },
    },
  },
];

export const REVERSE_FLIP_TASKS: InteractiveTaskItem[] = [
  {
    id: 'rf-task-1',
    type: 'match',
    title: 'Match Modification to Formula',
    instructions: 'Link each alphabet transformation with its position mapping.',
    data: {
      matchPairs: [
        { id: 'rft1', left: 'Full Reverse Z..A', right: '27 - P' },
        { id: 'rft2', left: 'First Half Only Reversed (P <= 13)', right: '14 - P' },
        { id: 'rft3', left: 'Second Half Only Reversed (P >= 14)', right: '40 - P' },
        { id: 'rft4', left: 'Keep Even Letters {B, D, F...}', right: '2 × k (k = 1..13)' },
      ],
      explanation: 'Constants 14, 27, and 40 are exact mirror sums for [1..13], [1..26], and [14..26].',
    },
  },
  {
    id: 'rf-task-2',
    type: 'fill_missing',
    title: 'First-Half Reversal Lookup',
    instructions: 'If A..M is reversed (M..A) while N..Z stays intact, find the 9th letter from the Left end:',
    data: {
      sentenceWithBlank: 'Since 9 <= 13 -> 14 - 9 = [ ___ ]',
      missingOptions: [
        { id: 'rft2-o1', text: 'D (4)', isCorrect: false },
        { id: 'rft2-o2', text: 'E (5)', isCorrect: true },
        { id: 'rft2-o3', text: 'F (6)', isCorrect: false },
        { id: 'rft2-o4', text: 'R (18)', isCorrect: false },
      ],
      explanation: 'Position 9 lies in the first half -> 14 - 9 = 5 -> E.',
    },
  },
  {
    id: 'rf-task-3',
    type: 'conclusion_validation',
    title: 'Verify Both-Halves Reversal',
    instructions: 'Audit [M..A | Z..N] where BOTH halves flip individually:',
    data: {
      statementContext: 'Series: M..A followed by Z..N',
      conclusions: ['I. Letter 13 from Left becomes A(1)', 'II. Letter 14 from Left becomes Z(26)'],
      options: [
        { id: 'rft3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'rft3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'rft3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'rft3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: '14 - 13 = 1 (A) and 40 - 14 = 26 (Z) -> both halves meet at A followed immediately by Z.',
    },
  },
  {
    id: 'rf-task-4',
    type: 'fill_missing',
    title: 'Odd-Letters Kept Lookup',
    instructions: 'Delete every alternate letter starting with B (keeping A, C, E...). Find the 8th letter from Left:',
    data: {
      sentenceWithBlank: '8th odd rank = 2(8) - 1 = [ ___ ]',
      missingOptions: [
        { id: 'rft4-o1', text: 'N (14)', isCorrect: false },
        { id: 'rft4-o2', text: 'P (16)', isCorrect: false },
        { id: 'rft4-o3', text: 'O (15)', isCorrect: true },
        { id: 'rft4-o4', text: 'Q (17)', isCorrect: false },
      ],
      explanation: 'Odds kept -> k-th rank = 2k - 1 = 2(8) - 1 = 15 -> O.',
    },
  },
];

export const REVERSE_FLIP_PRACTICE: AlphabetSeedQuestion[] = [
  buildQuestion('rf-q-01', 'Reverse & Half-Flip Alphabet', 'easy', 'If the entire English alphabet is written in reverse order (Z to A), which letter sits 7th to the right of the 12th letter from Left?', ['H', 'G', 'I', 'F'], 0, 'Left rank in Z..A: 12 + 7 = 19 -> true alphabet letter = 27 - 19 = 8 -> H.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('rf-q-02', 'Reverse & Half-Flip Alphabet', 'easy', 'If the FIRST half (A-M) is reversed while N-Z remains unchanged, which letter is 10th from Left?', ['D', 'E', 'C', 'J'], 0, '10 <= 13 -> 14 - 10 = 4 -> D.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('rf-q-03', 'Reverse & Half-Flip Alphabet', 'medium', 'If the SECOND half (N-Z) is reversed while A-M stays normal, which letter sits 8th to the right of the 10th letter from Left?', ['V', 'U', 'W', 'T'], 0, 'Position = 10 + 8 = 18 (>= 14) -> 40 - 18 = 22 -> V.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('rf-q-04', 'Reverse & Half-Flip Alphabet', 'medium', 'If BOTH halves (A-M and N-Z) are reversed individually, which letter sits 5th to the left of the 18th letter from Left?', ['M', 'A', 'N', 'Z'], 1, '18 - 5 = 13th from Left -> falls in first half (<= 13) -> 14 - 13 = 1 -> A.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('rf-q-05', 'Reverse & Half-Flip Alphabet', 'medium', 'If every alternate letter starting with A is deleted (leaving B, D, F...), which letter sits 9th from the Left end?', ['P', 'Q', 'R', 'S'], 2, 'Even letters kept -> 9th letter = 2 × 9 = 18 -> R.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('rf-q-06', 'Reverse & Half-Flip Alphabet', 'hard', 'If every alternate letter starting with B is deleted (leaving A, C, E...), which letter sits 4th from the RIGHT end?', ['S', 'T', 'U', 'R'], 0, '13 odd letters remain. 4th from Right = 14 - 4 = 10th from Left -> 2(10) - 1 = 19 -> S.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('rf-q-07', 'Reverse & Half-Flip Alphabet', 'easy', 'In reverse alphabet Z..A, which letter is 8th to the left of the 15th letter from Right?', ['W', 'X', 'V', 'U'], 0, 'Left of Right adds: 15 + 8 = 23rd from Right in Z..A = 23rd from Left in A..Z -> W.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('rf-q-08', 'Reverse & Half-Flip Alphabet', 'medium', 'If letters A-M stay normal and N-Z reverse, how many letters stay at the EXACT same position as in A..Z?', ['13', '14', '15', '12'], 1, 'First 13 letters (A-M) stay unchanged, PLUS middle letter of N-Z (T at index 20: 40 - 20 = 20) also stays unchanged -> 14 letters!', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('rf-q-09', 'Reverse & Half-Flip Alphabet', 'hard', 'If first 5 letters reverse, next 5 reverse, and so on (E..A, J..F...), which letter occupies position 12 from Left?', ['O', 'N', 'M', 'L'], 1, 'Groups of 5: [1..5]->5..1, [6..10]->10..6, [11..15]->15..11. Pos 12 maps to 15 - (12 - 11) = 14 -> N.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('rf-q-10', 'Reverse & Half-Flip Alphabet', 'hard', 'In A..Z reversed completely (Z..A), which letter sits midway between the 6th from Left and 11th from Right?', ['N', 'O', 'M', 'P'], 3, 'In Z..A: 6th Left = 27 - 6 = 21(U); 11th Right = 11(K). Midway = (21 + 11) ÷ 2 = 16 -> P.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('rf-q-11', 'Reverse & Half-Flip Alphabet', 'medium', 'If only the first half A-M is reversed, which letter is 4th to the right of the 11th from Right?', ['J', 'T', 'H', 'I'], 1, '11th Right = 16th Left; 4th right of 16th = 20th Left -> in intact N-Z (>=14) -> 20 = T.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('rf-q-12', 'Reverse & Half-Flip Alphabet', 'hard', 'If all VOWELS (A, E, I, O, U) are dropped from the English alphabet, which letter sits 10th from Left?', ['L', 'M', 'N', 'K'], 1, 'Drop A(1), E(5), I(9) before M: Consonants 1..10 are B, C, D, F, G, H, J, K, L, M -> 10th is M.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability']),
];

export const REVERSE_FLIP_PYQS: PYQItem[] = [
  buildPYQ('rf-pyq-01', 'SSC CGL Tier-1', 2022, 'If the English alphabet is written in reverse order, which letter is 5th to the right of the 14th letter from Left?', ['G', 'H', 'I', 'F'], 1, 'In Z..A: 14 + 5 = 19th from Left -> standard letter = 27 - 19 = 8 -> H.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('rf-pyq-02', 'RRB NTPC', 2022, 'If the second half of the English alphabet (N-Z) is reversed, which letter will be 10th to the right of 9th from Left?', ['S', 'U', 'T', 'V'], 1, '9 + 10 = 19th from Left (>= 14) -> 40 - 19 = 21 -> U.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('rf-pyq-03', 'SSC CHSL', 2021, 'If every alternate letter starting with B is removed (A, C, E... remain), which letter is 10th from Left?', ['S', 'R', 'T', 'Q'], 0, 'Odds remain -> 2(10) - 1 = 19 -> S.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('rf-pyq-04', 'UPSC CSAT', 2021, 'If the first half A-M is reversed and N-Z stays unchanged, what lies 6th to the left of the 17th letter from Left?', ['B', 'C', 'D', 'K'], 1, '17 - 6 = 11th from Left (<= 13) -> 14 - 11 = 3 -> C.', ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability', 'upsc-csat']),
];

// =============================================================================
// 5. WORD FORMATION & SCRAMBLING
// =============================================================================

export const WORD_FORMATION_SEQUENCES: VisualSequence[] = [
  {
    id: 'wf-hook',
    type: 'concept_hook',
    title: 'Word Formation & Scrambling',
    subtitle: 'Frequency Inventory & Meaningful Words',
    content: {
      heroStatement: 'Check BOTH alien letters AND letter multiplicity (frequency) before answering CAN/CANNOT form questions.',
      explanation: 'Exam distractors disguise repeated letters (e.g., two E’s when the source word holds only one E).',
      interactiveParts: [
        { label: 'Frequency Match', text: 'Tally repeated letters in source vs option word', role: 'Elimination' },
        { label: 'Anagrams & Suffixes', text: 'List distinct vowel-consonant permutations systematically', role: 'Word Count' },
      ],
    },
  },
  {
    id: 'wf-all-cases',
    type: 'relationship_viz',
    title: 'All 4 Word Formation Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any Word Formation model asked across SSC, Railways, and Banking.',
      caseExplorer: {
        title: '4 Word Formation Cases',
        cases: [
          {
            id: 'wf-cannot',
            label: 'CANNOT Be Formed (Duplicate / Alien)',
            badge: 'SSC / RRB Classic',
            rule: 'Scan options for an alien letter absent from source OR a repeated letter exceeding source count.',
            example: 'From ADMINISTRATION: RATION works; SITUATION fails (no U); MINISTER fails (no E).',
            caution: 'Do not stop at letter existence—always verify duplicates like two R’s or two E’s.',
            color: 'coral',
          },
          {
            id: 'wf-can',
            label: 'CAN Be Formed',
            badge: 'Positive Check',
            rule: 'Confirm 3 options fail via missing or surplus letters; only the valid option stays within counts.',
            example: 'From MEASUREMENT: MASTER (ok!), ASSURE (no extra S!), SUMMIT (no I), MANTLE (no L).',
            caution: 'Double check all repeating letters on your chosen candidate.',
            color: 'emerald',
          },
          {
            id: 'wf-pick',
            label: 'Select Nth Letters -> Meaningful Words',
            badge: 'IBPS PO Prelims',
            rule: 'Extract the requested indices, then count valid English words using each chosen letter once.',
            example: 'Letters {A, E, R, T} -> RATE, TEAR, TARE (3 meaningful words).',
            caution: 'Always pause 10 extra seconds on common 4-letter anagrams (STOP/POTS/TOPS/SPOT/OPTS).',
            color: 'blue',
          },
          {
            id: 'wf-unscr',
            label: 'Unscramble Numbered Jumbled Word',
            badge: 'SSC Tier-1',
            rule: 'Rearrange numbered letters into a meaningful word and match its exact index-digit sequence.',
            example: '1=I, 2=G, 3=T, 4=E, 5=R -> TIGER = 3-1-2-4-5.',
            caution: 'Check option digit order once the English word is locked.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'wf-formula',
    type: 'formula_rule',
    title: 'Letter Multiplicity Invariant',
    subtitle: 'Zero-Trap Subset Law',
    content: {
      heroStatement: 'Candidate word W can be formed from Source S iff every character frequency satisfies c(W) ≤ c(S)',
      governingFormula: '\\forall x \\in \\text{Word } W:\\;\\; \\text{count}_W(x) \\le \\text{count}_{\\text{Source}}(x)',
      formulaVariables: [
        { symbol: 'Rule A (Alien)', meaning: 'count_Source(x) = 0 -> immediate elimination' },
        { symbol: 'Rule B (Surplus)', meaning: 'count_W(E) = 2 > count_Source(E) = 1 -> classic trap elimination' },
      ],
      whenToUse: 'Every CAN / CANNOT be formed question.',
      whenNotToUse: 'Verify carefully if a prompt permits repeating letters; standard exam rules forbid extra repeats.',
      simpleExample: 'TEACHER has 1 T and 2 Es -> EAT valid; TREAT invalid (needs 2 Ts)',
    },
  },
  {
    id: 'wf-comparison',
    type: 'comparison',
    title: 'Alien Letter Trap vs Duplicate Trap',
    subtitle: 'Spot Harder Options Fast',
    content: {
      heroStatement: 'Easy items hide an alien letter (K, X, Z); medium items hide an extra duplicate vowel/consonant.',
      comparisonLeft: {
        title: 'Alien Letter Elimination (Fast)',
        status: 'positive',
        items: [
          'Scans source for rare consonants (B, K, Q, V, X, Y, Z)',
          'Example: SUPERFLUOUS cannot form FLUID (no I or D)',
          'Rejects impossible options in 2 seconds',
        ],
      },
      comparisonRight: {
        title: 'Duplicate Multiplicity Trap (Sly)',
        status: 'negative',
        items: [
          'Every individual letter exists in source once',
          'Option uses AA, EE, NN, or TT twice',
          'Requires exact source tally before confirming',
        ],
      },
    },
  },
  {
    id: 'wf-trap',
    type: 'exam_trap',
    title: 'Surplus Repeat & Missed Anagram Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Check letter multiplicity and test every vowel-consonant permutation.',
      trapInsight: {
        trapName: 'Ignoring Repeated Letters (EE, NN, TT) & Missing Anagrams',
        fallacyExplanation: 'Accepting a word like SONNET from PERSONALITY because N exists once, or stopping after finding only 1 anagram of {M,A,T,E}.',
        correctReasoning: 'Verify c(W) <= c(Source) for every repeated character and cycle all starting letters for anagram counts.',
        howToEvade: 'Underline doubled letters in options first and tally source counts.',
        speedRule: 'Doubled letters in options are the #1 disguised trap.',
      },
    },
  },
  {
    id: 'wf-worked',
    type: 'worked_example',
    title: 'Solved Multiplicity Trap',
    subtitle: 'Step-by-Step',
    content: {
      exampleProblem: {
        statement: 'From "CHAMPIONSHIP", which word CANNOT be formed? (A) CHAMP  (B) CHIPS  (C) MANIAC  (D) PIANO',
        steps: [
          { stepNumber: 1, title: 'Tally Source Letters', explanation: 'C(1), H(2), A(1), M(1), P(2), I(2), O(1), N(1), S(1) — only ONE A.' },
          { stepNumber: 2, title: 'Check Options', explanation: 'CHAMP, CHIPS, and PIANO all fit; MANIAC demands two A’s.', takeaway: 'Always verify duplicate letter counts!' },
        ],
        finalAnswer: '(C) MANIAC',
      },
    },
  },
  {
    id: 'wf-recall',
    type: 'active_recall',
    title: 'Unscrambling Recall',
    subtitle: 'Anagram Count',
    content: {
      recallChallenge: {
        prompt: 'Anagram Permutation Check',
        question: 'From the 4 distinct letters {S, T, O, P}, name at least 4 valid standard English words:',
        answer: 'STOP, POST, SPOT, TOPS (and OPTS)',
        explanation: 'Test each starting consonant/vowel systematically so zero anagrams are missed.',
      },
    },
  },
  {
    id: 'wf-summary',
    type: 'concept_summary',
    title: 'Word Formation Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Count Frequencies + Verify Valid English Permutations',
        governingRule: 'Check both alien characters AND repeated letter counts before marking any CAN/CANNOT choice.',
        importantExample: 'COMMUNICATION has two M, two N, two C, two O, two I -> COUNT works; ACTION works.',
        keyTakeaway: 'Never read a 12-letter option word without tallying duplicate vowels and consonants.',
      },
    },
  },
];

export const WORD_FORMATION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'wf-task-1',
    type: 'match',
    title: 'Match Elimination Cause',
    instructions: 'Identify WHY each target word fails to form from "TEACHER".',
    data: {
      matchPairs: [
        { id: 'wft1', left: 'TEACHERS', right: 'Alien letter S absent' },
        { id: 'wft2', left: 'TREAT', right: 'Requires two Ts (only 1 T)' },
        { id: 'wft3', left: 'CHEATER', right: 'Valid! Every count <= TEACHER' },
        { id: 'wft4', left: 'CAREER', right: 'Requires two Rs (only 1 R)' },
      ],
      explanation: 'Match both character presence and exact duplicate count.',
    },
  },
  {
    id: 'wf-task-2',
    type: 'fill_missing',
    title: 'Spot the Valid Word',
    instructions: 'Which ONE word CAN be formed using letters of "BENCHMARK" (no extra repeats)?',
    data: {
      sentenceWithBlank: 'Only valid formed word = [ ___ ]',
      missingOptions: [
        { id: 'wft2-o1', text: 'BENEATH', isCorrect: false },
        { id: 'wft2-o2', text: 'BEACH', isCorrect: true },
        { id: 'wft2-o3', text: 'MARKER', isCorrect: false },
        { id: 'wft2-o4', text: 'HAMMER', isCorrect: false },
      ],
      explanation: 'BENEATH needs T & extra E; MARKER needs 2 Rs; HAMMER needs 2 Ms -> only BEACH fits cleanly.',
    },
  },
  {
    id: 'wf-task-3',
    type: 'ordering',
    title: 'Unscramble Jumbled Numbered Word',
    instructions: 'Order numbered letters to form a meaningful word (1=E, 2=T, 3=A, 4=B, 5=L -> TABLE):',
    data: {
      stepsToOrder: [
        { id: 'wfi1', text: '2 (T)', correctOrder: 1 },
        { id: 'wfi2', text: '3 (A)', correctOrder: 2 },
        { id: 'wfi3', text: '4 (B)', correctOrder: 3 },
        { id: 'wfi4', text: '5 (L)', correctOrder: 4 },
        { id: 'wfi5', text: '1 (E)', correctOrder: 5 },
      ],
      explanation: 'T(2) - A(3) - B(4) - L(5) - E(1) -> TABLE (2, 3, 4, 5, 1).',
    },
  },
  {
    id: 'wf-task-4',
    type: 'fill_missing',
    title: 'Meaningful Letter Selection',
    instructions: 'Select the 2nd, 3rd, 4th, and 5th letters of "C R E A T I V E" ({R, E, A, T}). How many common 4-letter English words use all 4 letters once?',
    data: {
      sentenceWithBlank: '{R, E, A, T} forms [ ___ ] common 4-letter English words (RATE, TEAR, TARE)',
      missingOptions: [
        { id: 'wft4-o1', text: '1', isCorrect: false },
        { id: 'wft4-o2', text: '2', isCorrect: false },
        { id: 'wft4-o3', text: '3', isCorrect: true },
        { id: 'wft4-o4', text: 'None', isCorrect: false },
      ],
      explanation: '{R, E, A, T} yields 3 common English words: RATE, TEAR, and TARE.',
    },
  },
];

export const WORD_FORMATION_PRACTICE: AlphabetSeedQuestion[] = [
  buildQuestion('wf-q-01', 'Word Formation & Scrambling', 'easy', 'Which word CANNOT be formed using the letters of "TEACHER"?', ['CHEAT', 'REACH', 'CHAIR', 'TRACE'], 2, 'T-E-A-C-H-E-R does not contain letter I (needed for CHAIR).', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('wf-q-02', 'Word Formation & Scrambling', 'easy', 'Which word CAN be formed using the letters of "RECOMMENDATION"?', ['MONITOR', 'MEDICINE', 'REMINDER', 'COMMUNICATE'], 0, 'RECOMMENDATION contains M,O,N,I,T,O,R -> MONITOR (while MEDICINE needs two E’s, REMINDER needs extra R, and COMMUNICATE needs U).', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('wf-q-03', 'Word Formation & Scrambling', 'medium', 'Which word CANNOT be formed from "INTELLIGENCE"?', ['GENTLE', 'TELLING', 'CANCEL', 'CLIENT'], 2, 'INTELLIGENCE contains no letter A (needed for CANCEL).', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('wf-q-04', 'Word Formation & Scrambling', 'medium', 'Which word CANNOT be formed using the letters of "PERSONALITY" (note exact letter counts)?', ['REALITY', 'PONIES', 'SONNET', 'ROAST'], 2, 'PERSONALITY has only ONE N; SONNET requires two N’s.', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('wf-q-05', 'Word Formation & Scrambling', 'easy', 'Unscramble "O-P-H-S-T-I-A-L" into a meaningful English word. Which letters start and end the word?', ['H ... L', 'P ... T', 'H ... T', 'S ... L'], 0, 'The letters rearrange cleanly to HOSPITAL (starts H, ends L).', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('wf-q-06', 'Word Formation & Scrambling', 'medium', 'Which single common letter can be prefixed to ALL four: _ALL, _ARE, _OLD, _IT to form meaningful English words?', ['C', 'B', 'H', 'F'], 1, 'BALL, BARE, BOLD, BIT are all valid English words -> Prefix B.', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('wf-q-07', 'Word Formation & Scrambling', 'medium', 'Which single letter added as a SUFFIX turns CAR_, FAR_, DAR_, HAR_ into four valid English words?', ['E', 'T', 'N', 'M'], 0, 'CARE, FARE, DARE, and HARE are all valid English words.', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('wf-q-08', 'Word Formation & Scrambling', 'hard', 'Pick the 1st, 2nd, 4th, and 5th letters of "MASTER" ({M, A, T, E}). How many meaningful 4-letter English words can be formed using each letter once?', ['One', 'Two', 'Four', 'Three'], 2, 'Letters {M, A, T, E} yield FOUR standard English words: MATE, MEAT, TAME, and TEAM.', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('wf-q-09', 'Word Formation & Scrambling', 'hard', 'Which word CAN be formed from "ENVIRONMENT" without repeating letters beyond source counts?', ['ENTRANCE', 'MOVEMENT', 'MOMENT', 'MENTOR'], 3, 'ENVIRONMENT holds M(1), E(2), N(3), T(1), O(1), R(1) -> MENTOR fits; ENTRANCE lacks C/A while MOVEMENT & MOMENT demand two Ms.', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('wf-q-10', 'Word Formation & Scrambling', 'hard', 'In scrambled numbers R=1, A=2, N=3, G=4, E=5, D=6, which digit sequence forms the meaningful word "DANGER"?', ['6-2-3-4-5-1', '6-2-4-3-5-1', '6-3-2-4-5-1', '1-2-3-4-5-6'], 0, 'D(6) A(2) N(3) G(4) E(5) R(1) -> 6-2-3-4-5-1.', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('wf-q-11', 'Word Formation & Scrambling', 'easy', 'Which word CANNOT be formed using letters of "CONSTITUTION"?', ['TUITION', 'NOTION', 'STATION', 'COUNT'], 2, 'CONSTITUTION contains no letter A (required by STATION); TUITION, NOTION, and COUNT all fit within counts.', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability']),
  buildQuestion('wf-q-12', 'Word Formation & Scrambling', 'hard', 'Which single consonant prefixes _EAR, _AND, _OLD, _EST to yield four valid English words?', ['L', 'B', 'S', 'G'], 1, 'B forms BEAR, BAND, BOLD, and BEST cleanly.', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability']),
];

export const WORD_FORMATION_PYQS: PYQItem[] = [
  buildPYQ('wf-pyq-01', 'SSC CGL Tier-1', 2022, 'From the given alternative words, select the word which CANNOT be formed using the letters of "DEPARTMENT":', ['ENTER', 'PARENT', 'PERMIT', 'PARTED'], 2, 'DEPARTMENT contains no letter I, making PERMIT impossible to form.', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('wf-pyq-02', 'SSC CHSL', 2022, 'Which word CANNOT be formed using the letters of "GEOGRAPHY"?', ['GRAPH', 'PAGE', 'ROPE', 'HEART'], 3, 'G-E-O-G-R-A-P-H-Y contains no T (required by HEART).', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('wf-pyq-03', 'RRB NTPC', 2021, 'Select the digit order that arranges the jumbled letters (1=E, 2=R, 3=N, 4=A, 5=U, 6=T) into a meaningful word:', ['3-4-6-5-2-1', '3-4-5-6-2-1', '3-6-4-5-2-1', '4-3-6-5-2-1'], 0, 'Ordering N(3)-A(4)-T(6)-U(5)-R(2)-E(1) forms the valid English word NATURE.', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('wf-pyq-04', 'IBPS PO Prelims', 2022, 'How many meaningful 4-letter English words can be formed with {I, L, E, M} using each letter only once?', ['One (MILE)', 'Two (MILE, LIME)', 'Three', 'None'], 1, 'The distinct set {I, L, E, M} forms two common English words: MILE and LIME.', ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability', 'ibps-po']),
];

export const ALPHABET_SUBTOPIC_BUNDLES: Record<
  AlphabetSubtopicKey,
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
    practiceQuestions: AlphabetSeedQuestion[];
    pyqs: PYQItem[];
    tagSlugs: string[];
  }
> = {
  alphabetical_order_and_dictionary: {
    nodeId: ALPHABET_NS_UUIDS.alphabetical_order_and_dictionary.nodeId,
    slug: 'Alphabetical_Order_and_Dictionary',
    title: 'Alphabetical Order and Dictionary',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Alphabet_Test/Alphabetical_Order_and_Dictionary',
    serialNumber: '01.01.05.01',
    lessonId: ALPHABET_NS_UUIDS.alphabetical_order_and_dictionary.lessonId,
    topicId: ALPHABET_NS_UUIDS.alphabetical_order_and_dictionary.topicId,
    summary: 'Master dictionary lexicographical sorting, reverse Z-to-A order, and invariant position counts.',
    sequences: DICTIONARY_ORDER_SEQUENCES,
    tasks: DICTIONARY_ORDER_TASKS,
    practiceQuestions: DICTIONARY_ORDER_PRACTICE,
    pyqs: DICTIONARY_ORDER_PYQS,
    tagSlugs: ['alphabetical-order-and-dictionary', 'alphabet-test', 'reasoning-ability'],
  },
  letter_position_and_midway_test: {
    nodeId: ALPHABET_NS_UUIDS.letter_position_and_midway_test.nodeId,
    slug: 'Letter_Position_and_Midway_Test',
    title: 'Letter Position and Midway Test',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Alphabet_Test/Letter_Position_and_Midway_Test',
    serialNumber: '01.01.05.02',
    lessonId: ALPHABET_NS_UUIDS.letter_position_and_midway_test.lessonId,
    topicId: ALPHABET_NS_UUIDS.letter_position_and_midway_test.topicId,
    summary: 'Convert Left/Right directional cues, compute exact midway averages, and count interior gaps cleanly.',
    sequences: POSITION_MIDWAY_SEQUENCES,
    tasks: POSITION_MIDWAY_TASKS,
    practiceQuestions: POSITION_MIDWAY_PRACTICE,
    pyqs: POSITION_MIDWAY_PYQS,
    tagSlugs: ['letter-position-and-midway-test', 'alphabet-test', 'reasoning-ability'],
  },
  letter_pair_and_gap_counting: {
    nodeId: ALPHABET_NS_UUIDS.letter_pair_and_gap_counting.nodeId,
    slug: 'Letter_Pair_and_Gap_Counting',
    title: 'Letter Pair and Gap Counting',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Alphabet_Test/Letter_Pair_and_Gap_Counting',
    serialNumber: '01.01.05.03',
    lessonId: ALPHABET_NS_UUIDS.letter_pair_and_gap_counting.lessonId,
    topicId: ALPHABET_NS_UUIDS.letter_pair_and_gap_counting.topicId,
    summary: 'Identify forward and backward alphabet gap pairs using exact numeric rank-distance invariance.',
    sequences: LETTER_PAIR_SEQUENCES,
    tasks: LETTER_PAIR_TASKS,
    practiceQuestions: LETTER_PAIR_PRACTICE,
    pyqs: LETTER_PAIR_PYQS,
    tagSlugs: ['letter-pair-and-gap-counting', 'alphabet-test', 'reasoning-ability'],
  },
  reverse_and_half_flip_sequence: {
    nodeId: ALPHABET_NS_UUIDS.reverse_and_half_flip_sequence.nodeId,
    slug: 'Reverse_and_Half_Flip_Sequence',
    title: 'Reverse and Half-Flip Alphabet',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Alphabet_Test/Reverse_and_Half_Flip_Sequence',
    serialNumber: '01.01.05.04',
    lessonId: ALPHABET_NS_UUIDS.reverse_and_half_flip_sequence.lessonId,
    topicId: ALPHABET_NS_UUIDS.reverse_and_half_flip_sequence.topicId,
    summary: 'Solve full Z..A reversals, first/second-half mirror flips (14-P, 40-P), and alternate-deletion series.',
    sequences: REVERSE_FLIP_SEQUENCES,
    tasks: REVERSE_FLIP_TASKS,
    practiceQuestions: REVERSE_FLIP_PRACTICE,
    pyqs: REVERSE_FLIP_PYQS,
    tagSlugs: ['reverse-and-half-flip-sequence', 'alphabet-test', 'reasoning-ability'],
  },
  word_formation_and_scrambling: {
    nodeId: ALPHABET_NS_UUIDS.word_formation_and_scrambling.nodeId,
    slug: 'Word_Formation_and_Scrambling',
    title: 'Word Formation and Scrambling',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Alphabet_Test/Word_Formation_and_Scrambling',
    serialNumber: '01.01.05.05',
    lessonId: ALPHABET_NS_UUIDS.word_formation_and_scrambling.lessonId,
    topicId: ALPHABET_NS_UUIDS.word_formation_and_scrambling.topicId,
    summary: 'Evaluate letter-multiplicity constraints, numbered anagram unscrambling, and meaningful word permutations.',
    sequences: WORD_FORMATION_SEQUENCES,
    tasks: WORD_FORMATION_TASKS,
    practiceQuestions: WORD_FORMATION_PRACTICE,
    pyqs: WORD_FORMATION_PYQS,
    tagSlugs: ['word-formation-and-scrambling', 'alphabet-test', 'reasoning-ability'],
  },
};

export const ALL_ALPHABET_PRACTICE_QUESTIONS: AlphabetSeedQuestion[] = Object.values(
  ALPHABET_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_ALPHABET_PYQS: PYQItem[] = Object.values(
  ALPHABET_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveAlphabetSubtopicKey(titleOrPath: string): AlphabetSubtopicKey | null {
  const lower = titleOrPath.toLowerCase();
  if (
    lower.includes('alphabetical_order') ||
    lower.includes('alphabetical order') ||
    (lower.includes('alphabet_test') && lower.includes('dictionary'))
  ) {
    return 'alphabetical_order_and_dictionary';
  }
  if (lower.includes('letter_position') || lower.includes('letter position') || lower.includes('midway')) {
    return 'letter_position_and_midway_test';
  }
  if (lower.includes('letter_pair') || lower.includes('letter pair') || lower.includes('gap_counting')) {
    return 'letter_pair_and_gap_counting';
  }
  if (lower.includes('reverse_and_half') || lower.includes('half_flip') || lower.includes('half-flip')) {
    return 'reverse_and_half_flip_sequence';
  }
  if (
    lower.includes('word_formation_and_scrambling') ||
    lower.includes('word formation and scrambling') ||
    lower.includes('scrambling') ||
    (lower.includes('alphabet_test') && lower.includes('word_formation'))
  ) {
    return 'word_formation_and_scrambling';
  }
  return null;
}

export function getAlphabetQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
} | null {
  const p = ALL_ALPHABET_PRACTICE_QUESTIONS.find((item) => item.id === questionId);
  if (p) {
    return {
      isCorrect: selectedOptionId === p.correct_option_id,
      correctOptionId: p.correct_option_id,
      explanation: p.explanation,
    };
  }
  const pyq = ALL_ALPHABET_PYQS.find((item) => item.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: selectedOptionId === pyq.correct_option_id,
      correctOptionId: pyq.correct_option_id,
      explanation: pyq.explanation || 'Solved using standard Alphabet Test position & count rules.',
    };
  }
  return null;
}
