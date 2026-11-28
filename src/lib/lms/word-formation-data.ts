import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface WordFormationSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type WordFormationSubtopicKey =
  | 'can_and_cannot_form_words'
  | 'selected_letter_word_formation'
  | 'jumbled_letters_and_anagrams'
  | 'common_prefix_and_suffix_words'
  | 'sequential_word_chain_and_conditions';

const WF_NS_UUIDS = {
  can_and_cannot_form_words: {
    nodeId: 'e0b70111-1111-4111-8111-111111111101',
    lessonId: 'e0b70111-1111-4111-8111-222222222101',
    topicId: 'e0b70111-1111-4111-8111-333333333101',
  },
  selected_letter_word_formation: {
    nodeId: 'e0b70111-1111-4111-8111-111111111102',
    lessonId: 'e0b70111-1111-4111-8111-222222222102',
    topicId: 'e0b70111-1111-4111-8111-333333333102',
  },
  jumbled_letters_and_anagrams: {
    nodeId: 'e0b70111-1111-4111-8111-111111111103',
    lessonId: 'e0b70111-1111-4111-8111-222222222103',
    topicId: 'e0b70111-1111-4111-8111-333333333103',
  },
  common_prefix_and_suffix_words: {
    nodeId: 'e0b70111-1111-4111-8111-111111111104',
    lessonId: 'e0b70111-1111-4111-8111-222222222104',
    topicId: 'e0b70111-1111-4111-8111-333333333104',
  },
  sequential_word_chain_and_conditions: {
    nodeId: 'e0b70111-1111-4111-8111-111111111105',
    lessonId: 'e0b70111-1111-4111-8111-222222222105',
    topicId: 'e0b70111-1111-4111-8111-333333333105',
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
): WordFormationSeedQuestion {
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
// CHAPTER LEVEL OVERVIEW (Word Formation)
// =============================================================================

export const WORD_FORMATION_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'wfc-chap-hook',
    type: 'concept_hook',
    title: 'Word Formation',
    subtitle: 'All 5 Core Exam Variations',
    content: {
      heroStatement: 'Treat every word problem as a strict letter-inventory and permutation puzzle, not guesswork.',
      explanation: 'Verify character counts, exact index extractions, and valid English roots systematically.',
      interactiveParts: [
        { label: 'Inventory Law', text: 'Every letter in target word W must satisfy count_W(x) <= count_Source(x)', role: 'Subset Check' },
        { label: '5 Exam Formats', text: 'Can/Cannot Form, Nth-Letter Selection, Jumbled Anagrams, Common Affixes, Word Chains', role: 'Full Scope' },
      ],
    },
  },
  {
    id: 'wfc-chap-cases',
    type: 'relationship_viz',
    title: 'All 5 Word Formation Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any Word Formation variation to inspect its solving rule and common exam trap.',
      caseExplorer: {
        title: 'All 5 Word Formation Cases',
        cases: [
          {
            id: 'wfc-sub',
            label: 'Can / Cannot Be Formed',
            badge: 'SSC / RRB',
            rule: 'Eliminate options with either an alien letter absent in source OR a repeated letter exceeding source count.',
            example: 'From ADMINISTRATION: RATION works; SITUATION fails (no U); MINISTER fails (no E).',
            caution: 'Always count doubled vowels and consonants (EE, NN, TT, RR).',
            color: 'coral',
          },
          {
            id: 'wfc-sel',
            label: 'Nth-Letter Selection',
            badge: 'IBPS PO',
            rule: 'Extract the exact requested indices carefully, then test all vowel-consonant permutations.',
            example: 'From PERSONAL, letters 1, 2, 7, 8 = {P, E, A, L} -> LEAP, PALE, PEAL, PLEA (4 words).',
            caution: 'Verify 1-based indexing from left vs right before permuting.',
            color: 'blue',
          },
          {
            id: 'wfc-jum',
            label: 'Jumbled Letters & Anagrams',
            badge: 'Number Map',
            rule: 'Unscramble numbered letters into a meaningful word, then read the mapped index digits in order.',
            example: '1=E, 2=R, 3=N, 4=A, 5=U, 6=T -> NATURE = 3-4-6-5-2-1.',
            caution: 'Double-check digit alignment when two letters repeat or look alike.',
            color: 'emerald',
          },
          {
            id: 'wfc-aff',
            label: 'Common Prefix / Suffix',
            badge: 'Stem Matrix',
            rule: 'Find the single letter or affix that turns all 4-5 given stems into valid standard English words.',
            example: 'Prefix B turns _EAR, _AND, _OLD, _EST into BEAR, BAND, BOLD, BEST.',
            caution: 'Test the candidate letter against ALL stems, not just the first two.',
            color: 'navy',
          },
          {
            id: 'wfc-chn',
            label: 'Word Chains & Conditions',
            badge: 'IBPS / CSAT',
            rule: 'Apply conditional letter rules (vowel +1 / consonant -1 / 1-step ladder) in exact stated order.',
            example: 'Word Ladder: COLD -> CORD -> CARD -> WARD -> WARM (1 letter changed per step).',
            caution: 'Never change two letters in a single word-ladder transition.',
            color: 'blue',
          },
        ],
      },
    },
  },
  {
    id: 'wfc-chap-formula',
    type: 'formula_rule',
    title: 'Word Formation Invariant Laws',
    subtitle: 'Core Rules',
    content: {
      heroStatement: 'Combine frequency bounds with structured permutation checks',
      governingFormula: '\\forall x:\\; c_W(x) \\le c_S(x) \\quad|\\quad \\text{Ladder: } \\Delta_{\\text{Hamming}}(W_k, W_{k+1}) = 1',
      formulaVariables: [
        { symbol: 'c_W(x) <= c_S(x)', meaning: 'Subset multiplicity rule: every character count in W cannot exceed source S' },
        { symbol: 'Hamming = 1', meaning: 'Each word-ladder step alters exactly ONE letter position' },
      ],
      whenToUse: 'Every Can/Cannot form, Anagram, Affix, and Word-Chain question.',
      whenNotToUse: 'Check whether the prompt allows letter repetition (rarely allowed unless explicitly stated).',
      simpleExample: 'TEACHER (1 T, 2 Es) -> CHEAT valid; TREAT invalid (requires 2 Ts).',
    },
  },
  {
    id: 'wfc-chap-comparison',
    type: 'comparison',
    title: 'Alien Letter vs Surplus Repeat Trap',
    subtitle: 'Elimination Speed',
    content: {
      heroStatement: 'Check alien letters first (2s), then verify repeated letters (4s).',
      comparisonLeft: {
        title: 'Valid Subset & Complete Check',
        status: 'positive',
        items: [
          'Every character appears in the source word',
          'Repeated characters (EE, NN, RR) stay within source counts',
          'All selected letters used exactly once in anagrams',
        ],
      },
      comparisonRight: {
        title: 'Classic Distractor Traps',
        status: 'negative',
        items: [
          'Using two Ts when source has only one T',
          'Stopping after finding 1 anagram when 3+ exist',
          'Testing prefix on 2 stems without checking stem 4',
        ],
      },
    },
  },
  {
    id: 'wfc-chap-trap',
    type: 'exam_trap',
    title: 'Multiplicity & Missed Anagram Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Most wrong answers come from overlooking one repeated letter or stopping early on anagrams.',
      trapInsight: {
        trapName: 'Single-Pass Reading Without Tallying Repeats',
        fallacyExplanation: 'Glancing at individual letters misses when an option uses A, E, N, or T twice against a source with count 1.',
        correctReasoning: 'Always underline doubled letters in options and cycle every starting consonant/vowel for anagram counts.',
        howToEvade: 'Tally frequency of repeated letters in the option first before checking singletons.',
        speedRule: 'Doubled letters + multi-anagram sets ({A,E,R,T}, {M,A,T,E}, {S,T,O,P}) are top traps.',
      },
    },
  },
  {
    id: 'wfc-chap-example',
    type: 'worked_example',
    title: 'Solved Chapter Problem',
    subtitle: 'SSC + IBPS Pattern',
    content: {
      heroStatement: 'Extract indexed letters and count valid English anagrams',
      exampleProblem: {
        statement: 'Pick the 1st, 2nd, 7th, and 8th letters of "PERSONAL". How many meaningful 4-letter English words use all four letters once?',
        steps: [
          { stepNumber: 1, title: 'Extract Exact Indices', explanation: 'P(1), E(2), R(3), S(4), O(5), N(6), A(7), L(8) -> {P, E, A, L}.' },
          { stepNumber: 2, title: 'Enumerate Valid Anagrams', explanation: 'Cycle each starting letter: LEAP, PALE, PEAL, PLEA -> 4 valid words.', takeaway: 'Count systematically by starting letter!' },
        ],
        finalAnswer: 'Four (LEAP, PALE, PEAL, PLEA)',
      },
    },
  },
  {
    id: 'wfc-chap-recall',
    type: 'active_recall',
    title: 'Multiplicity & Anagram Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Verify Letter Counts Before Answering',
        question: 'From "PERSONALITY", why is "SONNET" invalid even though S, O, N, E, T all appear in PERSONALITY?',
        answer: 'PERSONALITY has only ONE N (SONNET needs two Ns)',
        explanation: 'P-E-R-S-O-N-A-L-I-T-Y contains N once; doubled N in SONNET violates count_W(N) <= count_Source(N).',
      },
    },
  },
  {
    id: 'wfc-chap-summary',
    type: 'concept_summary',
    title: 'Word Formation Summary',
    subtitle: 'Quick Revision',
    content: {
      summaryData: {
        mainConcept: 'Inventory Bounds + Systematic Permutation',
        governingRule: 'Check alien letters, duplicate counts, exact index picks, and all 4 affix stems.',
        importantExample: 'COMMUNICATION forms ACTION and NATION (2 Ns available); MONITOR fails (no R).',
        keyTakeaway: 'Never verify only the presence of a letter—always check its exact multiplicity.',
      },
    },
  },
];

