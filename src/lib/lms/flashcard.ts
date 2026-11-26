import { FlashcardDeck } from './types';

/**
 * Standard factory for default curricular flashcard decks.
 */
export function createDefaultCurricularDecks(): FlashcardDeck[] {
  return [
    {
      id: 'deck-quant-formulas',
      course_node_id: null,
      lesson_id: null,
      title: 'High-Frequency Quantitative Aptitude Formulas',
      description: 'Essential equations for Time & Work, Speed Distance, Compound Interest, and Alligations.',
      category: 'Quantitative Aptitude',
      card_count: 14,
      display_order: 1,
      is_published: true,
      cards: [
        {
          id: 'card-q1',
          deck_id: 'deck-quant-formulas',
          front_text: 'What is the formula for the difference between CI and SI for 2 years at rate R%?',
          front_latex: 'CI - SI',
          back_text: 'Difference = P * (R / 100)^2',
          back_latex: 'P \\cdot \\left(\\frac{R}{100}\\right)^2',
          hint: 'Applies strictly when compounding annually for t = 2 years.',
          trick: 'Remember "P-R-square over ten-thousand".',
          display_order: 1,
        },
        {
          id: 'card-q2',
          deck_id: 'deck-quant-formulas',
          front_text: 'What is the relative speed of two trains moving in opposite directions at speeds S1 and S2?',
          front_latex: 'S_{rel}',
          back_text: 'Relative Speed = S1 + S2',
          back_latex: 'S_1 + S_2',
          hint: 'Sum velocities when approaching each other.',
          trick: 'Opposite speeds add up; same direction speeds subtract.',
          display_order: 2,
        },
      ],
    },
    {
      id: 'deck-reasoning-syllogisms',
      course_node_id: null,
      lesson_id: null,
      title: 'Syllogistic Deduction & Venn Axioms',
      description: 'Formal logic rules, complementary pairs (Either-Or cases), and standard categorical statements.',
      category: 'Reasoning & Logic',
      card_count: 10,
      display_order: 2,
      is_published: true,
      cards: [
        {
          id: 'card-r1',
          deck_id: 'deck-reasoning-syllogisms',
          front_text: 'What conditions are required for an "Either-Or" complementary pair?',
          front_latex: null,
          back_text: '1. Both individual conclusions are false.\n2. Same subject and predicate.\n3. Complementary pair: (Some + No) or (All + Some Not).',
          back_latex: null,
          hint: 'All + No is NEVER an Either-Or pair.',
          trick: 'Rule of SOS: Some-No or All-SomeNot only.',
          display_order: 1,
        },
      ],
    },
  ];
}
