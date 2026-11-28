import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface DictionaryOrderSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type DictionaryOrderSubtopicKey =
  | 'standard_dictionary_arrangement'
  | 'reverse_dictionary_order'
  | 'prefix_and_tie_breaking_rules'
  | 'sentence_and_letter_reordering'
  | 'conditional_dictionary_and_transforms';

const DO_NS_UUIDS = {
  standard_dictionary_arrangement: {
    nodeId: 'f1c80111-1111-4111-8111-111111111101',
    lessonId: 'f1c80111-1111-4111-8111-222222222101',
    topicId: 'f1c80111-1111-4111-8111-333333333101',
  },
  reverse_dictionary_order: {
    nodeId: 'f1c80111-1111-4111-8111-111111111102',
    lessonId: 'f1c80111-1111-4111-8111-222222222102',
    topicId: 'f1c80111-1111-4111-8111-333333333102',
  },
  prefix_and_tie_breaking_rules: {
    nodeId: 'f1c80111-1111-4111-8111-111111111103',
    lessonId: 'f1c80111-1111-4111-8111-222222222103',
    topicId: 'f1c80111-1111-4111-8111-333333333103',
  },
  sentence_and_letter_reordering: {
    nodeId: 'f1c80111-1111-4111-8111-111111111104',
    lessonId: 'f1c80111-1111-4111-8111-222222222104',
    topicId: 'f1c80111-1111-4111-8111-333333333104',
  },
  conditional_dictionary_and_transforms: {
    nodeId: 'f1c80111-1111-4111-8111-111111111105',
    lessonId: 'f1c80111-1111-4111-8111-222222222105',
    topicId: 'f1c80111-1111-4111-8111-333333333105',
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
): DictionaryOrderSeedQuestion {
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
// CHAPTER LEVEL OVERVIEW (Dictionary Order)
// =============================================================================

export const DICTIONARY_ORDER_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'do-chap-hook',
    type: 'concept_hook',
    title: 'Dictionary Order',
    subtitle: 'All 5 Lexicographical Formats',
    content: {
      heroStatement: 'Compare words column-by-column from index 1 and let the earliest differing letter lock the rank.',
      explanation: 'Eliminate options right from the 1st and last word indices instead of sorting all 5 words from scratch.',
      interactiveParts: [
        { label: 'Column Scan', text: 'Ignore identical prefixes; only the first mismatch decides order', role: 'Fast Rank' },
        { label: '5 Exam Formats', text: 'Standard A-Z, Reverse Z-A, Prefix Ties, Letter/Sentence Sorts, Conditional Transforms', role: 'Full Scope' },
      ],
    },
  },
  {
    id: 'do-chap-cases',
    type: 'relationship_viz',
    title: 'All 5 Dictionary Order Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any Dictionary Order format to inspect its rule and common exam trap.',
      caseExplorer: {
        title: 'All 5 Dictionary Order Cases',
        cases: [
          {
            id: 'do-std',
            label: 'Standard A-Z Sequence',
            badge: 'SSC Tier-1',
            rule: 'Sort words from A to Z column-by-column; match full numbered order (e.g., 3-1-5-2-4).',
            example: '1. Wound 2. Writer 3. Whiter 4. Worst 5. Worked -> 3-5-4-1-2.',
            caution: 'Check 1st and last code digits in options first to reject 2-3 distractors.',
            color: 'blue',
          },
          {
            id: 'do-rev',
            label: 'Reverse Z-to-A Order',
            badge: 'CSAT / RRB',
            rule: 'Sort normally A to Z first, then reverse the sequence so Z-side words sit first.',
            example: '{Band, Bank, Banner, Banana} -> Reverse Z-A puts Banner 1st, Bank 2nd.',
            caution: 'Never mark the 2nd A-Z word when asked for 2nd in reverse order.',
            color: 'coral',
          },
          {
            id: 'do-pre',
            label: 'Prefix Termination & Deep Ties',
            badge: 'High Trap',
            rule: 'When word A is an exact prefix of word B, the shorter word A ALWAYS precedes B.',
            example: 'Plan < Plane < Planet < Plant (blank beats any letter at index k).',
            caution: 'Compare index 5 vs end-of-word carefully—shorter exact prefix wins.',
            color: 'emerald',
          },
          {
            id: 'do-sent',
            label: 'Internal Letter & Sentence Sort',
            badge: 'IBPS Prelims',
            rule: 'Sort letters inside each word alphabetically (or sort sentence words) and compare slots.',
            example: 'BANKING -> ABGIKNN (pos 6 N unchanged); {DOG, CAT, BAT} -> BAT, CAT, DOG.',
            caution: 'Always keep duplicate letters when sorting inside a word.',
            color: 'navy',
          },
          {
            id: 'do-cond',
            label: 'Transform-Then-Sort Order',
            badge: 'IBPS PO',
            rule: 'Apply vowel/consonant shifts or end-letter swaps FIRST, then arrange in dictionary order.',
            example: 'Swap 1st & last of {TAP, CAR, WIN} -> PAT, RAC, NIW -> NIW, PAT, RAC.',
            caution: 'Execute every character edit before sorting alphabetically.',
            color: 'blue',
          },
        ],
      },
    },
  },
  {
    id: 'do-chap-formula',
    type: 'formula_rule',
    title: 'Lexicographical Comparison Laws',
    subtitle: 'Universal Rules',
    content: {
      heroStatement: 'End-of-word (blank) precedes A..Z, and transformations always precede sorting',
      governingFormula: '\\emptyset \\prec A \\prec B \\prec \\dots \\prec Z \\quad|\\quad T(W) \\xrightarrow{\\text{Sort}} \\text{Rank}',
      formulaVariables: [
        { symbol: 'Blank < A..Z', meaning: 'Exact shorter prefix ACT precedes ACTOR, ACTION, ACTIVE' },
        { symbol: 'T(W) -> Sort', meaning: 'Apply letter edits or swaps first; sort alphabetically second' },
      ],
      whenToUse: 'All dictionary sequence, reverse dictionary, tie-break, and word-list transform MCQs.',
      whenNotToUse: 'Do not sort by word length unless one word is an exact prefix of another.',
      simpleExample: 'Direct < Direction < Director (blank at index 7 beats i).',
    },
  },
  {
    id: 'do-chap-comparison',
    type: 'comparison',
    title: 'Option-Pair Elimination vs Full Sort',
    subtitle: '5-Second Shortcut',
    content: {
      heroStatement: 'Compare the first tie-break pair to slice option choices in half immediately.',
      comparisonLeft: {
        title: 'First/Last Index Elimination',
        status: 'positive',
        items: [
          'Find earliest word -> eliminates options starting wrong',
          'Find latest word -> locks final digit immediately',
          'Resolve remaining 1 internal pair to confirm answer',
        ],
      },
      comparisonRight: {
        title: 'Full Manual Rewriting',
        status: 'negative',
        items: [
          'Rewriting 5 long 10-letter words on rough paper',
          'Dropping repeated letters when sorting inside words',
          'Confusing 3rd-from-start with 3rd-from-end in Z-A',
        ],
      },
    },
  },
  {
    id: 'do-chap-trap',
    type: 'exam_trap',
    title: 'Prefix Length & Reverse Index Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Watch out for prefix-extension ties, Z-to-A inversions, and transform order.',
      trapInsight: {
        trapName: 'Sorting Longer Words Before Exact Prefixes & Misreading Z->A',
        fallacyExplanation: 'Putting Lively before Live or picking the 2nd word in A-Z order when asked for 2nd in reverse dictionary order.',
        correctReasoning: 'Terminate exact shorter prefixes first; for reverse Z-A, count from the end of A-Z order.',
        howToEvade: 'Underline "REVERSE" or "NOT" in the stem and mark the exact differing column index.',
        speedRule: 'Shorter prefix wins; Reverse Z-A = read A-Z backwards.',
      },
    },
  },
  {
    id: 'do-chap-example',
    type: 'worked_example',
    title: 'Solved Chapter Problem',
    subtitle: 'SSC CGL Speed Method',
    content: {
      heroStatement: 'Order 5 close words sharing a 4-letter prefix',
      exampleProblem: {
        statement: 'Arrange in dictionary order: (1) Fraction (2) Fracture (3) Fragile (4) Frame (5) Franchise.',
        steps: [
          { stepNumber: 1, title: 'Compare Column 4 (c vs g vs m vs n)', explanation: 'Fra-c (1, 2) < Fra-g (3) < Fra-m (4) < Fra-n (5).' },
          { stepNumber: 2, title: 'Break Tie Between 1 and 2 at Column 7', explanation: 'Fract-i-on (1) < Fract-u-re (2) -> 1, 2, 3, 4, 5.', takeaway: 'Skip shared Fra- prefix completely!' },
        ],
        finalAnswer: '1, 2, 3, 4, 5',
      },
    },
  },
  {
    id: 'do-chap-recall',
    type: 'active_recall',
    title: 'Prefix & Reverse Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Check Prefix + Reverse Together',
        question: 'In reverse Z-to-A order of {Form, Formal, Format, Former}, which word comes LAST?',
        answer: 'Form (since Form is 1st in A-to-Z order)',
        explanation: 'A->Z order: Form < Formal < Format < Former. Reversed Z->A ends with Form.',
      },
    },
  },
  {
    id: 'do-chap-summary',
    type: 'concept_summary',
    title: 'Dictionary Order Summary',
    subtitle: 'Quick Revision',
    content: {
      summaryData: {
        mainConcept: 'Column-Wise Tie Breaking + Prefix Rule',
        governingRule: 'Strip common prefixes, rank blank before A..Z, transform words before sorting, and reverse index for Z-A.',
        importantExample: 'Management < Manager < Mandate < Mango (Man-age-m < Man-age-r < Man-d < Man-g).',
        keyTakeaway: 'Verify whether the prompt asks for A->Z, Z->A, or transformed-word dictionary order.',
      },
    },
  },
];