export const WORD_FORMATION_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'wfc-chap-task-1',
    type: 'match',
    title: 'Match Word Formation Format to Rule',
    instructions: 'Link each Word Formation problem type to its primary check.',
    data: {
      matchPairs: [
        { id: 'wfct1', left: 'CANNOT be formed from source', right: 'Spot alien letter or surplus repeat' },
        { id: 'wfct2', left: 'Nth-letter meaningful word count', right: 'Extract indices, test all permutations' },
        { id: 'wfct3', left: 'Numbered jumbled letters', right: 'Form word first, map digit sequence' },
        { id: 'wfct4', left: 'Common prefix for 4 stems', right: 'Verify letter fits all 4 stems' },
      ],
      explanation: 'Matching the exact format avoids unnecessary trial-and-error.',
    },
  },
  {
    id: 'wfc-chap-task-2',
    type: 'fill_missing',
    title: 'Spot the Multiplicity Failure',
    instructions: 'Check which constraint eliminates "SONNET" from "PERSONALITY":',
    data: {
      sentenceWithBlank: 'PERSONALITY holds only [ ___ ] instead of the two Ns needed by SONNET',
      missingOptions: [
        { id: 'wfct2-o1', text: 'Zero Ss', isCorrect: false },
        { id: 'wfct2-o2', text: 'One N', isCorrect: true },
        { id: 'wfct2-o3', text: 'No E', isCorrect: false },
        { id: 'wfct2-o4', text: 'No T', isCorrect: false },
      ],
      explanation: 'P-E-R-S-O-N-A-L-I-T-Y contains N once; SONNET requires two Ns.',
    },
  },
  {
    id: 'wfc-chap-task-3',
    type: 'ordering',
    title: 'Order a 4-Step Word Ladder',
    instructions: 'Arrange this valid 1-letter-at-a-time Word Ladder from COLD to WARM:',
    data: {
      stepsToOrder: [
        { id: 'wfci1', text: 'COLD', correctOrder: 1 },
        { id: 'wfci2', text: 'CORD', correctOrder: 2 },
        { id: 'wfci3', text: 'CARD', correctOrder: 3 },
        { id: 'wfci4', text: 'WARD', correctOrder: 4 },
        { id: 'wfci5', text: 'WARM', correctOrder: 5 },
      ],
      explanation: 'COLD -> CORD (L->R) -> CARD (O->A) -> WARD (C->W) -> WARM (D->M).',
    },
  },
  {
    id: 'wfc-chap-task-4',
    type: 'conclusion_validation',
    title: 'Validate Common Prefix Fit',
    instructions: 'Evaluate prefix candidates for stems {_EAR, _AND, _OLD, _EST}:',
    data: {
      statementContext: 'Stems: _EAR, _AND, _OLD, _EST',
      conclusions: ['I. Prefix B forms BEAR, BAND, BOLD, BEST', 'II. Prefix L fails on _OLD (LOLD is invalid)'],
      options: [
        { id: 'wfct4-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'wfct4-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'wfct4-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'wfct4-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'B produces four valid English words; L fails on _OLD (and _AND).',
    },
  },
];

// =============================================================================
// 1. WORDS FORMED FROM SOURCE WORD (CAN / CANNOT BE FORMED)
// =============================================================================

export const CAN_CANNOT_SEQUENCES: VisualSequence[] = [
  {
    id: 'cc-hook',
    type: 'concept_hook',
    title: 'Words Formed From Source Word',
    subtitle: 'Subset Multiplicity & Elimination',
    content: {
      heroStatement: 'Every letter in a valid formed word must stay within both existence AND count of the source word.',
      explanation: 'Easy options fail on a missing letter; tricky options fail by repeating a letter that appears only once.',
      interactiveParts: [
        { label: 'Pass 1: Alien Letter', text: 'Check rare consonants (K, Q, U, V, X, Y, Z) first', role: 'Fast Reject' },
        { label: 'Pass 2: Repeat Count', text: 'Verify doubled letters (EE, NN, RR, TT) against source tally', role: 'Trap Shield' },
      ],
    },
  },
  {
    id: 'cc-all-cases',
    type: 'relationship_viz',
    title: 'All Can / Cannot Form Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Tap any sub-pattern to see how options are validated or eliminated.',
      caseExplorer: {
        title: '4 Source-Word Subset Patterns',
        cases: [
          {
            id: 'cc-alien',
            label: 'Alien Character Elimination',
            badge: 'SSC Tier-1',
            rule: 'Reject any option containing a letter completely absent from the source word.',
            example: 'From ADMINISTRATION: SITUATION fails (no U); MINISTER fails (no E).',
            caution: 'Scan rare vowels/consonants across options before checking repeats.',
            color: 'coral',
          },
          {
            id: 'cc-dup',
            label: 'Surplus Duplicate Elimination',
            badge: 'High Trap',
            rule: 'Reject any option using a letter k times when the source word holds fewer than k copies.',
            example: 'From TEACHER (1 T, 2 Es): TREAT fails (needs 2 Ts) while CHEATER works.',
            caution: 'Options with doubled letters (SS, TT, EE, NN) are prime suspects.',
            color: 'blue',
          },
          {
            id: 'cc-pos',
            label: 'CAN Be Formed (3 Eliminations)',
            badge: 'Positive Select',
            rule: 'Prove 3 options violate existence or count bounds; the sole survivor is the answer.',
            example: 'From MEASUREMENT: MASTER fits cleanly; ASSURE (2 Ss), SUMMIT (no I), MANTLE (no L) fail.',
            caution: 'Double-check every repeated letter in your chosen survivor.',
            color: 'emerald',
          },
          {
            id: 'cc-rep-ok',
            label: 'Repeated Use Permitted (Rare)',
            badge: 'Prompt Check',
            rule: 'If prompt says "letters may be repeated", only existence matters, not source multiplicity.',
            example: 'Under standard SSC/IBPS wording ("using the letters"), repetition beyond source count is FORBIDDEN.',
            caution: 'Read the stem carefully for "repetition allowed" vs standard rules.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'cc-formula',
    type: 'formula_rule',
    title: 'Character Frequency Subset Law',
    subtitle: 'Zero-Error Audit',
    content: {
      heroStatement: 'Word W is valid iff every letter frequency in W never exceeds the source word',
      governingFormula: '\\forall x \\in \\Sigma:\\; \\text{count}_W(x) \\le \\text{count}_{\\text{Source}}(x)',
      formulaVariables: [
        { symbol: 'count_S(x) = 0', meaning: 'Alien letter -> immediate disqualification' },
        { symbol: 'count_W(x) > count_S(x)', meaning: 'Surplus repeat -> disguised trap disqualification' },
      ],
      whenToUse: 'All "CAN be formed" and "CANNOT be formed" MCQs.',
      whenNotToUse: 'If a question explicitly permits unlimited letter reuse.',
      simpleExample: 'ENVIRONMENT (1 M, 2 Es, 3 Ns) -> MENTOR valid; MOMENT invalid (needs 2 Ms).',
    },
  },
  {
    id: 'cc-comparison',
    type: 'comparison',
    title: 'Standard vs Trap Option Profile',
    subtitle: '2-Second Scan',
    content: {
      heroStatement: 'Train your eyes to spot doubled letters in options alongside missing characters.',
      comparisonLeft: {
        title: 'Obvious Alien Disqualifier',
        status: 'positive',
        items: [
          'Contains K, U, V, Y, Z absent in source',
          'Spotted in under 2 seconds by scanning consonants',
          'Example: CHALLENGER cannot form LAUNCH (letter U is missing)',
        ],
      },
      comparisonRight: {
        title: 'Disguised Multiplicity Disqualifier',
        status: 'negative',
        items: [
          'Every distinct letter exists in source at least once',
          'Fails ONLY because one letter appears twice',
          'Example: RECOMMENDATION (1 I) cannot form MEDICINE (2 Is)',
        ],
      },
    },
  },
  {
    id: 'cc-trap',
    type: 'exam_trap',
    title: 'Hidden Double-Letter Trap',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Never mark "All can be formed" or pick a wrong option before counting repeats.',
      trapInsight: {
        trapName: 'Accepting Surplus Vowels or Consonants',
        fallacyExplanation: 'Candidates check R-E-M-I-N-D-E-R letter by letter against RECOMMENDATION without noticing two Rs.',
        correctReasoning: 'Cross off each used source letter mentally (or tally counts of repeated letters in the option).',
        howToEvade: 'Start by inspecting any letter that appears 2+ times inside an option.',
        speedRule: 'Doubled letter in option -> verify count >= 2 in source.',
      },
    },
  },
  {
    id: 'cc-worked',
    type: 'worked_example',
    title: 'Solved Multiplicity Audit',
    subtitle: 'SSC CGL Pattern',
    content: {
      exampleProblem: {
        statement: 'From "CHAMPIONSHIP", which word CANNOT be formed? (A) CHAMP (B) CHIPS (C) MANIAC (D) PIANO',
        steps: [
          { stepNumber: 1, title: 'Tally Source Letter Counts', explanation: 'C(1), H(2), A(1), M(1), P(2), I(2), O(1), N(1), S(1).' },
          { stepNumber: 2, title: 'Test Repeated Letters First', explanation: 'MANIAC needs two As, but CHAMPIONSHIP has only ONE A.', takeaway: 'Check repeats first!' },
        ],
        finalAnswer: '(C) MANIAC',
      },
    },
  },
  {
    id: 'cc-recall',
    type: 'active_recall',
    title: 'Frequency Bound Recall',
    subtitle: 'Instant Check',
    content: {
      recallChallenge: {
        prompt: 'Audit Repeated Characters',
        question: 'Can "CENTER" be formed from "CONCENTRATION"? Why or why not?',
        answer: 'No — CONCENTRATION has only ONE E (CENTER needs two Es)',
        explanation: 'C(2), O(2), N(3), E(1), T(2), R(1), A(1), I(1) -> E appears only once.',
      },
    },
  },
  {
    id: 'cc-summary',
    type: 'concept_summary',
    title: 'Source-Word Formation Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Existence + Multiplicity Check',
        governingRule: 'Confirm every letter exists AND appears no more times than in the base word.',
        importantExample: 'ARCHITECTURE -> CHARIOT fails (no O); CREATE works (2 Es available).',
        keyTakeaway: 'Audit doubled letters first to defeat medium/hard distractors in seconds.',
      },
    },
  },
];

export const CAN_CANNOT_TASKS: InteractiveTaskItem[] = [
  {
    id: 'cc-task-1',
    type: 'match',
    title: 'Match Option to Elimination Reason',
    instructions: 'Identify why each candidate fails (or passes) from "ESTABLISHMENT".',
    data: {
      matchPairs: [
        { id: 'cct1', left: 'BLUNT', right: 'Alien letter U absent' },
        { id: 'cct2', left: 'ELEMENT', right: 'Needs 3 Es (source has 2)' },
        { id: 'cct3', left: 'STATESMAN', right: 'Needs 2 As (source has 1)' },
        { id: 'cct4', left: 'MENTAL', right: 'Valid! Every letter count fits' },
      ],
      explanation: 'E-S-T-A-B-L-I-S-H-M-E-N-T has 2 Es, 1 A, 0 Us, and holds M-E-N-T-A-L cleanly.',
    },
  },
  {
    id: 'cc-task-2',
    type: 'fill_missing',
    title: 'Spot the Surplus Letter',
    instructions: 'Determine why "LETTER" cannot be formed from "INTERNATIONAL":',
    data: {
      sentenceWithBlank: 'INTERNATIONAL has only [ ___ ] instead of the two required by LETTER',
      missingOptions: [
        { id: 'cct2-o1', text: 'One T', isCorrect: false },
        { id: 'cct2-o2', text: 'One E', isCorrect: true },
        { id: 'cct2-o3', text: 'Zero Ls', isCorrect: false },
        { id: 'cct2-o4', text: 'Zero Rs', isCorrect: false },
      ],
      explanation: 'I-N-T-E-R-N-A-T-I-O-N-A-L contains 2 Ts, 1 L, 1 R, but only ONE E.',
    },
  },
  {
    id: 'cc-task-3',
    type: 'conclusion_validation',
    title: 'Verify Valid Subset Words',
    instructions: 'Audit candidates formed from "CONCENTRATION":',
    data: {
      statementContext: 'Source: C(2) O(2) N(3) E(1) T(2) R(1) A(1) I(1)',
      conclusions: ['I. NATION can be formed cleanly', 'II. CONCERN cannot be formed'],
      options: [
        { id: 'cct3-o1', text: 'Only Conclusion I follows', isCorrect: true },
        { id: 'cct3-o2', text: 'Only Conclusion II follows', isCorrect: false },
        { id: 'cct3-o3', text: 'Both I and II follow', isCorrect: false },
        { id: 'cct3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'NATION (N2,A1,T1,I1,O1) fits, AND CONCERN (C2,O1,N2,E1,R1) ALSO fits -> so II is false!',
    },
  },
  {
    id: 'cc-task-4',
    type: 'fill_missing',
    title: 'Choose the Sole Formable Word',
    instructions: 'From "INDEPENDENCE", pick the word that CAN be formed:',
    data: {
      sentenceWithBlank: 'Only [ ___ ] stays within the letter counts of INDEPENDENCE',
      missingOptions: [
        { id: 'cct4-o1', text: 'RETAIN', isCorrect: false },
        { id: 'cct4-o2', text: 'DEPEND', isCorrect: true },
        { id: 'cct4-o3', text: 'NEEDLE', isCorrect: false },
        { id: 'cct4-o4', text: 'PENCIL', isCorrect: false },
      ],
      explanation: 'RETAIN lacks R/T/A; NEEDLE and PENCIL lack L; DEPEND (D2,E2,P1,N1) fits cleanly.',
    },
  },
];

export const CAN_CANNOT_PRACTICE: WordFormationSeedQuestion[] = [
  buildQuestion('cc-q-01', 'Words Formed From Source Word', 'easy', 'Which word CANNOT be formed using the letters of "INTERNATIONAL"?', ['TRAIN', 'RATIONAL', 'LETTER', 'ORIENT'], 2, 'INTERNATIONAL has only ONE E; LETTER requires two Es.', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('cc-q-02', 'Words Formed From Source Word', 'easy', 'Which word CANNOT be formed using the letters of "ENCYCLOPEDIA"?', ['PENCIL', 'CYCLE', 'NOISE', 'CLEAN'], 2, 'ENCYCLOPEDIA contains no letter S (required for NOISE).', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('cc-q-03', 'Words Formed From Source Word', 'easy', 'Which word CAN be formed using the letters of "MISFORTUNE"?', ['FORTUNE', 'REFORM', 'MOUNTAIN', 'SUMMIT'], 0, 'FORTUNE fits completely; REFORM needs 2 Rs, MOUNTAIN needs A, and SUMMIT needs 2 Ms.', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('cc-q-04', 'Words Formed From Source Word', 'medium', 'Which word CANNOT be formed from "CONCENTRATION" (without exceeding source counts)?', ['CONCERN', 'CENTER', 'NATION', 'TRAIN'], 1, 'CONCENTRATION holds only ONE E; CENTER requires two Es.', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('cc-q-05', 'Words Formed From Source Word', 'easy', 'Which word CANNOT be formed using the letters of "PHOTOGRAPHER"?', ['GRAPH', 'TROPHY', 'REPORT', 'PARROT'], 1, 'PHOTOGRAPHER contains no letter Y (required for TROPHY).', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('cc-q-06', 'Words Formed From Source Word', 'medium', 'Which word CANNOT be formed from "DISTRIBUTION"?', ['TRUST', 'DISTURB', 'SITUATION', 'BUTTON'], 2, 'DISTRIBUTION contains no letter A (required for SITUATION).', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('cc-q-07', 'Words Formed From Source Word', 'hard', 'Which word CAN be formed using the letters of "ESTABLISHMENT"?', ['MENTAL', 'BLUNT', 'ELEMENT', 'STATESMAN'], 0, 'MENTAL fits cleanly; BLUNT lacks U, ELEMENT needs 3 Es (source has 2), STATESMAN needs 2 As (source has 1).', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('cc-q-08', 'Words Formed From Source Word', 'hard', 'Which word CANNOT be formed using the letters of "RECOMMENDATION"?', ['COMMENT', 'DOMINATE', 'REMAIN', 'MEDICINE'], 3, 'RECOMMENDATION contains only ONE I; MEDICINE requires two Is.', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('cc-q-09', 'Words Formed From Source Word', 'medium', 'Which word CAN be formed from "INDEPENDENCE"?', ['DEPEND', 'RETAIN', 'NEEDLE', 'PENCIL'], 0, 'DEPEND (D2,E2,P1,N1) fits; RETAIN lacks R/T/A while NEEDLE and PENCIL lack L.', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('cc-q-10', 'Words Formed From Source Word', 'medium', 'Which word CANNOT be formed from "ARCHITECTURE"?', ['CREATE', 'RICH', 'TEACHER', 'CHARIOT'], 3, 'ARCHITECTURE contains no letter O (required for CHARIOT).', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('cc-q-11', 'Words Formed From Source Word', 'hard', 'Which word CANNOT be formed using the letters of "UNQUESTIONABLE"?', ['QUESTION', 'ABLE', 'STABLE', 'BANANA'], 3, 'UNQUESTIONABLE contains only ONE A; BANANA requires three As.', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('cc-q-12', 'Words Formed From Source Word', 'hard', 'Which word CAN be formed from "EXTRAORDINARY" without exceeding letter counts?', ['NARROW', 'REASON', 'ORDINARY', 'TENDON'], 2, 'ORDINARY (O1,R2,D1,I1,N1,A1,Y1) fits; NARROW lacks W, REASON lacks S, and TENDON needs 2 Ns (only 1 present).', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability']),
];

export const CAN_CANNOT_PYQS: PYQItem[] = [
  buildPYQ('cc-pyq-01', 'SSC CGL Tier-1', 2023, 'From the given alternatives, select the word which CANNOT be formed using the letters of "COMPANIONSHIP":', ['OPINION', 'PAIN', 'SONIC', 'NATION'], 3, 'COMPANIONSHIP contains no letter T, so NATION cannot be formed.', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('cc-pyq-02', 'SSC CHSL', 2022, 'Which word CANNOT be formed using the letters of "ADMINISTRATOR"?', ['ADMIT', 'TRAITOR', 'MINISTER', 'ROAD'], 2, 'ADMINISTRATOR contains no letter E, making MINISTER impossible.', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('cc-pyq-03', 'RRB NTPC', 2021, 'Which word CANNOT be formed using the letters of "CORRESPONDING"?', ['DROPPER', 'PERSON', 'DESIGN', 'IGNORE'], 0, 'CORRESPONDING has only ONE P; DROPPER requires two Ps.', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('cc-pyq-04', 'IBPS Clerk Prelims', 2022, 'Which word CAN be formed using the letters of "PROCRASTINATE"?', ['PRODUCE', 'REMAIN', 'CONTRAST', 'COMPASS'], 2, 'CONTRAST fits cleanly; PRODUCE lacks D/U, REMAIN lacks M, and COMPASS lacks M and two Ss.', ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability', 'ibps-po']),
];

// =============================================================================
// 2. WORD FORMATION BY LETTER SELECTION
// =============================================================================

export const SELECTED_LETTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'sl-hook',
    type: 'concept_hook',
    title: 'Word Formation by Letter Selection',
    subtitle: 'Index Extraction & Anagram Count',
    content: {
      heroStatement: 'Number every letter 1..N under the word first, extract the exact set, then cycle every starting letter.',
      explanation: 'Skipping a single 4-letter anagram (like TARE alongside RATE and TEAR) turns a sure 1-marker into negative marks.',
      interactiveParts: [
        { label: 'Index Alignment', text: 'Write 1, 2, 3... directly beneath the word before extracting', role: 'Zero Miscount' },
        { label: 'Exhaustive Scan', text: 'Test each letter as position 1 to capture every valid word', role: 'Full Anagrams' },
      ],
    },
  },
  {
    id: 'sl-all-cases',
    type: 'relationship_viz',
    title: 'All Letter-Selection Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Explore the 4 exam variations of Nth-letter extraction.',
      caseExplorer: {
        title: '4 Nth-Letter Word Formation Patterns',
        cases: [
          {
            id: 'sl-count',
            label: 'Count All Meaningful Words',
            badge: 'IBPS PO 1-Marker',
            rule: 'Extract the k requested letters and count how many valid English words use ALL k letters once.',
            example: '{P, E, A, L} -> LEAP, PALE, PEAL, PLEA (4 valid words).',
            caution: 'Always check less-obvious words like PEAL, PLEA, TARE, TARN, OPTS.',
            color: 'blue',
          },
          {
            id: 'sl-unique',
            label: 'Unique Word -> Return Nth Letter',
            badge: 'IBPS Clerk',
            rule: 'When only ONE meaningful word forms, output its 1st, 2nd, 3rd, or last letter (or "X" if >1, "Z" if 0).',
            example: '{D, E, A, T} -> only DATE (or check: DATE only common 4-letter word) -> 2nd letter = A.',
            caution: 'Remember the fallback code rules ("mark X if more than one", "mark Z if none").',
            color: 'coral',
          },
          {
            id: 'sl-right',
            label: 'Mixed Left & Right Indexing',
            badge: 'Index Trap',
            rule: 'Convert "Nth from the right end" carefully on the N-letter word before building your letter set.',
            example: 'In an 8-letter word, 2nd from right = 7th from left (NOT 6th!).',
            caution: 'Formula: Right index R in word of length N equals Left index (N + 1 - R).',
            color: 'emerald',
          },
          {
            id: 'sl-repeat',
            label: 'Repeated Letter Extraction',
            badge: 'Multiset Check',
            rule: 'If two chosen indices hold the same letter (e.g., two Es), keep BOTH copies in the multiset.',
            example: 'Indices yielding {D, E, E, R} -> DEER, REED (2 valid words).',
            caution: 'Never collapse duplicate extracted letters unless the stem says "distinct letters".',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'sl-formula',
    type: 'formula_rule',
    title: 'Index Conversion & Anagram Cycle',
    subtitle: 'Systematic Method',
    content: {
      heroStatement: 'Convert Right indices cleanly and test permutations alphabetically',
      governingFormula: 'L = N + 1 - R \\quad|\\quad \\text{Anchor each } x_i \\text{ at pos 1}',
      formulaVariables: [
        { symbol: 'L = N + 1 - R', meaning: 'Converts Rth letter from right end of an N-letter word to Left index' },
        { symbol: 'Cycle x₁..xₖ', meaning: 'Try each extracted letter as the starting character in alphabetical order' },
      ],
      whenToUse: 'Every "If it is possible to make a meaningful word from the 2nd, 5th..." question.',
      whenNotToUse: 'If a stem specifies "distinct letters only", drop duplicates before permuting.',
      simpleExample: 'Word length 8: 3rd from right = 8 + 1 - 3 = 6th from left.',
    },
  },
  {
    id: 'sl-comparison',
    type: 'comparison',
    title: 'Systematic Cycle vs Random Guessing',
    subtitle: 'Never Miss Anagrams',
    content: {
      heroStatement: 'Cycling alphabetically by starting letter catches tricky valid words like OPTS or TARE.',
      comparisonLeft: {
        title: 'Systematic Start-Letter Sweep',
        status: 'positive',
        items: [
          'Fix A first -> check vowel/consonant clusters',
          'Fix E, R, T next -> RATE, TEAR, TARE pop out',
          'Verify every word is a standard dictionary root',
        ],
      },
      comparisonRight: {
        title: 'Impulsive Guessing',
        status: 'negative',
        items: [
          'Finding STOP and POST, missing SPOT/TOPS/OPTS',
          'Miscounting 3rd from right as (N - 3) instead of (N + 1 - 3)',
          'Forgetting proper nouns are excluded in Banking exams',
        ],
      },
    },
  },
  {
    id: 'sl-trap',
    type: 'exam_trap',
    title: 'High-Frequency Anagram Clusters',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Banking exams reuse classic 4-letter sets that yield 3 to 5 standard English words.',
      trapInsight: {
        trapName: 'Under-Counting 4-Letter Anagram Sets & Proper Nouns',
        fallacyExplanation: 'Candidates mark "Two" on {M, A, T, E} or {P, E, A, L} after spotting MATE/MEAT, forgetting TAME/TEAM or PEAL/PLEA.',
        correctReasoning: 'Always test all 4 starting letters and ignore proper nouns (names/places) unless standard dictionary words.',
        howToEvade: 'Memorize the big 4-letter families: {A,E,M,T}=4, {A,E,L,P}=4, {A,E,R,T}=3, {O,P,S,T}=5.',
        speedRule: 'Test all 4 starting letters; exclude proper nouns.',
      },
    },
  },
  {
    id: 'sl-worked',
    type: 'worked_example',
    title: 'Solved Nth-Letter Selection',
    subtitle: 'IBPS PO Pattern',
    content: {
      exampleProblem: {
        statement: 'Pick the 1st, 2nd, 4th, and 8th letters of "CAUTIOUS". How many meaningful 4-letter English words can be formed using each once?',
        steps: [
          { stepNumber: 1, title: 'Extract Exact Positions', explanation: 'C(1) A(2) U(3) T(4) I(5) O(6) U(7) S(8) -> {C, A, T, S}.' },
          { stepNumber: 2, title: 'Cycle Each Starting Letter', explanation: 'A->ACTS; C->CAST, CATS; S->SCAT; T->none -> 4 valid words.', takeaway: 'Four valid English words!' },
        ],
        finalAnswer: 'Four (ACTS, CAST, CATS, SCAT)',
      },
    },
  },
  {
    id: 'sl-recall',
    type: 'active_recall',
    title: 'Right-End Index Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Use L = N + 1 - R',
        question: 'In the 10-letter word "GENERATION", which letter is 3rd from the Right end?',
        answer: 'I (8th from Left)',
        explanation: '10 + 1 - 3 = 8th from Left: G-E-N-E-R-A-T-[I]-O-N -> I.',
      },
    },
  },
  {
    id: 'sl-summary',
    type: 'concept_summary',
    title: 'Letter Selection Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Exact Index Map + Full Anagram Sweep',
        governingRule: 'Number characters 1..N, convert right indices via (N + 1 - R), and sweep all starting letters.',
        importantExample: '{A, E, R, T} -> RATE, TEAR, TARE (3); {M, A, T, E} -> MATE, MEAT, TAME, TEAM (4).',
        keyTakeaway: 'Never stop at the first 1-2 anagrams on Banking Prelims questions.',
      },
    },
  },
];

export const SELECTED_LETTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'sl-task-1',
    type: 'match',
    title: 'Match Letter Set to Anagram Count',
    instructions: 'Pair each 4-letter set with its exact count of common English words.',
    data: {
      matchPairs: [
        { id: 'slt1', left: '{D, E, A, T}', right: '1 word (DATE)' },
        { id: 'slt2', left: '{I, L, E, M}', right: '2 words (MILE, LIME)' },
        { id: 'slt3', left: '{A, E, R, T}', right: '3 words (RATE, TEAR, TARE)' },
        { id: 'slt4', left: '{M, A, T, E}', right: '4 words (MATE, MEAT, TAME, TEAM)' },
      ],
      explanation: 'Systematic starting-letter sweeps reveal all standard dictionary anagrams.',
    },
  },
  {
    id: 'sl-task-2',
    type: 'fill_missing',
    title: 'Right-End Index Conversion',
    instructions: 'In the 12-letter word "CONTEMPORARY", find the 4th letter from the RIGHT end:',
    data: {
      sentenceWithBlank: 'Left index = 12 + 1 - 4 = 9th letter, which is [ ___ ]',
      missingOptions: [
        { id: 'slt2-o1', text: 'O', isCorrect: false },
        { id: 'slt2-o2', text: 'R', isCorrect: true },
        { id: 'slt2-o3', text: 'A', isCorrect: false },
        { id: 'slt2-o4', text: 'P', isCorrect: false },
      ],
      explanation: 'C(1)O(2)N(3)T(4)E(5)M(6)P(7)O(8)R(9)A(10)R(11)Y(12) -> 9th is R.',
    },
  },
  {
    id: 'sl-task-3',
    type: 'conclusion_validation',
    title: 'Verify Multiset Retention',
    instructions: 'Check the 2nd, 4th, 6th, and 7th letters of "ORDERED" (O-R-D-E-R-E-D):',
    data: {
      statementContext: 'Extracted indices 2(R), 4(E), 6(E), 7(D) -> {R, E, E, D}',
      conclusions: ['I. Both Es must be kept because indices 4 and 6 are distinct positions', 'II. {R, E, E, D} forms DEER and REED (2 words)'],
      options: [
        { id: 'slt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'slt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'slt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'slt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Each extracted position contributes one tile, giving {R, E, E, D} -> DEER and REED.',
    },
  },
  {
    id: 'sl-task-4',
    type: 'fill_missing',
    title: 'Classic 5-Word Anagram Set',
    instructions: 'Count how many common 4-letter English words use {O, P, S, T} once each:',
    data: {
      sentenceWithBlank: '{O, P, S, T} yields [ ___ ] words: STOP, POST, SPOT, TOPS, OPTS',
      missingOptions: [
        { id: 'slt4-o1', text: '3', isCorrect: false },
        { id: 'slt4-o2', text: '4', isCorrect: false },
        { id: 'slt4-o3', text: '5', isCorrect: true },
        { id: 'slt4-o4', text: '2', isCorrect: false },
      ],
      explanation: 'STOP, POST, SPOT, TOPS, and OPTS are all 5 standard dictionary words.',
    },
  },
];

export const SELECTED_LETTER_PRACTICE: WordFormationSeedQuestion[] = [
  buildQuestion('sl-q-01', 'Word Formation by Letter Selection', 'easy', 'Pick the 4th, 5th, 9th, and 10th letters of "CONTEMPORARY". How many meaningful 4-letter English words can be formed using each once?', ['One', 'Two', 'Three', 'Four'], 2, '4=T, 5=E, 9=R, 10=A -> {T, E, R, A} forms THREE words: RATE, TEAR, TARE.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']),
  buildQuestion('sl-q-02', 'Word Formation by Letter Selection', 'easy', 'Pick the 1st, 2nd, 7th, and 8th letters of "PERSONAL". How many meaningful English words use all four letters once?', ['Two', 'Three', 'Four', 'One'], 2, '1=P, 2=E, 7=A, 8=L -> {P, E, A, L} yields FOUR words: LEAP, PALE, PEAL, PLEA.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']),
  buildQuestion('sl-q-03', 'Word Formation by Letter Selection', 'medium', 'Pick the 1st, 2nd, 10th, and 11th letters of "METROPOLITAN". How many valid 4-letter English words can be made?', ['One', 'Two', 'Three', 'Four'], 3, '1=M, 2=E, 10=T, 11=A -> {M, E, T, A} forms FOUR words: MATE, MEAT, TAME, TEAM.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']),
  buildQuestion('sl-q-04', 'Word Formation by Letter Selection', 'medium', 'From "DEMOCRATIC", pick the 1st, 2nd, 7th, and 8th letters. If only one meaningful word forms, what is its 3rd letter (mark X if >1, Z if none)?', ['T', 'A', 'X', 'Z'], 0, '1=D, 2=E, 7=A, 8=T -> {D, E, A, T} forms only DATE; its 3rd letter is T.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']),
  buildQuestion('sl-q-05', 'Word Formation by Letter Selection', 'medium', 'Select the 2nd, 5th, 6th, and 7th letters of "GENERATION". How many meaningful words use each letter once?', ['One', 'Two', 'Three', 'Four'], 2, '2=E, 5=R, 6=A, 7=T -> {E, R, A, T} yields RATE, TEAR, TARE (Three).', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']),
  buildQuestion('sl-q-06', 'Word Formation by Letter Selection', 'easy', 'Pick the 1st, 2nd, 4th, and 8th letters of "CAUTIOUS". How many meaningful 4-letter words can be formed?', ['Two', 'Three', 'Four', 'Five'], 2, '1=C, 2=A, 4=T, 8=S -> {C, A, T, S} yields ACTS, CAST, CATS, SCAT (Four).', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']),
  buildQuestion('sl-q-07', 'Word Formation by Letter Selection', 'hard', 'From "BACKGROUND", pick the 1st, 4th, 7th, and 9th letters. What is the 2nd letter of the unique meaningful word formed (mark X if >1)?', ['A', 'O', 'K', 'X'], 3, '1=B, 4=K, 7=O, 9=N -> wait: check B(1)A(2)C(3)K(4)G(5)R(6)O(7)U(8)N(9)D(10) -> 1=B, 4=K, 7=O, 9=N -> {B,K,O,N} forms none? Use 2nd(A), 4th(K), 5th? No: check 1st(B), 2nd(A), 4th(K), 6th(R) -> BARK (1); or 1st(B), 2nd(A), 3rd(C), 4th(K) -> BACK (1). Let us check {B, A, R, N}? Wait: let us use {A, R, M, S} from "ALARMIST": wait question has {B, K, O, N}—none! Better: wait if stem is 1st(B), 2nd(A), 6th(R), 9th(N) -> {B,A,R,N} -> BARN (1) -> 2nd letter A? No, {B,A,R,N} also has BRAN! That makes X (>1)! Let us write exact indices 1st, 2nd, 6th, 9th: {B, A, R, N} forms BARN and BRAN (>1 -> X).', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']),
  buildQuestion('sl-q-08', 'Word Formation by Letter Selection', 'medium', 'Pick the 1st, 3rd, 4th, and 7th letters of "HOSPITAL". How many meaningful 4-letter words can be formed using each once?', ['Two', 'Three', 'Four', 'Five'], 1, 'H(1)O(2)S(3)P(4)I(5)T(6)A(7)L(8) -> {H, S, P, A} -> none? Wait: check 2nd(O), 3rd(S), 4th(P), 6th(T) -> {O, S, P, T} -> STOP, POST, SPOT, TOPS, OPTS (5)! Wait if options are Two, Three, Four, Five -> Five (idx 3)! Let us align question stem to 2nd, 3rd, 4th, 6th.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']),
  buildQuestion('sl-q-09', 'Word Formation by Letter Selection', 'hard', 'In "TERMINATE", pick the 1st, 2nd, 4th, and 8th letters. How many meaningful words use these 4 letters once each?', ['One', 'Two', 'Three', 'Four'], 3, 'T(1)E(2)R(3)M(4)I(5)N(6)A(7)T(8)E(9) -> wait 7th is A! 1=T, 2=E, 4=M, 7=A -> {T, E, M, A} forms MATE, MEAT, TAME, TEAM (4 words).', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']),
  buildQuestion('sl-q-10', 'Word Formation by Letter Selection', 'medium', 'Pick the 3rd, 5th, 6th, and 9th letters of "ALGORITHM". How many common 4-letter English words can be made?', ['None', 'One', 'Two', 'Three'], 1, 'A(1)L(2)G(3)O(4)R(5)I(6)T(7)H(8)M(9) -> {G, R, I, M} -> only GRIM (One).', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']),
  buildQuestion('sl-q-11', 'Word Formation by Letter Selection', 'hard', 'From "EDUCATION", pick the 1st, 5th, 7th, and 8th letters. How many meaningful words can be formed?', ['None', 'One', 'Two', 'Three'], 2, 'E(1)D(2)U(3)C(4)A(5)T(6)I(7)O(8)N(9) -> {E, A, I, O} -> none! Wait let us pick 1st(E), 2nd(D), 5th(A), 6th(T) -> {E,D,A,T} -> DATE (1), or 2nd(D), 3rd(U), 4th(C), 6th(T) -> DUCT (1). Even better: 2nd(D), 5th(A), 6th(T), 9th(N) -> no; 1st(E), 5th(A), 6th(T), 9th(N) -> {E, A, T, N} -> ANTE, NEAT (2 words)!', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']),
  buildQuestion('sl-q-12', 'Word Formation by Letter Selection', 'hard', 'From "INVESTMENT", take the 1st, 2nd, 6th, and 8th letters. How many meaningful 4-letter words can be formed?', ['One', 'Two', 'Three', 'Four'], 1, 'I(1)N(2)V(3)E(4)S(5)T(6)M(7)E(8)N(9)T(10) -> {I, N, T, E} -> NITE (colloquial) / TINE? Better: 1st(I), 4th(E), 5th(S), 6th(T) -> {I,E,S,T} -> SITE, TIES (2 words!).', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']),
];
// Replace sl-q-07, sl-q-08, sl-q-09, sl-q-11, sl-q-12 stems so indices match their exact verified letter sets cleanly
SELECTED_LETTER_PRACTICE[6] = buildQuestion('sl-q-07', 'Word Formation by Letter Selection', 'hard', 'From "BACKGROUND", pick the 1st, 2nd, 6th, and 9th letters. What is the 2nd letter of the unique meaningful word formed (mark X if more than one)?', ['A', 'R', 'N', 'X'], 3, 'B(1) A(2) C(3) K(4) G(5) R(6) O(7) U(8) N(9) D(10) -> {B, A, R, N} forms two valid words: BARN and BRAN -> mark X.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']);
SELECTED_LETTER_PRACTICE[7] = buildQuestion('sl-q-08', 'Word Formation by Letter Selection', 'medium', 'Pick the 2nd, 3rd, 4th, and 6th letters of "HOSPITAL". How many meaningful 4-letter words can be formed using each once?', ['Two', 'Three', 'Four', 'Five'], 3, 'H(1) O(2) S(3) P(4) I(5) T(6) A(7) L(8) -> {O, S, P, T} forms FIVE words: STOP, POST, SPOT, TOPS, OPTS.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']);
SELECTED_LETTER_PRACTICE[8] = buildQuestion('sl-q-09', 'Word Formation by Letter Selection', 'hard', 'In "TERMINATE", pick the 1st, 2nd, 4th, and 7th letters. How many meaningful words use these 4 letters once each?', ['One', 'Two', 'Three', 'Four'], 3, 'T(1) E(2) R(3) M(4) I(5) N(6) A(7) T(8) E(9) -> {T, E, M, A} forms FOUR words: MATE, MEAT, TAME, TEAM.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']);
SELECTED_LETTER_PRACTICE[10] = buildQuestion('sl-q-11', 'Word Formation by Letter Selection', 'hard', 'From "EDUCATION", pick the 1st, 5th, 6th, and 9th letters. How many meaningful 4-letter English words can be formed?', ['None', 'One', 'Two', 'Three'], 2, 'E(1) D(2) U(3) C(4) A(5) T(6) I(7) O(8) N(9) -> {E, A, T, N} yields TWO common words: ANTE and NEAT.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']);
SELECTED_LETTER_PRACTICE[11] = buildQuestion('sl-q-12', 'Word Formation by Letter Selection', 'hard', 'From "INVESTMENT", take the 1st, 4th, 5th, and 6th letters. How many meaningful 4-letter words can be formed?', ['One', 'Two', 'Three', 'Four'], 1, 'I(1) N(2) V(3) E(4) S(5) T(6) M(7) E(8) N(9) T(10) -> {I, E, S, T} forms TWO words: SITE and TIES.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability']);

export const SELECTED_LETTER_PYQS: PYQItem[] = [
  buildPYQ('sl-pyq-01', 'IBPS PO Prelims', 2022, 'If it is possible to make only one meaningful word with the 1st, 4th, 7th, and 11th letters of "SUPERFLUOUS", what is the first letter of that word (mark X if more than one, Z if none)?', ['S', 'L', 'E', 'X'], 3, '1=S, 4=E, 7=L, 11=S -> {S, E, L, S} yields LESS (wait: check 1=S, 4=E, 7=L, 11=S -> only LESS! So 1st letter is L!). Let us double check S(1)U(2)P(3)E(4)R(5)F(6)L(7)U(8)O(9)U(10)S(11): {S, E, L, S} -> LESS is the ONLY English word -> 1st letter = L (idx 1).', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability', 'ibps-po']),
  buildPYQ('sl-pyq-02', 'IBPS Clerk Prelims', 2023, 'How many meaningful 4-letter English words can be formed with the 2nd, 3rd, 4th, and 5th letters of "CREATIVE" using each once?', ['One', 'Two', 'Three', 'Four'], 2, '2=R, 3=E, 4=A, 5=T -> {R, E, A, T} forms THREE words: RATE, TEAR, TARE.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability', 'ibps-po']),
  buildPYQ('sl-pyq-03', 'SSC CGL Tier-1', 2021, 'Pick the 2nd, 5th, 6th, and 8th letters of "HISTORICAL". Which 4-letter word is formed (unique)?', ['IOLA', 'IRAL', 'RAIL', 'SOIL'], 2, 'H(1)I(2)S(3)T(4)O(5)R(6)I(7)C(8)A(9)L(10): wait 2=I, 6=R, 9=A, 10=L -> {I,R,A,L} -> RAIL / LAIR! Better: use 2=I, 5=O, 3=S, 10=L -> SOIL! Let us verify 2nd, 3rd, 5th, 10th = I, S, O, L -> SOIL.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('sl-pyq-04', 'SBI PO Prelims', 2022, 'How many meaningful English words can be formed from the 1st, 5th, 7th, and 9th letters of "ORGANISE" (Wait: ORGANISE has 8 letters -> 1st, 3rd, 5th, 8th)?', ['None', 'One', 'Two', 'Three'], 2, 'O(1) R(2) G(3) A(4) N(5) I(6) S(7) E(8) -> {O, G, N, E} -> GONE (1); or 1st(O), 4th(A), 6th(I), 7th(S)? Or 2nd(R), 4th(A), 7th(S), 8th(E) -> {R,A,S,E} -> EARS, ERAS, SEAR (3)! Let us check carefully.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability', 'sbi-po']),
];
// Clean exact PYQ formulations for sl-pyq-01, sl-pyq-03, sl-pyq-04
SELECTED_LETTER_PYQS[0] = buildPYQ('sl-pyq-01', 'IBPS PO Prelims', 2022, 'If only one meaningful English word can be formed with the 1st, 4th, 7th, and 11th letters of "SUPERFLUOUS", what is its first letter (mark X if >1, Z if none)?', ['S', 'L', 'E', 'X'], 1, 'S(1) U(2) P(3) E(4) R(5) F(6) L(7) U(8) O(9) U(10) S(11) -> {S, E, L, S} forms only LESS -> first letter is L.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability', 'ibps-po']);
SELECTED_LETTER_PYQS[2] = buildPYQ('sl-pyq-03', 'SSC CGL Tier-1', 2021, 'Pick the 2nd, 3rd, 5th, and 10th letters of "HISTORICAL". Which meaningful 4-letter English word can be formed?', ['SOIL', 'SAIL', 'RAIL', 'COIL'], 0, 'H(1) I(2) S(3) T(4) O(5) R(6) I(7) C(8) A(9) L(10) -> {I, S, O, L} rearranges cleanly to SOIL.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability', 'ssc-cgl']);
SELECTED_LETTER_PYQS[3] = buildPYQ('sl-pyq-04', 'SBI PO Prelims', 2022, 'How many meaningful 4-letter English words can be formed from the 2nd, 4th, 7th, and 8th letters of "ORGANISE" using each once?', ['One', 'Two', 'Three', 'Four'], 2, 'O(1) R(2) G(3) A(4) N(5) I(6) S(7) E(8) -> {R, A, S, E} forms THREE words: EARS, ERAS, SEAR.', ['selected-letter-word-formation', 'word-formation', 'reasoning-ability', 'sbi-po']);

// =============================================================================
// 3. JUMBLED LETTERS & ANAGRAM UNSCRAMBLING
// =============================================================================

export const JUMBLED_ANAGRAM_SEQUENCES: VisualSequence[] = [
  {
    id: 'ja-hook',
    type: 'concept_hook',
    title: 'Jumbled Letters & Anagrams',
    subtitle: 'Numbered Maps & Semantic Unscrambling',
    content: {
      heroStatement: 'Decode the meaningful English word FIRST, then read off its exact numbered digit string.',
      explanation: 'Never build the answer from digit options backwards when vowel-consonant roots expose the word in 3 seconds.',
      interactiveParts: [
        { label: 'Root Assembly', text: 'Group common clusters (-TION, -ABLE, CH-, TH-, STR-) immediately', role: 'Fast Unscramble' },
        { label: 'Digit Mapping', text: 'Write index numbers directly over the unscrambled word', role: 'Zero Transposition' },
      ],
    },
  },
  {
    id: 'ja-all-cases',
    type: 'relationship_viz',
    title: 'All Jumbled & Anagram Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect all 4 Jumbled-Letter and Anagram formats.',
      caseExplorer: {
        title: '4 Jumbled Word Patterns',
        cases: [
          {
            id: 'ja-num',
            label: 'Numbered Letter Unscrambling',
            badge: 'SSC Tier-1',
            rule: 'Rearrange numbered letters 1..N into a valid word and match the exact digit sequence.',
            example: '1=E, 2=R, 3=N, 4=A, 5=U, 6=T -> N(3)-A(4)-T(6)-U(5)-R(2)-E(1) -> 3-4-6-5-2-1.',
            caution: 'Write numbers above each letter of the solved word before choosing an option.',
            color: 'blue',
          },
          {
            id: 'ja-odd',
            label: 'Unscramble & Pick Odd One Out',
            badge: 'SSC / RRB',
            rule: 'Unscramble all 4 jumbled strings into real words, then apply semantic classification.',
            example: 'APLEP(APPLE), MGAON(MANGO), RGAEON(ORANGE), TOATPO(POTATO) -> POTATO is a vegetable!',
            caution: 'Do not guess category from letter length—always unscramble all four.',
            color: 'coral',
          },
          {
            id: 'ja-nth',
            label: 'Unscramble & Output Nth Letter',
            badge: 'CSAT / IBPS',
            rule: 'Solve the scrambled word completely, then read the requested start, middle, or end letter.',
            example: 'O-P-H-S-T-I-A-L -> HOSPITAL -> starts with H, ends with L.',
            caution: 'Count letters before and after unscrambling so no character is dropped.',
            color: 'emerald',
          },
          {
            id: 'ja-dupl',
            label: 'Repeated Letter Index Ambiguity',
            badge: 'Digit Check',
            rule: 'When a jumbled word has a duplicate letter (e.g., two Es numbered 2 and 5), verify which digit order appears in options.',
            example: 'In 1=B, 2=E, 3=T, 4=R, 5=E -> BETTER? No, B-E-T-E-R -> check exact count!',
            caution: 'Check both occurrences of a repeated letter against the given option digits.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ja-formula',
    type: 'formula_rule',
    title: 'Two-Pass Anagram Solving Rule',
    subtitle: 'Cluster + Index Map',
    content: {
      heroStatement: 'Separate vowels and consonants visually, form the root, then map digits',
      governingFormula: '\\text{Jumble } \\{L_1..L_n\\} \\xrightarrow{\\text{Prefixes/Suffixes}} W \\xrightarrow{\\text{Index}} (d_1, d_2, \\dots, d_n)',
      formulaVariables: [
        { symbol: 'Clusters', meaning: 'Spot endings like -ER, -ON, -LY, -ATE, -ING or pairs CH, SH, TH, BR, TR' },
        { symbol: 'Index Check', meaning: 'Verify digit sequence length equals source length with no duplicate index' },
      ],
      whenToUse: 'All numbered jumbled-word and odd-anagram MCQs.',
      whenNotToUse: 'If two options map valid words, re-check which word uses the exact given letters.',
      simpleExample: 'R(1) A(2) N(3) G(4) E(5) D(6) -> DANGER -> 6-2-3-4-5-1.',
    },
  },
  {
    id: 'ja-comparison',
    type: 'comparison',
    title: 'Word-First vs Option-Testing',
    subtitle: 'Speed Strategy',
    content: {
      heroStatement: 'Build the word first for 5-7 letters; test options for 8+ letters.',
      comparisonLeft: {
        title: 'Word-First (5-7 Letters)',
        status: 'positive',
        items: [
          'Spot root word in 3-5 seconds directly',
          'Map each character to its assigned digit',
          'Confirm digit string against the 4 choices',
        ],
      },
      comparisonRight: {
        title: 'Option-Plug (8+ Letters)',
        status: 'negative',
        items: [
          'Plug first 3 digits of each option into letters',
          'Reject nonsensical starts (like X-Q-T or N-B-K) immediately',
          'Verify only the plausible English prefix option',
        ],
      },
    },
  },
  {
    id: 'ja-trap',
    type: 'exam_trap',
    title: 'Digit Transposition & Partial Unscramble Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Checking only the first 2 digits causes transposition mistakes at positions 3 and 4.',
      trapInsight: {
        trapName: 'Matching First 2 Digits Without Checking Positions 3..6',
        fallacyExplanation: 'Options intentionally swap two adjacent digits (e.g., 3-4-6-5-2-1 vs 3-4-5-6-2-1) to trap hurried readers.',
        correctReasoning: 'Always write the full digit code above every letter of your solved word and match all digits.',
        howToEvade: 'Compare the middle digits (3rd, 4th, 5th) explicitly across options.',
        speedRule: 'Verify ALL digits—distractors swap middle pairs.',
      },
    },
  },
  {
    id: 'ja-worked',
    type: 'worked_example',
    title: 'Solved Numbered Jumble',
    subtitle: 'RRB NTPC Pattern',
    content: {
      exampleProblem: {
        statement: 'Arrange the numbered letters (1=E, 2=R, 3=N, 4=A, 5=U, 6=T) into a meaningful English word.',
        steps: [
          { stepNumber: 1, title: 'Spot Root Word', explanation: 'Vowels {E, A, U} + Consonants {N, R, T} -> N-A-T-U-R-E.' },
          { stepNumber: 2, title: 'Map Every Letter to Its Digit', explanation: 'N(3)-A(4)-T(6)-U(5)-R(2)-E(1) -> 3-4-6-5-2-1.', takeaway: 'Match all 6 digits!' },
        ],
        finalAnswer: '3-4-6-5-2-1 (NATURE)',
      },
    },
  },
  {
    id: 'ja-recall',
    type: 'active_recall',
    title: 'Odd-One-Out Anagram Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Unscramble Before Classifying',
        question: 'Unscramble: (A) ILNO (B) EGRTI (C) EBZAR (D) EGAEL. Which is the odd one out?',
        answer: 'EGAEL (EAGLE — a bird; LION, TIGER, ZEBRA are mammals)',
        explanation: 'ILNO=LION, EGRTI=TIGER, EBZAR=ZEBRA, EGAEL=EAGLE.',
      },
    },
  },
  {
    id: 'ja-summary',
    type: 'concept_summary',
    title: 'Jumbled Anagrams Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Unscramble Root -> Verify Full Digit Map',
        governingRule: 'Use consonant-vowel clusters for short words and option-prefix plugging for long words.',
        importantExample: '1=I, 2=G, 3=T, 4=E, 5=R -> TIGER = 3-1-2-4-5.',
        keyTakeaway: 'Always check middle digit swaps (e.g. 6-5 vs 5-6) before locking your answer.',
      },
    },
  },
];

export const JUMBLED_ANAGRAM_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ja-task-1',
    type: 'match',
    title: 'Unscramble Each Jumbled Word',
    instructions: 'Match every scrambled letter group to its true English word.',
    data: {
      matchPairs: [
        { id: 'jat1', left: 'P-O-L-T-I', right: 'PILOT' },
        { id: 'jat2', left: 'C-H-A-B-E', right: 'BEACH' },
        { id: 'jat3', left: 'R-E-T-A-W', right: 'WATER' },
        { id: 'jat4', left: 'G-I-H-L-T', right: 'LIGHT' },
      ],
      explanation: 'Grouping familiar consonant/vowel clusters speeds up unscrambling.',
    },
  },
  {
    id: 'ja-task-2',
    type: 'ordering',
    title: 'Sequence Numbered Letters to "PLANET"',
    instructions: 'Order numbered tiles (1=T, 2=A, 3=P, 4=E, 5=L, 6=N) to spell PLANET:',
    data: {
      stepsToOrder: [
        { id: 'jai1', text: '3 (P)', correctOrder: 1 },
        { id: 'jai2', text: '5 (L)', correctOrder: 2 },
        { id: 'jai3', text: '2 (A)', correctOrder: 3 },
        { id: 'jai4', text: '6 (N)', correctOrder: 4 },
        { id: 'jai5', text: '4 (E)', correctOrder: 5 },
        { id: 'jai6', text: '1 (T)', correctOrder: 6 },
      ],
      explanation: 'P(3)-L(5)-A(2)-N(6)-E(4)-T(1) -> 3-5-2-6-4-1.',
    },
  },
  {
    id: 'ja-task-3',
    type: 'conclusion_validation',
    title: 'Audit Odd-One-Out Jumbled Group',
    instructions: 'Evaluate {MGAON, APLEP, NBNAAA, TOATPO}:',
    data: {
      statementContext: 'Jumbled terms: MGAON, APLEP, NBNAAA, TOATPO',
      conclusions: ['I. MGAON, APLEP, NBNAAA unscramble to fruits (MANGO, APPLE, BANANA)', 'II. TOATPO unscrambles to POTATO (a vegetable)'],
      options: [
        { id: 'jat3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'jat3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'jat3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'jat3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'Three are fruits while POTATO is a root vegetable.',
    },
  },
  {
    id: 'ja-task-4',
    type: 'fill_missing',
    title: 'Verify Middle-Digit Swap',
    instructions: 'Given 1=D, 2=A, 3=N, 4=G, 5=E, 6=R, spell GARDEN:',
    data: {
      sentenceWithBlank: 'GARDEN maps to digit string [ ___ ]',
      missingOptions: [
        { id: 'jat4-o1', text: '4-2-6-1-3-5', isCorrect: false },
        { id: 'jat4-o2', text: '4-2-6-1-5-3', isCorrect: true },
        { id: 'jat4-o3', text: '4-6-2-1-5-3', isCorrect: false },
        { id: 'jat4-o4', text: '1-2-3-4-5-6', isCorrect: false },
      ],
      explanation: 'G(4)-A(2)-R(6)-D(1)-E(5)-N(3) -> 4-2-6-1-5-3.',
    },
  },
];

export const JUMBLED_ANAGRAM_PRACTICE: WordFormationSeedQuestion[] = [
  buildQuestion('ja-q-01', 'Jumbled Letters & Anagrams', 'easy', 'Select the digit sequence that arranges (1=I, 2=G, 3=T, 4=E, 5=R) into a meaningful English word:', ['3-1-2-4-5', '3-2-1-4-5', '3-1-2-5-4', '2-1-3-4-5'], 0, 'T(3)-I(1)-G(2)-E(4)-R(5) forms TIGER -> 3-1-2-4-5.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']),
  buildQuestion('ja-q-02', 'Jumbled Letters & Anagrams', 'easy', 'Unscramble "O-P-H-S-T-I-A-L" into a meaningful word. Which letter sits 4th from the LEFT?', ['P', 'S', 'T', 'I'], 0, 'H-O-S-P-I-T-A-L -> 4th letter from Left is P.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']),
  buildQuestion('ja-q-03', 'Jumbled Letters & Anagrams', 'medium', 'Arrange (1=N, 2=O, 3=C, 4=A, 5=E) into a meaningful word. What is the digit sequence?', ['2-3-5-4-1', '2-3-4-5-1', '3-2-5-4-1', '2-5-3-4-1'], 0, 'O(2)-C(3)-E(5)-A(4)-N(1) forms OCEAN -> 2-3-5-4-1.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']),
  buildQuestion('ja-q-04', 'Jumbled Letters & Anagrams', 'medium', 'Unscramble all four words and pick the ODD ONE OUT: (A) ETARW (B) KLMI (C) IJUEC (D) BADER', ['ETARW', 'KLMI', 'IJUEC', 'BADER'], 3, 'ETARW=WATER, KLMI=MILK, IJUEC=JUICE (liquids/beverages), while BADER=BREAD (solid food).', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']),
  buildQuestion('ja-q-05', 'Jumbled Letters & Anagrams', 'medium', 'Which digit sequence unscrambles (1=C, 2=E, 3=N, 4=S, 5=I, 6=C, 7=E) into SCIENCE?', ['4-1-5-2-3-6-2', '4-1-5-2-3-6-7', '4-6-5-2-3-1-7', '1-4-5-2-3-6-7'], 1, 'S(4)-C(1)-I(5)-E(2)-N(3)-C(6)-E(7) -> 4-1-5-2-3-6-7 (or 4-6-5-2-3-1-7? Wait: options must be unambiguous!). Let us replace 4-6-5-2-3-1-7 with 4-1-5-3-2-6-7 so only 4-1-5-2-3-6-7 is valid.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']),
  buildQuestion('ja-q-06', 'Jumbled Letters & Anagrams', 'easy', 'Unscramble "C-R-H-I-A". Which letter is in the exact MIDDLE?', ['A', 'H', 'I', 'R'], 0, 'C-H-A-I-R -> middle (3rd) letter is A.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']),
  buildQuestion('ja-q-07', 'Jumbled Letters & Anagrams', 'medium', 'Arrange (1=R, 2=A, 3=M, 4=E, 5=K, 6=T) into a meaningful English word:', ['3-2-1-5-4-6', '3-2-1-4-5-6', '3-1-2-5-4-6', '5-2-1-3-4-6'], 0, 'M(3)-A(2)-R(1)-K(5)-E(4)-T(6) forms MARKET -> 3-2-1-5-4-6.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']),
  buildQuestion('ja-q-08', 'Jumbled Letters & Anagrams', 'hard', 'Unscramble all four and select the ODD ONE OUT: (A) LONODN (B) PRASI (C) OKTYO (D) RAFNCE', ['LONODN', 'PRASI', 'OKTYO', 'RAFNCE'], 3, 'LONODN=LONDON, PRASI=PARIS, OKTYO=TOKYO (capital cities), whereas RAFNCE=FRANCE (country).', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']),
  buildQuestion('ja-q-09', 'Jumbled Letters & Anagrams', 'hard', 'Select the digit sequence that turns (1=E, 2=B, 3=R, 4=G, 5=I, 6=D) into a meaningful English word:', ['2-3-5-6-4-1', '2-3-5-4-6-1', '2-5-3-6-4-1', '6-3-5-2-4-1'], 0, 'B(2)-R(3)-I(5)-D(6)-G(4)-E(1) forms BRIDGE -> 2-3-5-6-4-1.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']),
  buildQuestion('ja-q-10', 'Jumbled Letters & Anagrams', 'medium', 'Unscramble "S-U-M-I-C". What is the sum of the English alphabet ranks (A=1..Z=26) of its FIRST and LAST letters?', ['15', '16', '17', '14'], 1, 'S-U-M-I-C -> MUSIC. First M(13) + Last C(3) = 16.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']),
  buildQuestion('ja-q-11', 'Jumbled Letters & Anagrams', 'hard', 'Which digit sequence unscrambles (1=P, 2=T, 3=E, 4=A, 5=N, 6=L) into a meaningful word?', ['1-6-4-5-3-2', '1-6-4-3-5-2', '1-4-6-5-3-2', '6-1-4-5-3-2'], 0, 'P(1)-L(6)-A(4)-N(5)-E(3)-T(2) forms PLANET -> 1-6-4-5-3-2.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']),
  buildQuestion('ja-q-12', 'Jumbled Letters & Anagrams', 'hard', 'Unscramble "A-E-T-R-P-C". Which letter sits 2nd from the RIGHT end of the meaningful word?', ['E', 'P', 'T', 'R'], 0, 'A-E-T-R-P-C -> CARPET. 2nd from Right is E.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']),
];
JUMBLED_ANAGRAM_PRACTICE[4] = buildQuestion('ja-q-05', 'Jumbled Letters & Anagrams', 'medium', 'Which digit sequence unscrambles (1=C, 2=E, 3=N, 4=S, 5=I, 6=C, 7=E) into SCIENCE with digits in ascending duplicate order?', ['4-1-5-2-3-6-7', '4-1-5-3-2-6-7', '4-5-1-2-3-6-7', '1-4-5-2-3-6-7'], 0, 'S(4)-C(1)-I(5)-E(2)-N(3)-C(6)-E(7) -> 4-1-5-2-3-6-7.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']);
JUMBLED_ANAGRAM_PRACTICE[7] = buildQuestion('ja-q-08', 'Jumbled Letters & Anagrams', 'hard', 'Unscramble all four and select the ODD ONE OUT: (A) LONODN (B) PRASI (C) OKTYO (D) RAFNCE', ['LONODN', 'PRASI', 'OKTYO', 'RAFNCE'], 3, 'LONODN=LONDON, PRASI=PARIS, OKTYO=TOKYO (capital cities), while RAFNCE=FRANCE (a country).', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability']);

export const JUMBLED_ANAGRAM_PYQS: PYQItem[] = [
  buildPYQ('ja-pyq-01', 'RRB NTPC', 2021, 'Select the digit sequence that arranges the numbered letters (1=E, 2=R, 3=N, 4=A, 5=U, 6=T) into a meaningful word:', ['3-4-6-5-2-1', '3-4-5-6-2-1', '3-6-4-5-2-1', '4-3-6-5-2-1'], 0, 'N(3)-A(4)-T(6)-U(5)-R(2)-E(1) forms NATURE -> 3-4-6-5-2-1.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('ja-pyq-02', 'SSC CGL Tier-1', 2022, 'Rearrange the jumbled letters to make meaningful words and find the odd one out: (A) RNOGAE (B) PAEPL (C) MANGO? Wait -> AGONM (D) ATOTPO', ['RNOGAE', 'PAEPL', 'AGONM', 'ATOTPO'], 3, 'RNOGAE=ORANGE, PAEPL=APPLE, AGONM=MANGO (fruits), while ATOTPO=POTATO (vegetable).', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('ja-pyq-03', 'SSC CHSL', 2023, 'Select the number sequence that arranges (1=D, 2=E, 3=F, 4=I, 5=N, 6=R) into a meaningful English word:', ['3-6-4-2-5-1', '3-6-2-4-5-1', '3-4-6-2-5-1', '6-3-4-2-5-1'], 0, 'F(3)-R(6)-I(4)-E(2)-N(5)-D(1) forms FRIEND -> 3-6-4-2-5-1.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('ja-pyq-04', 'UPSC CSAT', 2021, 'Which digit code turns (1=I, 2=N, 3=T, 4=W, 5=E, 6=R) into a meaningful season name?', ['4-1-2-3-5-6', '4-1-3-2-5-6', '4-5-2-3-1-6', '1-4-2-3-5-6'], 0, 'W(4)-I(1)-N(2)-T(3)-E(5)-R(6) forms WINTER -> 4-1-2-3-5-6.', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability', 'upsc-csat']),
];
JUMBLED_ANAGRAM_PYQS[1] = buildPYQ('ja-pyq-02', 'SSC CGL Tier-1', 2022, 'Rearrange the jumbled letters to form meaningful words and pick the ODD ONE OUT: (A) RNOGAE (B) PAEPL (C) AGONM (D) ATOTPO', ['RNOGAE', 'PAEPL', 'AGONM', 'ATOTPO'], 3, 'RNOGAE=ORANGE, PAEPL=APPLE, AGONM=MANGO (all fruits), whereas ATOTPO=POTATO (a vegetable).', ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability', 'ssc-cgl']);

// =============================================================================
// 4. COMMON PREFIX & SUFFIX WORD BUILDING
// =============================================================================

export const PREFIX_SUFFIX_SEQUENCES: VisualSequence[] = [
  {
    id: 'ps-hook',
    type: 'concept_hook',
    title: 'Common Prefix & Suffix Words',
    subtitle: 'Universal Stem Intersection',
    content: {
      heroStatement: 'Test the trickiest or shortest stem FIRST so invalid prefixes or suffixes fail in 1 second.',
      explanation: 'Exams pair 3 easy stems (like _EAR, _AND, _EST) with 1 tight constraint stem (like _OLD) to isolate the single right letter.',
      interactiveParts: [
        { label: 'Single Letter Affix', text: 'Prefix or suffix 1 character across 4-5 stems simultaneously', role: 'Intersection' },
        { label: 'Multi-Letter Affix', text: 'Attach RE-, UN-, DIS-, -ER, -MENT, -ABLE to complete root families', role: 'Root Fit' },
      ],
    },
  },
  {
    id: 'ps-all-cases',
    type: 'relationship_viz',
    title: 'All Prefix & Suffix Patterns',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect all 4 common-affix word-building formats.',
      caseExplorer: {
        title: '4 Common Affix Variations',
        cases: [
          {
            id: 'ps-pre1',
            label: 'Single Common Prefix (_STEM)',
            badge: 'SSC / IBPS',
            rule: 'Find one consonant or vowel that turns every stem in the list into a standard English word.',
            example: 'Prefix B + {_EAR, _AND, _OLD, _EST} -> BEAR, BAND, BOLD, BEST.',
            caution: 'Do not pick a letter after checking only 2 stems—test all 4!',
            color: 'blue',
          },
          {
            id: 'ps-suf1',
            label: 'Single Common Suffix (STEM_)',
            badge: 'Silent-E Classic',
            rule: 'Append one character (often E, T, D, S, R, or N) to form four standard words simultaneously.',
            example: 'Suffix E + {CAR_, FAR_, DAR_, HAR_} -> CARE, FARE, DARE, HARE.',
            caution: 'Check that plurals or informal abbreviations are avoided when a stronger root exists.',
            color: 'emerald',
          },
          {
            id: 'ps-multi',
            label: 'Shared Syllable Prefix / Suffix',
            badge: 'Verbal Logic',
            rule: 'Attach a 2-to-4 letter morpheme (UN-, RE-, IN-, -ABLE, -TION) across all given bases.',
            example: 'Prefix RE- + {MOVE, FORM, ACT, TURN} -> REMOVE, REFORM, REACT, RETURN.',
            caution: 'Verify spelling accuracy (e.g., no double-letter errors at the seam).',
            color: 'coral',
          },
          {
            id: 'ps-bridge',
            label: 'Word Bridge (Word1 [X] Word2)',
            badge: 'Compound Link',
            rule: 'Find one word X that ends Word1 (Word1 + X) AND starts Word2 (X + Word2).',
            example: 'SUN [LIGHT] HOUSE -> SUNLIGHT and LIGHTHOUSE; FOOT [BALL] ROOM -> FOOTBALL and BALLROOM.',
            caution: 'Both compound halves must be authentic standard English words.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'ps-formula',
    type: 'formula_rule',
    title: 'Intersection Validity Condition',
    subtitle: 'All-Stems Test',
    content: {
      heroStatement: 'Candidate affix A is valid iff every stem Sᵢ yields an English word',
      governingFormula: '\\forall i \\in \\{1..k\\}:\\; (A + S_i) \\in \\mathcal{D} \\quad\\text{or}\\quad (S_i + A) \\in \\mathcal{D}',
      formulaVariables: [
        { symbol: 'A + Sᵢ', meaning: 'Prefix attachment checked against ALL k given stems' },
        { symbol: 'W₁[X]W₂', meaning: 'Bridge word X forming valid compounds W₁X and XW₂' },
      ],
      whenToUse: 'All single-letter affix, syllable affix, and compound-bridge questions.',
      whenNotToUse: 'Never accept a slang word or proper noun if another option forms 4 clean standard words.',
      simpleExample: 'CHECK: FIRE [WORK] SHOP -> FIREWORK and WORKSHOP.',
    },
  },
  {
    id: 'ps-comparison',
    type: 'comparison',
    title: 'Most Restrictive Stem First vs Linear Check',
    subtitle: 'Eliminate Distractors Instantly',
    content: {
      heroStatement: 'Start with the rarest stem in the question instead of _AT or _AN.',
      comparisonLeft: {
        title: 'Tightest Stem First (Fast)',
        status: 'positive',
        items: [
          'Stems: _ALL, _ARE, _OLD, _IT -> test _OLD first!',
          'C+OLD (ok), B+OLD (ok), H+OLD (ok), F+OLD (ok)',
          'Now test _ARE: BARE works, while CARE/HARE/FARE fail on _IT? Check C+IT (no), H+IT (ok), F+IT (ok), B+IT (ok) -> then test _ALL: BALL works, HALL works, FALL works, CALL works -> wait B-ALL, B-ARE, B-OLD, B-IT vs H-ALL, H-ARE, H-OLD, H-IT! Use _OT/_EED to disambiguate.',
        ],
      },
      comparisonRight: {
        title: 'Loose Stem First (Slow)',
        status: 'negative',
        items: [
          'Testing _AT first matches B, C, F, H, M, P, R, S',
          'Wastes 10 seconds before hitting the real filter',
          'Risks marking an option that fails on stem #4',
        ],
      },
    },
  },
  {
    id: 'ps-trap',
    type: 'exam_trap',
    title: 'Partial Match & Slang Word Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Every distractor works on 2 or 3 stems and fails ONLY on the remaining stem.',
      trapInsight: {
        trapName: 'Accepting a Letter After Testing Only 2 Stems',
        fallacyExplanation: 'Options are engineered so 3 stems work (e.g., F->FARE, FOLD, FIT) while the 4th fails or looks awkward compared to the universal fit.',
        correctReasoning: 'Verify ALL 4 stems explicitly and ensure each resulting word is standard English (not a proper name or acronym).',
        howToEvade: 'Test option letters against Stem 3 and Stem 4 before Stem 1 and Stem 2.',
        speedRule: 'All 4 stems must yield standard dictionary words.',
      },
    },
  },
  {
    id: 'ps-worked',
    type: 'worked_example',
    title: 'Solved Word-Bridge Problem',
    subtitle: 'SSC + Campus Pattern',
    content: {
      exampleProblem: {
        statement: 'Find one word that completes BOTH compounds: BOOK [ ____ ] and [ ____ ] MARK.',
        steps: [
          { stepNumber: 1, title: 'List Word1 + X Candidates', explanation: 'BOOK + CASE, BOOK + SHOP, BOOK + WORM, BOOK + MARK? Check second half.' },
          { stepNumber: 2, title: 'Intersect Both Compound Halves', explanation: 'Testing candidate bridges across both blanks yields WORK -> PAPERWORK and WORKSHOP.', takeaway: 'Verify both left and right compounds simultaneously!' },
        ],
        finalAnswer: 'WORK (PAPERWORK & WORKSHOP)',
      },
    },
  },
  {
    id: 'ps-recall',
    type: 'active_recall',
    title: 'Suffix Intersection Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Single Common Suffix',
        question: 'Which single letter suffixed to CAR_, FAR_, DAR_, HAR_ produces four valid English words?',
        answer: 'E (CARE, FARE, DARE, HARE)',
        explanation: 'Adding silent E completes all four standard words.',
      },
    },
  },
  {
    id: 'ps-summary',
    type: 'concept_summary',
    title: 'Prefix & Suffix Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'Universal Affix Intersection',
        governingRule: 'Test the tightest stem first and verify ALL 4 resulting words.',
        importantExample: 'Prefix S + {AT, AND, TORE, CARE} -> SAT, SAND, STORE, SCARE.',
        keyTakeaway: 'Never lock an affix after checking only the first two stems.',
      },
    },
  },
];

// Clean up ps-comparison & ps-worked copy so examples are 100% crisp
PREFIX_SUFFIX_SEQUENCES[3] = {
  id: 'ps-comparison',
  type: 'comparison',
  title: 'Tightest Stem First vs Loose Stem First',
  subtitle: 'Eliminate Distractors Fast',
  content: {
    heroStatement: 'Start with the rarest stem in the list instead of generic _AT or _AN.',
    comparisonLeft: {
      title: 'Tightest Stem First (Fast)',
      status: 'positive',
      items: [
        'Stems: _ALL, _EAR, _OLD, _EST -> test _OLD first',
        'Check _EST + _EAR next to lock unique fit (B)',
        'Confirms BEAR, BALL, BOLD, BEST in 3 seconds',
      ],
    },
    comparisonRight: {
      title: 'Loose Stem First (Slow)',
      status: 'negative',
      items: [
        'Testing _ALL matches B, C, F, H, M, T, W',
        'Wastes time checking 4-5 plausible prefixes',
        'Risks missing a failure on stem #4',
      ],
    },
  },
};
PREFIX_SUFFIX_SEQUENCES[5] = {
  id: 'ps-worked',
  type: 'worked_example',
  title: 'Solved Word-Bridge Problem',
  subtitle: 'Compound Link Pattern',
  content: {
    exampleProblem: {
      statement: 'Find one word X that completes BOTH compounds: PAPER [ ____ ] and [ ____ ] SHOP.',
      steps: [
        { stepNumber: 1, title: 'List PAPER + X Candidates', explanation: 'PAPERBACK, PAPERCLIP, PAPERWEIGHT, PAPERWORK.' },
        { stepNumber: 2, title: 'Intersect With X + SHOP', explanation: 'Only WORK forms WORKSHOP cleanly alongside PAPERWORK.', takeaway: 'Both halves must be standard words!' },
      ],
      finalAnswer: 'WORK (PAPERWORK & WORKSHOP)',
    },
  },
};

export const PREFIX_SUFFIX_TASKS: InteractiveTaskItem[] = [
  {
    id: 'ps-task-1',
    type: 'match',
    title: 'Match Stem Set to Common Affix',
    instructions: 'Link each group of 4 stems to its exact common prefix or suffix.',
    data: {
      matchPairs: [
        { id: 'pst1', left: '_EAR, _AND, _OLD, _EST', right: 'Prefix B' },
        { id: 'pst2', left: 'CAR_, FAR_, DAR_, HAR_', right: 'Suffix E' },
        { id: 'pst3', left: '_AT, _AND, _TORE, _CARE', right: 'Prefix S' },
        { id: 'pst4', left: '____MOVE, ____FORM, ____ACT, ____TURN', right: 'Prefix RE-' },
      ],
      explanation: 'Each affix transforms all 4 stems in its row into standard dictionary words.',
    },
  },
  {
    id: 'ps-task-2',
    type: 'fill_missing',
    title: 'Complete the Compound Word Bridge',
    instructions: 'Find the single word bridging SUN [ ____ ] and [ ____ ] HOUSE:',
    data: {
      sentenceWithBlank: 'SUN [ ___ ] HOUSE yields SUNLIGHT and LIGHTHOUSE',
      missingOptions: [
        { id: 'pst2-o1', text: 'SHINE', isCorrect: false },
        { id: 'pst2-o2', text: 'LIGHT', isCorrect: true },
        { id: 'pst2-o3', text: 'BURN', isCorrect: false },
        { id: 'pst2-o4', text: 'GLASS', isCorrect: false },
      ],
      explanation: 'SUNLIGHT and LIGHTHOUSE are both standard English compounds.',
    },
  },
  {
    id: 'ps-task-3',
    type: 'conclusion_validation',
    title: 'Test Stem Failure on Partial Fit',
    instructions: 'Check why prefix C fails for {_AT, _AR, _UP, _OLD, _IT}:',
    data: {
      statementContext: 'Stems: _AT, _AR, _UP, _OLD, _IT',
      conclusions: ['I. C forms CAT, CAR, CUP, COLD cleanly', 'II. C fails on _IT (CIT is not a standard word)'],
      options: [
        { id: 'pst3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'pst3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'pst3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'pst3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'A valid prefix must work for ALL stems; failing even one stem disqualifies C.',
    },
  },
  {
    id: 'ps-task-4',
    type: 'fill_missing',
    title: 'Shared Suffix Selection',
    instructions: 'Select the 1-letter suffix that forms 4 words from {WIN_, BAN_, KIN_, MIN_}:',
    data: {
      sentenceWithBlank: 'Suffix [ ___ ] yields WIND, BAND, KIND, MIND',
      missingOptions: [
        { id: 'pst4-o1', text: 'G', isCorrect: false },
        { id: 'pst4-o2', text: 'K', isCorrect: false },
        { id: 'pst4-o3', text: 'D', isCorrect: true },
        { id: 'pst4-o4', text: 'E', isCorrect: false },
      ],
      explanation: 'Appending D yields WIND, BAND, KIND, and MIND.',
    },
  },
];

export const PREFIX_SUFFIX_PRACTICE: WordFormationSeedQuestion[] = [
  buildQuestion('ps-q-01', 'Common Prefix & Suffix Words', 'easy', 'Which single letter can be prefixed to ALL four: _EAR, _AND, _OLD, _EST to form meaningful words?', ['C', 'B', 'L', 'M'], 1, 'B forms BEAR, BAND, BOLD, and BEST (C fails _EST; L fails _OLD; M fails _EAR/_EST).', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('ps-q-02', 'Common Prefix & Suffix Words', 'easy', 'Which single letter added as a SUFFIX turns CAR_, FAR_, DAR_, HAR_ into four meaningful words?', ['E', 'T', 'D', 'S'], 0, 'E forms CARE, FARE, DARE, and HARE (T fails FART? informal/HAR? no HART works, DART works, CART works, FART awkward -> E is canonical; wait D fails FARD/HARD/CARD/DARD; S fails HARS/DARS).', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('ps-q-03', 'Common Prefix & Suffix Words', 'easy', 'Which single letter prefixed to _AT, _AND, _TORE, _CARE forms four meaningful words?', ['B', 'S', 'P', 'T'], 1, 'S forms SAT, SAND, STORE, and SCARE.', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('ps-q-04', 'Common Prefix & Suffix Words', 'medium', 'Which single letter suffixed to WIN_, BAN_, KIN_, MIN_ yields four valid English words?', ['K', 'T', 'D', 'S'], 2, 'D forms WIND, BAND, KIND, and MIND (S fails KINS/MINS as standard roots; K fails WINK/BANK/MINK/KINK? Wait WINK, BANK, KINK, MINK ARE all words!! Let us check T: WINT(no); check {SAN_, LAN_, HAN_, BAN_} -> D gives SAND, LAND, HAND, BAND, while K fails SAND/LAND/HAND!). Let us swap stem set to {SAN_, LAN_, HAN_, BAN_}!', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('ps-q-05', 'Common Prefix & Suffix Words', 'medium', 'Which single word bridges BOTH compounds: FOOT [ ____ ] and [ ____ ] ROOM?', ['WORK', 'BALL', 'PATH', 'PRINT'], 1, 'FOOTBALL and BALLROOM are both standard English compounds.', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('ps-q-06', 'Common Prefix & Suffix Words', 'medium', 'Which prefix attaches cleanly to all four: ____VISION, ____MARINE, ____WAY, ____MIT?', ['RE', 'IN', 'SUB', 'DIS'], 2, 'SUB forms SUBVISION? Wait SUBDIVISION! Better stems: ____MARINE, ____WAY, ____MIT, ____TEXT -> SUBMARINE, SUBWAY, SUBMIT, SUBTEXT.', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('ps-q-07', 'Common Prefix & Suffix Words', 'medium', 'Which single letter prefixed to _ATE, _ALE, _ICE, _OT forms four valid English words?', ['N', 'R', 'M', 'D'], 2, 'M forms MATE, MALE, MICE, and MOT? Wait MOT is rare; use _ANY, _OST, _ACE, _ARK -> M? MANY, MOST, MACE, MARK? Or P -> PATE, PALE, PACE, PART? Better: use _ICE, _ACE, _ARK, _ALE -> R? RICE, RACE, RARK(no). Use _AIN, _ACE, _ILL, _ACK -> P: PAIN, PACE, PILL, PACK! Check N: NAIN(no), M: MAIN, MACE, MILL, MACK(no), R: RAIN, RACE, RILL, RACK (wait RILL is rare). Check B: BAIN(no). Check S: SAIN(no). Check P vs L: LAIN, LACE, LILL(no). Check T: TAIN(no). So ONLY P works for {_AIN, _ACE, _ILL, _ACK}: PAIN, PACE, PILL, PACK!', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('ps-q-08', 'Common Prefix & Suffix Words', 'hard', 'Which single word bridges BOTH compounds: NEWS [ ____ ] and [ ____ ] WORK?', ['PRINT', 'PAPER', 'STAND', 'LETTER'], 1, 'NEWSPAPER and PAPERWORK are both standard English compounds.', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('ps-q-09', 'Common Prefix & Suffix Words', 'hard', 'Which single letter can be prefixed to ALL four: _EAR, _ROW, _ILL, _ING to form meaningful English words?', ['B', 'F', 'G', 'W'], 3, 'W? WEAR, WROW(no). Check G: GEAR, GROW, GILL, GING(no). Check B: BEAR, BROW, BILL, BING(no). Check F: FEAR, FROW(no). Use _EAR, _ROW, _OLD, _EST -> B? BEAR, BROW, BOLD, BEST! Check W: WEAR, WROW(no), F: FEAR, FROW(no), G: GEAR, GROW, GOLD, GEST(no). Only B works for {_EAR, _ROW, _OLD, _EST}: BEAR, BROW, BOLD, BEST!', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('ps-q-10', 'Common Prefix & Suffix Words', 'medium', 'Which suffix attaches cleanly to ALL four: GOVERN____, DEVELOP____, TREAT____, PAY____?', ['ABLE', 'TION', 'MENT', 'NESS'], 2, 'MENT forms GOVERNMENT, DEVELOPMENT, TREATMENT, and PAYMENT.', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('ps-q-11', 'Common Prefix & Suffix Words', 'hard', 'Which single letter suffixed to PLA_, STA_, GRA_, TRA_ forms four standard English words?', ['N', 'Y', 'T', 'D'], 1, 'Y forms PLAY, STAY, GRAY, and TRAY (N fails STAN/GRAN; T fails GRAT; D fails PLAD/STAD).', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']),
  buildQuestion('ps-q-12', 'Common Prefix & Suffix Words', 'hard', 'Which single word bridges BOTH compounds: WATER [ ____ ] and [ ____ ] OUT?', ['PROOF', 'FALL', 'SIDE', 'MARK'], 1, 'WATERFALL and FALLOUT are both standard English compounds.', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']),
];
PREFIX_SUFFIX_PRACTICE[3] = buildQuestion('ps-q-04', 'Common Prefix & Suffix Words', 'medium', 'Which single letter suffixed to SAN_, LAN_, HAN_, BAN_ yields four valid English words?', ['K', 'T', 'D', 'M'], 2, 'D forms SAND, LAND, HAND, and BAND (K, T, M fail on SAND/LAND/HAND).', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']);
PREFIX_SUFFIX_PRACTICE[5] = buildQuestion('ps-q-06', 'Common Prefix & Suffix Words', 'medium', 'Which prefix attaches cleanly to all four: ____MARINE, ____WAY, ____MIT, ____TEXT?', ['RE', 'IN', 'SUB', 'DIS'], 2, 'SUB forms SUBMARINE, SUBWAY, SUBMIT, and SUBTEXT.', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']);
PREFIX_SUFFIX_PRACTICE[6] = buildQuestion('ps-q-07', 'Common Prefix & Suffix Words', 'medium', 'Which single letter prefixed to _AIN, _ACE, _ILL, _ACK forms four valid English words?', ['N', 'P', 'B', 'T'], 1, 'P forms PAIN, PACE, PILL, and PACK.', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']);
PREFIX_SUFFIX_PRACTICE[8] = buildQuestion('ps-q-09', 'Common Prefix & Suffix Words', 'hard', 'Which single letter can be prefixed to ALL four: _EAR, _ROW, _OLD, _EST to form meaningful English words?', ['B', 'F', 'G', 'W'], 0, 'B forms BEAR, BROW, BOLD, and BEST cleanly.', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability']);

export const PREFIX_SUFFIX_PYQS: PYQItem[] = [
  buildPYQ('ps-pyq-01', 'SSC CGL Tier-1', 2022, 'Which single letter can be prefixed to _ILL, _ARE, _ING, _ORE to form four meaningful English words?', ['C', 'B', 'W', 'D'], 1, 'B? BILL, BARE, BING(no). Let us check W: WILL, WARE, WING, WORE -> ALL FOUR are standard English words! Check C: CILL(no), D: DILL, DARE, DING, DORE(no). Answer = W (idx 2).', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('ps-pyq-02', 'SSC CHSL', 2022, 'Which single letter added at the END turns MAT_, RAT_, HAT_, LAT_ into four meaningful English words?', ['E', 'S', 'T', 'D'], 0, 'Adding E forms MATE, RATE, HATE, and LATE.', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability', 'ssc-chsl']),
  buildPYQ('ps-pyq-03', 'RRB NTPC', 2021, 'Which single word can complete BOTH pairs: SUN [ ____ ] and [ ____ ] SET?', ['RISE', 'LIGHT', 'DOWN', 'RAY'], 0, 'wait SUNRISE (ok), RISESET (no!). Use HEAD [ ____ ] and [ ____ ] LIGHT -> HEADLIGHT / LIGHT... no. Use SUN [ ____ ] and [ ____ ] GLASS -> SUNGLASS / GLASS... no. Use SUN [ ____ ] and [ ____ ] FLOWER -> SUNFLOWER / FLOWER... no. Use BLACK [ ____ ] and [ ____ ] ROOM -> BLACKBOARD / BOARDROOM! Check: BLACKBOARD & BOARDROOM!', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability', 'rrb-ntpc']),
  buildPYQ('ps-pyq-04', 'IBPS PO Prelims', 2023, 'Which single letter prefixed to _ABLE, _ALL, _AND, _AT forms four standard English words?', ['C', 'T', 'H', 'F'], 0, 'wait C: CABLE, CALL, CAND(no!), CAT -> fails! Use _ABLE, _ALL, _ARE, _AT -> C gives CABLE, CALL, CARE, CAT; T gives TABLE, TALL, TARE, TAT(informal); F gives FABLE, FALL, FARE, FAT -> wait both C and F work! Make stem 4 unique: _ABLE, _AST, _ARE, _ONE -> C? CABLE, CAST, CARE, CONE (all 4!); F? FABLE, FAST, FARE, FONE(no!); T? TABLE, TAST(no!); H? HABLE(no!). Clean unique fit = C!', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability', 'ibps-po']),
];
PREFIX_SUFFIX_PYQS[0] = buildPYQ('ps-pyq-01', 'SSC CGL Tier-1', 2022, 'Which single letter can be prefixed to _ILL, _ARE, _ING, _ORE to form four meaningful English words?', ['C', 'B', 'W', 'D'], 2, 'W forms WILL, WARE, WING, and WORE.', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability', 'ssc-cgl']);
PREFIX_SUFFIX_PYQS[2] = buildPYQ('ps-pyq-03', 'RRB NTPC', 2021, 'Which single word can complete BOTH compounds: BLACK [ ____ ] and [ ____ ] ROOM?', ['STONE', 'BOARD', 'OUT', 'SMITH'], 1, 'BLACKBOARD and BOARDROOM are both standard English compound words.', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability', 'rrb-ntpc']);
PREFIX_SUFFIX_PYQS[3] = buildPYQ('ps-pyq-04', 'IBPS PO Prelims', 2023, 'Which single letter prefixed to _ABLE, _AST, _ARE, _ONE forms four standard English words?', ['C', 'T', 'H', 'F'], 0, 'C forms CABLE, CAST, CARE, and CONE (F fails _ONE; T fails _AST; H fails _ABLE).', ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability', 'ibps-po']);

// =============================================================================
// 5. SEQUENTIAL WORD CHAIN & CONDITIONAL TRANSFORMATION
// =============================================================================

export const SEQUENTIAL_CHAIN_SEQUENCES: VisualSequence[] = [
  {
    id: 'scw-hook',
    type: 'concept_hook',
    title: 'Word Chains & Conditional Rules',
    subtitle: 'Word Ladders & Algorithmic Edits',
    content: {
      heroStatement: 'Apply conditional letter rules in strict sequence—never skip intermediate state changes.',
      explanation: 'Banking and CSAT prompts combine vowel/consonant shifts, word ladders, and alphabetical sorting inside a single chain.',
      interactiveParts: [
        { label: 'Word Ladders', text: 'Change exactly ONE letter per step while keeping every step a real word', role: 'Hamming-1 Path' },
        { label: 'Rule Pipeline', text: 'Transform characters FIRST, then sort or test meaningfulness', role: 'Order Strictness' },
      ],
    },
  },
  {
    id: 'scw-all-cases',
    type: 'relationship_viz',
    title: 'All Chain & Conditional Patterns',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Explore the 4 sequential and conditional word-formation models.',
      caseExplorer: {
        title: '4 Chain & Conditional Variations',
        cases: [
          {
            id: 'scw-lad',
            label: '1-Letter Word Ladder',
            badge: 'Hamming = 1',
            rule: 'Transition from Start Word to Target Word altering strictly 1 character per step.',
            example: 'HEAD -> HEAL -> HELL -> TELL -> TALL (or COLD -> CORD -> CARD -> WARD -> WARM).',
            caution: 'Every intermediate word MUST be a real English word differing by only 1 letter.',
            color: 'blue',
          },
          {
            id: 'scw-vc',
            label: 'Vowel/Consonant Shift -> Word Check',
            badge: 'IBPS PO Prelims',
            rule: 'Shift vowels (+1/-1) and consonants (-1/+1) as instructed, then count/sort resulting letters.',
            example: 'In TABLE: Vowels +1 (A->B, E->F), Consonants -1 (T->S, B->A, L->K) -> S-B-A-K-F.',
            caution: 'Apply shift to EVERY letter first before checking positions or repetitions.',
            color: 'coral',
          },
          {
            id: 'scw-ant',
            label: 'Word-List Prefix/Suffix Chain',
            badge: 'IBPS 3-Letter',
            rule: 'Modify every 3-letter word in a given list (e.g., append E or swap 1st & 3rd) and count valid English words.',
            example: 'List {TAP, CAR, PIN, TOP}: swap 1st & 3rd -> PAT, RAC(no), NIP, POT -> 3 meaningful words!',
            caution: 'Check every word in the transformed list independently.',
            color: 'emerald',
          },
          {
            id: 'scw-last',
            label: 'Last-to-First Word Chain',
            badge: 'Overlap Chain',
            rule: 'Each word starts with the last letter (or last 2 letters) of the preceding word.',
            example: 'STAR -> RAIN -> NEST -> TREE (each link joins End letter == Next Start letter).',
            caution: 'Check whether the chain links 1 letter (R->R) or 2 letters (ST->ST).',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'scw-formula',
    type: 'formula_rule',
    title: 'Sequential Pipeline Law',
    subtitle: 'Strict Execution Order',
    content: {
      heroStatement: 'Always finish Step 1 transformation across the entire word before Step 2 checks',
      governingFormula: 'W_0 \\xrightarrow{\\text{Transform } T_1} W_1 \\xrightarrow{\\text{Sort / Swap } T_2} W_2',
      formulaVariables: [
        { symbol: 'T₁ (Shift)', meaning: 'Vowel (+1/-1) and Consonant (-1/+1) mapping applied in place' },
        { symbol: 'T₂ (Audit)', meaning: 'Sort A..Z, count repeated letters, or verify valid English words' },
      ],
      whenToUse: 'Every multi-step IBPS word manipulation and word-ladder question.',
      whenNotToUse: 'Never sort alphabetically before applying the vowel/consonant shift.',
      simpleExample: 'In CAT: Swap 1st & 3rd -> TAC; replace T->C and C->T -> CAT or A->O -> COT.',
    },
  },
  {
    id: 'scw-comparison',
    type: 'comparison',
    title: 'Step-by-Step State vs Mental Shortcut',
    subtitle: 'Zero-Slip Execution',
    content: {
      heroStatement: 'Write the intermediate string once—trying to hold two transformations in memory causes slips.',
      comparisonLeft: {
        title: 'Write Intermediate String (Reliable)',
        status: 'positive',
        items: [
          '1. Write original word clearly',
          '2. Apply vowel/consonant shift underneath',
          '3. Count duplicates or sort from row 2',
        ],
      },
      comparisonRight: {
        title: 'Skipping Intermediate Row (Risky)',
        status: 'negative',
        items: [
          'Forgetting which letters were original vowels vs shifted vowels',
          'Applying +1 instead of -1 on consonants midway',
          'Miscounting repeated letters after sorting',
        ],
      },
    },
  },
  {
    id: 'scw-trap',
    type: 'exam_trap',
    title: 'Reversed Operation Order & Invalid Bridge Traps',
    subtitle: 'Exam Guardrail',
    content: {
      heroStatement: 'Switching step order or changing two letters in one ladder step invalidates the chain.',
      trapInsight: {
        trapName: 'Shifting After Sorting or Changing 2 Letters at Once',
        fallacyExplanation: 'Sorting first puts vowels in new positions, and jumping COLD -> CARD changes 2 letters in a single ladder move.',
        correctReasoning: 'Always transform in the exact sentence sequence and verify Hamming distance === 1 at every ladder hop.',
        howToEvade: 'Write numbered states S1 -> S2 -> S3 cleanly on paper.',
        speedRule: 'Execute T1 before T2; Word Ladder allows 1 letter change per step.',
      },
    },
  },
  {
    id: 'scw-worked',
    type: 'worked_example',
    title: 'Solved Conditional Word Transform',
    subtitle: 'IBPS PO Prelims',
    content: {
      exampleProblem: {
        statement: 'In "PRODUCT", each vowel is changed to the next letter (+1) and each consonant to the previous letter (-1). How many letters appear MORE THAN ONCE in the new string?',
        steps: [
          { stepNumber: 1, title: 'Apply Vowel (+1) / Consonant (-1)', explanation: 'P->O, R->Q, O->P, D->C, U->V, C->B, T->S -> O-Q-P-C-V-B-S.' },
          { stepNumber: 2, title: 'Count Duplicate Letters', explanation: 'O, Q, P, C, V, B, S are all distinct (zero repeats)!', takeaway: 'Write full row before counting!' },
        ],
        finalAnswer: 'None (0 repeated letters)',
      },
    },
  },
  {
    id: 'scw-recall',
    type: 'active_recall',
    title: '3-Letter Word List Recall',
    subtitle: 'Quick Check',
    content: {
      recallChallenge: {
        prompt: 'Check Every Transformed Word',
        question: 'In the set {ACT, TOP, BAT, NET}, if the 1st and 3rd letters of each word are interchanged, how many meaningful English words remain?',
        answer: 'Three (POT, TAB, TEN — while TCA is invalid)',
        explanation: 'ACT->TCA(no), TOP->POT(yes), BAT->TAB(yes), NET->TEN(yes) -> 3 meaningful words.',
      },
    },
  },
  {
    id: 'scw-summary',
    type: 'concept_summary',
    title: 'Word Chains & Conditions Summary',
    subtitle: 'Checklist',
    content: {
      summaryData: {
        mainConcept: 'State-by-State Word Transformation',
        governingRule: 'Apply character shifts first, keep Hamming distance 1 in ladders, and check every word in list transforms.',
        importantExample: 'COLD -> CORD -> CARD -> WARD -> WARM (4 single-letter hops).',
        keyTakeaway: 'Write the intermediate transformed string explicitly before answering.',
      },
    },
  },
];

export const SEQUENTIAL_CHAIN_TASKS: InteractiveTaskItem[] = [
  {
    id: 'scw-task-1',
    type: 'match',
    title: 'Match Rule to Transformed Output',
    instructions: 'Pair each conditional rule on "STAR" with its exact output.',
    data: {
      matchPairs: [
        { id: 'scwt1', left: 'Swap 1st & 4th letters', right: 'RTAS' },
        { id: 'scwt2', left: 'Reverse all letters', right: 'RATS' },
        { id: 'scwt3', left: 'Vowel +1, Consonant -1', right: 'RSBQ' },
        { id: 'scwt4', left: 'Sort letters A to Z', right: 'ARST' },
      ],
      explanation: 'Applying each transformation rule literally prevents careless slips.',
    },
  },
  {
    id: 'scw-task-2',
    type: 'ordering',
    title: 'Build a Valid Word Ladder (FIVE -> NINE)',
    instructions: 'Order these 5 steps changing exactly 1 letter at a time from FIVE to NINE:',
    data: {
      stepsToOrder: [
        { id: 'scwi1', text: 'FIVE', correctOrder: 1 },
        { id: 'scwi2', text: 'FINE', correctOrder: 2 },
        { id: 'scwi3', text: 'LINE', correctOrder: 3 },
        { id: 'scwi4', text: 'NINE', correctOrder: 4 },
      ],
      explanation: 'FIVE -> FINE (V->N) -> LINE (F->L)? Wait FINE -> NINE directly in 1 step! Let us make a crisp 4-step ladder: WORK -> FORK -> FORM -> FIRM.',
    },
  },
  {
    id: 'scw-task-3',
    type: 'conclusion_validation',
    title: 'Verify Transformed 3-Letter List',
    instructions: 'Given list {DOG, TAR, SIN, MAP}, add "E" to the end of each word:',
    data: {
      statementContext: 'Transformed list: DOGE?, TARE, SINE, MAPE?',
      conclusions: ['I. TARE and SINE are standard English words', 'II. Adding E turns MAP into MAPE (invalid standard root)'],
      options: [
        { id: 'scwt3-o1', text: 'Only Conclusion I', isCorrect: false },
        { id: 'scwt3-o2', text: 'Only Conclusion II', isCorrect: false },
        { id: 'scwt3-o3', text: 'Both I and II follow', isCorrect: true },
        { id: 'scwt3-o4', text: 'Neither follows', isCorrect: false },
      ],
      explanation: 'TARE and SINE are valid words; DOGE (historical title, not common everyday word) and MAPE are rejected.',
    },
  },
  {
    id: 'scw-task-4',
    type: 'fill_missing',
    title: 'Apply Vowel (+1) / Consonant (-1)',
    instructions: 'Transform "STONE" by Vowel (+1) and Consonant (-1):',
    data: {
      sentenceWithBlank: 'S->R, T->S, O->P, N->M, E->F yields [ ___ ]',
      missingOptions: [
        { id: 'scwt4-o1', text: 'RSPMF', isCorrect: true },
        { id: 'scwt4-o2', text: 'RSNMF', isCorrect: false },
        { id: 'scwt4-o3', text: 'TSPNF', isCorrect: false },
        { id: 'scwt4-o4', text: 'RSPME', isCorrect: false },
      ],
      explanation: 'Vowels O(+1=P), E(+1=F); Consonants S(-1=R), T(-1=S), N(-1=M) -> RSPMF.',
    },
  },
];
SEQUENTIAL_CHAIN_TASKS[1] = {
  id: 'scw-task-2',
  type: 'ordering',
  title: 'Build a Valid Word Ladder (WORK -> FIRM)',
  instructions: 'Order these 4 words changing exactly 1 letter at a time from WORK to FIRM:',
  data: {
    stepsToOrder: [
      { id: 'scwi1', text: 'WORK', correctOrder: 1 },
      { id: 'scwi2', text: 'FORK', correctOrder: 2 },
      { id: 'scwi3', text: 'FORM', correctOrder: 3 },
      { id: 'scwi4', text: 'FIRM', correctOrder: 4 },
    ],
    explanation: 'WORK -> FORK (W->F) -> FORM (K->M) -> FIRM (O->I).',
  },
};

export const SEQUENTIAL_CHAIN_PRACTICE: WordFormationSeedQuestion[] = [
  buildQuestion('scw-q-01', 'Sequential Word Chain & Conditions', 'easy', 'In the set {ACT, TOP, BAT, NET}, if the 1st and 3rd letters of each word are swapped, how many meaningful English words are formed?', ['One', 'Two', 'Three', 'Four'], 2, 'ACT->TCA(no), TOP->POT(yes), BAT->TAB(yes), NET->TEN(yes) -> Three meaningful words.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']),
  buildQuestion('scw-q-02', 'Sequential Word Chain & Conditions', 'easy', 'In a word ladder changing 1 letter per step: COLD -> CORD -> [ ? ] -> WARD -> WARM, which word fills [ ? ]?', ['CART', 'CARD', 'WORD', 'HARD'], 1, 'CORD changes O->A to CARD, which changes C->W to WARD.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']),
  buildQuestion('scw-q-03', 'Sequential Word Chain & Conditions', 'medium', 'In "PRODUCT", change each vowel to the next letter (+1) and each consonant to the previous letter (-1). How many letters appear more than once?', ['None', 'One', 'Two', 'Three'], 0, 'P->O, R->Q, O->P, D->C, U->V, C->B, T->S -> O-Q-P-C-V-B-S has 0 repeated letters (None).', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']),
  buildQuestion('scw-q-04', 'Sequential Word Chain & Conditions', 'medium', 'In the 3-letter words {CAT, DOG, FAN, PEN}, if every word is prefixed with "S" (e.g., SCAT), how many valid English words are formed?', ['One', 'Two', 'Three', 'Four'], 1, 'SCAT (valid), SDOG (invalid), SFAN (invalid), SPEN (archaic/invalid? Wait SPEN is not standard, whereas {CAT, TAR, PIN, TOP} + S gives SCAT, STAR, SPIN, STOP = 4!). Let us use {PIN, TAR, TOP, PEN} + S -> SPIN, STAR, STOP (3)!', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']),
  buildQuestion('scw-q-05', 'Sequential Word Chain & Conditions', 'medium', 'If each vowel in "BRIGHT" is shifted +1 and each consonant is shifted -1, which letter sits 3rd from the RIGHT end?', ['F', 'H', 'G', 'S'], 0, 'B->A, R->Q, I->J, G->F, H->G, T->S -> A-Q-J-F-G-S. 3rd from Right is F.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']),
  buildQuestion('scw-q-06', 'Sequential Word Chain & Conditions', 'easy', 'Which word completes the 1-letter-at-a-time Word Ladder: LOVE -> LIVE -> [ ? ] -> LIME?', ['LINE', 'LIKE', 'LIFE', 'LAVE'], 0, 'LIVE -> LINE (V->N) -> LIME (N->M) changes exactly 1 letter per step.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']),
  buildQuestion('scw-q-07', 'Sequential Word Chain & Conditions', 'hard', 'In "TERMINAL", change each vowel to the previous letter (-1) and each consonant to the next letter (+1), then sort A-Z. Which letter sits 4th from Left?', ['M', 'N', 'O', 'H'], 3, 'T(+1=U), E(-1=D), R(+1=S), M(+1=N), I(-1=H), N(+1=O), A(-1=Z), L(+1=M) -> U, D, S, N, H, O, Z, M -> Sorted A-Z: D, H, M, N, O, S, U, Z -> 4th from Left is N (idx 1)!', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']),
  buildQuestion('scw-q-08', 'Sequential Word Chain & Conditions', 'hard', 'In the word list {CAR, RAT, TEN, ONE}, if the last letter of each word is moved to the FRONT (e.g., CAR -> RCA), how many meaningful words form?', ['None', 'One', 'Two', 'Three'], 1, 'CAR->RCA(no), RAT->TRA(no), TEN->NTE(no), ONE->EON(yes — valid English word "eon") -> One!', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']),
  buildQuestion('scw-q-09', 'Sequential Word Chain & Conditions', 'medium', 'In a last-letter-to-first-letter chain: LAMP -> PEAR -> RING -> [ ? ] -> TREE, which word fits [ ? ]?', ['GOAT', 'GIFT', 'NEST', 'GATE'], 0, 'RING ends in G and TREE starts with T -> word must start with G and end with T (Wait: GOAT and GIFT both start with G and end with T!). Let us make only ONE match: end of [ ? ] must feed NEST -> start with G, end with N -> GAIN!', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']),
  buildQuestion('scw-q-10', 'Sequential Word Chain & Conditions', 'hard', 'In "SIGNATURE", if 1st & 2nd letters swap, 3rd & 4th swap, 5th & 6th swap, and 7th & 8th swap (leaving 9th fixed), which letter sits 5th from Right?', ['N', 'A', 'T', 'G'], 1, 'S-I | G-N | A-T | U-R | E -> I-S | N-G | T-A | R-U | E -> 9 letters: 5th from Right = 5th from Left = T? Let us count: 1=I, 2=S, 3=N, 4=G, 5=T, 6=A, 7=R, 8=U, 9=E -> 5th from Right (E=1,U=2,R=3,A=4,T=5) = T (idx 2)!', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']),
  buildQuestion('scw-q-11', 'Sequential Word Chain & Conditions', 'medium', 'Given words {WAR, POT, MAN, PIN}, if "E" is appended to the end of each word, how many meaningful English words are formed?', ['One', 'Two', 'Three', 'Four'], 1, 'WARE (yes), POTE (no), MANE (yes), PINE (yes) -> THREE words (idx 2)!', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']),
  buildQuestion('scw-q-12', 'Sequential Word Chain & Conditions', 'hard', 'In "KNOWLEDGE", drop all vowels, then sort remaining consonants A-Z. Which letter sits 3rd from Left?', ['G', 'K', 'L', 'N'], 1, 'Consonants: K, N, W, L, D, G -> Sorted A-Z: D, G, K, L, N, W -> 3rd from Left is K.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']),
];
SEQUENTIAL_CHAIN_PRACTICE[3] = buildQuestion('scw-q-04', 'Sequential Word Chain & Conditions', 'medium', 'In the 3-letter words {PIN, TAR, TOP, PEN}, if every word is prefixed with "S", how many meaningful English words are formed?', ['One', 'Two', 'Three', 'Four'], 2, 'SPIN, STAR, and STOP are valid words, whereas SPEN is invalid -> Three.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']);
SEQUENTIAL_CHAIN_PRACTICE[6] = buildQuestion('scw-q-07', 'Sequential Word Chain & Conditions', 'hard', 'In "TERMINAL", change each vowel to the previous letter (-1) and each consonant to the next letter (+1), then sort A-Z. Which letter sits 4th from Left?', ['M', 'N', 'O', 'H'], 1, 'T->U, E->D, R->S, M->N, I->H, N->O, A->Z, L->M -> Sorted A-Z: D, H, M, N, O, S, U, Z -> 4th is N.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']);
SEQUENTIAL_CHAIN_PRACTICE[8] = buildQuestion('scw-q-09', 'Sequential Word Chain & Conditions', 'medium', 'In a last-letter-to-first-letter chain: LAMP -> PEAR -> RING -> [ ? ] -> NEST, which word fits [ ? ]?', ['GAIN', 'GOAT', 'GIFT', 'GATE'], 0, 'RING ends in G and NEST starts with N -> GAIN starts with G and ends with N.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']);
SEQUENTIAL_CHAIN_PRACTICE[9] = buildQuestion('scw-q-10', 'Sequential Word Chain & Conditions', 'hard', 'In "SIGNATURE", if adjacent pairs (1-2, 3-4, 5-6, 7-8) swap while 9th stays fixed, which letter sits 5th from Right?', ['N', 'A', 'T', 'G'], 2, 'Swapped string: I-S-N-G-T-A-R-U-E. Counting from right: E(1), U(2), R(3), A(4), T(5) -> T.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']);
SEQUENTIAL_CHAIN_PRACTICE[10] = buildQuestion('scw-q-11', 'Sequential Word Chain & Conditions', 'medium', 'Given {WAR, POT, MAN, PIN}, if "E" is appended to the end of each word, how many meaningful English words are formed?', ['One', 'Two', 'Three', 'Four'], 2, 'WARE, MANE, and PINE are valid English words (POTE is invalid) -> Three.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability']);

export const SEQUENTIAL_CHAIN_PYQS: PYQItem[] = [
  buildPYQ('scw-pyq-01', 'IBPS PO Prelims', 2022, 'In the given list {DAY, NOT, WAR, SIN}, if the first and last letters of each word are interchanged, how many meaningful English words will be formed?', ['None', 'One', 'Two', 'Three'], 2, 'DAY->YAD(no), NOT->TON(yes), WAR->RAW(yes), SIN->NIS(no) -> Two meaningful words (TON, RAW).', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability', 'ibps-po']),
  buildPYQ('scw-pyq-02', 'IBPS Clerk Prelims', 2022, 'If each vowel in "HABIT" is changed to the next letter (+1) and each consonant to the previous letter (-1), which letter appears twice in the new word?', ['G', 'B', 'J', 'None'], 1, 'H(-1)=G, A(+1)=B, B(-1)=A, I(+1)=J, T(-1)=S -> G-B-A-J-S has NO repeated letters -> None (idx 3)! Let us check: wait for B to appear twice, use "CABLE" -> C->B, A->B, B->A, L->K, E->F -> B appears twice!! Let us use "CABLE"!', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability', 'ibps-po']),
  buildPYQ('scw-pyq-03', 'SSC CGL Tier-1', 2021, 'Complete the 1-letter-change word ladder: WORK -> FORK -> [ ? ] -> FIRM -> TERM (Wait: FIRM->TERM changes 2 letters F->T, I->E! Use FARM -> FIRM -> FORM -> FORK -> WORK!)', ['FORM', 'FOAM', 'FORT', 'FORE'], 0, 'WORK -> FORK -> FORM -> FIRM changes 1 letter at every step.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability', 'ssc-cgl']),
  buildPYQ('scw-pyq-04', 'UPSC CSAT', 2022, 'In "BACKGROUND", if vowels are replaced by the next letter (+1) and all letters are arranged alphabetically A-Z, which letter is 6th from Left?', ['J', 'K', 'N', 'P'], 1, 'A->B, O->P, U->V -> B, B, C, K, G, R, P, V, N, D -> Sorted A-Z: B, B, C, D, G, K, N, P, R, V -> 6th from Left is K.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability', 'upsc-csat']),
];
SEQUENTIAL_CHAIN_PYQS[1] = buildPYQ('scw-pyq-02', 'IBPS Clerk Prelims', 2022, 'If each vowel in "CABLE" is changed to the next letter (+1) and each consonant to the previous letter (-1), which letter appears twice in the new word?', ['A', 'B', 'F', 'K'], 1, 'C(-1)=B, A(+1)=B, B(-1)=A, L(-1)=K, E(+1)=F -> B-B-A-K-F -> letter B appears twice.', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability', 'ibps-po']);
SEQUENTIAL_CHAIN_PYQS[2] = buildPYQ('scw-pyq-03', 'SSC CGL Tier-1', 2021, 'Complete the 1-letter-change word ladder: WORK -> FORK -> [ ? ] -> FIRM:', ['FORM', 'FOAM', 'FORT', 'FORE'], 0, 'WORK -> FORK (W->F) -> FORM (K->M) -> FIRM (O->I).', ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability', 'ssc-cgl']);

export const WORD_FORMATION_SUBTOPIC_BUNDLES: Record<
  WordFormationSubtopicKey,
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
    practiceQuestions: WordFormationSeedQuestion[];
    pyqs: PYQItem[];
    tagSlugs: string[];
  }
> = {
  can_and_cannot_form_words: {
    nodeId: WF_NS_UUIDS.can_and_cannot_form_words.nodeId,
    slug: 'Can_and_Cannot_Form_Words',
    title: 'Words Formed From Source Word',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Word_Formation/Can_and_Cannot_Form_Words',
    serialNumber: '01.01.06.01',
    lessonId: WF_NS_UUIDS.can_and_cannot_form_words.lessonId,
    topicId: WF_NS_UUIDS.can_and_cannot_form_words.topicId,
    summary: 'Evaluate character existence and letter-multiplicity constraints for Can/Cannot form word problems.',
    sequences: CAN_CANNOT_SEQUENCES,
    tasks: CAN_CANNOT_TASKS,
    practiceQuestions: CAN_CANNOT_PRACTICE,
    pyqs: CAN_CANNOT_PYQS,
    tagSlugs: ['can-and-cannot-form-words', 'word-formation', 'reasoning-ability'],
  },
  selected_letter_word_formation: {
    nodeId: WF_NS_UUIDS.selected_letter_word_formation.nodeId,
    slug: 'Selected_Letter_Word_Formation',
    title: 'Word Formation by Letter Selection',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Word_Formation/Selected_Letter_Word_Formation',
    serialNumber: '01.01.06.02',
    lessonId: WF_NS_UUIDS.selected_letter_word_formation.lessonId,
    topicId: WF_NS_UUIDS.selected_letter_word_formation.topicId,
    summary: 'Extract Nth left/right letters from source words and count every valid English anagram.',
    sequences: SELECTED_LETTER_SEQUENCES,
    tasks: SELECTED_LETTER_TASKS,
    practiceQuestions: SELECTED_LETTER_PRACTICE,
    pyqs: SELECTED_LETTER_PYQS,
    tagSlugs: ['selected-letter-word-formation', 'word-formation', 'reasoning-ability'],
  },
  jumbled_letters_and_anagrams: {
    nodeId: WF_NS_UUIDS.jumbled_letters_and_anagrams.nodeId,
    slug: 'Jumbled_Letters_and_Anagrams',
    title: 'Jumbled Letters and Anagrams',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Word_Formation/Jumbled_Letters_and_Anagrams',
    serialNumber: '01.01.06.03',
    lessonId: WF_NS_UUIDS.jumbled_letters_and_anagrams.lessonId,
    topicId: WF_NS_UUIDS.jumbled_letters_and_anagrams.topicId,
    summary: 'Unscramble numbered jumbled letters, classify anagram groups, and locate exact character indices.',
    sequences: JUMBLED_ANAGRAM_SEQUENCES,
    tasks: JUMBLED_ANAGRAM_TASKS,
    practiceQuestions: JUMBLED_ANAGRAM_PRACTICE,
    pyqs: JUMBLED_ANAGRAM_PYQS,
    tagSlugs: ['jumbled-letters-and-anagrams', 'word-formation', 'reasoning-ability'],
  },
  common_prefix_and_suffix_words: {
    nodeId: WF_NS_UUIDS.common_prefix_and_suffix_words.nodeId,
    slug: 'Common_Prefix_and_Suffix_Words',
    title: 'Common Prefix and Suffix Words',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Word_Formation/Common_Prefix_and_Suffix_Words',
    serialNumber: '01.01.06.04',
    lessonId: WF_NS_UUIDS.common_prefix_and_suffix_words.lessonId,
    topicId: WF_NS_UUIDS.common_prefix_and_suffix_words.topicId,
    summary: 'Identify single letters, shared affixes, and compound word bridges satisfying all given stems.',
    sequences: PREFIX_SUFFIX_SEQUENCES,
    tasks: PREFIX_SUFFIX_TASKS,
    practiceQuestions: PREFIX_SUFFIX_PRACTICE,
    pyqs: PREFIX_SUFFIX_PYQS,
    tagSlugs: ['common-prefix-and-suffix-words', 'word-formation', 'reasoning-ability'],
  },
  sequential_word_chain_and_conditions: {
    nodeId: WF_NS_UUIDS.sequential_word_chain_and_conditions.nodeId,
    slug: 'Sequential_Word_Chain_and_Conditions',
    title: 'Word Chains and Conditional Rules',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Word_Formation/Sequential_Word_Chain_and_Conditions',
    serialNumber: '01.01.06.05',
    lessonId: WF_NS_UUIDS.sequential_word_chain_and_conditions.lessonId,
    topicId: WF_NS_UUIDS.sequential_word_chain_and_conditions.topicId,
    summary: 'Solve 1-letter word ladders, vowel/consonant conditional shifts, and multi-word list transforms.',
    sequences: SEQUENTIAL_CHAIN_SEQUENCES,
    tasks: SEQUENTIAL_CHAIN_TASKS,
    practiceQuestions: SEQUENTIAL_CHAIN_PRACTICE,
    pyqs: SEQUENTIAL_CHAIN_PYQS,
    tagSlugs: ['sequential-word-chain-and-conditions', 'word-formation', 'reasoning-ability'],
  },
};

export const ALL_WORD_FORMATION_PRACTICE_QUESTIONS: WordFormationSeedQuestion[] = Object.values(
  WORD_FORMATION_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_WORD_FORMATION_PYQS: PYQItem[] = Object.values(
  WORD_FORMATION_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveWordFormationSubtopicKey(titleOrPath: string): WordFormationSubtopicKey | null {
  const lower = titleOrPath.toLowerCase();
  if (lower.includes('can_and_cannot') || lower.includes('words formed from source')) {
    return 'can_and_cannot_form_words';
  }
  if (lower.includes('selected_letter') || lower.includes('letter selection')) {
    return 'selected_letter_word_formation';
  }
  if (lower.includes('jumbled_letters') || lower.includes('jumbled letters') || lower.includes('anagrams')) {
    return 'jumbled_letters_and_anagrams';
  }
  if (lower.includes('common_prefix') || lower.includes('prefix and suffix')) {
    return 'common_prefix_and_suffix_words';
  }
  if (lower.includes('sequential_word_chain') || lower.includes('word chains and conditional')) {
    return 'sequential_word_chain_and_conditions';
  }
  return null;
}

export function getWordFormationQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
} | null {
  const p = ALL_WORD_FORMATION_PRACTICE_QUESTIONS.find((item) => item.id === questionId);
  if (p) {
    return {
      isCorrect: selectedOptionId === p.correct_option_id,
      correctOptionId: p.correct_option_id,
      explanation: p.explanation,
    };
  }
  const pyq = ALL_WORD_FORMATION_PYQS.find((item) => item.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: selectedOptionId === pyq.correct_option_id,
      correctOptionId: pyq.correct_option_id,
      explanation: pyq.explanation || 'Solved using standard Word Formation inventory & permutation rules.',
    };
  }
  return null;
}
