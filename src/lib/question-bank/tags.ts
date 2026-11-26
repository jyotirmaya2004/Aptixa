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
    ['analogy-format', 'odd-one-out', 'series-format', 'coding-format', 'alphabet-format', 'single-choice', 'multiple-choice', 'true-false', 'assertion-reason', 'passage-based'].includes(slug)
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
      'letter-position-and-midway-test',
      'letter-pair-and-gap-counting',
      'reverse-and-half-flip-sequence',
      'word-formation-and-scrambling',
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
  { pattern: /syllogism/i, tags: ['syllogism'] },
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
