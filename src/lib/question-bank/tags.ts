import type { SupabaseClient } from '@supabase/supabase-js';
import type { TagType } from '@/types/question';

/**
 * Normalizes any tag label or slug into a canonical kebab-case slug.
 */
export function normalizeTagSlug(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Converts a tag slug or raw name into a clean display label.
 */
export function formatTagName(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (!trimmed.includes('-') && /[A-Z]/.test(trimmed)) {
    return trimmed;
  }
  const acronyms = new Map<string, string>([
    ['pyq', 'PYQ'],
    ['si', 'SI'],
    ['upsc', 'UPSC'],
    ['ssc', 'SSC'],
    ['cgl', 'CGL'],
    ['chsl', 'CHSL'],
    ['rrb', 'RRB'],
    ['ntpc', 'NTPC'],
    ['ibps', 'IBPS'],
    ['sbi', 'SBI'],
    ['po', 'PO'],
    ['opsc', 'OPSC'],
    ['gk', 'GK'],
    ['cs', 'CS'],
    ['csat', 'CSAT'],
  ]);
  return trimmed
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase();
      return acronyms.get(lower) ?? lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

/**
 * Infers tag_type from a tag slug when creating tags dynamically.
 */
export function inferTagType(slug: string): TagType {
  if (slug === 'pyq') return 'pyq';
  if (
    ['upsc', 'upsc-csat', 'upsc-prelims', 'ssc-cgl', 'ssc-chsl', 'rrb-ntpc', 'ibps-po', 'sbi-po', 'opsc', 'campus-placement'].includes(
      slug
    )
  ) {
    return 'exam';
  }
  if (
    ['analogy-format', 'odd-one-out', 'series-format', 'coding-format', 'alphabet-format', 'word-formation-format', 'dictionary-order-format', 'math-ops-format', 'blood-relations-format', 'direction-sense-format', 'ranking-order-format', 'logical-sequence-format', 'syllogism-format', 'inequality-format', 'venn-diagram-format', 'statement-conclusion-format', 'statement-assumption-format', 'statement-argument-format', 'statement-inference-format', 'single-choice', 'multiple-choice', 'true-false', 'assertion-reason', 'passage-based'].includes(slug)
  ) {
    return 'format';
  }
  if (
    ['geography', 'history', 'general-science', 'reasoning-ability', 'quantitative-aptitude', 'verbal-ability', 'data-interpretation', 'cs-tech-aptitude'].includes(
      slug
    )
  ) {
    return 'subject';
  }
  if (
    [
      'countries-and-capitals',
      'country-currency',
      'instruments-and-measurements',
      'si-units',
      'sciences-and-studies',
      'tools-and-workers',
      'animals-and-habitats',
      'diseases-and-vectors',
    ].includes(slug)
  ) {
    return 'concept';
  }
  return 'topic';
}

/**
 * Maps course_node paths/slugs to canonical tag slugs so cross-disciplinary
 * questions (e.g. a Country & Capital question in Analogy format) appear
 * identically in Analogy, Geography, World GK, and PYQ sections.
 */
const NODE_PATH_TAG_RULES: Array<{ pattern: RegExp; tags: string[] }> = [
  // Reasoning -> Analogy
  { pattern: /\/analogy\/word_analogy/i, tags: ['word-analogy', 'analogy', 'analogy-format'] },
  { pattern: /\/analogy\/number_analogy/i, tags: ['number-analogy', 'analogy', 'analogy-format'] },
  { pattern: /\/analogy\/alphabet_analogy/i, tags: ['alphabet-analogy', 'analogy', 'analogy-format'] },
  { pattern: /\/analogy\/semantic_analogy/i, tags: ['semantic-analogy', 'analogy', 'analogy-format'] },
  { pattern: /\/analogy\/functional_analogy/i, tags: ['functional-analogy', 'analogy', 'analogy-format'] },
  { pattern: /\/analogy$/i, tags: ['analogy', 'word-analogy', 'analogy-format'] },

  // Reasoning -> Classification (Odd One Out)
  { pattern: /\/classification\/word_classification/i, tags: ['word-classification', 'classification', 'odd-one-out'] },
  { pattern: /\/classification\/number_classification/i, tags: ['number-classification', 'classification', 'odd-one-out'] },
  { pattern: /\/classification\/alphabet_classification/i, tags: ['alphabet-classification', 'classification', 'odd-one-out'] },
  { pattern: /\/classification\/semantic_classification/i, tags: ['semantic-classification', 'classification', 'odd-one-out'] },
  { pattern: /\/classification\/pair_and_triplet_classification/i, tags: ['pair-and-triplet-classification', 'classification', 'odd-one-out'] },
  {
    pattern: /\/classification$/i,
    tags: [
      'classification',
      'odd-one-out',
      'word-classification',
      'number-classification',
      'alphabet-classification',
      'semantic-classification',
      'pair-and-triplet-classification',
    ],
  },

  // Reasoning -> Series Completion
  { pattern: /\/series_completion\/number_series/i, tags: ['number-series', 'series-completion', 'series-format'] },
  { pattern: /\/series_completion\/alphabet_series/i, tags: ['alphabet-series', 'series-completion', 'series-format'] },
  { pattern: /\/series_completion\/alphanumeric_series/i, tags: ['alphanumeric-series', 'series-completion', 'series-format'] },
  { pattern: /\/series_completion\/continuous_pattern_series/i, tags: ['continuous-pattern-series', 'series-completion', 'series-format'] },
  { pattern: /\/series_completion\/wrong_term_series/i, tags: ['wrong-term-series', 'series-completion', 'series-format'] },
  {
    pattern: /\/series_completion$/i,
    tags: [
      'series-completion',
      'series-format',
      'number-series',
      'alphabet-series',
      'alphanumeric-series',
      'continuous-pattern-series',
      'wrong-term-series',
    ],
  },

  // Reasoning -> Coding Decoding
  { pattern: /\/coding_decoding\/letter_shifting_coding/i, tags: ['letter-shifting-coding', 'coding-decoding', 'coding-format'] },
  { pattern: /\/coding_decoding\/opposite_and_position_coding/i, tags: ['opposite-and-position-coding', 'coding-decoding', 'coding-format'] },
  { pattern: /\/coding_decoding\/number_and_symbol_coding/i, tags: ['number-and-symbol-coding', 'coding-decoding', 'coding-format'] },
  { pattern: /\/coding_decoding\/substitution_and_sentence_coding/i, tags: ['substitution-and-sentence-coding', 'coding-decoding', 'coding-format'] },
  { pattern: /\/coding_decoding\/conditional_and_matrix_coding/i, tags: ['conditional-and-matrix-coding', 'coding-decoding', 'coding-format'] },
  {
    pattern: /\/coding_decoding$/i,
    tags: [
      'coding-decoding',
      'coding-format',
      'letter-shifting-coding',
      'opposite-and-position-coding',
      'number-and-symbol-coding',
      'substitution-and-sentence-coding',
      'conditional-and-matrix-coding',
    ],
  },

  // Reasoning -> Alphabet Test
  { pattern: /\/alphabet_test\/alphabetical_order_and_dictionary/i, tags: ['alphabetical-order-and-dictionary', 'alphabet-test', 'alphabet-format'] },
  { pattern: /\/alphabet_test\/letter_position_and_midway_test/i, tags: ['letter-position-and-midway-test', 'alphabet-test', 'alphabet-format'] },
  { pattern: /\/alphabet_test\/letter_pair_and_gap_counting/i, tags: ['letter-pair-and-gap-counting', 'alphabet-test', 'alphabet-format'] },
  { pattern: /\/alphabet_test\/reverse_and_half_flip_sequence/i, tags: ['reverse-and-half-flip-sequence', 'alphabet-test', 'alphabet-format'] },
  { pattern: /\/alphabet_test\/word_formation_and_scrambling/i, tags: ['word-formation-and-scrambling', 'alphabet-test', 'alphabet-format'] },
  {
    pattern: /\/alphabet_test$/i,
    tags: [
      'alphabet-test',
      'alphabet-format',
      'alphabetical-order-and-dictionary',
      'letter_position_and_midway_test'.replace(/_/g, '-'),
      'letter-pair-and-gap-counting',
      'reverse-and-half-flip-sequence',
      'word-formation-and-scrambling',
    ],
  },

  // Reasoning -> Word Formation
  { pattern: /\/word_formation\/can_and_cannot_form_words/i, tags: ['can-and-cannot-form-words', 'word-formation', 'word-formation-format'] },
  { pattern: /\/word_formation\/selected_letter_word_formation/i, tags: ['selected-letter-word-formation', 'word-formation', 'word-formation-format'] },
  { pattern: /\/word_formation\/jumbled_letters_and_anagrams/i, tags: ['jumbled-letters-and-anagrams', 'word-formation', 'word-formation-format'] },
  { pattern: /\/word_formation\/common_prefix_and_suffix_words/i, tags: ['common-prefix-and-suffix-words', 'word-formation', 'word-formation-format'] },
  { pattern: /\/word_formation\/sequential_word_chain_and_conditions/i, tags: ['sequential-word-chain-and-conditions', 'word-formation', 'word-formation-format'] },
  {
    pattern: /\/word_formation$/i,
    tags: [
      'word-formation',
      'word-formation-format',
      'can-and-cannot-form-words',
      'selected-letter-word-formation',
      'jumbled-letters-and-anagrams',
      'common-prefix-and-suffix-words',
      'sequential-word-chain-and-conditions',
    ],
  },

  // Reasoning -> Dictionary Order
  { pattern: /\/dictionary_order\/standard_dictionary_arrangement/i, tags: ['standard-dictionary-arrangement', 'dictionary-order', 'dictionary-order-format'] },
  { pattern: /\/dictionary_order\/reverse_dictionary_order/i, tags: ['reverse-dictionary-order', 'dictionary-order', 'dictionary-order-format'] },
  { pattern: /\/dictionary_order\/prefix_and_tie_breaking_rules/i, tags: ['prefix-and-tie-breaking-rules', 'dictionary-order', 'dictionary-order-format'] },
  { pattern: /\/dictionary_order\/sentence_and_letter_reordering/i, tags: ['sentence-and-letter-reordering', 'dictionary-order', 'dictionary-order-format'] },
  { pattern: /\/dictionary_order\/conditional_dictionary_and_transforms/i, tags: ['conditional-dictionary-and-transforms', 'dictionary-order', 'dictionary-order-format'] },
  {
    pattern: /\/dictionary_order$/i,
    tags: [
      'dictionary-order',
      'dictionary-order-format',
      'standard-dictionary-arrangement',
      'reverse-dictionary-order',
      'prefix-and-tie-breaking-rules',
      'sentence-and-letter-reordering',
      'conditional-dictionary-and-transforms',
    ],
  },

  // Reasoning -> Mathematical Operations (Verbal Reasoning only, separate from Arithmetic)
  { pattern: /\/01_verbal_reasoning\/mathematical_operations\/symbol_substitution_and_bodmas/i, tags: ['symbol-substitution-and-bodmas', 'mathematical-operations', 'math-ops-format'] },
  { pattern: /\/01_verbal_reasoning\/mathematical_operations\/sign_and_number_interchange/i, tags: ['sign-and-number-interchange', 'mathematical-operations', 'math-ops-format'] },
  { pattern: /\/01_verbal_reasoning\/mathematical_operations\/equation_balancing_and_operators/i, tags: ['equation-balancing-and-operators', 'mathematical-operations', 'math-ops-format'] },
  { pattern: /\/01_verbal_reasoning\/mathematical_operations\/coded_inequalities_and_relations/i, tags: ['coded-inequalities-and-relations', 'mathematical-operations', 'math-ops-format'] },
  { pattern: /\/01_verbal_reasoning\/mathematical_operations\/custom_operators_and_patterns/i, tags: ['custom-operators-and-patterns', 'mathematical-operations', 'math-ops-format'] },
  {
    pattern: /\/01_verbal_reasoning\/mathematical_operations$/i,
    tags: [
      'mathematical-operations',
      'math-ops-format',
      'symbol-substitution-and-bodmas',
      'sign-and-number-interchange',
      'equation-balancing-and-operators',
      'coded-inequalities-and-relations',
      'custom-operators-and-patterns',
    ],
  },

  // Reasoning -> Blood Relations
  { pattern: /\/blood_relations\/pointing_and_introducing_persons/i, tags: ['pointing-and-introducing-persons', 'blood-relations', 'blood-relations-format'] },
  { pattern: /\/blood_relations\/coded_blood_relations/i, tags: ['coded-blood-relations', 'blood-relations', 'blood-relations-format'] },
  { pattern: /\/blood_relations\/jumbled_family_tree_puzzles/i, tags: ['jumbled-family-tree-puzzles', 'blood-relations', 'blood-relations-format'] },
  { pattern: /\/blood_relations\/paternal_maternal_and_in_laws/i, tags: ['paternal-maternal-and-in-laws', 'blood-relations', 'blood-relations-format'] },
  { pattern: /\/blood_relations\/blood_relations_with_professions/i, tags: ['blood-relations-with-professions', 'blood-relations', 'blood-relations-format'] },
  {
    pattern: /\/01_verbal_reasoning\/blood_relations$/i,
    tags: [
      'blood-relations',
      'blood-relations-format',
      'pointing-and-introducing-persons',
      'coded-blood-relations',
      'jumbled-family-tree-puzzles',
      'paternal-maternal-and-in-laws',
      'blood-relations-with-professions',
    ],
  },

  // Reasoning -> Direction Distance
  { pattern: /\/direction_distance\/cardinal_and_intercardinal_paths/i, tags: ['cardinal-and-intercardinal-paths', 'direction-sense', 'direction-sense-format'] },
  { pattern: /\/direction_distance\/angular_turns_and_clock_rotation/i, tags: ['angular-turns-and-clock-rotation', 'direction-sense', 'direction-sense-format'] },
  { pattern: /\/direction_distance\/shadow_and_sun_position/i, tags: ['shadow-and-sun-position', 'direction-sense', 'direction-sense-format'] },
  { pattern: /\/direction_distance\/coded_and_relative_grid_positions/i, tags: ['coded-and-relative-grid-positions', 'direction-sense', 'direction-sense-format'] },
  { pattern: /\/direction_distance\/seating_facing_and_reverse_path/i, tags: ['seating-facing-and-reverse-path', 'direction-sense', 'direction-sense-format'] },
  {
    pattern: /\/01_verbal_reasoning\/direction_distance$/i,
    tags: [
      'direction-sense',
      'direction-sense-format',
      'cardinal-and-intercardinal-paths',
      'angular-turns-and-clock-rotation',
      'shadow-and-sun-position',
      'coded-and-relative-grid-positions',
      'seating-facing-and-reverse-path',
    ],
  },

  // Reasoning -> Ranking Order
  { pattern: /\/ranking_order\/single_person_rank_and_total/i, tags: ['single-person-rank-and-total', 'ranking-order', 'ranking-order-format'] },
  { pattern: /\/ranking_order\/two_person_overlap_and_between/i, tags: ['two-person-overlap-and-between', 'ranking-order', 'ranking-order-format'] },
  { pattern: /\/ranking_order\/position_interchange_and_shift/i, tags: ['position-interchange-and-shift', 'ranking-order', 'ranking-order-format'] },
  { pattern: /\/ranking_order\/comparative_height_age_marks/i, tags: ['comparative-height-age-marks', 'ranking-order', 'ranking-order-format'] },
  { pattern: /\/ranking_order\/ratio_and_conditional_row_ranking/i, tags: ['ratio-and-conditional-row-ranking', 'ranking-order', 'ranking-order-format'] },
  {
    pattern: /\/01_verbal_reasoning\/ranking_order$/i,
    tags: [
      'ranking-order',
      'ranking-order-format',
      'single-person-rank-and-total',
      'two-person-overlap-and-between',
      'position-interchange-and-shift',
      'comparative-height-age-marks',
      'ratio-and-conditional-row-ranking',
    ],
  },

  // Reasoning -> Logical Sequence
  { pattern: /\/logical_sequence\/size_and_spatial_hierarchy/i, tags: ['size-and-spatial-hierarchy', 'logical-sequence', 'logical-sequence-format'] },
  { pattern: /\/logical_sequence\/process_and_production_lifecycle/i, tags: ['process-and-production-lifecycle', 'logical-sequence', 'logical-sequence-format'] },
  { pattern: /\/logical_sequence\/biological_and_educational_stages/i, tags: ['biological-and-educational-stages', 'logical-sequence', 'logical-sequence-format'] },
  { pattern: /\/logical_sequence\/chronological_and_quantitative_scales/i, tags: ['chronological-and-quantitative-scales', 'logical-sequence', 'logical-sequence-format'] },
  { pattern: /\/logical_sequence\/conditional_and_event_sequencing/i, tags: ['conditional-and-event-sequencing', 'logical-sequence', 'logical-sequence-format'] },
  {
    pattern: /\/01_verbal_reasoning\/logical_sequence$/i,
    tags: [
      'logical-sequence',
      'logical-sequence-format',
      'size-and-spatial-hierarchy',
      'process-and-production-lifecycle',
      'biological-and-educational-stages',
      'chronological-and-quantitative-scales',
      'conditional-and-event-sequencing',
    ],
  },

  // Geography & Countries/Capitals (General Studies & World GK)
  {
    pattern: /countries_and_capitals|countries_capitals_and_currencies/i,
    tags: ['countries-and-capitals', 'country-currency', 'world-geography'],
  },
  {
    pattern: /07_world_geography|03_world_gk/i,
    tags: ['world-geography', 'countries-and-capitals', 'country-currency', 'geography'],
  },
  {
    pattern: /03_indian_geography$/i,
    tags: ['geography', 'indian-geography', 'world-geography', 'countries-and-capitals'],
  },
  {
    pattern: /03_indian_geography\//i,
    tags: ['geography', 'indian-geography'],
  },

  // History
  { pattern: /indus_valley|town_planning/i, tags: ['indus-valley-civilization', 'town-planning', 'ancient-history', 'history'] },
  { pattern: /01_indian_history/i, tags: ['history', 'indian-history'] },

  // Quantitative Aptitude
  { pattern: /time_and_work|\/trains|time_speed_distance/i, tags: ['time-and-work', 'trains', 'speed-and-distance'] },
  { pattern: /profit_and_loss/i, tags: ['profit-and-loss'] },
  { pattern: /percentages/i, tags: ['percentages'] },
  { pattern: /probability/i, tags: ['probability'] },
  { pattern: /permutation/i, tags: ['permutations-and-combinations'] },
  { pattern: /ratio/i, tags: ['ratio-and-proportion'] },
  { pattern: /average/i, tags: ['averages'] },

  // Logical Reasoning
  {
    pattern: /\/syllogism\/basic_categorical_and_venn/i,
    tags: ['syllogism', 'syllogism-basic-categorical-venn', 'syllogism-format'],
  },
  {
    pattern: /\/syllogism\/either_or_complementary_pairs/i,
    tags: ['syllogism', 'syllogism-either-or-pairs', 'syllogism-format'],
  },
  {
    pattern: /\/syllogism\/possibility_and_modal_syllogism/i,
    tags: ['syllogism', 'syllogism-possibility-modals', 'syllogism-format'],
  },
  {
    pattern: /\/syllogism\/only_and_only_a_few_syllogism/i,
    tags: ['syllogism', 'syllogism-only-and-only-a-few', 'syllogism-format'],
  },
  {
    pattern: /\/syllogism\/reverse_syllogism_and_3_statement/i,
    tags: ['syllogism', 'syllogism-reverse-and-3-statement', 'syllogism-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/syllogism$/i,
    tags: ['syllogism', 'syllogism-format'],
  },
  { pattern: /syllogism/i, tags: ['syllogism'] },
  {
    pattern: /\/02_logical_reasoning\/inequality\/direct_inequality_and_priority/i,
    tags: ['inequality', 'ineq-direct-priority', 'inequality-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/inequality\/comma_separated_bridge_merging/i,
    tags: ['inequality', 'ineq-comma-bridges', 'inequality-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/inequality\/either_or_complementary_inequality/i,
    tags: ['inequality', 'ineq-either-or', 'inequality-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/inequality\/coded_inequality_magic_box/i,
    tags: ['inequality', 'ineq-coded', 'inequality-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/inequality\/missing_symbols_reverse_inequality/i,
    tags: ['inequality', 'ineq-reverse', 'inequality-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/inequality$/i,
    tags: ['inequality', 'inequality-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/venn_diagram\/three_set_entity_classification/i,
    tags: ['venn-diagram', 'venn-entity-topology', 'venn-diagram-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/venn_diagram\/diagram_to_entity_reverse_mapping/i,
    tags: ['venn-diagram', 'venn-reverse-mapping', 'venn-diagram-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/venn_diagram\/geometric_region_counting_analysis/i,
    tags: ['venn-diagram', 'venn-region-counting', 'venn-diagram-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/venn_diagram\/set_cardinality_inclusion_exclusion/i,
    tags: ['venn-diagram', 'venn-set-cardinality', 'venn-diagram-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/venn_diagram\/survey_data_syllogistic_venn_puzzles/i,
    tags: ['venn-diagram', 'venn-survey-puzzles', 'venn-diagram-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/venn_diagram$/i,
    tags: ['venn-diagram', 'venn-diagram-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_conclusion\/direct_implication_and_restatement/i,
    tags: ['statement-conclusion', 'sc-direct-implication', 'statement-conclusion-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_conclusion\/universal_extreme_quantifiers_and_scope/i,
    tags: ['statement-conclusion', 'sc-extreme-quantifiers', 'statement-conclusion-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_conclusion\/implicit_advice_and_policy_conclusions/i,
    tags: ['statement-conclusion', 'sc-policy-outcomes', 'statement-conclusion-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_conclusion\/either_or_and_dual_negation_conclusions/i,
    tags: ['statement-conclusion', 'sc-either-or', 'statement-conclusion-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_conclusion\/multi_premise_passage_and_csat_inference/i,
    tags: ['statement-conclusion', 'sc-multi-premise', 'statement-conclusion-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_conclusion$/i,
    tags: ['statement-conclusion', 'statement-conclusion-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_assumption\/negation_test_and_implicit_presuppositions/i,
    tags: ['statement-assumption', 'sa-negation-test', 'statement-assumption-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_assumption\/advertisements_appeals_and_warnings/i,
    tags: ['statement-assumption', 'sa-ads-notices', 'statement-assumption-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_assumption\/government_policies_and_executive_decisions/i,
    tags: ['statement-assumption', 'sa-policies-decisions', 'statement-assumption-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_assumption\/extreme_quantifiers_restatement_and_comparison/i,
    tags: ['statement-assumption', 'sa-extreme-restatement', 'statement-assumption-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_assumption\/csat_passage_and_multi_clue_assumptions/i,
    tags: ['statement-assumption', 'sa-csat-passage', 'statement-assumption-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_assumption$/i,
    tags: ['statement-assumption', 'statement-assumption-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_argument\/strong_vs_weak_argument_fundamentals/i,
    tags: ['statement-argument', 'sarg-fundamentals', 'statement-argument-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_argument\/scientific_economic_and_policy_arguments/i,
    tags: ['statement-argument', 'sarg-policy-tradeoffs', 'statement-argument-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_argument\/ambiguous_superlative_and_bandwagon_fallacies/i,
    tags: ['statement-argument', 'sarg-fallacies', 'statement-argument-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_argument\/presupposed_conditional_and_ambiguity_checks/i,
    tags: ['statement-argument', 'sarg-ambiguity', 'statement-argument-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_argument\/multi_issue_critical_and_mains_debate/i,
    tags: ['statement-argument', 'sarg-mains-debate', 'statement-argument-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_argument$/i,
    tags: ['statement-argument', 'statement-argument-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_inference\/inference_vs_conclusion_and_fact_grounding/i,
    tags: ['statement-inference', 'sinf-fact-grounding', 'statement-inference-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_inference\/probable_truth_definitely_true_and_false_scales/i,
    tags: ['statement-inference', 'sinf-truth-scale', 'statement-inference-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_inference\/quantitative_ratio_and_trend_inferences/i,
    tags: ['statement-inference', 'sinf-quant-trends', 'statement-inference-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_inference\/conditional_scope_and_overgeneralization_traps/i,
    tags: ['statement-inference', 'sinf-scope-traps', 'statement-inference-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_inference\/multi_premise_policy_and_csat_inference/i,
    tags: ['statement-inference', 'sinf-csat-synthesis', 'statement-inference-format'],
  },
  {
    pattern: /\/02_logical_reasoning\/statement_inference$/i,
    tags: ['statement-inference', 'statement-inference-format'],
  },
  { pattern: /blood_relation/i, tags: ['blood-relations'] },
  { pattern: /coding_decoding/i, tags: ['coding-decoding'] },
  { pattern: /seating_arrangement/i, tags: ['seating-arrangement'] },
  { pattern: /direction/i, tags: ['direction-sense'] },

  // English / Verbal
  { pattern: /subject_verb_agreement/i, tags: ['subject-verb-agreement', 'grammar', 'sentence-correction'] },
  { pattern: /synonym|antonym/i, tags: ['synonyms-and-antonyms', 'vocabulary'] },
  { pattern: /reading_comprehension/i, tags: ['reading-comprehension'] },

  // Exam-Specific Preparation (PYQ Sections)
  { pattern: /upsc/i, tags: ['upsc', 'upsc-csat', 'pyq'] },
  { pattern: /opsc/i, tags: ['opsc', 'pyq'] },
  { pattern: /ssc_cgl|\/03_ssc/i, tags: ['ssc-cgl', 'pyq'] },
  { pattern: /ibps|sbi|04_banking/i, tags: ['ibps-po', 'sbi-po', 'pyq'] },
  { pattern: /rrb|railway/i, tags: ['rrb-ntpc', 'pyq'] },
];

/**
 * Resolves all relevant tag slugs for a given course node / URL path.
 */
export function resolveTagsForCourseNode(
  nodePath: string,
  nodeTitle?: string,
  nodeSlug?: string
): string[] {
  const tags = new Set<string>();
  const normalizedPath = nodePath.trim();

  for (const rule of NODE_PATH_TAG_RULES) {
    if (rule.pattern.test(normalizedPath)) {
      for (const t of rule.tags) {
        tags.add(t);
      }
    }
  }

  // Derive normalized slugs from node title & slug (strip leading numeric prefixes like "01_")
  const rawParts = [
    nodeTitle,
    nodeSlug?.replace(/^\d+_/, ''),
  ].filter(Boolean) as string[];

  for (const part of rawParts) {
    const slug = normalizeTagSlug(part);
    if (slug && slug.length > 2) {
      tags.add(slug);
    }
  }

  // Special case: if node is in Geography (subject or chapter), ensure 'geography' is included
  if (/geography/i.test(normalizedPath)) {
    tags.add('geography');
  }
  if (/countries.*capitals/i.test(normalizedPath)) {
    tags.add('countries-and-capitals');
  }

  return Array.from(tags);
}

/**
 * Balances questions equally across matching tags (round-robin per tag bucket)
 * while deduplicating by question ID.
 * If a question matches multiple tags, it is placed cleanly without duplicates,
 * and every matching tag contributes equally up to `limit`.
 */
export function balanceQuestionsByTag<
  T extends { id: string; tags?: Array<{ slug: string }> }
>(questions: T[], targetTagSlugs: string[], limit?: number): T[] {
  if (questions.length === 0) return [];
  if (!targetTagSlugs || targetTagSlugs.length === 0) {
    return typeof limit === 'number' ? questions.slice(0, limit) : questions;
  }

  const normalizedTargets = Array.from(
    new Set(targetTagSlugs.map((t) => normalizeTagSlug(t)).filter(Boolean))
  );

  // Build per-tag buckets + fallback bucket for direct topic/node matches without explicit tag
  const buckets = new Map<string, T[]>();
  for (const slug of normalizedTargets) {
    buckets.set(slug, []);
  }
  const directMatchBucket: T[] = [];

  for (const q of questions) {
    const qSlugs = new Set((q.tags || []).map((t) => normalizeTagSlug(t.slug)));
    let matchedAnyTag = false;
    for (const slug of normalizedTargets) {
      if (qSlugs.has(slug)) {
        buckets.get(slug)!.push(q);
        matchedAnyTag = true;
      }
    }
    if (!matchedAnyTag) {
      directMatchBucket.push(q);
    }
  }

  const orderedBuckets: T[][] = [];
  for (const slug of normalizedTargets) {
    const list = buckets.get(slug)!;
    if (list.length > 0) orderedBuckets.push(list);
  }
  if (directMatchBucket.length > 0) {
    orderedBuckets.push(directMatchBucket);
  }

  const seen = new Set<string>();
  const result: T[] = [];
  const pointers = orderedBuckets.map(() => 0);
  const maxItems = typeof limit === 'number' && limit > 0 ? limit : questions.length;

  let progressed = true;
  while (result.length < maxItems && progressed) {
    progressed = false;
    for (let bIdx = 0; bIdx < orderedBuckets.length; bIdx++) {
      const bucket = orderedBuckets[bIdx]!;
      let ptr = pointers[bIdx]!;
      while (ptr < bucket.length && seen.has(bucket[ptr]!.id)) {
        ptr++;
      }
      if (ptr < bucket.length) {
        const item = bucket[ptr]!;
        seen.add(item.id);
        result.push(item);
        pointers[bIdx] = ptr + 1;
        progressed = true;
        if (result.length >= maxItems) break;
      } else {
        pointers[bIdx] = ptr;
      }
    }
  }

  return result;
}

/**
 * Upserts tags into `public.question_tags` and synchronizes `public.question_tag_mapping`
 * for a single question.
 */
export async function syncTagsForQuestion(
  supabase: SupabaseClient,
  questionId: string,
  rawTagNames: string[],
  options?: { replaceExisting?: boolean }
): Promise<Array<{ id: string; name: string; slug: string; tag_type: TagType }>> {
  const uniqueBySlug = new Map<string, { name: string; slug: string; tag_type: TagType }>();

  for (const raw of rawTagNames) {
    const slug = normalizeTagSlug(raw);
    if (!slug) continue;
    if (!uniqueBySlug.has(slug)) {
      uniqueBySlug.set(slug, {
        name: formatTagName(raw),
        slug,
        tag_type: inferTagType(slug),
      });
    }
  }

  if (options?.replaceExisting) {
    await supabase.from('question_tag_mapping').delete().eq('question_id', questionId);
  }

  if (uniqueBySlug.size === 0) {
    return [];
  }

  const tagPayloads = Array.from(uniqueBySlug.values());
  const slugs = tagPayloads.map((t) => t.slug);

  // Upsert tags by unique slug
  await supabase
    .from('question_tags')
    .upsert(tagPayloads, { onConflict: 'slug', ignoreDuplicates: true });

  const { data: tagRows, error: tagFetchErr } = await supabase
    .from('question_tags')
    .select('id, name, slug, tag_type')
    .in('slug', slugs);

  if (tagFetchErr || !tagRows || tagRows.length === 0) {
    return [];
  }

  const mappings = tagRows.map((t) => ({
    question_id: questionId,
    tag_id: t.id,
  }));

  await supabase
    .from('question_tag_mapping')
    .upsert(mappings, { onConflict: 'question_id,tag_id', ignoreDuplicates: true });

  return tagRows as Array<{ id: string; name: string; slug: string; tag_type: TagType }>;
}
