import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface CodingSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type CodingSubtopicKey =
  | 'letter_shifting_coding'
  | 'opposite_and_position_coding'
  | 'number_and_symbol_coding'
  | 'substitution_and_sentence_coding'
  | 'conditional_and_matrix_coding';

const CODING_NS_UUIDS = {
  letter_shifting_coding: {
    nodeId: 'c8f50111-1111-4111-8111-111111111101',
    lessonId: 'c8f50111-1111-4111-8111-222222222101',
    topicId: 'c8f50111-1111-4111-8111-333333333101',
  },
  opposite_and_position_coding: {
    nodeId: 'c8f50111-1111-4111-8111-111111111102',
    lessonId: 'c8f50111-1111-4111-8111-222222222102',
    topicId: 'c8f50111-1111-4111-8111-333333333102',
  },
  number_and_symbol_coding: {
    nodeId: 'c8f50111-1111-4111-8111-111111111103',
    lessonId: 'c8f50111-1111-4111-8111-222222222103',
    topicId: 'c8f50111-1111-4111-8111-333333333103',
  },
  substitution_and_sentence_coding: {
    nodeId: 'c8f50111-1111-4111-8111-111111111104',
    lessonId: 'c8f50111-1111-4111-8111-222222222104',
    topicId: 'c8f50111-1111-4111-8111-333333333104',
  },
  conditional_and_matrix_coding: {
    nodeId: 'c8f50111-1111-4111-8111-111111111105',
    lessonId: 'c8f50111-1111-4111-8111-222222222105',
    topicId: 'c8f50111-1111-4111-8111-333333333105',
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
): CodingSeedQuestion {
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
// CHAPTER LEVEL OVERVIEW (Coding-Decoding)
// =============================================================================

export const CODING_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'cd-chap-hook',
    type: 'concept_hook',
    title: 'Coding & Decoding',
    subtitle: 'All 5 Transformation Archetypes',
    content: {
      heroStatement: 'Stack the Plain Word directly above its Cipher Code to expose shift direction instantly.',
      explanation: 'Vertical alignment reveals Forward (+k), Cross/Reverse swaps, Sum-27 mirrors, or Position arithmetic at a glance.',
      interactiveParts: [
        { label: 'Vertical Alignment', text: 'Write PLAINTEXT directly above CIPHERTEXT', role: 'Instant Audit' },
        { label: '5 Core Families', text: 'Shift, Opposite/Position, Number/Symbol, Sentence, Conditional', role: 'Full Scope' },
      ],
    },
  },
  {
    id: 'cd-chap-cases',
    type: 'relationship_viz',
    title: 'All 5 Coding Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any Coding format to see its signature cue and faster decoding rule.',
      caseExplorer: {
        title: 'All Coding-Decoding Cases',
        cases: [
          {
            id: 'cd-shift',
            label: 'Letter Shifting & Cross',
            badge: 'SSC CGL',
            rule: 'Letters shift forward/backward (+k/-k) straight down, reversed, or in cross-pairs.',
            example: 'CAT -> ECV (+2 straight) | CHAIR -> RIAHC (reverse) -> +1 shifted.',
            caution: 'Always check straight match first, then reverse, then half-split cross.',
            color: 'blue',
          },
          {
            id: 'cd-opp',
            label: 'Opposite & Rank Sum',
            badge: 'Sum 27',
            rule: 'Opposite pairs (A<->Z, M<->N) sum to 27, or codes sum/product of EJOTY ranks.',
            example: 'KING -> PRMT (27-opposites); CAT -> 24 (3+1+20) or 48 (sum × 2).',
            caution: 'Verify whether opposite letter comes straight OR inverted/shifted.',
            color: 'emerald',
          },
          {
            id: 'cd-numsym',
            label: 'Number & Direct Symbol',
            badge: 'Positional',
            rule: 'Map individual letters directly from two given examples or convert ranks via digit sum.',
            example: 'ROSE=6821, CHAIR=73456 -> SEARCH borrows 2,1,4,6,7,3 directly.',
            caution: 'When a letter appears in two sample words with the same digit/symbol, it is Direct Substitution.',
            color: 'coral',
          },
          {
            id: 'cd-sent',
            label: 'Sentence Substitution',
            badge: 'Banking / CSAT',
            rule: 'Intersect two statements sharing exactly one English word to lock its code word.',
            example: '"sky is blue" = 481; "blue sea deep" = 285 -> shared "blue" = 8.',
            caution: 'Common mistakes happen when positional order is mistakenly assumed to match word order.',
            color: 'navy',
          },
          {
            id: 'cd-cond',
            label: 'Conditional & Matrix',
            badge: 'IBPS Mains',
            rule: 'Apply IF-THEN override clauses (vowel ends, odd/even length) over a base lookup table.',
            example: 'If 1st is vowel & last consonant -> interchange codes (only evaluate matching conditions!).',
            caution: 'Test EVERY condition sequentially before decoding middle elements.',
            color: 'blue',
          },
        ],
      },
    },
  },
  {
    id: 'cd-chap-formula',
    type: 'formula_rule',
    title: 'Three-Pass Coding Protocol',
    subtitle: '0-Miss Strategy',
    content: {
      heroStatement: 'Check Vertical -> Diagonal -> Reverse before inventing complex arithmetic',
      governingFormula: '\\text{Pass 1: } L_i \\to C_i \\quad|\\quad \\text{Pass 2: } L_i \\to C_{n+1-i} \\quad|\\quad \\text{Pass 3: } \\sum \\text{EJOTY}',
      formulaVariables: [
        { symbol: 'A+Z = 27', meaning: 'Universal opposite complement law for reverse-alphabet codes' },
        { symbol: 'Direct vs Rule', meaning: 'Repeated identical letters mapping to identical digits signals direct lookup' },
      ],
      whenToUse: 'Every unknown word-to-word or word-to-number coding puzzle.',
      whenNotToUse: 'In multi-sentence word-to-code sets, use common-word set intersection instead of rank math.',
      simpleExample: 'BAD = 7 (2+1+4) -> always sum 1..26 ranks first when code is small integer',
    },
  },
  {
    id: 'cd-chap-comparison',
    type: 'comparison',
    title: 'Encode vs Decode Direction',
    subtitle: 'Prevent Sign Reversal!',
    content: {
      heroStatement: 'Re-read the final question clause: "how is X coded" (+k) vs "what does X stand for" (-k).',
      comparisonLeft: {
        title: 'Forward Coding (Word -> Code)',
        status: 'positive',
        items: [
          'Asks: "How is TARGET written in this code?"',
          'Apply the discovered +3 shift forward (+3)',
          'Standard direction in 80% of SSC items',
        ],
      },
      comparisonRight: {
        title: 'Reverse Decoding (Code -> Word)',
        status: 'negative',
        items: [
          'Asks: "Which word is coded as CIPHER?"',
          'Invert the shift (-3 instead of +3)',
          'Classic CSAT / Banking sign-flip trap',
        ],
      },
    },
  },
  {
    id: 'cd-chap-example',
    type: 'worked_example',
    title: 'Solved Chapter Problem',
    subtitle: 'Cross-Pair + Rank Check',
    content: {
      exampleProblem: {
        statement: 'If ROAD = 38 and CAR = 22, how is BIKE coded?',
        steps: [
          { stepNumber: 1, title: 'Sum EJOTY Ranks', explanation: 'R(18)+O(15)+A(1)+D(4) = 38; C(3)+A(1)+R(18) = 22.' },
          { stepNumber: 2, title: 'Apply to BIKE', explanation: 'B(2) + I(9) + K(11) + E(5) = 27.', takeaway: 'Compare raw sum against length first.' },
        ],
        finalAnswer: '27',
      },
    },
  },
  {
    id: 'cd-chap-summary',
    type: 'concept_summary',
    title: 'Coding-Decoding Summary',
    subtitle: 'Key Takeaway',
    content: {
      summaryData: {
        mainConcept: 'Stack Vertically, Intersect Common Words, Check Direction',
        governingRule: 'Stack word over code to spot Straight, Reverse, Cross, or Sum-27 patterns cleanly.',
        importantExample: '"pen is red" = ki la po, "red car" = po tu -> common "red" = po.',
        keyTakeaway: 'Verify whether the prompt asks to ENCODE (+k) or DECODE (-k) before marking your final choice.',
      },
    },
  },
];

export const CODING_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'cd-chap-task-1',
    type: 'match',
    title: 'Match Clue to Coding Type',
    instructions: 'Pair each question feature with its coding method.',
    data: {
      matchPairs: [
        { id: 'cdt1', left: 'Three sentences + 3 random words', right: 'Common-Word Intersection' },
        { id: 'cdt2', left: '"CAT = 24, DOG = 26"', right: 'EJOTY Rank Sum' },
        { id: 'cdt3', left: '"KING -> PRMT" (A+Z=27)', right: 'Opposite Complement' },
        { id: 'cdt4', left: '"Red called Blue, Blue called Green"', right: 'Direct Chain Shift (+1 Lookahead)' },
      ],
      explanation: 'Let output shape (word, integer, random token, or chain) determine the solving rule.',
    },
  },
  {
    id: 'cd-chap-task-2',
    type: 'fill_missing',
    title: 'Chain Substitution Rule',
    instructions: '"If White is called Blue, Blue is called Red, Red is called Yellow, Yellow is called Green", what is the colour of Human Blood?',
    data: {
      sentenceWithBlank: 'Real answer = Red -> in this code Red is called [ ___ ]',
      missingOptions: [
        { id: 'cdt2-o1', text: 'Blue', isCorrect: false },
        { id: 'cdt2-o2', text: 'Yellow', isCorrect: true },
        { id: 'cdt2-o3', text: 'Green', isCorrect: false },
        { id: 'cdt2-o4', text: 'White', isCorrect: false },
      ],
      explanation: 'Find factual answer first (Blood = Red), then jump ONE step forward: Red is called Yellow.',
    },
  },
  {
    id: 'cd-chap-task-3',
    type: 'ordering',
    title: 'Order Coding Inspection Steps',
    instructions: 'Sequence the clean 4-pass order for decoding an unfamiliar word cipher:',
    data: {
      stepsToOrder: [
        { id: 'cdi1', text: 'Stack plain word vertically above cipher word', correctOrder: 1 },
        { id: 'cdi2', text: 'Test straight vertical & Sum-27 opposite links', correctOrder: 2 },
        { id: 'cdi3', text: 'Test full reversal & adjacent pair / half-split cross swaps', correctOrder: 3 },
        { id: 'cdi4', text: 'Check vowel/consonant split shifts or EJOTY rank sums', correctOrder: 4 },
      ],
      explanation: 'Systematic vertical -> mirror -> cross ordering eliminates guesswork.',
    },
  },
  {
    id: 'cd-chap-task-4',
    type: 'fill_missing',
    title: 'Check Encode vs Decode',
    instructions: 'In a code where every letter shifts +3, what ORIGINAL WORD is DECODED from "FDW"?',
    data: {
      sentenceWithBlank: 'Cipher "FDW" decodes back (-3) to [ ___ ]',
      missingOptions: [
        { id: 'cdt4-o1', text: 'IGZ', isCorrect: false },
        { id: 'cdt4-o2', text: 'DOG', isCorrect: false },
        { id: 'cdt4-o3', text: 'CAT', isCorrect: true },
        { id: 'cdt4-o4', text: 'BAT', isCorrect: false },
      ],
      explanation: 'Subtract 3 from each cipher letter: F(6)-3=C(3), D(4)-3=A(1), W(23)-3=T(20) -> CAT.',
    },
  },
];

// =============================================================================
// 1. LETTER SHIFTING & PATTERN CODING
// =============================================================================