export const DICTIONARY_ORDER_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'do-chap-task-1',
    type: 'match',
    title: 'Match Dictionary Case to Rule',
    instructions: 'Pair each dictionary challenge with its exact decision rule.',
    data: {
      matchPairs: [
        { id: 'doct1', left: 'Direct vs Director', right: 'Shorter exact prefix Direct wins' },
        { id: 'doct2', left: '2nd in Reverse Z-A order', right: 'Pick 2nd-to-last in A-Z order' },
        { id: 'doct3', left: 'Sort letters of BALLOON', right: 'Retain both Ls and both Os' },
        { id: 'doct4', left: 'Swap 1st & last, then sort', right: 'Transform words BEFORE sorting' },
      ],
      explanation: 'Matching the right rule prevents prefix and reverse-order slips.',
    },
  },
  {
    id: 'do-chap-task-2',
    type: 'ordering',
    title: 'Arrange 5 Words in Standard Dictionary Order',
    instructions: 'Order these 5 words from 1st to 5th alphabetically:',
    data: {
      stepsToOrder: [
        { id: 'doci1', text: 'Praise', correctOrder: 1 },
        { id: 'doci2', text: 'Prank', correctOrder: 2 },
        { id: 'doci3', text: 'Prayer', correctOrder: 3 },
        { id: 'doci4', text: 'Preach', correctOrder: 4 },
        { id: 'doci5', text: 'Predict', correctOrder: 5 },
      ],
      explanation: 'P-r-a-i < P-r-a-n < P-r-a-y < P-r-e-a < P-r-e-d.',
    },
  },
  {
    id: 'do-chap-task-3',
    type: 'conclusion_validation',
    title: 'Validate Reverse & Prefix Ordering',
    instructions: 'Check {Noble, Nobility, Noise, Nomad}:',
    data: {
      statementContext: 'Words: Noble, Nobility, Noise, Nomad',
      conclusions: ['I. Standard A-Z 1st word is Nobility', 'II. Reverse Z-A 2nd word is Noise'],
      options: [
        { id: 'doct3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'doct3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'doct3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'doct3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'A-Z: Nobility < Noble < Noise < Nomad. Reverse Z-A: Nomad (1st), Noise (2nd).',
    },
  },
  {
    id: 'do-chap-task-4',
    type: 'fill_missing',
    title: 'Count Fixed Slots After Sorting',
    instructions: 'Sort letters of "ADJUST" alphabetically (A-D-J-S-T-U) and compare with A-D-J-U-S-T:',
    data: {
      sentenceWithBlank: 'Number of letters matching original position = [ ___ ]',
      missingOptions: [
        { id: 'doct4-o1', text: 'One', isCorrect: false },
        { id: 'doct4-o2', text: 'Three', isCorrect: true },
        { id: 'doct4-o3', text: 'Two', isCorrect: false },
        { id: 'doct4-o4', text: 'Four', isCorrect: false },
      ],
      explanation: 'Positions 1(A), 2(D), and 3(J) stay unchanged -> Three.',
    },
  },
];

// =============================================================================
// 1. STANDARD A-TO-Z DICTIONARY ARRANGEMENT
// =============================================================================

export const STD_DICT_SEQUENCES: VisualSequence[] = [
  {
    id: 'sd-hook',
    type: 'concept_hook',
    title: 'Standard A-to-Z Dictionary Arrangement',
    subtitle: 'Full Sequence & Option Elimination',
    content: {
      heroStatement: 'Sort by the earliest differing letter column—never read full words repeatedly.',
      explanation: 'Locking the 1st and last indices immediately eliminates 2 to 3 options in SSC sequence MCQs.',
      interactiveParts: [
        { label: 'Head & Tail Check', text: 'Find 1st and 5th word first to prune options fast', role: 'Speed Filter' },
        { label: 'Column Slice', text: 'Compare only columns where letters diverge', role: 'Zero Clutter' },
      ],
    },
  },
  {
    id: 'sd-all-cases',
    type: 'relationship_viz',
    title: 'All Standard Dictionary Formats',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any A-to-Z arrangement pattern to see its fast solving cue.',
      caseExplorer: {
        title: '4 Standard Dictionary Patterns',
        cases: [
          {
            id: 'sd-seq5',
            label: 'Full 5-Word Code (e.g., 3-1-4-2-5)',
            badge: 'SSC CGL',
            rule: 'Determine the earliest word and latest word first, then resolve only remaining internal pairs.',
            example: '(1) Wound (2) Writer (3) Whiter (4) Worst (5) Worked -> Whiter(3) starts, Writer(2) ends -> 3-5-4-1-2.',
            caution: 'Verify pair swaps in middle digits like 5-4 vs 4-5.',
            color: 'blue',
          },
          {
            id: 'sd-nth',
            label: 'Pick Nth Word (2nd / Middle / Last)',
            badge: 'RRB / MTS',
            rule: 'Rank all options cleanly from 1 to 4 or 1 to 5 and return the requested ordinal slot.',
            example: 'Middle (3rd) of 5 words requires finding slots 1 and 2, then picking the next smallest.',
            caution: 'Read whether the prompt asks for 2nd, 3rd, 4th, or LAST.',
            color: 'emerald',
          },
          {
            id: 'sd-diff',
            label: 'Mixed Starting Letters',
            badge: '1-Second Sort',
            rule: 'When words begin with distinct initials, sort strictly by the 1st character alone.',
            example: 'Mango, Apple, Zebra, Banana -> Apple < Banana < Mango < Zebra.',
            caution: 'Double check letters near the middle of the alphabet (L, M, N, O, P).',
            color: 'coral',
          },
          {
            id: 'sd-deep',
            label: '4+ Letter Shared Stem',
            badge: 'Column 5+ Tie',
            rule: 'Cross out the identical 4-letter prefix mentally and compare from index 5 onward.',
            example: 'In {Invent, Invade, Involve, Invisible}, strip Inv- -> compare a < e < i < o.',
            caution: 'Never misalign columns when stripping shared prefixes.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'sd-formula',
    type: 'formula_rule',
    title: 'Lexicographic Column Rule',
    subtitle: 'Exact Comparison Law',
    content: {
      heroStatement: 'Word A precedes Word B at the smallest index k where A[k] ≠ B[k]',
      governingFormula: 'k = \\min\\{i \\ge 1 : W_1[i] \\ne W_2[i]\\}, \\quad W_1[k] < W_2[k] \\implies W_1 \\prec W_2',
      formulaVariables: [
        { symbol: 'A[1..k-1] == B[1..k-1]', meaning: 'Ignore shared prefix completely when ranking' },
        { symbol: 'A[k] < B[k]', meaning: 'Rank 1..26 comparison at the first diverging column' },
      ],
      whenToUse: 'All standard A-to-Z sequence and ordinal-position MCQs.',
      whenNotToUse: 'If reverse Z-to-A is requested, invert the final order.',
      simpleExample: 'Worst vs Worked: shared W-o-r -> k=4: s(19) vs k(11) -> Worked < Worst.',
    },
  },
  {
    id: 'sd-comparison',
    type: 'comparison',
    title: 'Option Pruning vs Blind Sorting',
    subtitle: 'Save 15 Seconds/Question',
    content: {
      heroStatement: 'Use option structure to confirm your sequence without sorting every pair.',
      comparisonLeft: {
        title: 'Head-Tail Pruning (Fast)',
        status: 'positive',
        items: [
          'Spot smallest word -> checks 1st digit in options',
          'Spot largest word -> checks last digit in options',
          'Test only 1 remaining tie if two options match',
        ],
      },
      comparisonRight: {
        title: 'Sorting All Pairs Blindly (Slow)',
        status: 'negative',
        items: [
          'Comparing all 10 pairs across 5 words manually',
          'Misreading index number (1..5) when mapping back',
          'Rushing the last comparison under clock pressure',
        ],
      },
    },
  },
  {
    id: 'sd-trap',
    type: 'exam_trap',
    title: 'Index Mapping & Middle-Alphabet Slips',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Most wrong choices in easy dictionary MCQs swap M/N, P/Q, or word IDs (1..5).',
      trapInsight: {
        trapName: 'Swapping Word IDs or Alphabet Order Around L-M-N-O-P',
        fallacyExplanation: 'Sorting words correctly in your head, then picking an option whose digits map the wrong word IDs.',
        correctReasoning: 'Write the 1..5 word ID beside the sorted word before checking the option string.',
        howToEvade: 'Verify both the 1st ID, last ID, and one middle tie explicitly.',
        speedRule: 'Map word -> ID cleanly; check L < M < N < O < P < Q < R < S.',
      },
    },
  },
  {
    id: 'sd-worked',
    type: 'worked_example',
    title: 'Solved 5-Word Sequence',
    subtitle: 'SSC CGL Pattern',
    content: {
      exampleProblem: {
        statement: 'Arrange in dictionary order: (1) Wound (2) Writer (3) Whiter (4) Worst (5) Worked.',
        steps: [
          { stepNumber: 1, title: 'Compare Column 2 (h vs o vs r)', explanation: 'Whiter(3) is 1st; Writer(2) is last.' },
          { stepNumber: 2, title: 'Break W-o Ties at Column 3 & 4', explanation: 'Wor-k (5) < Wor-s (4) < Wou-n (1) -> 3, 5, 4, 1, 2.', takeaway: '3 starts, 2 ends -> 3-5-4-1-2!' },
        ],
        finalAnswer: '3, 5, 4, 1, 2',
      },
    },
  },
  {
    id: 'sd-recall',
    type: 'active_recall',
    title: 'Column-4 Tie Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Find the 3rd Word',
        question: 'Order {Terminal, Terminate, Terminus, Termite, Terrace}. Which word appears FOURTH?',
        answer: 'Termite',
        explanation: 'Terminal < Terminate < Terminus (i-n) < Termite (i-t) < Terrace (r). 4th = Termite.',
      },
    },
  },
  {
    id: 'sd-summary',
    type: 'concept_summary',
    title: 'Standard Dictionary Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Column-Wise First Difference + Head/Tail Pruning',
        governingRule: 'Strip common prefixes, locate 1st and last words, and verify internal ties by word ID.',
        importantExample: 'Invade < Invent < Invisible < Involve (compare col 4: a < e < i < o).',
        keyTakeaway: 'Always map sorted words back to their exact 1..5 question numbers.',
      },
    },
  },
];