export const LETTER_SHIFTING_SEQUENCES: VisualSequence[] = [
  {
    id: 'ls-hook',
    type: 'concept_hook',
    title: 'Letter Shifting Coding',
    subtitle: '4 Geometric Alignments',
    content: {
      heroStatement: 'Almost all letter ciphers use 1 of 4 arrow geometries: Straight, Cross-Pair, Half-Split Cross, or Full Reverse.',
      explanation: 'Draw arrows from letters 1 and 2 to spot the geometry before computing ranks.',
      interactiveParts: [
        { label: 'Straight (+k / -k)', text: 'Pos 1 -> Pos 1, Pos 2 -> Pos 2', role: 'Direct Match' },
        { label: 'Cross & Reverse', text: 'Pair-swap (1<->2), Half-reverse, or Full reverse', role: 'Diagonal Map' },
      ],
    },
  },
  {
    id: 'ls-all-cases',
    type: 'relationship_viz',
    title: 'All 4 Letter Shift Geometries',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect each geometric arrow map used in SSC & RRB papers.',
      caseExplorer: {
        title: '4 Shift Patterns',
        cases: [
          {
            id: 'ls-const',
            label: 'Uniform Vertical Shift',
            badge: 'Constant +k/-k',
            rule: 'Every letter moves by the exact same step straight down.',
            example: 'TIGER -> VKIGT (+2, +2, +2, +2, +2).',
            caution: 'Always check whether vowels (+1) and consonants (+2) split instead of one constant k.',
            color: 'blue',
          },
          {
            id: 'ls-prog',
            label: 'Progressive Step Shift',
            badge: '+1,+2,+3...',
            rule: 'Step magnitude grows or flips sign at each index.',
            example: 'WORK -> XQUO (+1, +2, +3, +4).',
            caution: 'Inspect at least 4 letters so +1,+2,+1,+2 alternating is not confused with +1,+2,+3,+4.',
            color: 'emerald',
          },
          {
            id: 'ls-rev',
            label: 'Full Reverse + Shift',
            badge: 'Mirror Arrow',
            rule: 'Reverse the plain word end-to-end first, then apply +k or -k.',
            example: 'PEN -> O F Q? Reversed NEP +1 -> OFQ.',
            caution: 'If Letter 1 shifts match LAST cipher letter closely, test Full Reverse.',
            color: 'coral',
          },
          {
            id: 'ls-half',
            label: 'Pair Swap & Half-Cross',
            badge: 'High Yield',
            rule: 'Split a 6-letter word into [1,2,3][4,5,6], reverse each half, then shift.',
            example: 'FRIEND -> [FRI][END] -> IRF | DNE -> +1 -> JSG | EOF.',
            caution: 'For 5-letter or 7-letter words, the middle anchor letter often shifts straight down.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ls-formula',
    type: 'formula_rule',
    title: 'Odd/Even Half-Cross Blueprint',
    subtitle: 'SSC Favorite Layout',
    content: {
      heroStatement: 'Spot whether a word has Odd or Even length before testing cross swaps',
      governingFormula: '\\text{6 Letters} \\to [3] \\times [3] \\quad\\Big|\\quad \\text{5 Letters} \\to [2] + [1_{\\text{anchor}}] + [2]',
      formulaVariables: [
        { symbol: 'Odd Anchor', meaning: 'Middle character maps straight down (L₃ -> C₃) while wings cross' },
        { symbol: 'Vowel Rule', meaning: 'If shifts jump unevenly, check Vowels (+1 or next vowel) vs Consonants (-1/+2)' },
      ],
      whenToUse: 'Whenever straight vertical letter shifts look random.',
      whenNotToUse: 'When both plain and cipher words contain the exact same letters shuffled -> pure anagram/order swap.',
      simpleExample: 'POWER -> P-O (swap) | W (anchor) | E-R (swap) -> OPWER',
    },
  },
  {
    id: 'ls-comparison',
    type: 'comparison',
    title: 'Full Reverse vs Cross-Pair',
    subtitle: 'Distinguishing Arrow Maps',
    content: {
      heroStatement: 'Check L₁ against BOTH C₁ and Cₙ before testing adjacent pairs C₂/C₃.',
      comparisonLeft: {
        title: 'Full Reverse Shift',
        status: 'positive',
        items: [
          'First letter links closely to LAST letter of cipher',
          'Example: BANK -> K-N-A-B -> L-O-B-C',
          'Symmetric end-to-end diagonal crossing',
        ],
      },
      comparisonRight: {
        title: 'Adjacent Pair Cross',
        status: 'negative',
        items: [
          'Letters 1 & 2 trade places, Letters 3 & 4 trade places',
          'Example: BANK -> ABKN (+1 -> BCML)',
          'Very common in 4, 6, 8-letter words',
        ],
      },
    },
  },
  {
    id: 'ls-worked',
    type: 'worked_example',
    title: 'Solved Reversed + Shift Coding',
    subtitle: 'Step-by-Step',
    content: {
      exampleProblem: {
        statement: 'If TRAIN is coded as OJBSU, how is PLANE coded?',
        steps: [
          { stepNumber: 1, title: 'Verify End-to-Start Arrow (L₁ -> Cₙ)', explanation: 'T+1=U, R+1=S, A+1=B, I+1=J, N+1=O -> Reversed OJBSU.' },
          { stepNumber: 2, title: 'Apply to PLANE', explanation: 'Reverse ENALP -> +1 shift -> F O B M Q.', takeaway: 'FOBMQ' },
        ],
        finalAnswer: 'FOBMQ',
      },
    },
  },
  {
    id: 'ls-recall',
    type: 'active_recall',
    title: 'Odd-Word Cross Check',
    subtitle: 'Quick Recall',
    content: {
      recallChallenge: {
        prompt: '5-Letter Half-Cross Anchor Rule',
        question: 'In a 5-letter half-cross pattern with middle anchor +1 (WORLD), what replaces middle letter R?',
        answer: 'S (pos 3 stays at pos 3)',
        explanation: 'Middle character maps straight down (Pos 3 -> Pos 3) while outer wings cross: R(18) + 1 = S(19).',
      },
    },
  },
  {
    id: 'ls-summary',
    type: 'concept_summary',
    title: 'Letter Shifting Summary',
    subtitle: 'Quick Checklist',
    content: {
      summaryData: {
        mainConcept: 'Straight -> Reverse -> Half-Cross -> Vowel/Consonant Split',
        governingRule: 'Compare first/last plain letters to first/last cipher letters to lock arrow direction in 5 seconds.',
        importantExample: 'MANGO (+1,-1,+1,-1,+1) -> NZOHP.',
        keyTakeaway: 'Never guess shifts before verifying whether the word was reversed first.',
      },
    },
  },
];

export const LETTER_SHIFTING_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ls-task-1',
    type: 'match',
    title: 'Match Sample to Shift Geometry',
    instructions: 'Connect each cipher example to its exact arrow geometry.',
    data: {
      matchPairs: [
        { id: 'lst1', left: 'BOOK -> CPPL', right: 'Straight +1' },
        { id: 'lst2', left: 'BOOK -> LPPC', right: 'Full Reverse +1' },
        { id: 'lst3', left: 'FISH -> IFHS', right: 'Adjacent Pair Cross' },
        { id: 'lst4', left: 'CAT -> DCW', right: 'Progressive +1, +2, +3' },
      ],
      explanation: 'Verify which plain letter generates C₁ vs Cₙ first.',
    },
  },
  {
    id: 'ls-task-2',
    type: 'fill_missing',
    title: 'Progressive Shift Calculation',
    instructions: 'Apply +1, +2, +3, +4 to GOLD:',
    data: {
      sentenceWithBlank: 'G(+1) O(+2) L(+3) D(+4) = [ ___ ]',
      missingOptions: [
        { id: 'lst2-o1', text: 'HQOI', isCorrect: false },
        { id: 'lst2-o2', text: 'HQOH', isCorrect: true },
        { id: 'lst2-o3', text: 'HPOH', isCorrect: false },
        { id: 'lst2-o4', text: 'IQOH', isCorrect: false },
      ],
      explanation: 'G+1=H, O+2=Q, L+3=O, D+4=H -> HQOH.',
    },
  },
  {
    id: 'ls-task-3',
    type: 'conclusion_validation',
    title: 'Verify Half-Cross Shift',
    instructions: 'Check conclusions for GARDEN -> SBHOFE:',
    data: {
      statementContext: 'Code: GARDEN -> SBHOFE',
      conclusions: ['I. Halves [GAR][DEN] are reversed individually to [RAG][NED]', 'II. Every reversed letter shifts +1'],
      options: [
        { id: 'lst3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'lst3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'lst3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'lst3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'RAG + 1 = SBH and NED + 1 = OFE cleanly.',
    },
  },
  {
    id: 'ls-task-4',
    type: 'fill_missing',
    title: 'Alternating Sign Cipher',
    instructions: 'Apply +2, -2, +2, -2 to LAMP:',
    data: {
      sentenceWithBlank: 'L(+2) A(-2) M(+2) P(-2) = [ ___ ]',
      missingOptions: [
        { id: 'lst4-o1', text: 'NYOM', isCorrect: false },
        { id: 'lst4-o2', text: 'NYON', isCorrect: true },
        { id: 'lst4-o3', text: 'NYPM', isCorrect: false },
        { id: 'lst4-o4', text: 'MYON', isCorrect: false },
      ],
      explanation: 'L+2=N, A(1)-2=Y(25), M+2=O, P-2=N -> NYON.',
    },
  },
];

export const LETTER_SHIFTING_PRACTICE: CodingSeedQuestion[] = [
  buildQuestion('ls-q-01', 'Letter Shifting Coding', 'easy', 'If TABLE is written as VCDNG, how is CHAIR written?', ['EJCKT', 'EJBKT', 'DJCKT', 'EJDKU'], 0, 'Uniform +2 shift: T+2=V, A+2=C, B+2=D, L+2=N, E+2=G. Applying +2 to CHAIR gives EJCKT.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-02', 'Letter Shifting Coding', 'easy', 'If MANGO is coded as NBOHP, how is APPLE coded?', ['BQQMF', 'BQQNF', 'ARRMF', 'BPPME'], 0, 'Every letter moves +1 forward: A+1=B, P+1=Q, P+1=Q, L+1=M, E+1=F -> BQQMF.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-03', 'Letter Shifting Coding', 'easy', 'If WATER is coded as UYRCP, how is EARTH coded?', ['CYPRF', 'CZPRF', 'CYQRF', 'DYPRF'], 0, 'Uniform -2 shift: E(5)-2=C(3), A(1)-2=Y(25), R(18)-2=P(16), T(20)-2=R(18), H(8)-2=F(6) -> CYPRF.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-04', 'Letter Shifting Coding', 'medium', 'If DELHI is coded as EGOLN, how is BENGAL coded?', ['CGQKFQ', 'CGQKFR', 'CGPKFR', 'DGQKFR'], 1, 'Progressive shift +1, +2, +3, +4, +5, +6: B+1=C, E+2=G, N+3=Q, G+4=K, A+5=F, L+6=R -> CGQKFR.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-05', 'Letter Shifting Coding', 'medium', 'If MOTHER is coded as REHTOM, how is FATHER coded?', ['REHTAF', 'RFEHAT', 'RETGAF', 'RETHAF'], 0, 'Full reversal without shift: F-A-T-H-E-R reversed is R-E-H-T-A-F.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-06', 'Letter Shifting Coding', 'medium', 'If GARDEN is coded as SBHOFE, how is SILVER coded?', ['MJTSFW', 'MJTFSW', 'NKTSFW', 'LITSFW'], 0, 'Split 6-letter word into halves, reverse each half (GAR->RAG, DEN->NED), then add +1 (SBH OFE). For SILVER -> MJTSFW.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-07', 'Letter Shifting Coding', 'medium', 'If BRAVE is coded as ASZWD, how is SMART coded?', ['RNZSS', 'TNZSS', 'RNZQS', 'RLZSS'], 0, 'Alternating -1, +1, -1, +1, -1: S-1=R, M+1=N, A-1=Z, R+1=S, T-1=S -> RNZSS.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-08', 'Letter Shifting Coding', 'hard', 'If ROSE is coded as FTPS, how is LILY coded?', ['ZMJM', 'ZMJN', 'YMJM', 'ZMJL'], 0, 'Reverse word first then shift +1: L-I-L-Y reversed is Y-L-I-L; adding +1 gives Z-M-J-M -> ZMJM.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-09', 'Letter Shifting Coding', 'hard', 'If MIND is coded as JNEO, how is GOLD coded?', ['PHEM', 'PHFM', 'QHEM', 'OGDL'], 0, 'Swap adjacent pairs ([G,O]->[O,G], [L,D]->[D,L]) then +1 -> P H E M.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-10', 'Letter Shifting Coding', 'hard', 'In a code (+3 on every letter), which ORIGINAL WORD is DECODED from "FDW"?', ['CAT', 'BAT', 'DOG', 'HAT'], 0, 'Reverse the encoding (+3) by subtracting 3: F(6)-3=C, D(4)-3=A, W(23)-3=T -> CAT.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-11', 'Letter Shifting Coding', 'easy', 'If FIRE is coded as EJQF (consonants -1, vowels +1), how is NOTE coded?', ['MPSE', 'MPSF', 'MOSF', 'NPSE'], 1, 'Consonants -1 (N->M, T->S) and Vowels +1 (O->P, E->F) -> MPSF.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-12', 'Letter Shifting Coding', 'easy', 'If ZAP is coded as EFU, how is WXY coded?', ['ACE', 'BCE', 'BCD', 'BDF'], 2, 'Constant +5 cyclic shift wrap: W(23)+5=B(2), X(24)+5=C(3), Y(25)+5=D(4) -> BCD.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-13', 'Letter Shifting Coding', 'medium', 'In a code where every letter shifts +4 forward, which original word decodes from "GEVI"?', ['BARE', 'CARE', 'DARE', 'FACE'], 1, 'Reverse +4 encoding by subtracting 4: G(7)-4=C, E(5)-4=A, V(22)-4=R, I(9)-4=E -> CARE.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-14', 'Letter Shifting Coding', 'medium', 'If PEARL is coded as FQBMS, how is CRANE coded?', ['SDBEO', 'SDCFP', 'TDBFO', 'SDBFO'], 3, 'Swap outer 2-letter pairs around center anchor [CR][A][NE] -> [RC][A][EN], then +1 -> SDBFO.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-15', 'Letter Shifting Coding', 'medium', 'If GOLD is coded as FMIZ, how is WORK coded?', ['VMOF', 'UNOG', 'VMOG', 'WMOG'], 2, 'Progressive decreasing shift -1, -2, -3, -4: W-1=V, O-2=M, R-3=O, K-4=G -> VMOG.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-16', 'Letter Shifting Coding', 'easy', 'If MIND is coded as IMDN, how is SYSTEM coded?', ['YSSMET', 'YSTSME', 'YSSTME', 'SYTSME'], 1, 'Swap each adjacent pair: [SY]->YS, [ST]->TS, [EM]->ME -> YSTSME.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-17', 'Letter Shifting Coding', 'hard', 'If TEACHER is coded as BFUDSFI, how is CHAPTER coded?', ['BIDSQFU', 'BIDRQFU', 'BIDQSFU', 'CIDSQFU'], 2, 'Split [CHA][P][TER], reverse wings to [AHC][P][RET], then add +1 to every letter -> BIDQSFU.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-18', 'Letter Shifting Coding', 'hard', 'If KING is coded as NFQD, how is RULE coded?', ['URPB', 'UQOB', 'VROB', 'UROB'], 3, 'Alternating +3, -3, +3, -3: R+3=U, U-3=R, L+3=O, E-3=B -> UROB.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-19', 'Letter Shifting Coding', 'hard', 'If CANE is coded as EEPI (consonants +2, vowels -> next vowel A-E-I-O-U), how is TIME coded?', ['VOII', 'VOOI', 'UOOI', 'VPOI'], 1, 'Consonants +2 (T->V, M->O); Vowels move to next vowel (I->O, E->I) -> VOOI.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ls-q-20', 'Letter Shifting Coding', 'hard', 'If BLUE is coded as DSIX, how is PINK coded?', ['JLFM', 'JKFL', 'JLFL', 'KLFL'], 2, 'Reverse word first (KNIP) then apply -1, -2, -3, -4 -> K-1=J, N-2=L, I-3=F, P-4=L -> JLFL.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
];

export const LETTER_SHIFTING_PYQS: PYQItem[] = [
  buildPYQ('ls-pyq-01', 'SSC CGL Tier-1', 2023, 'In a certain code language, "CROWD" is written as "EUQZF". How will "PLANT" be written in that language?', ['ROCQV', 'RODPV', 'RNCPV', 'ROCQW'], 0, 'Alternating +2, +3, +2, +3, +2: C+2=E, R+3=U, O+2=Q, W+3=Z, D+2=F. For PLANT -> ROCQV.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('ls-pyq-02', 'SSC CHSL', 2022, 'If "CLOCK" is coded as "KCOLC", how will "STEPS" be coded?', ['SPETS', 'STPES', 'PSETS', 'SEPTA'], 0, 'Full reversal of word: S-T-E-P-S reversed is S-P-E-T-S -> SPETS.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('ls-pyq-03', 'RRB NTPC', 2021, 'If "TEACHER" is written as "VGCEJGT", how is "CHILDREN" written?', ['EJKNFTGP', 'EJKMFUGP', 'EJKNFUGP', 'DJKNFTGP'], 0, 'Straight +2 on every letter: C+2=E, H+2=J, I+2=K, L+2=N, D+2=F, R+2=T, E+2=G, N+2=P -> EJKNFTGP.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('ls-pyq-04', 'UPSC CSAT', 2022, 'If every letter moves -1 backward and then the word reverses, what is the code for "WORK"?', ['JQNV', 'JPMV', 'KRNW', 'IQMV'], 0, 'WORK -1 -> V-N-Q-J -> reversed becomes J-Q-N-V -> JQNV.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability', 'upsc-csat']),
  buildPYQ('ls-pyq-05', 'SSC MTS', 2023, 'If "PENCIL" is coded as "RGPEKN", how is "ERASER" coded?', ['GTCUFT', 'GTCUGT', 'GTDUGT', 'FTCUGT'], 1, 'Straight +2 shift on each letter: E+2=G, R+2=T, A+2=C, S+2=U, E+2=G, R+2=T -> GTCUGT.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
  buildPYQ('ls-pyq-06', 'SSC CHSL', 2023, 'If "LIGHT" is coded as "GILTH", how is "SOUND" coded?', ['UOSND', 'OSUDN', 'UOSDN', 'NOUSD'], 2, 'First 3 letters reverse (LIG->GIL) and last 2 letters swap (HT->TH). For SOUND -> UOSDN.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('ls-pyq-07', 'RRB NTPC', 2022, 'If "VICTORY" is coded as "YLFWRUB", how will "SUCCESS" be coded?', ['VXFFGVV', 'VXFFHVV', 'UXFFHVV', 'VXEFHVV'], 1, 'Constant +3 shift per letter: S+3=V, U+3=X, C+3=F, C+3=F, E+3=H, S+3=V, S+3=V -> VXFFHVV.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('ls-pyq-08', 'SSC CGL Tier-1', 2022, 'If "MADRAS" is coded as "NBESBT", how is "BOMBAY" written?', ['CPNCBZ', 'CQNCBZ', 'CPMCBZ', 'DPNCBZ'], 0, 'Constant +1 shift forward across all positions: B-O-M-B-A-Y -> C-P-N-C-B-Z.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('ls-pyq-09', 'IBPS Clerk Prelims', 2021, 'In a code where every letter shifts +2 forward, which word was coded as "CRRNG"?', ['AMBER', 'APART', 'MAPLE', 'APPLE'], 3, 'Decode cipher "CRRNG" by subtracting 2 from each letter: C-2=A, R-2=P, R-2=P, N-2=L, G-2=E -> APPLE.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability', 'ibps-po']),
  buildPYQ('ls-pyq-10', 'SSC CPO', 2023, 'If "FLOWER" is coded as "PCUMJD", how is "GARDEN" coded?', ['LCBPYE', 'LDBPYE', 'KCBQYE', 'MCBPYE'], 0, 'Shift -2 on each letter and reverse order: G(7)->E, A(1)->Y, R(18)->P, D(4)->B, E(5)->C, N(14)->L -> reversed LCBPYE.', ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability']),
];

// =============================================================================
// 2. OPPOSITE & POSITION VALUE CODING
// =============================================================================

export const OPPOSITE_POSITION_SEQUENCES: VisualSequence[] = [
  {
    id: 'op-hook',
    type: 'concept_hook',
    title: 'Opposite & Position Coding',
    subtitle: '27-Complement & Rank Arithmetic',
    content: {
      heroStatement: 'Sum-27 Opposite pairs and Forward/Backward Rank sums power numeric word coding.',
      explanation: 'Remember Opposite Rank = 27 - Forward Rank (so A=26, B=25, ..., Z=1).',
      interactiveParts: [
        { label: 'Opposite Letters', text: 'A<->Z, B<->Y, ..., M<->N always sum to 27', role: 'Complement Pair' },
        { label: 'Numeric Aggregation', text: 'Sum forward ranks, sum reverse ranks, or multiply by length', role: 'Word -> Integer' },
      ],
    },
  },
  {
    id: 'op-all-cases',
    type: 'relationship_viz',
    title: 'All 4 Position Value Patterns',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect the 4 numeric rank transformations common in SSC & CSAT.',
      caseExplorer: {
        title: '4 Position-Value Engines',
        cases: [
          {
            id: 'op-sum',
            label: 'Direct Rank Sum / Multiple',
            badge: 'High Frequency',
            rule: 'Sum 1..26 ranks, or multiply rank sum by number of letters / constant k.',
            example: 'AT = 20 (1×20) vs AT = 21 (1+20) vs AT = 42 ((1+20)×2).',
            caution: 'Always check BOTH addition and multiplication on short 2-3 letter clues.',
            color: 'blue',
          },
          {
            id: 'op-rev',
            label: 'Reverse Rank (Z=1..A=26)',
            badge: 'Classic Trap',
            rule: 'Replace each letter rank R with (27 - R) before summing or printing.',
            example: 'SUN = (27-19)+(27-21)+(27-14) = 8+6+13 = 27.',
            caution: 'Notice A=26 and Z=1 whenever numbers look unexpectedly large for early-alphabet letters.',
            color: 'coral',
          },
          {
            id: 'op-opp',
            label: 'Opposite Letter Cipher',
            badge: 'A+Z = 27',
            rule: 'Replace each letter straight or reversed with its 27-complement letter.',
            example: 'HAND -> SZMW (H+S=27, A+Z=27, N+M=27, D+W=27).',
            caution: 'Test Opposite + Reverse together when straight opposites fail.',
            color: 'emerald',
          },
          {
            id: 'op-red',
            label: 'Digit-Sum Reduction',
            badge: 'Single Digit',
            rule: 'Two-digit ranks reduce by adding digits (K=11 -> 1+1=2; R=18 -> 1+8=9).',
            example: 'CAT -> C(3), A(1), T(20 -> 2+0=2) -> 312.',
            caution: 'Look for output strings whose length matches letter count.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'op-formula',
    type: 'formula_rule',
    title: 'Complement & Rank Laws',
    subtitle: 'Zero-Confusion Formula',
    content: {
      heroStatement: 'Compute backward position instantly via 27-complement without counting down from Z',
      governingFormula: 'R_{\\text{back}} = 27 - R_{\\text{fwd}} \\quad\\Big|\\quad \\sum_{\\text{opp}} = 27 \\cdot n - \\sum_{\\text{fwd}}',
      formulaVariables: [
        { symbol: 'n', meaning: 'Number of letters in the word (multiply by 27 to get total reverse-rank sum instantly!)' },
        { symbol: 'AZ BY CX DW', meaning: 'Anchor pairs for quick visual recall of opposites' },
      ],
      whenToUse: 'Whenever a word outputs a single integer OR another unshifted letter string with Sum 27.',
      whenNotToUse: 'When repeated identical words produce random numbers with no rank correlation -> Sentence substitution.',
      simpleExample: 'GO = 7+15 = 22 forward; reverse sum = 27×2 - 22 = 32',
    },
  },
  {
    id: 'op-comparison',
    type: 'comparison',
    title: 'Forward Sum vs Reverse Rank Sum',
    subtitle: '10-Second Check',
    content: {
      heroStatement: 'If a short word like "BAT" codes to 52+, test Reverse Ranks (27 - R) immediately.',
      comparisonLeft: {
        title: 'Forward Ranks (A=1..Z=26)',
        status: 'positive',
        items: [
          'Small letters like A, B, C yield tiny integers',
          'Example: CAB = 3+1+2 = 6',
          'Large letters (X,Y,Z) give large totals',
        ],
      },
      comparisonRight: {
        title: 'Reverse Ranks (Z=1..A=26)',
        status: 'negative',
        items: [
          'Small letters like A, B, C yield huge numbers',
          'Example: CAB = 24+26+25 = 75',
          'Z = 1, Y = 2, X = 3 yield small totals',
        ],
      },
    },
  },
  {
    id: 'op-worked',
    type: 'worked_example',
    title: 'Solved Reverse-Sum Problem',
    subtitle: 'SSC CGL Model',
    content: {
      exampleProblem: {
        statement: 'If GO = 32 and SHE = 49, then SOME = ?',
        steps: [
          { stepNumber: 1, title: 'Check 27n - Forward Sum', explanation: 'GO fwd = 22 -> 27×2 - 22 = 32; SHE fwd = 32 -> 27×3 - 32 = 49.' },
          { stepNumber: 2, title: 'Apply to SOME (n=4)', explanation: 'SOME fwd = 19+15+13+5 = 52 -> 27×4 - 52 = 56.', takeaway: 'Use 27×n minus forward sum!' },
        ],
        finalAnswer: '56',
      },
    },
  },
  {
    id: 'op-recall',
    type: 'active_recall',
    title: 'Sum-27 Complement Recall',
    subtitle: 'Instant Check',
    content: {
      recallChallenge: {
        prompt: 'Opposite Rank Arithmetic',
        question: 'Using reverse ranks (Z=1..A=26), what is the reverse-rank sum of "AC"?',
        answer: '50 (26 + 24)',
        explanation: 'Forward sum = 1 + 3 = 4 -> Reverse sum = 27×2 - 4 = 50.',
      },
    },
  },
  {
    id: 'op-summary',
    type: 'concept_summary',
    title: 'Opposite & Position Summary',
    subtitle: 'Quick Checklist',
    content: {
      summaryData: {
        mainConcept: 'Forward Rank -> Reverse Rank (27 - R) -> × Length / Digit Sum',
        governingRule: 'Compare Forward Sum first; if too low on Z/X/Y or too high on A/B/C, switch to Reverse Ranks.',
        importantExample: 'CAT -> XZG (Sum-27 opposite letters).',
        keyTakeaway: 'Compute 27×n minus Forward Sum instead of reversing every single letter individually.',
      },
    },
  },
];

export const OPPOSITE_POSITION_TASKS: InteractiveTaskItem[] = [
  {
    id: 'op-task-1',
    type: 'match',
    title: 'Match Letter to Opposite',
    instructions: 'Pair each letter with its Sum-27 opposite.',
    data: {
      matchPairs: [
        { id: 'opt1', left: 'G (7)', right: 'T (20)' },
        { id: 'opt2', left: 'K (11)', right: 'P (16)' },
        { id: 'opt3', left: 'L (12)', right: 'O (15)' },
        { id: 'opt4', left: 'M (13)', right: 'N (14)' },
      ],
      explanation: 'Every mirror pair always adds up to exactly 27.',
    },
  },
  {
    id: 'op-task-2',
    type: 'fill_missing',
    title: 'Reverse-Rank Sum',
    instructions: 'If Z = 1, Y = 2, ..., A = 26, find the code for "BAT":',
    data: {
      sentenceWithBlank: 'Reverse(B=25) + Reverse(A=26) + Reverse(T=7) = [ ___ ]',
      missingOptions: [
        { id: 'opt2-o1', text: '23', isCorrect: false },
        { id: 'opt2-o2', text: '58', isCorrect: true },
        { id: 'opt2-o3', text: '54', isCorrect: false },
        { id: 'opt2-o4', text: '60', isCorrect: false },
      ],
      explanation: '27×3 - (2+1+20) = 81 - 23 = 58.',
    },
  },
  {
    id: 'op-task-3',
    type: 'conclusion_validation',
    title: 'Verify Reverse vs Scaled Sum',
    instructions: 'Check conclusions for Z = 52 and ACT = 48:',
    data: {
      statementContext: 'Code: Z = 52 and ACT = 48',
      conclusions: ['I. Rule doubles forward EJOTY sum (2 × ΣR)', 'II. BAT equals 46'],
      options: [
        { id: 'opt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'opt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'opt3-o3', text: 'Neither follows', isCorrect: false },
        { id: 'opt3-o4', text: 'Both I and II follow', isCorrect: true },
      ],
      explanation: 'Z=26×2=52, ACT=(1+3+20)×2=48 -> BAT=(2+1+20)×2 = 46.',
    },
  },
  {
    id: 'op-task-4',
    type: 'fill_missing',
    title: 'Digit-Sum Rank Reduction',
    instructions: 'Reduce 2-digit ranks to single digits: L=12->3, R=18->9. Code "KING":',
    data: {
      sentenceWithBlank: 'K(11->2) I(9) N(14->5) G(7) = [ ___ ]',
      missingOptions: [
        { id: 'opt4-o1', text: '1947', isCorrect: false },
        { id: 'opt4-o2', text: '2857', isCorrect: false },
        { id: 'opt4-o3', text: '2957', isCorrect: true },
        { id: 'opt4-o4', text: '3957', isCorrect: false },
      ],
      explanation: 'K=1+1=2, I=9, N=1+4=5, G=7 -> 2957.',
    },
  },
];

export const OPPOSITE_POSITION_PRACTICE: CodingSeedQuestion[] = [
  buildQuestion('op-q-01', 'Opposite & Position Coding', 'easy', 'If HAND is coded as SZMW, how is MILK coded?', ['NROP', 'NROQ', 'MRPO', 'ORNP'], 0, 'Sum-27 opposite complements: M(13)->N(14), I(9)->R(18), L(12)->O(15), K(11)->P(16) -> NROP.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-02', 'Opposite & Position Coding', 'easy', 'If BAD = 7 and SAP = 36, how is BAN coded?', ['17', '18', '19', '20'], 0, 'Forward EJOTY rank sum: B(2)+A(1)+N(14) = 17.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-03', 'Opposite & Position Coding', 'easy', 'If Z = 1 and A = 26, what is the value of CAT?', ['57', '24', '75', '54'], 0, 'Reverse rank sum = 27×3 - (3+1+20) = 81 - 24 = 57 (24 + 26 + 7 = 57).', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-04', 'Opposite & Position Coding', 'medium', 'If AT = 20 and BAT = 40, what is CAT equal to?', ['60', '54', '48', '72'], 0, 'Product of letter ranks: C(3) × A(1) × T(20) = 60.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-05', 'Opposite & Position Coding', 'medium', 'If KING is coded as TMPR, how is MIND coded?', ['WMRN', 'WNRM', 'WMRP', 'VMQN'], 0, 'Take Sum-27 opposite of each letter and reverse order: K-I-N-G -> P-R-M-T -> TMPR. M-I-N-D -> N-R-M-W -> WMRN.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-06', 'Opposite & Position Coding', 'medium', 'If RED is coded as 27 and BLUE is coded as 40, how is GREEN coded?', ['49', '51', '45', '53'], 0, 'Forward rank sums: R(18)+E(5)+D(4)=27; B(2)+L(12)+U(21)+E(5)=40 -> G(7)+R(18)+E(5)+E(5)+N(14) = 49.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-07', 'Opposite & Position Coding', 'medium', 'If CAT = 72 and DOG = 78, what is BAT equal to?', ['69', '72', '46', '23'], 0, 'Multiply forward rank sum by 3: C+A+T=24 (72), D+O+G=26 (78) -> BAT = 23 × 3 = 69.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-08', 'Opposite & Position Coding', 'hard', 'If LATE is coded as 3125 (digit reduction of L=12->3, A=1, T=20->2, E=5), how is LAMP coded?', ['3147', '3137', '3247', '2147'], 0, 'Digit-sum reduction per letter: L(1+2=3), A(1), M(1+3=4), P(1+6=7) -> 3147.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-09', 'Opposite & Position Coding', 'hard', 'If FAN = 42 and PEN = 70, what is SUN equal to?', ['108', '104', '112', '54'], 0, 'Multiply forward rank sum by 2: S(19)+U(21)+N(14) = 54 -> 54 × 2 = 108.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-10', 'Opposite & Position Coding', 'hard', 'If D = 4 and COVER = 63, find BASIS:', ['50', '49', '54', '55'], 0, 'B(2)+A(1)+S(19)+I(9)+S(19) = 50 (C+O+V+E+R = 3+15+22+5+18 = 63).', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-11', 'Opposite & Position Coding', 'easy', 'If AT = 23 and CAT = 27 (rank sum + word length), what is DOG?', ['26', '29', '28', '30'], 1, 'D(4)+O(15)+G(7) + 3 letters = 26 + 3 = 29.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-12', 'Opposite & Position Coding', 'medium', 'If AC = 2 and BOY = 14, how is WORD coded?', ['14', '16', '15', '18'], 2, 'Average letter rank = (Rank Sum) ÷ Letters: (23+15+18+4) ÷ 4 = 60 ÷ 4 = 15.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-13', 'Opposite & Position Coding', 'medium', 'If CAKE = 8 and GOLD = 8, what is the code for STAR?', ['58', '54', '57', '56'], 3, '(Consonant Rank Sum) - (Vowel Rank Sum): (S19+T20+R18) - A(1) = 57 - 1 = 56.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-14', 'Opposite & Position Coding', 'medium', 'If CAT is coded as WYF, how is DOG coded?', ['WLT', 'VKS', 'UKS', 'VLT'], 1, 'Take 27-complement opposite then subtract 1: D->W-1=V, O->L-1=K, G->T-1=S -> VKS.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-15', 'Opposite & Position Coding', 'easy', 'If CAT is coded as 24-26-7, how is PEN coded?', ['11-21-13', '11-22-14', '11-22-13', '12-22-13'], 2, 'Reverse rank (27 - R) per letter: P(27-16=11), E(27-5=22), N(27-14=13) -> 11-22-13.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-16', 'Opposite & Position Coding', 'medium', 'If AB = 5 and BC = 13, what is DE equal to?', ['39', '41', '45', '35'], 1, 'Sum of squares of forward ranks: D(4)² + E(5)² = 16 + 25 = 41.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-17', 'Opposite & Position Coding', 'hard', 'If GO = 30 and BAT = 55, what is SUN coded as?', ['27', '25', '23', '24'], 3, '(Reverse Rank Sum) - Letter Count: (8+6+13) - 3 = 27 - 3 = 24.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-18', 'Opposite & Position Coding', 'hard', 'If ROAD is coded as LIWZ, how is PLAY coded?', ['OKZB', 'KOZB', 'OKBZ', 'KOBZ'], 2, 'Take Sum-27 opposite of each letter (P->K, L->O, A->Z, Y->B) then swap adjacent pairs -> OKBZ.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-19', 'Opposite & Position Coding', 'hard', 'If STAR is coded as HUBI, how is PLAN coded?', ['KMBM', 'KMBN', 'KMBP', 'LMBM'], 0, 'Outer letters convert to Sum-27 opposites (P->K, N->M); middle two shift +1 (L->M, A->B) -> KMBM.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('op-q-20', 'Opposite & Position Coding', 'hard', 'If CAT = 65 and BAD = 16, how is DOG coded?', ['54', '56', '55', '52'], 2, 'Positional weighted sum (1×L₁ + 2×L₂ + 3×L₃): 1(4) + 2(15) + 3(7) = 4 + 30 + 21 = 55.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
];

export const OPPOSITE_POSITION_PYQS: PYQItem[] = [
  buildPYQ('op-pyq-01', 'SSC CGL Tier-1', 2023, 'If "GO" is coded as 32 and "SHE" is coded as 49, then "SOME" will be coded as:', ['56', '58', '62', '64'], 0, 'Sum of reverse ranks (27-R): S(8)+O(12)+M(14)+E(22) = 56.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('op-pyq-02', 'SSC CHSL', 2022, 'If "BOOK" is coded as "YLLP", how will "READ" be coded?', ['IVZW', 'IVZX', 'IUZW', 'JVZW'], 0, 'Sum-27 opposites straight down: R->I, E->V, A->Z, D->W -> IVZW.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('op-pyq-03', 'RRB NTPC', 2021, 'If Z = 52 and ACT = 48, then BAT will be equal to:', ['46', '39', '41', '44'], 0, 'Double each forward rank (2×sum): Z(26)×2=52; (1+3+20)×2=48; BAT = (2+1+20)×2 = 46.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('op-pyq-04', 'SSC CGL Tier-1', 2022, 'If "WORK" is coded as "4-12-9-16", how is "DONE" coded?', ['23-12-13-22', '23-12-14-22', '22-12-13-22', '23-11-13-22'], 0, 'Each letter prints its reverse rank (27 - fwd): D(23)-O(12)-N(13)-E(22).', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('op-pyq-05', 'SSC CGL Tier-1', 2023, 'If "MASTER" is coded as "NZHGVI", how will "GARDEN" be coded?', ['TZIWUN', 'TZIWVM', 'SZIWVM', 'TZJWVM'], 1, 'Direct 27-complement opposites: G(7)->T(20), A(1)->Z(26), R(18)->I(9), D(4)->W(23), E(5)->V(22), N(14)->M(13) -> TZIWVM.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('op-pyq-06', 'SSC CHSL', 2023, 'If A = 2, M = 26, and Z = 52, then BET = ?', ['44', '50', '54', '58'], 2, 'Each letter rank is doubled: B(4) + E(10) + T(40) = 54.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('op-pyq-07', 'RRB NTPC', 2022, 'If "RED" is coded as "6-7-20", how will "GREEN" be coded?', ['16-7-7-20-8', '16-7-7-20-9', '9-20-7-7-16', '16-7-8-20-9'], 1, 'Reverse the word then print (Rank + 2): N(16)-E(7)-E(7)-R(20)-G(9).', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('op-pyq-08', 'UPSC CSAT', 2021, 'If ZERO = 64 and ONE = 34, what is TWO equal to?', ['54', '56', '60', '58'], 3, 'Forward EJOTY rank sum: T(20) + W(23) + O(15) = 58.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability', 'upsc-csat']),
  buildPYQ('op-pyq-09', 'SSC MTS', 2022, 'If "GLOW" is coded as "TOLD", how is "HIGH" coded?', ['SRST', 'RSTS', 'SRTS', 'STSR'], 2, 'Straight Sum-27 opposite per letter: H->S, I->R, G->T, H->S -> SRTS.', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability']),
  buildPYQ('op-pyq-10', 'IBPS PO Prelims', 2021, 'If "MACHINE" is coded as "19-7-9-14-15-20-11", how is "DANGER" coded?', ['10-7-20-13-11-23', '10-7-20-13-11-24', '11-7-20-13-11-24', '10-8-20-13-11-24'], 1, 'Each forward rank increases by +6: D(10)-A(7)-N(20)-G(13)-E(11)-R(24).', ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability', 'ibps-po']),
];

// =============================================================================
// 3. NUMBER & SYMBOL CODING
// =============================================================================

export const NUMBER_SYMBOL_SEQUENCES: VisualSequence[] = [
  {
    id: 'nsy-hook',
    type: 'concept_hook',
    title: 'Number & Symbol Coding',
    subtitle: 'Direct Table vs Algorithmic Rules',
    content: {
      heroStatement: 'Check whether repeated sample letters keep the exact same symbol/digit before doing math.',
      explanation: 'Two sample clues like ROSE = 6821 and CHAIR = 73456 directly hand you a 1-to-1 lookup dictionary.',
      interactiveParts: [
        { label: 'Direct Dictionary', text: 'Same letter in 2 clues -> identical digit/symbol', role: 'Instant Copy' },
        { label: 'Word-Metric Rule', text: 'Length, vowel count, or letter-rank array', role: 'Formula Code' },
      ],
    },
  },
  {
    id: 'nsy-all-cases',
    type: 'relationship_viz',
    title: 'All 4 Number-Symbol Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any model to recognize whether you need Lookup Copy or Rank Math.',
      caseExplorer: {
        title: '4 Number & Symbol Archetypes',
        cases: [
          {
            id: 'nsy-dir',
            label: 'Direct Digit/Symbol Substitution',
            badge: 'Fastest Solve',
            rule: 'Every letter appearing in the target word is borrowed directly from the two given clue words.',
            example: 'WORK = 4%9#, LEAF = 3$7@ -> WEAR borrows 4, $, 7, 9.',
            caution: 'Verify repeated letters first: if "O" in GOOD = 5667, Direct Lookup is confirmed.',
            color: 'emerald',
          },
          {
            id: 'nsy-str',
            label: 'Concatenated Rank / Reverse',
            badge: 'Long Integer',
            rule: 'Write rank (or 27-R) of every letter concatenated without dashes.',
            example: 'GO -> 715 or 2012; BOY -> 21525.',
            caution: 'Split long digit codes into pairs (01-26) from left or right.',
            color: 'blue',
          },
          {
            id: 'nsy-mix',
            label: 'Count + Symbol Formula',
            badge: 'IBPS New Pattern',
            rule: 'IBPS codes blend a letter shift, word length, and symbol representing first/last letter class.',
            example: 'Total Letters + Constant, or Last Letter -> Symbol, First Letter + 1.',
            caution: 'Compare two words of the SAME length or SAME first letter to isolate each component.',
            color: 'coral',
          },
          {
            id: 'nsy-inv',
            label: 'Doubled / Halved Digits',
            badge: 'Single Letter',
            rule: 'Rank × 2 or (Rank + 1) per letter mapped cleanly.',
            example: 'BAD -> 428 (each rank multiplied by 2: 2×2=4, 1×2=2, 4×2=8).',
            caution: 'Check if small ranks (B=2, A=1, D=4) map to tiny multiples (4, 2, 8).',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'nsy-formula',
    type: 'formula_rule',
    title: 'Direct Lookup vs Metric Check',
    subtitle: 'First-Glance Filter',
    content: {
      heroStatement: 'Confirm whether every target letter lives inside the given clue words',
      governingFormula: '\\text{Letters}(\\text{Target}) \\subseteq \\text{Letters}(\\text{Clue}_1 \\cup \\text{Clue}_2) \\implies \\text{Test Direct Copy First!}',
      formulaVariables: [
        { symbol: 'Repeat Test', meaning: 'Duplicate letters (E-E, O-O) yielding duplicate digits confirm Direct Lookup immediately' },
        { symbol: 'Mismatch?', meaning: 'If digits differ for the same letter, switch to Rank Concatenation or Shift-Sum' },
      ],
      whenToUse: 'All 2-clue and 3-clue symbol/digit puzzles.',
      whenNotToUse: 'If target introduces a brand-new letter NOT present in any clue, it CANNOT be direct lookup.',
      simpleExample: 'ROSE=6821, CHAIR=73456, PREACH=961473 -> SEARCH copies S(2)E(1)A(4)R(6)C(7)H(3)',
    },
  },
  {
    id: 'nsy-comparison',
    type: 'comparison',
    title: 'IBPS Length-Symbol Coding',
    subtitle: 'Isolate Each Slot',
    content: {
      heroStatement: 'Decode IBPS Number, Symbol, and Letter slots one column at a time across sentences.',
      comparisonLeft: {
        title: 'Number Slot Mechanics',
        status: 'positive',
        items: [
          'Total letters in word (e.g., 4, 5, 6)',
          'Total consonants or vowels in word',
          'Sum of 1st and last letter ranks',
        ],
      },
      comparisonRight: {
        title: 'Symbol & Letter Mechanics',
        status: 'negative',
        items: [
          'Symbol maps to first letter or word length parity',
          'Letter slot = First letter +2 or Last letter opposite',
          'Matches two words sharing same count',
        ],
      },
    },
  },
  {
    id: 'nsy-worked',
    type: 'worked_example',
    title: 'Solved Direct Lookup Puzzle',
    subtitle: 'SSC Classic',
    content: {
      exampleProblem: {
        statement: 'If GIVE is coded as 51@© and BAT is coded as 924, how is GATE coded?',
        steps: [
          { stepNumber: 1, title: 'Confirm Target Subset', explanation: 'G, A, T, E all appear inside GIVE + BAT.' },
          { stepNumber: 2, title: 'Copy Positional Codes', explanation: 'G->5, A->2, T->4, E->©.', takeaway: 'Direct copy saves rank math!' },
        ],
        finalAnswer: '524©',
      },
    },
  },
  {
    id: 'nsy-recall',
    type: 'active_recall',
    title: 'Subset Check Recall',
    subtitle: 'Speed Rule',
    content: {
      recallChallenge: {
        prompt: 'Direct Substitution Boundary Test',
        question: 'Clues: "PEN = 753" and "INK = 839". Why can "BOX" NOT be Direct Substitution?',
        answer: 'Target letters are not inside the clues',
        explanation: 'B, O, and X do not appear anywhere in PEN or INK—rank arithmetic is required.',
      },
    },
  },
  {
    id: 'nsy-summary',
    type: 'concept_summary',
    title: 'Number & Symbol Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Verify Direct Copy Before Rank Concatenation',
        governingRule: 'Check target-letter subset membership + duplicate-letter matching first.',
        importantExample: 'MICE = $#@% , ROSE = *!&% -> E=% confirms direct positional dictionary.',
        keyTakeaway: 'Never spend time counting EJOTY ranks on a Direct Substitution table.',
      },
    },
  },
];

export const NUMBER_SYMBOL_TASKS: InteractiveTaskItem[] = [
  {
    id: 'nsy-task-1',
    type: 'match',
    title: 'Match Clue to Encoding Rule',
    instructions: 'Pair each sample clue with its underlying encoding law.',
    data: {
      matchPairs: [
        { id: 'nsyt1', left: 'GIVE=51@#, BAT=924 -> GATE=524#', right: 'Direct Positional Dictionary' },
        { id: 'nsyt2', left: 'BOY = 21525', right: 'EJOTY Rank Concatenation' },
        { id: 'nsyt3', left: 'CAT = 6240 (×2 per rank)', right: 'Doubled Positional Array' },
        { id: 'nsyt4', left: '"work" = 4@P (len + sym + shift)', right: 'IBPS Metric-Symbol Pattern' },
      ],
      explanation: 'Match digit/symbol length against word length before summing.',
    },
  },
  {
    id: 'nsy-task-2',
    type: 'fill_missing',
    title: 'Direct Dictionary Lookup',
    instructions: 'Given HOME = 2541, SHOP = 8256, WORK = 9573, find SMOKE:',
    data: {
      sentenceWithBlank: 'S(8) M(4) O(5) K(3) E(1) = [ ___ ]',
      missingOptions: [
        { id: 'nsyt2-o1', text: '85431', isCorrect: false },
        { id: 'nsyt2-o2', text: '84531', isCorrect: true },
        { id: 'nsyt2-o3', text: '84351', isCorrect: false },
        { id: 'nsyt2-o4', text: '82531', isCorrect: false },
      ],
      explanation: 'Shared letters verify O=5, H=2, so S=8, M=4, O=5, K=3, E=1 -> 84531.',
    },
  },
  {
    id: 'nsy-task-3',
    type: 'ordering',
    title: 'Sequence Direct-Lookup Workflow',
    instructions: 'Order the checks to solve any Symbol/Digit Coding puzzle cleanly:',
    data: {
      stepsToOrder: [
        { id: 'nsyi1', text: 'Check whether every target letter exists in sample words', correctOrder: 1 },
        { id: 'nsyi2', text: 'Verify repeating letters share identical digits/symbols', correctOrder: 2 },
        { id: 'nsyi3', text: 'Copy positional matches when consistent', correctOrder: 3 },
        { id: 'nsyi4', text: 'Switch to EJOTY rank arrays only if direct lookup fails', correctOrder: 4 },
      ],
      explanation: 'Subset + duplicate consistency checks resolve direct dictionaries in 5 seconds.',
    },
  },
  {
    id: 'nsy-task-4',
    type: 'fill_missing',
    title: 'Verify Duplicate Consistency',
    instructions: 'In BOOK -> 5##2, which letter unambiguously maps to symbol "#" ?',
    data: {
      sentenceWithBlank: 'Duplicate middle letters reveal # = [ ___ ]',
      missingOptions: [
        { id: 'nsyt4-o1', text: 'B', isCorrect: false },
        { id: 'nsyt4-o2', text: 'K', isCorrect: false },
        { id: 'nsyt4-o3', text: 'O', isCorrect: true },
        { id: 'nsyt4-o4', text: 'Not unique', isCorrect: false },
      ],
      explanation: 'Only letter O repeats in positions 2 & 3, matching ## directly.',
    },
  },
];

export const NUMBER_SYMBOL_PRACTICE: CodingSeedQuestion[] = [
  buildQuestion('nsy-q-01', 'Number & Symbol Coding', 'easy', 'If ROSE is coded as 6821, CHAIR as 73456, and PREACH as 961473, what is the code for SEARCH?', ['214673', '241673', '214763', '216473'], 0, 'Direct lookup: S=2, E=1, A=4, R=6, C=7, H=3 -> 214673.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-02', 'Number & Symbol Coding', 'easy', 'If BRAIN is coded as * % ÷ # × and TIER is coded as $ # + %, how is RENT coded?', ['% + × $', '% # × $', '% + ÷ $', '+ % × $'], 0, 'Consistent R=% and I=# confirm direct mapping: R=%, E=+, N=×, T=$ -> % + × $.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-03', 'Number & Symbol Coding', 'easy', 'If ACE = 1-3-5 and BED = 2-5-4, how is JADE coded?', ['10-1-4-5', '10-1-5-4', '9-1-4-5', '11-1-4-5'], 0, 'Direct EJOTY ranks joined by hyphens: J(10)-A(1)-D(4)-E(5).', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-04', 'Number & Symbol Coding', 'medium', 'If DEAR is coded as 7@5# and BEAD is coded as 8@57, how is BRED coded?', ['8#@7', '8@#7', '7#@8', '8#57'], 0, 'Consistent D=7 confirms direct copy: B=8, R=#, E=@, D=7 -> 8#@7.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-05', 'Number & Symbol Coding', 'medium', 'If FAN is coded as 12-2-28 (each rank × 2), how is CAP coded?', ['6-2-32', '6-2-30', '3-1-16', '6-4-32'], 0, 'Double each EJOTY rank: C(3×2=6), A(1×2=2), P(16×2=32) -> 6-2-32.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-06', 'Number & Symbol Coding', 'medium', 'If WORK is coded as 4-12-9-16 (reverse ranks), how is LAMP coded?', ['15-26-14-11', '15-25-14-11', '14-26-14-11', '15-26-13-11'], 0, 'Subtract each rank from 27: L(27-12=15), A(27-1=26), M(27-13=14), P(27-16=11) -> 15-26-14-11.', ['number-and-position-coding', 'number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-07', 'Number & Symbol Coding', 'medium', 'If PALE is coded as 2134 and EARTH as 41590, how is PEARL coded?', ['24153', '24135', '25143', '24351'], 0, 'Shared E=4, A=1 verify direct copy: P=2, E=4, A=1, R=5, L=3 -> 24153.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-08', 'Number & Symbol Coding', 'hard', 'If "make good tea" encodes length as digits and first-letter+1 as letter: make -> 4N, good -> 4H, tea -> 3U. How is "coffee" coded?', ['6D', '5D', '6E', '6P'], 0, 'Length = 6; First letter c + 1 = d (D) -> 6D.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-09', 'Number & Symbol Coding', 'hard', 'If FACE is coded as 6135 and HEAD as 8514, what is the code for BAD?', ['214', '314', '215', '124'], 0, 'Single-digit ranks concatenated directly: B(2), A(1), D(4) -> 214.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-10', 'Number & Symbol Coding', 'hard', 'If RAIN is coded as 8$%6 and MORE is coded as 7#8@, how is REMAIN coded?', ['8@7$%6', '8@7%$6', '8#7$%6', '7@8$%6'], 0, 'R=8 matches both clues -> E=@, M=7, A=$, I=%, N=6 -> 8@7$%6.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-11', 'Number & Symbol Coding', 'easy', 'If WORK is coded as 5%9# and KITE as #2@4, how is WORE coded?', ['5%9#', '5%94', '59%4', '5@94'], 1, 'Consistent K=# confirms direct lookup: W=5, O=%, R=9, E=4 -> 5%94.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-12', 'Number & Symbol Coding', 'medium', 'If "fast" = 4@S, "run" = 3#M, and "code" = 4@D (length, @ even/# odd, last letter - 1), how is "planet" coded?', ['6#S', '6@T', '6@S', '5@S'], 2, '6 letters (even -> @), last letter t(20) - 1 = S -> 6@S.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-13', 'Number & Symbol Coding', 'medium', 'If vowels A=1, E=2, I=3, O=4, U=5 while consonants keep their 1..26 rank (BAT = 2-1-20, PEN = 16-2-14), how is KITE coded?', ['11-9-20-5', '11-3-20-5', '10-3-20-2', '11-3-20-2'], 3, 'K=11, I=3 (vowel #3), T=20, E=2 (vowel #2) -> 11-3-20-2.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-14', 'Number & Symbol Coding', 'easy', 'If STAR is coded as 5$*2 and TORN as $82@, how is SNORT coded?', ['5@82$', '58@2$', '@582$', '5@28$'], 0, 'Direct lookup (T=$, R=2 match both): S=5, N=@, O=8, R=2, T=$ -> 5@82$.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-15', 'Number & Symbol Coding', 'medium', 'If BAD is coded as 103 and CAT as 2019 (each rank - 1), how is FACE coded?', ['6135', '5124', '5024', '5034'], 2, 'Zero-indexed ranks (A=0..Z=25): F(5)A(0)C(2)E(4) -> 5024.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-16', 'Number & Symbol Coding', 'hard', 'In a sentence metric rule: "smart work" -> "5#S 4@W" (length, # odd / @ even, capital 1st letter), how is "bright lamp" coded?', ['6#B 4@L', '6@B 4@L', '6@T 4@P', '5@B 4@L'], 1, '"bright" has 6 letters (@) starting B -> 6@B; "lamp" has 4 (@) starting L -> 4@L.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-17', 'Number & Symbol Coding', 'medium', 'If PEAR is coded as 4729 and LATE as 3257, how is TRAP coded?', ['5942', '5294', '5974', '5924'], 3, 'Consistent A=2 and E=7 verify direct mapping: T=5, R=9, A=2, P=4 -> 5924.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-18', 'Number & Symbol Coding', 'hard', 'If even ranks halve (R/2) and odd ranks double (R×2), e.g., BAD = 1-2-2, how is CAT coded?', ['6-2-20', '3-2-10', '6-2-10', '6-1-10'], 2, 'C(3 odd -> 6), A(1 odd -> 2), T(20 even -> 10) -> 6-2-10.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-19', 'Number & Symbol Coding', 'easy', 'If GOLD is coded as %9#4 and DONE as 49@3, how is OLD coded?', ['94#', '9#4', '#94', '9@4'], 1, 'D=4, O=9 match both clues directly -> O=9, L=#, D=4 -> 9#4.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('nsy-q-20', 'Number & Symbol Coding', 'hard', 'If MAN is coded as 314 and BOY as 255 (unit digit of each rank), how is LION coded?', ['2955', '2854', '2954', '1954'], 2, 'L(12->2), I(9->9), O(15->5), N(14->4) -> 2954.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
];

export const NUMBER_SYMBOL_PYQS: PYQItem[] = [
  buildPYQ('nsy-pyq-01', 'SSC CGL Tier-1', 2022, 'If "E" = 5 and "PEN" = 35, what is "PAGE" coded as?', ['29', '28', '36', '27'], 0, 'Forward rank sum: P(16)+A(1)+G(7)+E(5) = 29.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('nsy-pyq-02', 'IBPS Clerk Prelims', 2022, 'If "GONE" is coded as "5@2#" and "NEAR" as "2#7$", how is "ANGER" coded?', ['725#$', '72#$5', '527#$', '7@5#$'], 0, 'Shared N=2 and E=# verify direct positional mapping: A=7, N=2, G=5, E=#, R=$ -> 725#$.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability', 'ibps-po']),
  buildPYQ('nsy-pyq-03', 'RRB NTPC', 2021, 'If PAINT is coded as 74128 and EXCEL as 93596, how will ACCEPT be coded?', ['455978', '544978', '455879', '455987'], 0, 'Consistent E=9, C=5 confirm direct copy: A=4, C=5, C=5, E=9, P=7, T=8 -> 455978.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('nsy-pyq-04', 'SSC CHSL', 2023, 'If "MOST" is coded as "13-15-19-20", how is "LIST" coded?', ['12-9-19-20', '12-8-19-20', '11-9-19-20', '12-9-18-20'], 0, 'EJOTY ranks directly: L(12)-I(9)-S(19)-T(20).', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('nsy-pyq-05', 'SSC CGL Tier-1', 2023, 'If DRIVER = 12, PEDESTRIAN = 20, and ACCIDENT = 16, then CAR = ?', ['3', '6', '8', '9'], 1, 'Double the number of letters in the word: CAR has 3 letters -> 3 × 2 = 6.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('nsy-pyq-06', 'IBPS PO Mains', 2022, 'If "STOP" = "%9*4", "ROSE" = "#*%$", and "MOST" = "7*%9", how is "STORE" coded?', ['%9#*$ ', '%*9#$', '%9*#$', '9%*$#'], 2, 'Consistent S=%, T=9, O=* across clues -> R=#, E=$ -> STORE = %9*#$.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability', 'ibps-po']),
  buildPYQ('nsy-pyq-07', 'RRB NTPC', 2022, 'If "LIGHT" is coded as 12345 and "THIN" as 5427, how is "HINT" coded?', ['4257', '4275', '4725', '2475'], 1, 'Shared T=5, H=4, I=2 confirm direct substitution -> H(4)I(2)N(7)T(5) -> 4275.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('nsy-pyq-08', 'SSC CHSL', 2022, 'If "HOTEL" is coded as 12, how will "LAMB" be coded?', ['10', '28', '7', '14'], 2, 'Average letter rank = (Rank Sum) ÷ Letters: HOTEL=(8+15+20+5+12)/5 = 12; LAMB=(12+1+13+2)/4 = 28/4 = 7.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('nsy-pyq-09', 'UPSC CSAT', 2021, 'If RAM is coded as 18-1-13 and SITA as 19-9-20-1, how is GITA coded?', ['7-8-20-1', '6-9-20-1', '8-9-20-1', '7-9-20-1'], 3, 'Hyphen-separated 1..26 alphabet ranks: G(7)-I(9)-T(20)-A(1).', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability', 'upsc-csat']),
  buildPYQ('nsy-pyq-10', 'SSC MTS', 2023, 'If BOOK = 43 and PEN = 35, what is the code for COPY?', ['57', '59', '61', '55'], 1, 'Forward rank sum: C(3) + O(15) + P(16) + Y(25) = 59.', ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability']),
];

// =============================================================================
// 4. SUBSTITUTION & SENTENCE CODING
// =============================================================================

export const SUBSTITUTION_SENTENCE_SEQUENCES: VisualSequence[] = [
  {
    id: 'ss-hook',
    type: 'concept_hook',
    title: 'Substitution & Sentence Coding',
    subtitle: 'Set Intersection & One-Step Alias',
    content: {
      heroStatement: 'Code words in sentence coding are NEVER aligned left-to-right; find common words across two lines.',
      explanation: 'And in Chain Substitution ("X is called Y"), always answer in reality first, then take ONE step forward.',
      interactiveParts: [
        { label: 'Sentence Coding', text: 'Intersect pairs of sentences to isolate common tokens', role: 'Elimination Grid' },
        { label: 'Alias Substitution', text: 'Truth -> Alias (never walk 2 steps down the chain!)', role: '1-Hop Shift' },
      ],
    },
  },
  {
    id: 'ss-all-cases',
    type: 'relationship_viz',
    title: 'All 3 Substitution Models',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect all 3 sentence and alias coding patterns asked across CSAT, SSC & Banking.',
      caseExplorer: {
        title: '3 Substitution Patterns',
        cases: [
          {
            id: 'ss-inter',
            label: 'Common-Word Sentence Elimination',
            badge: 'IBPS 5-Marker',
            rule: 'Compare Statement 1 and Statement 2; cancel identical words & identical cipher tokens.',
            example: '"sky is blue" (481), "blue deep water" (246) -> shared "blue" = 4.',
            caution: 'Never assume the 1st English word uses the 1st code token.',
            color: 'blue',
          },
          {
            id: 'ss-either',
            label: '"Either / Or" Unresolved Pairs',
            badge: 'Banking Trap',
            rule: 'When two words ONLY ever appear together in the same single line, their codes remain an Either/Or pair.',
            example: '"very hot" appears nowhere else -> code is either "ka" or "pa" (Cannot Be Determined individually).',
            caution: 'Always look for an "Either X or Y" option before forcing a guess!',
            color: 'coral',
          },
          {
            id: 'ss-chain',
            label: '"X is called Y" / "X means Y"',
            badge: '1-Hop Reality',
            rule: 'For "X is called Y": identify reality (Red) -> take word after "is called" (Yellow). For "X means Y", keep directional attention!',
            example: '"Blue is called Green, Green is called Yellow" -> Grass color (Green) is called Yellow.',
            caution: 'Do NOT chain multiple hops ("Yellow -> Pink -> Orange"); stop after ONE call!',
            color: 'emerald',
          },
        ],
      },
    },
  },
  {
    id: 'ss-formula',
    type: 'formula_rule',
    title: 'Two-Direction Alias Disambiguation Law',
    subtitle: 'Never Confuse "Called" vs "Means"',
    content: {
      heroStatement: 'English phrasing decides whether you jump forward OR backward along the alias link',
      governingFormula: '\\text{"A is called B"} \\implies \\text{Fact A} \\to B \\quad\\Big|\\quad \\text{"A means B"} \\implies \\text{B} \\leftarrow A',
      formulaVariables: [
        { symbol: 'is called', meaning: 'Replace the true object name with the word immediately to its RIGHT' },
        { symbol: 'means', meaning: '"Pencil means Pen, Pen means Book" -> to write with Pen, look LEFT to Pencil!' },
      ],
      whenToUse: 'Every chain word-substitution riddle in SSC and RRB exams.',
      whenNotToUse: 'In multi-sentence "ki la po" codes, order does not apply at all—use word overlap.',
      simpleExample: '"Pen is called Pencil" -> sign with Pencil. "Pencil means Pen" -> sign with Pencil.',
    },
  },
  {
    id: 'ss-comparison',
    type: 'comparison',
    title: 'Ordered Code vs Jumbled Set',
    subtitle: 'IBPS Chinese Coding',
    content: {
      heroStatement: 'Intersect three statements in 15 seconds to eliminate 100% of positional errors.',
      comparisonLeft: {
        title: 'Intersection Protocol (Use)',
        status: 'positive',
        items: [
          'Cancel intersecting words across pairs first',
          'Subtract known codes from remaining words',
          'Mark residual twins cleanly as "Either X or Y"',
        ],
      },
      comparisonRight: {
        title: 'Common Mistakes (Avoid)',
        status: 'negative',
        items: [
          'Assuming Word 1 = Code 1 by column',
          'Forcing a single answer on paired unknowns',
          'Ignoring repeating words in 3rd sentence',
        ],
      },
    },
  },
  {
    id: 'ss-worked',
    type: 'worked_example',
    title: 'Solved 3-Statement Chinese Coding',
    subtitle: 'IBPS PO Speed Method',
    content: {
      exampleProblem: {
        statement: '"good morning tea" = 123, "morning hot cup" = 345, "good hot day" = 246. Find code for "day":',
        steps: [
          { stepNumber: 1, title: 'Intersect Lines (1) & (3), (2) & (3)', explanation: '"good" = 2; "hot" = 4.' },
          { stepNumber: 2, title: 'Subtract Known Tokens in Line (3)', explanation: 'Remaining word "day" maps to 6.', takeaway: 'Eliminate everything EXCEPT your target word!' },
        ],
        finalAnswer: '6',
      },
    },
  },
  {
    id: 'ss-recall',
    type: 'active_recall',
    title: 'Chain Alias Recall',
    subtitle: 'Tricky Phrasing Check',
    content: {
      recallChallenge: {
        prompt: 'One-Hop "Is Called" Check',
        question: '"Sky is called Sea, Sea is called Water, Water is called Air." Where do birds fly?',
        answer: 'Sea',
        explanation: 'Fact = Sky -> Sky is called Sea (take strictly one forward hop).',
      },
    },
  },
  {
    id: 'ss-summary',
    type: 'concept_summary',
    title: 'Substitution Summary',
    subtitle: 'Quick Revision',
    content: {
      summaryData: {
        mainConcept: 'Set Intersection for Sentences | 1-Hop Shift for Aliases',
        governingRule: 'Intersect shared words across sentences; keep reality + 1 forward hop for "is called" chains.',
        importantExample: 'Both lines share ONLY "blue" & code "pa" -> blue = pa.',
        keyTakeaway: 'Focus ONLY on intersecting statements that contain your target word.',
      },
    },
  },
];

export const SUBSTITUTION_SENTENCE_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ss-task-1',
    type: 'match',
    title: 'Match Rule to Coding Clue',
    instructions: 'Pair each phrasing clue with its solving deduction.',
    data: {
      matchPairs: [
        { id: 'sst1', left: '"X is called Y"', right: 'Real answer shifts right (+1 hop)' },
        { id: 'sst2', left: '"X means Y"', right: 'Real answer shifts left (-1 hop)' },
        { id: 'sst3', left: '2 lines share 1 word & 1 code', right: 'Unique exact match' },
        { id: 'sst4', left: '2 words stay paired in 1 line only', right: 'Either / Or pair' },
      ],
      explanation: 'Distinguish "is called" (+1) from "means" (-1) before picking an answer.',
    },
  },
  {
    id: 'ss-task-2',
    type: 'fill_missing',
    title: '3-Line Code Elimination',
    instructions: 'If "red flower bloom" = 479, "flower is white" = 725, "white rose bloom" = 598, find code for "rose":',
    data: {
      sentenceWithBlank: 'flower=7, bloom=9, white=5 -> remaining word "rose" = [ ___ ]',
      missingOptions: [
        { id: 'sst2-o1', text: '5', isCorrect: false },
        { id: 'sst2-o2', text: '9', isCorrect: false },
        { id: 'sst2-o3', text: '8', isCorrect: true },
        { id: 'sst2-o4', text: '2', isCorrect: false },
      ],
      explanation: 'Line 1&2 share flower=7; 1&3 share bloom=9; 2&3 share white=5 -> "rose" = 8.',
    },
  },
  {
    id: 'ss-task-3',
    type: 'conclusion_validation',
    title: 'Determine Unique vs Ambiguous',
    instructions: 'Evaluate: "clean room now" = pa ki tu AND "clean desk" = ki lo.',
    data: {
      statementContext: '"clean room now" = pa ki tu | "clean desk" = ki lo',
      conclusions: ['I. "clean" = ki and "desk" = lo', 'II. "room" stays either pa or tu'],
      options: [
        { id: 'sst3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'sst3-o2', text: 'Both I and II follow', isCorrect: true },
        { id: 'sst3-o3', text: 'Only Conclusion II', isCorrect: false },
        { id: 'sst3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Only "clean" intersects; "room" and "now" have no 3rd clue so they form an Either/Or pair.',
    },
  },
  {
    id: 'ss-task-4',
    type: 'fill_missing',
    title: 'Watch "Means" vs "Is Called"',
    instructions: '"If Pen means Pencil, Pencil means Eraser, Eraser means Sharpener", what word stands for the tool that erases pencil marks?',
    data: {
      sentenceWithBlank: 'Word that MEANS Eraser is [ ___ ]',
      missingOptions: [
        { id: 'sst4-o1', text: 'Sharpener', isCorrect: false },
        { id: 'sst4-o2', text: 'Pencil', isCorrect: true },
        { id: 'sst4-o3', text: 'Pen', isCorrect: false },
        { id: 'sst4-o4', text: 'Eraser', isCorrect: false },
      ],
      explanation: 'In "Pencil means Eraser", the symbol "Pencil" stands for the tool Eraser.',
    },
  },
];

export const SUBSTITUTION_SENTENCE_PRACTICE: CodingSeedQuestion[] = [
  buildQuestion('ss-q-01', 'Substitution & Sentence Coding', 'easy', 'If White is called Blue, Blue is called Red, Red is called Yellow, Yellow is called Green, what would be the colour of Human Blood?', ['Yellow', 'Red', 'Blue', 'Green'], 0, 'Blood is Red; Red is called Yellow (1 hop forward).', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-02', 'Substitution & Sentence Coding', 'easy', 'If "sky is clear" = 357 and "clear blue sky" = 579, what is the code for "blue"?', ['9', '5', '7', '3'], 0, 'Shared words "sky" and "clear" match 5 and 7 -> remaining "blue" = 9.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-03', 'Substitution & Sentence Coding', 'easy', 'In a code: "nik ma de" means "he has gone", "de he pa" means "gone far away". Which code stands for "gone"?', ['de', 'ma', 'pa', 'nik'], 0, 'Only common word is "gone" and only common token is "de".', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-04', 'Substitution & Sentence Coding', 'medium', 'If "481" = "sky is blue", "246" = "sea is deep", "698" = "sea looks blue", find the digit for "looks":', ['9', '8', '6', '2'], 0, 'Line 1&2 -> is=4; Line 2&3 -> sea=6; Line 1&3 -> blue=8 -> in 698, "looks" = 9.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-05', 'Substitution & Sentence Coding', 'medium', 'If Sun is called Moon, Moon is called Star, Star is called Cloud, and Cloud is called Rain, what is Earth’s natural satellite called?', ['Star', 'Moon', 'Cloud', 'Sun'], 0, 'Earth’s natural satellite is the Moon; Moon is called Star.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-06', 'Substitution & Sentence Coding', 'medium', '"hot filtered coffee" = 123, "very hot day" = 356, "day and night" = 589. What is the code for "very"?', ['6', '5', '3', '8'], 0, 'Lines 1&2 -> hot=3; Lines 2&3 -> day=5; remaining in "very hot day" (356) gives very = 6.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-07', 'Substitution & Sentence Coding', 'medium', 'If "book is thick" = "la mo ki" and "bag is heavy" = "mo tu si", what CANNOT be determined uniquely from these two lines alone?', ['book', 'is', 'Neither book nor thick uniquely', 'heavy'], 2, 'Only "is" (mo) repeats; "book"/"thick" stay an unresolved la/ki pair.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-08', 'Substitution & Sentence Coding', 'hard', 'In a code: "pit na som" = "bring me water", "na jo tod" = "water is life", "tub od pit" = "give me toy", "jo lin kot" = "life and death". Find code for "is":', ['tod', 'na', 'jo', 'som'], 0, 'Line 1&2 -> water=na; Line 2&4 -> life=jo -> remaining in Line 2 ("water is life") gives is = tod.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-09', 'Substitution & Sentence Coding', 'hard', 'If "Finger means Toe", "Toe means Foot", "Foot means Thumb", "Thumb means Ankle", what do you wear a shoe on (Foot)?', ['Toe', 'Thumb', 'Finger', 'Foot'], 0, 'In "Toe means Foot", the code symbol for Foot is Toe.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-10', 'Substitution & Sentence Coding', 'hard', '"work hard daily" = "ka ti mu", "hard work pays" = "mu ka lo", "daily routine" = "ti zo". How is "pays routine" coded?', ['lo zo', 'ka zo', 'mu ti', 'lo ka'], 0, 'Line 1&3 -> daily=ti; remaining hard/work = ka/mu -> Line 2 gives pays = lo, Line 3 gives routine = zo -> lo zo.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-11', 'Substitution & Sentence Coding', 'medium', 'If "ice is cold" = "mi pa ka", "cold breeze blows" = "ka su to", and "warm breeze" = "su lo", what is the code for "ice"?', ['pa', 'mi', 'Either mi or pa', 'ka'], 2, 'cold=ka and breeze=su, but neither "ice" nor "is" repeats -> Either mi or pa.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-12', 'Substitution & Sentence Coding', 'easy', 'If "green forest tree" = 492, "tree gives shade" = 975, and "cool forest air" = 418, what digit stands for "green"?', ['9', '2', '4', '5'], 1, '1&2 -> tree=9; 1&3 -> forest=4 -> remaining word "green" = 2.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-13', 'Substitution & Sentence Coding', 'hard', 'If "Eye means Nose", "Nose means Ear", "Ear means Tongue", and "Tongue means Lips", which word represents the organ humans use to SMELL?', ['Nose', 'Ear', 'Tongue', 'Eye'], 3, 'In "Eye means Nose", the symbol "Eye" stands for Nose (smell).', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-14', 'Substitution & Sentence Coding', 'medium', 'If "Birds fly high" = "zo la ki", "High mountain peak" = "ki re mu", and "Reach mountain top" = "re du po", what is the code for "peak"?', ['re', 'mu', 'ki', 'du'], 1, 'high=ki (1&2), mountain=re (2&3) -> remaining word "peak" in Line 2 = mu.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-15', 'Substitution & Sentence Coding', 'easy', 'If "519" = "hard work pays", "752" = "pays good money", and "938" = "hard study wins", what digit codes for "work"?', ['5', '9', '1', '7'], 2, 'pays=5 (1&2), hard=9 (1&3) -> remaining digit for "work" = 1.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-16', 'Substitution & Sentence Coding', 'hard', '"do good always" = "ra ki tu", "always speak truth" = "tu mo si", "speak softly now" = "mo ne pa", "truth wins now" = "si zo pa". Find code for "softly":', ['mo', 'pa', 'tu', 'ne'], 3, 'always=tu, speak=mo, now=pa -> remaining word "softly" in Line 3 = ne.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-17', 'Substitution & Sentence Coding', 'easy', 'If Banana is called Apple, Apple is called Mango, Mango is called Grapes, and Grapes is called Cherry, which is called the King of Fruits in India?', ['Mango', 'Grapes', 'Apple', 'Cherry'], 1, 'Mango is the King of Fruits; Mango is called Grapes.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-18', 'Substitution & Sentence Coding', 'hard', '"rainy cool day" = "de fi ka", "cool river breeze" = "ka lo pu", "breeze brings relief" = "pu ma zi", "day after day" = "de tu de". Code "rainy river":', ['ka lo', 'fi pu', 'fi lo', 'de lo'], 2, 'day=de, cool=ka, breeze=pu -> rainy=fi (line 1) and river=lo (line 2) -> fi lo.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-19', 'Substitution & Sentence Coding', 'easy', 'If "all dogs bark" = "2 8 5", "dogs run fast" = "8 3 9", and "fast cars win" = "9 1 4", which digit means "run"?', ['8', '3', '9', '5'], 1, 'dogs=8 (1&2) and fast=9 (2&3) -> remaining digit in Line 2 ("run") = 3.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('ss-q-20', 'Substitution & Sentence Coding', 'medium', 'If Water is called Ink, Ink is called Milk, Milk is called Oil, and Oil is called Sand, what do human babies primarily drink?', ['Milk', 'Ink', 'Water', 'Oil'], 3, 'Babies drink Milk; Milk is called Oil (one forward hop).', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability']),
];

export const SUBSTITUTION_SENTENCE_PYQS: PYQItem[] = [
  buildPYQ('ss-pyq-01', 'UPSC CSAT', 2021, '"786" means "study very hard", "958" means "hard work pays", and "645" means "study and work". What digit stands for "very"?', ['7', '8', '6', '5'], 0, '786 & 958 share "hard"=8; 786 & 645 share "study"=6 -> remaining in 786 gives "very" = 7.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability', 'upsc-csat']),
  buildPYQ('ss-pyq-02', 'IBPS PO Prelims', 2023, '"all good people" = "jo ka mi", "people like honest" = "ka si tu", "good honest act" = "mi tu re". Find the code for "act":', ['re', 'tu', 'mi', 'ka'], 0, 'good=mi (1&3), honest=tu (2&3) -> remaining word "act" in Line 3 = re.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability', 'ibps-po']),
  buildPYQ('ss-pyq-03', 'SSC CGL Tier-1', 2022, 'If "Train" is called "Bus", "Bus" is called "Tractor", "Tractor" is called "Car", "Car" is called "Scooter", which vehicle ploughs a field?', ['Car', 'Tractor', 'Bus', 'Scooter'], 0, 'A Tractor ploughs a field; Tractor is called Car.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('ss-pyq-04', 'RRB NTPC', 2022, 'If "253" = "books are old", "546" = "man is old", "378" = "buy good books", find code for "are":', ['2', '5', '3', '4'], 0, '253 & 546 -> old=5; 253 & 378 -> books=3 -> remaining in 253 gives "are" = 2.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('ss-pyq-05', 'SSC CGL Tier-1', 2023, 'If "air" is called "green", "green" is called "blue", "blue" is called "sky", "sky" is called "yellow", what is the colour of the clear sky?', ['blue', 'yellow', 'sky', 'green'], 2, 'The clear sky is Blue; in this code Blue is called "sky".', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('ss-pyq-06', 'IBPS PO Prelims', 2022, '"economics is not money" = "ka la ho ga", "demand and supply economics" = "mo ta pa ka", "money makes only part" = "zi la ne ki", "demand makes supply economics" = "zi mo ka ta". Code for "only":', ['ne', 'ki', 'zi', 'Either ne or ki'], 3, 'money=la and makes=zi, while "only" and "part" appear solely in Line 3 -> Either ne or ki.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability', 'ibps-po']),
  buildPYQ('ss-pyq-07', 'RRB NTPC', 2022, '"134" = "good and tasty", "478" = "see good pictures", "729" = "pictures are faint". Find digit for "see":', ['4', '8', '7', '9'], 1, 'good=4 (1&2) and pictures=7 (2&3) -> remaining digit for "see" = 8.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('ss-pyq-08', 'UPSC CSAT', 2022, '"lee ra de" = "what was it", "mo nil" = "you go", "nil pom ra" = "you like it", "tok lee fo" = "she was sick". Find code for "what":', ['lee', 'ra', 'de', 'tok'], 2, 'was=lee (1&4) and it=ra (1&3) -> remaining code for "what" = de.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability', 'upsc-csat']),
  buildPYQ('ss-pyq-09', 'SSC CHSL', 2021, 'If "Book" is called "Watch", "Watch" is called "Bag", "Bag" is called "Dictionary", "Dictionary" is called "Window", which carries books?', ['Bag', 'Dictionary', 'Watch', 'Window'], 1, 'A Bag carries books; Bag is called Dictionary.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('ss-pyq-10', 'IBPS Clerk Prelims', 2023, '"time and tide" = "5 8 2", "tide never waits" = "2 9 4", "time waits here" = "5 4 7". Find code for "never":', ['2', '4', '5', '9'], 3, 'tide=2 (1&2) and waits=4 (2&3) -> remaining word "never" = 9.', ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability', 'ibps-po']),
];

// =============================================================================
// 5. CONDITIONAL & MATRIX CODING
// =============================================================================

export const CONDITIONAL_MATRIX_SEQUENCES: VisualSequence[] = [
  {
    id: 'cm-hook',
    type: 'concept_hook',
    title: 'Conditional & Matrix Coding',
    subtitle: 'Rule Overrides & Coordinate Grids',
    content: {
      heroStatement: 'Apply conditional override rules to ONLY the specific positions they target, never the whole word.',
      explanation: 'In SSC Matrix questions, check the LAST letter first to eliminate 3 options in 4 seconds.',
      interactiveParts: [
        { label: 'IBPS Conditional', text: 'Table lookup + IF-ELSE swap/replace conditions', role: 'Rule Precedence' },
        { label: 'SSC Matrix', text: 'Row-then-Column 2-digit coordinates from Matrices I & II', role: 'Reverse Check' },
      ],
    },
  },
  {
    id: 'cm-all-cases',
    type: 'relationship_viz',
    title: 'All 3 Conditional & Matrix Cases',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect all conditional coding, binary/dual-symbol coding, and matrix lookups.',
      caseExplorer: {
        title: '3 Rule-Driven Models',
        cases: [
          {
            id: 'cm-cond',
            label: 'IBPS Conditional Table Overrides',
            badge: 'Banking',
            rule: 'Check Conditions (i), (ii), (iii) strictly on FIRST and LAST positions before decoding middle elements.',
            example: 'Condition: "If 1st is vowel & last is consonant, interchange their codes." Middle chars stay unchanged.',
            caution: 'Sometimes TWO conditions apply only if stated as non-exclusive; usually Banking gives mutually exclusive overrides.',
            color: 'blue',
          },
          {
            id: 'cm-mat',
            label: 'SSC Row-Column Matrix Grid',
            badge: 'Row First',
            rule: '2-digit code XY always represents Row X, Column Y (0-4 Matrix I, 5-9 Matrix II) unless explicitly swapped.',
            example: 'Code "42" = Row 4, Column 2 -> scan target word FROM RIGHT TO LEFT across options.',
            caution: 'Always read whether directions define Row-Column or Column-Row.',
            color: 'emerald',
          },
          {
            id: 'cm-bin',
            label: 'Binary / Dual-Symbol Place Value',
            badge: 'CSAT / IBPS Mains',
            rule: 'Two symbols denote binary 1 and 0; decode right-to-left using powers of 2 (1, 2, 4, 8, 16).',
            example: 'If ★=1, ▲=0 -> "★▲★★" = 8+0+2+1 = 11.',
            caution: 'Place values ALWAYS start at 1 (2⁰) on the rightmost digit.',
            color: 'coral',
          },
        ],
      },
    },
  },
  {
    id: 'cm-formula',
    type: 'formula_rule',
    title: 'Binary & Matrix Decoding Formulas',
    subtitle: 'Exact Mathematical Read',
    content: {
      heroStatement: 'Never misread matrix coordinates or binary bit weights',
      governingFormula: '\\text{Matrix: } \\overline{RC} \\;(\\text{Row } R,\\, \\text{Col } C) \\quad\\Big|\\quad \\text{Binary: } \\sum b_i \\cdot 2^i',
      formulaVariables: [
        { symbol: 'Right-to-Left', meaning: 'Verify LAST letter matrix coordinate first in MCQs to discard 3 wrong options instantly' },
        { symbol: 'Override Precedence', meaning: 'Test all IF conditions on target boundaries before filling table symbols' },
      ],
      whenToUse: 'All IBPS Conditional tables, SSC Matrix grids, and CSAT Binary-symbol riddles.',
      whenNotToUse: 'Double check whether a puzzle defines Binary LSB on left (rare) or right (standard).',
      simpleExample: 'If $=1 and #=0 -> "$##$" = 1×8 + 0×4 + 0×2 + 1×1 = 9',
    },
  },
  {
    id: 'cm-comparison',
    type: 'comparison',
    title: 'Condition Check vs Blind Table Copy',
    subtitle: 'Top IBPS Score Saver',
    content: {
      heroStatement: 'Option A in Conditional Coding is almost always the raw un-overridden trap.',
      comparisonLeft: {
        title: 'Check Conditions First (Right)',
        status: 'positive',
        items: [
          'Inspect 1st and last character categories (Vowel / Consonant / Odd / Even)',
          'Flag whether interchange or shared symbol applies',
          'Lookup middle characters cleanly afterward',
        ],
      },
      comparisonRight: {
        title: 'Copy Table Directly (Trap)',
        status: 'negative',
        items: [
          'Immediately translates letter-by-letter from table',
          'Misses "both become #" or "swap ends" overrides',
          'Matches the prepared raw Option A distractor',
        ],
      },
    },
  },
  {
    id: 'cm-worked',
    type: 'worked_example',
    title: 'Solved Conditional Table Problem',
    subtitle: 'IBPS PO Speed Check',
    content: {
      exampleProblem: {
        statement: 'Table: A=@, K=7, M=3, P=5, T=9, U=%. Condition (i): If 1st letter is Vowel & last is Consonant, code both as "$". Code "AKMPT":',
        steps: [
          { stepNumber: 1, title: 'Check Boundary Classes', explanation: 'First = A (Vowel), Last = T (Consonant) -> Condition (i) fires.' },
          { stepNumber: 2, title: 'Lock Ends + Lookup Middle', explanation: 'Both ends become "$"; middle K(7), M(3), P(5).', takeaway: '$735$' },
        ],
        finalAnswer: '$735$',
      },
    },
  },
  {
    id: 'cm-recall',
    type: 'active_recall',
    title: 'Binary Symbol Recall',
    subtitle: 'CSAT Speed Math',
    content: {
      recallChallenge: {
        prompt: 'Binary Bit Weights (8, 4, 2, 1)',
        question: 'If ★ stands for 1 and ▲ stands for 0, what decimal integer is "★ ★ ▲ ★" ?',
        answer: '13 (1101₂)',
        explanation: '8(1) + 4(1) + 2(0) + 1(1) = 8 + 4 + 1 = 13.',
      },
    },
  },
  {
    id: 'cm-summary',
    type: 'concept_summary',
    title: 'Conditional & Matrix Summary',
    subtitle: 'Quick Checklist',
    content: {
      summaryData: {
        mainConcept: 'Boundary Conditions First -> Middle Lookup | Scan Matrix Right-to-Left',
        governingRule: 'Evaluate vowel/consonant or even/odd triggers before copying codes; check last matrix coordinate first.',
        importantExample: 'Matrix XY = Row X, Column Y; Binary bits double leftward 1, 2, 4, 8, 16.',
        keyTakeaway: 'Guard against Option A matching the un-conditional table translation.',
      },
    },
  },
];

export const CONDITIONAL_MATRIX_TASKS: InteractiveTaskItem[] = [
  {
    id: 'cm-task-1',
    type: 'match',
    title: 'Match Logic Format to Action',
    instructions: 'Connect each coding variant with its primary safeguard.',
    data: {
      matchPairs: [
        { id: 'cmt1', left: 'IF vowel start & consonant end', right: 'Verify boundary types before table' },
        { id: 'cmt2', left: 'SSC 5×5 Matrix Lookup', right: 'Verify Last Letter first (Right->Left)' },
        { id: 'cmt3', left: 'Dual Symbol ★ / ▲ Binary', right: 'Multiply by 1, 2, 4, 8 from right' },
        { id: 'cmt4', left: 'Row-Column coordinate 34', right: 'Read Row 3, Column 4' },
      ],
      explanation: 'Verify boundary rules or rightmost coordinates first to eliminate distractors.',
    },
  },
  {
    id: 'cm-task-2',
    type: 'fill_missing',
    title: 'Binary Symbol Evaluation',
    instructions: 'Given 1 = @ and 0 = *, decode the binary value of "@ * @ @ *":',
    data: {
      sentenceWithBlank: '16(1) + 8(0) + 4(1) + 2(1) + 1(0) = [ ___ ]',
      missingOptions: [
        { id: 'cmt2-o1', text: '20', isCorrect: false },
        { id: 'cmt2-o2', text: '22', isCorrect: true },
        { id: 'cmt2-o3', text: '23', isCorrect: false },
        { id: 'cmt2-o4', text: '26', isCorrect: false },
      ],
      explanation: 'Bit weights 16, 8, 4, 2, 1 -> 16 + 4 + 2 = 22.',
    },
  },
  {
    id: 'cm-task-3',
    type: 'conclusion_validation',
    title: 'Audit Conditional Override',
    instructions: 'Rule C1: 1st & Last both Vowels -> swap. Rule C2: 1st Even Digit & Last Consonant -> both #. Check "4 P M T K":',
    data: {
      statementContext: 'String: "4 P M T K" (4=Even Digit, K=Consonant)',
      conclusions: ['I. Rule C2 triggers (both boundary elements become #)', 'II. Middle letters P M T use direct table codes'],
      options: [
        { id: 'cmt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'cmt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'cmt3-o3', text: 'Neither follows', isCorrect: false },
        { id: 'cmt3-o4', text: 'Both I and II follow', isCorrect: true },
      ],
      explanation: '4 is even and K is a consonant, so C2 overrides only the ends while P, M, T copy normally.',
    },
  },
  {
    id: 'cm-task-4',
    type: 'fill_missing',
    title: 'Odd/Even Conditional Swap',
    instructions: '"If 1st element is Symbol and last is Consonant, interchange their codes." Given @=4, M=9, T=2, K=7 -> Code "@ M T K":',
    data: {
      sentenceWithBlank: 'Swap ends (K goes first, @ goes last) -> [ ___ ]',
      missingOptions: [
        { id: 'cmt4-o1', text: '4 9 2 7', isCorrect: false },
        { id: 'cmt4-o2', text: '7 2 9 4', isCorrect: false },
        { id: 'cmt4-o3', text: '7 9 2 4', isCorrect: true },
        { id: 'cmt4-o4', text: '4 2 9 7', isCorrect: false },
      ],
      explanation: 'Table base = 4 9 2 7; swapping 1st and last codes produces 7 9 2 4.',
    },
  },
];

export const CONDITIONAL_MATRIX_PRACTICE: CodingSeedQuestion[] = [
  buildQuestion('cm-q-01', 'Conditional & Matrix Coding', 'easy', 'In binary symbol coding where ▲ = 1 and ★ = 0, what integer is represented by "▲ ★ ▲ ★ ▲"?', ['21', '19', '22', '17'], 0, 'Binary 10101 = 16 + 0 + 4 + 0 + 1 = 21.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-02', 'Conditional & Matrix Coding', 'easy', 'In a 0-4 Matrix Grid where first digit is Row and second digit is Column: Row 1 = [P, A, R, K, S], Row 2 = [T, O, N, E, D]. How is "TONE" coded across Row 2?', ['20, 21, 22, 23', '20, 21, 23, 22', '21, 20, 22, 23', '02, 12, 22, 32'], 0, 'Row 2 Columns 0, 1, 2, 3 hold T(20), O(21), N(22), E(23).', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-03', 'Conditional & Matrix Coding', 'medium', 'Codes: A=@, D=4, K=7, M=3, R=8, T=5. Condition: If 1st is Vowel & last is Consonant, code both as "$". What is "AMKTR"?', ['$ 3 7 5 $', '@ 3 7 5 8', '8 3 7 5 @', '$ 3 7 $ $'], 0, '1st is Vowel (A) and last is Consonant (R) -> Condition triggers -> both become "$", middle M(3)K(7)T(5) -> $ 3 7 5 $.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-04', 'Conditional & Matrix Coding', 'medium', 'Using the same table (A=@, D=4, K=7, M=3, R=8, T=5) and Condition ("If 1st & last are both Consonants, interchange their codes"), how is "DKMRT" coded?', ['5 7 3 8 4', '4 7 3 8 5', '5 7 8 3 4', '4 8 3 7 5'], 0, 'Both D and T are consonants -> swap their codes: T(5) first, D(4) last -> 5 7 3 8 4.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-05', 'Conditional & Matrix Coding', 'medium', 'Condition: If a string starts with an Even Digit and ends with a Vowel, both are coded as the code of the First Digit. Given 2=%, E=#, K=9, P=4 -> Code "2 K P E":', ['% 9 4 %', '% 9 4 #', '# 9 4 #', '% 4 9 %'], 0, 'Starts with Even (2) and ends with Vowel (E) -> both copy 2\'s code (%) -> % 9 4 %.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-06', 'Conditional & Matrix Coding', 'medium', 'If binary ★ = 1 and ▲ = 0, find the value of (★ ★ ★ ▲) + (★ ▲ ★).', ['19', '17', '21', '18'], 0, 'Binary 1110 (= 8+4+2 = 14) + Binary 101 (= 4+1 = 5) -> 14 + 5 = 19.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-07', 'Conditional & Matrix Coding', 'hard', 'Row 0=[A,B,C,D,E], Row 1=[F,G,H,I,J], Row 2=[K,L,M,N,O] (Row first, Col 0..4). Which code matches "MIND"?', ['22, 13, 23, 03', '22, 14, 23, 03', '23, 13, 22, 03', '22, 13, 24, 04'], 0, 'M = Row2 Col2 (22), I = Row1 Col3 (13), N = Row2 Col3 (23), D = Row0 Col3 (03).', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-08', 'Conditional & Matrix Coding', 'hard', 'Rule: "If there are more than 2 vowels, reverse the entire base code; otherwise copy directly." Given E=1, A=2, T=3, P=4, I=5 -> Code "E A I T P":', ['4 3 5 2 1', '1 2 5 3 4', '4 3 2 5 1', '1 2 3 4 5'], 0, 'Word contains 3 vowels (E, A, I > 2) -> base code 1 2 5 3 4 reverses cleanly to 4 3 5 2 1.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-09', 'Conditional & Matrix Coding', 'hard', 'Codes: 1=@, 2=#, 3=$, 4=%, P=K, Q=R, R=S. Conditions: (i) Prime 1st digit & odd last digit -> swap codes; (ii) Composite 1st digit -> change 1st code to "*". Code "4 P R 3":', ['* K S $', '$ K S %', '* S K $', '% K S $'], 0, '4 is composite (Condition ii fires, Condition i fails) -> 1st code changes to "*" -> * K S $.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-10', 'Conditional & Matrix Coding', 'hard', 'If letters A..Z cycle modulo 5 as digit codes 1,2,3,4,5 (A=1..E=5, F=1..J=5...), and condition adds +1 if the letter is a Vowel, what is the code for "BAD"?', ['224', '214', '324', '225'], 0, 'Base: B=2, A=1, D=4 -> Vowel rule adds +1 ONLY to A -> 2, 2, 4 -> 224.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-11', 'Conditional & Matrix Coding', 'medium', 'Table: K=3, M=8, P=@, R=6, T=#, E=9. Conditions: (i) 1st Vowel & last Consonant -> swap; (ii) Both Vowels -> %. Code "K M P R T":', ['# 8 @ 6 3', '3 8 @ 6 9', '3 8 @ 6 #', '% 8 @ 6 %'], 2, 'Starts K (Consonant) and ends T (Consonant) -> neither condition applies -> direct table: 3 8 @ 6 #.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-12', 'Conditional & Matrix Coding', 'medium', 'Matrix I (Rows 0..1, Cols 0..2): Row0=[B,O,A], Row1=[T,E,M]; Matrix II (Rows 5..6, Cols 5..7): Row5=[S,T,U], Row6=[R,A,N]. Find Matrix code for "BOAT":', ['00, 01, 66, 55', '00, 01, 66, 56', '01, 00, 66, 56', '00, 02, 66, 56'], 1, 'B=(0,0)=00, O=(0,1)=01, A=(6,6)=66, T=(5,6)=56 -> 00, 01, 66, 56.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-13', 'Conditional & Matrix Coding', 'easy', 'In binary symbol coding (★=1, ▲=0), find the value of (★ ★ ★ ★ ★) - (★ ▲ ★ ▲):', ['22', '19', '20', '21'], 3, '11111₂ (31) - 1010₂ (10) = 21.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-14', 'Conditional & Matrix Coding', 'hard', 'Table: 2=%, 3=#, 5=$, 7=@, A=M, E=N, P=K. Condition: If 2nd element is a Prime Digit and last is a Vowel, code BOTH 1st & last as 1st element’s code. Code "P 5 3 E":', ['N $ # N', 'K $ # K', 'K # $ K', 'N # $ N'], 1, '2nd=5 (Prime) and last=E (Vowel) -> both ends get P’s code K -> K $ # K.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-15', 'Conditional & Matrix Coding', 'medium', 'In a binary symbol cipher where © = 1 and δ = 0, how is decimal integer 26 represented?', ['© © © δ δ', '© δ © © δ', '© © δ © δ', '© © δ δ ©'], 2, '26 = 16 + 8 + 0 + 2 + 0 = 11010₂ -> © © δ © δ.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-16', 'Conditional & Matrix Coding', 'hard', 'Grid (Cols 0..2, Rows 0..1) where FIRST digit is COLUMN and SECOND digit is ROW: Row0=[C,A,T], Row1=[D,O,G]. Code "CAT":', ['00, 01, 02', '00, 11, 20', '00, 20, 10', '00, 10, 20'], 3, 'Column-then-Row: C=(col0,row0)=00, A=(col1,row0)=10, T=(col2,row0)=20 -> 00, 10, 20.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-17', 'Conditional & Matrix Coding', 'hard', 'Table: A=1, E=2, B=4, K=7, M=8, P=9. Non-exclusive rules: (i) If 1st is Vowel, last becomes ★; (ii) If middle element is M, middle becomes @. Code "E K M B P":', ['2 7 8 4 ★', '2 7 @ 4 ★', '2 7 @ 4 9', '★ 7 @ 4 2'], 1, 'Starts Vowel E (last -> ★) AND middle is M (middle -> @) -> 2 7 @ 4 ★.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-18', 'Conditional & Matrix Coding', 'hard', 'Letters shift +2 if Consonant and -1 if Vowel; if a word starts & ends with Consonants, swap 1st and last coded outputs. Code "BOOK":', ['DNNM', 'MNNB', 'MNND', 'CNNM'], 2, 'Base: B+2=D, O-1=N, O-1=N, K+2=M -> DNNM. Both B & K are consonants -> swap ends -> MNND.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-19', 'Conditional & Matrix Coding', 'medium', 'Table: 4=A, 6=B, 8=C, 5=D, 9=E. Condition: If digit sum exceeds 20, reverse the entire 4-letter output. Code "8 6 5 4":', ['C B D A', 'A B D C', 'D A B C', 'A D B C'], 3, 'Sum = 8+6+5+4 = 23 > 20 -> base C B D A reverses to A D B C.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
  buildQuestion('cm-q-20', 'Conditional & Matrix Coding', 'hard', 'A..Z encode their 1..26 ranks in 5-bit binary (1=●, 0=○). Which letter is represented by "○ ● ○ ● ○"?', ['H', 'J', 'K', 'L'], 1, '01010₂ = 8 + 2 = 10 -> 10th letter is J.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability']),
];

export const CONDITIONAL_MATRIX_PYQS: PYQItem[] = [
  buildPYQ('cm-pyq-01', 'IBPS Clerk Mains', 2022, 'Table: A=8, E=3, K=6, M=2, P=$, T=%. Condition: If 1st letter is Vowel & last is Consonant, interchange their codes. What is "E K M P T"?', ['% 6 2 $ 3', '3 6 2 $ %', '% 2 6 $ 3', '3 2 6 $ %'], 0, 'E (Vowel) starts and T (Consonant) ends -> swap codes of E(3) & T(%) -> % 6 2 $ 3.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability', 'ibps-po']),
  buildPYQ('cm-pyq-02', 'SSC CGL Tier-1', 2021, 'Matrix grid (Row 0..4, Col 0..4): Row0=[C,A,M,E,L], Row1=[S,T,O,N,R]. Find the Matrix code for "STONE":', ['10, 11, 12, 13, 03', '10, 12, 11, 13, 03', '11, 10, 12, 13, 03', '10, 11, 12, 03, 13'], 0, 'S=(1,0), T=(1,1), O=(1,2), N=(1,3), E=(0,3) -> 10, 11, 12, 13, 03.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('cm-pyq-03', 'IBPS PO Prelims', 2022, 'Codes: D=4, K=@, R=9, U=$, 7=#, 6=&. Condition: If BOTH 1st and last elements are Consonants, code both as "★". Code "D 7 U K":', ['★ # $ ★', '4 # $ @', '@ # $ 4', '★ $ # ★'], 0, '1st D (Consonant) and last K (Consonant) trigger the condition -> ★ # $ ★.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability', 'ibps-po']),
  buildPYQ('cm-pyq-04', 'UPSC CSAT', 2022, 'In a binary symbol code, © = 1 and δ = 0. What number is "© δ © © δ" × 2?', ['44', '22', '42', '46'], 0, 'Binary 10110 = 16 + 0 + 4 + 2 + 0 = 22 -> 22 × 2 = 44.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability', 'upsc-csat']),
  buildPYQ('cm-pyq-05', 'IBPS PO Mains', 2023, 'Table: R=4, K=7, A=$, U=@, 6=%, 9=#. Condition: If 1st is Vowel & last Composite Digit, code both as "&". Code "U 6 K 9":', ['@ % 7 #', '& % 7 &', '# % 7 @', '& 7 % &'], 1, 'U is Vowel and 9 is Composite -> Condition fires -> & % 7 &.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability', 'ibps-po']),
  buildPYQ('cm-pyq-06', 'SSC CGL Tier-1', 2022, 'Matrix Grid (Rows 5..7, Cols 5..9): Row5=[E,A,S,T,R], Row6=[M,O,N,K,L], Row7=[P,I,C,B,D]. Code for "MAP":', ['65, 56, 76', '65, 55, 75', '65, 56, 75', '56, 65, 75'], 2, 'M=(6,5)=65, A=(5,6)=56, P=(7,5)=75 -> 65, 56, 75.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('cm-pyq-07', 'IBPS Clerk Prelims', 2023, 'Table: 2=%, 5=@, 7=#, 8=$, K=4, M=9. Condition: If BOTH 1st & last elements are Even Digits, code both as "★". Code "2 K M 8":', ['% 4 9 $', '$ 4 9 %', '★ 9 4 ★', '★ 4 9 ★'], 3, '2 and 8 are both even digits -> both become ★ -> ★ 4 9 ★.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability', 'ibps-po']),
  buildPYQ('cm-pyq-08', 'UPSC CSAT', 2023, 'In a binary symbol code (◆=1, ◇=0), what is the value of (◆ ◇ ◆ ◆) + (◆ ◆ ◇ ◇)?', ['21', '23', '24', '25'], 1, '1011₂ (11) + 1100₂ (12) = 23.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability', 'upsc-csat']),
  buildPYQ('cm-pyq-09', 'IBPS PO Prelims', 2022, 'Table: A=2, D=5, E=$, K=#, R=9, 3=&. Condition (i): If 1st Vowel & last Odd Digit, code both using 1st element’s code; (ii) Both Consonants -> *. Code "E D K 3":', ['$ 5 # &', '* 5 # *', '$ 5 # $', '& 5 # &'], 2, 'E (Vowel) starts and 3 (Odd digit) ends -> Condition (i) applies E’s code ($) to both ends -> $ 5 # $.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability', 'ibps-po']),
  buildPYQ('cm-pyq-10', 'SSC CHSL', 2023, 'Matrix Grid (Rows 0..2, Cols 0..3): Row0=[L,A,M,P], Row1=[R,I,N,G], Row2=[F,I,R,E]. Which word corresponds to 10, 21, 12, 13?', ['LAMP', 'RING', 'FIRE', 'RIME'], 1, '10=(1,0)=R, 21=(2,1)=I, 12=(1,2)=N, 13=(1,3)=G -> RING.', ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability', 'ssc-chsl']),
];

export const CODING_SUBTOPIC_BUNDLES: Record<
  CodingSubtopicKey,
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
    practiceQuestions: CodingSeedQuestion[];
    pyqs: PYQItem[];
    tagSlugs: string[];
  }
> = {
  letter_shifting_coding: {
    nodeId: CODING_NS_UUIDS.letter_shifting_coding.nodeId,
    slug: 'Letter_Shifting_Coding',
    title: 'Letter Shifting Coding',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Coding_Decoding/Letter_Shifting_Coding',
    serialNumber: '01.01.04.01',
    lessonId: CODING_NS_UUIDS.letter_shifting_coding.lessonId,
    topicId: CODING_NS_UUIDS.letter_shifting_coding.topicId,
    summary: 'Decode uniform, progressive, alternating, reverse, and half-cross letter ciphers using vertical alignment.',
    sequences: LETTER_SHIFTING_SEQUENCES,
    tasks: LETTER_SHIFTING_TASKS,
    practiceQuestions: LETTER_SHIFTING_PRACTICE,
    pyqs: LETTER_SHIFTING_PYQS,
    tagSlugs: ['letter-shifting-coding', 'coding-decoding', 'reasoning-ability'],
  },
  opposite_and_position_coding: {
    nodeId: CODING_NS_UUIDS.opposite_and_position_coding.nodeId,
    slug: 'Opposite_and_Position_Coding',
    title: 'Opposite and Position Coding',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Coding_Decoding/Opposite_and_Position_Coding',
    serialNumber: '01.01.04.02',
    lessonId: CODING_NS_UUIDS.opposite_and_position_coding.lessonId,
    topicId: CODING_NS_UUIDS.opposite_and_position_coding.topicId,
    summary: 'Master Sum-27 complement pairs, forward/reverse rank totals, rank products, and digit-sum reductions.',
    sequences: OPPOSITE_POSITION_SEQUENCES,
    tasks: OPPOSITE_POSITION_TASKS,
    practiceQuestions: OPPOSITE_POSITION_PRACTICE,
    pyqs: OPPOSITE_POSITION_PYQS,
    tagSlugs: ['opposite-and-position-coding', 'coding-decoding', 'reasoning-ability'],
  },
  number_and_symbol_coding: {
    nodeId: CODING_NS_UUIDS.number_and_symbol_coding.nodeId,
    slug: 'Number_and_Symbol_Coding',
    title: 'Number and Symbol Coding',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Coding_Decoding/Number_and_Symbol_Coding',
    serialNumber: '01.01.04.03',
    lessonId: CODING_NS_UUIDS.number_and_symbol_coding.lessonId,
    topicId: CODING_NS_UUIDS.number_and_symbol_coding.topicId,
    summary: 'Distinguish Direct Positional Dictionary lookups from rank concatenations and IBPS length-symbol rules.',
    sequences: NUMBER_SYMBOL_SEQUENCES,
    tasks: NUMBER_SYMBOL_TASKS,
    practiceQuestions: NUMBER_SYMBOL_PRACTICE,
    pyqs: NUMBER_SYMBOL_PYQS,
    tagSlugs: ['number-and-symbol-coding', 'coding-decoding', 'reasoning-ability'],
  },
  substitution_and_sentence_coding: {
    nodeId: CODING_NS_UUIDS.substitution_and_sentence_coding.nodeId,
    slug: 'Substitution_and_Sentence_Coding',
    title: 'Substitution and Sentence Coding',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Coding_Decoding/Substitution_and_Sentence_Coding',
    serialNumber: '01.01.04.04',
    lessonId: CODING_NS_UUIDS.substitution_and_sentence_coding.lessonId,
    topicId: CODING_NS_UUIDS.substitution_and_sentence_coding.topicId,
    summary: 'Solve IBPS sentence code intersections, "either/or" residuals, and "is called" vs "means" word chains.',
    sequences: SUBSTITUTION_SENTENCE_SEQUENCES,
    tasks: SUBSTITUTION_SENTENCE_TASKS,
    practiceQuestions: SUBSTITUTION_SENTENCE_PRACTICE,
    pyqs: SUBSTITUTION_SENTENCE_PYQS,
    tagSlugs: ['substitution-and-sentence-coding', 'coding-decoding', 'reasoning-ability'],
  },
  conditional_and_matrix_coding: {
    nodeId: CODING_NS_UUIDS.conditional_and_matrix_coding.nodeId,
    slug: 'Conditional_and_Matrix_Coding',
    title: 'Conditional and Matrix Coding',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Coding_Decoding/Conditional_and_Matrix_Coding',
    serialNumber: '01.01.04.05',
    lessonId: CODING_NS_UUIDS.conditional_and_matrix_coding.lessonId,
    topicId: CODING_NS_UUIDS.conditional_and_matrix_coding.topicId,
    summary: 'Handle Banking conditional override clauses, SSC Row-Column matrix lookups, and CSAT binary symbol codes.',
    sequences: CONDITIONAL_MATRIX_SEQUENCES,
    tasks: CONDITIONAL_MATRIX_TASKS,
    practiceQuestions: CONDITIONAL_MATRIX_PRACTICE,
    pyqs: CONDITIONAL_MATRIX_PYQS,
    tagSlugs: ['conditional-and-matrix-coding', 'coding-decoding', 'reasoning-ability'],
  },
};

export const ALL_CODING_PRACTICE_QUESTIONS: CodingSeedQuestion[] = Object.values(
  CODING_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_CODING_PYQS: PYQItem[] = Object.values(
  CODING_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveCodingSubtopicKey(titleOrPath: string): CodingSubtopicKey | null {
  const lower = titleOrPath.toLowerCase();
  if (lower.includes('letter_shifting') || lower.includes('letter shifting')) return 'letter_shifting_coding';
  if (lower.includes('opposite_and_position') || lower.includes('opposite and position')) return 'opposite_and_position_coding';
  if (lower.includes('number_and_symbol') || lower.includes('number and symbol')) return 'number_and_symbol_coding';
  if (lower.includes('substitution_and_sentence') || lower.includes('substitution and sentence')) return 'substitution_and_sentence_coding';
  if (lower.includes('conditional_and_matrix') || lower.includes('conditional and matrix')) return 'conditional_and_matrix_coding';
  return null;
}

export function getCodingQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
} | null {
  const p = ALL_CODING_PRACTICE_QUESTIONS.find((item) => item.id === questionId);
  if (p) {
    return {
      isCorrect: selectedOptionId === p.correct_option_id,
      correctOptionId: p.correct_option_id,
      explanation: p.explanation,
    };
  }
  const pyq = ALL_CODING_PYQS.find((item) => item.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: selectedOptionId === pyq.correct_option_id,
      correctOptionId: pyq.correct_option_id,
      explanation: pyq.explanation || 'Solved using standard coding rule.',
    };
  }
  return null;
}