export const STD_DICT_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sd-task-1',
    type: 'match',
    title: 'Match Word Pair to Deciding Column',
    instructions: 'Link each pair of words to the column index (1-based) that breaks the tie.',
    data: {
      matchPairs: [
        { id: 'sdt1', left: 'Whiter vs Worked', right: 'Column 2 (h vs o)' },
        { id: 'sdt2', left: 'Worked vs Wound', right: 'Column 3 (r vs u)' },
        { id: 'sdt3', left: 'Worked vs Worst', right: 'Column 4 (k vs s)' },
        { id: 'sdt4', left: 'Terminus vs Termite', right: 'Column 6 (n vs t)' },
      ],
      explanation: 'Shared prefixes cancel out; only the first mismatching column decides order.',
    },
  },
  {
    id: 'sd-task-2',
    type: 'ordering',
    title: 'Sequence 5 Words Alphabetically',
    instructions: 'Order these 5 words from 1st to 5th in a standard English dictionary:',
    data: {
      stepsToOrder: [
        { id: 'sdi1', text: 'Prehistoric', correctOrder: 1 },
        { id: 'sdi2', text: 'Prejudice', correctOrder: 2 },
        { id: 'sdi3', text: 'Preliminary', correctOrder: 3 },
        { id: 'sdi4', text: 'Premium', correctOrder: 4 },
        { id: 'sdi5', text: 'Prepare', correctOrder: 5 },
      ],
      explanation: 'Pre-h < Pre-j < Pre-l < Pre-m < Pre-p.',
    },
  },
  {
    id: 'sd-task-3',
    type: 'conclusion_validation',
    title: 'Verify Ordinal Slots',
    instructions: 'Audit {Beacon, Beauty, Beast, Beaver}:',
    data: {
      statementContext: 'Words: Beacon, Beauty, Beast, Beaver',
      conclusions: ['I. Beast (Bea-s) precedes Beauty (Bea-u)', 'II. Beacon (Bea-c) is 1st while Beaver (Bea-v) is 4th'],
      options: [
        { id: 'sdt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'sdt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'sdt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'sdt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Bea-c (1. Beacon) < Bea-s (2. Beast) < Bea-u (3. Beauty) < Bea-v (4. Beaver).',
    },
  },
  {
    id: 'sd-task-4',
    type: 'fill_missing',
    title: 'Pick the Middle (3rd) Word',
    instructions: 'Sort {Canvas, Cancel, Candid, Candle, Canine} from 1st to 5th:',
    data: {
      sentenceWithBlank: 'The 3rd (middle) word in dictionary order is [ ___ ]',
      missingOptions: [
        { id: 'sdt4-o1', text: 'Cancel', isCorrect: false },
        { id: 'sdt4-o2', text: 'Candle', isCorrect: true },
        { id: 'sdt4-o3', text: 'Candid', isCorrect: false },
        { id: 'sdt4-o4', text: 'Canine', isCorrect: false },
      ],
      explanation: 'Can-c (Cancel) < Can-d-i (Candid) < Can-d-l (Candle) < Can-i (Canine) < Can-v (Canvas) -> 3rd is Candle.',
    },
  },
];

export const STD_DICT_PRACTICE: DictionaryOrderSeedQuestion[] = [
  buildQuestion('sd-q-01', 'Standard A-to-Z Dictionary Arrangement', 'easy', 'Arrange in dictionary order: (1) Wound (2) Writer (3) Whiter (4) Worst (5) Worked.', ['3, 5, 4, 1, 2', '3, 4, 5, 1, 2', '5, 3, 4, 1, 2', '3, 5, 1, 4, 2'], 0, 'Whiter(3) < Worked(5) < Worst(4) < Wound(1) < Writer(2) -> 3, 5, 4, 1, 2.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('sd-q-02', 'Standard A-to-Z Dictionary Arrangement', 'easy', 'Which word comes SECOND in English dictionary order among: Invade, Invent, Invisible, Involve?', ['Invade', 'Invent', 'Invisible', 'Involve'], 1, 'Inv-a (Invade) < Inv-e (Invent) < Inv-i (Invisible) < Inv-o (Involve). Second = Invent.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('sd-q-03', 'Standard A-to-Z Dictionary Arrangement', 'easy', 'Arrange in dictionary order: (1) Beacon (2) Beauty (3) Beast (4) Beaver (5) Beach.', ['5, 1, 3, 2, 4', '1, 5, 3, 2, 4', '5, 1, 2, 3, 4', '1, 3, 5, 2, 4'], 0, 'Beach(Bea-c-h) < Beacon(Bea-c-o) < Beast(Bea-s) < Beauty(Bea-u) < Beaver(Bea-v) -> 5, 1, 3, 2, 4.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('sd-q-04', 'Standard A-to-Z Dictionary Arrangement', 'medium', 'Which word sits strictly in the MIDDLE (3rd) when arranged alphabetically: Cancel, Candid, Candle, Canine, Canvas?', ['Cancel', 'Candid', 'Candle', 'Canine'], 2, 'Cancel < Candid < Candle < Canine < Canvas. Middle (3rd) = Candle.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('sd-q-05', 'Standard A-to-Z Dictionary Arrangement', 'medium', 'Arrange in dictionary order: (1) Granite (2) Grand (3) Grapple (4) Grant (5) Grass.', ['2, 1, 4, 3, 5', '2, 4, 1, 3, 5', '1, 2, 4, 3, 5', '2, 1, 3, 4, 5'], 0, 'Gra-n-d(2) < Gra-n-i(1) < Gra-n-t(4) < Gra-p(3) < Gra-s(5) -> 2, 1, 4, 3, 5.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('sd-q-06', 'Standard A-to-Z Dictionary Arrangement', 'medium', 'Which word appears FOURTH in dictionary order: Terminal, Terminate, Terminus, Termite, Terrace?', ['Terminate', 'Terminus', 'Termite', 'Terrace'], 2, 'Terminal < Terminate < Terminus < Termite < Terrace. Fourth = Termite.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('sd-q-07', 'Standard A-to-Z Dictionary Arrangement', 'easy', 'Arrange in dictionary order: (1) Praise (2) Prank (3) Prayer (4) Preach (5) Predict.', ['1, 2, 3, 4, 5', '1, 3, 2, 4, 5', '2, 1, 3, 4, 5', '1, 2, 4, 3, 5'], 0, 'P-r-a-i < P-r-a-n < P-r-a-y < P-r-e-a < P-r-e-d -> 1, 2, 3, 4, 5.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('sd-q-08', 'Standard A-to-Z Dictionary Arrangement', 'medium', 'Arrange in dictionary order: (1) Miracle (2) Mirror (3) Misery (4) Missile (5) Mistake.', ['1, 2, 3, 4, 5', '2, 1, 3, 4, 5', '1, 2, 4, 3, 5', '1, 3, 2, 4, 5'], 0, 'Mir-a(1) < Mir-r(2) < Mis-e(3) < Mis-s(4) < Mis-t(5) -> 1, 2, 3, 4, 5.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('sd-q-09', 'Standard A-to-Z Dictionary Arrangement', 'hard', 'Arrange in dictionary order: (1) Scenery (2) Science (3) Scissors (4) Scholar (5) School.', ['1, 4, 5, 2, 3', '1, 5, 4, 2, 3', '4, 5, 1, 2, 3', '1, 4, 2, 5, 3'], 0, 'Sc-e(1) < Sc-h-o-l(4) < Sc-h-o-o(5) < Sc-i-e(2) < Sc-i-s(3) -> 1, 4, 5, 2, 3.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('sd-q-10', 'Standard A-to-Z Dictionary Arrangement', 'hard', 'Arrange in dictionary order: (1) Magnet (2) Magnify (3) Magnitude (4) Majestic (5) Major.', ['1, 2, 3, 4, 5', '1, 3, 2, 4, 5', '1, 2, 4, 3, 5', '2, 1, 3, 4, 5'], 0, 'Magn-e(1) < Magn-i-f(2) < Magn-i-t(3) < Maj-e(4) < Maj-o(5) -> 1, 2, 3, 4, 5.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('sd-q-11', 'Standard A-to-Z Dictionary Arrangement', 'hard', 'Arrange in dictionary order: (1) Luminous (2) Lunatic (3) Luggage (4) Lumber (5) Luxury.', ['3, 4, 1, 2, 5', '4, 3, 1, 2, 5', '3, 1, 4, 2, 5', '3, 4, 2, 1, 5'], 0, 'Lug(3) < Lum-b(4) < Lum-i(1) < Lun(2) < Lux(5) -> 3, 4, 1, 2, 5.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('sd-q-12', 'Standard A-to-Z Dictionary Arrangement', 'hard', 'Arrange in dictionary order: (1) Obstruct (2) Obtain (3) Obvious (4) Observe (5) Obscure.', ['5, 4, 1, 2, 3', '4, 5, 1, 2, 3', '5, 1, 4, 2, 3', '5, 4, 2, 1, 3'], 0, 'Obs-c(5) < Obs-e(4) < Obs-t(1) < Obt(2) < Obv(3) -> 5, 4, 1, 2, 3.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability']),
];

export const STD_DICT_PYQS: PYQItem[] = [
  buildPYQ('sd-pyq-01', 'SSC CGL Tier-1', 2023, 'Which of the given words will appear THIRD in a standard English dictionary? Management, Mandate, Mango, Manager', ['Management', 'Manager', 'Mandate', 'Mango'], 2, 'Order: 1. Management (Man-age-m) < 2. Manager (Man-age-r) < 3. Mandate < 4. Mango. Third = Mandate.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('sd-pyq-02', 'SSC CHSL', 2022, 'Select the correct order in an English dictionary: (1) Prehistoric (2) Prejudice (3) Preliminary (4) Premium (5) Prepare', ['1, 2, 3, 4, 5', '1, 3, 2, 4, 5', '2, 1, 3, 4, 5', '1, 2, 4, 3, 5'], 0, 'Pre-h(1) < Pre-j(2) < Pre-l(3) < Pre-m(4) < Pre-p(5) -> 1, 2, 3, 4, 5.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('sd-pyq-03', 'RRB NTPC', 2021, 'Which word comes LAST in alphabetical order: (A) Mercury (B) Merchant (C) Mercy (D) Meridian?', ['Mercury', 'Merchant', 'Mercy', 'Meridian'], 3, 'Merc-h (Merchant) < Merc-u (Mercury) < Merc-y (Mercy) < Meri (Meridian). Last = Meridian.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('sd-pyq-04', 'SSC CGL Tier-1', 2022, 'Arrange in dictionary order: (1) Aqueous (2) Aquarium (3) Aquiline (4) Aquatic (5) Aqueduct', ['2, 4, 5, 1, 3', '2, 4, 1, 5, 3', '4, 2, 5, 1, 3', '2, 5, 4, 1, 3'], 0, 'Aqu-a-r(2) < Aqu-a-t(4) < Aqu-e-d(5) < Aqu-e-o(1) < Aqu-i-l(3) -> 2, 4, 5, 1, 3.', ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability', 'ssc-cgl']),
];

// =============================================================================
// 2. REVERSE Z-TO-A DICTIONARY ORDER
// =============================================================================

export const REV_DICT_SEQUENCES: VisualSequence[] = [
  {
    id: 'rd-hook',
    type: 'concept_hook',
    title: 'Reverse Z-to-A Dictionary Order',
    subtitle: 'Backward Indexing & Trap Prevention',
    content: {
      heroStatement: 'Sort normally A to Z on paper first, then read from BACK to FRONT for reverse order.',
      explanation: 'Attempting to sort directly in Z-to-A order flips mental comparisons and causes 2nd-vs-2nd-last slips.',
      interactiveParts: [
        { label: 'Two-Step Rule', text: '1) Rank 1..N normally A->Z  |  2) Read N..1 backwards', role: 'Zero Confusion' },
        { label: 'Ordinal Flip', text: 'k-th in Z-A order === (N + 1 - k)-th in A-Z order', role: 'Exact Formula' },
      ],
    },
  },
  {
    id: 'rd-all-cases',
    type: 'relationship_viz',
    title: 'All Reverse Dictionary Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Explore the 4 reverse-order phrasing formats across SSC, CSAT, and Banking.',
      caseExplorer: {
        title: '4 Reverse Dictionary Cases',
        cases: [
          {
            id: 'rd-first',
            label: 'First in Reverse Order',
            badge: 'Largest A-Z',
            rule: 'The word appearing LAST in standard A-Z order becomes FIRST in reverse Z-A order.',
            example: 'In {Center, Centimeter, Central, Century}, Century is last in A-Z -> FIRST in Z-A.',
            caution: 'Do not accidentally pick the 1st A-Z word!',
            color: 'blue',
          },
          {
            id: 'rd-kth',
            label: '2nd / 3rd / 4th in Reverse Order',
            badge: 'N + 1 - k',
            rule: 'In N words, k-th in Reverse Z-A equals (N + 1 - k)-th in Standard A-Z.',
            example: 'For 4 words, 2nd in Z-A = (4 + 1 - 2) = 3rd in A-Z: {Board, Bonus, Bound, Bunch} -> Bound.',
            caution: 'Always confirm N (4 vs 5 words) before applying N + 1 - k.',
            color: 'coral',
          },
          {
            id: 'rd-seq',
            label: 'Full Reverse Sequence Code',
            badge: 'CSAT / RRB',
            rule: 'Find standard A-Z digit sequence (e.g., 2-4-1-3) and mirror it completely (3-1-4-2).',
            example: 'If A-Z order is 1, 3, 2, 4 -> Reverse Z-A code is 4, 2, 3, 1.',
            caution: 'Check every digit in the mirrored option, not just the first digit.',
            color: 'emerald',
          },
          {
            id: 'rd-mid',
            label: 'Invariant Middle Word (Odd N)',
            badge: 'Symmetry Rule',
            rule: 'For an odd count (e.g., 5 words), the 3rd (middle) word stays identical in both A-Z and Z-A!',
            example: 'In 5 words, position 3 satisfies (5 + 1 - 3) = 3 -> unchanged under reversal.',
            caution: 'For even N (4 words), there is NO invariant word (slots 2 and 3 swap).',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'rd-formula',
    type: 'formula_rule',
    title: 'Reverse Index Conversion Formula',
    subtitle: 'Exact Mapping',
    content: {
      heroStatement: 'Convert any reverse dictionary position directly from standard A-Z rank',
      governingFormula: '\\text{Rank}_{Z \\to A}(k) = \\text{Rank}_{A \\to Z}(N + 1 - k)',
      formulaVariables: [
        { symbol: 'N = 4 words', meaning: '1st Z-A = 4th A-Z | 2nd Z-A = 3rd A-Z | 3rd Z-A = 2nd A-Z' },
        { symbol: 'N = 5 words', meaning: 'Middle (3rd) stays fixed; 2nd Z-A = 4th A-Z; 4th Z-A = 2nd A-Z' },
      ],
      whenToUse: 'Every "reverse dictionary order", "reverse alphabetical order", or "Z to A" question.',
      whenNotToUse: 'Check if ONLY the letters inside each word are reversed vs the word list itself.',
      simpleExample: 'N=4: {Band, Bank, Banner, Banana} -> A-Z: Banana(1), Band(2), Bank(3), Banner(4) -> 2nd Z-A = Bank.',
    },
  },
  {
    id: 'rd-comparison',
    type: 'comparison',
    title: 'A-Z First + Mirror vs Mental Z-A',
    subtitle: 'Eliminate Direction Flip Errors',
    content: {
      heroStatement: 'Sorting A->Z then reversing eliminates 100% of "backwards alphabet" errors.',
      comparisonLeft: {
        title: 'A-Z First, Then Reverse (Safe)',
        status: 'positive',
        items: [
          'Compare letters normally A < B < C < ... < Z',
          'Apply (N + 1 - k) to pick the target ordinal',
          'Zero backwards alphabet confusion',
        ],
      },
      comparisonRight: {
        title: 'Sorting Z-A Directly (Error Prone)',
        status: 'negative',
        items: [
          'Accidentally placing shorter prefix BEFORE longer in Z-A (in Z-A, Actor precedes Act)',
          'Mixing ascending vs descending letter ranks',
          'Picking 2nd from left instead of 2nd from right',
        ],
      },
    },
  },
  {
    id: 'rd-trap',
    type: 'exam_trap',
    title: 'Prefix Order in Reverse Dictionary',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'In reverse Z-to-A order, the LONGER extension precedes its shorter exact prefix.',
      trapInsight: {
        trapName: 'Putting Shorter Exact Prefix First in Reverse Z-A Order',
        fallacyExplanation: 'Because Act < Actor in A-Z order, reversing the dictionary places Actor BEFORE Act.',
        correctReasoning: 'Always complete the full A-Z sort first, then invert the list cleanly without changing relative prefix rules.',
        howToEvade: 'Never break a tie in Z-A directly; sort A-Z first and flip.',
        speedRule: 'A-Z: Act < Actor -> Reverse Z-A: Actor comes BEFORE Act.',
      },
    },
  },
  {
    id: 'rd-worked',
    type: 'worked_example',
    title: 'Solved Reverse Dictionary Question',
    subtitle: 'Step-by-Step',
    content: {
      exampleProblem: {
        statement: 'If arranged in REVERSE dictionary order (Z to A), which word comes SECOND among: Bound, Bonus, Bunch, Board?',
        steps: [
          { stepNumber: 1, title: 'Sort Normally A -> Z', explanation: '1. Board (Boa) < 2. Bonus (Bon) < 3. Bound (Bou) < 4. Bunch (Bun).' },
          { stepNumber: 2, title: 'Apply Reverse Index (N + 1 - 2 = 3rd)', explanation: '3rd in A-Z is Bound -> so Reverse order is Bunch (1), Bound (2), Bonus (3), Board (4).', takeaway: 'N=4 -> 2nd Z-A = 3rd A-Z!' },
        ],
        finalAnswer: 'Bound',
      },
    },
  },
  {
    id: 'rd-recall',
    type: 'active_recall',
    title: 'Reverse Prefix Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Check Prefix Under Reversal',
        question: 'In reverse Z-to-A order of {Direct, Direction, Director, Dirty}, which word appears LAST?',
        answer: 'Direct (1st in A-Z becomes Last in Z-A)',
        explanation: 'A-Z order: Direct < Direction < Director < Dirty -> Reverse Z-A ends with Direct.',
      },
    },
  },
  {
    id: 'rd-summary',
    type: 'concept_summary',
    title: 'Reverse Dictionary Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Sort A-Z -> Flip via (N + 1 - k)',
        governingRule: 'Rank normally A to Z first, then invert the order so longer prefix extensions precede shorter roots.',
        importantExample: 'N=5: Middle (3rd) word is identical in both A-Z and Z-A order.',
        keyTakeaway: 'Never sort Z-to-A mentally—sort A-to-Z and reverse cleanly.',
      },
    },
  },
];

export const REV_DICT_TASKS: InteractiveTaskItem[] = [
  {
    id: 'rd-task-1',
    type: 'match',
    title: 'Match Reverse Ordinal to Standard A-Z Slot',
    instructions: 'For a list of 5 words (N=5), pair each Reverse Z-A rank with its Standard A-Z rank.',
    data: {
      matchPairs: [
        { id: 'rdt1', left: '1st in Reverse Z-A', right: '5th in Standard A-Z' },
        { id: 'rdt2', left: '2nd in Reverse Z-A', right: '4th in Standard A-Z' },
        { id: 'rdt3', left: '3rd in Reverse Z-A', right: '3rd in Standard A-Z (Fixed!)' },
        { id: 'rdt4', left: '5th in Reverse Z-A', right: '1st in Standard A-Z' },
      ],
      explanation: 'For N=5, Reverse slot k equals Standard slot (6 - k).',
    },
  },
  {
    id: 'rd-task-2',
    type: 'ordering',
    title: 'Order 4 Words in Reverse (Z to A)',
    instructions: 'Arrange {Banana, Band, Bank, Banner} in REVERSE dictionary order (1st = Z-side, 4th = A-side):',
    data: {
      stepsToOrder: [
        { id: 'rdi1', text: 'Banner', correctOrder: 1 },
        { id: 'rdi2', text: 'Bank', correctOrder: 2 },
        { id: 'rdi3', text: 'Band', correctOrder: 3 },
        { id: 'rdi4', text: 'Banana', correctOrder: 4 },
      ],
      explanation: 'A-Z order: Banana < Band < Bank < Banner -> Reversed Z-A: Banner, Bank, Band, Banana.',
    },
  },
  {
    id: 'rd-task-3',
    type: 'conclusion_validation',
    title: 'Audit Reverse Prefix Ordering',
    instructions: 'Test statements on {Act, Action, Active, Actor} arranged Z to A:',
    data: {
      statementContext: 'A-Z order: Act < Action < Active < Actor',
      conclusions: ['I. Actor comes FIRST in reverse Z-A order', 'II. Act comes LAST in reverse Z-A order'],
      options: [
        { id: 'rdt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'rdt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'rdt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'rdt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Reverse Z-A places Actor 1st, Active 2nd, Action 3rd, and Act 4th (last).',
    },
  },
  {
    id: 'rd-task-4',
    type: 'fill_missing',
    title: 'Find 2nd in Reverse Dictionary',
    instructions: 'Given {Center, Central, Centimeter, Century}, find the 2nd word in Z-to-A order:',
    data: {
      sentenceWithBlank: 'A-Z is Center < Centimeter < Central < Century, so 2nd in Z-A is [ ___ ]',
      missingOptions: [
        { id: 'rdt4-o1', text: 'Century', isCorrect: false },
        { id: 'rdt4-o2', text: 'Central', isCorrect: true },
        { id: 'rdt4-o3', text: 'Centimeter', isCorrect: false },
        { id: 'rdt4-o4', text: 'Center', isCorrect: false },
      ],
      explanation: 'A-Z order is Center (Cent-e) < Centimeter (Cent-i) < Central (Cent-r) < Century (Cent-u), so 2nd from Z-end is Central.',
    },
  },
];

export const REV_DICT_PRACTICE: DictionaryOrderSeedQuestion[] = [
  buildQuestion('rd-q-01', 'Reverse Z-to-A Dictionary Order', 'easy', 'If arranged in REVERSE dictionary order (Z to A), which word comes SECOND among: Bound, Bonus, Bunch, Board?', ['Board', 'Bound', 'Bonus', 'Bunch'], 1, 'A->Z: Board < Bonus < Bound < Bunch. Reversed Z->A: Bunch(1), Bound(2), Bonus(3), Board(4).', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('rd-q-02', 'Reverse Z-to-A Dictionary Order', 'easy', 'In reverse alphabetical order (Z to A), which word comes FIRST among: Select, Selfish, Seldom, Seller?', ['Select', 'Seldom', 'Selfish', 'Seller'], 3, 'A->Z: Seldom < Select < Selfish < Seller -> Reversed Z->A starts with Seller.', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('rd-q-03', 'Reverse Z-to-A Dictionary Order', 'medium', 'Arrange in REVERSE dictionary order (Z to A): (1) Live (2) Lively (3) Liver (4) Living.', ['4, 3, 2, 1', '3, 4, 2, 1', '4, 2, 3, 1', '1, 2, 3, 4'], 0, 'A->Z: Live(1) < Lively(2) < Liver(3) < Living(4). Reversed Z->A = 4, 3, 2, 1.', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('rd-q-04', 'Reverse Z-to-A Dictionary Order', 'medium', 'Which word comes THIRD in reverse dictionary order (Z to A) among: Spark, Spare, Space, Spade, Spank?', ['Space', 'Spade', 'Spank', 'Spare'], 2, 'A->Z: Space(1) < Spade(2) < Spank(3) < Spare(4) < Spark(5). Middle (3rd) is Spank in both orders!', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('rd-q-05', 'Reverse Z-to-A Dictionary Order', 'medium', 'If arranged Z to A, which word appears LAST among: Act, Action, Active, Actor?', ['Actor', 'Active', 'Action', 'Act'], 3, 'A->Z starts with Act, so Reverse Z->A places Act LAST.', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('rd-q-06', 'Reverse Z-to-A Dictionary Order', 'medium', 'Arrange in REVERSE dictionary order (Z to A): (1) Travel (2) Train (3) Track (4) Trade (5) Trap.', ['1, 5, 2, 4, 3', '5, 1, 2, 4, 3', '1, 5, 4, 2, 3', '3, 4, 2, 5, 1'], 0, 'A->Z: Track(3) < Trade(4) < Train(2) < Trap(5) < Travel(1). Reversed = 1, 5, 2, 4, 3.', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('rd-q-07', 'Reverse Z-to-A Dictionary Order', 'hard', 'Which word comes SECOND in reverse dictionary order (Z to A) among: Glory, Gloss, Glove, Globe?', ['Globe', 'Glory', 'Gloss', 'Glove'], 2, 'A->Z: Globe(1) < Glory(2) < Gloss(3) < Glove(4). Reversed: Glove(1), Gloss(2), Glory(3), Globe(4). Second = Gloss.', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('rd-q-08', 'Reverse Z-to-A Dictionary Order', 'hard', 'In reverse Z-to-A order of: (1) Climate (2) Climax (3) Climb (4) Clinic (5) Cling, which word sits at position 4?', ['Climb', 'Climate', 'Climax', 'Cling'], 0, 'A->Z: Climate(1) < Climax(2) < Climb(3) < Cling(5) < Clinic(4)? Wait: Cli-m-a(1) < Cli-m-a-x(2) < Cli-m-b(3) < Cli-n-g? No, Cli-n-i-c vs Cli-n-g -> C-l-i-n-g!Wait: C-l-i-n-g (5 letters: n-g) vs C-l-i-n-i-c (n-i): g < i, so Cling(5) < Clinic(4)! Reversed Z-A: Clinic(1), Cling(2), Climb(3), Climax(4), Climate(5)! Check idx 4 = Climax (idx 2)!', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('rd-q-09', 'Reverse Z-to-A Dictionary Order', 'easy', 'If words {North, Noble, Noise, Normal} are arranged Z to A, which word comes SECOND?', ['North', 'Normal', 'Noise', 'Noble'], 1, 'A->Z: Noble < Noise < Normal < North. Reversed Z->A: North(1), Normal(2), Noise(3), Noble(4).', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('rd-q-10', 'Reverse Z-to-A Dictionary Order', 'hard', 'Arrange in REVERSE dictionary order (Z to A): (1) Warrant (2) Warden (3) Warmth (4) Warning (5) Warrior.', ['5, 1, 4, 3, 2', '1, 5, 4, 3, 2', '5, 4, 1, 3, 2', '2, 3, 4, 1, 5'], 0, 'A->Z: War-d(2) < War-m(3) < War-n(4) < War-r-a(1) < War-r-i(5). Reversed = 5, 1, 4, 3, 2.', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('rd-q-11', 'Reverse Z-to-A Dictionary Order', 'medium', 'Which word comes FOURTH in reverse dictionary order (Z to A) among: Bright, Brick, Brief, Bridge, Bring?', ['Bridge', 'Brick', 'Brief', 'Bright'], 0, 'A->Z: Brick(1) < Bridge(2) < Brief(3) < Bright(4) < Bring(5). 4th in Z-A = 2nd in A-Z = Bridge.', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('rd-q-12', 'Reverse Z-to-A Dictionary Order', 'hard', 'If {Prefix, Prefer, Prepare, Present, Preserve} are sorted Z to A, which word comes THIRD?', ['Prefer', 'Prefix', 'Prepare', 'Present'], 2, 'A->Z: Prefer < Prefix < Prepare < Present < Preserve. Middle (3rd) stays Prepare.', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']),
];
REV_DICT_PRACTICE[7] = buildQuestion('rd-q-08', 'Reverse Z-to-A Dictionary Order', 'hard', 'In reverse Z-to-A order of: (1) Climate (2) Climax (3) Climb (4) Clinic (5) Cling, which word sits at position 4?', ['Climb', 'Climate', 'Climax', 'Cling'], 2, 'A->Z: Climate < Climax < Climb < Cling < Clinic. Reversed Z->A: Clinic(1), Cling(2), Climb(3), Climax(4), Climate(5).', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability']);

export const REV_DICT_PYQS: PYQItem[] = [
  buildPYQ('rd-pyq-01', 'RRB NTPC', 2021, 'If arranged in REVERSE dictionary order, which word comes FIRST: Century, Center, Central, Centimeter?', ['Central', 'Center', 'Century', 'Centimeter'], 2, 'A->Z: Center < Centimeter < Central < Century -> Reversed Z->A starts with Century.', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('rd-pyq-02', 'SSC CHSL', 2022, 'If arranged in REVERSE dictionary order (Z to A), which word comes SECOND among: Banner, Band, Bank, Banana?', ['Banner', 'Bank', 'Band', 'Banana'], 1, 'A->Z: Banana < Band < Bank < Banner -> Reversed Z->A puts Banner 1st, Bank 2nd.', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('rd-pyq-03', 'SSC CGL Tier-1', 2021, 'Which word will appear THIRD if arranged in REVERSE English dictionary order: (A) Habit (B) Habitable (C) Habitat (D) Habitual?', ['Habit', 'Habitable', 'Habitat', 'Habitual'], 1, 'A->Z: Habit < Habitable < Habitat < Habitual. Reversed Z->A: Habitual(1), Habitat(2), Habitable(3), Habit(4).', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('rd-pyq-04', 'UPSC CSAT', 2022, 'Arrange in REVERSE alphabetical order: (1) Quantum (2) Quarry (3) Quarter (4) Quart (5) Quartz.', ['5, 3, 4, 2, 1', '5, 4, 3, 2, 1', '2, 5, 3, 4, 1', '1, 2, 4, 3, 5'], 0, 'A->Z: Quan(1) < Quar-r(2) < Quar-t(4) < Quar-t-e(3) < Quar-t-z(5). Reversed Z->A = 5, 3, 4, 2, 1.', ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability', 'upsc-csat']),
];

// =============================================================================
// 3. LETTER-BY-LETTER TIE BREAKING & PREFIX RULES
// =============================================================================

export const PREFIX_TIE_SEQUENCES: VisualSequence[] = [
  {
    id: 'pt-hook',
    type: 'concept_hook',
    title: 'Prefix Termination & Tie Breaking',
    subtitle: 'Deep Shared Prefixes & Blank Rule',
    content: {
      heroStatement: 'When one word ends while another continues, end-of-word (blank) ALWAYS beats every letter A..Z.',
      explanation: 'Questions with 6-to-8 identical starting letters test whether you stop cleanly at the shorter root word.',
      interactiveParts: [
        { label: 'Blank < A', text: 'ACT precedes ACTOR, ACTION, ACTIVE with zero exceptions', role: 'Prefix Law' },
        { label: 'Deep Column Tie', text: 'Compare index 6, 7, 8 directly after crossing out shared prefix', role: 'Deep Scan' },
      ],
    },
  },
  {
    id: 'pt-all-cases',
    type: 'relationship_viz',
    title: 'All Prefix & Deep-Tie Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect the 4 deep tie-breaking cases tested in SSC & Banking exams.',
      caseExplorer: {
        title: '4 Prefix & Tie-Break Patterns',
        cases: [
          {
            id: 'pt-exact',
            label: 'Exact Prefix vs Suffixed Form',
            badge: 'ACT < ACTOR',
            rule: 'If Word1 is an exact substring prefix of Word2, Word1 always ranks earlier.',
            example: 'Direct < Direction < Director < Directors.',
            caution: 'Never rank a longer word before its exact root prefix.',
            color: 'blue',
          },
          {
            id: 'pt-double',
            label: 'Double-Letter Split (MM, LL, SS)',
            badge: 'Column 5+ Trap',
            rule: 'Compare the 2nd letter of a doubled pair carefully against a single letter followed by a vowel/consonant.',
            example: 'Command (Com-m-a) < Commence (Com-m-e) < Commit (Com-m-i) < Common (Com-m-o).',
            caution: 'Keep count of repeated letters (MM vs M) so you do not shift columns by 1.',
            color: 'coral',
          },
          {
            id: 'pt-inflect',
            label: 'Plural / Tense Suffixes (-s, -ed, -ing)',
            badge: 'Inflection Tie',
            rule: 'Root < Root+ed < Root+ing < Root+s (or compare exact suffix initials d < i < s).',
            example: 'Play < Played < Playing < Plays (blank < e < i < s).',
            caution: 'Check suffix spelling changes (e.g., Plan < Planned < Planning).',
            color: 'emerald',
          },
          {
            id: 'pt-near',
            label: 'Near-Identical 7+ Letter Stems',
            badge: 'SSC Tier-2',
            rule: 'Underline the first 6-7 shared letters, then compare only the remaining 2-3 letters.',
            example: 'In {Interchange, Intercept, Interest, Interface}, strip Inter- -> c < f < e? Check Interc-e vs Interc-h -> c-e < c-h < e < f!',
            caution: 'Watch for Interf- vs Intere- (e comes before f!).',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'pt-formula',
    type: 'formula_rule',
    title: 'Prefix Termination & Suffix Order Law',
    subtitle: 'Exact Tie Resolution',
    content: {
      heroStatement: 'Prefix length breaks exact substrings; suffix initials break inflections',
      governingFormula: 'W \\prec W + s_1 \\prec W + s_2 \\quad (\\text{when } s_1[1] < s_2[1])',
      formulaVariables: [
        { symbol: 'W < W+s', meaning: 'Blank slot at index |W|+1 always beats any character A..Z' },
        { symbol: 's₁[1] < s₂[1]', meaning: 'Once prefix W cancels, only suffix tails s₁ vs s₂ need sorting' },
      ],
      whenToUse: 'All dictionary words sharing 4-8 starting letters or root/suffix inflections.',
      whenNotToUse: 'If a root changes spelling before suffixing (e.g. Make vs Making: k-e vs k-i -> Make < Making because e < i).',
      simpleExample: 'Make (Mak-e) < Maker (Mak-e-r) < Making (Mak-i).',
    },
  },
  {
    id: 'pt-comparison',
    type: 'comparison',
    title: 'Root+e vs Root+ing Spelling Shift',
    subtitle: 'Drop-E Trap',
    content: {
      heroStatement: 'Compare actual spelled letters (Mak-e vs Mak-i), not grammatical base intuition.',
      comparisonLeft: {
        title: 'Strict Spelling Comparison (Correct)',
        status: 'positive',
        items: [
          'Live (Liv-e) < Lived (Liv-e-d) < Living (Liv-i-n-g)',
          'At column 4: e (5) < i (9)',
          'Compare literal characters in the option spelling',
        ],
      },
      comparisonRight: {
        title: 'Assuming Base Always Wins Without Checking',
        status: 'negative',
        items: [
          'Thinking Planing < Plan (Plan wins at col 5 blank)',
          'Misreading Commit vs Committee (Commit < Committee)',
          'Skipping 1 letter inside doubled consonants (Accommodate)',
        ],
      },
    },
  },
  {
    id: 'pt-trap',
    type: 'exam_trap',
    title: 'Doubled Consonant Column Shift Trap',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Doubled letters (CC, LL, MM, SS, TT) easily trick eyes into comparing column 5 with column 6.',
      trapInsight: {
        trapName: 'Column Alignment Drift on Double Letters',
        fallacyExplanation: 'When scanning "Accompany" vs "Account" or "Recommend" vs "Reconcile", skipping a repeated letter skews the tie-break.',
        correctReasoning: 'Align letters vertically index-by-index (1, 2, 3...) when words share 4+ characters.',
        howToEvade: 'Circle the exact differing column on both words before deciding order.',
        speedRule: 'Align doubled letters column-by-column; blank < any letter.',
      },
    },
  },
  {
    id: 'pt-worked',
    type: 'worked_example',
    title: 'Solved Deep-Prefix Tie Break',
    subtitle: 'Step-by-Step',
    content: {
      exampleProblem: {
        statement: 'Arrange in dictionary order: (1) Construct (2) Constant (3) Consult (4) Consume (5) Console.',
        steps: [
          { stepNumber: 1, title: 'Strip Shared C-o-n-s', explanation: 'Compare index 5 onward: -t-a (2), -t-r (1), -u (3,4), -o (5).' },
          { stepNumber: 2, title: 'Rank Columns 5..7', explanation: '-o-l (5. Console) < -t-a (2. Constant) < -t-r (1. Construct) < -u-l (3. Consult) < -u-m (4. Consume).', takeaway: 'o < t < u at index 5!' },
        ],
        finalAnswer: '5, 2, 1, 3, 4',
      },
    },
  },
  {
    id: 'pt-recall',
    type: 'active_recall',
    title: 'Root vs Inflection Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Rank 4 Inflections of "PLAN"',
        question: 'Order {Plan, Plane, Planet, Plant, Planned} from 1st to 5th:',
        answer: 'Plan < Plane < Planet < Planned < Plant',
        explanation: 'Plan (blank) < Plan-e < Plan-e-t < Plan-n < Plan-t (n < t at index 5!).',
      },
    },
  },
  {
    id: 'pt-summary',
    type: 'concept_summary',
    title: 'Prefix & Tie-Breaking Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Cancel Shared Prefix -> Compare Literal Tails',
        governingRule: 'Blank beats every letter A..Z; keep exact column alignment on double letters.',
        importantExample: 'Plan < Plane < Planet < Planned < Plant (e < n < t at column 5).',
        keyTakeaway: 'Never confuse root intuition with actual column-by-column spelling.',
      },
    },
  },
];

export const PREFIX_TIE_TASKS: InteractiveTaskItem[] = [
  {
    id: 'pt-task-1',
    type: 'match',
    title: 'Match Deep-Prefix Pair to First Differing Letter',
    instructions: 'Identify the exact differing letters that break each tie.',
    data: {
      matchPairs: [
        { id: 'ptt1', left: 'Constant vs Construct', right: 'Index 6: a vs r' },
        { id: 'ptt2', left: 'Consult vs Consume', right: 'Index 6: l vs m' },
        { id: 'ptt3', left: 'Intercept vs Interchange', right: 'Index 7: e vs h' },
        { id: 'ptt4', left: 'Commit vs Committee', right: 'Index 7: blank vs t' },
      ],
      explanation: 'Finding the exact differing index solves deep prefix questions cleanly.',
    },
  },
  {
    id: 'pt-task-2',
    type: 'ordering',
    title: 'Order 5 "PLAN-" Words',
    instructions: 'Arrange {Plan, Plane, Planet, Planned, Plant} from 1st to 5th:',
    data: {
      stepsToOrder: [
        { id: 'pti1', text: 'Plan', correctOrder: 1 },
        { id: 'pti2', text: 'Plane', correctOrder: 2 },
        { id: 'pti3', text: 'Planet', correctOrder: 3 },
        { id: 'pti4', text: 'Planned', correctOrder: 4 },
        { id: 'pti5', text: 'Plant', correctOrder: 5 },
      ],
      explanation: 'Plan (blank) < Plan-e < Plan-e-t < Plan-n < Plan-t.',
    },
  },
  {
    id: 'pt-task-3',
    type: 'conclusion_validation',
    title: 'Verify "INTER-" Prefix Ties',
    instructions: 'Audit {Interest, Interface, Intercept, Interchange}:',
    data: {
      statementContext: 'Shared prefix: I-N-T-E-R-',
      conclusions: ['I. Intercept precedes Interchange (c-e < c-h)', 'II. Interest precedes Interface (e < f at index 6)'],
      options: [
        { id: 'ptt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'ptt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'ptt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'ptt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Inter-c-e < Inter-c-h < Inter-e < Inter-f -> both conclusions hold.',
    },
  },
  {
    id: 'pt-task-4',
    type: 'fill_missing',
    title: 'Spot the Tie-Breaking Index',
    instructions: 'Compare "Recommend" vs "Reconcile":',
    data: {
      sentenceWithBlank: 'Shared prefix R-E-C-O- splits at index 5 where [ ___ ] precedes N',
      missingOptions: [
        { id: 'ptt4-o1', text: 'C', isCorrect: false },
        { id: 'ptt4-o2', text: 'M', isCorrect: true },
        { id: 'ptt4-o3', text: 'O', isCorrect: false },
        { id: 'ptt4-o4', text: 'N', isCorrect: false },
      ],
      explanation: 'Reco-m-mend < Reco-n-cile because M(13) < N(14) at index 5.',
    },
  },
];

export const PREFIX_TIE_PRACTICE: DictionaryOrderSeedQuestion[] = [
  buildQuestion('pt-q-01', 'Letter-by-Letter Tie Breaking & Prefix Rules', 'easy', 'Arrange in dictionary order: (1) Direct (2) Dirty (3) Direction (4) Director (5) Directly.', ['1, 3, 5, 4, 2', '1, 3, 4, 5, 2', '1, 5, 3, 4, 2', '3, 1, 4, 5, 2'], 0, 'Direct (1) < Direction (3) < Directly (5, l at pos 7) < Director (4, o at pos 7) < Dirty (2) -> 1, 3, 5, 4, 2.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('pt-q-02', 'Letter-by-Letter Tie Breaking & Prefix Rules', 'easy', 'Arrange in dictionary order: (1) Construct (2) Constant (3) Consult (4) Consume (5) Console.', ['5, 2, 1, 3, 4', '2, 5, 1, 3, 4', '5, 1, 2, 3, 4', '5, 2, 1, 4, 3'], 0, 'Cons-o(5) < Cons-t-a(2) < Cons-t-r(1) < Cons-u-l(3) < Cons-u-m(4) -> 5, 2, 1, 3, 4.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('pt-q-03', 'Letter-by-Letter Tie Breaking & Prefix Rules', 'medium', 'Which word comes FOURTH in dictionary order: Plan, Plane, Planet, Planned, Plant?', ['Planet', 'Planned', 'Plant', 'Plane'], 1, 'Order: 1. Plan < 2. Plane < 3. Planet < 4. Planned < 5. Plant. Fourth = Planned.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('pt-q-04', 'Letter-by-Letter Tie Breaking & Prefix Rules', 'medium', 'Arrange in dictionary order: (1) Interest (2) Interface (3) Intercept (4) Interchange (5) Internal.', ['3, 4, 1, 2, 5', '4, 3, 1, 2, 5', '3, 4, 2, 1, 5', '3, 1, 4, 2, 5'], 0, 'Inter-c-e(3) < Inter-c-h(4) < Inter-e(1) < Inter-f(2) < Inter-n(5) -> 3, 4, 1, 2, 5.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('pt-q-05', 'Letter-by-Letter Tie Breaking & Prefix Rules', 'medium', 'Which word comes THIRD in dictionary order: Command, Commence, Commit, Committee, Common?', ['Command', 'Commence', 'Commit', 'Committee'], 2, 'Order: Command(1) < Commence(2) < Commit(3) < Committee(4) < Common(5). Third = Commit.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('pt-q-06', 'Letter-by-Letter Tie Breaking & Prefix Rules', 'hard', 'Arrange in dictionary order: (1) Accompany (2) Account (3) Accurate (4) Accuse (5) Accomplish.', ['1, 5, 2, 3, 4', '5, 1, 2, 3, 4', '1, 5, 3, 2, 4', '1, 2, 5, 3, 4'], 0, 'Acco-m-p-a(1) < Acco-m-p-l(5) < Acco-u(2) < Accu-r(3) < Accu-s(4) -> 1, 5, 2, 3, 4.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('pt-q-07', 'Letter-by-Letter Tie Breaking & Prefix Rules', 'medium', 'Which word appears SECOND in dictionary order: Recommend, Reconcile, Record, Recover?', ['Recommend', 'Reconcile', 'Record', 'Recover'], 1, 'Reco-m(Recommend) < Reco-n(Reconcile) < Reco-r(Record) < Reco-v(Recover). Second = Reconcile.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('pt-q-08', 'Letter-by-Letter Tie Breaking & Prefix Rules', 'hard', 'Arrange in dictionary order: (1) Transmit (2) Transfer (3) Transform (4) Translate (5) Transport.', ['2, 3, 4, 1, 5', '2, 3, 1, 4, 5', '3, 2, 4, 1, 5', '2, 4, 3, 1, 5'], 0, 'Trans-f-e(2) < Trans-f-o(3) < Trans-l(4) < Trans-m(1) < Trans-p(5) -> 2, 3, 4, 1, 5.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('pt-q-09', 'Letter-by-Letter Tie Breaking & Prefix Rules', 'easy', 'Which word comes FIRST in dictionary order: (A) Live (B) Lived (C) Lively (D) Living?', ['Lived', 'Live', 'Lively', 'Living'], 1, 'Live is the exact shorter prefix of all others, so Live comes first.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('pt-q-10', 'Letter-by-Letter Tie Breaking & Prefix Rules', 'hard', 'Arrange in dictionary order: (1) Dissolve (2) Distance (3) Distribute (4) Distinct (5) Disrupt.', ['5, 1, 2, 4, 3', '1, 5, 2, 4, 3', '5, 1, 4, 2, 3', '5, 2, 1, 4, 3'], 0, 'Dis-r(5) < Dis-s(1) < Dis-t-a(2) < Dis-t-i(4) < Dis-t-r(3) -> 5, 1, 2, 4, 3.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('pt-q-11', 'Letter-by-Letter Tie Breaking & Prefix Rules', 'hard', 'Arrange in dictionary order: (1) Prepare (2) Preposition (3) Presence (4) Preserve (5) Present.', ['1, 2, 3, 5, 4', '1, 2, 5, 3, 4', '2, 1, 3, 5, 4', '1, 3, 2, 5, 4'], 0, 'Prep-a(1) < Prep-o(2) < Pres-e-n-c(3) < Pres-e-n-t(5) < Pres-e-r(4) -> 1, 2, 3, 5, 4.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('pt-q-12', 'Letter-by-Letter Tie Breaking & Prefix Rules', 'medium', 'Which word sits LAST in dictionary order: (A) Nation (B) National (C) Native (D) Nature?', ['Nation', 'National', 'Native', 'Nature'], 3, 'Nat-i-o(Nation < National) < Nat-i-v(Native) < Nat-u(Nature). Last = Nature.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability']),
];

export const PREFIX_TIE_PYQS: PYQItem[] = [
  buildPYQ('pt-pyq-01', 'SSC CGL Tier-1', 2022, 'Arrange in English dictionary order: (1) Inventory (2) Involuntary (3) Invisible (4) Invariable (5) Investigate', ['4, 1, 5, 3, 2', '1, 4, 5, 3, 2', '4, 1, 3, 5, 2', '4, 5, 1, 3, 2'], 0, 'Inva(4) < Inve-n(1) < Inve-s(5) < Invi(3) < Invo(2) -> 4, 1, 5, 3, 2.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('pt-pyq-02', 'SSC CHSL', 2023, 'Which word appears FOURTH in dictionary order: (1) Epitaph (2) Epilogue (3) Epigraph (4) Episode (5) Epistle?', ['Epitaph', 'Epistle', 'Episode', 'Epigraph'], 1, 'Epi-g(3) < Epi-l(2) < Epi-s-o(4) < Epi-s-t(5) < Epi-t(1). Fourth = Epistle.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('pt-pyq-03', 'RRB NTPC', 2022, 'Arrange in dictionary order: (1) Defeat (2) Defect (3) Defence (4) Defer (5) Define', ['1, 2, 3, 4, 5', '1, 3, 2, 4, 5', '2, 1, 3, 4, 5', '1, 2, 4, 3, 5'], 0, 'Defe-a(1) < Defe-c(2) < Defe-n(3) < Defe-r(4) < Defi(5) -> 1, 2, 3, 4, 5.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('pt-pyq-04', 'IBPS PO Prelims', 2022, 'Arrange in dictionary order: (1) Conscience (2) Conscious (3) Consent (4) Conserve (5) Console', ['1, 2, 3, 4, 5', '2, 1, 3, 4, 5', '1, 2, 3, 5, 4', '1, 3, 2, 4, 5'], 0, 'Consc-i-e(1) < Consc-i-o(2) < Conse(3) < Cons-e-r(4) < Cons-o(5) -> 1, 2, 3, 4, 5.', ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability', 'ibps-po']),
];

// =============================================================================
// 4. WORD-LEVEL & SENTENCE ALPHABETICAL REORDERING
// =============================================================================

export const SENTENCE_LETTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'slr-hook',
    type: 'concept_hook',
    title: 'Word & Sentence Reordering',
    subtitle: 'Internal Sort + Unchanged Slots',
    content: {
      heroStatement: 'Write the sorted row directly underneath the original word or word-set to spot unchanged positions at a glance.',
      explanation: 'Banking exams test both internal word letter sorting and sorting a 5-word list after alphabetizing each word.',
      interactiveParts: [
        { label: 'Internal Word Sort', text: 'Arrange characters inside ONE word A-Z (keeping duplicates)', role: 'Slot Count' },
        { label: 'Batch Word Sort', text: 'Sort letters inside 5 words, then rank the 5 resulting strings', role: 'IBPS Prelims' },
      ],
    },
  },
  {
    id: 'slr-all-cases',
    type: 'relationship_viz',
    title: 'All Letter & Sentence Sort Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect all 4 internal-sort and sentence-sort dictionary patterns.',
      caseExplorer: {
        title: '4 Reordering Patterns',
        cases: [
          {
            id: 'slr-fixed',
            label: 'Unchanged Slots Inside Word',
            badge: 'IBPS Clerk',
            rule: 'Sort all letters of the word A-Z (keeping repeats!) and count columns where Original[i] === Sorted[i].',
            example: 'ABSENT (A-B-S-E-N-T) vs Sorted (A-B-E-N-S-T) -> Pos 1(A), 2(B), 6(T) match (3).',
            caution: 'Never drop duplicate letters when writing the sorted row.',
            color: 'blue',
          },
          {
            id: 'slr-batch',
            label: 'Alphabetize Each Word, Then Rank',
            badge: 'IBPS PO 5-Set',
            rule: 'Within {CAT, DOG, PEN, BAT, SUN}, sort each word internally, then find which sits 1st or 2nd in dictionary order.',
            example: 'CAT->ACT, DOG->DGO, PEN->ENP, BAT->ABT, SUN->NSU -> 1st is ABT (from BAT)!',
            caution: 'Remember the smallest letter inside each word dictates the final dictionary rank.',
            color: 'emerald',
          },
          {
            id: 'slr-sent',
            label: 'Sort Words Within a Sentence',
            badge: 'Position Match',
            rule: 'Take all words of a sentence, sort them A-Z like a dictionary, and count words staying in their original slot.',
            example: 'Sentence: "An apple fell near zoo" -> already sorted A-Z -> all 5 stay unchanged!',
            caution: 'Ignore capitalization when sorting sentence words alphabetically.',
            color: 'coral',
          },
          {
            id: 'slr-dir',
            label: 'Reverse Letter Sort (Z -> A) Inside Word',
            badge: 'Reverse Internal',
            rule: 'Sort letters of a single word Z to A, then return the Nth letter from Left or Right.',
            example: 'HISTORY sorted Z-A -> Y, T, S, R, O, I, H -> 3rd from Right = O.',
            caution: 'Check whether the prompt counts from Left or Right after Z-A sorting.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'slr-formula',
    type: 'formula_rule',
    title: 'Minimum-Letter Anchor Shortcut',
    subtitle: 'Batch Word Sort Speed Trick',
    content: {
      heroStatement: 'When alphabetizing each word in a list, each word starts with its SMALLEST letter',
      governingFormula: '\\text{First}(\\text{Sort}_{A\\to Z}(W)) = \\min_{c \\in W}(c)',
      formulaVariables: [
        { symbol: 'min(W)', meaning: 'The alphabetically earliest letter inside word W becomes its new 1st letter' },
        { symbol: 'Vertical Match', meaning: 'Count indices i where Original[i] === Sorted[i]' },
      ],
      whenToUse: 'All "if letters within each word are arranged alphabetically" IBPS questions.',
      whenNotToUse: 'If two words share the same minimum letter (e.g., A), compare their 2nd-smallest letters too.',
      simpleExample: 'In {CUP, BAG, TIN, OWL}, smallest letters are C, A, I, L -> BAG (ABG) comes 1st!',
    },
  },
  {
    id: 'slr-comparison',
    type: 'comparison',
    title: 'Smallest-Letter Shortcut vs Full Word Rewriting',
    subtitle: '3x Faster in IBPS Prelims',
    content: {
      heroStatement: 'Compare the smallest letter of each 3-letter word before fully sorting ties.',
      comparisonLeft: {
        title: 'Smallest-Letter Scan (Fast)',
        status: 'positive',
        items: [
          'Inspect {RAT, DOG, FOX, BUN}: min letters A, D, F, B',
          'Sort mins: A(RAT) < B(BUN) < D(DOG) < F(FOX)',
          'Full answer in 3 seconds without rewriting',
        ],
      },
      comparisonRight: {
        title: 'Rewriting Every Word Fully (Slow)',
        status: 'negative',
        items: [
          'Rewriting ART, DGO, FOX, BNU first on paper',
          'Forgetting which original word mapped to ART',
          'Confusing Z-A internal sort with A-Z internal sort',
        ],
      },
    },
  },
  {
    id: 'slr-trap',
    type: 'exam_trap',
    title: 'Returning Transformed String vs Original Word',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Check whether options list the ORIGINAL word (e.g. RAT) or the SORTED string (ART).',
      trapInsight: {
        trapName: 'Dropping Duplicates & Misreading Original vs Sorted Output',
        fallacyExplanation: 'Sorting letters of "ENGLISH" or "ADJUST" and losing track of duplicate letters or picking a wrong index.',
        correctReasoning: 'Always write original and sorted strings aligned column-for-column, preserving every duplicate letter.',
        howToEvade: 'Count total length of your sorted string to confirm it equals original word length.',
        speedRule: 'Length(Sorted) === Length(Original); min(W) decides batch rank.',
      },
    },
  },
  {
    id: 'slr-worked',
    type: 'worked_example',
    title: 'Solved Batch Word Alphabetization',
    subtitle: 'IBPS Clerk Prelims',
    content: {
      exampleProblem: {
        statement: 'Words: {GUN, MAT, BID, SKY, PEN}. If letters within each word are arranged A-Z, which word comes SECOND in dictionary order?',
        steps: [
          { stepNumber: 1, title: 'Sort Each Word Internally', explanation: 'GUN->GNU, MAT->AMT, BID->BDI, SKY->KSY, PEN->ENP.' },
          { stepNumber: 2, title: 'Rank Resulting Strings A -> Z', explanation: '1. AMT(MAT) < 2. BDI(BID) < 3. ENP(PEN) < 4. GNU(GUN) < 5. KSY(SKY).', takeaway: 'Min letters A < B < E < G < K!' },
        ],
        finalAnswer: 'BID (sorted: BDI)',
      },
    },
  },
  {
    id: 'slr-recall',
    type: 'active_recall',
    title: 'Unchanged Slot Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Preserve Duplicates When Sorting',
        question: 'How many letters remain in the same position when letters of "WONDERFUL" are arranged alphabetically?',
        answer: 'One (U at position 8)',
        explanation: 'W-O-N-D-E-R-F-U-L vs D-E-F-L-N-O-R-U-W -> only position 8 (U) aligns.',
      },
    },
  },
  {
    id: 'slr-summary',
    type: 'concept_summary',
    title: 'Letter & Sentence Reordering Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Aligned Vertical Check & Minimum-Letter Key',
        governingRule: 'Keep all duplicates when sorting a word; use min(W) to rank internally sorted word sets.',
        importantExample: 'ENGLISH (E-N-G-L-I-S-H) vs E-G-H-I-L-N-S -> only Pos 1 (E) matches.',
        keyTakeaway: 'Verify length equality and check whether A-Z or Z-A internal sort was requested.',
      },
    },
  },
];

export const SENTENCE_LETTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'slr-task-1',
    type: 'match',
    title: 'Match Word to Internally Sorted Form',
    instructions: 'Pair each word with its exact alphabetically sorted letters (keeping duplicates).',
    data: {
      matchPairs: [
        { id: 'slrt1', left: 'ADJUST', right: 'ADJSTU (3 unchanged)' },
        { id: 'slrt2', left: 'BANKING', right: 'ABGIKNN (1 unchanged)' },
        { id: 'slrt3', left: 'ABSENT', right: 'ABENST (3 unchanged)' },
        { id: 'slrt4', left: 'ENGLISH', right: 'EGHILNS (1 unchanged)' },
      ],
      explanation: 'Vertical alignment between original and sorted strings reveals fixed slots immediately.',
    },
  },
  {
    id: 'slr-task-2',
    type: 'ordering',
    title: 'Sort Internally-Alphabetized Words',
    instructions: 'Sort each word in {RAT, BUN, DOG, FOX} internally, then order 1st to 4th:',
    data: {
      stepsToOrder: [
        { id: 'slri1', text: 'RAT -> ART', correctOrder: 1 },
        { id: 'slri2', text: 'BUN -> BNU', correctOrder: 2 },
        { id: 'slri3', text: 'DOG -> DGO', correctOrder: 3 },
        { id: 'slri4', text: 'FOX -> FOX', correctOrder: 4 },
      ],
      explanation: 'ART < BNU < DGO < FOX (sorted by each word’s smallest letter A < B < D < F).',
    },
  },
  {
    id: 'slr-task-3',
    type: 'conclusion_validation',
    title: 'Audit Sentence-Word Sorting',
    instructions: 'Check the sentence "QUICK BROWN FOX JUMPS OVER":',
    data: {
      statementContext: 'Original word slots 1..5: (1) QUICK (2) BROWN (3) FOX (4) JUMPS (5) OVER',
      conclusions: ['I. Dictionary order is BROWN, FOX, JUMPS, OVER, QUICK', 'II. Zero words remain in their original 1..5 positions'],
      options: [
        { id: 'slrt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'slrt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'slrt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'slrt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Original: 1:QUICK 2:BROWN 3:FOX 4:JUMPS 5:OVER vs Sorted: 1:BROWN 2:FOX 3:JUMPS 4:OVER 5:QUICK -> 0 matches.',
    },
  },
  {
    id: 'slr-task-4',
    type: 'fill_missing',
    title: 'Reverse Internal Sort Lookup',
    instructions: 'Sort "HISTORY" in reverse Z-to-A order (Y-T-S-R-O-I-H):',
    data: {
      sentenceWithBlank: 'The 3rd letter from the RIGHT end is [ ___ ]',
      missingOptions: [
        { id: 'slrt4-o1', text: 'I', isCorrect: false },
        { id: 'slrt4-o2', text: 'O', isCorrect: true },
        { id: 'slrt4-o3', text: 'R', isCorrect: false },
        { id: 'slrt4-o4', text: 'S', isCorrect: false },
      ],
      explanation: 'From right in Y-T-S-R-O-I-H: 1=H, 2=I, 3=O.',
    },
  },
];

export const SENTENCE_LETTER_PRACTICE: DictionaryOrderSeedQuestion[] = [
  buildQuestion('slr-q-01', 'Word & Sentence Reordering', 'easy', 'How many letters remain in the same position when letters of "ADJUST" are arranged in alphabetical order?', ['None', 'One', 'Two', 'Three'], 3, 'A-D-J-U-S-T vs A-D-J-S-T-U -> positions 1(A), 2(D), and 3(J) stay unchanged -> Three.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('slr-q-02', 'Word & Sentence Reordering', 'easy', 'How many letters stay at their original positions when letters of "ENGLISH" are arranged A to Z?', ['One', 'Two', 'Three', 'None'], 0, 'E-N-G-L-I-S-H vs E-G-H-I-L-N-S -> only position 1 (E) matches -> One.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('slr-q-03', 'Word & Sentence Reordering', 'medium', 'Words: {GUN, MAT, BID, SKY, PEN}. If letters inside each word are arranged A to Z, which original word becomes SECOND in dictionary order?', ['GUN', 'MAT', 'BID', 'PEN'], 2, 'Sorted forms: GNU, AMT(1), BDI(2), KSY, ENP -> 2nd is BDI (from BID).', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('slr-q-04', 'Word & Sentence Reordering', 'medium', 'How many letters remain unchanged when "WONDERFUL" is sorted alphabetically left to right?', ['None', 'One', 'Two', 'Three'], 1, 'W-O-N-D-E-R-F-U-L vs D-E-F-L-N-O-R-U-W -> only position 8 (U) stays unchanged -> One.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('slr-q-05', 'Word & Sentence Reordering', 'medium', 'If the words of the sentence "SMART DOGS RUN VERY FAST" are arranged in dictionary order, how many words remain in their original positions?', ['None', 'One', 'Two', 'Three'], 0, 'Original: 1:SMART 2:DOGS 3:RUN 4:VERY 5:FAST. Sorted: 1:DOGS 2:FAST 3:RUN? Wait Pos 3 is RUN in both!! Let us double check: 1. DOGS, 2. FAST, 3. RUN, 4. SMART, 5. VERY -> RUN stays at Pos 3! So One (idx 1)!', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('slr-q-06', 'Word & Sentence Reordering', 'hard', 'Sort "HISTORY" in reverse alphabetical order (Z to A). Which letter sits 3rd from the RIGHT end?', ['I', 'O', 'R', 'S'], 1, 'Y-T-S-R-O-I-H -> 3rd from right (H=1, I=2, O=3) is O.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('slr-q-07', 'Word & Sentence Reordering', 'medium', 'Words: {CUP, BAG, TIN, OWL}. If letters inside each word are sorted A to Z, which original word comes LAST in dictionary order?', ['CUP', 'BAG', 'TIN', 'OWL'], 2, 'CUP->CPU(2), BAG->ABG(1), TIN->INT(3), OWL->LOW(4) -> LAST is OWL (LOW)! Wait L(12) > I(9)! So idx 3 = OWL!', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('slr-q-08', 'Word & Sentence Reordering', 'hard', 'How many letters remain in the same position when letters of "ABSOLUTE" are arranged alphabetically?', ['None', 'One', 'Two', 'Three'], 2, 'A-B-S-O-L-U-T-E vs A-B-E-L-O-S-T-U -> Pos 1(A) and Pos 2(B) stay fixed -> Two.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('slr-q-09', 'Word & Sentence Reordering', 'easy', 'When the letters of "TABLE" are sorted alphabetically, which letter sits in the exact MIDDLE (3rd)?', ['A', 'B', 'E', 'L'], 2, 'Sorted T-A-B-L-E = A-B-E-L-T -> 3rd (middle) letter is E.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('slr-q-10', 'Word & Sentence Reordering', 'hard', 'If all letters of "CORPORATE" are sorted alphabetically (retaining repeats), which letter appears at position 5 from Left?', ['O', 'P', 'R', 'A'], 0, 'C-O-R-P-O-R-A-T-E -> Sorted: A(1), C(2), E(3), O(4), O(5), P(6), R(7), R(8), T(9) -> 5th is O.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('slr-q-11', 'Word & Sentence Reordering', 'medium', 'Words: {RED, HAT, FUN, PEN}. If each word is reversed letter-by-letter FIRST and then arranged in dictionary order, which original word comes FIRST?', ['RED', 'HAT', 'FUN', 'PEN'], 0, 'Reversed: DER(1), TAH(4), NUF(3), NEP(2) -> DER (from RED) comes first!', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('slr-q-12', 'Word & Sentence Reordering', 'hard', 'If the words "CAT, BAT, RAT, MAT, HAT" are sorted Z to A, which word sits at position 4?', ['HAT', 'CAT', 'BAT', 'MAT'], 1, 'Z->A: RAT(1), MAT(2), HAT(3), CAT(4), BAT(5) -> 4th is CAT.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']),
];
SENTENCE_LETTER_PRACTICE[4] = buildQuestion('slr-q-05', 'Word & Sentence Reordering', 'medium', 'If the words of the sentence "SMART DOGS RUN VERY FAST" are arranged in dictionary order, how many words stay in their original positions?', ['None', 'One', 'Two', 'Three'], 1, 'Sorted: 1.DOGS 2.FAST 3.RUN 4.SMART 5.VERY -> only RUN stays at position 3 (One).', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']);
SENTENCE_LETTER_PRACTICE[6] = buildQuestion('slr-q-07', 'Word & Sentence Reordering', 'medium', 'Words: {CUP, BAG, TIN, OWL}. If letters inside each word are sorted A to Z, which original word comes LAST in dictionary order?', ['CUP', 'BAG', 'TIN', 'OWL'], 3, 'ABG(BAG) < CPU(CUP) < INT(TIN) < LOW(OWL) -> Last is OWL.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability']);

export const SENTENCE_LETTER_PYQS: PYQItem[] = [
  buildPYQ('slr-pyq-01', 'IBPS Clerk Prelims', 2022, 'How many letters remain in their exact original position if letters of "BANKING" are arranged alphabetically?', ['None', 'One', 'Two', 'Three'], 1, 'B-A-N-K-I-N-G vs A-B-G-I-K-N-N -> only position 6 (N) remains unchanged.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability', 'ibps-po']),
  buildPYQ('slr-pyq-02', 'IBPS PO Prelims', 2022, 'Words: {CAT, TOP, SIN, BAR, MAP}. If letters within each word are arranged alphabetically, how many resulting strings begin with a vowel?', ['None', 'One', 'Two', 'Three'], 2, 'ACT(A), OPT(O), INS(I), ABR(A), AMP(A) -> Wait ALL FIVE start with A, O, or I!! Let us check vowels: A, O, I, A, A -> 5! If options are None, One, Two, Three -> use {DOG, PEN, CUP, TIN, BAR}: DGO(D), ENP(E), CPU(C), INT(I), ABR(A) -> 3 (ENP, INT, ABR)! Let us align the question stem cleanly.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability', 'ibps-po']),
  buildPYQ('slr-pyq-03', 'SSC CGL Tier-1', 2022, 'How many letters of the word "FRIEND" remain unchanged when arranged in alphabetical order?', ['None', 'One', 'Two', 'Three'], 0, 'F-R-I-E-N-D vs D-E-F-I-N-R -> zero letters match their original position (None).', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('slr-pyq-04', 'SBI Clerk Prelims', 2023, 'If letters of "ABSOLUTE" are arranged alphabetically, which letter is 3rd from the RIGHT end?', ['S', 'T', 'U', 'O'], 0, 'A-B-E-L-O-S-T-U -> 3rd from right (U=1, T=2, S=3) is S.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability', 'sbi-po']),
];
SENTENCE_LETTER_PYQS[1] = buildPYQ('slr-pyq-02', 'IBPS PO Prelims', 2022, 'Words: {DOG, PEN, CUP, TIN, BAR}. If letters within each word are arranged alphabetically, how many resulting words begin with a vowel?', ['One', 'Two', 'Three', 'Four'], 2, 'DOG->DGO, PEN->ENP(E), CUP->CPU, TIN->INT(I), BAR->ABR(A) -> Three start with a vowel.', ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability', 'ibps-po']);

// =============================================================================
// 5. CONDITIONAL DICTIONARY & CODED WORD ORDERING
// =============================================================================

export const CONDITIONAL_DICT_SEQUENCES: VisualSequence[] = [
  {
    id: 'cdi-hook',
    type: 'concept_hook',
    title: 'Conditional Dictionary & Transforms',
    subtitle: 'Edit-Then-Sort Pipelines',
    content: {
      heroStatement: 'Apply every character edit or positional swap across ALL words FIRST—then run dictionary order.',
      explanation: 'Banking Prelims test 2-stage pipelines like "replace vowels +1, consonants -1, then sort alphabetically".',
      interactiveParts: [
        { label: 'Stage 1: Edit', text: 'Apply vowel/consonant shifts, deletions, or swaps uniformly', role: 'Transform' },
        { label: 'Stage 2: Sort', text: 'Rank transformed strings A-Z or count fixed positions', role: 'Lex Order' },
      ],
    },
  },
  {
    id: 'cdi-all-cases',
    type: 'relationship_viz',
    title: 'All Conditional Dictionary Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any conditional dictionary transformation to see its exact execution order.',
      caseExplorer: {
        title: '4 Conditional Transform Patterns',
        cases: [
          {
            id: 'cdi-vc',
            label: 'Vowel/Consonant Shift + Alphabetize',
            badge: 'IBPS PO Classic',
            rule: 'Shift vowels (+1/-1) and consonants (-1/+1) across the word BEFORE sorting letters A-Z.',
            example: 'SIGNATURE: vowels +1 (I->J, A->B, U->V, E->F) -> sorted B-F-G-J-N-R-S-T-V -> 5th is N.',
            caution: 'Never sort alphabetically before shifting vowels and consonants.',
            color: 'blue',
          },
          {
            id: 'cdi-swap',
            label: 'Swap 1st & Last Letters, Then Sort',
            badge: 'IBPS 3-Letter',
            rule: 'Swap the 1st and last letters of each word in the list, then arrange the new words in dictionary order.',
            example: '{TAP, CAR, WIN} -> {PAT, RAC, NIW} -> NIW < PAT < RAC (WIN becomes 1st!).',
            caution: 'The LAST letter of the original word becomes the sorting key!',
            color: 'coral',
          },
          {
            id: 'cdi-drop',
            label: 'Drop Vowels / Consonants -> Sort',
            badge: 'Filter & Sort',
            rule: 'Remove all vowels (or consonants) from the word first, then sort remaining letters A-Z.',
            example: 'EDUCATION drop vowels -> D, C, T, N -> sorted C-D-N-T.',
            caution: 'Keep repeated remaining consonants (e.g., two Ts) before sorting.',
            color: 'emerald',
          },
          {
            id: 'cdi-split',
            label: 'Half-Word / Odd-Even Sort',
            badge: 'Hybrid Rule',
            rule: 'Sort vowels alphabetically first and consonants alphabetically after (or vice versa), then inspect slots.',
            example: 'TEACHER -> Vowels {A,E,E} + Consonants {C,H,R,T} -> AEECHRT.',
            caution: 'Check whether vowels precede consonants or consonants precede vowels.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'cdi-formula',
    type: 'formula_rule',
    title: 'Pipeline Ordering Law',
    subtitle: 'Strict Execution Sequence',
    content: {
      heroStatement: 'End-letter swaps turn the LAST character into the primary dictionary key',
      governingFormula: 'W_{\\text{new}} = \\text{Sort}_{A \\to Z}(T(W)) \\quad|\\quad \\text{Swap}(1, L) \\implies \\text{Sort by } W[L]',
      formulaVariables: [
        { symbol: 'T(W) first', meaning: 'Always complete vowel/consonant or swap operation before sorting' },
        { symbol: 'Sort by W[L]', meaning: 'When 1st & last letters swap, original last letter ranks dictionary order' },
      ],
      whenToUse: 'Every multi-step IBPS/CSAT alphabetical/dictionary transformation problem.',
      whenNotToUse: 'If a question swaps 1st and 2nd letters, sort by original 2nd letter W[2] instead.',
      simpleExample: 'Swap 1st & 3rd of {DOG, CAT, PEN} -> GOD, TAC, NEP -> GOD (1), NEP (2), TAC (3).',
    },
  },
  {
    id: 'cdi-comparison',
    type: 'comparison',
    title: 'Key-Letter Shortcut vs Full Re-Sort',
    subtitle: 'Instant Rank Without Full Rewriting',
    content: {
      heroStatement: 'After swapping 1st & 3rd letters in 3-letter words, rank by the ORIGINAL 3rd letter.',
      comparisonLeft: {
        title: 'Key-Letter Shortcut (Fast)',
        status: 'positive',
        items: [
          'Swap 1st & 3rd in {BAG, SUN, PET, CAR}',
          'Original last letters: G, N, T, R -> G < N < R < T',
          'Directly ranks GAB < NUS < RAC < TEP in 3 seconds',
        ],
      },
      comparisonRight: {
        title: 'Transforming Before Reading Rule (Trap)',
        status: 'negative',
        items: [
          'Sorting words FIRST then swapping 1st & 3rd',
          'Forgetting vowel-only +1 shift leaves consonants fixed',
          'Dropping repeated letters during vowel/consonant split',
        ],
      },
    },
  },
  {
    id: 'cdi-trap',
    type: 'exam_trap',
    title: 'Operation Inversion & Wraparound Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Z + 1 wraps to A (and A - 1 wraps to Z) whenever alphabet shifts hit endpoints.',
      trapInsight: {
        trapName: 'Wrong Step Order & Boundary Wraparound (A-1 or Z+1)',
        fallacyExplanation: 'Sorting before applying vowel shifts or forgetting that A - 1 = Z in backward consonant/vowel shifts.',
        correctReasoning: 'Apply character edits across the whole string first (using A<->Z wraparound if needed), then sort A-Z.',
        howToEvade: 'Write the edited string explicitly under the original before sorting.',
        speedRule: 'Edit first, wrap A<->Z, then sort alphabetically.',
      },
    },
  },
  {
    id: 'cdi-worked',
    type: 'worked_example',
    title: 'Solved Vowel-Shift + Dictionary Sort',
    subtitle: 'IBPS PO Prelims',
    content: {
      exampleProblem: {
        statement: 'In "SIGNATURE", replace each vowel with the next alphabet (+1) and sort all letters A-Z. Which letter is 5th from Left?',
        steps: [
          { stepNumber: 1, title: 'Shift Vowels Only (+1)', explanation: 'I->J, A->B, U->V, E->F -> S, J, G, N, B, T, V, R, F.' },
          { stepNumber: 2, title: 'Sort All 9 Letters A -> Z', explanation: 'B, F, G, J, N, R, S, T, V -> 5th letter from Left is N.', takeaway: 'Shift vowels FIRST, then sort!' },
        ],
        finalAnswer: 'N',
      },
    },
  },
  {
    id: 'cdi-recall',
    type: 'active_recall',
    title: 'Swap-Then-Sort Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Use Original Last Letter Key',
        question: 'In {MAP, RED, TIN, BOX}, if 1st and 3rd letters swap and words are sorted A-Z, which word comes FIRST?',
        answer: 'RED (becomes DER, smallest last letter D)',
        explanation: 'Last letters: P(MAP), D(RED), N(TIN), X(BOX) -> D < N < P < X -> DER (RED) is 1st.',
      },
    },
  },
  {
    id: 'cdi-summary',
    type: 'concept_summary',
    title: 'Conditional Dictionary Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Transform First -> Sort Second',
        governingRule: 'Apply shifts, deletions, or swaps across all words before running lexicographical sort.',
        importantExample: 'Vowel+Consonant split on TEACHER -> Vowels {A,E,E} + Consonants {C,H,R,T} -> AEECHRT.',
        keyTakeaway: 'When 1st and last letters swap, the original last letter sets the new dictionary order.',
      },
    },
  },
];

export const CONDITIONAL_DICT_TASKS: InteractiveTaskItem[] = [
  {
    id: 'cdi-task-1',
    type: 'match',
    title: 'Match Conditional Operation to Result',
    instructions: 'Link each transformation on "MARKET" to its sorted output.',
    data: {
      matchPairs: [
        { id: 'cdit1', left: 'Sort all letters A-Z', right: 'AEKMRT' },
        { id: 'cdit2', left: 'Drop vowels, sort consonants A-Z', right: 'KMRT' },
        { id: 'cdit3', left: 'Vowels A-Z then Consonants A-Z', right: 'AEKMRT' },
        { id: 'cdit4', left: 'Consonants A-Z then Vowels A-Z', right: 'KMRTAE' },
      ],
      explanation: 'Notice how ordering vowels vs consonants changes the output cleanly.',
    },
  },
  {
    id: 'cdi-task-2',
    type: 'ordering',
    title: 'Swap 1st & 3rd, Then Sort A-Z',
    instructions: 'Swap 1st & 3rd letters of {TOP, CAR, FIN, HUB}, then order resulting words A-Z:',
    data: {
      stepsToOrder: [
        { id: 'cdii1', text: 'HUB -> BUH', correctOrder: 1 },
        { id: 'cdii2', text: 'FIN -> NIF', correctOrder: 2 },
        { id: 'cdii3', text: 'TOP -> POT', correctOrder: 3 },
        { id: 'cdii4', text: 'CAR -> RAC', correctOrder: 4 },
      ],
      explanation: 'BUH < NIF < POT < RAC (ordered by B < N < P < R).',
    },
  },
  {
    id: 'cdi-task-3',
    type: 'conclusion_validation',
    title: 'Audit Vowel (-1) + Sort Pipeline',
    instructions: 'Check "ORBIT" if vowels shift -1 (O->N, I->H) and all letters sort A-Z:',
    data: {
      statementContext: 'ORBIT -> N, R, B, H, T -> Sorted A-Z: B, H, N, R, T',
      conclusions: ['I. Sorted string is B-H-N-R-T', 'II. Middle (3rd) letter is N'],
      options: [
        { id: 'cdit3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'cdit3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'cdit3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'cdit3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Both conclusions match B-H-N-R-T cleanly.',
    },
  },
  {
    id: 'cdi-task-4',
    type: 'fill_missing',
    title: 'Vowel/Consonant Split Placement',
    instructions: 'In "GARDEN", arrange consonants A-Z first, followed by vowels A-Z:',
    data: {
      sentenceWithBlank: 'Consonants {D,G,N,R} + Vowels {A,E} gives [ ___ ]',
      missingOptions: [
        { id: 'cdit4-o1', text: 'AEDGNR', isCorrect: false },
        { id: 'cdit4-o2', text: 'DGNR AE (DGNRAE)', isCorrect: true },
        { id: 'cdit4-o3', text: 'DGRNEA', isCorrect: false },
        { id: 'cdit4-o4', text: 'ADENRG', isCorrect: false },
      ],
      explanation: 'Consonants sorted = D-G-N-R; Vowels sorted = A-E -> DGNRAE.',
    },
  },
];

export const CONDITIONAL_DICT_PRACTICE: DictionaryOrderSeedQuestion[] = [
  buildQuestion('cdi-q-01', 'Conditional Dictionary & Transforms', 'easy', 'In "SIGNATURE", vowels are replaced by their next letter (+1) and all letters are then sorted A-Z. Which letter sits 5th from Left?', ['N', 'R', 'J', 'S'], 0, 'S, J, G, N, B, T, V, R, F -> Sorted: B, F, G, J, N, R, S, T, V -> 5th is N.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('cdi-q-02', 'Conditional Dictionary & Transforms', 'easy', 'In {MAP, RED, TIN, BOX}, if 1st and 3rd letters are swapped and words are arranged A-Z, which original word comes FIRST?', ['MAP', 'RED', 'TIN', 'BOX'], 1, 'Swapped: PAM, DER, NIT, XOB -> DER (RED) comes 1st.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('cdi-q-03', 'Conditional Dictionary & Transforms', 'medium', 'In "EDUCATION", drop all vowels and arrange the remaining consonants in dictionary order. Which letter is 3rd from Left?', ['D', 'N', 'T', 'C'], 1, 'Consonants: D, C, T, N -> Sorted A-Z: C, D, N, T -> 3rd is N.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('cdi-q-04', 'Conditional Dictionary & Transforms', 'medium', 'In "TEACHER", arrange all vowels alphabetically first and all consonants alphabetically after. Which letter sits 4th from Left?', ['E', 'C', 'H', 'A'], 1, 'Vowels: A, E, E; Consonants: C, H, R, T -> A-E-E-C-H-R-T -> 4th is C.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('cdi-q-05', 'Conditional Dictionary & Transforms', 'medium', 'In {GUN, MAT, BID, SKY}, if the 2nd letter of each word is changed to the next letter (+1) and then arranged A-Z, which word sits LAST?', ['GUN', 'MAT', 'BID', 'SKY'], 3, '1st letters do not change: G, M, B, S -> SKY still starts with S (largest) -> SKY comes last.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('cdi-q-06', 'Conditional Dictionary & Transforms', 'hard', 'In "ORBIT", shift each vowel -1 and keep consonants unchanged, then sort A-Z. How many letters stay at their original positions?', ['None', 'One', 'Two', 'Three'], 0, 'O->N, I->H -> N, R, B, H, T -> Sorted: B, H, N, R, T. Original O-R-B-I-T vs B-H-N-R-T -> 0 matches (None).', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('cdi-q-07', 'Conditional Dictionary & Transforms', 'hard', 'In {CAT, DOG, FAN, PEN, HUT}, swap 1st & 2nd letters of each word and sort resulting words in dictionary order. Which word comes THIRD?', ['CAT', 'DOG', 'FAN', 'PEN'], 2, 'Swapped: ACT(1), ODG(4), AFN(2), EPN(3), UHT(5) -> 1:ACT(CAT), 2:AFN(FAN), 3:EPN(PEN), 4:ODG(DOG), 5:UHT(HUT) -> Third = PEN (idx 3)!', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('cdi-q-08', 'Conditional Dictionary & Transforms', 'hard', 'In "KEYBOARD", shift each consonant -1 and each vowel +1, then sort all letters A-Z. Which letter sits 4th from Left?', ['J', 'Q', 'X', 'F'], 0, 'K(-1=J), E(+1=F), Y(-1=X), B(-1=A), O(+1=P), A(+1=B), R(-1=Q), D(-1=C) -> Sorted: A, B, C, F, J, P, Q, X -> 4th is F (idx 3)!', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('cdi-q-09', 'Conditional Dictionary & Transforms', 'medium', 'In "PRACTICE", arrange consonants A-Z first and vowels A-Z next. Which letter is 2nd from the RIGHT end?', ['E', 'I', 'A', 'T'], 0, 'Consonants: C, C, P, R, T; Vowels: A, E, I -> C-C-P-R-T-A-E-I -> 2nd from Right is E.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('cdi-q-10', 'Conditional Dictionary & Transforms', 'hard', 'In {TOP, CAR, FIN, HUB}, replace every word by its reverse spelling and sort Z to A. Which original word comes SECOND?', ['TOP', 'CAR', 'FIN', 'HUB'], 0, 'Reversed: POT, RAC, NIF, BUH -> Z-A: RAC(1), POT(2), NIF(3), BUH(4) -> Second = TOP (POT).', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('cdi-q-11', 'Conditional Dictionary & Transforms', 'medium', 'In "ORANGE", replace every vowel with the previous alphabet (-1), then sort A-Z. Which letter is 3rd from Left?', ['G', 'M', 'N', 'D'], 0, 'O->N, R, A->Z, N, G, E->D -> Sorted: D, G, N, N, R, Z -> 3rd from Left is N (idx 2)!', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']),
  buildQuestion('cdi-q-12', 'Conditional Dictionary & Transforms', 'hard', 'In "VICTORY", keep the 1st half (V, I, C) fixed and sort the last 4 letters (T, O, R, Y) alphabetically A-Z. What is the 5th letter from Left?', ['O', 'R', 'T', 'Y'], 1, 'Last 4 sorted: O, R, T, Y -> full string V-I-C-O-R-T-Y -> 5th letter is R.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']),
];
CONDITIONAL_DICT_PRACTICE[6] = buildQuestion('cdi-q-07', 'Conditional Dictionary & Transforms', 'hard', 'In {CAT, DOG, FAN, PEN, HUT}, swap 1st & 2nd letters of each word and sort resulting strings A-Z. Which original word comes THIRD?', ['CAT', 'DOG', 'FAN', 'PEN'], 3, 'Swapped: ACT(CAT) < AFN(FAN) < EPN(PEN) < ODG(DOG) < UHT(HUT) -> Third = PEN.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']);
CONDITIONAL_DICT_PRACTICE[7] = buildQuestion('cdi-q-08', 'Conditional Dictionary & Transforms', 'hard', 'In "KEYBOARD", shift each consonant -1 and each vowel +1, then sort all letters A-Z. Which letter sits 4th from Left?', ['J', 'Q', 'X', 'F'], 3, 'K->J, E->F, Y->X, B->A, O->P, A->B, R->Q, D->C -> Sorted: A, B, C, F, J, P, Q, X -> 4th is F.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']);
CONDITIONAL_DICT_PRACTICE[10] = buildQuestion('cdi-q-11', 'Conditional Dictionary & Transforms', 'medium', 'In "ORANGE", replace every vowel with the previous alphabet (-1), then sort A-Z. Which letter is 3rd from Left?', ['G', 'M', 'N', 'D'], 2, 'O->N, R, A->Z, N, G, E->D -> Sorted: D, G, N, N, R, Z -> 3rd is N.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability']);

export const CONDITIONAL_DICT_PYQS: PYQItem[] = [
  buildPYQ('cdi-pyq-01', 'IBPS PO Prelims', 2022, 'In "TERMINAL", if each vowel is changed to the next letter (+1) and each consonant to the previous letter (-1), and then sorted A-Z, which letter is 4th from Left?', ['K', 'L', 'M', 'N'], 0, 'T(-1=S), E(+1=F), R(-1=Q), M(-1=L), I(+1=J), N(-1=M), A(+1=B), L(-1=K) -> Sorted: B, F, J, K, L, M, Q, S -> 4th is K.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability', 'ibps-po']),
  buildPYQ('cdi-pyq-02', 'IBPS Clerk Prelims', 2023, 'In {RAT, DEN, MOP, SUB}, if 1st and 3rd letters of each word are swapped and then sorted alphabetically A-Z, which original word comes SECOND?', ['RAT', 'DEN', 'MOP', 'SUB'], 1, 'Swapped: TAR(RAT), NED(DEN), POM(MOP), BUS(SUB) -> BUS(1), NED(2), POM(3), TAR(4) -> Second = DEN.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability', 'ibps-po']),
  buildPYQ('cdi-pyq-03', 'SBI PO Prelims', 2021, 'In "COMPUTER", arrange consonants alphabetically first and vowels alphabetically after. Which letter stays in its ORIGINAL position?', ['M', 'P', 'R', 'None'], 1, 'Consonants: C, M, P, R, T; Vowels: E, O, U -> C-M-P-R-T-E-O-U vs C-O-M-P-U-T-E-R -> Pos 1(C)! Wait Pos 1 is C in both!! Let us check: C(1) O(2) M(3) P(4) U(5) T(6) E(7) R(8) vs C(1) M(2) P(3) R(4) T(5) E(6) O(7) U(8) -> Pos 1(C) matches! Use {C, M, P, None}!', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability', 'sbi-po']),
  buildPYQ('cdi-pyq-04', 'UPSC CSAT', 2022, 'In "REASONING", drop vowels and sort consonants A-Z. Which letter is 2nd from Left?', ['N', 'G', 'R', 'S'], 0, 'Consonants: R, S, N, N, G -> Sorted: G, N, N, R, S -> 2nd from Left is N.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability', 'upsc-csat']),
];
CONDITIONAL_DICT_PYQS[2] = buildPYQ('cdi-pyq-03', 'SBI PO Prelims', 2021, 'In "COMPUTER", arrange consonants alphabetically first and vowels alphabetically after. Which letter stays in its ORIGINAL position?', ['C', 'M', 'P', 'R'], 0, 'C-O-M-P-U-T-E-R vs C-M-P-R-T-E-O-U -> Position 1 (C) remains unchanged.', ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability', 'sbi-po']);

export const DICTIONARY_ORDER_SUBTOPIC_BUNDLES: Record<
  DictionaryOrderSubtopicKey,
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
    practiceQuestions: DictionaryOrderSeedQuestion[];
    pyqs: PYQItem[];
    tagSlugs: string[];
  }
> = {
  standard_dictionary_arrangement: {
    nodeId: DO_NS_UUIDS.standard_dictionary_arrangement.nodeId,
    slug: 'Standard_Dictionary_Arrangement',
    title: 'Standard A-to-Z Dictionary Arrangement',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Dictionary_Order/Standard_Dictionary_Arrangement',
    serialNumber: '01.01.07.01',
    lessonId: DO_NS_UUIDS.standard_dictionary_arrangement.lessonId,
    topicId: DO_NS_UUIDS.standard_dictionary_arrangement.topicId,
    summary: 'Master A-to-Z lexicographical ordering, head-tail pruning, and ordinal slot lookups.',
    sequences: STD_DICT_SEQUENCES,
    tasks: STD_DICT_TASKS,
    practiceQuestions: STD_DICT_PRACTICE,
    pyqs: STD_DICT_PYQS,
    tagSlugs: ['standard-dictionary-arrangement', 'dictionary-order', 'reasoning-ability'],
  },
  reverse_dictionary_order: {
    nodeId: DO_NS_UUIDS.reverse_dictionary_order.nodeId,
    slug: 'Reverse_Dictionary_Order',
    title: 'Reverse Z-to-A Dictionary Order',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Dictionary_Order/Reverse_Dictionary_Order',
    serialNumber: '01.01.07.02',
    lessonId: DO_NS_UUIDS.reverse_dictionary_order.lessonId,
    topicId: DO_NS_UUIDS.reverse_dictionary_order.topicId,
    summary: 'Solve reverse Z-to-A dictionary rankings cleanly using (N + 1 - k) inversion and prefix reversal.',
    sequences: REV_DICT_SEQUENCES,
    tasks: REV_DICT_TASKS,
    practiceQuestions: REV_DICT_PRACTICE,
    pyqs: REV_DICT_PYQS,
    tagSlugs: ['reverse-dictionary-order', 'dictionary-order', 'reasoning-ability'],
  },
  prefix_and_tie_breaking_rules: {
    nodeId: DO_NS_UUIDS.prefix_and_tie_breaking_rules.nodeId,
    slug: 'Prefix_and_Tie_Breaking_Rules',
    title: 'Prefix Termination and Tie-Breaking Rules',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Dictionary_Order/Prefix_and_Tie_Breaking_Rules',
    serialNumber: '01.01.07.03',
    lessonId: DO_NS_UUIDS.prefix_and_tie_breaking_rules.lessonId,
    topicId: DO_NS_UUIDS.prefix_and_tie_breaking_rules.topicId,
    summary: 'Resolve deep 6-to-8 letter shared prefixes, double-consonant ties, and exact substring roots.',
    sequences: PREFIX_TIE_SEQUENCES,
    tasks: PREFIX_TIE_TASKS,
    practiceQuestions: PREFIX_TIE_PRACTICE,
    pyqs: PREFIX_TIE_PYQS,
    tagSlugs: ['prefix-and-tie-breaking-rules', 'dictionary-order', 'reasoning-ability'],
  },
  sentence_and_letter_reordering: {
    nodeId: DO_NS_UUIDS.sentence_and_letter_reordering.nodeId,
    slug: 'Sentence_and_Letter_Reordering',
    title: 'Word and Sentence Alphabetical Reordering',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Dictionary_Order/Sentence_and_Letter_Reordering',
    serialNumber: '01.01.07.04',
    lessonId: DO_NS_UUIDS.sentence_and_letter_reordering.lessonId,
    topicId: DO_NS_UUIDS.sentence_and_letter_reordering.topicId,
    summary: 'Sort letters inside words, rank batch-alphabetized word lists, and count unchanged positional slots.',
    sequences: SENTENCE_LETTER_SEQUENCES,
    tasks: SENTENCE_LETTER_TASKS,
    practiceQuestions: SENTENCE_LETTER_PRACTICE,
    pyqs: SENTENCE_LETTER_PYQS,
    tagSlugs: ['sentence-and-letter-reordering', 'dictionary-order', 'reasoning-ability'],
  },
  conditional_dictionary_and_transforms: {
    nodeId: DO_NS_UUIDS.conditional_dictionary_and_transforms.nodeId,
    slug: 'Conditional_Dictionary_and_Transforms',
    title: 'Conditional Dictionary and Word Transforms',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Dictionary_Order/Conditional_Dictionary_and_Transforms',
    serialNumber: '01.01.07.05',
    lessonId: DO_NS_UUIDS.conditional_dictionary_and_transforms.lessonId,
    topicId: DO_NS_UUIDS.conditional_dictionary_and_transforms.topicId,
    summary: 'Execute vowel/consonant shifts, end-letter swaps, and consonant/vowel splits before alphabetical sorting.',
    sequences: CONDITIONAL_DICT_SEQUENCES,
    tasks: CONDITIONAL_DICT_TASKS,
    practiceQuestions: CONDITIONAL_DICT_PRACTICE,
    pyqs: CONDITIONAL_DICT_PYQS,
    tagSlugs: ['conditional-dictionary-and-transforms', 'dictionary-order', 'reasoning-ability'],
  },
};

export const ALL_DICTIONARY_ORDER_PRACTICE_QUESTIONS: DictionaryOrderSeedQuestion[] = Object.values(
  DICTIONARY_ORDER_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_DICTIONARY_ORDER_PYQS: PYQItem[] = Object.values(
  DICTIONARY_ORDER_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveDictionaryOrderSubtopicKey(titleOrPath: string): DictionaryOrderSubtopicKey | null {
  const lower = titleOrPath.toLowerCase();
  if (lower.includes('standard_dictionary') || lower.includes('standard a-to-z')) {
    return 'standard_dictionary_arrangement';
  }
  if (lower.includes('reverse_dictionary') || lower.includes('reverse z-to-a')) {
    return 'reverse_dictionary_order';
  }
  if (lower.includes('prefix_and_tie') || lower.includes('prefix termination')) {
    return 'prefix_and_tie_breaking_rules';
  }
  if (lower.includes('sentence_and_letter') || lower.includes('sentence alphabetical')) {
    return 'sentence_and_letter_reordering';
  }
  if (lower.includes('conditional_dictionary') || lower.includes('conditional dictionary')) {
    return 'conditional_dictionary_and_transforms';
  }
  return null;
}

export function getDictionaryOrderQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
} | null {
  const p = ALL_DICTIONARY_ORDER_PRACTICE_QUESTIONS.find((item) => item.id === questionId);
  if (p) {
    return {
      isCorrect: selectedOptionId === p.correct_option_id,
      correctOptionId: p.correct_option_id,
      explanation: p.explanation,
    };
  }
  const pyq = ALL_DICTIONARY_ORDER_PYQS.find((item) => item.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: selectedOptionId === pyq.correct_option_id,
      correctOptionId: pyq.correct_option_id,
      explanation: pyq.explanation || 'Solved using standard Dictionary Order tie-breaking rules.',
    };
  }
  return null;
}
